// Ink Fables · 墨韵小镇 (Fable Village) + Flagship Voice-Interactive Story #7 (此地无银三百两)
// 6 Completed Folklore Characters Co-Existing + Pan/Zoom World + Live Gemini Advice + Magic Spell + Voice-Over Mode

import {
  playPluck,
  playBonk,
  playClink,
  playStampFanfare,
  speakWithGemini,
  preloadStoryAudio,
  triggerHaptic,
  stopAllVoice,
  getStoredGeminiKey,
} from './audio.js';

const canvas = document.getElementById('worldCanvas');
const ctx = canvas.getContext('2d');
const headerSub = document.getElementById('headerSub');
const goTownBtn = document.getElementById('goTownBtn');
const backTownBtn = document.getElementById('backTownBtn');
const langBtn = document.getElementById('langBtn');
const singlishBtn = document.getElementById('singlishBtn');
const slipHdr = document.getElementById('slipHdr');
const slipChars = document.getElementById('slipChars');
const slipSeal = document.getElementById('slipSeal');
const zoomControls = document.getElementById('zoomControls');
const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const resetCamBtn = document.getElementById('resetCamBtn');
const enterStory7Btn = document.getElementById('enterStory7Btn');
const voiceDock = document.getElementById('voiceDock');
const startVeil = document.getElementById('startVeil');
const beginStory7Btn = document.getElementById('beginStory7Btn');
const preloadWrap = document.getElementById('preloadWrap');
const preloadBar = document.getElementById('preloadBar');
const moralOverlay = document.getElementById('moralOverlay');
const moralEnText = document.getElementById('moralEnText');
const returnTownBtn = document.getElementById('returnTownBtn');
const capZh = document.getElementById('capZh');
const capPy = document.getElementById('capPy');
const capEn = document.getElementById('capEn');
const replayBtn = document.getElementById('replayBtn');

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
function lerpColor(hexA, hexB, t) {
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, t));
  const g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, t));
  const bl = Math.round(lerp(a & 255, b & 255, t));
  return `rgb(${r},${g},${bl})`;
}

// ============================================================================
// THE 6 COMPLETED VILLAGERS CO-EXISTING IN FABLE VILLAGE (AFTER THEIR LESSONS!)
// ============================================================================
const VILLAGERS = [
  {
    id: 'v_rabbit',
    idiom: '守株待兔',
    name: 'Hardworking Farmer · 勤劳农夫',
    role: 'farmer',
    x: 215,
    y: 590,
    robe: '#4b6c55',
    trim: '#dcb876',
    hat: 'bamboo',
    prop: 'hoe',
    bubbleZh: '努力种地，稻子长得好高呀！',
    zh: '哈哈！我再也不守着树桩等兔子啦！每天努力种地，你看我的金黄稻田多丰收！',
    py: 'Hāhā! Wǒ zài yě bù shǒuzhe shùzhuāng děng tùzi la! Měitiān nǔlì zhòngdì, dàotián duō fēngshōu!',
    en: 'Haha! No more waiting by that old tree stump—working hard every day gave me a golden harvest!',
    singlish: 'Haha! No more lepak by the tree stump lah! Work hard every day, now my rice field super shiok!',
  },
  {
    id: 'v_snake',
    idiom: '画蛇添足',
    name: 'Clean-Brush Artist · 画师',
    role: 'artist',
    x: 455,
    y: 515,
    robe: '#3d6b59',
    trim: '#e0bc72',
    hat: 'topknot',
    prop: null,
    bubbleZh: '画蛇不添脚，简简单单最好！',
    zh: '学会画蛇添足的道理后，我现在画画懂得适可而止，再也不多画没用的脚啦！',
    py: 'Xuéhuì dàolǐ hòu, wǒ xiànzài huàhuà zài yě bù duō huà méiyòng de jiǎo la!',
    en: 'After learning my lesson, I keep my paintings clean and simple—never adding silly legs again!',
    singlish: 'Learned my lesson already! Keep my painting clean and steady—confirm no more silly snake legs!',
  },
  {
    id: 'v_sheep',
    idiom: '亡羊补牢',
    name: 'Careful Shepherd · 牧羊人',
    role: 'rival',
    x: 925,
    y: 495,
    robe: '#7a5a42',
    trim: '#d9c293',
    hat: 'bamboo',
    prop: null,
    bubbleZh: '羊圈早补好啦，小羊好安全！',
    zh: '发现破洞马上修好，一点都不晚！你看，我的小羊们现在每天都在草地上开开心心的！',
    py: 'Fāxiàn pòdòng mǎshàng xiūhǎo, yīdiǎn dōu bù wǎn! Xiǎoyángmen xiànzài hǎo kāixīn!',
    en: 'Fixing a mistake right away is never too late—my sheepfold is sturdy and every sheep is safe!',
    singlish: 'Fix the fence straight away, never too late lah! Now all my sheep super safe and happy!',
  },
  {
    id: 'v_frog',
    idiom: '井底之蛙',
    name: 'Curious Frog · 跳出井的小青蛙',
    role: 'rabbit',
    x: 785,
    y: 625,
    isFrog: true,
    bubbleZh: '哇！外面的世界比井口大好多！',
    zh: '咕呱！我终于跳出小水井啦！大海龟说得对，外面的蓝天和河流真的好大好美呀！',
    py: 'Gūguā! Wǒ zhōngyú tiàochū xiǎo shuǐjǐng la! Wàimiàn de shìjiè zhēn dà zhēn měi ya!',
    en: 'Ribbit! I finally hopped out of my tiny well—the sea turtle was right, the world is huge and wonderful!',
    singlish: 'Ribbit! Finally hopped out of my tiny well lah! Outside world really huge and so nice!',
  },
  {
    id: 'v_bell',
    idiom: '掩耳盗铃',
    name: 'Honest Bell-Ringer · 敲钟人',
    role: 'wanger',
    x: 1095,
    y: 575,
    robe: '#664155',
    trim: '#d8b473',
    hat: 'scarf',
    prop: null,
    bubbleZh: '堂堂正正敲大钟，真响亮！',
    zh: '哈哈，捂住耳朵骗不了别人！现在我堂堂正正帮村子敲大钟，大家都很喜欢听！',
    py: 'Hāhā, wǔzhù ěrduo piàn bù liǎo biérén! Xiànzài wǒ tángtángzhèngzhèng qiāo dàzhōng!',
    en: 'Covering your ears never fools anyone! Now I ring the village bell honestly for everyone to enjoy!',
    singlish: 'Cover own ears cannot fool anyone lah! Now I ring the temple bell honestly, everybody happy!',
  },
  {
    id: 'v_seed',
    idiom: '拔苗助长',
    name: 'Patient Gardener · 耐心农夫',
    role: 'narrator',
    x: 345,
    y: 645,
    robe: '#3d5d75',
    trim: '#d8b473',
    hat: 'bamboo',
    prop: null,
    bubbleZh: '给小禾苗浇水，让它慢慢长！',
    zh: '我再也不心急去拔禾苗啦！每天耐心浇水晒太阳，小苗儿自己就会长得壮壮的！',
    py: 'Wǒ zài yě bù xīnjí qù bá hémiáo la! Měitiān nàixīn jiāoshuǐ, xiǎomiáo zhǎng de zhuàngzhuàng de!',
    en: 'No more pulling up seedlings! With patience, water, and sunshine, they grow strong all on their own!',
    singlish: 'No more rushing and pulling seedlings lah! Water nicely every day, they confirm grow strong!',
  },
];

// ============================================================================
// STORY #7 SCRIPT (此地无银三百两 — Flagship Voice-Interactive Demo!)
// ============================================================================
const STORY7 = {
  intro: {
    speaker: 'narrator',
    zh: '在墨韵小镇的中心，住着张三。他攒了三百两白花花的银子，整天害怕小偷来偷！',
    py: 'Zài Mòyùn Xiǎozhèn de zhōngxīn, zhùzhe Zhāng Sān. Tā zǎn le sānbǎi liǎng yínzi, zhěngtiān pà xiǎotōu!',
    en: 'In the heart of Fable Village lived Zhang San, who saved 300 gleaming taels of silver—and panicked about thieves!',
    singlish: 'Right in Fable Village lived Zhang San. He saved 300 taels of silver, super kiasu scared thieves come steal!',
  },
  dropSilver: {
    speaker: 'zhangsan',
    bubbleType: 'thought',
    bubbleZh: '三百两银子，快放进土坑里！',
    zh: '哎呀，三百两银子放哪儿才安全呀？快放进后院的深坑里！',
    py: 'Āiyā, sānbǎi liǎng yínzi fàng nǎr cái ānquán ya? Kuài fàngjìn hòuyuàn de shēnkēng lǐ!',
    en: 'Oh dear, where is 300 taels safe? Quick—drop them into this deep backyard hole!',
    singlish: 'Aiyo, where to hide 300 taels safely ah? Quick, drop them into this deep backyard hole!',
  },
  fillHoleNarr: {
    speaker: 'narrator',
    zh: '亮晶晶的银子放进坑里啦！现在点一点土坑，用泥沙把银子埋起来！',
    py: 'Liàngjīngjīng de yínzi fàngjìn kēng lǐ la! Yòng níshā bǎ yínzi mái qǐlái!',
    en: 'The gleaming silver is inside the hole! Now bury it cleanly under the earth!',
    singlish: 'The shiny silver is inside the hole already! Now cover it nicely with sand!',
  },
  adviseIntro: {
    speaker: 'zhangsan',
    bubbleType: 'speech',
    bubbleZh: '我想插块牌子写：这里没银子！',
    zh: '埋好啦！等等，我还是不放心——我想插块木牌写“此地无银三百两”，小朋友你觉得呢？',
    py: 'Máihǎo la! Wǒ xiǎng chā kuài mùpái xiě "cǐ dì wú yín sānbǎi liǎng", xiǎopéngyou nǐ juéde ne?',
    en: 'Buried! Wait—I still want to put up a sign saying "NO 300 taels of silver here!" What do you think, friend?',
    singlish: 'Buried already! Wait—I want to put a sign saying "NO 300 taels of silver here!" Good idea or not?',
  },
  magicSpellPrompt: {
    speaker: 'narrator',
    zh: '固执的张三还是拿起了木牌，准备把“此地无银三百两”插在土堆上！',
    py: 'Gùzhí de Zhāng Sān háishì náqǐ le mùpái, zhǔnbèi bǎ "cǐ dì wú yín sānbǎi liǎng" chā zài tǔduī shàng!',
    en: 'Stubborn Zhang San still picked up his wooden sign, ready to plant "NO 300 taels of silver here" into the mound!',
    singlish: 'Stubborn Zhang San still took out his wooden sign, ready to hammer "NO 300 taels of silver here" into the mound!',
  },
  wangPeek: {
    speaker: 'narrator',
    zh: '半夜月亮升起来了！墙头那边，邻居王二偷偷探出头来……',
    py: 'Bànyè yuèliang shēng qǐlái le! Qiángtóu nàbiān, línjū Wáng Èr tōutōu tànchū tóu lái...',
    en: 'At midnight, the moon rose high—and neighbor Wang Er peeked over the courtyard wall...',
    singlish: 'Midnight already, moon came up—and neighbor Wang Er kaypoh peeked over the wall...',
  },
  wangDefault: {
    speaker: 'wanger',
    bubbleType: 'thought',
    bubbleZh: '嘿嘿！写没银子，底下肯定有！',
    zh: '嘿嘿嘿！张三真傻，写着没银子，底下肯定有！我全挖走，再写块牌子说不是我偷的！',
    py: 'Hēihēihēi! Zhāng Sān zhēn shǎ, dǐxià kěndìng yǒu! Wǒ quán wāzǒu, zài liú kuài páizi!',
    en: 'Hehehe! Only a fool writes "no silver here"—I’ll take it all and leave a sign saying I didn’t steal it!',
    singlish: 'Hehehe! Zhang San so blur, write no silver means confirm got silver! I take and leave my own sign!',
  },
  morningNarr: {
    speaker: 'narrator',
    zh: '第二天早上，张三一看——坑空了，旁边多了一块牌子：“隔壁王二不曾偷！”',
    py: 'Dì-èr tiān zǎoshang, pángbiān duō le yī kuài páizi: "Gébì Wáng Èr bùcéng tōu!"',
    en: 'Next morning, the hole was empty—and a new sign read: "Neighbor Wang Er did NOT steal it!"',
    singlish: 'Next morning, hole empty—and a brand new sign says: "Neighbor Wang Er did NOT steal it!"',
  },
  zhangShocked: {
    speaker: 'zhangsan',
    bubbleType: 'speech',
    bubbleZh: '啊？！王二你把名字都写上啦！',
    zh: '啊？！我的银子呢？！王二你也太傻了吧，连自己名字都写在牌子上啦！早知道听小朋友的话了！',
    py: 'Ā?! Wǒ de yínzi ne?! Zǎo zhīdào tīng xiǎopéngyou de huà le!',
    en: 'WHAT?! My silver is gone! Wang Er signed his own name! I should have listened to your advice!!',
    singlish: 'Aiya!! My silver is gone! Wang Er literally wrote his own name! Should’ve listened to you lah!!',
  },
  moral: {
    speaker: 'narrator',
    zh: '此地无银三百两告诉我们：越想把秘密藏起来，说得太多反而更容易被人发现！',
    py: 'Cǐ dì wú yín sān bǎi liǎng gàosu wǒmen: yuè xiǎng cáng mìmì, shuō de tài duō fǎn’ér róngyì bèi fāxiàn!',
    en: 'Trying too hard to hide a secret often gives it away completely!',
    singlish: 'Trying too hard to act innocent will confirm give yourself away lah!',
  },
};

// ============================================================================
// APP STATE
// ============================================================================
let mode = 'town'; // 'town' | 'story7'
let story7Completed = false;
let speakLang = 'zh';
let useSinglish = true;
let speakingRole = null;
let activeBubble = null;
let lastLineObj = null;
let worldTime = 0;
let lastTs = performance.now();

// Smooth Camera (supports interactive pan & zoom in Town AND cinematic zooms in Story #7!)
const cam = { x: 0, y: 0, zoom: 1, tx: 0, ty: 0, tzoom: 1 };
let dragging = false;
let dragStart = { x: 0, y: 0, cx: 0, cy: 0 };
let draggedDist = 0;

// Story #7 State
let phase = 'idle';
let phaseTime = 0;
let activeTarget = null;
let preloadPromise = null;
let s7 = {};
let customWangAudioUrl = null;
let mediaRecorder = null;
let recordedChunks = [];

function setCam(x, y, zoom) {
  cam.tx = x;
  cam.ty = y;
  cam.tzoom = zoom;
}

function getEn(line) {
  return useSinglish && line.singlish ? line.singlish : line.en;
}

function showCaption(line) {
  lastLineObj = line;
  capZh.textContent = line.zh || '';
  capPy.textContent = line.py || '';
  capEn.textContent = getEn(line) || '';
}

function playLine(line, onDone) {
  showCaption(line);
  if (line.bubbleZh) {
    activeBubble = { role: line.speaker, type: line.bubbleType || 'speech', text: line.bubbleZh };
  } else {
    activeBubble = null;
  }
  const text = speakLang === 'zh' ? line.zh : getEn(line);
  const lang = speakLang === 'zh' ? 'zh-CN' : 'en-US';
  speakingRole = line.speaker;
  speakWithGemini({
    text,
    role: line.speaker,
    lang,
    onEnd: () => {
      speakingRole = null;
      if (onDone) onDone();
    },
  });
}

// ============================================================================
// SHARED DRAWING PRIMITIVES (Soft Expressive Characters, Silver, Bubbles, Glow)
// ============================================================================
function drawCharacter({
  x, y, scale = 1, facing = 1, robe = '#3f6277', trim = '#dcb876', hat = 'bamboo',
  expression = 'happy', talking = false, armAngle = -0.25, prop = null, t = 0, nightAmt = 0,
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);
  const bounce = expression === 'laughing' ? Math.abs(Math.sin(t * 14)) * -5 : Math.sin(t * 2.4) * 1.8;
  ctx.translate(0, bounce);

  ctx.fillStyle = 'rgba(24, 18, 12, 0.2)';
  ctx.beginPath(); ctx.ellipse(0, 12, 32, 8, 0, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.translate(0, -10);
  ctx.fillStyle = lerpColor(robe, '#1c2b38', nightAmt * 0.65);
  ctx.strokeStyle = '#221a14'; ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-21, -60); ctx.quadraticCurveTo(0, -66, 21, -60);
  ctx.quadraticCurveTo(30, -26, 28, 14); ctx.quadraticCurveTo(0, 18, -28, 14);
  ctx.quadraticCurveTo(-30, -26, -21, -60);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  ctx.fillStyle = lerpColor(trim, '#6b583a', nightAmt * 0.65);
  ctx.beginPath(); ctx.moveTo(-10, -62); ctx.lineTo(12, -28); ctx.lineTo(2, -28); ctx.lineTo(-17, -60); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-27, -30, 54, 9, 4); ctx.fill(); ctx.stroke();

  // Front sleeve + arm
  ctx.save();
  ctx.translate(16, -52);
  ctx.rotate(armAngle + (talking ? Math.sin(t * 10) * 0.14 : 0));
  ctx.fillStyle = lerpColor(robe, '#1f303e', nightAmt * 0.65);
  ctx.beginPath();
  ctx.moveTo(-6, -8); ctx.quadraticCurveTo(18, -12, 30, -2);
  ctx.quadraticCurveTo(28, 16, 8, 14); ctx.quadraticCurveTo(-4, 10, -6, -8);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = lerpColor('#f8dec2', '#8c7966', nightAmt * 0.55);
  ctx.beginPath(); ctx.arc(32, 4, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  if (prop === 'hoe') {
    ctx.strokeStyle = '#6b4528'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(32, -28); ctx.lineTo(32, 68); ctx.stroke();
    ctx.fillStyle = '#475056'; ctx.beginPath(); ctx.roundRect(26, 62, 24, 9, 2); ctx.fill(); ctx.stroke();
  } else if (prop === 'bag') {
    ctx.fillStyle = '#cfa758'; ctx.beginPath(); ctx.arc(42, 10, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.restore();

  // Head
  ctx.save();
  ctx.translate(0, -84);
  ctx.fillStyle = lerpColor('#fae1c6', '#948270', nightAmt * 0.52);
  ctx.strokeStyle = '#221a14'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.fillStyle = 'rgba(222, 118, 98, 0.34)';
  ctx.beginPath(); ctx.ellipse(-10, 5, 4.5, 3, 0, 0, Math.PI * 2); ctx.ellipse(10, 5, 4.5, 3, 0, 0, Math.PI * 2); ctx.fill();

  const blink = (t % 3.5) > 3.36;
  ctx.strokeStyle = '#221a14'; ctx.fillStyle = '#221a14'; ctx.lineWidth = 2.1; ctx.lineCap = 'round';
  if (expression === 'laughing') {
    ctx.beginPath(); ctx.moveTo(-10, -1); ctx.quadraticCurveTo(-6, -8, -2, -1); ctx.moveTo(2, -1); ctx.quadraticCurveTo(6, -8, 10, -1); ctx.stroke();
  } else if (expression === 'sneaky') {
    ctx.beginPath(); ctx.moveTo(-10, -1); ctx.quadraticCurveTo(-6, -5, -2, -1); ctx.moveTo(2, -1); ctx.quadraticCurveTo(6, -5, 10, -1); ctx.stroke();
  } else if (blink) {
    ctx.beginPath(); ctx.moveTo(-10, -2); ctx.quadraticCurveTo(-6, 2, -2, -2); ctx.moveTo(2, -2); ctx.quadraticCurveTo(6, 2, 10, -2); ctx.stroke();
  } else {
    const sh = expression === 'nervous' ? Math.sin(t * 6) * 2 : 0;
    ctx.beginPath(); ctx.arc(-7 + sh, -2, 2.8, 0, Math.PI * 2); ctx.arc(7 + sh, -2, 2.8, 0, Math.PI * 2); ctx.fill();
  }

  // Mouth
  if (expression === 'shocked') {
    ctx.fillStyle = '#8a261c'; ctx.beginPath(); ctx.ellipse(0, 9, 5.5, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (talking) {
    ctx.fillStyle = '#8a261c'; ctx.beginPath(); ctx.ellipse(0, 9, 5.2, 2.8 + Math.abs(Math.sin(t * 17)) * 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (expression === 'laughing') {
    ctx.fillStyle = '#992d22'; ctx.beginPath(); ctx.moveTo(-8, 5); ctx.lineTo(8, 5); ctx.quadraticCurveTo(0, 19, -8, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (expression === 'nervous') {
    ctx.beginPath(); ctx.moveTo(-5, 11); ctx.quadraticCurveTo(0, 6, 5, 11); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(-5, 7); ctx.quadraticCurveTo(0, 12, 5, 7); ctx.stroke();
  }

  if (expression === 'nervous' || expression === 'shocked') {
    const dy = -12 + ((t * 26) % 12);
    ctx.fillStyle = '#89c4e8';
    ctx.beginPath(); ctx.moveTo(17, dy - 6); ctx.quadraticCurveTo(21, dy + 2, 17, dy + 5); ctx.quadraticCurveTo(13, dy + 2, 17, dy - 6); ctx.fill();
  }

  if (hat === 'bamboo') {
    ctx.save(); ctx.translate(0, -18);
    ctx.fillStyle = lerpColor('#dfc07a', '#635538', nightAmt * 0.65); ctx.strokeStyle = '#47321a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-44, 4); ctx.quadraticCurveTo(0, -25, 44, 4); ctx.quadraticCurveTo(0, 12, -44, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  } else if (hat === 'topknot') {
    ctx.fillStyle = '#241e1a';
    ctx.beginPath(); ctx.arc(0, -10, 20, Math.PI * 1.06, Math.PI * 1.94); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -27, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = trim; ctx.fillRect(-7, -24, 14, 3.5);
  } else if (hat === 'scarf') {
    ctx.fillStyle = '#2a231e'; ctx.beginPath(); ctx.arc(0, -10, 20.5, Math.PI * 1.04, Math.PI * 1.96); ctx.fill();
    ctx.fillStyle = '#c23a2a'; ctx.fillRect(-19, -17, 38, 5.5);
  }
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

function drawSyceeIngot(x, y, s = 1, sparkle = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createLinearGradient(-18, -12, 18, 12);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#dbe3eb'); g.addColorStop(1, '#8d9ba8');
  ctx.fillStyle = g; ctx.strokeStyle = '#3b4856'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, -3, 14, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-20, -4); ctx.quadraticCurveTo(-14, 12, 0, 12); ctx.quadraticCurveTo(14, 12, 20, -4);
  ctx.quadraticCurveTo(8, 3, 0, 3); ctx.quadraticCurveTo(-8, 3, -20, -4);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  if (sparkle > 0.3) {
    ctx.fillStyle = '#fff9d6'; ctx.beginPath(); ctx.arc(-8, -10, 3.5 * sparkle, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawBubble(x, y, text, type = 'speech') {
  ctx.save();
  ctx.font = '700 24px "Noto Serif SC", serif';
  const tw = ctx.measureText(text).width;
  const bw = Math.max(185, tw + 42);
  const bh = 56;
  const bx = clamp(x, bw / 2 + 70, 1280 - bw / 2 - 24);
  const by = Math.max(58, y);

  ctx.fillStyle = 'rgba(252, 247, 234, 0.97)';
  ctx.strokeStyle = '#5c3c22'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 20); ctx.fill(); ctx.stroke();

  if (type === 'thought') {
    ctx.beginPath(); ctx.arc(bx, by + bh / 2 + 9, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(bx - 4, by + bh / 2 + 21, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(bx - 9, by + bh / 2); ctx.lineTo(bx, by + bh / 2 + 15); ctx.lineTo(bx + 9, by + bh / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#1e150e'; ctx.textAlign = 'center';
  ctx.fillText(text, bx, by + 8);
  ctx.restore();
}

function drawGlowCue(x, y, r, t) {
  ctx.save();
  for (let i = 0; i < 2; i++) {
    const p = (t * 0.95 + i * 0.5) % 1;
    ctx.strokeStyle = `rgba(255, 224, 120, ${(1 - p) * 0.9})`;
    ctx.lineWidth = 3.5 * (1 - p) + 1;
    ctx.beginPath(); ctx.arc(x, y, r * 0.5 + p * r * 0.9, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}

function drawQingLvSkyAndPeaks(W, H, t, nightAmt = 0) {
  const skyG = ctx.createLinearGradient(0, 0, 0, H * 0.6);
  skyG.addColorStop(0, lerpColor('#d8be8e', '#1a2738', nightAmt));
  skyG.addColorStop(0.65, lerpColor('#ead6ae', '#2c4158', nightAmt));
  skyG.addColorStop(1, lerpColor('#f3e7ca', '#4b5e70', nightAmt));
  ctx.fillStyle = skyG; ctx.fillRect(-450, -300, W + 900, H + 600);

  // Vermilion Sun or Full Moon
  if (nightAmt < 0.6) {
    ctx.save(); ctx.globalAlpha = clamp(1 - nightAmt * 1.4, 0, 1);
    ctx.fillStyle = '#dc4c24'; ctx.beginPath(); ctx.arc(760, 175, 40, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,245,222,0.85)'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.restore();
  }
  if (nightAmt > 0.15) {
    ctx.save(); ctx.globalAlpha = nightAmt;
    ctx.fillStyle = '#fff8dc'; ctx.beginPath(); ctx.arc(920, 145, 44, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Blue-green mineral peaks
  const peak = (pts, topC, botC) => {
    const g = ctx.createLinearGradient(0, 160, 0, 440);
    g.addColorStop(0, lerpColor(topC, '#182b40', nightAmt * 0.78));
    g.addColorStop(0.55, lerpColor('#2d8a88', '#1e444c', nightAmt * 0.78));
    g.addColorStop(1, lerpColor(botC, '#2d4d48', nightAmt * 0.78));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(30,42,38,0.72)'; ctx.lineWidth = 2; ctx.stroke();
  };
  peak([[-300, 440], [110, 220], [310, 330], [510, 190], [700, 315], [960, 200], [1220, 320], [1600, 440]], '#1f6196', '#7eb88c');
  peak([[-300, 445], [220, 305], [440, 405], [880, 325], [1150, 290], [1600, 445]], '#236f8c', '#69a67f');

  const mist = ctx.createLinearGradient(0, 390, 0, 455);
  mist.addColorStop(0, 'rgba(246,238,216,0)');
  mist.addColorStop(0.5, 'rgba(246,238,216,0.72)');
  mist.addColorStop(1, 'rgba(246,238,216,0)');
  ctx.fillStyle = mist; ctx.fillRect(-450, 390, W + 900, 68);
}

// ============================================================================
// RENDER 1: LIVING FOLKLORE TOWN (墨韵小镇 — 6 Completed Villagers + Story #7!)
// ============================================================================
let selectedVillagerId = null;

function renderTown(W, H, t) {
  drawQingLvSkyAndPeaks(W, H, t, 0);

  // Rolling Jade Town Meadow & Winding Lotus River
  const meadow = ctx.createLinearGradient(0, 425, 0, H + 150);
  meadow.addColorStop(0, '#9ec8a2');
  meadow.addColorStop(0.35, '#b6c98b');
  meadow.addColorStop(1, '#8ba360');
  ctx.fillStyle = meadow; ctx.fillRect(-450, 428, W + 900, H + 300);

  // Jade Lotus River curving through town
  ctx.fillStyle = '#7db8a8';
  ctx.beginPath();
  ctx.moveTo(-200, 645);
  ctx.quadraticCurveTo(420, 560, 790, 645);
  ctx.quadraticCurveTo(1060, 705, 1480, 625);
  ctx.lineTo(1480, 735);
  ctx.quadraticCurveTo(1020, 785, 760, 705);
  ctx.quadraticCurveTo(390, 635, -200, 720);
  ctx.closePath();
  ctx.fill();

  // Golden Rice Field Patch (Villager 1: 守株待兔 Farmer working hard!)
  for (let i = 0; i < 16; i++) {
    const rx = 95 + i * 16;
    const sw = Math.sin(t * 3 + i * 0.6) * 7;
    ctx.strokeStyle = '#cfa03c'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(rx, 608); ctx.quadraticCurveTo(rx + sw * 0.5, 586, rx + sw, 570); ctx.stroke();
  }

  // Mended Sturdy Sheepfold Fence (Villager 3: 亡羊补牢!)
  ctx.strokeStyle = '#734a28'; ctx.lineWidth = 4;
  for (let fx = 860; fx <= 1000; fx += 24) {
    ctx.beginPath(); ctx.moveTo(fx, 470); ctx.lineTo(fx, 512); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(855, 482); ctx.lineTo(1008, 482); ctx.moveTo(855, 502); ctx.lineTo(1008, 502); ctx.stroke();
  // Cute happy white sheep inside fence!
  ctx.fillStyle = '#fbf7ee'; ctx.strokeStyle = '#241c16'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(975, 504, 15, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(960, 498, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Temple Bell Pavilion (Villager 5: 掩耳盗铃!)
  ctx.fillStyle = '#a83428'; ctx.strokeStyle = '#221810'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(1045, 475); ctx.quadraticCurveTo(1110, 435, 1175, 475); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#b9893d';
  ctx.beginPath(); ctx.moveTo(1098, 482); ctx.lineTo(1122, 482); ctx.lineTo(1128, 512); ctx.lineTo(1092, 512); ctx.closePath(); ctx.fill(); ctx.stroke();

  // CENTERPIECE: Story #7 Zhang San's Lantern Courtyard (此地无银三百两!)
  const cX = 640, cY = 472;
  if (!story7Completed) drawGlowCue(cX, cY + 12, 92, t);
  ctx.fillStyle = '#eedbc0'; ctx.strokeStyle = '#221810'; ctx.lineWidth = 2.2;
  ctx.fillRect(cX - 68, cY - 12, 136, 76); ctx.strokeRect(cX - 68, cY - 12, 136, 76);
  ctx.fillStyle = '#323942';
  ctx.beginPath(); ctx.moveTo(cX - 88, cY - 10); ctx.quadraticCurveTo(cX, cY - 62, cX + 88, cY - 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  // Courtyard sign plaque
  ctx.fillStyle = '#c23a2a';
  ctx.beginPath(); ctx.roundRect(cX - 62, cY - 56, 124, 26, 6); ctx.fill();
  ctx.fillStyle = '#fff6e0'; ctx.font = '700 13px "Noto Serif SC", serif'; ctx.textAlign = 'center';
  ctx.fillText(story7Completed ? '✓ 此地无银三百两' : '🏮 #7 此地无银三百两', cX, cY - 38);

  // Zhang San (+ Wang Er if completed!) outside Story #7 Courtyard
  drawCharacter({
    x: story7Completed ? cX - 28 : cX,
    y: cY + 62,
    scale: 0.72,
    robe: '#3d5d75',
    trim: '#d8b473',
    hat: 'topknot',
    expression: story7Completed ? 'laughing' : 'nervous',
    t,
  });
  if (story7Completed) {
    drawCharacter({
      x: cX + 32,
      y: cY + 62,
      scale: 0.72,
      facing: -1,
      robe: '#664155',
      trim: '#d8b473',
      hat: 'scarf',
      expression: 'laughing',
      t,
    });
  }

  // Render all 6 Completed Reformed Villagers Living Happily Together!
  VILLAGERS.forEach((v) => {
    const isSel = selectedVillagerId === v.id;
    if (isSel) drawGlowCue(v.x, v.y - 36, 56, t);

    if (v.isFrog) {
      // Stone well + Happy Green Frog hopped OUT beside Sea Turtle!
      ctx.fillStyle = '#9b9488'; ctx.strokeStyle = '#221810'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(v.x - 42, v.y + 4, 24, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#4e9453';
      ctx.beginPath(); ctx.ellipse(v.x, v.y - 6 - Math.abs(Math.sin(t * 3.5)) * 8, 17, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(v.x - 6, v.y - 16, 4.5, 0, Math.PI * 2); ctx.arc(v.x + 6, v.y - 16, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(v.x - 6, v.y - 16, 2, 0, Math.PI * 2); ctx.arc(v.x + 6, v.y - 16, 2, 0, Math.PI * 2); ctx.fill();
    } else {
      const sw = v.prop === 'hoe' ? Math.sin(t * 4) * 0.55 : 0;
      drawCharacter({
        x: v.x,
        y: v.y,
        scale: 0.78,
        robe: v.robe,
        trim: v.trim,
        hat: v.hat,
        prop: v.prop,
        armAngle: -0.35 + sw,
        expression: isSel ? 'laughing' : 'happy',
        talking: isSel && speakingRole === v.role,
        t,
      });
    }

    // Small neat idiom nameplate under each villager
    ctx.fillStyle = 'rgba(248, 240, 222, 0.92)';
    ctx.strokeStyle = 'rgba(92, 60, 34, 0.55)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(v.x - 42, v.y + 14, 84, 22, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#221810'; ctx.font = '700 12.5px "Noto Serif SC", serif'; ctx.textAlign = 'center';
    ctx.fillText(v.idiom, v.x, v.y + 29);

    if (isSel && activeBubble && activeBubble.role === v.role) {
      drawBubble(v.x, v.y - 125, v.bubbleZh, 'speech');
    }
  });
}

// ============================================================================
// RENDER 2: FLAGSHIP VOICE-INTERACTIVE STORY #7 (此地无银三百两)
// ============================================================================
function initStory7() {
  stopAllVoice();
  speakingRole = null;
  activeBubble = null;
  activeTarget = null;
  voiceDock.classList.add('hidden');
  moralOverlay.classList.remove('show');
  phase = 'idle';
  phaseTime = 0;
  setCam(0, 0, 1);
  s7 = {
    zhangX: 400, silverDropP: 0, sandFillP: 0, sign1: false, sign2: false,
    nightAmt: 0, wangVisible: false, wangX: 930, wangY: 425, wangHasBag: false,
  };
}

function advanceStory7(next) {
  phase = next;
  phaseTime = 0;
  activeTarget = null;
  voiceDock.classList.add('hidden');

  if (next === 's_intro') {
    setCam(-40, 20, 1.08);
    playClink();
    playLine(STORY7.intro, () => phase === 's_intro' && advanceStory7('s_wait_silver'));
  } else if (next === 's_wait_silver') {
    setCam(-95, 58, 1.34);
  } else if (next === 's_drop_silver') {
    playClink();
    setCam(-10, 82, 1.48);
    playLine(STORY7.dropSilver, () => phase === 's_drop_silver' && advanceStory7('s_fill_intro'));
  } else if (next === 's_fill_intro') {
    setCam(10, 95, 1.56);
    playLine(STORY7.fillHoleNarr, () => phase === 's_fill_intro' && advanceStory7('s_wait_hole'));
  } else if (next === 's_fill_hole') {
    playBonk();
    triggerHaptic([35, 25, 65]);
    setCam(0, 62, 1.32);
  } else if (next === 's_advise_intro') {
    setCam(-95, 45, 1.3);
    playLine(STORY7.adviseIntro, () => phase === 's_advise_intro' && openAdviseDock());
  } else if (next === 's_magic_spell') {
    setCam(-10, 50, 1.25);
    playLine(STORY7.magicSpellPrompt, () => {
      if (phase === 's_magic_spell') phase = 's_wait_spell';
    });
  } else if (next === 's_sign_hammered') {
    s7.sign1 = true;
    playBonk();
    triggerHaptic([55, 30, 75]);
    setCam(-10, 45, 1.2);
    setTimeout(() => phase === 's_sign_hammered' && advanceStory7('s_wang_peek'), 1600);
  } else if (next === 's_wang_peek') {
    s7.wangVisible = true;
    setCam(230, 18, 1.35);
    playPluck(4, 0.5);
    playLine(STORY7.wangPeek, () => phase === 's_wang_peek' && openWangRecordDock());
  } else if (next === 's_wang_steal') {
    s7.wangHasBag = true;
    setCam(90, 45, 1.22);
    if (customWangAudioUrl) {
      // Replay the CHILD'S OWN RECORDED VOICE right inside the story while Wang Er steals & lip-syncs!
      activeBubble = { role: 'wanger', type: 'speech', text: '🎙️ 嘿嘿嘿……' };
      speakingRole = 'wanger';
      const a = new Audio(customWangAudioUrl);
      a.onended = () => {
        speakingRole = null;
        if (phase === 's_wang_steal') advanceStory7('s_morning');
      };
      a.play().catch(() => {
        speakingRole = null;
        playLine(STORY7.wangDefault, () => phase === 's_wang_steal' && advanceStory7('s_morning'));
      });
    } else {
      playLine(STORY7.wangDefault, () => phase === 's_wang_steal' && advanceStory7('s_morning'));
    }
  } else if (next === 's_morning') {
    s7.sign2 = true;
    s7.wangVisible = false;
    setCam(-20, 35, 1.14);
    playPluck(5, 0.5);
    playLine(STORY7.morningNarr, () => phase === 's_morning' && advanceStory7('s_wait_zhang2'));
  } else if (next === 's_zhang_shock') {
    setCam(-100, 48, 1.32);
    playLine(STORY7.zhangShocked, () => phase === 's_zhang_shock' && finishStory7());
  }
}

function finishStory7() {
  story7Completed = true;
  phase = 'moral';
  activeBubble = null;
  setCam(0, 0, 1);
  playStampFanfare();
  triggerHaptic([35, 25, 80]);
  moralEnText.textContent = getEn(STORY7.moral);
  moralOverlay.classList.add('show');
  playLine(STORY7.moral);
}

// ============================================================================
// VOICE INTERACTIVITY 1: "ADVISE ZHANG SAN!" (Live Gemini 3.5 Flash Lite + TTS!)
// ============================================================================
function openAdviseDock() {
  phase = 's_wait_advice';
  voiceDock.classList.remove('hidden');
  voiceDock.innerHTML = `
    <div style="font-size:13px; font-weight:800; color:#f3cf82;">🎙️ Advise Zhang San! Tell him NOT to put up that sign:</div>
    <div class="dock-row">
      <button id="adviseMicBtn" class="mic-btn">🎙️ Speak Advice</button>
      <input id="adviseInput" class="advice-input" type="text" placeholder="Or type advice: Don't put up that sign!" />
      <button id="adviseSendBtn" class="mic-btn secondary">Send →</button>
    </div>
  `;

  const sendAdvice = async (adviceText) => {
    const clean = (adviceText || '').trim() || "Don't put up that sign, thieves will know!";
    voiceDock.innerHTML = `<div style="font-size:14px; font-weight:700; color:#f6dfaa;">✨ Zhang San heard: "${clean}" — thinking...</div>`;
    try {
      const headers = { 'Content-Type': 'application/json' };
      const k = getStoredGeminiKey();
      if (k) headers['X-Gemini-Key'] = k;
      const res = await fetch('/api/advise', {
        method: 'POST',
        headers,
        body: JSON.stringify({ advice: clean, useSinglish }),
      });
      const reply = await res.json();
      voiceDock.classList.add('hidden');
      playLine(
        {
          speaker: 'zhangsan',
          bubbleType: 'speech',
          bubbleZh: reply.bubbleZh || '不写的话，怎么知道没银子？',
          zh: reply.zh,
          py: reply.py || '',
          en: reply.en,
          singlish: reply.en,
        },
        () => advanceStory7('s_magic_spell')
      );
    } catch {
      voiceDock.classList.add('hidden');
      advanceStory7('s_magic_spell');
    }
  };

  document.getElementById('adviseSendBtn').onclick = () => sendAdvice(document.getElementById('adviseInput').value);
  document.getElementById('adviseInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendAdvice(e.target.value);
  });

  const micBtn = document.getElementById('adviseMicBtn');
  micBtn.onclick = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      sendAdvice("Hey Zhang San, don't put up that sign! Thieves will steal your silver!");
      return;
    }
    const rec = new SR();
    rec.lang = speakLang === 'zh' ? 'zh-CN' : 'en-SG';
    micBtn.classList.add('recording');
    micBtn.textContent = '🔴 Listening...';
    rec.onresult = (ev) => {
      const transcript = ev.results?.[0]?.[0]?.transcript || '';
      sendAdvice(transcript);
    };
    rec.onerror = () => {
      micBtn.classList.remove('recording');
      micBtn.textContent = '🎙️ Speak Advice';
    };
    rec.start();
  };
}

// ============================================================================
// VOICE INTERACTIVITY 2: MAGIC SPELL ("Say 此地无银三百两 to hammer the sign!")
// ============================================================================
function openMagicSpellDock() {
  phase = 's_wait_spell';
  voiceDock.classList.remove('hidden');
  voiceDock.innerHTML = `
    <div style="font-size:14px; font-weight:800; color:#f3cf82;">✨ Magic Spell · Say <span style="font-size:18px; color:#fff;">“此地无银三百两”</span> out loud to hammer the sign!</div>
    <div class="dock-row">
      <button id="spellMicBtn" class="mic-btn">🎙️ Say the Idiom</button>
      <button id="spellTapBtn" class="mic-btn secondary">🔨 Or Tap Sign Directly</button>
    </div>
  `;
  document.getElementById('spellTapBtn').onclick = () => advanceStory7('s_sign_hammered');
  const micBtn = document.getElementById('spellMicBtn');
  micBtn.onclick = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return advanceStory7('s_sign_hammered');
    const rec = new SR();
    rec.lang = 'zh-CN';
    micBtn.classList.add('recording');
    micBtn.textContent = '🔴 Listening for 此地无银三百两...';
    rec.onresult = () => {
      advanceStory7('s_sign_hammered');
    };
    rec.onerror = () => advanceStory7('s_sign_hammered');
    rec.start();
  };
}

// ============================================================================
// VOICE INTERACTIVITY 3: RECORD WANG ER'S VOICE (Replays right inside the story!)
// ============================================================================
function openWangRecordDock() {
  phase = 's_wait_wang';
  customWangAudioUrl = null;
  voiceDock.classList.remove('hidden');
  voiceDock.innerHTML = `
    <div style="font-size:14.5px; font-weight:800; color:#f3cf82;">🎭 Your turn to be Wang Er! Record what sneaky Wang Er says — your voice will play in the story!</div>
    <div class="dock-row">
      <button id="recWangBtn" class="mic-btn">🎙️ Record Wang Er's Line (4s)</button>
    </div>
  `;

  const recBtn = document.getElementById('recWangBtn');
  recBtn.onclick = async () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (e) => e.data.size > 0 && recordedChunks.push(e.data);
      mediaRecorder.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(recordedChunks, { type: 'audio/webm' });
        customWangAudioUrl = URL.createObjectURL(blob);
        voiceDock.classList.add('hidden');
        advanceStory7('s_wang_steal');
      };
      recBtn.classList.add('recording');
      recBtn.textContent = '🔴 Recording... Speak as Wang Er! (Tap to finish)';
      mediaRecorder.start();
      setTimeout(() => {
        if (mediaRecorder && mediaRecorder.state === 'recording') mediaRecorder.stop();
      }, 4200);
    } catch {
      voiceDock.classList.add('hidden');
      advanceStory7('s_wang_steal');
    }
  };
}

function renderStory7(W, H, t, dt) {
  const targetNight = phase === 's_wang_peek' || phase === 's_wait_wang' || phase === 's_wang_steal' ? 0.88 : 0.1;
  s7.nightAmt = lerp(s7.nightAmt, targetNight, dt * 2.5);

  if (phase === 's_drop_silver') s7.silverDropP = Math.min(1, s7.silverDropP + dt * 0.72);
  else if (phase === 's_fill_hole') {
    s7.sandFillP = Math.min(1, s7.sandFillP + dt * 0.42); // Unhurried 3-scoop animated burying!
    if (s7.sandFillP >= 1) advanceStory7('s_advise_intro');
  } else if (phase === 's_wang_steal') {
    const p = easeInOut(seg(phaseTime, 0, 2.2));
    s7.wangX = lerp(930, 765, p);
    s7.wangY = lerp(425, 575, p);
  }

  drawQingLvSkyAndPeaks(W, H, t, s7.nightAmt);

  // Courtyard House & Wall
  ctx.fillStyle = lerpColor('#ead7b8', '#464e56', s7.nightAmt * 0.8);
  ctx.fillRect(-40, 285, 290, 265);
  ctx.fillStyle = '#2f353d';
  ctx.beginPath(); ctx.moveTo(-60, 290); ctx.quadraticCurveTo(130, 240, 305, 275); ctx.lineTo(265, 302); ctx.lineTo(-60, 302); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.translate(278, 295); ctx.rotate(Math.sin(t * 2) * 0.08);
  ctx.fillStyle = '#c93828'; ctx.strokeStyle = '#221810'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, 26, 16, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();

  ctx.fillStyle = lerpColor('#d8c6a6', '#3a4652', s7.nightAmt * 0.82);
  ctx.fillRect(775, 395, 550, 155);
  ctx.fillStyle = '#2d343c'; ctx.fillRect(765, 382, 570, 16);

  ctx.fillStyle = lerpColor('#c7ab7c', '#26333a', s7.nightAmt * 0.82);
  ctx.fillRect(-350, 535, W + 700, 260);

  // Open Dark Dirt Hole
  const holeX = 635, holeY = 598;
  const buried = s7.sandFillP >= 0.95 && phase !== 's_morning' && phase !== 's_wait_zhang2' && phase !== 's_zhang_shock';
  if (!buried) {
    ctx.fillStyle = '#3c2918'; ctx.strokeStyle = '#24170c'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(holeX, holeY, 68, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Gleaming Silver Sycee Ingots (元宝)
  if (!s7.sign1 && !s7.wangHasBag) {
    const dp = easeInOut(s7.silverDropP);
    const ix = lerp(505, holeX, dp);
    const iy = lerp(572, holeY - 2, dp) - Math.sin(dp * Math.PI) * 55;
    const sp = 0.5 + 0.5 * Math.sin(t * 6);
    if (phase === 's_wait_silver') {
      activeTarget = { id: 'silver', x: ix, y: iy, r: 74 };
      drawGlowCue(ix, iy, 76, t);
    }
    if (dp < 0.25) {
      ctx.fillStyle = '#7c512d'; ctx.strokeStyle = '#221810'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(ix - 42, iy + 8, 84, 12, 4); ctx.fill(); ctx.stroke();
    }
    ctx.save(); ctx.globalAlpha = clamp(1 - s7.sandFillP * 1.25, 0, 1);
    drawSyceeIngot(ix - 20, iy, 1.0, sp);
    drawSyceeIngot(ix + 20, iy, 1.0, 1 - sp);
    drawSyceeIngot(ix, iy - 14, 1.08, sp);
    ctx.restore();
  }

  // Upgraded Physical Sand-Shoveling & Layered Textured Dirt Mound Animation!
  if (phase === 's_wait_hole') {
    activeTarget = { id: 'hole', x: holeX, y: holeY, r: 80 };
    drawGlowCue(holeX, holeY, 84, t);
  }
  if (s7.sandFillP > 0.02 && phase !== 's_morning' && phase !== 's_wait_zhang2' && phase !== 's_zhang_shock') {
    const p = easeOut(s7.sandFillP);
    const mH = 48 * p;
    // Layered soft earth mound with warm sunlit gradient (NOT a flat brown triangle!)
    const mg = ctx.createRadialGradient(holeX - 14, holeY - mH * 0.55, 8, holeX, holeY + 6, 78);
    mg.addColorStop(0, lerpColor('#c7a069', '#3d4c52', s7.nightAmt * 0.8));
    mg.addColorStop(0.6, lerpColor('#9a7344', '#2d3b40', s7.nightAmt * 0.8));
    mg.addColorStop(1, lerpColor('#6f4e2a', '#212c30', s7.nightAmt * 0.8));
    ctx.fillStyle = mg;
    ctx.strokeStyle = '#3d2916';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(holeX - 74, holeY + 10);
    ctx.bezierCurveTo(holeX - 48, holeY + 6 - mH * 1.15, holeX + 48, holeY + 6 - mH * 1.15, holeX + 74, holeY + 10);
    ctx.quadraticCurveTo(holeX, holeY + 20, holeX - 74, holeY + 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Organic soil pebbles & texture dots on the mound
    ctx.fillStyle = lerpColor('#5c3e1e', '#1c2428', s7.nightAmt * 0.75);
    [[-34, 2, 4], [-12, -12, 3.5], [18, -8, 4.5], [38, 4, 3], [2, 5, 3.8]].forEach(([px, py, pr]) => {
      if (p > 0.35) {
        ctx.beginPath(); ctx.ellipse(holeX + px, holeY + py * p, pr, pr * 0.65, 0.2, 0, Math.PI * 2); ctx.fill();
      }
    });

    // Animated Wooden Shovel + Flying Sand Clods & Dust Puffs during burying!
    if (phase === 's_fill_hole') {
      const scoopCycle = (s7.sandFillP * 3) % 1;
      const scoopAngle = Math.sin(scoopCycle * Math.PI) * 0.9 - 0.5;
      const shovelX = holeX + 66 - Math.sin(scoopCycle * Math.PI) * 38;
      const shovelY = holeY - 42 + Math.sin(scoopCycle * Math.PI) * 26;

      // Wooden Shovel swooping in!
      ctx.save();
      ctx.translate(shovelX, shovelY);
      ctx.rotate(scoopAngle);
      ctx.strokeStyle = '#5e3c20'; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -68); ctx.lineTo(0, 12); ctx.stroke();
      ctx.fillStyle = '#6c757d'; ctx.strokeStyle = '#221a12'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-16, 10, 32, 24, 6); ctx.fill(); ctx.stroke();
      ctx.restore();

      // Arcing sand clods & golden dust clouds!
      for (let g = 0; g < 12; g++) {
        const gp = (scoopCycle + g * 0.08) % 1;
        const gx = holeX + 45 - gp * 88 + (hash(g) - 0.5) * 24;
        const gy = holeY - 12 - Math.sin(gp * Math.PI) * (58 + hash(g + 5) * 28);
        ctx.fillStyle = g % 3 === 0 ? `rgba(222, 194, 140, ${1 - gp})` : `rgba(155, 114, 64, ${1 - gp * 0.7})`;
        ctx.beginPath();
        ctx.arc(gx, gy, 3 + hash(g + 10) * 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Wooden Signs (Bigger board & bold 22px calligraphy so kids can read every character!)
  const drawWoodSign = (sx, sy, txt, tilt) => {
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(tilt);
    ctx.fillStyle = '#6c4424'; ctx.fillRect(-7, -30, 14, 48);
    ctx.fillStyle = '#f2dfb8'; ctx.strokeStyle = '#4a2e16'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-34, -206, 68, 182, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e150e'; ctx.font = '700 22px "Noto Serif SC", serif'; ctx.textAlign = 'center';
    txt.split('').forEach((c, i) => ctx.fillText(c, 0, -178 + i * 24));
    ctx.restore();
  };
  if (phase === 's_wait_spell') {
    activeTarget = { id: 'sign', x: 590, y: 485, r: 92 };
    drawGlowCue(590, 485, 92, t);
    ctx.save(); ctx.globalAlpha = 0.68; drawWoodSign(590, 575, '此地无银三百两', -0.05); ctx.restore();
  }
  if (s7.sign1) drawWoodSign(590, 575, '此地无银三百两', -0.05);
  if (s7.sign2) drawWoodSign(718, 578, '隔壁王二不曾偷', 0.07);

  // Zhang San
  const zTarget = phase === 's_wait_zhang2';
  const zExpr = phase === 's_sign_hammered' ? 'laughing' : phase === 's_wait_zhang2' || phase === 's_zhang_shock' ? 'shocked' : 'nervous';
  if (zTarget) {
    activeTarget = { id: 'zhangsan', x: s7.zhangX, y: 500, r: 90 };
    drawGlowCue(s7.zhangX, 500, 88, t);
  }
  if (phase !== 's_wang_peek' && phase !== 's_wait_wang' && phase !== 's_wang_steal') {
    drawCharacter({
      x: s7.zhangX, y: 575, scale: 1.15, robe: '#3d5d75', trim: '#d8b473', hat: 'topknot',
      expression: zExpr, talking: speakingRole === 'zhangsan', armAngle: zExpr === 'shocked' ? -1.35 : -0.35, t, nightAmt: s7.nightAmt * 0.45,
    });
    if (activeBubble && activeBubble.role === 'zhangsan') {
      drawBubble(s7.zhangX + 20, 365, activeBubble.text, activeBubble.type);
    }
  }

  // Wang Er
  if (s7.wangVisible) {
    if (phase === 's_wait_wang') {
      activeTarget = { id: 'wanger', x: s7.wangX, y: s7.wangY - 70, r: 86 };
      drawGlowCue(s7.wangX, s7.wangY - 70, 82, t);
    }
    drawCharacter({
      x: s7.wangX, y: s7.wangY, scale: phase === 's_wang_steal' ? 1.14 : 0.96, facing: -1,
      robe: '#664155', trim: '#d8b473', hat: 'scarf',
      expression: phase === 's_wang_steal' ? 'laughing' : 'sneaky',
      talking: speakingRole === 'wanger', prop: s7.wangHasBag ? 'bag' : null, t, nightAmt: s7.nightAmt * 0.35,
    });
    if (activeBubble && activeBubble.role === 'wanger') {
      drawBubble(s7.wangX - 30, s7.wangY - 195, activeBubble.text, activeBubble.type);
    }
  }
}

// ============================================================================
// MODE SWITCHING + MAIN LOOP + PAN / ZOOM / CLICK HANDLERS
// ============================================================================
function enterTownMode() {
  mode = 'town';
  stopAllVoice();
  voiceDock.classList.add('hidden');
  startVeil.classList.add('hidden');
  moralOverlay.classList.remove('show');
  zoomControls.classList.remove('hidden');
  enterStory7Btn.classList.remove('hidden');
  backTownBtn.classList.add('hidden');
  slipHdr.textContent = '小镇';
  slipChars.textContent = '墨韵小镇';
  slipSeal.textContent = '镇';
  headerSub.textContent = story7Completed
    ? 'Living Folklore Town · 7 Stories Completed! Zhang San & Wang Er Joined!'
    : 'Living Folklore Town · 6 Stories Completed · Story #7 Ready';
  setCam(0, 0, 1);
  if (story7Completed) {
    showCaption({
      zh: '太棒了！张三和王二学会道理后，现在也成了墨韵小镇里的好邻居！',
      py: 'Tài bàng le! Zhāng Sān hé Wáng Èr xiànzài yě chéng le hǎo línjū!',
      en: 'Amazing! After learning their lesson, Zhang San & Wang Er now live happily in Fable Village as honest friends!',
      singlish: 'Shiok! Zhang San and Wang Er learned their lesson and are now good buddies in Fable Village!',
    });
  }
}

function enterStory7Mode() {
  mode = 'story7';
  selectedVillagerId = null;
  zoomControls.classList.add('hidden');
  enterStory7Btn.classList.add('hidden');
  backTownBtn.classList.remove('hidden');
  slipHdr.textContent = '成语';
  slipChars.textContent = '此地无银三百两';
  slipSeal.textContent = '银';
  headerSub.textContent = 'Story #7 · 此地无银三百两';

  initStory7();
  startVeil.classList.remove('hidden');
  showCaption(STORY7.intro);

  // Preload all Story #7 Gemini 3.8 Flash TTS lines in parallel!
  const items = Object.values(STORY7).map((l) => ({
    role: l.speaker,
    text: speakLang === 'zh' ? l.zh : getEn(l),
  }));
  beginStory7Btn.disabled = true;
  beginStory7Btn.style.opacity = '0.7';
  preloadWrap.style.opacity = '1';
  preloadBar.style.width = '5%';
  preloadPromise = preloadStoryAudio(items, (done, total) => {
    const pct = Math.round((done / Math.max(1, total)) * 100);
    preloadBar.style.width = `${pct}%`;
    if (done >= total) {
      beginStory7Btn.disabled = false;
      beginStory7Btn.style.opacity = '1';
      setTimeout(() => { preloadWrap.style.opacity = '0'; }, 350);
    }
  });
}

function tick(now) {
  const dt = Math.min(0.05, (now - lastTs) / 1000);
  lastTs = now;
  worldTime += dt;
  if (mode === 'story7') phaseTime += dt;

  const ease = 1 - Math.exp(-dt * 4.2);
  cam.x = lerp(cam.x, cam.tx, ease);
  cam.y = lerp(cam.y, cam.ty, ease);
  cam.zoom = lerp(cam.zoom, cam.tzoom, ease);

  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(cam.zoom, cam.zoom);
  ctx.translate(-W / 2 - cam.x, -H / 2 - cam.y);

  if (mode === 'town') renderTown(W, H, worldTime);
  else renderStory7(W, H, worldTime, dt);

  ctx.restore();
  requestAnimationFrame(tick);
}

// Pan & Zoom in Living Folklore Town
canvas.addEventListener('mousedown', (e) => {
  if (mode !== 'town') return;
  dragging = true;
  draggedDist = 0;
  dragStart = { x: e.clientX, y: e.clientY, cx: cam.tx, cy: cam.ty };
});
window.addEventListener('mousemove', (e) => {
  if (!dragging || mode !== 'town') return;
  const dx = e.clientX - dragStart.x;
  const dy = e.clientY - dragStart.y;
  draggedDist = Math.hypot(dx, dy);
  cam.tx = clamp(dragStart.cx - dx / cam.zoom, -360, 360);
  cam.ty = clamp(dragStart.cy - dy / cam.zoom, -180, 180);
});
window.addEventListener('mouseup', () => { dragging = false; });

canvas.addEventListener('wheel', (e) => {
  if (mode !== 'town') return;
  e.preventDefault();
  cam.tzoom = clamp(cam.tzoom - e.deltaY * 0.0012, 0.85, 2.2);
}, { passive: false });

// Click Handler for BOTH Living Town Villagers AND Story #7 Interactive Targets!
canvas.addEventListener('click', (e) => {
  if (draggedDist > 8) return;
  const rect = canvas.getBoundingClientRect();
  const sx = ((e.clientX - rect.left) / rect.width) * canvas.width;
  const sy = ((e.clientY - rect.top) / rect.height) * canvas.height;
  const wx = (sx - canvas.width / 2) / cam.zoom + canvas.width / 2 + cam.x;
  const wy = (sy - canvas.height / 2) / cam.zoom + canvas.height / 2 + cam.y;

  if (mode === 'town') {
    // Check Story #7 Courtyard in center (640, 472)
    if (Math.hypot(wx - 640, wy - 485) < 95) {
      triggerHaptic(22);
      playPluck(5);
      enterStory7Mode();
      return;
    }
    // Check the 6 Living Reformed Villagers!
    for (const v of VILLAGERS) {
      if (Math.hypot(wx - v.x, wy - (v.y - 35)) < 68) {
        triggerHaptic(18);
        selectedVillagerId = v.id;
        setCam(clamp(v.x - 640, -340, 340), clamp(v.y - 380, -160, 160), 1.68);
        playLine({ speaker: v.role, bubbleType: 'speech', bubbleZh: v.bubbleZh, zh: v.zh, py: v.py, en: v.en, singlish: v.singlish });
        return;
      }
    }
    return;
  }

  // Story #7 Sequential Targets
  if (activeTarget && Math.hypot(wx - activeTarget.x, wy - activeTarget.y) <= activeTarget.r + 45) {
    triggerHaptic(22);
    if (phase === 's_wait_silver') advanceStory7('s_drop_silver');
    else if (phase === 's_wait_hole') advanceStory7('s_fill_hole');
    else if (phase === 's_wait_spell') advanceStory7('s_sign_hammered');
    else if (phase === 's_wait_wang') advanceStory7('s_wang_steal');
    else if (phase === 's_wait_zhang2') advanceStory7('s_zhang_shock');
  }
});

// UI Buttons
zoomInBtn.onclick = () => { cam.tzoom = clamp(cam.tzoom + 0.3, 0.85, 2.2); };
zoomOutBtn.onclick = () => { cam.tzoom = clamp(cam.tzoom - 0.3, 0.85, 2.2); };
resetCamBtn.onclick = () => { selectedVillagerId = null; activeBubble = null; setCam(0, 0, 1); };
enterStory7Btn.onclick = () => enterStory7Mode();
goTownBtn.onclick = () => { window.location.href = '/world3d.html'; };
backTownBtn.onclick = () => { window.location.href = '/world3d.html'; };
returnTownBtn.onclick = () => { window.location.href = '/world3d.html'; };

beginStory7Btn.onclick = async () => {
  triggerHaptic(20);
  if (preloadPromise) await preloadPromise;
  startVeil.classList.add('hidden');
  advanceStory7('s_intro');
};

replayBtn.onclick = () => { if (lastLineObj) playLine(lastLineObj); };
langBtn.onclick = () => {
  speakLang = speakLang === 'zh' ? 'en' : 'zh';
  langBtn.textContent = speakLang === 'zh' ? '🗣️ 中文' : '🗣️ English';
};
singlishBtn.onclick = () => {
  useSinglish = !useSinglish;
  singlishBtn.textContent = useSinglish ? '🇸🇬 Singlish: On' : '🇬🇧 Standard EN';
  if (lastLineObj) showCaption(lastLineObj);
};

if (window.location.hash === '#story7') enterStory7Mode();
else enterTownMode();
requestAnimationFrame(tick);
