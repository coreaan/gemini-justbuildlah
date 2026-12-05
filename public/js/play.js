// Ink Fables · 墨韵成语 — 3-Level Interactive Folklore Journey Game
// Winding Chinese Mountain Map + Dynamic Camera Pan/Zoom + Expressive Soft-Curved Characters
// + In-Scene Simple Chinese Speech/Thought Bubbles + Clean Zero-Overlap Gemini 3.8 Flash TTS

import {
  playPluck,
  playBonk,
  playClink,
  playStampFanfare,
  speakWithGemini,
  preloadStoryAudio,
  triggerHaptic,
  stopAllVoice,
} from './audio.js';

const STORAGE_KEY = 'ink_fables_completed_levels_v1';

// ============================================================================
// JOURNEY MAP LEVELS (Levels 1–3 Playable, Levels 4–7 Teased Along the Trail)
// ============================================================================
const LEVELS = [
  {
    id: 'rabbit',
    num: 1,
    idiom: '守株待兔',
    pinyin: 'shǒu zhū dài tù',
    en: 'Guarding a Tree Stump',
    seal: '兔',
    playable: true,
    pos: { x: 16, y: 83 },
    moralZh: '不要总想着靠运气，只有自己努力，才能有好收获！',
    moralZhPy: 'Bù yào zǒng xiǎngzhe kào yùnqì, zhǐyǒu zìjǐ nǔlì, cáinéng yǒu hǎo shōuhuò!',
    moralEn: "Don't rely on dumb luck — steady hard work brings real results!",
    moralSinglish: "Don't rely on lucky breaks lah — steady hard work is what brings real results!",
  },
  {
    id: 'silver',
    num: 2,
    idiom: '此地无银三百两',
    pinyin: 'cǐ dì wú yín sān bǎi liǎng',
    en: 'No 300 Silver Taels Here',
    seal: '银',
    playable: true,
    pos: { x: 45, y: 71 },
    moralZh: '越想把秘密藏起来，说得太多反而更容易被人发现！',
    moralZhPy: 'Yuè xiǎng bǎ mìmì cáng qǐlái, shuō de tài duō fǎn’ér gèng róngyì bèi rén fāxiàn!',
    moralEn: 'Trying too hard to hide a secret often gives it away completely!',
    moralSinglish: 'Trying too hard to act innocent will confirm give yourself away lah!',
  },
  {
    id: 'snake',
    num: 3,
    idiom: '画蛇添足',
    pinyin: 'huà shé tiān zú',
    en: 'Drawing Legs on a Snake',
    seal: '蛇',
    playable: true,
    pos: { x: 76, y: 76 },
    moralZh: '已经做好的事情，不要多加没用的东西，不然反而会弄坏！',
    moralZhPy: 'Yǐjīng zuòhǎo de shìqíng, bù yào duōjiā méiyòng de dōngxi, bùrán fǎn’ér huì nònghuài!',
    moralEn: 'Overdoing something or adding unnecessary extras can ruin a finished job!',
    moralSinglish: 'Already finished nicely, don’t kaypoh add extra things until you spoil it lah!',
  },
  { id: 'bell', num: 4, idiom: '掩耳盗铃', en: 'Stealing a Bell', seal: '铃', playable: false, pos: { x: 76, y: 53 } },
  { id: 'boat', num: 5, idiom: '刻舟求剑', en: 'Carving a Boat', seal: '剑', playable: false, pos: { x: 42, y: 50 } },
  { id: 'sheep', num: 6, idiom: '亡羊补牢', en: 'Mending the Fence', seal: '羊', playable: false, pos: { x: 35, y: 31 } },
  { id: 'frog', num: 7, idiom: '井底之蛙', en: 'Frog in a Well', seal: '蛙', playable: false, pos: { x: 68, y: 27 } },
];

// ============================================================================
// STORY SCRIPTS (Simple Kid-Friendly Chinese + Singlish/Standard EN)
// ============================================================================
const SCRIPTS = {
  rabbit: {
    intro: {
      speaker: 'narrator',
      zh: '很久以前，在青山绿水的山谷里，有一个勤劳的农夫，每天都在田里种稻谷。',
      py: 'Hěnjiǔ yǐqián, zài qīngshān lǜshuǐ de shāngǔ lǐ, yǒu yī gè qínláo de nóngfū, měitiān zài tiánlǐ zhòng dàogǔ.',
      en: 'Long ago, in a misty green valley, a hardworking farmer tended his golden rice field every day.',
      singlish: 'Long time ago, in a misty green valley, one hardworking farmer worked his rice field every single day.',
    },
    farmerWork: {
      speaker: 'farmer',
      bubbleType: 'thought',
      bubbleZh: '认真种地，秋天就有大米饭咯！',
      zh: '嘿哟、嘿哟！今天认真种地，秋天就能吃上香喷喷的大米饭咯！',
      py: 'Hēiyō! Jīntiān rènzhēn zhòngdì, qiūtiān jiù néng chī dàmǐfàn lo!',
      en: 'Heave-ho! Work hard today, and by autumn I’ll have sweet fragrant rice!',
      singlish: 'Wah, sun so hot today lah! Never mind, work hard now then autumn got nice rice to eat!',
    },
    harePeek: {
      speaker: 'narrator',
      zh: '突然，右边的草丛“沙沙沙”地动了起来——咦？是谁藏在里面呀？',
      py: 'Tūrán, yòubiān de cǎocóng "shāshāshā" de dòng le qǐlái — yí? Shì shéi cáng zài lǐmiàn ya?',
      en: 'Suddenly, the grass on the right rustled—who could be hiding over there?',
      singlish: 'Suddenly, the grass on the right rustle rustle—eh? Who hiding inside sia?',
    },
    hareDash: {
      speaker: 'rabbit',
      bubbleType: 'speech',
      bubbleZh: '救命呀！大老鹰追我——呀！！',
      zh: '救命呀！后面有大老鹰追我！快跑快跑——哎哟喂！！',
      py: 'Jiùmìng ya! Hòumiàn yǒu dà lǎoyīng zhuī wǒ! Kuài pǎo kuài pǎo — āiyōu wèi!!',
      en: 'Help! A big eagle is chasing me! Run faster, faster—WHOA!!',
      singlish: 'Help lah! Big eagle chasing behind me! Run faster—ALAMAK!!',
    },
    bonkNarr: {
      speaker: 'narrator',
      zh: '咚的一声！慌张的小兔子一头撞在大树桩上，晕乎乎地倒在了草地上！',
      py: 'Dōng de yī shēng! Xiǎo tùzi yī tóu zhuàng zài dà shùzhuāng shàng, yūnhūhū de dǎo zài cǎodì shàng!',
      en: 'BONK! The panicked hare crashed straight into the tree stump and tumbled dizzily onto the grass!',
      singlish: 'BONK! The panicked hare whack straight into the tree stump and fainted on the grass!',
    },
    farmerLaugh: {
      speaker: 'farmer',
      bubbleType: 'speech',
      bubbleZh: '哇哈哈！白捡一只大兔子！',
      zh: '哇哈哈！！天上掉兔子啦！以后不用辛苦种地，天天坐这儿等兔子就好啦！',
      py: 'Wāhāhā!! Tiānshàng diào tùzi la! Yǐhòu bùyòng xīnkǔ zhòngdì, tiāntiān zuò zhèr děng tùzi jiù hǎo la!',
      en: 'Wahaha!! A free rabbit fell right into my lap! Why work hard when I can just sit and wait for more?',
      singlish: 'Aiya, wahaha!! Free rabbit dinner! Just lepak by the stump and wait for more rabbits lah!',
    },
    waitPrompt: {
      speaker: 'narrator',
      zh: '农夫丢下锄头，天天守在树桩旁。天上的太阳，一天天升起又落下……',
      py: 'Nóngfū diūxià chútou, tiāntiān shǒu zài shùzhuāng páng. Tàiyáng yī tiāntiān shēngqǐ yòu luòxià...',
      en: 'He dropped his hoe and waited by the stump as the sun began to drift across the sky...',
      singlish: 'He throw away his hoe and sit by the stump every day. Up in the sky, time starts to pass...',
    },
    farmerRegret: {
      speaker: 'farmer',
      bubbleType: 'thought',
      bubbleZh: '哎呀……一只兔子也没来！',
      zh: '哎呀……一只兔子也没来，田里全长满野草了！早知道就好好种地了……',
      py: 'Āiyā... yī zhī tùzi yě méi lái, tiánlǐ quán zhǎngmǎn yěcǎo le!',
      en: 'Oh no... not a single rabbit came, and wild weeds took over my whole field!',
      singlish: 'Alamak... zero rabbits came, and my whole field full of weeds already! Should’ve worked hard lah...',
    },
  },

  silver: {
    intro: {
      speaker: 'narrator',
      zh: '从前，有个叫张三的人存了三百两银子，可他整天害怕小偷来偷。',
      py: 'Cóngqián, yǒu gè jiào Zhāng Sān de rén cún le sānbǎi liǎng yínzi, tā zhěngtiān hàipà xiǎotōu.',
      en: 'Once upon a time, Zhang San saved 300 taels of silver—and worried all day about thieves.',
      singlish: 'Last time got one guy called Zhang San who saved 300 taels of silver, super kiasu scared thieves steal.',
    },
    zhangWorried: {
      speaker: 'zhangsan',
      bubbleType: 'thought',
      bubbleZh: '三百两银子，快放进土坑里！',
      zh: '哎呀，三百两白花花的银子放哪儿才安全呀？快放进后院的土坑里！',
      py: 'Āiyā, sānbǎi liǎng yínzi fàng nǎr cái ānquán ya? Kuài fàngjìn hòuyuàn de tǔkēng lǐ!',
      en: 'Oh dear, where can I hide 300 taels of silver? Let’s drop them right into this backyard hole!',
      singlish: 'Aiyo, where to hide 300 taels of silver ah? Quick, drop them into this backyard hole!',
    },
    fillHoleNarr: {
      speaker: 'narrator',
      zh: '亮晶晶的银子放进坑里啦！快用泥土把它埋起来吧！',
      py: 'Liàngjīngjīng de yínzi fàngjìn kēng lǐ la! Kuài yòng nítǔ bǎ tā mái qǐlái ba!',
      en: 'The gleaming silver ingots are in the hole! Now bury them under the earth!',
      singlish: 'The shiny silver ingots are inside the hole already! Now cover them with sand lah!',
    },
    signNarr: {
      speaker: 'narrator',
      zh: '张三埋好银子，得意地插上木牌，上面写着：“此地无银三百两！”',
      py: 'Zhāng Sān máihǎo yínzi, déyì de chāshàng mùpái: "Cǐ dì wú yín sānbǎi liǎng!"',
      en: 'Zhang San covered the silver and hammered in a bold sign: "NO 300 taels of silver here!"',
      singlish: 'Zhang San buried the silver and hammered a giant sign: "NO 300 taels of silver here!"',
    },
    wangPeek: {
      speaker: 'narrator',
      zh: '半夜，月亮升起来了。墙头那边，好像有一双眼睛在偷偷看呢……',
      py: 'Bànyè, yuèliang shēng qǐlái le. Qiángtóu nàbiān, yǒu yī shuāng yǎnjing zài tōutōu kàn ne...',
      en: 'At midnight, the moon rose high. Over by the courtyard wall, someone was peeking...',
      singlish: 'Midnight already, moon came up. Over at the wall there, somebody kaypoh peeking over sia...',
    },
    wangSteal: {
      speaker: 'wanger',
      bubbleType: 'thought',
      bubbleZh: '嘿嘿！底下肯定有银子！',
      zh: '嘿嘿嘿！张三真笨，写着没有银子，那底下肯定有！我拿走，再写块牌子说不是我偷的！',
      py: 'Hēihēihēi! Zhāng Sān zhēn bèn, dǐxià kěndìng yǒu! Wǒ názǒu, zài xiě kuài páizi shuō bùshì wǒ tōu de!',
      en: 'Hehehe! Only a fool writes "no silver here"—I’ll take it and leave a sign saying I didn’t steal it!',
      singlish: 'Hehehe! Zhang San so blur, write no silver means confirm got silver! I take and leave my own sign!',
    },
    morningNarr: {
      speaker: 'narrator',
      zh: '第二天早上，张三跑出来一看——土坑空了，旁边多了一块牌子：“隔壁王二不曾偷！”',
      py: 'Dì-èr tiān zǎoshang, Zhāng Sān yī kàn — pángbiān duō le yī kuài páizi: "Gébì Wáng Èr bùcéng tōu!"',
      en: 'The next morning, Zhang San saw the empty hole and a new sign: "Neighbor Wang Er did NOT steal it!"',
      singlish: 'Next morning Zhang San came out—hole empty, and new sign says "Neighbor Wang Er did NOT steal it!"',
    },
    zhangShocked: {
      speaker: 'zhangsan',
      bubbleType: 'speech',
      bubbleZh: '啊？！王二你把名字都写上啦！',
      zh: '啊？！我的银子呢？！王二你也太傻了吧，连自己的名字都写在牌子上啦！',
      py: 'Ā?! Wǒ de yínzi ne?! Wáng Èr nǐ lián zìjǐ de míngzi dōu xiě zài páizi shàng la!',
      en: 'WHAT?! My silver is gone! Wang Er, you literally signed your own name on the sign!!',
      singlish: 'Aiya!! My silver is gone! Wang Er, you literally wrote your own name on the sign leh!!',
    },
  },

  snake: {
    intro: {
      speaker: 'narrator',
      zh: '从前，几个朋友分到一壶好喝的美酒，决定比赛画蛇——谁最先画完，酒就归谁！',
      py: 'Cóngqián, jǐ gè péngyou yǒu yī hú měijiǔ, juédìng bǐsài huà shé — shéi zuìxiān huàwán, jiǔ jiù guī shéi!',
      en: 'Long ago, friends had one jug of sweet wine: "Whoever draws a snake in the sand first wins it!"',
      singlish: 'Long ago, friends got one jug of nice wine: "Whoever draw a snake in the sand fastest wins it!"',
    },
    artistPaint: {
      speaker: 'artist',
      bubbleType: 'speech',
      bubbleZh: '刷刷刷！我第一个画完啦！',
      zh: '哈哈哈！看我画得多快，刷刷几笔，我第一个画完啦！',
      py: 'Hāhāhā! Kàn wǒ huà de duō kuài, shuāshuā jǐ bǐ, wǒ dì-yī gè huàwán la!',
      en: 'Hahaha! Look how fast I am—swish, swish, I finished my snake first!',
      singlish: 'Hahaha! See how fast I draw—swish swish, I finish first already lah!',
    },
    bragNarr: {
      speaker: 'narrator',
      zh: '他看见同伴还没画完，心里得意极了，拿着树枝又想炫耀一番……',
      py: 'Tā kànjiàn tóngbàn hái méi huàwán, xīnlǐ déyì jíle, yòu xiǎng xuànyào yīfān...',
      en: 'Seeing his friend still drawing, he got cocky and wanted to show off even more...',
      singlish: 'He saw his friend still drawing, so he became super haolian and wanted to show off more...',
    },
    artistLegs: {
      speaker: 'artist',
      bubbleType: 'speech',
      bubbleZh: '嘿嘿，我再给蛇画四只脚！',
      zh: '嘿嘿！时间还多着呢，我再给我的蛇加上四只帅气的脚！',
      py: 'Hēihēi! Shíjiān hái duō zhe ne, wǒ zài gěi shé jiāshàng sì zhī shuàiqì de jiǎo!',
      en: 'Heh! I have plenty of time—let me add four super fancy legs to my snake!',
      singlish: 'Heh! Still got so much time—let me draw four super stylo legs on my snake!',
    },
    rivalNarr: {
      speaker: 'narrator',
      zh: '就在这时，右边的同伴画完了最后一点，笑着站了起来！',
      py: 'Jiù zài zhèshí, yòubiān de tóngbàn huàwán le, xiàozhe zhàn le qǐlái!',
      en: 'Right at that moment, his friend finished his snake and stood up with a smile!',
      singlish: 'Just then, his friend on the right finished his snake and stood up grinning!',
    },
    rivalWin: {
      speaker: 'rival',
      bubbleType: 'speech',
      bubbleZh: '蛇本来就没脚！酒归我啦！',
      zh: '哈哈，我画完啦！蛇本来就没有脚，你画的不是蛇，这壶美酒归我咯！',
      py: 'Hāhā, wǒ huàwán la! Shé běnlái jiù méiyǒu jiǎo, zhè hú měijiǔ guī wǒ lo!',
      en: 'Haha, I’m done! Snakes don’t have legs—yours isn’t a snake, so the wine jug is MINE!',
      singlish: 'Haha, I finish already! Where got snake with legs one? Yours not a snake, the wine is MINE lah!',
    },
  },
};

// DOM References
const mapView = document.getElementById('mapView');
const gameView = document.getElementById('gameView');
const mapNodes = document.getElementById('mapNodes');
const mapProgressText = document.getElementById('mapProgressText');
const unlockAllBtn = document.getElementById('unlockAllBtn');
const headerSub = document.getElementById('headerSub');
const goMapBrand = document.getElementById('goMapBrand');
const mapBtn = document.getElementById('mapBtn');
const langToggle = document.getElementById('langToggle');
const flavourToggle = document.getElementById('flavourToggle');
const restartBtn = document.getElementById('restartBtn');

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const storyBeads = document.getElementById('storyBeads');
const slipChars = document.getElementById('slipChars');
const slipSeal = document.getElementById('slipSeal');
const startVeil = document.getElementById('startVeil');
const startTitleCn = document.getElementById('startTitleCn');
const startTitleEn = document.getElementById('startTitleEn');
const beginStoryBtn = document.getElementById('beginStoryBtn');
const preloadWrap = document.getElementById('preloadWrap');
const preloadBar = document.getElementById('preloadBar');
const moralOverlay = document.getElementById('moralOverlay');
const moralIdiom = document.getElementById('moralIdiom');
const moralPy = document.getElementById('moralPy');
const moralSeal = document.getElementById('moralSeal');
const moralEnText = document.getElementById('moralEnText');
const moralZhText = document.getElementById('moralZhText');
const moralZhPyText = document.getElementById('moralZhPyText');
const playAgainBtn = document.getElementById('playAgainBtn');
const nextLevelBtn = document.getElementById('nextLevelBtn');
const capZh = document.getElementById('capZh');
const capPy = document.getElementById('capPy');
const capEn = document.getElementById('capEn');
const replayLineBtn = document.getElementById('replayLineBtn');

// Math Utilities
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
// APP & PROGRESS STATE
// ============================================================================
function loadCompleted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}
function saveCompleted() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedLevels]));
  } catch {}
}

let completedLevels = loadCompleted();
let allUnlockedPreview = false;
let currentView = 'map'; // 'map' | 'game'
let activeLevelId = 'rabbit';
let speakLang = 'zh'; // 'zh' | 'en'
let useSinglish = true;

// Smooth 60fps Virtual Camera (NO fixed frame!)
const cam = { x: 0, y: 0, zoom: 1, tx: 0, ty: 0, tzoom: 1 };
function setCam(x, y, zoom) {
  cam.tx = x;
  cam.ty = y;
  cam.tzoom = zoom;
}

// Game Loop State
let gameStarted = false;
let phase = 'idle';
let phaseTime = 0;
let worldTime = 0;
let lastTs = performance.now();
let speakingRole = null;
let activeBubble = null; // { role, type: 'speech'|'thought', text }
let lastLineObj = null;
let activeTarget = null; // World-space { id, x, y, r }
let st = {}; // Per-story animation state

// ============================================================================
// JOURNEY MAP RENDERER (Candy-Crush Chinese Mountain Path!)
// ============================================================================
function isLevelUnlocked(lvl) {
  if (!lvl.playable) return false;
  if (allUnlockedPreview || lvl.num === 1) return true;
  const prev = LEVELS.find((l) => l.num === lvl.num - 1);
  return prev ? completedLevels.has(prev.id) : false;
}

function renderMap() {
  currentView = 'map';
  stopAllVoice();
  mapView.classList.remove('hidden');
  gameView.classList.add('hidden');
  mapBtn.classList.add('hidden');
  restartBtn.classList.add('hidden');
  headerSub.textContent = 'Folklore Journey Map · 成语闯关';

  const doneCount = LEVELS.filter((l) => l.playable && completedLevels.has(l.id)).length;
  mapProgressText.textContent = `Seals Collected · 已集印章: ${doneCount} / 3`;

  mapNodes.innerHTML = LEVELS.map((lvl) => {
    const done = completedLevels.has(lvl.id);
    const unlocked = isLevelUnlocked(lvl);
    const cls = done ? 'completed' : unlocked ? 'unlocked' : 'locked';
    return `
      <button class="level-node ${cls}" style="left:${lvl.pos.x}%; top:${lvl.pos.y}%;"
              data-level="${lvl.id}" ${unlocked ? '' : 'disabled'}>
        <div class="node-medallion">
          <span class="node-num">${done ? '✓' : lvl.num}</span>
          <span>${unlocked ? lvl.seal : '🔒'}</span>
        </div>
        <div class="node-tag">
          <span class="node-cn">${lvl.idiom}</span>
          <span class="node-en">${lvl.playable ? lvl.en : 'Coming Soon'}</span>
        </div>
      </button>
    `;
  }).join('');

  mapNodes.querySelectorAll('[data-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playPluck(4);
      openLevel(btn.dataset.level);
    });
  });
}

let preloadPromise = null;

function buildPreloadList(levelId) {
  const sc = SCRIPTS[levelId];
  const lvl = LEVELS.find((l) => l.id === levelId);
  const items = Object.values(sc).map((line) => ({
    role: line.speaker,
    text: speakLang === 'zh' ? line.zh : getEnText(line),
  }));
  items.push({
    role: 'narrator',
    text: speakLang === 'zh' ? `${lvl.idiom}告诉我们：${lvl.moralZh}` : (useSinglish ? lvl.moralSinglish : lvl.moralEn),
  });
  return items;
}

function startPreloadForLevel(levelId) {
  const items = buildPreloadList(levelId);
  beginStoryBtn.disabled = true;
  beginStoryBtn.style.opacity = '0.7';
  preloadWrap.style.opacity = '1';
  preloadBar.style.width = '5%';
  preloadPromise = preloadStoryAudio(items, (done, total) => {
    const pct = Math.round((done / Math.max(1, total)) * 100);
    preloadBar.style.width = `${pct}%`;
    if (done >= total) {
      beginStoryBtn.disabled = false;
      beginStoryBtn.style.opacity = '1';
      setTimeout(() => { preloadWrap.style.opacity = '0'; }, 350);
    }
  });
}

function openLevel(levelId) {
  const lvl = LEVELS.find((l) => l.id === levelId);
  if (!lvl || !lvl.playable) return;

  currentView = 'game';
  activeLevelId = levelId;
  mapView.classList.add('hidden');
  gameView.classList.remove('hidden');
  mapBtn.classList.remove('hidden');
  restartBtn.classList.remove('hidden');
  headerSub.textContent = `Level ${lvl.num} · ${lvl.idiom}`;

  slipChars.textContent = lvl.idiom;
  slipSeal.textContent = lvl.seal;
  startTitleCn.textContent = lvl.idiom;
  startTitleEn.textContent = `Level ${lvl.num} · ${lvl.en}`;
  moralIdiom.textContent = lvl.idiom;
  moralPy.textContent = lvl.pinyin;
  moralSeal.textContent = lvl.seal;
  moralZhText.textContent = lvl.moralZh;
  moralZhPyText.textContent = lvl.moralZhPy;
  moralEnText.textContent = useSinglish ? lvl.moralSinglish : lvl.moralEn;

  const nextLvl = LEVELS.find((l) => l.num === lvl.num + 1 && l.playable);
  if (nextLvl) {
    nextLevelBtn.classList.remove('hidden');
    nextLevelBtn.textContent = `Next: ${nextLvl.idiom} →`;
    nextLevelBtn.onclick = () => openLevel(nextLvl.id);
  } else {
    nextLevelBtn.classList.remove('hidden');
    nextLevelBtn.textContent = '🗺️ Back to Journey Map';
    nextLevelBtn.onclick = () => renderMap();
  }

  gameStarted = false;
  startVeil.classList.remove('hidden');
  moralOverlay.classList.remove('show');
  initStoryState(levelId);
  showCaption(SCRIPTS[levelId].intro);
  startPreloadForLevel(levelId);
}

// ============================================================================
// CAPTION + SPEECH/THOUGHT BUBBLE + CLEAN GEMINI 3.8 TTS
// ============================================================================
function getEnText(lineObj) {
  return useSinglish && lineObj.singlish ? lineObj.singlish : lineObj.en;
}

function showCaption(lineObj) {
  lastLineObj = lineObj;
  capZh.textContent = lineObj.zh;
  capPy.textContent = lineObj.py || '';
  capEn.textContent = getEnText(lineObj);
}

function playLine(lineObj, onDone) {
  showCaption(lineObj);
  if (lineObj.bubbleZh) {
    activeBubble = {
      role: lineObj.speaker,
      type: lineObj.bubbleType || 'speech',
      text: lineObj.bubbleZh,
    };
  } else {
    activeBubble = null;
  }

  const text = speakLang === 'zh' ? lineObj.zh : getEnText(lineObj);
  const lang = speakLang === 'zh' ? 'zh-CN' : 'en-US';
  speakingRole = lineObj.speaker;

  speakWithGemini({
    text,
    role: lineObj.speaker,
    lang,
    onEnd: () => {
      speakingRole = null;
      if (onDone) onDone();
    },
  });
}

function updateBeads(stepIdx, total = 5) {
  storyBeads.innerHTML = Array.from({ length: total })
    .map((_, i) => `<span class="bead ${i < stepIdx ? 'done' : i === stepIdx ? 'current' : ''}"></span>`)
    .join('');
}

// ============================================================================
// UPGRADED SOFT-CURVED EXPRESSIVE FOLKLORE CHARACTER RENDERER
// (Combines v1's charming rounded details + rich natural expressions + REAL laughing!)
// ============================================================================
function drawCharacter({
  x,
  y,
  scale = 1,
  facing = 1,
  robe = '#3f6277',
  trim = '#dcb876',
  hat = 'bamboo', // bamboo | topknot | scarf
  expression = 'happy', // happy | laughing | amazed | shocked | nervous | sneaky | smug | sleepy | sad
  talking = false,
  torsoTilt = 0,
  armAngle = -0.25,
  sitting = 0,
  walkCycle = 0,
  prop = null, // 'hoe' | 'jug' | 'bag' | 'brush'
  t = 0,
  nightAmt = 0,
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);

  const laughBounce = expression === 'laughing' ? Math.abs(Math.sin(t * 14)) * -5 : 0;
  const breath = Math.sin(t * 2.5) * 1.8;
  ctx.translate(0, laughBounce + breath);

  // Soft ground shadow
  ctx.fillStyle = 'rgba(24, 18, 12, 0.2)';
  ctx.beginPath();
  ctx.ellipse(0, 12 - laughBounce, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Soft rounded traditional shoes/feet peeking below robe
  ctx.fillStyle = '#2b241e';
  if (sitting < 0.5) {
    ctx.beginPath();
    ctx.ellipse(-10 + walkCycle * 6, 8, 9, 5, 0, 0, Math.PI * 2);
    ctx.ellipse(10 - walkCycle * 6, 8, 9, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft curved Hanfu robe (inspired by user's favorite v1 character details, non-rigid!)
  ctx.save();
  ctx.translate(0, sitting > 0.5 ? -8 : -12);
  ctx.rotate(torsoTilt + (talking ? Math.sin(t * 7) * 0.03 : 0));

  // Main softly tapered curved robe
  ctx.fillStyle = lerpColor(robe, '#1c2b38', nightAmt * 0.65);
  ctx.strokeStyle = '#221a14';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-22, -62);
  ctx.quadraticCurveTo(0, -68, 22, -62);
  ctx.quadraticCurveTo(32, -28, 30, 14);
  ctx.quadraticCurveTo(0, 18, -30, 14);
  ctx.quadraticCurveTo(-32, -28, -22, -62);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Crossover lapel
  ctx.fillStyle = lerpColor(trim, '#6b583a', nightAmt * 0.65);
  ctx.beginPath();
  ctx.moveTo(-10, -64);
  ctx.lineTo(12, -28);
  ctx.lineTo(2, -28);
  ctx.lineTo(-18, -62);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Thick tucked sash belt (just like v1!)
  ctx.beginPath();
  ctx.roundRect(-29, -30, 58, 10, 4);
  ctx.fill();
  ctx.stroke();

  // Back curved sleeve
  ctx.fillStyle = lerpColor(robe, '#1a2733', nightAmt * 0.65);
  ctx.beginPath();
  ctx.moveTo(-22, -56);
  ctx.quadraticCurveTo(-42, -38, -32, -20);
  ctx.lineTo(-22, -26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Articulated Front Flowing Sleeve + Hand
  ctx.save();
  ctx.translate(18, -54);
  ctx.rotate(armAngle + (talking ? Math.sin(t * 10) * 0.14 : 0));
  ctx.fillStyle = lerpColor(robe, '#1f303e', nightAmt * 0.65);
  ctx.beginPath();
  ctx.moveTo(-6, -8);
  ctx.quadraticCurveTo(18, -12, 32, -2);
  ctx.quadraticCurveTo(30, 18, 8, 16);
  ctx.quadraticCurveTo(-4, 12, -6, -8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Hand
  ctx.fillStyle = lerpColor('#f8dec2', '#8c7966', nightAmt * 0.55);
  ctx.beginPath();
  ctx.arc(34, 4, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Held Props
  if (prop === 'hoe') {
    ctx.strokeStyle = '#6b4528';
    ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(34, -30); ctx.lineTo(34, 72); ctx.stroke();
    ctx.fillStyle = '#475056';
    ctx.beginPath(); ctx.roundRect(28, 66, 26, 10, 2); ctx.fill(); ctx.stroke();
  } else if (prop === 'jug') {
    ctx.fillStyle = '#4e7c6a';
    ctx.beginPath(); ctx.ellipse(44, -6, 14, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c23a2a';
    ctx.fillRect(40, -26, 8, 7);
  } else if (prop === 'bag') {
    ctx.fillStyle = '#cfa758';
    ctx.beginPath(); ctx.arc(44, 10, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.restore();

  // EXPRESSIVE HEAD (Positioned cleanly so hat NEVER covers brows!)
  ctx.save();
  ctx.translate(0, -86);
  ctx.rotate(expression === 'laughing' ? -0.1 + Math.sin(t * 14) * 0.08 : talking ? Math.sin(t * 8) * 0.05 : 0);

  // Face
  ctx.fillStyle = lerpColor('#fae1c6', '#948270', nightAmt * 0.52);
  ctx.strokeStyle = '#221a14';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm rosy cheeks
  ctx.fillStyle = expression === 'laughing' ? 'rgba(226, 106, 88, 0.45)' : 'rgba(222, 118, 98, 0.32)';
  ctx.beginPath();
  ctx.ellipse(-11, 5, 4.8, 3.2, 0, 0, Math.PI * 2);
  ctx.ellipse(11, 5, 4.8, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();

  const blink = (t % 3.4) > 3.26;
  ctx.strokeStyle = '#221a14';
  ctx.fillStyle = '#221a14';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';

  // EYES & BROWS
  if (expression === 'laughing') {
    // Joyful squinting ^ ^ laughing eyes!
    ctx.beginPath();
    ctx.moveTo(-11, -1); ctx.quadraticCurveTo(-7, -8, -3, -1);
    ctx.moveTo(3, -1); ctx.quadraticCurveTo(7, -8, 11, -1);
    ctx.stroke();
    // Raised happy brows
    ctx.beginPath();
    ctx.moveTo(-12, -10); ctx.quadraticCurveTo(-7, -14, -2, -10);
    ctx.moveTo(2, -10); ctx.quadraticCurveTo(7, -14, 12, -10);
    ctx.stroke();
  } else if (expression === 'sleepy' || blink) {
    ctx.beginPath();
    ctx.moveTo(-11, -2); ctx.quadraticCurveTo(-7, 2, -3, -2);
    ctx.moveTo(3, -2); ctx.quadraticCurveTo(7, 2, 11, -2);
    ctx.stroke();
  } else if (expression === 'sneaky') {
    ctx.beginPath();
    ctx.moveTo(-11, -1); ctx.quadraticCurveTo(-7, -5, -3, -1);
    ctx.moveTo(3, -1); ctx.quadraticCurveTo(7, -5, 11, -1);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-12, -10); ctx.lineTo(-2, -6);
    ctx.moveTo(12, -10); ctx.lineTo(2, -6);
    ctx.stroke();
  } else {
    const eyeShift = expression === 'nervous' ? Math.sin(t * 6) * 2.2 : 0;
    const r = expression === 'shocked' || expression === 'amazed' ? 3.5 : 2.8;
    ctx.beginPath();
    ctx.arc(-7 + eyeShift, -2, r, 0, Math.PI * 2);
    ctx.arc(7 + eyeShift, -2, r, 0, Math.PI * 2);
    ctx.fill();
    // Expressive Brows
    ctx.beginPath();
    if (expression === 'sad' || expression === 'nervous') {
      ctx.moveTo(-12, -7); ctx.lineTo(-3, -11);
      ctx.moveTo(3, -11); ctx.lineTo(12, -7);
    } else if (expression === 'amazed' || expression === 'shocked') {
      ctx.moveTo(-12, -10); ctx.quadraticCurveTo(-7, -15, -2, -10);
      ctx.moveTo(2, -10); ctx.quadraticCurveTo(7, -15, 12, -10);
    } else if (expression === 'smug') {
      ctx.moveTo(-12, -9); ctx.quadraticCurveTo(-7, -12, -2, -9);
      ctx.moveTo(2, -11); ctx.quadraticCurveTo(7, -15, 12, -9);
    } else {
      ctx.moveTo(-11, -9); ctx.quadraticCurveTo(-7, -12, -3, -9);
      ctx.moveTo(3, -9); ctx.quadraticCurveTo(7, -12, 11, -9);
    }
    ctx.stroke();
  }

  // MOUTH (Wide laughing D-mouth, shocked O-mouth, live talking lip-sync!)
  if (expression === 'laughing') {
    const h = talking ? 8 + Math.abs(Math.sin(t * 16)) * 3.5 : 8.5;
    ctx.fillStyle = '#992d22';
    ctx.beginPath();
    ctx.moveTo(-9, 5);
    ctx.lineTo(9, 5);
    ctx.quadraticCurveTo(0, 5 + h * 1.9, -9, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (expression === 'shocked') {
    ctx.fillStyle = '#8a261c';
    ctx.beginPath();
    ctx.ellipse(0, 9, 5.5, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (talking) {
    const openH = 2.8 + Math.abs(Math.sin(t * 17)) * 5.2;
    ctx.fillStyle = '#8a261c';
    ctx.beginPath();
    ctx.ellipse(0, 9, 5.5, openH, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (expression === 'sad' || expression === 'nervous') {
    ctx.beginPath();
    ctx.moveTo(-6, 12); ctx.quadraticCurveTo(0, 6, 6, 12);
    ctx.stroke();
  } else if (expression === 'smug' || expression === 'sneaky' || expression === 'amazed') {
    ctx.beginPath();
    ctx.moveTo(-6, 7); ctx.quadraticCurveTo(1, 14, 8, 6);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-5, 8); ctx.quadraticCurveTo(0, 12, 5, 8);
    ctx.stroke();
  }

  // Sweat drop for nervous / shocked
  if (expression === 'nervous' || expression === 'shocked') {
    const dy = -12 + ((t * 26) % 12);
    ctx.fillStyle = '#89c4e8';
    ctx.beginPath();
    ctx.moveTo(18, dy - 6);
    ctx.quadraticCurveTo(22, dy + 2, 18, dy + 5);
    ctx.quadraticCurveTo(14, dy + 2, 18, dy - 6);
    ctx.fill();
  }

  // Floating "哈" laugh sparkles when laughing!
  if (expression === 'laughing') {
    ctx.save();
    ctx.scale(facing, 1); // keep text un-flipped
    ctx.fillStyle = '#c23a2a';
    ctx.font = '700 18px "Ma Shan Zheng", serif';
    ctx.fillText('哈', 26, -18 - Math.abs(Math.sin(t * 8)) * 8);
    ctx.fillText('哈', -38, -24 - Math.abs(Math.cos(t * 8)) * 8);
    ctx.restore();
  }

  // Headwear positioned ABOVE the eyebrows (fixes the hat-covering-eyes issue!)
  if (hat === 'bamboo') {
    ctx.save();
    ctx.translate(0, -18);
    ctx.rotate(expression === 'laughing' ? -0.14 : expression === 'sleepy' ? 0.12 : Math.sin(t * 1.8) * 0.025);
    ctx.fillStyle = lerpColor('#dfc07a', '#635538', nightAmt * 0.65);
    ctx.strokeStyle = '#47321a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-48, 4);
    ctx.quadraticCurveTo(0, -28, 48, 4);
    ctx.quadraticCurveTo(0, 13, -48, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (hat === 'topknot') {
    ctx.fillStyle = '#241e1a';
    ctx.beginPath();
    ctx.arc(0, -10, 21, Math.PI * 1.06, Math.PI * 1.94);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -28, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = trim;
    ctx.fillRect(-8, -25, 16, 4);
  } else if (hat === 'scarf') {
    ctx.fillStyle = '#2a231e';
    ctx.beginPath();
    ctx.arc(0, -10, 21.5, Math.PI * 1.04, Math.PI * 1.96);
    ctx.fill();
    ctx.fillStyle = '#c23a2a';
    ctx.fillRect(-20, -18, 40, 6);
  }

  ctx.restore(); // head
  ctx.restore(); // torso
  ctx.restore(); // character
}

/** In-Scene BIG Kid-Friendly Simple Chinese Speech or Thought Bubble! */
function drawBubble(x, y, text, type) {
  ctx.save();
  ctx.font = '700 25px "Noto Serif SC", serif';
  const tw = ctx.measureText(text).width;
  const bw = Math.max(190, tw + 44);
  const bh = 58;
  const bx = clamp(x, bw / 2 + 72, 1280 - bw / 2 - 28);
  const by = Math.max(58, y);

  ctx.fillStyle = 'rgba(252, 247, 234, 0.97)';
  ctx.strokeStyle = '#5c3c22';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 22);
  ctx.fill();
  ctx.stroke();

  if (type === 'thought') {
    ctx.beginPath(); ctx.arc(bx, by + bh / 2 + 10, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(bx - 5, by + bh / 2 + 23, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(bx - 10, by + bh / 2);
    ctx.lineTo(bx, by + bh / 2 + 16);
    ctx.lineTo(bx + 10, by + bh / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = '#1e150e';
  ctx.textAlign = 'center';
  ctx.fillText(text, bx, by + 9);
  ctx.restore();
}

/** Pure Visual Golden Ripple Cue (ZERO text instructions!) */
function drawVisualGlowCue(x, y, r, t) {
  ctx.save();
  for (let i = 0; i < 2; i++) {
    const p = (t * 0.95 + i * 0.5) % 1;
    ctx.strokeStyle = `rgba(255, 224, 120, ${(1 - p) * 0.9})`;
    ctx.lineWidth = 3.5 * (1 - p) + 1;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.5 + p * r * 0.9, 0, Math.PI * 2);
    ctx.stroke();
  }
  const g = ctx.createRadialGradient(x, y, r * 0.12, x, y, r * 0.95);
  g.addColorStop(0, 'rgba(255, 232, 145, 0.3)');
  g.addColorStop(1, 'rgba(255, 232, 145, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.95, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ============================================================================
// STORY STATE MACHINES FOR ALL 3 LEVELS
// ============================================================================
function initStoryState(levelId) {
  stopAllVoice();
  speakingRole = null;
  activeBubble = null;
  activeTarget = null;
  phase = 'idle';
  phaseTime = 0;
  cam.x = 0; cam.y = 0; cam.zoom = 1;
  setCam(0, 0, 1);

  if (levelId === 'rabbit') {
    st = {
      farmerX: 410, farmerY: 575, sitting: 0, hoeDropped: false, hoeDropT: 0,
      hareVisible: false, hareX: 1120, hareY: 580, hareHit: false, bonkFlash: 0,
      nightAmt: 0, sunOrbitP: 0, weedGrowth: 0,
    };
  } else if (levelId === 'silver') {
    st = {
      zhangX: 400, silverDropP: 0, sandFillP: 0, sign1: false, sign2: false,
      nightAmt: 0, wangVisible: false, wangX: 930, wangY: 425, wangHasBag: false,
    };
  } else if (levelId === 'snake') {
    st = {
      drawP: 0, legCount: 0, rivalHasJug: false, jugSlideP: 0,
    };
  }
  updateBeads(0, 5);
}

function finishCurrentLevel() {
  const lvl = LEVELS.find((l) => l.id === activeLevelId);
  completedLevels.add(activeLevelId);
  saveCompleted();
  phase = 'moral';
  activeTarget = null;
  activeBubble = null;
  setCam(0, 0, 1);
  updateBeads(5, 5);
  playStampFanfare();
  triggerHaptic([35, 25, 80]);
  moralOverlay.classList.add('show');
  playLine({
    speaker: 'narrator',
    zh: `${lvl.idiom}告诉我们：${lvl.moralZh}`,
    py: lvl.moralZhPy,
    en: lvl.moralEn,
    singlish: lvl.moralSinglish,
  });
}

function advancePhase(next) {
  phase = next;
  phaseTime = 0;
  activeTarget = null;
  const sc = SCRIPTS[activeLevelId];

  // --- LEVEL 1: 守株待兔 ---
  if (activeLevelId === 'rabbit') {
    if (next === 'r_intro') {
      updateBeads(0);
      setCam(-40, 0, 1.04);
      playPluck(2, 0.7);
      playLine(sc.intro, () => phase === 'r_intro' && advancePhase('r_wait_farmer1'));
    } else if (next === 'r_wait_farmer1') {
      updateBeads(1);
      setCam(-120, 45, 1.22); // Smooth push-in on Farmer!
      playPluck(4, 0.4);
    } else if (next === 'r_farmer_work') {
      playLine(sc.farmerWork, () => phase === 'r_farmer_work' && advancePhase('r_hare_peek'));
    } else if (next === 'r_hare_peek') {
      st.hareVisible = true;
      updateBeads(2);
      setCam(310, 55, 1.38); // Smooth pan & zoom RIGHT into rustling grass!
      playPluck(5, 0.4);
      playLine(sc.harePeek, () => phase === 'r_hare_peek' && advancePhase('r_wait_hare'));
    } else if (next === 'r_wait_hare') {
      setCam(330, 62, 1.44);
    } else if (next === 'r_hare_dash') {
      playLine(sc.hareDash);
    } else if (next === 'r_bonk') {
      playBonk();
      triggerHaptic([55, 30, 75]);
      st.bonkFlash = 1;
      setCam(75, 58, 1.36); // Zoom into BONK!
      playLine(sc.bonkNarr, () => phase === 'r_bonk' && advancePhase('r_wait_farmer2'));
    } else if (next === 'r_wait_farmer2') {
      updateBeads(3);
      setCam(-70, 50, 1.24);
    } else if (next === 'r_farmer_laugh') {
      st.hoeDropped = true;
      setCam(-40, 45, 1.26);
      playLine(sc.farmerLaugh, () => phase === 'r_farmer_laugh' && advancePhase('r_wait_sun_intro'));
    } else if (next === 'r_wait_sun_intro') {
      updateBeads(4);
      setCam(0, -10, 1.0); // Pull back wide so sun & valley are glorious!
      playLine(sc.waitPrompt, () => phase === 'r_wait_sun_intro' && advancePhase('r_wait_sun'));
    } else if (next === 'r_timelapse') {
      setCam(0, -15, 1.0);
      playPluck(1, 0.9);
    } else if (next === 'r_wait_farmer3') {
      setCam(-20, 45, 1.22);
      playPluck(0, 0.6);
    } else if (next === 'r_regret') {
      playLine(sc.farmerRegret, () => phase === 'r_regret' && finishCurrentLevel());
    }
    return;
  }

  // --- LEVEL 2: 此地无银三百两 (Gleaming Silver -> Drop in Hole -> Zoom & Fill Sand -> Sign -> Wang Er!) ---
  if (activeLevelId === 'silver') {
    if (next === 's_intro') {
      updateBeads(0);
      setCam(-40, 20, 1.08);
      playClink();
      playLine(sc.intro, () => phase === 's_intro' && advancePhase('s_wait_silver'));
    } else if (next === 's_wait_silver') {
      updateBeads(1);
      setCam(-95, 58, 1.34); // Tight zoom onto Zhang San & gleaming silver ingots!
    } else if (next === 's_drop_silver') {
      playClink();
      setCam(-10, 82, 1.48); // Dramatic close-up zoom right onto the silver dropping into the hole!
      playLine(sc.zhangWorried, () => phase === 's_drop_silver' && advancePhase('s_fill_intro'));
    } else if (next === 's_fill_intro') {
      setCam(10, 95, 1.56); // Zoom straight into the gleaming silver inside the dark dirt hole!
      playLine(sc.fillHoleNarr, () => phase === 's_fill_intro' && advancePhase('s_wait_hole'));
    } else if (next === 's_fill_hole') {
      playBonk();
      triggerHaptic([35, 25, 65]);
      setCam(0, 62, 1.32);
    } else if (next === 's_sign1') {
      st.sign1 = true;
      playBonk();
      triggerHaptic([45, 30, 70]);
      updateBeads(2);
      setCam(-10, 45, 1.22);
      playLine(sc.signNarr, () => phase === 's_sign1' && advancePhase('s_wang_peek'));
    } else if (next === 's_wang_peek') {
      st.wangVisible = true;
      setCam(230, 15, 1.35);
      playPluck(4, 0.5);
      playLine(sc.wangPeek, () => phase === 's_wang_peek' && advancePhase('s_wait_wang'));
    } else if (next === 's_wang_steal') {
      st.wangHasBag = true;
      updateBeads(3);
      setCam(90, 45, 1.24);
      playLine(sc.wangSteal, () => phase === 's_wang_steal' && advancePhase('s_morning'));
    } else if (next === 's_morning') {
      st.sign2 = true;
      st.wangVisible = false;
      updateBeads(4);
      setCam(-20, 35, 1.14);
      playPluck(5, 0.5);
      playLine(sc.morningNarr, () => phase === 's_morning' && advancePhase('s_wait_zhang2'));
    } else if (next === 's_zhang_shock') {
      setCam(-100, 48, 1.3);
      playLine(sc.zhangShocked, () => phase === 's_zhang_shock' && finishCurrentLevel());
    }
    return;
  }

  // --- LEVEL 3: 画蛇添足 ---
  if (activeLevelId === 'snake') {
    if (next === 'n_intro') {
      updateBeads(0);
      setCam(0, 0, 1.02);
      playClink();
      playLine(sc.intro, () => phase === 'n_intro' && advancePhase('n_wait_artist1'));
    } else if (next === 'n_wait_artist1') {
      updateBeads(1);
      setCam(-140, 40, 1.22);
    } else if (next === 'n_artist_paint') {
      setCam(0, 50, 1.18);
      playLine(sc.artistPaint, () => phase === 'n_artist_paint' && advancePhase('n_brag_intro'));
    } else if (next === 'n_brag_intro') {
      updateBeads(2);
      setCam(-135, 42, 1.26);
      playLine(sc.bragNarr, () => phase === 'n_brag_intro' && advancePhase('n_wait_artist2'));
    } else if (next === 'n_artist_legs') {
      setCam(0, 52, 1.22);
      playLine(sc.artistLegs, () => phase === 'n_artist_legs' && advancePhase('n_rival_intro'));
    } else if (next === 'n_rival_intro') {
      updateBeads(3);
      setCam(180, 40, 1.28); // Pan & zoom RIGHT onto clever Rival!
      playPluck(5, 0.5);
      playLine(sc.rivalNarr, () => phase === 'n_rival_intro' && advancePhase('n_wait_rival'));
    } else if (next === 'n_rival_win') {
      st.rivalHasJug = true;
      updateBeads(4);
      setCam(70, 35, 1.14);
      playClink();
      playLine(sc.rivalWin, () => phase === 'n_rival_win' && finishCurrentLevel());
    }
  }
}

// ============================================================================
// SCENE RENDERERS (All 3 Stories in Cohesive 青绿山水 Folklore Aesthetic!)
// ============================================================================
function drawQingLvBackdrop(W, H, t, nightAmt, weedAmt = 0) {
  const skyG = ctx.createLinearGradient(0, 0, 0, H * 0.62);
  skyG.addColorStop(0, lerpColor('#d8be8e', '#1b293b', nightAmt));
  skyG.addColorStop(0.62, lerpColor('#ead6ae', '#2e445c', nightAmt));
  skyG.addColorStop(1, lerpColor('#f3e7ca', '#4c6072', nightAmt));
  ctx.fillStyle = skyG;
  ctx.fillRect(-350, -200, W + 700, H + 400);

  if (nightAmt > 0.25) {
    for (let i = 0; i < 30; i++) {
      const sx = hash(i * 3) * W;
      const sy = hash(i * 7 + 1) * H * 0.4;
      const tw = 0.4 + 0.6 * Math.sin(t * 4 + i * 2);
      ctx.fillStyle = `rgba(255, 246, 214, ${(nightAmt - 0.25) * 1.1 * tw})`;
      ctx.beginPath(); ctx.arc(sx, sy, 1.4, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Stylized clouds
  const cloud = (cx, cy, s) => {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    ctx.fillStyle = nightAmt > 0.5 ? 'rgba(215,224,232,0.35)' : 'rgba(250,245,232,0.88)';
    ctx.strokeStyle = 'rgba(92,78,60,0.45)'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-72, 10); ctx.quadraticCurveTo(-55, -14, -28, -8);
    ctx.quadraticCurveTo(-8, -22, 16, -8); ctx.quadraticCurveTo(44, -14, 72, 6);
    ctx.quadraticCurveTo(20, 14, -72, 10); ctx.closePath();
    ctx.fill(); ctx.stroke(); ctx.restore();
  };
  cloud(270 + Math.sin(t * 0.22) * 35, 118, 0.95);
  cloud(960 + Math.cos(t * 0.18) * 40, 145, 0.78);

  // Blue-Green Mineral Peaks
  const peak = (pts, topC, botC) => {
    const g = ctx.createLinearGradient(0, 185, 0, 455);
    g.addColorStop(0, lerpColor(topC, '#182b40', nightAmt * 0.78));
    g.addColorStop(0.5, lerpColor('#2d8a88', '#1e444c', nightAmt * 0.78));
    g.addColorStop(1, lerpColor(botC, '#2d4d48', nightAmt * 0.78));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(30, 42, 38, 0.72)'; ctx.lineWidth = 2; ctx.stroke();
  };
  peak([[-200, 455], [140, 255], [320, 345], [520, 240], [665, 190], [820, 330], [1030, 235], [1480, 455]], '#1f6196', '#7eb88c');
  peak([[-200, 460], [230, 330], [420, 420], [890, 345], [1160, 315], [1480, 460]], '#236f8c', '#69a67f');

  const mistG = ctx.createLinearGradient(0, 405, 0, 468);
  mistG.addColorStop(0, 'rgba(246, 238, 216, 0)');
  mistG.addColorStop(0.5, 'rgba(246, 238, 216, 0.7)');
  mistG.addColorStop(1, 'rgba(246, 238, 216, 0)');
  ctx.fillStyle = mistG; ctx.fillRect(-350, 405, W + 700, 65);

  const fg = ctx.createLinearGradient(0, 440, 0, H + 120);
  fg.addColorStop(0, lerpColor('#98c4a0', '#2b4642', nightAmt * 0.75));
  fg.addColorStop(0.35, lerpColor(weedAmt > 0.4 ? '#c5b17a' : '#b7c78a', '#354534', nightAmt * 0.75));
  fg.addColorStop(1, lerpColor(weedAmt > 0.4 ? '#9e854f' : '#8ea35f', '#242e22', nightAmt * 0.78));
  ctx.fillStyle = fg; ctx.fillRect(-350, 442, W + 700, H + 200);
}

function renderRabbitLevel(W, H, t, dt) {
  if (st.hoeDropped) st.hoeDropT = Math.min(1, st.hoeDropT + dt * 1.8);
  if (st.bonkFlash > 0) st.bonkFlash = Math.max(0, st.bonkFlash - dt * 0.7);

  if (phase === 'r_hare_dash') {
    const rp = easeInOut(seg(phaseTime, 0.15, 2.7));
    st.hareX = lerp(1120, 725, rp);
    st.hareY = 580 - Math.abs(Math.sin(t * 14)) * 42;
    setCam(lerp(280, 65, rp), 56, 1.36); // Dynamic tracking pan with sprinting Hare!
    if (phaseTime >= 2.75) {
      st.hareHit = true; st.hareX = 758; st.hareY = 586;
      advancePhase('r_bonk');
    }
  } else if (phase === 'r_farmer_laugh') {
    const wp = easeInOut(seg(phaseTime, 1.6, 3.8));
    st.farmerX = lerp(410, 588, wp);
    st.sitting = easeInOut(seg(phaseTime, 3.8, 4.7));
    st.farmerY = lerp(575, 592, st.sitting);
    if (phaseTime > 3.2) st.hareVisible = false;
  } else if (phase === 'r_timelapse') {
    st.sunOrbitP = clamp(phaseTime / 5.4, 0, 1);
    const cyc = (st.sunOrbitP * 2) % 1;
    st.nightAmt = Math.pow(Math.max(0, Math.sin(cyc * Math.PI * 2 - Math.PI * 0.5)), 1.4) * 0.85;
    st.weedGrowth = easeOut(st.sunOrbitP);
    if (st.sunOrbitP >= 1) { st.nightAmt = 0.08; advancePhase('r_wait_farmer3'); }
  }

  drawQingLvBackdrop(W, H, t, st.nightAmt, st.weedGrowth);

  // Sun
  let sunX = 735, sunY = 198;
  if (phase === 'r_timelapse') {
    const ang = st.sunOrbitP * Math.PI * 4;
    sunX = 640 + Math.cos(ang - Math.PI * 0.55) * 370;
    sunY = 315 - Math.sin(ang - Math.PI * 0.1) * 180;
  }
  if (st.nightAmt < 0.72) {
    ctx.save(); ctx.globalAlpha = clamp(1 - st.nightAmt * 1.25, 0, 1);
    ctx.fillStyle = '#dc4c24'; ctx.beginPath(); ctx.arc(sunX, sunY, 38, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,245,222,0.85)'; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.restore();
  }
  if (st.nightAmt > 0.15) {
    ctx.save(); ctx.globalAlpha = st.nightAmt;
    ctx.fillStyle = '#fff8dc'; ctx.beginPath(); ctx.arc(380, 175, 28, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#24364a'; ctx.beginPath(); ctx.arc(390, 170, 24, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Swaying rice stalks
  for (let i = 0; i < 38; i++) {
    const rx = 20 + i * 34;
    if (rx > 540 && rx < 780) continue;
    const wave = Math.sin(t * 2.8 - rx * 0.012) * 10;
    ctx.strokeStyle = lerpColor('#c99a3a', '#4a4326', st.nightAmt * 0.72);
    ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.moveTo(rx, 560); ctx.quadraticCurveTo(rx + wave * 0.5, 535, rx + wave, 518); ctx.stroke();
  }

  // Gnarled Tree Stump
  const sx = 685 + (st.bonkFlash > 0.5 ? Math.sin(t * 70) * 7 * st.bonkFlash : 0), sy = 570;
  ctx.fillStyle = lerpColor('#6f5034', '#261e18', st.nightAmt * 0.75);
  ctx.strokeStyle = '#1f1812'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(sx - 50, sy + 28); ctx.quadraticCurveTo(sx - 32, sy, sx - 30, sy - 46);
  ctx.lineTo(sx + 32, sy - 42); ctx.quadraticCurveTo(sx + 34, sy, sx + 54, sy + 28);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = lerpColor('#d8ba89', '#5a4e3c', st.nightAmt * 0.75);
  ctx.beginPath(); ctx.ellipse(sx + 1, sy - 44, 31, 9, 0.05, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Dropped Hoe
  if (st.hoeDropped) {
    ctx.save();
    ctx.translate(lerp(450, 428, st.hoeDropT), lerp(535, 608, st.hoeDropT));
    ctx.rotate(lerp(0.2, 1.48, st.hoeDropT));
    ctx.strokeStyle = '#5c3c22'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(0, -64); ctx.lineTo(0, 40); ctx.stroke();
    ctx.fillStyle = '#3b4246'; ctx.fillRect(-14, -70, 22, 9);
    ctx.restore();
  }

  // Expressive Farmer (with REAL LAUGHING face on r_farmer_laugh!)
  const fTarget = phase === 'r_wait_farmer1' || phase === 'r_wait_farmer2' || phase === 'r_wait_farmer3';
  let fExpr = 'happy', fTilt = 0, fArm = -0.35, fWalk = 0;
  if (phase === 'r_farmer_work') { const sw = Math.sin(t * 4.6); fTilt = 0.16 + sw * 0.12; fArm = -0.7 + sw * 0.75; }
  else if (phase === 'r_bonk' || phase === 'r_wait_farmer2') { fExpr = 'amazed'; fArm = -1.2; }
  else if (phase === 'r_farmer_laugh') { fExpr = 'laughing'; fArm = -1.35; if (phaseTime > 1.6 && phaseTime < 3.8) fWalk = Math.sin(t * 9); }
  else if (phase === 'r_wait_sun_intro' || phase === 'r_wait_sun' || phase === 'r_timelapse') { fExpr = 'sleepy'; fTilt = -0.14; fArm = -0.6; }
  else if (phase === 'r_wait_farmer3' || phase === 'r_regret') { fExpr = 'sad'; }

  if (fTarget) {
    activeTarget = { id: 'farmer', x: st.farmerX, y: st.farmerY - 75, r: 90 };
    drawVisualGlowCue(st.farmerX, st.farmerY - 72, 88, t);
  }

  drawCharacter({
    x: st.farmerX,
    y: st.farmerY + (fTarget ? Math.abs(Math.sin(t * 4.2)) * -8 : 0),
    scale: 1.15,
    robe: '#4b6c55',
    trim: '#dcb876',
    hat: 'bamboo',
    expression: fExpr,
    talking: speakingRole === 'farmer',
    torsoTilt: fTilt,
    armAngle: fArm,
    sitting: st.sitting,
    walkCycle: fWalk,
    prop: st.hoeDropped ? null : 'hoe',
    t,
    nightAmt: st.nightAmt,
  });

  if (activeBubble && activeBubble.role === 'farmer') {
    drawBubble(st.farmerX + 20, st.farmerY - 195, activeBubble.text, activeBubble.type);
  }

  // Wild Hare
  if (st.hareVisible) {
    const hTarget = phase === 'r_wait_hare';
    const hb = hTarget ? Math.abs(Math.sin(t * 5)) * -10 : 0;
    if (hTarget) {
      activeTarget = { id: 'hare', x: st.hareX, y: st.hareY - 12, r: 78 };
      drawVisualGlowCue(st.hareX, st.hareY - 10, 72, t);
    }
    ctx.save(); ctx.translate(st.hareX, st.hareY + hb);
    if (st.hareHit) ctx.rotate(0.22);
    ctx.fillStyle = '#f6efe2'; ctx.strokeStyle = '#221a14'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, 0, 28, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-10, -24, 16, 5, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-25, -8, 14, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (st.hareHit) {
      ctx.strokeStyle = '#c23a2a';
      ctx.beginPath(); ctx.moveTo(-31, -12); ctx.lineTo(-25, -6); ctx.moveTo(-25, -12); ctx.lineTo(-31, -6); ctx.stroke();
    } else {
      ctx.fillStyle = '#1f1914'; ctx.beginPath(); ctx.arc(-29, -10, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    if (activeBubble && activeBubble.role === 'rabbit') {
      drawBubble(st.hareX - 20, st.hareY - 82, activeBubble.text, activeBubble.type);
    }
  }

  if (phase === 'r_wait_sun') {
    activeTarget = { id: 'sun', x: sunX, y: sunY, r: 75 };
    drawVisualGlowCue(sunX, sunY, 76, t);
  }

  // Growing weeds
  if (st.weedGrowth > 0.02) {
    for (let i = 0; i < 32; i++) {
      const wx = 35 + i * 40;
      if (wx > 530 && wx < 740) continue;
      const h = (55 + hash(i) * 75) * st.weedGrowth;
      const sw = Math.sin(t * 2 + i) * 11;
      ctx.strokeStyle = lerpColor('#5d6e3e', '#242e1e', st.nightAmt * 0.72);
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(wx, 645); ctx.quadraticCurveTo(wx + sw * 0.5, 645 - h * 0.55, wx + sw, 645 - h); ctx.stroke();
    }
  }

  if (st.bonkFlash > 0.05) {
    ctx.save(); ctx.translate(712, 530); ctx.globalAlpha = st.bonkFlash;
    ctx.font = '400 58px "Ma Shan Zheng", serif'; ctx.fillStyle = '#c23a2a'; ctx.textAlign = 'center';
    ctx.fillText('咚!', 0, -(1 - st.bonkFlash) * 30);
    ctx.restore();
  }
}

function drawSyceeIngot(x, y, s = 1, sparkle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const g = ctx.createLinearGradient(-18, -12, 18, 12);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.5, '#dbe3eb');
  g.addColorStop(1, '#8d9ba8');
  ctx.fillStyle = g;
  ctx.strokeStyle = '#3b4856';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, -3, 14, 8, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-20, -4);
  ctx.quadraticCurveTo(-14, 12, 0, 12);
  ctx.quadraticCurveTo(14, 12, 20, -4);
  ctx.quadraticCurveTo(8, 3, 0, 3);
  ctx.quadraticCurveTo(-8, 3, -20, -4);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  if (sparkle > 0.3) {
    ctx.fillStyle = '#fff9d6';
    ctx.beginPath();
    ctx.arc(-8, -10, 3.5 * sparkle, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function renderSilverLevel(W, H, t, dt) {
  const targetNight = phase === 's_wang_peek' || phase === 's_wait_wang' || phase === 's_wang_steal' ? 0.88 : 0.12;
  st.nightAmt = lerp(st.nightAmt, targetNight, dt * 2.5);

  if (phase === 's_drop_silver') {
    st.silverDropP = Math.min(1, st.silverDropP + dt * 0.7);
  } else if (phase === 's_fill_hole') {
    st.sandFillP = Math.min(1, st.sandFillP + dt * 0.85);
    if (st.sandFillP >= 1) advancePhase('s_sign1');
  } else if (phase === 's_wang_steal') {
    const p = easeInOut(seg(phaseTime, 0, 2.2));
    st.wangX = lerp(930, 765, p);
    st.wangY = lerp(425, 575, p);
  }

  drawQingLvBackdrop(W, H, t, st.nightAmt, 0);

  // Full Moon
  ctx.save(); ctx.globalAlpha = clamp(st.nightAmt * 1.15, 0.2, 1);
  ctx.fillStyle = '#fff8dc'; ctx.beginPath(); ctx.arc(920, 145, 42, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Courtyard House (Left) & Wall (Right)
  ctx.fillStyle = lerpColor('#ead7b8', '#464e56', st.nightAmt * 0.8);
  ctx.fillRect(-40, 285, 290, 265);
  ctx.fillStyle = '#2f353d';
  ctx.beginPath(); ctx.moveTo(-60, 290); ctx.quadraticCurveTo(130, 240, 305, 275); ctx.lineTo(265, 302); ctx.lineTo(-60, 302); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.translate(278, 295); ctx.rotate(Math.sin(t * 2) * 0.08);
  ctx.fillStyle = '#c93828'; ctx.strokeStyle = '#221810'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, 26, 16, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();

  ctx.fillStyle = lerpColor('#d8c6a6', '#3a4652', st.nightAmt * 0.82);
  ctx.fillRect(775, 395, 550, 155);
  ctx.fillStyle = '#2d343c'; ctx.fillRect(765, 382, 570, 16);

  // Courtyard earth ground
  ctx.fillStyle = lerpColor('#c7ab7c', '#26333a', st.nightAmt * 0.82);
  ctx.fillRect(-350, 535, W + 700, 260);

  // Open Dark Dirt Hole at (635, 598)
  const holeX = 635, holeY = 598;
  const isBuried = st.sandFillP >= 0.95 && phase !== 's_morning' && phase !== 's_wait_zhang2' && phase !== 's_zhang_shock';
  if (!isBuried) {
    ctx.fillStyle = '#3c2918';
    ctx.strokeStyle = '#24170c';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(holeX, holeY, 68, 22, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }

  // Gleaming Silver Sycee Ingots (元宝) — visibly moving from beside Zhang San INTO the dark hole!
  const showIngots = !st.sign1 && !st.wangHasBag;
  if (showIngots) {
    const dp = easeInOut(st.silverDropP);
    const ix = lerp(505, holeX, dp);
    const iy = lerp(572, holeY - 2, dp) - Math.sin(dp * Math.PI) * 55;
    const sparkle = 0.5 + 0.5 * Math.sin(t * 6);

    if (phase === 's_wait_silver') {
      activeTarget = { id: 'silver', x: ix, y: iy, r: 72 };
      drawVisualGlowCue(ix, iy, 74, t);
    }

    // Wooden tray when on ground before dropping
    if (dp < 0.25) {
      ctx.fillStyle = '#7c512d'; ctx.strokeStyle = '#221810'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(ix - 42, iy + 8, 84, 12, 4); ctx.fill(); ctx.stroke();
    }

    ctx.save();
    ctx.globalAlpha = clamp(1 - st.sandFillP * 1.25, 0, 1);
    drawSyceeIngot(ix - 20, iy, 1.0, sparkle);
    drawSyceeIngot(ix + 20, iy, 1.0, 1 - sparkle);
    drawSyceeIngot(ix, iy - 14, 1.08, sparkle);
    ctx.restore();
  }

  // Animated Sand / Dirt Filling the Hole when Child Clicks the Hole!
  if (phase === 's_wait_hole') {
    activeTarget = { id: 'hole', x: holeX, y: holeY, r: 78 };
    drawVisualGlowCue(holeX, holeY, 82, t);
  }
  if (st.sandFillP > 0.02 && phase !== 's_morning' && phase !== 's_wait_zhang2' && phase !== 's_zhang_shock') {
    const p = easeOut(st.sandFillP);
    ctx.fillStyle = lerpColor('#9b7748', '#2f3d42', st.nightAmt * 0.8);
    ctx.strokeStyle = '#2b1d12';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(holeX - 70, holeY + 8);
    ctx.quadraticCurveTo(holeX, holeY + 8 - 44 * p, holeX + 70, holeY + 8);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Falling sand grains during shoveling!
    if (phase === 's_fill_hole') {
      ctx.fillStyle = '#d4b47c';
      for (let g = 0; g < 10; g++) {
        const gx = holeX - 30 + hash(g) * 60;
        const gy = holeY - 60 + ((t * 140 + g * 18) % 65);
        ctx.beginPath(); ctx.arc(gx, gy, 3.2, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // Wooden Signs
  const drawWoodSign = (sx, sy, txt, tilt) => {
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(tilt);
    ctx.fillStyle = '#6c4424'; ctx.fillRect(-5, -26, 10, 42);
    ctx.fillStyle = '#f0dbb2'; ctx.strokeStyle = '#4a2e16'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(-24, -150, 48, 128, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#221810'; ctx.font = '700 15px "Noto Serif SC", serif'; ctx.textAlign = 'center';
    txt.split('').forEach((c, i) => ctx.fillText(c, 0, -130 + i * 16.5));
    ctx.restore();
  };
  if (st.sign1) drawWoodSign(595, 575, '此地无银三百两', -0.05);
  if (st.sign2) drawWoodSign(705, 578, '隔壁王二不曾偷', 0.07);

  // Zhang San
  const zTarget = phase === 's_wait_zhang2';
  const zExpr = phase === 's_sign1' ? 'smug' : phase === 's_wait_zhang2' || phase === 's_zhang_shock' ? 'shocked' : 'nervous';
  if (zTarget) {
    activeTarget = { id: 'zhangsan', x: st.zhangX, y: 500, r: 90 };
    drawVisualGlowCue(st.zhangX, 500, 88, t);
  }
  if (phase !== 's_wang_peek' && phase !== 's_wait_wang' && phase !== 's_wang_steal') {
    drawCharacter({
      x: st.zhangX,
      y: 575 + (zTarget ? Math.abs(Math.sin(t * 4.2)) * -8 : 0),
      scale: 1.15,
      robe: '#3d5d75',
      trim: '#d8b473',
      hat: 'topknot',
      expression: zExpr,
      talking: speakingRole === 'zhangsan',
      armAngle: zExpr === 'shocked' ? -1.35 : -0.35,
      t,
      nightAmt: st.nightAmt * 0.45,
    });
    if (activeBubble && activeBubble.role === 'zhangsan') {
      drawBubble(st.zhangX + 20, 368, activeBubble.text, activeBubble.type);
    }
  }

  // Wang Er
  if (st.wangVisible) {
    const wTarget = phase === 's_wait_wang';
    if (wTarget) {
      activeTarget = { id: 'wanger', x: st.wangX, y: st.wangY - 70, r: 85 };
      drawVisualGlowCue(st.wangX, st.wangY - 70, 82, t);
    }
    drawCharacter({
      x: st.wangX,
      y: st.wangY + (wTarget ? Math.abs(Math.sin(t * 4.5)) * -8 : 0),
      scale: phase === 's_wang_steal' ? 1.14 : 0.96,
      facing: -1,
      robe: '#664155',
      trim: '#d8b473',
      hat: 'scarf',
      expression: phase === 's_wang_steal' ? 'laughing' : 'sneaky',
      talking: speakingRole === 'wanger',
      prop: st.wangHasBag ? 'bag' : null,
      t,
      nightAmt: st.nightAmt * 0.35,
    });
    if (activeBubble && activeBubble.role === 'wanger') {
      drawBubble(st.wangX - 30, st.wangY - 195, activeBubble.text, activeBubble.type);
    }
  }
}

function renderSnakeLevel(W, H, t, dt) {
  if (phase === 'n_artist_paint') st.drawP = Math.min(1, st.drawP + dt * 0.38);
  if (phase === 'n_artist_legs') st.legCount = Math.min(4, Math.floor(phaseTime * 1.1) + 1);
  if (st.rivalHasJug) st.jugSlideP = Math.min(1, st.jugSlideP + dt * 1.5);

  drawQingLvBackdrop(W, H, t, 0, 0);

  // Sand courtyard arena
  ctx.fillStyle = '#e8d4ae';
  ctx.beginPath(); ctx.ellipse(W / 2, 545, 320, 92, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ad8d5c'; ctx.lineWidth = 2.5; ctx.setLineDash([8, 6]); ctx.stroke(); ctx.setLineDash([]);

  // Celadon Wine Jug (slides to Rival in final beat!)
  if (!st.rivalHasJug) {
    ctx.save(); ctx.translate(W / 2, 415);
    ctx.fillStyle = '#4e7c6a'; ctx.strokeStyle = '#1f1812'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(0, 0, 24, 28, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillRect(-9, -38, 18, 16);
    ctx.fillStyle = '#c23a2a'; ctx.fillRect(-6, -46, 12, 9);
    ctx.fillStyle = '#f6ebd4'; ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#221810'; ctx.font = '700 15px "Ma Shan Zheng", serif'; ctx.textAlign = 'center'; ctx.fillText('酒', 0, 5);
    ctx.restore();
  }

  // Ink Snake painted smoothly in sand
  if (st.drawP > 0.01) {
    const steps = 44;
    const maxI = Math.floor(st.drawP * steps);
    ctx.save(); ctx.strokeStyle = '#1f1914'; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= maxI; i++) {
      const u = i / steps;
      const sx = lerp(W / 2 - 190, W / 2 + 185, u);
      const sy = 548 + Math.sin(u * Math.PI * 3) * 32;
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    if (st.drawP > 0.92) {
      ctx.fillStyle = '#1f1914'; ctx.beginPath(); ctx.ellipse(W / 2 + 194, 548, 14, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#c23a2a'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(W / 2 + 208, 548); ctx.lineTo(W / 2 + 225, 548); ctx.stroke();
    }
    ctx.restore();
  }

  // 4 Cinnabar Legs
  if (st.legCount > 0) {
    const pos = [[W / 2 - 110, 560, -1], [W / 2 - 30, 535, 1], [W / 2 + 45, 562, -1], [W / 2 + 120, 538, 1]];
    ctx.strokeStyle = '#c23a2a'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
    for (let i = 0; i < st.legCount; i++) {
      const [lx, ly, d] = pos[i];
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + d * 10, ly + 26); ctx.lineTo(lx + d * 20, ly + 30); ctx.stroke();
    }
  }

  // Artist (Left)
  const aTarget = phase === 'n_wait_artist1' || phase === 'n_wait_artist2';
  const aExpr = phase === 'n_rival_win' ? 'shocked' : phase === 'n_artist_paint' || phase === 'n_artist_legs' ? 'laughing' : 'smug';
  if (aTarget) {
    activeTarget = { id: 'artist', x: 280, y: 500, r: 90 };
    drawVisualGlowCue(280, 500, 88, t);
  }
  drawCharacter({
    x: 280,
    y: 575 + (aTarget ? Math.abs(Math.sin(t * 4.2)) * -8 : 0),
    scale: 1.15,
    robe: '#3d6b59',
    trim: '#e0bc72',
    hat: 'topknot',
    expression: aExpr,
    talking: speakingRole === 'artist',
    armAngle: aExpr === 'shocked' ? -1.4 : -0.45,
    t,
  });
  if (activeBubble && activeBubble.role === 'artist') {
    drawBubble(300, 380, activeBubble.text, activeBubble.type);
  }

  // Clever Rival (Right)
  const rTarget = phase === 'n_wait_rival';
  const rExpr = phase === 'n_rival_win' ? 'laughing' : phase === 'n_rival_intro' || rTarget ? 'smug' : 'happy';
  if (rTarget) {
    activeTarget = { id: 'rival', x: 990, y: 500, r: 90 };
    drawVisualGlowCue(990, 500, 88, t);
  }
  drawCharacter({
    x: 990,
    y: 575 + (rTarget ? Math.abs(Math.sin(t * 4.2)) * -8 : 0),
    scale: 1.15,
    facing: -1,
    robe: '#7a4b3a',
    trim: '#d9c293',
    hat: 'topknot',
    expression: rExpr,
    talking: speakingRole === 'rival',
    prop: st.rivalHasJug ? 'jug' : null,
    armAngle: st.rivalHasJug ? -0.9 : -0.35,
    t,
  });
  if (activeBubble && activeBubble.role === 'rival') {
    drawBubble(960, 380, activeBubble.text, activeBubble.type);
  }
}

// ============================================================================
// MAIN 60FPS LOOP + INVERSE-CAMERA CLICK HANDLER
// ============================================================================
function tick(now) {
  const dt = Math.min(0.05, (now - lastTs) / 1000);
  lastTs = now;
  worldTime += dt;

  if (currentView === 'game') {
    if (gameStarted) phaseTime += dt;

    // Smooth 60fps camera interpolation
    const camEase = 1 - Math.exp(-dt * 3.2);
    cam.x = lerp(cam.x, cam.tx, camEase);
    cam.y = lerp(cam.y, cam.ty, camEase);
    cam.zoom = lerp(cam.zoom, cam.tzoom, camEase);

    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-W / 2 - cam.x, -H / 2 - cam.y);

    if (activeLevelId === 'rabbit') renderRabbitLevel(W, H, worldTime, dt);
    else if (activeLevelId === 'silver') renderSilverLevel(W, H, worldTime, dt);
    else if (activeLevelId === 'snake') renderSnakeLevel(W, H, worldTime, dt);

    ctx.restore();
  }

  requestAnimationFrame(tick);
}

// Accurate click hit-testing through the live zoomed/panned camera!
canvas.addEventListener('click', (e) => {
  if (!gameStarted || !activeTarget) return;
  const rect = canvas.getBoundingClientRect();
  const sx = ((e.clientX - rect.left) / rect.width) * canvas.width;
  const sy = ((e.clientY - rect.top) / rect.height) * canvas.height;

  // Convert screen coord -> world coord
  const wx = (sx - canvas.width / 2) / cam.zoom + canvas.width / 2 + cam.x;
  const wy = (sy - canvas.height / 2) / cam.zoom + canvas.height / 2 + cam.y;

  if (Math.hypot(wx - activeTarget.x, wy - activeTarget.y) <= activeTarget.r + 45) {
    triggerHaptic(22);
    if (phase === 'r_wait_farmer1') advancePhase('r_farmer_work');
    else if (phase === 'r_wait_hare') advancePhase('r_hare_dash');
    else if (phase === 'r_wait_farmer2') advancePhase('r_farmer_laugh');
    else if (phase === 'r_wait_sun') advancePhase('r_timelapse');
    else if (phase === 'r_wait_farmer3') advancePhase('r_regret');
    else if (phase === 's_wait_silver') advancePhase('s_drop_silver');
    else if (phase === 's_wait_hole') advancePhase('s_fill_hole');
    else if (phase === 's_wait_wang') advancePhase('s_wang_steal');
    else if (phase === 's_wait_zhang2') advancePhase('s_zhang_shock');
    else if (phase === 'n_wait_artist1') advancePhase('n_artist_paint');
    else if (phase === 'n_wait_artist2') advancePhase('n_artist_legs');
    else if (phase === 'n_wait_rival') advancePhase('n_rival_win');
  }
});

// UI Wiring
goMapBrand.addEventListener('click', () => { window.location.href = '/world3d.html'; });
mapBtn.addEventListener('click', () => { window.location.href = '/world3d.html'; });
unlockAllBtn.addEventListener('click', () => {
  allUnlockedPreview = true;
  playPluck(5);
  renderMap();
});

beginStoryBtn.addEventListener('click', async () => {
  triggerHaptic(20);
  if (preloadPromise) await preloadPromise;
  gameStarted = true;
  startVeil.classList.add('hidden');
  if (activeLevelId === 'rabbit') advancePhase('r_intro');
  else if (activeLevelId === 'silver') advancePhase('s_intro');
  else if (activeLevelId === 'snake') advancePhase('n_intro');
});
startVeil.addEventListener('click', (e) => {
  if (e.target === startVeil) beginStoryBtn.click();
});

const replayCurrent = () => {
  moralOverlay.classList.remove('show');
  initStoryState(activeLevelId);
  gameStarted = true;
  startVeil.classList.add('hidden');
  if (activeLevelId === 'rabbit') advancePhase('r_intro');
  else if (activeLevelId === 'silver') advancePhase('s_intro');
  else if (activeLevelId === 'snake') advancePhase('n_intro');
};
playAgainBtn.addEventListener('click', replayCurrent);
restartBtn.addEventListener('click', replayCurrent);

replayLineBtn.addEventListener('click', () => {
  if (lastLineObj) playLine(lastLineObj);
});

langToggle.addEventListener('click', () => {
  speakLang = speakLang === 'zh' ? 'en' : 'zh';
  langToggle.textContent = speakLang === 'zh' ? '🗣️ 中文' : '🗣️ English';
  if (currentView === 'game') startPreloadForLevel(activeLevelId);
});

flavourToggle.addEventListener('click', () => {
  useSinglish = !useSinglish;
  flavourToggle.textContent = useSinglish ? '🇸🇬 Singlish: On' : '🇬🇧 Standard EN';
  if (lastLineObj) showCaption(lastLineObj);
});

// Boot straight into the requested story hash (e.g. /play.html#rabbit) — no old 2D map!
const hashLevel = (window.location.hash || '').replace('#', '');
if (hashLevel && LEVELS.some((l) => l.id === hashLevel && l.playable)) {
  openLevel(hashLevel);
} else {
  openLevel('rabbit');
}
requestAnimationFrame(tick);
