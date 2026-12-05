const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = parseInt(process.env.PORT || '8080', 10);
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_DIR = path.join(__dirname, 'public');
const TTS_MODEL = process.env.GEMINI_TTS_MODEL || 'gemini-3.8-flash-tts';
const CHAT_MODEL = process.env.GEMINI_CHAT_MODEL || 'gemini-3.5-flash-lite';

// In-memory WAV cache so repeated character lines & narration play instantly
const ttsCache = new Map();
const MAX_CACHE_ITEMS = 80;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.wav': 'audio/wav',
};

/** Wrap raw 16-bit PCM (24kHz mono from Gemini TTS) into a standard playable WAV Buffer */
function pcmToWav(pcmBuf, sampleRate = 24000, numChannels = 1, bitsPerSample = 16) {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuf.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmBuf.length, 40);
  return Buffer.concat([header, pcmBuf]);
}

function callGeminiTTS({ apiKey, text, voiceName }) {
  return new Promise((resolve, reject) => {
    // Send ONLY the pure spoken text so Gemini 3.8 Flash TTS never reads instructions aloud!
    const payload = JSON.stringify({
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: voiceName || 'Aoede',
            },
          },
        },
      },
    });

    const req = https.request(
      {
        hostname: 'generativelanguage.googleapis.com',
        path: `/v1beta/models/${encodeURIComponent(TTS_MODEL)}:generateContent`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
          'Content-Length': Buffer.byteLength(payload),
        },
        timeout: 20000,
      },
      (apiRes) => {
        const chunks = [];
        apiRes.on('data', (c) => chunks.push(c));
        apiRes.on('end', () => {
          const raw = Buffer.concat(chunks).toString('utf8');
          if (apiRes.statusCode < 200 || apiRes.statusCode >= 300) {
            return reject(new Error(`Gemini TTS HTTP ${apiRes.statusCode}: ${raw.slice(0, 260)}`));
          }
          try {
            const parsed = JSON.parse(raw);
            const parts = parsed?.candidates?.[0]?.content?.parts || [];
            const audioPart = parts.find((p) => p.inlineData && p.inlineData.data);
            if (!audioPart) return reject(new Error('No audio data returned by Gemini TTS'));

            const mime = audioPart.inlineData.mimeType || 'audio/L16;rate=24000';
            const audioBuf = Buffer.from(audioPart.inlineData.data, 'base64');

            if (mime.includes('L16') || mime.includes('pcm')) {
              const rateMatch = mime.match(/rate=(\d+)/i);
              const sampleRate = rateMatch ? parseInt(rateMatch[1], 10) : 24000;
              return resolve({ buffer: pcmToWav(audioBuf, sampleRate), contentType: 'audio/wav' });
            }
            return resolve({ buffer: audioBuf, contentType: mime });
          } catch (err) {
            reject(err);
          }
        });
      }
    );

    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Gemini TTS request timed out'));
    });
    req.write(payload);
    req.end();
  });
}

function callGeminiAdvise({ apiKey, childAdvice, useSinglish }) {
  return new Promise((resolve, reject) => {
    const prompt = `You are Zhang San (张三) from the Chinese fable 此地无银三百两. You just buried 300 taels of silver in your backyard and are about to hammer a wooden sign saying "此地无银三百两" (NO 300 taels of silver here!).

A child just said to you: "${childAdvice}"

React DIRECTLY and SPECIFICALLY to what the child actually said!
- If they said hello or something unrelated, respond warmly to what they said first, then nervously bring up your sign.
- If they support/agree with putting up the sign, cheer happily that someone finally agrees with your genius plan!
- If they warn you NOT to put up the sign, argue back playfully that if you don't write it, how will people know there's no silver?
Keep it short (1-2 sentences), funny, and kid-friendly.

Return ONLY valid JSON with these exact keys:
{"zh":"simple kid-friendly Chinese reply directly reacting to what the child said","py":"pinyin","en":"${useSinglish ? 'funny kid-friendly Singaporean English reply using Aiya/lah (never vulgarities)' : 'funny simple English reply'}","bubbleZh":"short 8-14 char Chinese speech bubble matching your reply"}`;

    const payload = JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        maxOutputTokens: 260,
      },
    });

    const req = https.request(
      {
        hostname: 'generativelanguage.googleapis.com',
        path: `/v1beta/models/${encodeURIComponent(CHAT_MODEL)}:generateContent`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
          'Content-Length': Buffer.byteLength(payload),
        },
        timeout: 15000,
      },
      (apiRes) => {
        const chunks = [];
        apiRes.on('data', (c) => chunks.push(c));
        apiRes.on('end', () => {
          const raw = Buffer.concat(chunks).toString('utf8');
          if (apiRes.statusCode < 200 || apiRes.statusCode >= 300) {
            return reject(new Error(`Gemini Advise HTTP ${apiRes.statusCode}`));
          }
          try {
            const parsed = JSON.parse(raw);
            const txt = parsed?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
            const clean = txt.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
            resolve(JSON.parse(clean));
          } catch (e) {
            reject(e);
          }
        });
      }
    );
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('Advise timed out')); });
    req.write(payload);
    req.end();
  });
}

function handleAdviseRoute(req, res) {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk;
    if (body.length > 16384) req.destroy();
  });
  req.on('end', async () => {
    try {
      const { advice, useSinglish } = JSON.parse(body || '{}');
      const apiKey = req.headers['x-gemini-key'] || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
      if (!apiKey) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          zh: '哎呀别担心！我写着这里没有银子，小偷一看肯定不会挖的！我偏要插上去！',
          py: 'Āiyā bié dānxīn! Wǒ xiězhe zhèlǐ méiyǒu yínzi, xiǎotōu kěndìng bù huì wā de!',
          en: useSinglish
            ? 'Aiya don’t worry lah! If I don’t write "NO silver here", how will thieves know there’s no silver?'
            : 'Oh don’t worry! If I don’t write "NO silver here", how will thieves know there’s no silver?',
          bubbleZh: '不写的话，怎么知道没银子？',
        }));
        return;
      }
      const reply = await callGeminiAdvise({ apiKey, childAdvice: advice || 'Don’t put up that sign!', useSinglish: Boolean(useSinglish) });
      console.log(`[ADVISE OK] child="${(advice || '').slice(0, 40)}"`);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(reply));
    } catch (err) {
      console.error(`[ADVISE ERR] ${err.message}`);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        zh: '嘿嘿别管我啦！不写牌子，别人怎么知道这里没有三百两银子呢？',
        py: 'Hēihēi! Bù xiě páizi, biérén zěnme zhīdào zhèlǐ méiyǒu yínzi ne?',
        en: 'Aiya don’t worry lah! If I don’t put up the sign, how will thieves know there’s NO silver here?',
        bubbleZh: '不写的话，怎么知道没银子？',
      }));
    }
  });
}

function handleTTSRoute(req, res) {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk;
    if (body.length > 32768) req.destroy();
  });
  req.on('end', async () => {
    try {
      const { text, voiceName } = JSON.parse(body || '{}');
      if (!text || typeof text !== 'string') {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing text' }));
        return;
      }

      const apiKey = req.headers['x-gemini-key'] || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
      if (!apiKey) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'NO_API_KEY', model: TTS_MODEL }));
        return;
      }

      const cacheKey = `${TTS_MODEL}|${voiceName || 'Aoede'}|${text}`;
      if (ttsCache.has(cacheKey)) {
        const hit = ttsCache.get(cacheKey);
        res.writeHead(200, { 'Content-Type': hit.contentType, 'X-TTS-Cache': 'HIT' });
        res.end(hit.buffer);
        return;
      }

      const result = await callGeminiTTS({ apiKey, text, voiceName });
      if (ttsCache.size >= MAX_CACHE_ITEMS) {
        const oldest = ttsCache.keys().next().value;
        ttsCache.delete(oldest);
      }
      ttsCache.set(cacheKey, result);

      res.writeHead(200, { 'Content-Type': result.contentType, 'X-TTS-Cache': 'MISS' });
      res.end(result.buffer);
      console.log(`[TTS OK] model=${TTS_MODEL} voice=${voiceName || 'Aoede'} bytes=${result.buffer.length}`);
    } catch (err) {
      console.error(`[TTS ERR] ${err.message}`);
      res.writeHead(502, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message || 'TTS failed' }));
    }
  });
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', ttsModel: TTS_MODEL, hasEnvKey: Boolean(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY) }));
    return;
  }

  if (urlPath === '/api/tts' && req.method === 'POST') {
    handleTTSRoute(req, res);
    return;
  }

  if (urlPath === '/api/advise' && req.method === 'POST') {
    handleAdviseRoute(req, res);
    return;
  }

  if (urlPath === '/api/tts-status') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      model: TTS_MODEL,
      hasEnvKey: Boolean(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY),
    }));
    return;
  }

  let filePath = path.join(PUBLIC_DIR, urlPath === '/' ? 'world3d.html' : urlPath);
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(resolved, (err, stats) => {
    if (err || !stats.isFile()) {
      const fallback = path.join(PUBLIC_DIR, 'index.html');
      fs.readFile(fallback, (readErr, data) => {
        if (readErr) {
          res.writeHead(404);
          res.end('Not Found');
          return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(data);
      });
      return;
    }

    const ext = path.extname(resolved).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const isProd = process.env.NODE_ENV === 'production';
    const cacheControl = !isProd || ext === '.html' ? 'no-cache, no-store, must-revalidate' : 'public, max-age=3600';

    fs.readFile(resolved, (readErr, data) => {
      if (readErr) {
        res.writeHead(500);
        res.end('Internal Server Error');
        return;
      }
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': cacheControl,
      });
      res.end(data);
    });
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Ink Fables (墨韵成语) listening on http://${HOST}:${PORT} [TTS: ${TTS_MODEL}]`);
});
