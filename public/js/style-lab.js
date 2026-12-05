// Ink Fables · V2 Interactive Folklore Animation Lab (60fps)
// 3 Upgraded Folklore Styles + Expressive Faces + Click-to-Hear Inner OS & Dialogue + Gemini 3.8 Flash TTS

import {
  playPluck,
  playBonk,
  playClink,
  playStampFanfare,
  speakWithGemini,
  stopAllVoice,
  getStoredGeminiKey,
  setStoredGeminiKey,
} from './audio.js';

const DURATION = 32.0;

const STORIES = {
  qinglv: {
    idiom: '守株待兔',
    pinyin: 'shǒu zhū dài tù',
    seal: '兔',
    darkCaption: false,
    moralEn: "Don't sit around waiting for luck — hard work is what brings real results!",
    moralZh: '不要总想着靠运气，只有自己努力，才能有好收获！',
    moralZhPy: 'Bù yào zǒng xiǎngzhe kào yùnqì, zhǐyǒu zìjǐ nǔlì, cáinéng yǒu hǎo shōuhuò!',
    beats: [
      {
        t: 0.0,
        label: '1 · Farm',
        en: 'Once upon a time, a farmer worked hard in his rice field every day.',
        zh: '从前，有一个农夫，每天都在田里辛苦种地。',
        py: 'Cóngqián, yǒu yī gè nóngfū, měitiān dōu zài tiánlǐ xīnkǔ zhòngdì.',
      },
      {
        t: 6.4,
        label: '2 · Hare',
        en: 'One day, a wild little rabbit ran super fast across the golden grass!',
        zh: '有一天，一只小野兔在草地上跑得飞快！',
        py: 'Yǒu yī tiān, yī zhī xiǎo yětù zài cǎodì shàng pǎo de fēikuài!',
      },
      {
        t: 12.8,
        label: '3 · Bonk!',
        en: 'BONK! The rabbit bumped straight into a tree stump! The farmer got a free dinner.',
        zh: '咚！小兔子一头撞在了大树桩上！农夫高兴极了。',
        py: 'Dōng! Xiǎo tùzi yī tóu zhuàng zài le dà shùzhuāng shàng! Nóngfū gāoxìng jíle.',
      },
      {
        t: 19.2,
        label: '4 · Wait',
        en: 'He stopped farming and sat by the stump every day—only tall weeds grew!',
        zh: '他不再种地，天天坐在树桩旁等兔子，结果田里长满了野草！',
        py: 'Tā bù zài zhòngdì, tiāntiān zuò zài shùzhuāng páng děng tùzi, jiéguǒ tiánlǐ zhǎngmǎn le yěcǎo!',
      },
      {
        t: 25.8,
        label: '5 · Moral',
        isMoral: true,
        en: "Don't sit around waiting for luck — hard work is what brings real results!",
        zh: '不要总想着靠运气，只有自己努力，才能有好收获！',
        py: 'Bù yào zǒng xiǎngzhe kào yùnqì, zhǐyǒu zìjǐ nǔlì, cáinéng yǒu hǎo shōuhuò!',
      },
    ],
    cast: [
      {
        id: 'farmer',
        name: '农夫 · Farmer',
        role: 'farmer',
        kind: '💭 Inner OS · 内心独白',
        linesByBeat: [
          {
            zh: '哎呀，太阳真大呀！不过认真种地，秋天就能吃上香喷喷的大米饭！',
            py: 'Āiyā, tàiyáng zhēn dà ya! Bùguò rènzhēn zhòngdì, qiūtiān jiù néng chīshàng dàmǐfàn!',
            en: 'Phew, the sun is warm! Still, if I work hard now, I’ll have sweet rice by autumn!',
          },
          {
            zh: '咦？草丛里怎么沙沙响？好像有一只大兔子朝这边跑过来啦！',
            py: 'Yí? Cǎocóng lǐ zěnme shāshā xiǎng? Hǎoxiàng yǒu yī zhī dà tùzi pǎo guòlái la!',
            en: 'Huh? What’s rustling in the grass? A big wild rabbit is sprinting right this way!',
          },
          {
            zh: '哇哈哈！！天上掉兔子啦！不用种地就有兔肉吃，我运气也太好了吧！',
            py: 'Wāhāhā!! Tiānshàng diào tùzi la! Bùyòng zhòngdì jiù yǒu tùròu chī, wǒ yùnqì tài hǎo le!',
            en: 'Wahaha!! A free rabbit fell right into my lap! Why bother farming when luck is this good?!',
          },
          {
            zh: '哈欠……再等等吧，肯定还会有笨兔子撞树桩的……怎么一只都没来呀？',
            py: 'Hāqiàn... zài děngděng ba, kěndìng hái huì yǒu tùzi zhuàng shùzhuāng de... zěnme yī zhī dōu méi lái ya?',
            en: '*Yawn*... Any minute now, another rabbit will bump the stump... wait, why haven’t any come?',
          },
        ],
      },
      {
        id: 'rabbit',
        name: '小兔子 · Wild Hare',
        role: 'rabbit',
        kind: '💭 Inner OS · 内心独白',
        linesByBeat: [
          {
            zh: '快跑快跑！后面的大老鹰要追上我啦，别回头看！',
            py: 'Kuài pǎo kuài pǎo! Hòumiàn de dà lǎoyīng yào zhuīshàng wǒ la!',
            en: 'Run faster, run faster! That hawk is right behind me—don’t look back!',
          },
          {
            zh: '呼呼呼！我跑得比风还快！前面好像有什么黑黑的东西——呀！！',
            py: 'Hūhūhū! Wǒ pǎo de bǐ fēng hái kuài! Qiánmiàn shì shénme dōngxi——ya!!',
            en: 'Whoosh! I’m faster than the wind! Wait, what’s that dark thing right in front of me—YIKES!!',
          },
          {
            zh: '哎哟喂……我的脑袋好晕呀，好多金星星在转圈圈……',
            py: 'Āiyōu wèi... wǒ de nǎodài hǎo yūn ya, hǎo duō xiǎo xīngxing zài zhuànquān...',
            en: 'Owwie... my head is spinning, I see tiny golden stars everywhere...',
          },
          {
            zh: '笨农夫，我以后都会绕着树桩走啦，才不会再撞第二次呢！',
            py: 'Bèn nóngfū, wǒ yǐhòu dōu huì ràozhe shùzhuāng zǒu la!',
            en: 'Silly farmer, I’m running around tree stumps from now on—never bumping twice!',
          },
        ],
      },
    ],
  },

  gongbi: {
    idiom: '此地无银三百两',
    pinyin: 'cǐ dì wú yín sān bǎi liǎng',
    seal: '银',
    darkCaption: true,
    moralEn: 'Trying too hard to hide a secret often gives it away completely!',
    moralZh: '越想把秘密藏起来，说得太多反而更容易被人发现！',
    moralZhPy: 'Yuè xiǎng bǎ mìmì cáng qǐlái, shuō de tài duō fǎn’ér gèng róngyì bèi rén fāxiàn!',
    beats: [
      {
        t: 0.0,
        label: '1 · Silver',
        en: 'Zhang San saved 300 pieces of silver, and worried all night someone might steal them.',
        zh: '张三存了三百两银子，天天怕被人偷走。',
        py: 'Zhāng Sān cún le sānbǎi liǎng yínzi, tiāntiān pà bèi rén tōuzǒu.',
      },
      {
        t: 6.4,
        label: '2 · Sign',
        en: 'He buried the silver and put up a big sign: "There are NO 300 taels of silver here!"',
        zh: '他把银子埋进土里，还插了块牌子：“这里没有三百两银子！”',
        py: 'Tā bǎ yínzi máijìn tǔlǐ, hái chā le kuài páizi: "Zhèlǐ méiyǒu sānbǎi liǎng yínzi!"',
      },
      {
        t: 13.0,
        label: '3 · Sneak',
        en: 'At midnight, neighbor Wang Er peeked over the wall, laughed, and took the silver!',
        zh: '半夜，邻居王二翻过墙，笑眯眯地把银子全挖走了！',
        py: 'Bànyè, línjū Wáng Èr fānguò qiáng, xiàomīmī de bǎ yínzi quán wāzǒu le!',
      },
      {
        t: 19.6,
        label: '4 · Caught!',
        en: 'Wang Er left his OWN sign: "Neighbor Wang Er did NOT steal it!" Both gave themselves away!',
        zh: '王二也留了块牌子：“邻居王二没有偷！”两个人都露馅啦！',
        py: 'Wáng Èr yě liú le kuài páizi: "Línjū Wáng Èr méiyǒu tōu!" Liǎng gè rén dōu lòuxiàn la!',
      },
      {
        t: 25.8,
        label: '5 · Moral',
        isMoral: true,
        en: 'Trying too hard to hide a secret often gives it away completely!',
        zh: '越想把秘密藏起来，说得太多反而更容易被人发现！',
        py: 'Yuè xiǎng bǎ mìmì cáng qǐlái, shuō de tài duō fǎn’ér gèng róngyì bèi rén fāxiàn!',
      },
    ],
    cast: [
      {
        id: 'zhangsan',
        name: '张三 · Zhang San',
        role: 'zhangsan',
        kind: '💭 Inner OS · 内心独白',
        linesByBeat: [
          {
            zh: '天哪，三百两白花花的银子！放屋里怕小偷，放床下也不安心，怎么办呀？',
            py: 'Tiān na, sānbǎi liǎng yínzi! Fàng wūlǐ pà xiǎotōu, zěnme bàn ya?',
            en: 'Oh dear, 300 gleaming taels of silver! What if a thief breaks in tonight?!',
          },
          {
            zh: '嘿嘿，我写上“此地无银三百两”，小偷一看没有银子，肯定转身就走！我真聪明！',
            py: 'Hēihēi, wǒ xiěshàng "cǐ dì wú yín sānbǎi liǎng", xiǎotōu kěndìng bù huì wā! Wǒ zhēn cōngmíng!',
            en: 'Heh! If I write "NO 300 taels of silver here", thieves will walk right past! I’m a genius!',
          },
          {
            zh: '呼呼……外面好像有声音？算了，有我的木牌守着，银子肯定安安全全！',
            py: 'Hūhū... wàimiàn hǎoxiàng yǒu shēngyīn? Yǒu wǒ de mùpái shǒuzhe, kěndìng ānquán!',
            en: 'Wait... was that a footstep outside? Nah, my wooden sign is keeping it totally safe!',
          },
          {
            zh: '啊？！我的银子呢？！什么——“隔壁王二不曾偷”？！王二你给我站住！！',
            py: 'Ā?! Wǒ de yínzi ne?! "Gébì Wáng Èr bùcéng tōu"?! Wáng Èr nǐ gěi wǒ zhànzhù!!',
            en: 'WHAT?! My silver is GONE?! And "Neighbor Wang Er did NOT steal it"?! WANG ER!!',
          },
        ],
      },
      {
        id: 'wanger',
        name: '王二 · Wang Er',
        role: 'wanger',
        kind: '💭 Inner OS · 内心独白',
        linesByBeat: [
          {
            zh: '嘘——张三鬼鬼祟祟地在后院干嘛呢？让我偷偷看一眼！',
            py: 'Xū — Zhāng Sān zài hòuyuàn gànmá ne? Ràng wǒ tōutōu kàn yī yǎn!',
            en: 'Shhh—what is Zhang San sneaking around his backyard for? Let me peek!',
          },
          {
            zh: '哈哈哈！哪有人没事插块牌子说这里没银子的？底下肯定埋着三百两！',
            py: 'Hāhāhā! Nǎ yǒu rén chā páizi shuō zhèlǐ méi yínzi de? Dǐxià kěndìng yǒu!',
            en: 'Hahaha! Who puts up a sign saying there’s no silver? There’s 100% silver underneath!',
          },
          {
            zh: '哇，沉甸甸的银子全归我啦！等等，要是张三怀疑我怎么办？我也写块牌子！',
            py: 'Wa, yínzi quán guī wǒ la! Yàoshì Zhāng Sān huáiyí wǒ zěnme bàn? Wǒ yě xiě kuài páizi!',
            en: 'Whoa, all mine! Wait—what if Zhang San suspects me? I’ll leave a sign saying it WASN’T me!',
          },
          {
            zh: '嘿嘿，写着“隔壁王二不曾偷”，他肯定猜不到是我拿的……哎呀，他怎么追来啦？！',
            py: 'Hēihēi, xiězhe "Gébì Wáng Èr bùcéng tōu"... āiyā, tā zěnme zhuī lái la?!',
            en: 'Heh, my sign says I didn’t steal it—wait, why is he chasing straight after me?!',
          },
        ],
      },
    ],
  },

  shuimo: {
    idiom: '画蛇添足',
    pinyin: 'huà shé tiān zú',
    seal: '蛇',
    darkCaption: false,
    moralEn: 'Overdoing something or adding unnecessary extras can ruin a finished job!',
    moralZh: '已经做好的事情，不要多加没用的东西，不然反而会弄坏！',
    moralZhPy: 'Yǐjīng zuòhǎo de shìqíng, bù yào duōjiā méiyòng de dōngxi, bùrán fǎn’ér huì nònghuài!',
    beats: [
      {
        t: 0.0,
        label: '1 · Bet',
        en: 'Friends had one jug of sweet wine: "Whoever draws a snake first wins the jug!"',
        zh: '几个朋友有一壶美酒，比赛看谁最先画完一条蛇！',
        py: 'Jǐ gè péngyou yǒu yī hú měijiǔ, bǐsài kàn shéi zuìxiān huàwán yī tiáo shé!',
      },
      {
        t: 6.4,
        label: '2 · Paint',
        en: 'One speedy artist painted swish, swish—and finished his sleek ink snake first!',
        zh: '有一个人画得飞快，刷刷几笔，最先画好了一条蛇！',
        py: 'Yǒu yī gè rén huà de fēikuài, shuāshuā jǐ bǐ, zuìxiān huàhǎo le yī tiáo shé!',
      },
      {
        t: 13.0,
        label: '3 · Brag',
        en: 'Feeling too proud, he showed off by painting four silly legs onto his snake!',
        zh: '他得意忘形，想炫耀自己画得快，竟给蛇画上了四只脚！',
        py: 'Tā déyì wàngxíng, xiǎng xuànyào zìjǐ huà de kuài, jìng gěi shé huàshàng le sì zhī jiǎo!',
      },
      {
        t: 19.6,
        label: '4 · Lost!',
        en: 'His friend finished a real snake and took the jug: "Snakes don’t have legs—I win!"',
        zh: '朋友画好了真蛇，一把拿走酒壶：“蛇本来就没有脚，我赢啦！”',
        py: 'Péngyou huàhǎo le zhēn shé, yībǎ názǒu jiǔhú: "Shé běnlái jiù méiyǒu jiǎo, wǒ yíng la!"',
      },
      {
        t: 25.8,
        label: '5 · Moral',
        isMoral: true,
        en: 'Overdoing something or adding unnecessary extras can ruin a finished job!',
        zh: '已经做好的事情，不要多加没用的东西，不然反而会弄坏！',
        py: 'Yǐjīng zuòhǎo de shìqíng, bù yào duōjiā méiyòng de dōngxi, bùrán fǎn’ér huì nònghuài!',
      },
    ],
    cast: [
      {
        id: 'artist',
        name: '画师 · Proud Artist',
        role: 'artist',
        kind: '💬 Dialogue · 角色台词',
        linesByBeat: [
          {
            zh: '哈哈，比画蛇呀？我可是全村画得最快的，这壶美酒非我莫属！',
            py: 'Hāhā, bǐ huà shé ya? Wǒ kěshì huà de zuì kuài de, zhè hú jiǔ shì wǒ de!',
            en: 'Haha, a snake-drawing race? I’m the fastest painter in the village—that jug is mine!',
          },
          {
            zh: '刷刷刷！看吧，我画完啦！咦？他们怎么还慢吞吞的呀？',
            py: 'Shuāshuāshuā! Kàn ba, wǒ huàwán la! Tāmen zěnme hái màn tūntūn de ya?',
            en: 'Swish, swish! Done already! Wait, why are the others still so slow?',
          },
          {
            zh: '嘿嘿，反正时间多得很，我给蛇画上四只帅气的脚，让大家开开眼！',
            py: 'Hēihēi, shíjiān duō de hěn, wǒ gěi shé huàshàng sì zhī shuàiqì de jiǎo!',
            en: 'Heh, I have tons of time! Let me draw four super fancy legs on my snake to show off!',
          },
          {
            zh: '哎呀！别拿走我的酒呀！我明明最先画完的……早知道就不多画那几只脚了！',
            py: 'Āiyā! Bié názǒu wǒ de jiǔ ya! Zǎo zhīdào jiù bù duō huà nà jǐ zhī jiǎo le!',
            en: 'Hey! Give back my jug! I finished first... oh no, why did I add those silly legs?!',
          },
        ],
      },
      {
        id: 'rival',
        name: '同伴 · Clever Friend',
        role: 'rival',
        kind: '💬 Dialogue · 角色台词',
        linesByBeat: [
          {
            zh: '别光吹牛啦，咱们快开始画，谁先画好一条真蛇才算赢！',
            py: 'Bié guāng chuīniú la, zánmen kuài kāishǐ huà, shéi xiān huàhǎo cái suàn yíng!',
            en: 'Less bragging, more drawing! Whoever finishes a real snake first wins the prize!',
          },
          {
            zh: '哇，他画得真快！不过别慌，我稳稳地把我的蛇画好。',
            py: 'Wa, tā huà de zhēn kuài! Bùguò bié huāng, wǒ wěnwěn de bǎ shé huàhǎo.',
            en: 'Whoa, he is fast! Stay calm and finish my own snake cleanly.',
          },
          {
            zh: '哈哈，你瞧他在干嘛呢？居然在给蛇画脚！这下我有机会赢啦！',
            py: 'Hāhā, nǐ qiáo tā zài gànmá ne? Jūrán zài gěi shé huà jiǎo!',
            en: 'Haha, look what he’s doing—he’s actually drawing FEET on a snake! Now’s my chance!',
          },
          {
            zh: '哈哈，我画完啦！蛇本来就没有脚，你画的不是蛇，这壶美酒归我咯！',
            py: 'Hāhā, wǒ huàwán la! Shé běnlái jiù méiyǒu jiǎo, zhè hú měijiǔ guī wǒ lo!',
            en: 'Haha, finished! Snakes don’t have legs, so yours isn’t a snake—the wine jug is MINE!',
          },
        ],
      },
    ],
  },
};

const canvas = document.getElementById('stageCanvas');
const ctx = canvas.getContext('2d');
const slipChars = document.getElementById('slipChars');
const slipSeal = document.getElementById('slipSeal');
const tapGuide = document.getElementById('tapGuide');
const charBubble = document.getElementById('charBubble');
const bubbleRole = document.getElementById('bubbleRole');
const bubbleVoiceBadge = document.getElementById('bubbleVoiceBadge');
const bubbleZh = document.getElementById('bubbleZh');
const bubblePy = document.getElementById('bubblePy');
const bubbleEn = document.getElementById('bubbleEn');
const narratorCaption = document.getElementById('narratorCaption');
const narrEn = document.getElementById('narrEn');
const narrZh = document.getElementById('narrZh');
const narrPy = document.getElementById('narrPy');
const moralFinale = document.getElementById('moralFinale');
const moralIdiom = document.getElementById('moralIdiom');
const moralPy = document.getElementById('moralPy');
const moralSeal = document.getElementById('moralSeal');
const moralEn = document.getElementById('moralEn');
const moralZh = document.getElementById('moralZh');
const moralZhPy = document.getElementById('moralZhPy');
const playBtn = document.getElementById('playBtn');
const replayBtn = document.getElementById('replayBtn');
const hearNarrBtn = document.getElementById('hearNarrBtn');
const scrubber = document.getElementById('scrubber');
const scrubberFill = document.getElementById('scrubberFill');
const timeTxt = document.getElementById('timeTxt');
const castButtons = document.getElementById('castButtons');
const beatButtons = document.getElementById('beatButtons');
const langBtn = document.getElementById('langBtn');
const autoNarrBtn = document.getElementById('autoNarrBtn');
const keyToggleBtn = document.getElementById('keyToggleBtn');
const keyBox = document.getElementById('keyBox');
const keyInput = document.getElementById('keyInput');
const saveKeyBtn = document.getElementById('saveKeyBtn');
const closeKeyBtn = document.getElementById('closeKeyBtn');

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

// Runtime state
let currentStyle = 'qinglv';
let playing = true;
let elapsed = 0;
let lastTs = performance.now();
let activeBeatIdx = -1;
let voiceLang = 'zh'; // 'zh' | 'en'
let autoNarrate = true;
let speakingCharId = null;
let bubbleTimer = null;
let hotspots = []; // { id, x, y, r, label } in canvas 1280x720 coords

// ============================================================================
// EXPRESSIVE FOLKLORE CHARACTER RENDERER (Real Expressions + Live Lip-Sync!)
// ============================================================================
function drawExpressiveCharacter({
  x,
  y,
  scale = 1,
  facing = 1,
  robe = '#355670',
  trim = '#d8b473',
  hat = 'bamboo', // bamboo | topknot | scarf
  expression = 'calm', // calm | amazed | sleepy | nervous | sneaky | smug | shocked
  talking = false,
  torsoTilt = 0,
  armAngle = -0.3,
  sitting = 0,
  walkCycle = 0,
  holdingProp = null, // 'hoe' | 'brush' | 'jug' | 'bag'
  t = 0,
  nightAmt = 0,
}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);

  // Glowing golden aura when character is actively talking!
  if (talking) {
    const aura = ctx.createRadialGradient(0, -60, 12, 0, -60, 86);
    aura.addColorStop(0, 'rgba(255, 224, 130, 0.42)');
    aura.addColorStop(1, 'rgba(255, 224, 130, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -60, 86, 0, Math.PI * 2);
    ctx.fill();
  }

  // Shadow
  ctx.fillStyle = 'rgba(24, 18, 12, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 12, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  ctx.fillStyle = lerpColor('#31393e', '#181e24', nightAmt * 0.72);
  if (sitting < 0.5) {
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
    ctx.beginPath();
    ctx.roundRect(-16, -24, 52, 18, 8);
    ctx.fill();
  }

  // Upper Body
  ctx.save();
  ctx.translate(0, sitting > 0.5 ? -22 : -36);
  ctx.rotate(torsoTilt + (talking ? Math.sin(t * 7) * 0.035 : 0));

  // Flowing Sash Ribbon
  const wind = Math.sin(t * 3.6) * 9;
  ctx.strokeStyle = lerpColor(trim, '#5b4520', nightAmt * 0.7);
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, -8);
  ctx.quadraticCurveTo(-30 + wind * 0.5, 10, -34 + wind, 28);
  ctx.stroke();

  // Traditional Hanfu Robe
  ctx.fillStyle = lerpColor(robe, '#1a2836', nightAmt * 0.72);
  ctx.strokeStyle = '#1f1914';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-18, -66);
  ctx.lineTo(17, -66);
  ctx.quadraticCurveTo(24, -24, 28, 16);
  ctx.lineTo(-26, 16);
  ctx.quadraticCurveTo(-22, -24, -18, -66);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Crossover Lapel & Sash
  ctx.strokeStyle = lerpColor(trim, '#6a583a', nightAmt * 0.7);
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-8, -66);
  ctx.lineTo(12, -32);
  ctx.stroke();
  ctx.fillStyle = lerpColor(trim, '#5a4420', nightAmt * 0.7);
  ctx.fillRect(-21, -24, 42, 8);

  // Articulated Front Arm
  ctx.save();
  ctx.translate(8, -54);
  ctx.rotate(armAngle + (talking ? Math.sin(t * 10) * 0.14 : 0));
  ctx.fillStyle = lerpColor(robe, '#1d2d3d', nightAmt * 0.7);
  ctx.strokeStyle = '#1f1914';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, -6);
  ctx.lineTo(34, -4);
  ctx.lineTo(36, 16);
  ctx.quadraticCurveTo(14, 18, -6, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = lerpColor('#f2d6b7', '#786858', nightAmt * 0.65);
  ctx.beginPath();
  ctx.arc(38, 2, 5.5, 0, Math.PI * 2);
  ctx.fill();

  if (holdingProp === 'hoe') {
    ctx.strokeStyle = '#5c3c22';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(38, -28); ctx.lineTo(38, 78);
    ctx.stroke();
    ctx.fillStyle = '#3b4246';
    ctx.fillRect(34, 72, 24, 9);
  } else if (holdingProp === 'jug') {
    ctx.fillStyle = '#4e7c6a';
    ctx.beginPath();
    ctx.ellipse(46, -6, 14, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1f1914';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = '#c53b2b';
    ctx.fillRect(42, -26, 8, 7);
  } else if (holdingProp === 'bag') {
    ctx.fillStyle = '#c9a356';
    ctx.beginPath();
    ctx.arc(46, 8, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // EXPRESSIVE HEAD (Natural folklore proportions + clear readable expressions!)
  ctx.save();
  ctx.translate(2, -84);
  ctx.rotate(talking ? Math.sin(t * 8) * 0.05 : 0);

  // Face oval
  ctx.fillStyle = lerpColor('#f4dac0', '#8c7a68', nightAmt * 0.6);
  ctx.strokeStyle = '#221a14';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 17, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm rosy cheek wash
  ctx.fillStyle = 'rgba(218, 110, 92, 0.25)';
  ctx.beginPath();
  ctx.ellipse(-6, 5, 4.2, 2.5, 0, 0, Math.PI * 2);
  ctx.ellipse(9, 5, 4.2, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Natural blinking cycle
  const blink = (t % 3.6) > 3.45;
  const eyeShiftX = expression === 'nervous' ? Math.sin(t * 5) * 2.2 : 1.5;

  // EYES & EYEBROWS based on emotion!
  ctx.strokeStyle = '#221a14';
  ctx.fillStyle = '#221a14';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';

  if (expression === 'sleepy' || blink) {
    ctx.beginPath();
    ctx.moveTo(-7, -2); ctx.quadraticCurveTo(-3, 2, 1, -2);
    ctx.moveTo(5, -2); ctx.quadraticCurveTo(9, 2, 13, -2);
    ctx.stroke();
  } else if (expression === 'sneaky') {
    // Narrowed cunning smiling eyes
    ctx.beginPath();
    ctx.moveTo(-7, -1); ctx.quadraticCurveTo(-3, -5, 1, -1);
    ctx.moveTo(5, -1); ctx.quadraticCurveTo(9, -5, 13, -1);
    ctx.stroke();
    // Mischievous slanted brows
    ctx.beginPath();
    ctx.moveTo(-8, -8); ctx.lineTo(1, -5);
    ctx.moveTo(14, -9); ctx.lineTo(5, -5);
    ctx.stroke();
  } else {
    // Crisp expressive eyes with white sclera & pupils
    const r = expression === 'amazed' || expression === 'shocked' ? 3.8 : 3.0;
    ctx.fillStyle = '#fffaf0';
    ctx.beginPath();
    ctx.arc(-3, -2, r, 0, Math.PI * 2);
    ctx.arc(9, -2, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1f1914';
    ctx.beginPath();
    ctx.arc(-3 + eyeShiftX * 0.5, -2, r * 0.56, 0, Math.PI * 2);
    ctx.arc(9 + eyeShiftX * 0.5, -2, r * 0.56, 0, Math.PI * 2);
    ctx.fill();

    // Expressive Eyebrows
    ctx.beginPath();
    if (expression === 'nervous') {
      ctx.moveTo(-8, -6); ctx.lineTo(0, -10);
      ctx.moveTo(5, -10); ctx.lineTo(13, -6);
    } else if (expression === 'amazed' || expression === 'shocked') {
      ctx.moveTo(-8, -10); ctx.quadraticCurveTo(-3, -14, 1, -10);
      ctx.moveTo(5, -10); ctx.quadraticCurveTo(9, -14, 14, -10);
    } else if (expression === 'smug') {
      ctx.moveTo(-8, -8); ctx.quadraticCurveTo(-3, -11, 1, -8);
      ctx.moveTo(5, -11); ctx.quadraticCurveTo(9, -14, 14, -9);
    } else {
      ctx.moveTo(-7, -8); ctx.quadraticCurveTo(-3, -10, 1, -8);
      ctx.moveTo(5, -8); ctx.quadraticCurveTo(9, -10, 13, -8);
    }
    ctx.stroke();
  }

  // MOUTH (Live Lip-Sync when talking, otherwise expressive emotion!)
  if (talking) {
    const openH = 2.5 + Math.abs(Math.sin(t * 18)) * 5.2;
    ctx.fillStyle = '#7d281f';
    ctx.beginPath();
    ctx.ellipse(3, 8, 5.2, openH, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (expression === 'shocked') {
    ctx.fillStyle = '#7d281f';
    ctx.beginPath();
    ctx.ellipse(3, 9, 4.5, 5.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (expression === 'amazed' || expression === 'smug' || expression === 'sneaky') {
    ctx.beginPath();
    ctx.moveTo(-2, 7);
    ctx.quadraticCurveTo(3, 13, 9, 6);
    ctx.stroke();
  } else if (expression === 'nervous') {
    ctx.beginPath();
    ctx.moveTo(-2, 10);
    ctx.quadraticCurveTo(3, 6, 8, 10);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-1, 8);
    ctx.quadraticCurveTo(3, 10.5, 7, 8);
    ctx.stroke();
  }

  // Animated Sweat Drop for nervous / shocked!
  if (expression === 'nervous' || expression === 'shocked') {
    const dropY = -10 + ((t * 28) % 14);
    ctx.fillStyle = '#8cc5e8';
    ctx.beginPath();
    ctx.moveTo(-15, dropY - 6);
    ctx.quadraticCurveTo(-11, dropY + 2, -15, dropY + 4);
    ctx.quadraticCurveTo(-19, dropY + 2, -15, dropY - 6);
    ctx.fill();
  }

  // Traditional Headwear / Hair
  if (hat === 'bamboo') {
    ctx.save();
    ctx.translate(0, -13);
    ctx.rotate(expression === 'amazed' ? -0.16 : expression === 'sleepy' ? 0.14 : Math.sin(t * 1.8) * 0.03);
    ctx.fillStyle = lerpColor('#dbb974', '#635538', nightAmt * 0.7);
    ctx.strokeStyle = '#3b2b18';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-46, 5);
    ctx.quadraticCurveTo(0, -28, 46, 5);
    ctx.quadraticCurveTo(0, 14, -46, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (hat === 'topknot') {
    ctx.fillStyle = '#221c18';
    ctx.beginPath();
    ctx.arc(0, -8, 17, Math.PI * 1.05, Math.PI * 1.95);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -24, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = trim;
    ctx.fillRect(-7, -21, 14, 3.5);
  } else if (hat === 'scarf') {
    ctx.fillStyle = '#26201c';
    ctx.beginPath();
    ctx.arc(0, -7, 17.5, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#b93628';
    ctx.fillRect(-17, -14, 34, 5.5);
  }

  ctx.restore(); // end head
  ctx.restore(); // end torso
  ctx.restore(); // end character
}

/** Floating Pulsing Clickable Thought/Speech Prompt beside each interactive character */
function drawTapPrompt(x, y, label, t, active) {
  const bob = Math.sin(t * 4.2) * 5;
  ctx.save();
  ctx.translate(x, y + bob);
  // Subtle pulsing ring
  const pulse = (t * 1.5) % 1;
  ctx.strokeStyle = `rgba(223, 168, 82, ${(1 - pulse) * 0.7})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 18 + pulse * 18, 0, Math.PI * 2);
  ctx.stroke();

  // Warm folklore badge
  ctx.fillStyle = active ? '#c53b2b' : 'rgba(248, 240, 222, 0.94)';
  ctx.strokeStyle = active ? '#fff3d6' : '#8a5b32';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-50, -16, 100, 30, 15);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = active ? '#fff8eb' : '#241a12';
  ctx.font = '800 12px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(active ? '🔊 Speaking...' : label, 0, 3);
  ctx.restore();
}

// ============================================================================
// VERSION A: 青绿山水 BLUE-GREEN SILK CINEMA (守株待兔)
// ============================================================================
function renderQingLv(W, H, t, beatIdx) {
  let nightAmt = 0;
  if (t >= 19.2 && t < 25.8) {
    const cyc = ((t - 19.2) / 3.3) % 1;
    nightAmt = Math.pow(Math.max(0, Math.sin(cyc * Math.PI * 2 - Math.PI * 0.5)), 1.4) * 0.85;
  }
  const autumn = easeInOut(seg(t, 20.5, 25.4));

  // Sky
  const skyG = ctx.createLinearGradient(0, 0, 0, H * 0.62);
  skyG.addColorStop(0, lerpColor('#d8be8e', '#1e2c3e', nightAmt));
  skyG.addColorStop(0.65, lerpColor('#ead7b0', '#324861', nightAmt));
  skyG.addColorStop(1, lerpColor('#f2e6c9', '#546878', nightAmt));
  ctx.fillStyle = skyG;
  ctx.fillRect(0, 0, W, H);

  // Vermilion Sun
  const sunX = t >= 19.2 ? 640 + Math.cos(((t - 19.2) / 3.3) * Math.PI * 2) * 340 : 720;
  const sunY = t >= 19.2 ? 290 - Math.sin(((t - 19.2) / 3.3) * Math.PI * 2) * 165 : lerp(290, 200, easeOut(seg(t, 0, 4)));
  ctx.save();
  ctx.globalAlpha = clamp(1 - nightAmt * 1.15, 0, 1);
  ctx.fillStyle = '#dc4c24';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 245, 222, 0.85)';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.restore();

  // Blue-Green Mineral Peaks (Reference Image 1!)
  const drawPeak = (pts, topC, botC) => {
    const g = ctx.createLinearGradient(0, 190, 0, 455);
    g.addColorStop(0, lerpColor(topC, '#182b40', nightAmt * 0.78));
    g.addColorStop(0.5, lerpColor('#2d8a88', '#1e444c', nightAmt * 0.78));
    g.addColorStop(1, lerpColor(botC, '#2d4d48', nightAmt * 0.78));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(30, 42, 38, 0.75)';
    ctx.lineWidth = 2;
    ctx.stroke();
  };
  drawPeak([[-40, 455], [140, 255], [320, 345], [520, 240], [665, 190], [820, 330], [1030, 235], [1320, 455]], '#1f6196', '#7eb88c');
  drawPeak([[-40, 460], [230, 330], [420, 420], [890, 345], [1160, 315], [1340, 460]], '#236f8c', '#69a67f');

  // Mist band
  const mistG = ctx.createLinearGradient(0, 405, 0, 468);
  mistG.addColorStop(0, 'rgba(246, 238, 216, 0)');
  mistG.addColorStop(0.5, 'rgba(246, 238, 216, 0.68)');
  mistG.addColorStop(1, 'rgba(246, 238, 216, 0)');
  ctx.fillStyle = mistG;
  ctx.fillRect(0, 405, W, 65);

  // Jade Valley & Golden Field
  const fg = ctx.createLinearGradient(0, 440, 0, H);
  fg.addColorStop(0, lerpColor('#98c4a0', '#2b4642', nightAmt * 0.75));
  fg.addColorStop(0.35, lerpColor(autumn > 0.4 ? '#c5b17a' : '#b7c78a', '#354534', nightAmt * 0.75));
  fg.addColorStop(1, lerpColor(autumn > 0.4 ? '#9e854f' : '#8ea35f', '#242e22', nightAmt * 0.78));
  ctx.fillStyle = fg;
  ctx.fillRect(0, 442, W, H);

  // Swaying Golden Rice
  for (let i = 0; i < 36; i++) {
    const rx = 20 + i * 36;
    if (rx > 540 && rx < 780) continue;
    const wave = Math.sin(t * 2.8 - rx * 0.012) * 10;
    ctx.strokeStyle = lerpColor('#c99a3a', '#4a4326', nightAmt * 0.72);
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(rx, 558);
    ctx.quadraticCurveTo(rx + wave * 0.5, 535, rx + wave, 518);
    ctx.stroke();
  }

  // Gnarled Tree Stump
  const stumpX = 680, stumpY = 568;
  ctx.fillStyle = lerpColor('#6f5034', '#261e18', nightAmt * 0.75);
  ctx.strokeStyle = '#1f1812';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(stumpX - 50, stumpY + 28);
  ctx.quadraticCurveTo(stumpX - 32, stumpY, stumpX - 30, stumpY - 46);
  ctx.lineTo(stumpX + 32, stumpY - 42);
  ctx.quadraticCurveTo(stumpX + 34, stumpY, stumpX + 54, stumpY + 28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = lerpColor('#d8ba89', '#5a4e3c', nightAmt * 0.75);
  ctx.beginPath();
  ctx.ellipse(stumpX + 1, stumpY - 44, 31, 9, 0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Expressive Animated Farmer
  let fX = 415, fY = 580, fExpr = 'calm', fTilt = 0, fArm = -0.3, fSit = 0, fProp = 'hoe', fWalk = 0;
  if (beatIdx === 0) {
    const sw = Math.sin(t * 4.2);
    fTilt = 0.2 + sw * 0.14;
    fArm = -0.75 + sw * 0.8;
  } else if (beatIdx === 1) {
    fExpr = 'amazed';
    fArm = -1.0;
  } else if (beatIdx === 2) {
    fProp = null;
    fExpr = 'amazed';
    const wp = easeInOut(seg(t, 13.8, 17.5));
    fX = lerp(415, 565, wp);
    fWalk = t >= 13.8 && t <= 17.5 ? Math.sin(t * 8.5) : 0;
    fArm = -1.3;
  } else {
    fProp = null;
    fSit = 1;
    fX = 595;
    fY = 596;
    fExpr = 'sleepy';
    fTilt = -0.15;
    fArm = -0.7;
  }

  drawExpressiveCharacter({
    x: fX,
    y: fY,
    scale: 1.15,
    facing: 1,
    robe: '#355670',
    trim: '#d8b473',
    hat: 'bamboo',
    expression: fExpr,
    talking: speakingCharId === 'farmer',
    torsoTilt: fTilt,
    armAngle: fArm,
    sitting: fSit,
    walkCycle: fWalk,
    holdingProp: fProp,
    t,
    nightAmt,
  });

  // Register clickable Farmer hotspot!
  if (beatIdx < 4) {
    hotspots.push({ id: 'farmer', x: fX, y: fY - 82, r: 78 });
    drawTapPrompt(fX - 55, fY - 155, '💭 Farmer', t, speakingCharId === 'farmer');
  }

  // Expressive Wild Hare (visible in Beats 1, 2, and peeking in Beat 0!)
  if (beatIdx <= 2) {
    let hx = 1080, hy = 582, hHit = false;
    if (beatIdx === 0) {
      hx = 1090 + Math.sin(t * 2) * 18;
      hy = 578 - Math.abs(Math.sin(t * 4)) * 12;
    } else if (beatIdx === 1) {
      const rp = easeInOut(seg(t, 6.4, 12.8));
      hx = lerp(1180, 735, rp);
      hy = 584 - Math.abs(Math.sin(t * 13)) * 38;
    } else {
      hHit = true;
      hx = 758;
      hy = 586;
    }
    ctx.save();
    ctx.translate(hx, hy);
    if (hHit) ctx.rotate(0.2);
    ctx.fillStyle = '#f6efe2';
    ctx.strokeStyle = '#221a14';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 28, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Ears
    ctx.beginPath();
    ctx.ellipse(-10, -24, 16, 5, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Expressive Rabbit Face
    ctx.beginPath();
    ctx.ellipse(-25, -8, 14, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (hHit) {
      ctx.strokeStyle = '#c53b2b';
      ctx.beginPath();
      ctx.moveTo(-31, -12); ctx.lineTo(-25, -6);
      ctx.moveTo(-25, -12); ctx.lineTo(-31, -6);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#1f1914';
      ctx.beginPath();
      ctx.arc(-29, -10, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    hotspots.push({ id: 'rabbit', x: hx, y: hy - 12, r: 58 });
    drawTapPrompt(hx + 35, hy - 68, '💭 Hare', t, speakingCharId === 'rabbit');
  }

  // Growing autumn weeds in Beat 3
  if (beatIdx >= 3) {
    const gr = easeOut(seg(t, 19.5, 25.0));
    for (let i = 0; i < 28; i++) {
      const wx = 45 + i * 44;
      if (wx > 530 && wx < 740) continue;
      const h = (50 + hash(i) * 70) * gr;
      const sw = Math.sin(t * 2 + i) * 10;
      ctx.strokeStyle = lerpColor('#5d6e3e', '#242e1e', nightAmt * 0.72);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(wx, 635);
      ctx.quadraticCurveTo(wx + sw * 0.5, 635 - h * 0.55, wx + sw, 635 - h);
      ctx.stroke();
    }
  }
}

// ============================================================================
// VERSION B: 工笔重彩 LANTERN & MOON COURTYARD DRAMA (此地无银三百两)
// ============================================================================
function renderGongBi(W, H, t, beatIdx) {
  const night = easeInOut(seg(t, 11.8, 14.2));

  // Dusk-to-Midnight Courtyard Sky
  const skyG = ctx.createLinearGradient(0, 0, 0, H * 0.65);
  skyG.addColorStop(0, lerpColor('#42506b', '#141f2e', night));
  skyG.addColorStop(0.55, lerpColor('#9a6d5e', '#22354a', night));
  skyG.addColorStop(1, lerpColor('#e0b782', '#354b5e', night));
  ctx.fillStyle = skyG;
  ctx.fillRect(0, 0, W, H);

  // Glowing Full Moon
  const moonY = lerp(240, 145, night);
  const mg = ctx.createRadialGradient(930, moonY, 16, 930, moonY, 125);
  mg.addColorStop(0, 'rgba(255, 247, 212, 0.95)');
  mg.addColorStop(0.45, 'rgba(255, 232, 165, 0.35)');
  mg.addColorStop(1, 'rgba(255, 232, 165, 0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(930, moonY, 125, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff9df';
  ctx.beginPath();
  ctx.arc(930, moonY, 44, 0, Math.PI * 2);
  ctx.fill();

  // Traditional Curved Eaves Cottage (Left)
  ctx.fillStyle = lerpColor('#e5d2b2', '#4c5258', night * 0.8);
  ctx.fillRect(0, 260, 265, 290);
  ctx.fillStyle = '#6c3f22';
  ctx.fillRect(240, 260, 18, 290);
  // Warm glowing lattice window
  ctx.fillStyle = night > 0.5 ? '#c7923c' : '#ffe39c';
  ctx.fillRect(65, 325, 115, 95);
  ctx.strokeStyle = '#4e2d18';
  ctx.lineWidth = 4;
  ctx.strokeRect(65, 325, 115, 95);
  ctx.beginPath();
  ctx.moveTo(122, 325); ctx.lineTo(122, 420);
  ctx.moveTo(65, 372); ctx.lineTo(180, 372);
  ctx.stroke();
  // Sweeping roof
  ctx.fillStyle = '#2d333a';
  ctx.beginPath();
  ctx.moveTo(-20, 265);
  ctx.quadraticCurveTo(140, 225, 325, 250);
  ctx.lineTo(280, 278);
  ctx.lineTo(-20, 278);
  ctx.closePath();
  ctx.fill();

  // Swinging Red Lantern + Volumetric Warm Glow
  ctx.save();
  ctx.translate(292, 268);
  ctx.rotate(Math.sin(t * 2.1) * 0.08);
  const lg = ctx.createRadialGradient(0, 34, 6, 0, 34, 90);
  lg.addColorStop(0, 'rgba(255, 210, 110, 0.65)');
  lg.addColorStop(1, 'rgba(255, 160, 60, 0)');
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.arc(0, 34, 90, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c93828';
  ctx.strokeStyle = '#1f1812';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 34, 18, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Courtyard Wall (Right)
  ctx.fillStyle = lerpColor('#d8c7a8', '#3c4752', night * 0.85);
  ctx.fillRect(760, 360, 520, 185);
  ctx.fillStyle = '#2c333b';
  ctx.fillRect(750, 348, 530, 18);

  // Courtyard Ground
  ctx.fillStyle = lerpColor('#bfa070', '#253138', night * 0.85);
  ctx.fillRect(0, 530, W, 200);

  // Wooden Signs
  const drawSign = (sx, sy, txt, tilt) => {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(tilt);
    ctx.fillStyle = '#6c4424';
    ctx.fillRect(-5, -30, 10, 46);
    ctx.fillStyle = '#ebd4a7';
    ctx.strokeStyle = '#472c16';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(-24, -158, 48, 134, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#221810';
    ctx.font = '700 15px "Noto Serif SC", serif';
    ctx.textAlign = 'center';
    txt.split('').forEach((c, i) => ctx.fillText(c, 0, -138 + i * 17));
    ctx.restore();
  };

  if (beatIdx >= 1) drawSign(600, 558, '此地无银三百两', -0.05);
  if (beatIdx >= 3) drawSign(712, 560, '隔壁王二不曾偷', 0.07);

  // Expressive Zhang San
  const zExpr = beatIdx === 0 ? 'nervous' : beatIdx === 1 ? 'smug' : beatIdx === 3 ? 'shocked' : 'sleepy';
  const zX = beatIdx === 2 ? 235 : 445;
  drawExpressiveCharacter({
    x: zX,
    y: 575,
    scale: 1.16,
    facing: 1,
    robe: '#3d5d75',
    trim: '#d7b476',
    hat: 'topknot',
    expression: zExpr,
    talking: speakingCharId === 'zhangsan',
    armAngle: beatIdx === 3 ? -1.4 : -0.35,
    t,
    nightAmt: night * 0.55,
  });

  if (beatIdx < 4) {
    hotspots.push({ id: 'zhangsan', x: zX, y: 495, r: 78 });
    drawTapPrompt(zX - 50, 415, '💭 Zhang San', t, speakingCharId === 'zhangsan');
  }

  // Expressive Sneaky Neighbor Wang Er!
  const wX = beatIdx < 2 ? 930 : beatIdx === 2 ? 810 : 980;
  const wY = beatIdx < 2 ? 430 : 572;
  const wExpr = beatIdx === 3 ? 'smug' : 'sneaky';
  drawExpressiveCharacter({
    x: wX,
    y: wY,
    scale: beatIdx < 2 ? 0.96 : 1.15,
    facing: -1,
    robe: '#664155',
    trim: '#d4b06a',
    hat: 'scarf',
    expression: wExpr,
    talking: speakingCharId === 'wanger',
    holdingProp: beatIdx >= 2 ? 'bag' : null,
    armAngle: -0.45,
    t,
    nightAmt: night * 0.45,
  });

  if (beatIdx < 4) {
    hotspots.push({ id: 'wanger', x: wX, y: wY - 82, r: 78 });
    drawTapPrompt(wX + 45, wY - 155, '💭 Wang Er', t, speakingCharId === 'wanger');
  }
}

// ============================================================================
// VERSION C: 水墨戏台 CALLIGRAPHIC BRUSH THEATER (画蛇添足)
// ============================================================================
function renderShuiMo(W, H, t, beatIdx) {
  // Deep mulberry-bark outer margin + warm xuan-paper scroll stage!
  ctx.fillStyle = '#2d2015';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#f3e7ce';
  ctx.beginPath();
  ctx.roundRect(48, 34, W - 96, H - 68, 10);
  ctx.fill();
  ctx.strokeStyle = '#7c5532';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Swaying Plum Blossom Branch top-right
  ctx.save();
  ctx.strokeStyle = '#3d2a1c';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(W - 48, 92);
  ctx.quadraticCurveTo(W - 220, 74, W - 340, 130);
  ctx.stroke();
  [
    [W - 180, 88],
    [W - 245, 98],
    [W - 305, 118],
    [W - 340, 130],
  ].forEach(([px, py]) => {
    ctx.fillStyle = '#d45a55';
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Courtyard Ground & Sand Drawing Arena
  ctx.fillStyle = '#e5d1ac';
  ctx.beginPath();
  ctx.ellipse(W / 2, 475, 315, 112, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#b09160';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Celadon Wine Jug on center table (snatched by Rival in Beat 3!)
  if (beatIdx < 3) {
    ctx.save();
    ctx.translate(W / 2, 305);
    ctx.fillStyle = '#4e7c6a';
    ctx.strokeStyle = '#1f1812';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(-10, -40, 20, 18);
    ctx.fillStyle = '#c53b2b';
    ctx.fillRect(-7, -49, 14, 10);
    ctx.fillStyle = '#f6ebd4';
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#221810';
    ctx.font = '700 16px "Ma Shan Zheng", serif';
    ctx.textAlign = 'center';
    ctx.fillText('酒', 0, 6);
    ctx.restore();
  }

  // Live Ink-Brush Snake Painted in Sand!
  const drawP = beatIdx === 0 ? 0 : beatIdx === 1 ? easeInOut(seg(t, 6.6, 12.0)) : 1;
  if (drawP > 0) {
    const steps = 48;
    const maxI = Math.floor(drawP * steps);
    ctx.save();
    ctx.strokeStyle = '#1e1915';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= maxI; i++) {
      const u = i / steps;
      const sx = lerp(W / 2 - 200, W / 2 + 190, u);
      const sy = 485 + Math.sin(u * Math.PI * 3) * 38;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    if (drawP > 0.94) {
      ctx.fillStyle = '#1e1915';
      ctx.beginPath();
      ctx.ellipse(W / 2 + 198, 485, 15, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#c53b2b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(W / 2 + 213, 485); ctx.lineTo(W / 2 + 232, 485);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 4 Silly Cinnabar Legs Stamped in Beat 2 & 3!
  if (beatIdx >= 2) {
    const legCount = beatIdx === 2 ? Math.min(4, Math.floor(seg(t, 13.4, 18.4) * 5)) : 4;
    const legPos = [
      [W / 2 - 115, 500, -1],
      [W / 2 - 35, 470, 1],
      [W / 2 + 45, 505, -1],
      [W / 2 + 125, 472, 1],
    ];
    ctx.strokeStyle = '#c53b2b';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    for (let i = 0; i < legCount; i++) {
      const [lx, ly, dir] = legPos[i];
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + dir * 10, ly + 28);
      ctx.lineTo(lx + dir * 22, ly + 32);
      ctx.stroke();
    }
  }

  // Expressive Boastful Artist (Left)
  const aExpr = beatIdx === 3 ? 'shocked' : 'smug';
  drawExpressiveCharacter({
    x: 280,
    y: 548,
    scale: 1.18,
    facing: 1,
    robe: '#3d6b59',
    trim: '#e0bc72',
    hat: 'topknot',
    expression: aExpr,
    talking: speakingCharId === 'artist',
    armAngle: beatIdx === 3 ? -1.4 : -0.45,
    t,
  });

  // Expressive Clever Rival (Right)
  const rExpr = beatIdx >= 2 ? 'smug' : 'calm';
  drawExpressiveCharacter({
    x: 995,
    y: 548,
    scale: 1.18,
    facing: -1,
    robe: '#7a4b3a',
    trim: '#d9c293',
    hat: 'topknot',
    expression: rExpr,
    talking: speakingCharId === 'rival',
    holdingProp: beatIdx >= 3 ? 'jug' : null,
    armAngle: beatIdx >= 3 ? -0.9 : -0.35,
    t,
  });

  if (beatIdx < 4) {
    hotspots.push({ id: 'artist', x: 280, y: 465, r: 80 });
    drawTapPrompt(245, 385, '💬 Artist', t, speakingCharId === 'artist');
    hotspots.push({ id: 'rival', x: 995, y: 465, r: 80 });
    drawTapPrompt(1025, 385, '💬 Rival', t, speakingCharId === 'rival');
  }
}

// ============================================================================
// INTERACTIVE CHARACTER VOICE TRIGGER (Gemini 3.8 Flash TTS!)
// ============================================================================
function triggerCharacterSpeak(charId) {
  const story = STORIES[currentStyle];
  const charObj = story.cast.find((c) => c.id === charId);
  if (!charObj) return;

  const beatIdx = clamp(activeBeatIdx, 0, charObj.linesByBeat.length - 1);
  const line = charObj.linesByBeat[beatIdx];

  playPluck(5, 0.35);
  speakingCharId = charId;

  // Show expressive scroll bubble
  bubbleRole.textContent = `${charObj.name} · ${charObj.kind}`;
  bubbleZh.textContent = line.zh;
  bubblePy.textContent = line.py;
  bubbleEn.textContent = `"${line.en}"`;
  charBubble.classList.add('show');

  if (bubbleTimer) clearTimeout(bubbleTimer);

  const spokenText = voiceLang === 'zh' ? line.zh : line.en;
  const spokenLang = voiceLang === 'zh' ? 'zh-CN' : 'en-US';

  speakWithGemini({
    text: spokenText,
    role: charObj.role,
    lang: spokenLang,
    onEngine: (eng) => {
      bubbleVoiceBadge.textContent = eng === 'gemini' ? '✨ Gemini 3.8 Flash TTS' : 'Browser Voice (Add Key for Gemini)';
    },
    onEnd: () => {
      speakingCharId = null;
      bubbleTimer = setTimeout(() => {
        charBubble.classList.remove('show');
      }, 1800);
    },
  });
}

function speakNarrator(beat) {
  if (!beat) return;
  const text = voiceLang === 'zh' ? beat.zh : beat.en;
  const lang = voiceLang === 'zh' ? 'zh-CN' : 'en-US';
  speakWithGemini({
    text,
    role: 'narrator',
    lang,
    onEngine: (eng) => {
      if (eng === 'gemini') {
        keyToggleBtn.classList.add('tts-ready');
        keyToggleBtn.textContent = '✨ Gemini 3.8 Active';
      }
    },
  });
}

function setStyle(styleKey) {
  stopAllVoice();
  speakingCharId = null;
  charBubble.classList.remove('show');
  currentStyle = styleKey;
  elapsed = 0;
  activeBeatIdx = -1;
  playing = true;
  playBtn.textContent = '❚❚ Pause';

  document.querySelectorAll('.style-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.style === styleKey);
  });

  const s = STORIES[styleKey];
  slipChars.textContent = s.idiom;
  slipSeal.textContent = s.seal;
  moralIdiom.textContent = s.idiom;
  moralPy.textContent = s.pinyin;
  moralSeal.textContent = s.seal;
  moralEn.textContent = s.moralEn;
  moralZh.textContent = s.moralZh;
  moralZhPy.textContent = s.moralZhPy;
  narratorCaption.classList.toggle('dark-scene', s.darkCaption);

  // Build quick cast & beat buttons below stage
  castButtons.innerHTML =
    `<span class="cast-label">Click to Hear Character:</span>` +
    s.cast.map((c) => `<button class="char-chip" data-speak-char="${c.id}">💭 ${c.name}</button>`).join('');
  castButtons.querySelectorAll('[data-speak-char]').forEach((btn) => {
    btn.addEventListener('click', () => triggerCharacterSpeak(btn.dataset.speakChar));
  });

  beatButtons.innerHTML =
    `<span class="cast-label">Beats:</span>` +
    s.beats.map((b, i) => `<button class="pill-btn" data-jump="${b.t}">${b.label}</button>`).join('');
  beatButtons.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      elapsed = Number(btn.dataset.jump) + 0.05;
      activeBeatIdx = -1;
      playing = true;
      playBtn.textContent = '❚❚ Pause';
    });
  });

  playPluck(3);
}

function enterBeat(idx) {
  activeBeatIdx = idx;
  const s = STORIES[currentStyle];
  const b = s.beats[idx];

  if (b.isMoral) {
    playStampFanfare();
    moralFinale.classList.add('show');
    narratorCaption.style.opacity = '0';
    tapGuide.style.opacity = '0';
    charBubble.classList.remove('show');
    if (autoNarrate) speakNarrator(b);
    return;
  }

  moralFinale.classList.remove('show');
  narratorCaption.style.opacity = '1';
  tapGuide.style.opacity = '1';

  narrEn.textContent = b.en;
  narrZh.textContent = b.zh;
  narrPy.textContent = b.py;

  if (idx === 2 && currentStyle === 'qinglv') playBonk();
  else if (idx === 1 && currentStyle === 'gongbi') playClink();
  else playPluck(idx + 2, 0.45);

  if (autoNarrate && !speakingCharId) speakNarrator(b);
}

function tick(now) {
  const dt = Math.min(0.05, (now - lastTs) / 1000);
  lastTs = now;

  if (playing) {
    elapsed += dt;
    if (elapsed >= DURATION) {
      elapsed = 0;
      activeBeatIdx = -1;
    }
  }

  const s = STORIES[currentStyle];
  let bIdx = 0;
  for (let i = 0; i < s.beats.length; i++) {
    if (elapsed >= s.beats[i].t) bIdx = i;
  }
  if (bIdx !== activeBeatIdx) enterBeat(bIdx);

  hotspots = [];
  if (currentStyle === 'qinglv') renderQingLv(canvas.width, canvas.height, elapsed, bIdx);
  else if (currentStyle === 'gongbi') renderGongBi(canvas.width, canvas.height, elapsed, bIdx);
  else renderShuiMo(canvas.width, canvas.height, elapsed, bIdx);

  scrubberFill.style.width = `${(elapsed / DURATION) * 100}%`;
  timeTxt.textContent = `${elapsed.toFixed(1)}s / ${DURATION.toFixed(1)}s`;

  requestAnimationFrame(tick);
}

// Direct Canvas Click-to-Hear Characters!
canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const cx = ((e.clientX - rect.left) / rect.width) * canvas.width;
  const cy = ((e.clientY - rect.top) / rect.height) * canvas.height;

  for (const h of hotspots) {
    const dist = Math.hypot(cx - h.x, cy - h.y);
    if (dist <= h.r + 30) {
      triggerCharacterSpeak(h.id);
      return;
    }
  }
});

// UI Controls
document.querySelectorAll('.style-tab').forEach((tab) => {
  tab.addEventListener('click', () => setStyle(tab.dataset.style));
});

playBtn.addEventListener('click', () => {
  playing = !playing;
  playBtn.textContent = playing ? '❚❚ Pause' : '▶ Play';
});

replayBtn.addEventListener('click', () => {
  elapsed = 0;
  activeBeatIdx = -1;
  playing = true;
  playBtn.textContent = '❚❚ Pause';
});

hearNarrBtn.addEventListener('click', () => {
  const b = STORIES[currentStyle].beats[Math.max(0, activeBeatIdx)];
  speakNarrator(b);
});

scrubber.addEventListener('click', (e) => {
  const rect = scrubber.getBoundingClientRect();
  elapsed = clamp((e.clientX - rect.left) / rect.width, 0, 1) * DURATION;
  activeBeatIdx = -1;
});

langBtn.addEventListener('click', () => {
  voiceLang = voiceLang === 'zh' ? 'en' : 'zh';
  langBtn.textContent = voiceLang === 'zh' ? '🗣️ Language: 中文' : '🗣️ Language: English';
});

autoNarrBtn.addEventListener('click', () => {
  autoNarrate = !autoNarrate;
  autoNarrBtn.classList.toggle('active', autoNarrate);
  autoNarrBtn.textContent = autoNarrate ? '📖 Narrator: On' : '📖 Narrator: Off';
  if (!autoNarrate) stopAllVoice();
});

// Gemini API Key Drawer
keyToggleBtn.addEventListener('click', () => {
  keyBox.classList.toggle('hidden');
  keyInput.value = getStoredGeminiKey();
});
closeKeyBtn.addEventListener('click', () => keyBox.classList.add('hidden'));
saveKeyBtn.addEventListener('click', () => {
  setStoredGeminiKey(keyInput.value);
  keyBox.classList.add('hidden');
  if (keyInput.value.trim()) {
    keyToggleBtn.classList.add('tts-ready');
    keyToggleBtn.textContent = '✨ Gemini 3.8 Ready';
  }
});

// Check server TTS status on boot
fetch('/api/tts-status')
  .then((r) => r.json())
  .then((info) => {
    if (info.hasEnvKey || getStoredGeminiKey()) {
      keyToggleBtn.classList.add('tts-ready');
      keyToggleBtn.textContent = '✨ Gemini 3.8 Ready';
    }
  })
  .catch(() => {});

setStyle('qinglv');
requestAnimationFrame(tick);
