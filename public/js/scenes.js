// Ink Fables · 墨韵成语
// Handcrafted Traditional Chinese Ink-Wash & Folklore SVG Animations
// Inspired by classic Shanghai Animation Film Studio (上海美术电影制片厂) aesthetics

/**
 * Shared SVG <defs> for ink-wash gradients, paper warmth, moon glow, and brushwork filters.
 */
function sharedDefs() {
  return `
    <defs>
      <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e9dec8" />
        <stop offset="55%" stop-color="#f5ecd8" />
        <stop offset="100%" stop-color="#efe3c8" />
      </linearGradient>
      <linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3c4c63" />
        <stop offset="50%" stop-color="#8b6c61" />
        <stop offset="100%" stop-color="#dfba89" />
      </linearGradient>
      <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#192535" />
        <stop offset="60%" stop-color="#2a3e54" />
        <stop offset="100%" stop-color="#3d5568" />
      </linearGradient>
      <linearGradient id="skyAutumn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d7c29e" />
        <stop offset="65%" stop-color="#ebd9b7" />
        <stop offset="100%" stop-color="#e3ca9e" />
      </linearGradient>
      <linearGradient id="inkMtnFar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#58706b" stop-opacity="0.58" />
        <stop offset="100%" stop-color="#f5ecd8" stop-opacity="0.05" />
      </linearGradient>
      <linearGradient id="inkMtnNear" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38524a" stop-opacity="0.72" />
        <stop offset="100%" stop-color="#5d7765" stop-opacity="0.18" />
      </linearGradient>
      <linearGradient id="groundEarth" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d9c398" />
        <stop offset="100%" stop-color="#bfa16e" />
      </linearGradient>
      <linearGradient id="groundField" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#b7bf7b" />
        <stop offset="100%" stop-color="#899853" />
      </linearGradient>
      <linearGradient id="groundNight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2c3a3e" />
        <stop offset="100%" stop-color="#1e292c" />
      </linearGradient>
      <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffdc7a" stop-opacity="0.8" />
        <stop offset="55%" stop-color="#e87a3c" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#e87a3c" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.95" />
        <stop offset="45%" stop-color="#f6e3a1" stop-opacity="0.35" />
        <stop offset="100%" stop-color="#f6e3a1" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="silverShine" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="45%" stop-color="#d8dee4" />
        <stop offset="100%" stop-color="#96a3b0" />
      </linearGradient>
      <linearGradient id="jadeJug" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#9cc0b0" />
        <stop offset="55%" stop-color="#5d8b78" />
        <stop offset="100%" stop-color="#35584a" />
      </linearGradient>
      <filter id="inkSoft" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="1.4" />
      </filter>
    </defs>
  `;
}

/** Traditional swirling ink cloud */
function inkCloud(x, y, scale = 1, opacity = 0.55, cls = 'anim-cloud') {
  return `
    <g class="${cls}" transform="translate(${x},${y}) scale(${scale})" opacity="${opacity}">
      <path d="M0,18 Q18,0 42,10 Q58,-6 84,8 Q106,4 118,20 Q92,26 62,24 Q30,28 0,18 Z"
            fill="#fbf7ee" stroke="#9b8e78" stroke-width="1.2" stroke-opacity="0.35" />
    </g>
  `;
}

/** Traditional Chinese scholar/villager figure */
function drawVillager({
  x = 0,
  y = 0,
  robe = '#3f6277',
  trim = '#d7b476',
  expression = 'normal', // normal, worried, smug, shocked, sneaky, sleepy
  facing = 1,
  hat = 'topknot', // topknot, bamboo, scarf
  cls = 'anim-bob',
}) {
  let mouth = `<path d="M-5,4 Q0,8 5,4" fill="none" stroke="#221d17" stroke-width="2" stroke-linecap="round"/>`;
  let brows = `
    <path d="M-11,-7 Q-7,-10 -3,-7" fill="none" stroke="#221d17" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M3,-7 Q7,-10 11,-7" fill="none" stroke="#221d17" stroke-width="1.8" stroke-linecap="round"/>
  `;
  let sweat = '';

  if (expression === 'worried') {
    mouth = `<path d="M-5,7 Q0,2 5,7" fill="none" stroke="#221d17" stroke-width="2" stroke-linecap="round"/>`;
    brows = `
      <path d="M-11,-5 Q-6,-9 -3,-9" fill="none" stroke="#221d17" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M3,-9 Q6,-9 11,-5" fill="none" stroke="#221d17" stroke-width="1.8" stroke-linecap="round"/>
    `;
    sweat = `<path d="M16,-10 Q20,-4 16,1 Q12,-4 16,-10 Z" fill="#89b8d4" class="anim-shimmer"/>`;
  } else if (expression === 'smug') {
    mouth = `<path d="M-6,4 Q2,10 8,2" fill="none" stroke="#221d17" stroke-width="2.2" stroke-linecap="round"/>`;
    brows = `
      <path d="M-11,-7 Q-7,-11 -3,-7" fill="none" stroke="#221d17" stroke-width="2" stroke-linecap="round"/>
      <path d="M3,-9 Q7,-12 12,-6" fill="none" stroke="#221d17" stroke-width="2" stroke-linecap="round"/>
    `;
  } else if (expression === 'shocked') {
    mouth = `<ellipse cx="0" cy="6" rx="5" ry="6" fill="#7c2820" stroke="#221d17" stroke-width="1.8"/>`;
    brows = `
      <path d="M-11,-10 Q-7,-14 -3,-10" fill="none" stroke="#221d17" stroke-width="2"/>
      <path d="M3,-10 Q7,-14 11,-10" fill="none" stroke="#221d17" stroke-width="2"/>
    `;
    sweat = `<path d="M17,-14 Q21,-7 17,-2 Q13,-7 17,-14 Z" fill="#89b8d4" class="anim-shimmer"/>`;
  } else if (expression === 'sneaky') {
    mouth = `<path d="M-6,5 Q0,9 7,4" fill="none" stroke="#221d17" stroke-width="2"/>`;
    brows = `
      <path d="M-11,-8 L-3,-5" stroke="#221d17" stroke-width="2" stroke-linecap="round"/>
      <path d="M11,-8 L3,-5" stroke="#221d17" stroke-width="2" stroke-linecap="round"/>
    `;
  } else if (expression === 'sleepy') {
    mouth = `<circle cx="0" cy="6" r="3" fill="#221d17" opacity="0.7"/>`;
    brows = `
      <path d="M-10,-3 Q-6,0 -2,-3" fill="none" stroke="#221d17" stroke-width="2"/>
      <path d="M2,-3 Q6,0 10,-3" fill="none" stroke="#221d17" stroke-width="2"/>
    `;
  }

  let headTop = `
    <!-- Traditional topknot -->
    <path d="M-18,-10 Q-16,-27 0,-26 Q16,-27 18,-10 Q10,-16 0,-16 Q-10,-16 -18,-10 Z" fill="#231f1b"/>
    <circle cx="0" cy="-29" r="7" fill="#231f1b"/>
    <rect x="-7" y="-27" width="14" height="3.5" rx="1.5" fill="${trim}"/>
  `;
  if (hat === 'bamboo') {
    headTop = `
      <path d="M-17,-10 Q-14,-22 0,-22 Q14,-22 17,-10 Z" fill="#231f1b"/>
      <!-- Traditional woven bamboo conical hat (斗笠) -->
      <path d="M-38,-14 Q0,-44 38,-14 Q0,-6 -38,-14 Z" fill="#d8b56c" stroke="#6b4d24" stroke-width="2"/>
      <path d="M-24,-19 Q0,-29 24,-19" fill="none" stroke="#9a7237" stroke-width="1.4"/>
      <path d="M0,-33 L0,-11" stroke="#9a7237" stroke-width="1.2" opacity="0.6"/>
    `;
  } else if (hat === 'scarf') {
    headTop = `
      <path d="M-18,-8 Q-17,-27 0,-27 Q17,-27 18,-8 Z" fill="#3a332d"/>
      <path d="M-18,-12 Q0,-17 18,-12 L18,-7 Q0,-12 -18,-7 Z" fill="#b93829"/>
    `;
  }

  const eyes =
    expression === 'sleepy'
      ? ''
      : `
        <circle cx="-6.5" cy="-2" r="2.2" fill="#221d17"/>
        <circle cx="6.5" cy="-2" r="2.2" fill="#221d17"/>
        <circle cx="-11" cy="2" r="3" fill="#e08976" opacity="0.35"/>
        <circle cx="11" cy="2" r="3" fill="#e08976" opacity="0.35"/>
      `;

  return `
    <g transform="translate(${x},${y}) scale(${facing},1)">
      <g class="${cls}">
        <!-- Shadow -->
        <ellipse cx="0" cy="68" rx="26" ry="7" fill="#221d17" opacity="0.16"/>
        <!-- Traditional robe (Hanfu crossover collar) -->
        <path d="M-22,12 Q-28,44 -26,66 L26,66 Q28,44 22,12 Q10,6 0,6 Q-10,6 -22,12 Z"
              fill="${robe}" stroke="#221d17" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Crossover lapel -->
        <path d="M-10,8 L8,34 L16,34 L-4,8 Z" fill="${trim}" stroke="#221d17" stroke-width="1.5"/>
        <!-- Sash belt -->
        <rect x="-24" y="34" width="48" height="8" rx="3" fill="${trim}" stroke="#221d17" stroke-width="1.8"/>
        <!-- Flowing sleeves -->
        <path d="M-22,14 Q-36,26 -30,40 L-18,38" fill="${robe}" stroke="#221d17" stroke-width="2" stroke-linecap="round"/>
        <path d="M22,14 Q36,26 30,40 L18,38" fill="${robe}" stroke="#221d17" stroke-width="2" stroke-linecap="round"/>
        <!-- Head -->
        <circle cx="0" cy="-4" r="18" fill="#f7dec2" stroke="#221d17" stroke-width="2.2"/>
        ${eyes}
        ${brows}
        ${mouth}
        ${headTop}
        ${sweat}
      </g>
    </g>
  `;
}

/** Silver Sycee ingot (元宝) */
function drawSycee(x, y, scale = 1) {
  return `
    <g transform="translate(${x},${y}) scale(${scale})">
      <ellipse cx="0" cy="2" rx="14" ry="8" fill="url(#silverShine)" stroke="#4c5966" stroke-width="1.6"/>
      <path d="M-18,-2 Q-12,12 0,12 Q12,12 18,-2 Q8,4 0,4 Q-8,4 -18,-2 Z"
            fill="url(#silverShine)" stroke="#4c5966" stroke-width="1.8" stroke-linejoin="round"/>
    </g>
  `;
}

/** Traditional curved eaves house corner */
function drawHouseEaves(x, y, dark = false) {
  const roof = dark ? '#27313a' : '#4a4e54';
  const wall = dark ? '#565c61' : '#eadbc0';
  const beam = dark ? '#3b271a' : '#734526';
  return `
    <g transform="translate(${x},${y})">
      <!-- Wall -->
      <rect x="20" y="62" width="165" height="128" fill="${wall}" stroke="#221d17" stroke-width="2.2"/>
      <!-- Lattice window -->
      <rect x="65" y="92" width="62" height="52" fill="${dark ? '#f3b754' : '#fbf2db'}" stroke="${beam}" stroke-width="3"/>
      <line x1="96" y1="92" x2="96" y2="144" stroke="${beam}" stroke-width="2"/>
      <line x1="65" y1="118" x2="127" y2="118" stroke="${beam}" stroke-width="2"/>
      <!-- Pillars -->
      <rect x="26" y="62" width="12" height="128" fill="${beam}" stroke="#221d17" stroke-width="1.5"/>
      <rect x="168" y="62" width="12" height="128" fill="${beam}" stroke="#221d17" stroke-width="1.5"/>
      <!-- Sweeping tiled roof (飞檐) -->
      <path d="M-10,66 Q30,45 96,12 Q165,45 210,66 Q192,76 178,70 L22,70 Q8,76 -10,66 Z"
            fill="${roof}" stroke="#221d17" stroke-width="2.4" stroke-linejoin="round"/>
      <!-- Hanging red lantern -->
      <g class="anim-lantern" transform="translate(186,68)">
        <circle cx="0" cy="24" r="30" fill="url(#lanternGlow)"/>
        <line x1="0" y1="0" x2="0" y2="10" stroke="#221d17" stroke-width="2"/>
        <ellipse cx="0" cy="24" rx="13" ry="15" fill="#c93b2b" stroke="#221d17" stroke-width="1.8"/>
        <line x1="0" y1="9" x2="0" y2="39" stroke="#f0c05a" stroke-width="1.4"/>
        <rect x="-6" y="8" width="12" height="4" fill="#d9a648"/>
        <rect x="-6" y="37" width="12" height="4" fill="#d9a648"/>
        <line x1="0" y1="41" x2="0" y2="52" stroke="#c93b2b" stroke-width="2.5"/>
      </g>
    </g>
  `;
}

/** Traditional wooden sign with vertical Chinese calligraphy */
function drawWoodSign(x, y, text, tilt = 0, cls = '') {
  const chars = text.split('');
  const charSvg = chars
    .map(
      (c, i) =>
        `<text x="0" y="${-78 + i * 16}" text-anchor="middle" font-family="'Noto Serif SC', serif" font-size="14" font-weight="700" fill="#221d17">${c}</text>`
    )
    .join('');

  return `
    <g transform="translate(${x},${y}) rotate(${tilt})">
      <g class="${cls}">
        <!-- Wooden post -->
        <rect x="-5" y="18" width="10" height="46" fill="#7c5230" stroke="#221d17" stroke-width="2"/>
        <!-- Sign board -->
        <rect x="-24" y="-98" width="48" height="122" rx="5" fill="#e6cfa4" stroke="#5b3a1e" stroke-width="2.5"/>
        <rect x="-19" y="-93" width="38" height="112" rx="3" fill="none" stroke="#9e7445" stroke-width="1" stroke-dasharray="3 2"/>
        ${charSvg}
      </g>
    </g>
  `;
}

/** Traditional brush-painted rabbit */
function drawRabbit(x, y, { dizzy = false, scale = 1, facing = 1, cls = '' } = {}) {
  return `
    <g transform="translate(${x},${y}) scale(${facing * scale},${scale})">
      <g class="${cls}">
        <ellipse cx="0" cy="18" rx="22" ry="6" fill="#221d17" opacity="0.16"/>
        <!-- Tail -->
        <circle cx="22" cy="4" r="7" fill="#fbf7ee" stroke="#221d17" stroke-width="2"/>
        <!-- Body -->
        <ellipse cx="3" cy="6" rx="20" ry="14" fill="#fbf7ee" stroke="#221d17" stroke-width="2.2"/>
        <!-- Ears -->
        <ellipse cx="-14" cy="-22" rx="5" ry="15" transform="rotate(-14 -14 -22)" fill="#fbf7ee" stroke="#221d17" stroke-width="2"/>
        <ellipse cx="-6" cy="-24" rx="5" ry="15" transform="rotate(6 -6 -24)" fill="#fbf7ee" stroke="#221d17" stroke-width="2"/>
        <ellipse cx="-14" cy="-22" rx="2" ry="9" transform="rotate(-14 -14 -22)" fill="#e7a69c"/>
        <!-- Head -->
        <circle cx="-13" cy="-4" r="12" fill="#fbf7ee" stroke="#221d17" stroke-width="2.2"/>
        ${
          dizzy
            ? `
              <path d="M-20,-7 L-14,-1 M-14,-7 L-20,-1" stroke="#b93829" stroke-width="2"/>
              <g class="anim-spin" transform="translate(-14,-28)">
                <text x="-12" y="0" font-size="14" fill="#c2872b">✦</text>
                <text x="8" y="-6" font-size="12" fill="#b93829">★</text>
                <text x="4" y="10" font-size="11" fill="#c2872b">✦</text>
              </g>
            `
            : `<circle cx="-17" cy="-6" r="2.2" fill="#221d17"/><circle cx="-23" cy="-2" r="2" fill="#d97b73"/>`
        }
      </g>
    </g>
  `;
}

/** Gnarled ink-brush tree stump (古树桩) */
function drawTreeStump(x, y) {
  return `
    <g transform="translate(${x},${y})">
      <ellipse cx="0" cy="44" rx="46" ry="12" fill="#221d17" opacity="0.18"/>
      <path d="M-38,42 Q-28,15 -26,-26 L26,-26 Q28,16 42,42 Q18,36 0,44 Q-18,36 -38,42 Z"
            fill="#85613e" stroke="#221d17" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Bark strokes -->
      <path d="M-12,-14 Q-10,12 -16,32" fill="none" stroke="#4d341d" stroke-width="2" stroke-linecap="round"/>
      <path d="M8,-10 Q12,10 10,30" fill="none" stroke="#4d341d" stroke-width="2" stroke-linecap="round"/>
      <!-- Cut top with growth rings -->
      <ellipse cx="0" cy="-26" rx="26" ry="9" fill="#d6b685" stroke="#221d17" stroke-width="2.2"/>
      <ellipse cx="0" cy="-26" rx="16" ry="5" fill="none" stroke="#9c7546" stroke-width="1.4"/>
      <ellipse cx="0" cy="-26" rx="7" ry="2.2" fill="none" stroke="#9c7546" stroke-width="1.2"/>
      <!-- Little sprout leaf -->
      <path d="M24,6 Q38,-6 44,2 Q34,12 24,6 Z" fill="#5e8a52" stroke="#221d17" stroke-width="1.5"/>
    </g>
  `;
}

/** Ceramic wine jug with red tassel (酒壶) */
function drawWineJug(x, y, scale = 1, cls = '') {
  return `
    <g transform="translate(${x},${y}) scale(${scale})">
      <g class="${cls}">
        <ellipse cx="0" cy="30" rx="22" ry="6" fill="#221d17" opacity="0.18"/>
        <!-- Body -->
        <path d="M-10,-20 L10,-20 L14,-6 Q26,8 18,24 Q0,32 -18,24 Q-26,8 -14,-6 Z"
              fill="url(#jadeJug)" stroke="#221d17" stroke-width="2.3" stroke-linejoin="round"/>
        <!-- Rim & Cork -->
        <ellipse cx="0" cy="-20" rx="11" ry="4" fill="#35584a" stroke="#221d17" stroke-width="2"/>
        <rect x="-6" y="-29" width="12" height="9" rx="2" fill="#b93829" stroke="#221d17" stroke-width="1.8"/>
        <!-- Red ribbon & character 酒 -->
        <path d="M-12,-9 Q0,-4 12,-9" fill="none" stroke="#c93b2b" stroke-width="3"/>
        <circle cx="0" cy="8" r="11" fill="#f6efe2" stroke="#221d17" stroke-width="1.4"/>
        <text x="0" y="13" text-anchor="middle" font-family="'Ma Shan Zheng', serif" font-size="16" fill="#221d17">酒</text>
      </g>
    </g>
  `;
}

/* ==========================================================================
   STORY 1: 此地无银三百两 (No 300 Taels of Silver Here)
   ========================================================================== */
function renderSilverScene(sceneIdx, state) {
  const s = state;
  // Scene 0: Lantern-lit cottage, Zhang San nervous with silver ingots
  if (sceneIdx === 0) {
    const clinks = s.silverClinks || 0;
    const expr = clinks > 0 ? 'worried' : 'normal';
    return {
      svg: `
        <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
          ${sharedDefs()}
          <rect width="800" height="450" fill="url(#skyDusk)"/>
          <!-- Distant ink mountains -->
          <path d="M0,310 Q160,180 340,260 T640,210 T800,250 L800,450 L0,450 Z" fill="url(#inkMtnFar)"/>
          ${inkCloud(70, 58, 0.9, 0.45)}
          ${inkCloud(520, 42, 0.8, 0.4, 'anim-cloud-slow')}
          <!-- Courtyard floor -->
          <rect x="0" y="305" width="800" height="145" fill="url(#groundEarth)"/>
          <line x1="0" y1="305" x2="800" y2="305" stroke="#6b4e31" stroke-width="2.5"/>
          ${drawHouseEaves(35, 118, false)}
          <!-- Wooden table with glowing silver ingots -->
          <g class="clickable-hotspot" data-action="clinkSilver">
            <rect x="435" y="295" width="155" height="16" rx="3" fill="#7c5230" stroke="#221d17" stroke-width="2"/>
            <rect x="452" y="311" width="12" height="58" fill="#5e3c22" stroke="#221d17" stroke-width="1.8"/>
            <rect x="562" y="311" width="12" height="58" fill="#5e3c22" stroke="#221d17" stroke-width="1.8"/>
            <circle cx="512" cy="274" r="46" fill="url(#lanternGlow)" class="anim-shimmer"/>
            ${drawSycee(486, 282, 1.05)}
            ${drawSycee(536, 282, 1.05)}
            ${drawSycee(511, 266, 1.1)}
            <text x="512" y="232" text-anchor="middle" font-size="14" font-weight="800" fill="#fff7df">✨ 300 Taels · Tap!</text>
          </g>
          ${drawVillager({ x: 350, y: 298, robe: '#3d5d75', trim: '#d7b476', expression: expr, facing: 1 })}
          ${
            clinks > 0
              ? `
                <g class="anim-pop">
                  <rect x="240" y="182" width="215" height="44" rx="14" fill="#fbf7ee" stroke="#221d17" stroke-width="2"/>
                  <text x="348" y="209" text-anchor="middle" font-size="14" font-weight="800" fill="#b93829">
                    ${clinks === 1 ? '"Oh no! What if thieves hear?!"' : '"I MUST hide it outside tonight!"'}
                  </text>
                </g>
              `
              : ''
          }
        </svg>
      `,
      actions: [
        {
          id: 'clinkSilver',
          label: clinks === 0 ? '✨ Inspect the 300 Silver Taels' : '🪙 Count Silver Again!',
          style: '',
        },
      ],
    };
  }

  // Scene 1: Interactive Burying & Planting the Sign
  if (sceneIdx === 1) {
    const step = s.buryStep || 0; // 0 = ready to dig, 1 = buried chest, 2 = sign hammered in!
    return {
      svg: `
        <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
          ${sharedDefs()}
          <rect width="800" height="450" fill="url(#skyDusk)"/>
          <path d="M0,290 Q200,190 420,255 T800,220 L800,450 L0,450 Z" fill="url(#inkMtnNear)" opacity="0.5"/>
          ${inkCloud(480, 52, 0.85, 0.35)}
          <!-- Courtyard wall in background -->
          <rect x="460" y="210" width="340" height="105" fill="#d9cbb0" stroke="#221d17" stroke-width="2.2"/>
          <path d="M454,210 L800,210 L800,226 L454,226 Z" fill="#4e5257" stroke="#221d17" stroke-width="2"/>
          <!-- Ground -->
          <rect x="0" y="308" width="800" height="142" fill="url(#groundEarth)"/>
          ${drawHouseEaves(-10, 120, false)}

          <!-- Burying spot -->
          <g class="clickable-hotspot" data-action="buryNext">
            ${
              step === 0
                ? `
                  <!-- Open dirt hole + silver chest waiting -->
                  <ellipse cx="475" cy="355" rx="58" ry="18" fill="#5e432a" stroke="#221d17" stroke-width="2"/>
                  <g transform="translate(390,320)">
                    <rect x="-24" y="-14" width="48" height="32" rx="4" fill="#8b4d28" stroke="#221d17" stroke-width="2.2"/>
                    <rect x="-24" y="-4" width="48" height="6" fill="#d7b476"/>
                    ${drawSycee(0, -16, 0.75)}
                  </g>
                `
                : `
                  <!-- Covered dirt mound -->
                  <path d="M412,360 Q475,322 538,360 Z" fill="#8f6b43" stroke="#221d17" stroke-width="2.2"/>
                `
            }
            ${step >= 2 ? drawWoodSign(475, 290, '此地无银三百两', -3, 'anim-pop') : ''}
          </g>

          ${drawVillager({
            x: 310,
            y: 300,
            robe: '#3d5d75',
            trim: '#d7b476',
            expression: step >= 2 ? 'smug' : 'worried',
            facing: 1,
          })}

          ${
            step >= 2
              ? `
                <!-- Sneaky eyes peeking over courtyard wall! -->
                <g class="anim-pop" transform="translate(650,196)">
                  <circle cx="0" cy="0" r="16" fill="#f7dec2" stroke="#221d17" stroke-width="2"/>
                  <path d="M-16,-4 Q0,-22 16,-4 Z" fill="#3a332d"/>
                  <circle cx="-5" cy="-1" r="2.3" fill="#221d17"/>
                  <circle cx="5" cy="-1" r="2.3" fill="#221d17"/>
                </g>
                <g class="anim-pop">
                  <rect x="200" y="178" width="218" height="44" rx="14" fill="#fbf7ee" stroke="#221d17" stroke-width="2"/>
                  <text x="309" y="205" text-anchor="middle" font-size="14" font-weight="800" fill="#386655">
                    "Heh! Now nobody will EVER look!"
                  </text>
                </g>
              `
              : ''
          }
        </svg>
      `,
      actions: [
        {
          id: 'buryNext',
          label:
            step === 0
              ? '⛏️ Bury the Silver Chest'
              : step === 1
                ? '🔨 Hammer in the Wooden Sign!'
                : '✅ Sign Planted! (Look at the wall...)',
          style: step >= 2 ? 'secondary' : '',
          disabled: step >= 2,
        },
      ],
    };
  }

  // Scene 2: Midnight! Wang Er sneaks in & leaves his own sign
  if (sceneIdx === 2) {
    const stole = s.wangStole || false;
    return {
      svg: `
        <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
          ${sharedDefs()}
          <rect width="800" height="450" fill="url(#skyNight)"/>
          <!-- Full moon & stars -->
          <circle cx="655" cy="86" r="56" fill="url(#moonGlow)"/>
          <circle cx="655" cy="86" r="26" fill="#fff7d1"/>
          <circle cx="140" cy="64" r="2" fill="#fff8d6" class="anim-shimmer"/>
          <circle cx="290" cy="48" r="2.5" fill="#fff8d6" class="anim-shimmer"/>
          <circle cx="480" cy="72" r="2" fill="#fff8d6" class="anim-shimmer"/>
          <!-- Courtyard wall -->
          <rect x="460" y="210" width="340" height="105" fill="#46525a" stroke="#182026" stroke-width="2.2"/>
          <rect x="0" y="308" width="800" height="142" fill="url(#groundNight)"/>
          ${drawHouseEaves(-10, 120, true)}

          <!-- Original Zhang San sign -->
          ${drawWoodSign(430, 290, '此地无银三百两', -4)}

          ${
            !stole
              ? `
                <path d="M372,360 Q430,326 488,360 Z" fill="#4f574b" stroke="#182026" stroke-width="2"/>
                <!-- Wang Er peeking over wall — tap him! -->
                <g class="clickable-hotspot" data-action="wangSteal">
                  ${drawVillager({ x: 640, y: 215, robe: '#634357', trim: '#c7a45c', expression: 'sneaky', hat: 'scarf', facing: -1 })}
                  <rect x="520" y="132" width="225" height="36" rx="12" fill="#fbf7ee" stroke="#221d17" stroke-width="2"/>
                  <text x="632" y="155" text-anchor="middle" font-size="13" font-weight="800" fill="#b93829">👀 Tap Wang Er to sneak in!</text>
                </g>
              `
              : `
                <!-- Dug-up empty hole -->
                <ellipse cx="430" cy="358" rx="54" ry="16" fill="#161d1f" stroke="#5b676b" stroke-width="2"/>
                <!-- Wang Er's hilarious sign! -->
                ${drawWoodSign(538, 292, '隔壁王二不曾偷', 5, 'anim-pop')}
                <!-- Wang Er running away with silver bag -->
                ${drawVillager({ x: 675, y: 298, robe: '#634357', trim: '#c7a45c', expression: 'smug', hat: 'scarf', facing: 1 })}
                <g transform="translate(718,314)" class="anim-bob">
                  <circle cx="0" cy="0" r="18" fill="#c7a45c" stroke="#221d17" stroke-width="2"/>
                  <text x="0" y="6" text-anchor="middle" font-size="15" font-weight="800" fill="#221d17">银</text>
                </g>
              `
          }
        </svg>
      `,
      actions: [
        {
          id: 'wangSteal',
          label: stole ? '🏃 Wang Er Left His Own Sign!' : '🌙 Let Wang Er Sneak In!',
          style: stole ? 'secondary' : '',
          disabled: stole,
        },
      ],
    };
  }

  // Scene 3: Morning reveal — both signs standing side by side!
  return {
    svg: `
      <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
        ${sharedDefs()}
        <rect width="800" height="450" fill="url(#skyDay)"/>
        <path d="M0,300 Q190,175 390,250 T740,195 T800,220 L800,450 L0,450 Z" fill="url(#inkMtnFar)"/>
        ${inkCloud(100, 56, 0.9, 0.65)}
        ${inkCloud(520, 44, 0.85, 0.55, 'anim-cloud-slow')}
        <rect x="0" y="308" width="800" height="142" fill="url(#groundEarth)"/>
        <!-- Empty hole -->
        <ellipse cx="470" cy="364" rx="64" ry="18" fill="#5e432a" stroke="#221d17" stroke-width="2"/>
        <!-- Both signs! -->
        ${drawWoodSign(410, 294, '此地无银三百两', -6)}
        ${drawWoodSign(542, 294, '隔壁王二不曾偷', 7)}
        <!-- Shocked Zhang San -->
        ${drawVillager({ x: 245, y: 300, robe: '#3d5d75', trim: '#d7b476', expression: 'shocked', facing: 1 })}
        <g class="anim-pop">
          <rect x="132" y="170" width="235" height="48" rx="14" fill="#fbf7ee" stroke="#221d17" stroke-width="2"/>
          <text x="250" y="192" text-anchor="middle" font-size="14" font-weight="800" fill="#b93829">"WANG ER!! You literally</text>
          <text x="250" y="210" text-anchor="middle" font-size="14" font-weight="800" fill="#b93829">signed your own name!!"</text>
        </g>
        <!-- Red folklore seal in corner -->
        <g transform="translate(722,74) rotate(6)">
          <rect x="-26" y="-26" width="52" height="52" rx="6" fill="#b93829" opacity="0.9"/>
          <text x="0" y="11" text-anchor="middle" font-family="'Ma Shan Zheng', serif" font-size="30" fill="#fbf7ee">银</text>
        </g>
      </svg>
    `,
    actions: [],
  };
}

/* ==========================================================================
   STORY 2: 守株待兔 (Guarding a Tree Stump for Rabbits)
   ========================================================================== */
function renderRabbitScene(sceneIdx, state) {
  const s = state;

  // Scene 0: Peaceful rice fields in Song
  if (sceneIdx === 0) {
    const breeze = s.breezeCount || 0;
    return {
      svg: `
        <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
          ${sharedDefs()}
          <rect width="800" height="450" fill="url(#skyDay)"/>
          <!-- Sun -->
          <circle cx="670" cy="84" r="32" fill="#e89b48" opacity="0.75"/>
          <!-- Ink mountains -->
          <path d="M0,275 Q170,130 360,225 T720,165 T800,200 L800,450 L0,450 Z" fill="url(#inkMtnFar)"/>
          <path d="M0,305 Q240,210 490,265 T800,240 L800,450 L0,450 Z" fill="url(#inkMtnNear)" opacity="0.55"/>
          ${inkCloud(90, 62, 1, 0.7)}
          ${inkCloud(440, 48, 0.8, 0.55, 'anim-cloud-slow')}
          <!-- Green rice field -->
          <rect x="0" y="295" width="800" height="155" fill="url(#groundField)"/>
          <!-- Swaying golden rice stalks -->
          <g class="clickable-hotspot" data-action="feelBreeze">
            ${[70, 120, 170, 220, 590, 645, 700, 745]
              .map(
                (rx) => `
                  <g class="anim-sway" transform="translate(${rx},360)">
                    <path d="M0,0 Q-6,-34 -14,-52" fill="none" stroke="#c89a38" stroke-width="3" stroke-linecap="round"/>
                    <path d="M0,0 Q4,-38 10,-54" fill="none" stroke="#d9ae4a" stroke-width="3" stroke-linecap="round"/>
                    <ellipse cx="-14" cy="-54" rx="5" ry="9" transform="rotate(-20 -14 -54)" fill="#e3ba54"/>
                    <ellipse cx="10" cy="-56" rx="5" ry="9" transform="rotate(18 10 -56)" fill="#e3ba54"/>
                  </g>
                `
              )
              .join('')}
          </g>
          ${drawTreeStump(500, 326)}
          ${drawVillager({ x: 315, y: 298, robe: '#6d7a58', trim: '#d7b476', hat: 'bamboo', expression: 'normal', facing: 1 })}
          <!-- Farmer's hoe -->
          <g transform="translate(362,286) rotate(16)">
            <line x1="0" y1="-22" x2="0" y2="70" stroke="#6b4528" stroke-width="5" stroke-linecap="round"/>
            <rect x="-18" y="-26" width="24" height="9" rx="2" fill="#5e676d" stroke="#221d17" stroke-width="1.8"/>
          </g>
          ${
            breeze > 0
              ? `<g class="anim-pop"><text x="400" y="128" text-anchor="middle" font-size="16" font-weight="800" fill="#386655">🍃 A warm spring breeze rustles the golden rice!</text></g>`
              : ''
          }
        </svg>
      `,
      actions: [
        { id: 'feelBreeze', label: '🌾 Rustle the Rice Fields', style: 'secondary' },
      ],
    };
  }

  // Scene 1: Interactive Rabbit Bonk!
  if (sceneIdx === 1) {
    const bonked = s.rabbitBonked || false;
    return {
      svg: `
        <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
          ${sharedDefs()}
          <rect width="800" height="450" fill="url(#skyDay)"/>
          <path d="M0,285 Q190,150 380,235 T800,190 L800,450 L0,450 Z" fill="url(#inkMtnFar)"/>
          ${inkCloud(120, 54, 0.9, 0.65)}
          <rect x="0" y="295" width="800" height="155" fill="url(#groundField)"/>
          ${drawTreeStump(390, 330)}
          ${drawVillager({
            x: 205,
            y: 300,
            robe: '#6d7a58',
            trim: '#d7b476',
            hat: 'bamboo',
            expression: bonked ? 'shocked' : 'normal',
            facing: 1,
          })}
          ${
            !bonked
              ? `
                <g class="clickable-hotspot" data-action="bonkRabbit">
                  ${drawRabbit(685, 344, { dizzy: false, scale: 1.15, facing: 1, cls: 'anim-bob' })}
                  <rect x="572" y="256" width="198" height="36" rx="12" fill="#fbf7ee" stroke="#221d17" stroke-width="2"/>
                  <text x="671" y="279" text-anchor="middle" font-size="13" font-weight="800" fill="#b93829">🐇 Tap the Wild Hare!</text>
                </g>
              `
              : `
                <!-- Impact comic burst! -->
                <g class="anim-pop" transform="translate(432,316)">
                  <path d="M0,-28 L8,-10 L26,-16 L14,0 L28,14 L8,10 L0,28 L-8,10 L-26,14 L-14,0 L-26,-14 L-8,-10 Z"
                        fill="#f6d167" stroke="#b93829" stroke-width="2.2"/>
                  <text x="0" y="5" text-anchor="middle" font-size="13" font-weight="900" fill="#8f261b">BONK!</text>
                </g>
                ${drawRabbit(468, 348, { dizzy: true, scale: 1.15, facing: 1 })}
                <g class="anim-pop">
                  <rect x="92" y="172" width="224" height="44" rx="14" fill="#fbf7ee" stroke="#221d17" stroke-width="2"/>
                  <text x="204" y="199" text-anchor="middle" font-size="14" font-weight="800" fill="#386655">"Whoa! Free dinner! So easy!"</text>
                </g>
              `
          }
        </svg>
      `,
      actions: [
        {
          id: 'bonkRabbit',
          label: bonked ? '💫 BONK! The Hare Hit the Stump!' : '🐇 Startle the Wild Hare!',
          style: bonked ? 'secondary' : '',
          disabled: bonked,
        },
      ],
    };
  }

  // Scene 2: Interactive Waiting Day After Day (Seasons pass & weeds grow!)
  if (sceneIdx === 2) {
    const days = s.waitDays || 0; // 0, 1 (Day 10), 2 (Day 50), 3 (Day 100!)
    const dayLabels = ['Day 1 · Spring', 'Day 15 · Summer', 'Day 50 · Autumn', 'Day 100 · Overgrown!'];
    const skyFill = days >= 2 ? 'url(#skyAutumn)' : 'url(#skyDay)';
    const weedCount = days * 4;
    const weeds = Array.from({ length: weedCount })
      .map((_, i) => {
        const wx = 70 + ((i * 63) % 680);
        const wh = 28 + (i % 3) * 14;
        return `
          <g class="anim-sway" transform="translate(${wx},395)">
            <path d="M0,0 Q-10,-${wh} -16,-${wh + 8} M0,0 Q2,-${wh + 6} 6,-${wh + 12} M0,0 Q12,-${wh - 6} 18,-${wh}"
                  fill="none" stroke="#6c7542" stroke-width="3" stroke-linecap="round"/>
          </g>
        `;
      })
      .join('');

    return {
      svg: `
        <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
          ${sharedDefs()}
          <rect width="800" height="450" fill="${skyFill}"/>
          <!-- Sun / Moon arc based on days -->
          <circle cx="${160 + days * 165}" cy="${110 - (days % 2) * 30}" r="28" fill="${days >= 2 ? '#d9783b' : '#f0b857'}" opacity="0.85"/>
          <path d="M0,285 Q190,150 380,235 T800,190 L800,450 L0,450 Z" fill="url(#inkMtnFar)"/>
          ${inkCloud(95, 58, 0.9, 0.6)}
          <rect x="0" y="295" width="800" height="155" fill="${days >= 2 ? '#a89f69' : 'url(#groundField)'}"/>

          <!-- Tossed hoe on ground -->
          <g transform="translate(155,375) rotate(82)">
            <line x1="0" y1="-22" x2="0" y2="70" stroke="#6b4528" stroke-width="5" stroke-linecap="round"/>
            <rect x="-18" y="-26" width="24" height="9" rx="2" fill="#5e676d" stroke="#221d17" stroke-width="1.8"/>
          </g>

          ${drawTreeStump(430, 330)}
          ${drawVillager({
            x: 345,
            y: 306,
            robe: '#6d7a58',
            trim: '#d7b476',
            hat: 'bamboo',
            expression: days >= 2 ? 'sleepy' : 'normal',
            facing: 1,
          })}
          ${weeds}

          <!-- Calendar scroll badge -->
          <g transform="translate(650,92)">
            <rect x="-92" y="-24" width="184" height="44" rx="10" fill="#fbf7ee" stroke="#6b4528" stroke-width="2"/>
            <text x="0" y="4" text-anchor="middle" font-size="14" font-weight="800" fill="#b93829">${dayLabels[days]}</text>
          </g>
          ${
            days > 0
              ? `
                <g class="anim-pop">
                  <text x="580" y="340" text-anchor="middle" font-size="15" font-weight="800" fill="#5e4b34">
                    ${days === 1 ? 'Still no rabbits...' : days === 2 ? 'Zzz... weeds are taking over!' : '0 rabbits. Whole field ruined!'}
                  </text>
                </g>
              `
              : ''
          }
        </svg>
      `,
      actions: [
        {
          id: 'waitSeason',
          label: days < 3 ? `⏳ Wait Another Season (${dayLabels[days]})` : '🌾 100 Days Passed — Zero Rabbits!',
          style: days >= 3 ? 'secondary' : '',
          disabled: days >= 3,
        },
      ],
    };
  }

  // Scene 3: Moral reveal — overgrown weeds & empty bowl
  return {
    svg: `
      <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
        ${sharedDefs()}
        <rect width="800" height="450" fill="url(#skyAutumn)"/>
        <path d="M0,295 Q200,175 410,245 T800,195 L800,450 L0,450 Z" fill="url(#inkMtnFar)"/>
        ${inkCloud(120, 60, 0.9, 0.55)}
        <rect x="0" y="300" width="800" height="150" fill="#a89e6a"/>
        ${[90, 150, 230, 560, 630, 710]
          .map(
            (wx) => `
              <g class="anim-sway" transform="translate(${wx},392)">
                <path d="M0,0 Q-12,-46 -18,-56 M0,0 Q4,-52 8,-60 M0,0 Q14,-38 20,-48"
                      fill="none" stroke="#646d3d" stroke-width="3.5" stroke-linecap="round"/>
              </g>
            `
          )
          .join('')}
        ${drawTreeStump(480, 332)}
        ${drawVillager({ x: 350, y: 304, robe: '#6d7a58', trim: '#d7b476', hat: 'bamboo', expression: 'worried', facing: 1 })}
        <!-- Empty wooden bowl -->
        <g transform="translate(392,338)">
          <path d="M-16,0 Q0,18 16,0 Z" fill="#8f5d34" stroke="#221d17" stroke-width="2"/>
        </g>
        <g class="anim-pop">
          <rect x="175" y="166" width="275" height="46" rx="14" fill="#fbf7ee" stroke="#221d17" stroke-width="2"/>
          <text x="312" y="194" text-anchor="middle" font-size="14" font-weight="800" fill="#b93829">"No rabbit, no rice... back to hard work!"</text>
        </g>
        <g transform="translate(722,74) rotate(-5)">
          <rect x="-26" y="-26" width="52" height="52" rx="6" fill="#b93829" opacity="0.9"/>
          <text x="0" y="11" text-anchor="middle" font-family="'Ma Shan Zheng', serif" font-size="30" fill="#fbf7ee">兔</text>
        </g>
      </svg>
    `,
    actions: [],
  };
}

/* ==========================================================================
   STORY 3: 画蛇添足 (Drawing Legs on a Snake)
   ========================================================================== */
function renderSnakeScene(sceneIdx, state) {
  const s = state;

  // Scene 0: Courtyard table with ceramic wine jug
  if (sceneIdx === 0) {
    const tapped = s.jugTapped || false;
    return {
      svg: `
        <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
          ${sharedDefs()}
          <rect width="800" height="450" fill="url(#skyDay)"/>
          <path d="M0,295 Q190,185 410,255 T800,210 L800,450 L0,450 Z" fill="url(#inkMtnFar)"/>
          ${inkCloud(80, 56, 0.9, 0.6)}
          <!-- Plum blossom branch top-left -->
          <g class="anim-sway" transform="translate(0,40)">
            <path d="M-10,30 Q90,22 175,62" fill="none" stroke="#4a3525" stroke-width="5" stroke-linecap="round"/>
            <circle cx="88" cy="30" r="7" fill="#d96b6b"/>
            <circle cx="132" cy="45" r="8" fill="#e58686"/>
            <circle cx="168" cy="58" r="6" fill="#d96b6b"/>
          </g>
          <rect x="0" y="305" width="800" height="145" fill="url(#groundEarth)"/>
          <!-- Stone courtyard table -->
          <rect x="330" y="295" width="140" height="18" rx="6" fill="#a8a196" stroke="#221d17" stroke-width="2"/>
          <rect x="372" y="313" width="56" height="58" fill="#8f887d" stroke="#221d17" stroke-width="2"/>
          <g class="clickable-hotspot" data-action="tapJug">
            ${drawWineJug(400, 266, 1.15, 'anim-bob')}
          </g>
          ${drawVillager({ x: 225, y: 300, robe: '#3d6b59', trim: '#e0bc72', expression: 'smug', facing: 1 })}
          ${drawVillager({ x: 575, y: 300, robe: '#7a4b3a', trim: '#d9c293', expression: 'normal', facing: -1 })}
          ${
            tapped
              ? `
                <g class="anim-pop">
                  <rect x="248" y="138" width="304" height="44" rx="14" fill="#fbf7ee" stroke="#221d17" stroke-width="2"/>
                  <text x="400" y="165" text-anchor="middle" font-size="14" font-weight="800" fill="#b93829">
                    "First to draw a snake in the sand wins!"
                  </text>
                </g>
              `
              : ''
          }
        </svg>
      `,
      actions: [{ id: 'tapJug', label: '🍶 Toast to the Snake-Drawing Race!', style: '' }],
    };
  }

  // Scene 1: Interactive Drawing the Ink Snake (3 brush strokes!)
  if (sceneIdx === 1) {
    const strokes = s.snakeStrokes || 0; // 0..3
    return {
      svg: `
        <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
          ${sharedDefs()}
          <rect width="800" height="450" fill="#f3e6cc"/>
          <!-- Sand drawing courtyard circle -->
          <ellipse cx="400" cy="245" rx="310" ry="155" fill="#e6d2ae" stroke="#b5986a" stroke-width="3" stroke-dasharray="10 6"/>
          <!-- Wine jug prize at top -->
          ${drawWineJug(400, 72, 0.85)}

          <!-- Interactive sand canvas -->
          <g class="clickable-hotspot" data-action="drawSnake">
            <!-- Ghost guide path -->
            <path d="M190,265 Q250,175 330,245 T485,245 T605,230"
                  fill="none" stroke="#bfa47a" stroke-width="14" stroke-linecap="round" stroke-dasharray="10 10" opacity="0.65"/>

            <!-- Stroke 1: Tail & first curve -->
            ${
              strokes >= 1
                ? `<path class="anim-pop" d="M190,265 Q250,175 330,245" fill="none" stroke="#221d17" stroke-width="15" stroke-linecap="round"/>`
                : ''
            }
            <!-- Stroke 2: Middle body -->
            ${
              strokes >= 2
                ? `<path class="anim-pop" d="M330,245 Q405,315 485,245" fill="none" stroke="#221d17" stroke-width="15" stroke-linecap="round"/>`
                : ''
            }
            <!-- Stroke 3: Head, eyes & forked tongue! -->
            ${
              strokes >= 3
                ? `
                  <g class="anim-pop">
                    <path d="M485,245 Q545,190 605,230" fill="none" stroke="#221d17" stroke-width="15" stroke-linecap="round"/>
                    <ellipse cx="614" cy="232" rx="18" ry="12" fill="#221d17"/>
                    <circle cx="618" cy="227" r="3.2" fill="#fbf7ee"/>
                    <path d="M632,232 L650,232 M650,232 L660,224 M650,232 L660,240"
                          fill="none" stroke="#b93829" stroke-width="2.6" stroke-linecap="round"/>
                  </g>
                `
                : ''
            }
          </g>

          <text x="400" y="376" text-anchor="middle" font-size="16" font-weight="800" fill="${strokes >= 3 ? '#386655' : '#6b4e31'}">
            ${
              strokes < 3
                ? `🖌️ Brush Strokes: ${strokes} / 3 — Tap to paint faster!`
                : '🎉 DONE FIRST! Your ink snake is a masterpiece!'
            }
          </text>
        </svg>
      `,
      actions: [
        {
          id: 'drawSnake',
          label: strokes < 3 ? `🖌️ Paint Brush Stroke (${strokes + 1}/3)` : '🎉 Finished First!',
          style: strokes >= 3 ? 'secondary' : '',
          disabled: strokes >= 3,
        },
      ],
    };
  }

  // Scene 2: Interactive "Add Legs" Temptation!
  if (sceneIdx === 2) {
    const legs = s.snakeLegs || 0; // 0..4
    const legCoords = [
      { x: 295, y: 238, dir: -1 },
      { x: 355, y: 274, dir: 1 },
      { x: 455, y: 268, dir: -1 },
      { x: 525, y: 232, dir: 1 },
    ];
    const drawnLegs = legCoords
      .slice(0, legs)
      .map(
        (l) => `
          <g class="anim-pop" transform="translate(${l.x},${l.y})">
            <path d="M0,0 L${l.dir * 12},34 L${l.dir * 26},38 M${l.dir * 12},34 L${l.dir * 16},44 M${l.dir * 12},34 L${l.dir * 2},42"
                  fill="none" stroke="#b93829" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        `
      )
      .join('');

    return {
      svg: `
        <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
          ${sharedDefs()}
          <rect width="800" height="450" fill="#f3e6cc"/>
          <ellipse cx="400" cy="255" rx="315" ry="145" fill="#e6d2ae" stroke="#b5986a" stroke-width="3"/>

          <!-- Wine jug slides away when legs >= 4! -->
          <g transform="translate(${legs >= 4 ? 660 : 400}, 74)">
            ${drawWineJug(0, 0, 0.85)}
          </g>
          ${
            legs >= 4
              ? `<text x="660" y="132" text-anchor="middle" font-size="14" font-weight="800" fill="#b93829">Yoink! Rival took it!</text>`
              : ''
          }

          <!-- Complete snake -->
          <g class="clickable-hotspot" data-action="addLeg">
            <path d="M190,265 Q250,175 330,245 T485,245 T605,230"
                  fill="none" stroke="#221d17" stroke-width="15" stroke-linecap="round"/>
            <ellipse cx="614" cy="232" rx="18" ry="12" fill="#221d17"/>
            <circle cx="618" cy="227" r="3.2" fill="#fbf7ee"/>
            <path d="M632,232 L650,232 M650,232 L660,224 M650,232 L660,240"
                  fill="none" stroke="#b93829" stroke-width="2.6" stroke-linecap="round"/>
            ${drawnLegs}
          </g>

          <text x="400" y="382" text-anchor="middle" font-size="15" font-weight="800" fill="#b93829">
            ${
              legs === 0
                ? '😏 You already won! Show off by adding fancy legs?'
                : legs < 4
                  ? `🦎 Oops... Leg #${legs} added! Snakes don't really need those...`
                  : '😱 4 LEGS?! "Snakes don’t have legs! That’s a lizard!"'
            }
          </text>
        </svg>
      `,
      actions: [
        {
          id: 'addLeg',
          label: legs < 4 ? `🦶 Add a Silly Leg! (${legs}/4)` : '🦎 Too Many Legs — Wine Lost!',
          style: legs >= 4 ? 'secondary' : '',
          disabled: legs >= 4,
        },
      ],
    };
  }

  // Scene 3: Rival celebrating with the wine jug
  return {
    svg: `
      <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
        ${sharedDefs()}
        <rect width="800" height="450" fill="url(#skyDay)"/>
        <path d="M0,295 Q190,185 410,255 T800,210 L800,450 L0,450 Z" fill="url(#inkMtnFar)"/>
        ${inkCloud(100, 56, 0.9, 0.6)}
        <rect x="0" y="305" width="800" height="145" fill="url(#groundEarth)"/>
        <!-- Show-off artist shocked -->
        ${drawVillager({ x: 245, y: 300, robe: '#3d6b59', trim: '#e0bc72', expression: 'shocked', facing: 1 })}
        <!-- Rival happily holding the wine jug -->
        ${drawVillager({ x: 540, y: 300, robe: '#7a4b3a', trim: '#d9c293', expression: 'smug', facing: -1 })}
        ${drawWineJug(476, 304, 0.9, 'anim-bob')}
        <g class="anim-pop">
          <rect x="385" y="168" width="275" height="48" rx="14" fill="#fbf7ee" stroke="#221d17" stroke-width="2"/>
          <text x="522" y="190" text-anchor="middle" font-size="14" font-weight="800" fill="#386655">"Snakes don't have legs!</text>
          <text x="522" y="208" text-anchor="middle" font-size="14" font-weight="800" fill="#386655">Thanks for the sweet wine!"</text>
        </g>
        <g transform="translate(722,74) rotate(5)">
          <rect x="-26" y="-26" width="52" height="52" rx="6" fill="#b93829" opacity="0.9"/>
          <text x="0" y="11" text-anchor="middle" font-family="'Ma Shan Zheng', serif" font-size="30" fill="#fbf7ee">蛇</text>
        </g>
      </svg>
    `,
    actions: [],
  };
}

/**
 * Main dispatcher for interactive story scenes
 */
export function renderScene(storyId, sceneIdx, state) {
  if (storyId === 'silver') return renderSilverScene(sceneIdx, state);
  if (storyId === 'rabbit') return renderRabbitScene(sceneIdx, state);
  if (storyId === 'snake') return renderSnakeScene(sceneIdx, state);
  return { svg: '', actions: [] };
}

/**
 * Illustrated Folklore Card Thumbnails for the Home Gallery
 */
export function renderCardThumb(storyId) {
  if (storyId === 'silver') {
    return `
      <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
        ${sharedDefs()}
        <rect width="400" height="220" fill="url(#skyNight)"/>
        <circle cx="320" cy="52" r="34" fill="url(#moonGlow)"/>
        <circle cx="320" cy="52" r="16" fill="#fff7d1"/>
        <rect x="0" y="152" width="400" height="68" fill="url(#groundNight)"/>
        <g transform="translate(155,148) scale(0.75)">${drawWoodSign(0, 0, '此地无银三百两', -5)}</g>
        <g transform="translate(245,150) scale(0.75)">${drawWoodSign(0, 0, '隔壁王二不曾偷', 6)}</g>
        ${drawSycee(75, 178, 0.9)}
      </svg>
    `;
  }
  if (storyId === 'rabbit') {
    return `
      <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
        ${sharedDefs()}
        <rect width="400" height="220" fill="url(#skyDay)"/>
        <path d="M0,150 Q100,70 210,125 T400,95 L400,220 L0,220 Z" fill="url(#inkMtnFar)"/>
        <rect x="0" y="152" width="400" height="68" fill="url(#groundField)"/>
        <g transform="translate(210,162) scale(0.78)">${drawTreeStump(0, 0)}</g>
        <g transform="translate(285,175) scale(0.85)">${drawRabbit(0, 0, { dizzy: true })}</g>
        <g transform="translate(115,142) scale(0.7)">${drawVillager({ x: 0, y: 0, robe: '#6d7a58', hat: 'bamboo', expression: 'shocked' })}</g>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
      ${sharedDefs()}
      <rect width="400" height="220" fill="#f3e6cc"/>
      <ellipse cx="200" cy="130" rx="165" ry="72" fill="#e6d2ae" stroke="#b5986a" stroke-width="2"/>
      <path d="M75,142 Q125,88 180,130 T295,126" fill="none" stroke="#221d17" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="304" cy="126" rx="11" ry="8" fill="#221d17"/>
      <circle cx="307" cy="123" r="2.2" fill="#fbf7ee"/>
      <path d="M148,124 L140,148 M210,136 L218,160 M255,134 L264,158" stroke="#b93829" stroke-width="4" stroke-linecap="round"/>
      <g transform="translate(335,54) scale(0.62)">${drawWineJug(0, 0)}</g>
    </svg>
  `;
}
