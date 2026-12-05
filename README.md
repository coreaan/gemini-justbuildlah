# Ink Fables · 墨韵古镇

An interactive 3D Chinese folklore world where classic idioms (成语) come to life for children — in simple Chinese, English, and Singlish.

## Features
- **Living 3D Ancient Chinese Town (`墨韵古镇`)**: Explore 18+ classic idiom characters living together in a high-angle Three.js village (with Day & Night mode, arched bridges, 3-tier pagoda, and real-time animations).
- **Playable Interactive Stories**: Sequential click-to-animate storytelling with dynamic camera zooms, big kid-friendly bilingual captions, and haptic feedback.
- **Live AI Character Conversation (`gemini-3.5-flash-lite`)**: Kids speak directly to Zhang San during *此地无银三百两* to try and talk him out of putting up his silly sign — and he reacts and argues back in real time.
- **Studio Character Voices (`gemini-3.8-flash-tts`)**: Distinct expressive narrator and character voices, preloaded for zero-latency playback, plus a kid Voice-Over mode for Wang Er.

## Run Locally
```bash
export GEMINI_API_KEY="your-gemini-api-key"
npm run dev
# Open http://localhost:8080/
```

## Deploy to Google Cloud Run
```bash
gcloud run deploy ink-fables \
  --source . \
  --region asia-southeast1 \
  --allow-unauthenticated \
  --set-env-vars "GEMINI_API_KEY=your-gemini-api-key"
```
