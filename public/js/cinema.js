// Ink Fables · 墨韵故事 — True 60fps Multi-Layer 青绿山水 Folklore Animation Engine
// Inspired by "A Thousand Li of Rivers and Mountains" (千里江山图) & classic Chinese animation
// Every element (sky, sun/moon, cranes, 3-depth mineral mountains, rice waves, articulated farmer, galloping hare, weeds) is truly animated at 60fps!

import { playPluck, playBonk, playStampFanfare, speak, setSoundEnabled, isSoundEnabled } from './audio.js';

const DURATION = 34.0;

const CHAPTERS = [
  {
    id: 0,
    start: 0.0,
    end: 6.8,
    label: '1 · Hard Work',
    brushChar: '耕',
    brushPy: 'gēng · farm',
    en: 'Once upon a time, a farmer worked hard in his rice field every day.',
    zh: '从前，有一个农夫，每天都在田里辛苦种地。',
    py: 'Cóngqián, yǒu yī gè nóngfū, měitiān dōu zài tiánlǐ xīnkǔ zhòngdì.',
  },
  {
    id: 1,
    start: 6.8,
    end: 13.4,
    label: '2 · The Hare',
    brushChar: '奔',
    brushPy: 'bēn · dash',
    en: 'One day, a wild little rabbit ran super fast across the golden grass!',
    zh: '有一天，一只小野兔在草地上跑得飞快！',
    py: 'Yǒu yī tiān, yī zhī xiǎo yětù zài cǎodì shàng pǎo de fēikuài!',
  },
  {
    id: 2,
    start: 13.4,
    end: 20.2,
    label: '3 · Bonk!',
    brushChar: '撞',
    brushPy: 'zhuàng · bump',
    en: 'BONK! The rabbit bumped straight into a tree stump! The farmer got a free dinner.',
    zh: '咚！小兔子一头撞在了大树桩上！农夫高兴极了。',
    py: 'Dōng! Xiǎo tùzi yī tóu zhuàng zài le dà shùzhuāng shàng! Nóngfū gāoxìng jíle.',
  },
  {
    id: 3,
    start: 20.2,
    end: 27.4,
    label: '4 · Waiting',
    brushChar: '等',
    brushPy: 'děng · wait',
    en: 'He stopped farming and sat by the stump every day. No rabbits came—only tall weeds grew!',
    zh: '他不再种地，天天坐在树桩旁等兔子。可是再也没兔子来，田里长满了野草！',
    py: 'Tā bù zài zhòngdì, tiāntiān zuò zài shùzhuāng páng děng tùzi. Kěshì tiánlǐ zhǎngmǎn le yěcǎo!',
  },
  {
    id: 4,
    start: 27.4,
    end: 34.0,
    isMoral: true,
    label: '5 · Moral 道理',
    brushChar: '守',
    brushPy: 'shǒu · guard',
    en: '',
    zh: '不要总想着靠运气，只有自己努力，才能有好收获！',
    py: '',
  },
];

const canvas = document.getElementById('animCanvas');
const ctx = canvas.getContext('2d');
const brushKeyword = document.getElementById('brushKeyword');
const brushChar = document.getElementById('brushChar');
const brushPy = document.getElementById('brushPy');
const captionStage = document.getElementById('captionStage');
const capEn = document.getElementById('capEn');
const capZh = document.getElementById('capZh');
const capPy = document.getElementById('capPy');
const moralFinale = document.getElementById('moralFinale');
const playBtn = document.getElementById('playBtn');
const replayBtn = document.getElementById('replayBtn');
const scrubber = document.getElementById('scrubber');
const scrubberFill = document.getElementById('scrubberFill');
const timeTxt = document.getElementById('timeTxt');
const chapterStrip = document.getElementById('chapterStrip');
const voiceBtn = document.getElementById('voiceBtn');
const soundBtn = document.getElementById('soundBtn');

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

// Color interpolation helper for smooth day/dusk/night sky cycles
function lerpColor(hexA, hexB, t) {
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, t));
  const g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, t));
  const bl = Math.round(lerp(a & 255, b & 255, t));
  return `rgb(${r},${g},${bl})`;
}

// ============================================================================
// LAYER 1: WOVEN SILK SKY + VERMILION SUN / MOON + STYLIZED CLOUDS + CRANES
// ============================================================================
function drawSkyAndCelestials(W, H, t, nightAmt, camX, camY) {
  // Warm golden silk sky (Reference Image 1!) transitioning smoothly to indigo night during Beat 4 timelapse
  const topCol = lerpColor('#d8be8e', '#1e2c3e', nightAmt);
  const midCol = lerpColor('#e8d4ab', '#324861', nightAmt);
  const botCol = lerpColor('#f2e6c9', '#5a6e7c', nightAmt);

  const skyG = ctx.createLinearGradient(0, 0, 0, H * 0.62);
  skyG.addColorStop(0, topCol);
  skyG.addColorStop(0.6, midCol);
  skyG.addColorStop(1, botCol);
  ctx.fillStyle = skyG;
  ctx.fillRect(0, 0, W, H);

  // Subtle twinkling stars when nightAmt > 0.25
  if (nightAmt > 0.25) {
    ctx.save();
    for (let i = 0; i < 36; i++) {
      const sx = hash(i * 3) * W;
      const sy = hash(i * 7 + 1) * H * 0.42;
      const twinkle = 0.4 + 0.6 * Math.sin(t * 4 + i * 2);
      ctx.fillStyle = `rgba(255, 246, 214, ${(nightAmt - 0.25) * 1.1 * twinkle})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.2 + hash(i + 40) * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Sun / Moon orbital motion!
  ctx.save();
  ctx.translate(-camX * 0.15, -camY * 0.12);

  // During Beat 1: Sun rises gracefully behind central peak (Reference Image 1!)
  // During Beat 4: Full orbital time-lapse (2 cycles of sun & moon!)
  let sunX = 720;
  let sunY = lerp(310, 215, easeOut(seg(t, 0, 4.5)));
  let sunAlpha = 1;

  if (t >= 20.2 && t < 27.4) {
    const cycle = ((t - 20.2) / 3.6) % 1; // 2 full day-night cycles
    const ang = cycle * Math.PI * 2;
    sunX = 640 + Math.cos(ang - Math.PI * 0.65) * 380;
    sunY = 330 - Math.sin(ang - Math.PI * 0.15) * 190;
    sunAlpha = clamp(1 - nightAmt * 1.2, 0, 1);

    // Rising crescent moon opposite the sun!
    if (nightAmt > 0.1) {
      const moonX = 640 - Math.cos(ang - Math.PI * 0.65) * 340;
      const moonY = 230 - Math.sin(nightAmt * Math.PI * 0.5) * 70;
      ctx.save();
      ctx.globalAlpha = nightAmt;
      const mg = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 85);
      mg.addColorStop(0, 'rgba(255, 248, 214, 0.85)');
      mg.addColorStop(1, 'rgba(255, 248, 214, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 85, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff8dc';
      ctx.beginPath();
      ctx.arc(moonX, moonY, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = lerpColor('#324861', '#223347', nightAmt);
      ctx.beginPath();
      ctx.arc(moonX + 10, moonY - 5, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Vermilion-Orange Sun with delicate cream rim (Exact Reference Image 1 signature!)
  if (sunAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = sunAlpha;
    const sg = ctx.createRadialGradient(sunX, sunY, 16, sunX, sunY, 96);
    sg.addColorStop(0, 'rgba(222, 82, 36, 0.45)');
    sg.addColorStop(1, 'rgba(222, 82, 36, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 96, 0, Math.PI * 2);
    ctx.fill();

    const discG = ctx.createLinearGradient(sunX, sunY - 40, sunX, sunY + 40);
    discG.addColorStop(0, '#e35a2b');
    discG.addColorStop(1, '#c93c1e');
    ctx.fillStyle = discG;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(252, 242, 218, 0.85)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.restore();
  }

  // Stylized Traditional White Clouds (祥云 — crisp thin outline like Reference Image 1!)
  drawStyledCloud(260 + Math.sin(t * 0.22) * 45, 118, 1.0, nightAmt);
  drawStyledCloud(880 + Math.cos(t * 0.18) * 55, 148, 0.78, nightAmt);
  drawStyledCloud(570 + Math.sin(t * 0.15 + 2) * 40, 86, 0.85, nightAmt);

  // Graceful Flapping White Cranes flying across the sun/peaks!
  for (let i = 0; i < 4; i++) {
    const cx = ((t * 48 + i * 165) % 1620) - 140;
    const cy = 165 + i * 22 + Math.sin(t * 1.9 + i * 1.3) * 14;
    drawWhiteCrane(cx, cy, t * 6.5 + i * 1.2, 0.72 + (i % 2) * 0.18);
  }

  ctx.restore();
}

function drawStyledCloud(x, y, scale, nightAmt) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = nightAmt > 0.5 ? 'rgba(215, 224, 232, 0.45)' : 'rgba(250, 245, 232, 0.88)';
  ctx.strokeStyle = nightAmt > 0.5 ? 'rgba(40, 56, 74, 0.5)' : 'rgba(92, 78, 60, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-78, 10);
  ctx.quadraticCurveTo(-78, -6, -60, -4);
  ctx.quadraticCurveTo(-52, -18, -32, -10);
  ctx.quadraticCurveTo(-18, -24, 4, -12);
  ctx.quadraticCurveTo(22, -20, 38, -8);
  ctx.quadraticCurveTo(58, -12, 74, 4);
  ctx.quadraticCurveTo(96, 8, 106, 12);
  ctx.quadraticCurveTo(40, 14, -78, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawWhiteCrane(x, y, phase, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const flap = Math.sin(phase) * 14;
  ctx.strokeStyle = '#25211c';
  ctx.fillStyle = '#fbf7ee';
  ctx.lineWidth = 1.6;
  // Slender body & neck
  ctx.beginPath();
  ctx.moveTo(-16, 2);
  ctx.quadraticCurveTo(0, -3, 18, -1);
  ctx.lineTo(24, 0);
  ctx.stroke();
  // Flapping wings
  ctx.beginPath();
  ctx.moveTo(-4, 0);
  ctx.quadraticCurveTo(-10, -14 + flap, -20, -6 + flap * 1.1);
  ctx.quadraticCurveTo(-8, -2 + flap * 0.4, 4, 0);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// ============================================================================
// LAYER 2: 青绿山水 BLUE-GREEN MINERAL MOUNTAINS (Exact Reference Image 1 Style!)
// ============================================================================
function drawMineralMountain(points, ridgeTint, baseTint, nightAmt, pineSpots) {
  const minY = Math.min(...points.map((p) => p[1]));
  const maxY = Math.max(...points.map((p) => p[1]));

  const g = ctx.createLinearGradient(0, minY, 0, maxY);
  g.addColorStop(0, lerpColor(ridgeTint, '#1a2f46', nightAmt * 0.78));
  g.addColorStop(0.45, lerpColor('#2d8a88', '#1f454e', nightAmt * 0.78));
  g.addColorStop(0.88, lerpColor(baseTint, '#294c4a', nightAmt * 0.75));
  g.addColorStop(1, lerpColor('#d7e1c4', '#395254', nightAmt * 0.75));

  ctx.save();
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  ctx.closePath();
  ctx.fill();

  // Crisp traditional dark-ink contour outline
  ctx.strokeStyle = nightAmt > 0.5 ? 'rgba(18, 28, 38, 0.85)' : 'rgba(34, 44, 40, 0.78)';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Delicate pale contour ridge lines inside the peak (Signature Reference Image 1 detail!)
  ctx.clip();
  ctx.strokeStyle = 'rgba(240, 238, 210, 0.26)';
  ctx.lineWidth = 1.3;
  for (let c = 1; c <= 4; c++) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1] + c * 32);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i][0], points[i][1] + c * 32);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Tiny painted traditional pine trees perched along mountain crests!
  ctx.save();
  ctx.fillStyle = nightAmt > 0.5 ? '#121f26' : '#1f3a32';
  pineSpots.forEach(([px, py, s]) => {
    ctx.beginPath();
    ctx.ellipse(px, py - 6 * s, 9 * s, 3.5 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(px, py - 11 * s, 6.5 * s, 2.8 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(px - 1.2 * s, py - 5 * s, 2.4 * s, 7 * s);
  });
  ctx.restore();
}

function drawMountainLayers(W, H, t, nightAmt, camX, camY) {
  // Far Mineral Peaks (0.35x parallax)
  ctx.save();
  ctx.translate(-camX * 0.35, -camY * 0.25);
  drawMineralMountain(
    [
      [-160, 450], [40, 320], [160, 255], [270, 290], [390, 355],
      [510, 265], [645, 195], [735, 255], [855, 345], [1020, 235],
      [1160, 285], [1340, 350], [1520, 450],
    ],
    '#1f6196',
    '#79b58b',
    nightAmt,
    [
      [155, 257, 1.0], [176, 264, 0.85], [642, 196, 1.1], [666, 210, 0.85], [1018, 236, 1.0],
    ]
  );
  ctx.restore();

  // Mid Mineral Foothills (0.55x parallax)
  ctx.save();
  ctx.translate(-camX * 0.55, -camY * 0.38);
  drawMineralMountain(
    [
      [-180, 465], [120, 380], [260, 330], [385, 420],
      [790, 425], [910, 345], [1050, 395], [1280, 325], [1500, 465],
    ],
    '#236f8c',
    '#66a37e',
    nightAmt,
    [
      [258, 332, 0.9], [908, 346, 0.95], [1278, 327, 1.0],
    ]
  );
  ctx.restore();

  // Soft Cream Mist Band floating between mountains and jade valley (Reference Image 1!)
  ctx.save();
  const mistG = ctx.createLinearGradient(0, 395, 0, 468);
  mistG.addColorStop(0, 'rgba(246, 238, 216, 0)');
  mistG.addColorStop(0.5, nightAmt > 0.5 ? 'rgba(130, 155, 168, 0.35)' : 'rgba(246, 238, 216, 0.72)');
  mistG.addColorStop(1, 'rgba(246, 238, 216, 0)');
  ctx.fillStyle = mistG;
  ctx.fillRect(0, 395, W, 75);
  ctx.restore();
}

// ============================================================================
// LAYER 3: JADE RIVER VALLEY + SWAYING RICE WAVE + GNARLED TREE STUMP
// ============================================================================
function drawValleyAndField(W, H, t, nightAmt, autumnAmt) {
  // Translucent jade-green water / terraced valley transitioning to golden rice field
  const vGrad = ctx.createLinearGradient(0, 435, 0, H + 80);
  vGrad.addColorStop(0, lerpColor('#98c4a0', '#2b4744', nightAmt * 0.78));
  vGrad.addColorStop(0.28, lerpColor(autumnAmt > 0.4 ? '#c7b47c' : '#b7c78a', '#354534', nightAmt * 0.78));
  vGrad.addColorStop(1, lerpColor(autumnAmt > 0.4 ? '#9e854f' : '#8ea35f', '#242e22', nightAmt * 0.8));
  ctx.fillStyle = vGrad;
  ctx.fillRect(-350, 438, W + 700, H);

  // Subtle horizontal river ripples in the jade band
  ctx.strokeStyle = nightAmt > 0.5 ? 'rgba(180, 210, 220, 0.14)' : 'rgba(255, 250, 235, 0.34)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 8; i++) {
    const rx = ((i * 210 + t * 18) % 1650) - 200;
    const ry = 452 + (i % 3) * 14;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + 65, ry);
    ctx.stroke();
  }

  // Winding dirt path curving past the stump
  ctx.fillStyle = lerpColor('#d9c293', '#494234', nightAmt * 0.75);
  ctx.beginPath();
  ctx.moveTo(-200, 620);
  ctx.quadraticCurveTo(420, 560, 740, 588);
  ctx.quadraticCurveTo(1060, 616, 1540, 565);
  ctx.lineTo(1540, 635);
  ctx.quadraticCurveTo(1040, 675, 720, 645);
  ctx.quadraticCurveTo(380, 620, -200, 690);
  ctx.closePath();
  ctx.fill();

  // Animated Wind-Wave Rice Stalks (hundreds of living swaying stalks!)
  const riceAlpha = clamp(1 - autumnAmt * 0.65, 0.25, 1);
  ctx.save();
  ctx.globalAlpha = riceAlpha;
  for (let row = 0; row < 2; row++) {
    const baseY = row === 0 ? 548 : 574;
    for (let i = 0; i < 42; i++) {
      const rx = -140 + i * 38 + (row * 19);
      if (rx > 590 && rx < 760) continue; // Keep path around stump clear
      const wave = Math.sin(t * 2.8 - rx * 0.012) * 11;
      ctx.strokeStyle = lerpColor('#c99a3a', '#4a4326', nightAmt * 0.75);
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(rx, baseY);
      ctx.quadraticCurveTo(rx + wave * 0.5, baseY - 22, rx + wave, baseY - 40);
      ctx.stroke();
      // Golden grain head
      ctx.fillStyle = lerpColor('#e0b34c', '#5e5430', nightAmt * 0.75);
      ctx.beginPath();
      ctx.ellipse(rx + wave, baseY - 42, 3.2, 6.5, wave * 0.03, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawTreeStump(x, y, nightAmt, impactShake) {
  ctx.save();
  ctx.translate(x + impactShake, y);
  // Ground shadow
  ctx.fillStyle = 'rgba(26, 20, 14, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 32, 68, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gnarled roots & trunk
  ctx.fillStyle = lerpColor('#6f5034', '#261e18', nightAmt * 0.75);
  ctx.strokeStyle = '#1f1812';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-54, 30);
  ctx.quadraticCurveTo(-34, 6, -32, -48);
  ctx.lineTo(34, -44);
  ctx.quadraticCurveTo(36, 4, 58, 30);
  ctx.quadraticCurveTo(18, 22, 0, 32);
  ctx.quadraticCurveTo(-20, 22, -54, 30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cut top with rings
  ctx.fillStyle = lerpColor('#d8ba89', '#5a4e3c', nightAmt * 0.75);
  ctx.beginPath();
  ctx.ellipse(1, -46, 33, 10, 0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(92, 64, 38, 0.45)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(1, -46, 20, 6, 0.06, 0, Math.PI * 2);
  ctx.stroke();

  // Bark lines
  ctx.strokeStyle = '#2b1e14';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-14, -26); ctx.quadraticCurveTo(-12, 2, -22, 24);
  ctx.moveTo(12, -22); ctx.quadraticCurveTo(18, 2, 14, 22);
  ctx.stroke();

  // Small living twig & leaves
  ctx.strokeStyle = '#3b2a1c';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(32, -16);
  ctx.quadraticCurveTo(50, -30, 58, -22);
  ctx.stroke();
  ctx.fillStyle = lerpColor('#4e8253', '#1e3628', nightAmt * 0.75);
  ctx.beginPath();
  ctx.ellipse(58, -24, 9, 4, -0.4, 0, Math.PI * 2);
  ctx.ellipse(48, -28, 7, 3.5, -0.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ============================================================================
// LAYER 4: NATURAL-PROPORTIONED ARTICULATED FOLKLORE FARMER & GALLOPING HARE
// ============================================================================
function drawAnimatedFarmer(t, nightAmt) {
  // Determine farmer behavior & smooth transitions across all beats!
  let x = 405;
  let y = 588;
  let facing = 1;
  let torsoTilt = 0;
  let armAngle = 0;
  let hoeInHand = true;
  let sitting = 0;
  let surprised = false;
  let walkCycle = 0;

  if (t < 6.8) {
    // Beat 1: Actively hoeing the golden rice field in a graceful rhythm!
    const swing = Math.sin(t * 4.4);
    torsoTilt = 0.22 + swing * 0.14;
    armAngle = -0.75 + swing * 0.85;
  } else if (t < 13.4) {
    // Beat 2: Stops hoeing, straightens up, turns head to watch the sprinting hare!
    const p = easeOut(seg(t, 6.8, 7.6));
    torsoTilt = lerp(0.22, -0.04, p);
    armAngle = lerp(-0.2, -0.95, p); // hand raised near brow watching
  } else if (t < 20.2) {
    // Beat 3: Drops hoe in amazement, throws hands up, then walks joyfully toward stump!
    hoeInHand = false;
    surprised = t < 15.6;
    const walkP = easeInOut(seg(t, 15.2, 18.8));
    x = lerp(405, 565, walkP);
    walkCycle = t >= 15.2 && t <= 18.8 ? Math.sin(t * 9) : 0;
    torsoTilt = surprised ? -0.14 : 0.08;
    armAngle = surprised ? -1.45 : -0.35 + Math.sin(t * 5) * 0.2;
  } else {
    // Beat 4 & 5: Sitting lazily leaning against the stump, chin in hand, dozing off!
    hoeInHand = false;
    sitting = easeInOut(seg(t, 20.2, 21.4));
    x = lerp(565, 598, sitting);
    y = lerp(588, 608, sitting);
    torsoTilt = lerp(0.08, -0.18, sitting);
    armAngle = -0.6 + Math.sin(t * 1.4) * 0.06;
  }

  // Abandoned Hoe lying on the ground once dropped in Beat 3!
  if (!hoeInHand) {
    const dropP = easeOut(seg(t, 13.45, 14.1));
    ctx.save();
    ctx.translate(lerp(448, 430, dropP), lerp(535, 608, dropP));
    ctx.rotate(lerp(0.2, 1.48, dropP));
    ctx.strokeStyle = '#5c3c22';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(0, -68); ctx.lineTo(0, 44);
    ctx.stroke();
    ctx.fillStyle = '#3b4246';
    ctx.fillRect(-16, -74, 24, 9);
    ctx.restore();
  }

  // Dirt puff on each hoe strike in Beat 1!
  if (t < 6.8) {
    const cycle = (t * 4.4) % (Math.PI * 2);
    if (cycle > 1.2 && cycle < 2.4) {
      const dp = (cycle - 1.2) / 1.2;
      ctx.save();
      ctx.fillStyle = `rgba(182, 152, 102, ${(1 - dp) * 0.65})`;
      for (let d = 0; d < 5; d++) {
        ctx.beginPath();
        ctx.arc(465 + (d - 2) * 14 * dp, 602 - Math.sin(dp * Math.PI) * (16 + d * 4), 4 * (1 - dp) + 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // Draw the Articulated Song-Dynasty Farmer (graceful natural proportions!)
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);

  // Soft shadow
  ctx.fillStyle = 'rgba(26, 20, 14, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 12, 32, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs / Trousers (standing/walking vs seated bent knees!)
  ctx.strokeStyle = '#25211c';
  ctx.fillStyle = lerpColor('#323a3f', '#191f24', nightAmt * 0.75);
  ctx.lineWidth = 2;
  if (sitting < 0.5) {
    // Walking / standing legs
    ctx.save();
    ctx.translate(-8, -36);
    ctx.rotate(walkCycle * 0.35);
    ctx.fillRect(-6, 0, 12, 44);
    ctx.restore();
    ctx.save();
    ctx.translate(8, -36);
    ctx.rotate(-walkCycle * 0.35);
    ctx.fillRect(-6, 0, 12, 44);
    ctx.restore();
  } else {
    // Seated crossed/bent legs resting in front of stump
    ctx.beginPath();
    ctx.roundRect(-16, -24, 52, 18, 8);
    ctx.fill();
    ctx.stroke();
  }

  // Upper Body + Flowing Indigo Hanfu Tunic (pivots from hips!)
  ctx.save();
  ctx.translate(0, sitting > 0.5 ? -22 : -36);
  ctx.rotate(torsoTilt);

  // Fluttering Ochre Sash Ribbon in the wind!
  const wind = Math.sin(t * 3.8) * 9;
  ctx.strokeStyle = lerpColor('#c99542', '#5b4520', nightAmt * 0.75);
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, -8);
  ctx.quadraticCurveTo(-30 + wind * 0.5, 10, -36 + wind, 28);
  ctx.stroke();

  // Indigo Hanfu Robe with graceful natural silhouette
  ctx.fillStyle = lerpColor('#355670', '#1b2b3a', nightAmt * 0.78);
  ctx.strokeStyle = '#1f1a15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-16, -64);
  ctx.lineTo(15, -64);
  ctx.quadraticCurveTo(22, -26, 26, 16);
  ctx.lineTo(-24, 16);
  ctx.quadraticCurveTo(-20, -26, -16, -64);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Traditional crossover lapel & ochre sash belt
  ctx.strokeStyle = lerpColor('#d8b473', '#6b5a3c', nightAmt * 0.75);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-7, -64);
  ctx.lineTo(12, -32);
  ctx.stroke();
  ctx.fillStyle = lerpColor('#c48f3d', '#5a4420', nightAmt * 0.75);
  ctx.fillRect(-20, -24, 40, 8);

  // Articulated Front Arm + Wide Flowing Sleeve
  ctx.save();
  ctx.translate(6, -54);
  ctx.rotate(armAngle);
  ctx.fillStyle = lerpColor('#3e6482', '#1f3242', nightAmt * 0.78);
  ctx.strokeStyle = '#1f1a15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, -6);
  ctx.lineTo(34, -4);
  ctx.lineTo(36, 16);
  ctx.quadraticCurveTo(14, 18, -6, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Hand
  ctx.fillStyle = lerpColor('#ebd0b0', '#706050', nightAmt * 0.7);
  ctx.beginPath();
  ctx.arc(38, 2, 5.5, 0, Math.PI * 2);
  ctx.fill();

  // Wooden Hoe attached directly to the animated hand!
  if (hoeInHand) {
    ctx.strokeStyle = '#5c3c22';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(38, -28);
    ctx.lineTo(38, 78);
    ctx.stroke();
    ctx.fillStyle = '#3b4246';
    ctx.fillRect(34, 72, 24, 9);
  }
  ctx.restore();

  // Head (refined natural proportions, subtle folklore profile — NOT kiddy!)
  ctx.fillStyle = lerpColor('#eed4b5', '#786858', nightAmt * 0.7);
  ctx.strokeStyle = '#1f1a15';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(2, -78, 11.5, 13.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Delicate ink eye & beard tuft
  ctx.fillStyle = '#1f1a15';
  ctx.beginPath();
  ctx.arc(7, -79, 1.7, 0, Math.PI * 2);
  ctx.fill();

  // Woven Bamboo Conical Hat (斗笠) with subtle tilt animation
  ctx.save();
  ctx.translate(1, -88);
  ctx.rotate(surprised ? -0.22 : sitting > 0.5 ? 0.14 : Math.sin(t * 2) * 0.03);
  ctx.fillStyle = lerpColor('#d9b974', '#635538', nightAmt * 0.75);
  ctx.strokeStyle = '#3b2b18';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-44, 6);
  ctx.quadraticCurveTo(0, -26, 44, 6);
  ctx.quadraticCurveTo(0, 14, -44, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.restore(); // end torso
  ctx.restore(); // end farmer
}

// True 4-Phase Galloping Brush-Painted Wild Hare!
function drawGallopingHare(t, nightAmt) {
  if (t < 6.8 || t > 20.0) return;

  const impactT = 13.45;
  const hit = t >= impactT;

  let hx, hy, bodyRot, stretch;
  if (!hit) {
    // Galloping full speed right-to-left toward the stump at x = 685!
    const runP = easeInOut(seg(t, 7.0, impactT));
    hx = lerp(1360, 725, runP);
    const stridePhase = t * 13.5;
    hy = 594 - Math.abs(Math.sin(stridePhase)) * 42;
    bodyRot = Math.cos(stridePhase) * 0.24;
    stretch = 1 + Math.sin(stridePhase * 2) * 0.12;
  } else {
    // REAL COLLISION RECOIL & TUMBLE!
    const rec = easeOut(seg(t, impactT, impactT + 0.75));
    hx = lerp(725, 768, rec);
    hy = 596 - Math.sin(rec * Math.PI) * 32;
    bodyRot = lerp(-0.2, 2.75, rec); // tumbles onto back!
    stretch = 1;
  }

  const fadeOut = 1 - seg(t, 18.8, 19.9);
  ctx.save();
  ctx.globalAlpha = fadeOut;

  // Kicked-up dust puffs behind the galloping hare!
  if (!hit) {
    for (let p = 0; p < 4; p++) {
      const dustX = hx + 42 + p * 26 + Math.sin(t * 10 + p) * 6;
      const dustY = 604 - p * 4;
      ctx.fillStyle = `rgba(218, 198, 158, ${0.42 - p * 0.09})`;
      ctx.beginPath();
      ctx.arc(dustX, dustY, 9 - p * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Draw the Hare
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(bodyRot);
  ctx.scale(stretch, 1 / Math.sqrt(stretch));

  // Shadow
  ctx.fillStyle = 'rgba(26, 20, 14, 0.16)';
  ctx.beginPath();
  ctx.ellipse(0, 22, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  const furMain = lerpColor('#f5efe2', '#7a756c', nightAmt * 0.7);
  const furAccent = lerpColor('#b99770', '#5a4c3b', nightAmt * 0.7);

  // Animated Hind & Front Legs
  const legAng = hit ? 0.5 : Math.sin(t * 13.5) * 0.95;
  ctx.strokeStyle = '#25201a';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  // Back leg
  ctx.beginPath();
  ctx.moveTo(18, 4);
  ctx.lineTo(28 + legAng * 18, 18);
  ctx.stroke();
  // Front leg
  ctx.beginPath();
  ctx.moveTo(-18, 4);
  ctx.lineTo(-28 - legAng * 16, 17);
  ctx.stroke();

  // Slender natural hare body (brushwork silhouette)
  ctx.fillStyle = furMain;
  ctx.strokeStyle = '#25201a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 28, 13, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm brown back patch
  ctx.fillStyle = furAccent;
  ctx.beginPath();
  ctx.ellipse(3, -5, 16, 6, -0.08, 0, Math.PI * 2);
  ctx.fill();

  // Tail
  ctx.fillStyle = furMain;
  ctx.beginPath();
  ctx.arc(30, -3, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head
  ctx.beginPath();
  ctx.ellipse(-26, -8, 13, 9.5, -0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Long swept-back hare ears
  ctx.beginPath();
  ctx.ellipse(-10, -23, 18, 4.5, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Eye
  ctx.fillStyle = '#25201a';
  ctx.beginPath();
  ctx.arc(-30, -10, 1.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Dramatic Impact Burst + Flying Maple Leaves + Calligraphic "咚!"
  if (hit && t < impactT + 2.4) {
    const bp = seg(t, impactT, impactT + 2.2);
    ctx.save();
    ctx.translate(705, 560);
    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2 + hash(i) * 0.3;
      const dist = easeOut(bp) * (35 + hash(i + 8) * 95);
      ctx.fillStyle = i % 3 === 0 ? `rgba(195, 58, 40, ${1 - bp})` : `rgba(42, 34, 26, ${(1 - bp) * 0.75})`;
      ctx.beginPath();
      ctx.ellipse(Math.cos(ang) * dist, Math.sin(ang) * dist - bp * 18, 6 * (1 - bp) + 1.5, 2.5, ang, 0, Math.PI * 2);
      ctx.fill();
    }
    // Bold brush-calligraphy "咚!" popping on impact!
    ctx.globalAlpha = clamp(1 - bp * 1.15, 0, 1);
    ctx.font = '400 54px "Ma Shan Zheng", serif';
    ctx.fillStyle = '#b93628';
    ctx.textAlign = 'center';
    ctx.fillText('咚!', 12, -38 - bp * 26);
    ctx.restore();
  }

  ctx.restore();
}

// Growing Wild Autumn Weeds during Beat 4 Timelapse!
function drawGrowingWeeds(t, nightAmt) {
  const growth = easeOut(seg(t, 20.6, 26.8));
  if (growth <= 0.01) return;

  ctx.save();
  for (let i = 0; i < 34; i++) {
    const wx = 40 + i * 38 + hash(i * 5) * 22;
    if (wx > 555 && wx < 725) continue; // Keep farmer & stump visible!
    const maxH = 55 + hash(i + 12) * 75;
    const h = maxH * growth;
    const sway = Math.sin(t * 2.2 + i * 0.9) * 12;
    ctx.strokeStyle = lerpColor('#5d6e3e', '#242e1e', nightAmt * 0.75);
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(wx, 648 + (i % 3) * 14);
    ctx.quadraticCurveTo(wx + sway * 0.5, 648 - h * 0.55, wx + sway, 648 - h);
    ctx.stroke();
  }
  ctx.restore();
}

// ============================================================================
// MAIN 60FPS CINEMA DIRECTOR LOOP
// ============================================================================
let playing = true;
let elapsed = 0;
let lastTs = performance.now();
let activeChapterIdx = -1;
let voiceMode = 'zh';
const mouse = { x: 0.5, y: 0.5 };

chapterStrip.innerHTML = CHAPTERS.map(
  (c, idx) => `<button class="chapter-btn" data-ch="${idx}">${c.label}</button>`
).join('');

chapterStrip.querySelectorAll('[data-ch]').forEach((btn) => {
  btn.addEventListener('click', () => {
    elapsed = CHAPTERS[Number(btn.dataset.ch)].start + 0.05;
    activeChapterIdx = -1;
    playing = true;
    playBtn.textContent = '❚❚ Pause';
  });
});

function enterChapter(idx) {
  activeChapterIdx = idx;
  const ch = CHAPTERS[idx];

  chapterStrip.querySelectorAll('[data-ch]').forEach((btn, i) => {
    btn.classList.toggle('active', i === idx);
  });

  if (ch.isMoral) {
    playStampFanfare();
    moralFinale.classList.add('show');
    captionStage.classList.add('fading');
    brushKeyword.style.opacity = '0';
    if (voiceMode === 'zh') speak(ch.zh, 'zh-CN');
    else if (voiceMode === 'en') speak("Don't sit around waiting for luck. Hard work brings real results!", 'en-US');
    return;
  }

  moralFinale.classList.remove('show');
  brushKeyword.style.opacity = '1';

  if (idx === 2) playBonk();
  else playPluck(idx + 2, 0.55);

  brushChar.classList.remove('pop');
  void brushChar.offsetWidth;
  brushChar.textContent = ch.brushChar;
  brushPy.textContent = ch.brushPy;
  brushChar.classList.add('pop');

  captionStage.classList.add('fading');
  setTimeout(() => {
    capEn.textContent = ch.en;
    capZh.textContent = ch.zh;
    capPy.textContent = ch.py;
    captionStage.classList.remove('fading');
  }, 160);

  if (voiceMode === 'zh') speak(ch.zh, 'zh-CN');
  else if (voiceMode === 'en') speak(ch.en, 'en-US');
}

function renderFrame(t) {
  const W = canvas.width;
  const H = canvas.height;

  // Virtual Camera Choreography across all 5 beats!
  let camX = 0, camY = 0, zoom = 1.0, shake = 0;

  if (t < 6.8) {
    // Beat 1: Wide establishing push-in from the mountains down toward the farming valley
    const p = easeInOut(seg(t, 0, 6.8));
    camX = lerp(-60, -90, p);
    camY = lerp(-35, 25, p);
    zoom = lerp(1.0, 1.14, p);
  } else if (t < 13.4) {
    // Beat 2: Smooth pan right to catch the galloping hare, then track left with it!
    const look = easeInOut(seg(t, 6.8, 8.2));
    const track = easeInOut(seg(t, 8.2, 13.4));
    camX = lerp(-90, 220, look) + lerp(0, -180, track);
    camY = lerp(25, 52, look);
    zoom = lerp(1.14, 1.26, look) + lerp(0, 0.08, track);
  } else if (t < 20.2) {
    // Beat 3: Dramatic impact zoom + screen shake + gentle framing of farmer & stump
    const imp = seg(t, 13.4, 14.1);
    const settle = easeInOut(seg(t, 14.1, 20.2));
    camX = lerp(40, -15, settle);
    camY = lerp(52, 46, easeOut(imp));
    zoom = lerp(1.34, 1.44, easeOut(imp)) - settle * 0.14;
    shake = imp < 0.45 ? (1 - imp / 0.45) * 10 : 0;
  } else {
    // Beat 4: Wide poetic pull-back for day/night time-lapse & growing weeds
    const p = easeInOut(seg(t, 20.2, 26.8));
    camX = lerp(-15, 0, p);
    camY = lerp(46, -12, p);
    zoom = lerp(1.3, 1.0, p);
  }

  // Smooth day-night wave during Beat 4 time-lapse
  let nightAmt = 0;
  if (t >= 20.2 && t < 27.4) {
    const cycle = ((t - 20.2) / 3.6) % 1;
    nightAmt = Math.pow(Math.max(0, Math.sin(cycle * Math.PI * 2 - Math.PI * 0.5)), 1.4) * 0.88;
  }
  const autumnAmt = easeInOut(seg(t, 21.5, 26.8));

  const mx = (mouse.x - 0.5) * 26;
  const my = (mouse.y - 0.5) * 14;
  const sx = shake ? Math.sin(t * 95) * shake : 0;
  const sy = shake ? Math.cos(t * 110) * shake * 0.7 : 0;

  // Layer 1 & 2: Sky, Sun/Moon, Cranes, and Multi-Depth青绿山水 Mountains
  drawSkyAndCelestials(W, H, t, nightAmt, camX + mx, camY + my);
  drawMountainLayers(W, H, t, nightAmt, camX + mx, camY + my);

  // Layer 3 & 4: World Camera Transform for Valley, Stump, Animated Farmer, Galloping Hare, Weeds
  ctx.save();
  ctx.translate(W / 2 + sx, H / 2 + sy);
  ctx.scale(zoom, zoom);
  ctx.translate(-W / 2 - camX - mx * 0.55, -H / 2 - camY - my * 0.55);

  drawValleyAndField(W, H, t, nightAmt, autumnAmt);
  drawTreeStump(685, 578, nightAmt, shake * 0.6);
  drawAnimatedFarmer(t, nightAmt);
  drawGallopingHare(t, nightAmt);
  drawGrowingWeeds(t, nightAmt);

  ctx.restore();

  // Foreground wind leaves & golden silk dust motes
  ctx.save();
  for (let i = 0; i < 14; i++) {
    const lx = W + 60 - ((t * (32 + hash(i) * 44) + hash(i + 5) * W) % (W + 120));
    const ly = 110 + hash(i + 9) * 480 + Math.sin(t * 2 + i) * 18;
    ctx.fillStyle = autumnAmt > 0.4 ? 'rgba(184, 88, 42, 0.5)' : 'rgba(64, 108, 72, 0.32)';
    ctx.beginPath();
    ctx.ellipse(lx, ly, 6, 2.4, Math.sin(t * 2.5 + i), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function tick(now) {
  const dt = Math.min(0.05, (now - lastTs) / 1000);
  lastTs = now;

  if (playing) {
    elapsed += dt;
    if (elapsed >= DURATION) {
      elapsed = 0;
      activeChapterIdx = -1;
    }
  }

  let chIdx = 0;
  for (let i = 0; i < CHAPTERS.length; i++) {
    if (elapsed >= CHAPTERS[i].start) chIdx = i;
  }
  if (chIdx !== activeChapterIdx) enterChapter(chIdx);

  renderFrame(elapsed);

  scrubberFill.style.width = `${(elapsed / DURATION) * 100}%`;
  timeTxt.textContent = `${elapsed.toFixed(1)}s / ${DURATION.toFixed(1)}s`;

  requestAnimationFrame(tick);
}

// Controls
playBtn.addEventListener('click', () => {
  playing = !playing;
  playBtn.textContent = playing ? '❚❚ Pause' : '▶ Play';
});

replayBtn.addEventListener('click', () => {
  elapsed = 0;
  activeChapterIdx = -1;
  playing = true;
  playBtn.textContent = '❚❚ Pause';
});

scrubber.addEventListener('click', (e) => {
  const rect = scrubber.getBoundingClientRect();
  elapsed = clamp((e.clientX - rect.left) / rect.width, 0, 1) * DURATION;
  activeChapterIdx = -1;
});

voiceBtn.addEventListener('click', () => {
  if (voiceMode === 'zh') {
    voiceMode = 'en';
    voiceBtn.textContent = '🗣️ Voice: English';
  } else if (voiceMode === 'en') {
    voiceMode = 'off';
    voiceBtn.textContent = '🗣️ Voice: Off';
  } else {
    voiceMode = 'zh';
    voiceBtn.textContent = '🗣️ Voice: 中文';
  }
});

soundBtn.addEventListener('click', () => {
  const next = !isSoundEnabled();
  setSoundEnabled(next);
  soundBtn.textContent = next ? '🔊 Music & SFX' : '🔇 Muted';
});

document.getElementById('stage').addEventListener('mousemove', (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  mouse.x = clamp((e.clientX - rect.left) / rect.width, 0, 1);
  mouse.y = clamp((e.clientY - rect.top) / rect.height, 0, 1);
});

requestAnimationFrame(tick);
