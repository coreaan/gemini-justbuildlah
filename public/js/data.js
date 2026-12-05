// Ink Fables · 墨韵成语 — First 3 Flagship Bilingual Interactive Stories

export const STORIES = [
  {
    id: 'silver',
    idiom: '此地无银三百两',
    pinyin: 'cǐ dì wú yín sān bǎi liǎng',
    englishTitle: 'No 300 Taels of Silver Here',
    sealChar: '银',
    teaser:
      'Zhang San hides his treasure in the backyard — and puts up a giant sign announcing it is definitely NOT there!',
    moralEn: 'Trying too hard to hide a secret often gives it away completely.',
    moralZh: '越想把秘密藏起来，说得太多反而更容易被人发现！',
    modernTwist:
      'Like shouting "I definitely did NOT eat the last cookie!" before anyone even asked — sometimes over-explaining is the biggest clue of all!',
    chars: [
      { ch: '此', py: 'cǐ', en: 'this' },
      { ch: '地', py: 'dì', en: 'place / ground' },
      { ch: '无', py: 'wú', en: 'no / without' },
      { ch: '银', py: 'yín', en: 'silver' },
      { ch: '三', py: 'sān', en: 'three' },
      { ch: '百', py: 'bǎi', en: 'hundred' },
      { ch: '两', py: 'liǎng', en: 'taels (weight)' },
    ],
    scenes: [
      {
        label: 'Scene 1 · The Secret Treasure',
        hint: 'Tap the glowing silver ingots to see how nervous Zhang San gets!',
        en: 'Long ago, a villager named Zhang San saved up 300 gleaming taels of silver. He was so worried thieves might steal it that he could not sleep a wink!',
        zh: '从前，有个叫张三的人攒了三百两白花花的银子。他整天担心小偷来偷，连觉都睡不着！',
        py: 'Cóngqián, yǒu gè jiào Zhāng Sān de rén zǎn le sānbǎi liǎng báihuāhuā de yínzi. Tā zhěngtiān dānxīn xiǎotōu lái tōu, lián jiào dōu shuì bù zháo!',
      },
      {
        label: 'Scene 2 · The "Clever" Sign',
        hint: 'Help Zhang San bury the chest and hammer in his wooden sign!',
        en: 'At dusk, Zhang San dug a deep hole behind his house and buried the silver. Still worried, he hammered in a wooden sign: "There are NO 300 taels of silver buried here!"',
        zh: '傍晚，张三在屋后挖了个深坑把银子埋进去。他还是不放心，又竖了一块木牌，写着：“此地无银三百两！”',
        py: 'Bàngwǎn, Zhāng Sān zài wūhòu wā le gè shēnkēng bǎ yínzi mái jìnqù. Tā háishì bù fàngxīn, yòu shù le yī kuài mùpái, xiězhe: "Cǐ dì wú yín sānbǎi liǎng!"',
      },
      {
        label: 'Scene 3 · Midnight Visitor',
        hint: 'Tap neighbor Wang Er peeking over the wall to see what happens at midnight!',
        en: 'His sneaky neighbor Wang Er saw everything! Under the moonlight, Wang Er tiptoed in, dug up the silver, and left his OWN sign: "Neighbor Wang Er did NOT steal it!"',
        zh: '隔壁的王二把这一切全看在眼里！半夜月光下，王二悄悄溜进来挖走了银子，还留了块牌子：“隔壁王二不曾偷！”',
        py: 'Gébì de Wáng Èr bǎ zhè yīqiè quán kàn zài yǎnlǐ! Bànyè yuèguāng xià, Wáng Èr qiāoqiāo liū jìnlái wāzǒu le yínzi, hái liú le kuài páizi: "Gébì Wáng Èr bùcéng tōu!"',
      },
      {
        label: 'Scene 4 · Caught Red-Handed!',
        hint: 'Both silly signs stand side by side at sunrise!',
        en: 'The next morning, Zhang San saw the empty hole and Wang Er’s sign — and knew the thief right away! Both men had given away their own secrets.',
        zh: '第二天早上，张三看见空坑和王二的木牌，一下子就明白了！两个人都因为太刻意掩饰，反而暴露了自己。',
        py: 'Dì-èr tiān zǎoshang, Zhāng Sān kànjiàn kōngkēng hé Wáng Èr de mùpái, yīxiàzi jiù míngbai le!',
      },
    ],
    quiz: {
      question:
        'Your little brother walks out of the kitchen with chocolate on his cheek and yells, "I did NOT touch the chocolate cake!" Which idiom fits best?',
      options: [
        { text: '此地无银三百两 — Trying too hard to deny a secret gives it away!', correct: true },
        { text: '守株待兔 — Waiting by a stump for free luck.', correct: false },
        { text: '画蛇添足 — Adding unnecessary things to something already finished.', correct: false },
      ],
      successMsg: 'Spot on! You earned the 银 (Silver) folklore seal!',
    },
  },

  {
    id: 'rabbit',
    idiom: '守株待兔',
    pinyin: 'shǒu zhū dài tù',
    englishTitle: 'Guarding a Tree Stump for Rabbits',
    sealChar: '兔',
    teaser:
      'One lucky rabbit bonks into a tree stump — so a farmer quits farming forever to wait for another!',
    moralEn: 'Do not rely on dumb luck instead of steady hard work.',
    moralZh: '不能总想着靠运气，要自己努力做事才能成功！',
    modernTwist:
      'Like guessing one lucky answer on a quiz and deciding you never need to study again — luck happens once, skill is built every day!',
    chars: [
      { ch: '守', py: 'shǒu', en: 'guard / watch' },
      { ch: '株', py: 'zhū', en: 'tree stump' },
      { ch: '待', py: 'dài', en: 'wait for' },
      { ch: '兔', py: 'tù', en: 'rabbit' },
    ],
    scenes: [
      {
        label: 'Scene 1 · Peaceful Rice Fields',
        hint: 'Tap the bamboo hat or rice stalks to feel the breeze across the valley.',
        en: 'In the ancient state of Song, a hardworking farmer tended his golden rice fields beside a gnarled old tree stump.',
        zh: '古代宋国有个农夫，每天在一棵古老的树桩旁辛勤耕种着金黄的稻田。',
        py: 'Gǔdài Sòngguó yǒu gè nóngfū, měitiān zài yī kē gǔlǎo de shùzhuāng páng xīnqín gēngzhòng zhe jīnhuáng de dàotián.',
      },
      {
        label: 'Scene 2 · The Lucky Bonk!',
        hint: 'Tap the rabbit (or press Startle Rabbit!) to watch what happens!',
        en: 'Suddenly, a startled wild hare sprinted across the field — BONK! It crashed straight into the tree stump and knocked itself out. The farmer had a delicious rabbit stew that night!',
        zh: '突然，一只受惊的野兔飞奔过来——咚！一头撞在树桩上晕倒了。农夫那天晚上美美地吃了一顿兔肉！',
        py: 'Tūrán, yī zhī shòujīng de yětù fēibēn guòlái — dōng! Yī tóu zhuàng zài shùzhuāng shàng yūndǎo le.',
      },
      {
        label: 'Scene 3 · Waiting Day After Day',
        hint: 'Press "Wait Another Season" to see what happens to the farmer’s field!',
        en: '"Why work so hard?" the farmer grinned. He tossed down his hoe and sat by the stump day after day, hoping another rabbit would crash right into his lap.',
        zh: '“何必这么辛苦种地呢？”农夫笑着扔下锄头，天天坐在树桩旁，盼着再有兔子自己撞上来。',
        py: '"Hébì zhème xīnkǔ zhòngdì ne?" Nóngfū xiàozhe rēngxià chútou, tiāntiān zuò zài shùzhuāng páng.',
      },
      {
        label: 'Scene 4 · Weeds & an Empty Bowl',
        hint: 'Not a single rabbit returned — and the harvest was lost!',
        en: 'Seasons came and went. Not a single rabbit ever hit the stump again! His fields filled with tall weeds, his hoe gathered cobwebs, and the whole village laughed.',
        zh: '春夏秋冬过去，再也没有兔子撞树桩！他的田里长满荒草，锄头结了蜘蛛网，全村人都笑话他。',
        py: 'Chūnxià qiūdōng guòqù, zài yě méiyǒu tùzi zhuàng shùzhuāng! Tā de tiánlǐ zhǎngmǎn huāngcǎo.',
      },
    ],
    quiz: {
      question:
        'Maya found a $5 bill on the playground once, so now she skips soccer practice every afternoon just to stare at the grass hoping for more money. What is she doing?',
      options: [
        { text: '守株待兔 — Relying on one-time luck instead of putting in effort!', correct: true },
        { text: '此地无银三百两 — Giving away a secret.', correct: false },
        { text: '画蛇添足 — Over-decorating something.', correct: false },
      ],
      successMsg: 'Wonderful! You earned the 兔 (Rabbit) folklore seal!',
    },
  },

  {
    id: 'snake',
    idiom: '画蛇添足',
    pinyin: 'huà shé tiān zú',
    englishTitle: 'Drawing Legs on a Snake',
    sealChar: '蛇',
    teaser:
      'A speedy artist wins a snake-drawing contest — until he gets too cocky and adds four silly legs!',
    moralEn: 'Overdoing something or adding unnecessary details can ruin your whole effort.',
    moralZh: '已经做好的事情，不要多加没用的东西，不然反而会弄坏！',
    modernTwist:
      'Like finishing an awesome drawing for art class, then keeping on adding random scribbles until you accidentally smudge the whole page!',
    chars: [
      { ch: '画', py: 'huà', en: 'draw / paint' },
      { ch: '蛇', py: 'shé', en: 'snake' },
      { ch: '添', py: 'tiān', en: 'add' },
      { ch: '足', py: 'zú', en: 'feet / legs' },
    ],
    scenes: [
      {
        label: 'Scene 1 · One Jug of Sweet Wine',
        hint: 'Tap the ceramic wine jug to hear the friends agree to a drawing contest!',
        en: 'In ancient Chu, a generous master gave his helpers one jug of sweet wine. Not enough to share — so they held a contest: whoever draws a snake in the sand first wins the jug!',
        zh: '古代楚国有户人家赏给帮工们一壶美酒。不够大家分，他们决定比赛在地上画蛇，谁先画完就归谁！',
        py: 'Gǔdài Chǔguó yǒu hù rénjiā shǎng gěi bānggōngmen yī hú měijiǔ. Tāmen juédìng bǐsài zài dìshàng huà shé!',
      },
      {
        label: 'Scene 2 · Race to Paint the Snake!',
        hint: 'Tap "Brush Stroke!" 3 times to draw your ink snake faster than everyone else!',
        en: 'Swish, swish, swish! One quick fellow finished his sleek ink snake long before anyone else and reached proudly for the wine jug.',
        zh: '刷刷刷！一个手脚麻利的人最先画好了一条灵动的蛇，得意洋洋地伸手去拿酒壶。',
        py: 'Shuā shuā shuā! Yī gè shǒujiǎo málì de rén zuìxiān huàhǎo le yī tiáo língdòng de shé.',
      },
      {
        label: 'Scene 3 · The Temptation to Show Off',
        hint: 'You already won... Dare to tap "Add a Leg!" and show off?',
        en: 'Seeing the others still drawing, he smirked: "Look how fast I am! I even have time to draw FEET on my snake!"',
        zh: '他见别人还没画完，得意地说：“看我画得多快，我还有时间给蛇添上脚呢！”',
        py: 'Tā jiàn biérén hái méi huàwán, déyì de shuō: "Kàn wǒ huà de duō kuài, wǒ hái yǒu shíjiān gěi shé tiān shàng jiǎo ne!"',
      },
      {
        label: 'Scene 4 · "Snakes Don’t Have Legs!"',
        hint: 'Oh no! His rival finished a real snake and won the jug!',
        en: 'Before he could finish the fourth foot, another friend finished his snake and snatched the wine jug: "Snakes don’t have legs! That’s not a snake — I win!"',
        zh: '他还没添完脚，另一个人画好了蛇，一把夺过酒壶说：“蛇本来就没有脚！你画的不是蛇，酒归我啦！”',
        py: 'Tā hái méi tiānwán jiǎo, lìng yī gè rén huàhǎo le shé, yībǎ duóguò jiǔhú shuō: "Shé běnlái jiù méiyǒu jiǎo!"',
      },
    ],
    quiz: {
      question:
        'Leo built a super clean Lego spaceship, then kept piling on 20 random pieces until the whole ship collapsed right before show-and-tell. Which idiom describes this?',
      options: [
        { text: '画蛇添足 — Adding unnecessary extras ruined a finished job!', correct: true },
        { text: '守株待兔 — Waiting around for luck.', correct: false },
        { text: '此地无银三百两 — Giving away a secret.', correct: false },
      ],
      successMsg: 'Brilliant! You earned the 蛇 (Snake) folklore seal!',
    },
  },
];

// Remaining 9 idioms from the user's collection — ready to unlock next once vibe is approved!
export const UPCOMING_IDIOMS = [
  { idiom: '掩耳盗铃', pinyin: 'yǎn ěr dào líng', en: "Covering One's Ears to Steal a Bell" },
  { idiom: '刻舟求剑', pinyin: 'kè zhōu qiú jiàn', en: 'Carving a Boat to Find a Sword' },
  { idiom: '亡羊补牢', pinyin: 'wáng yáng bǔ láo', en: 'Mending the Sheepfold' },
  { idiom: '井底之蛙', pinyin: 'jǐng dǐ zhī wā', en: 'The Frog at the Bottom of a Well' },
  { idiom: '自相矛盾', pinyin: 'zì xiāng máo dùn', en: 'Spear vs. Shield' },
  { idiom: '狐假虎威', pinyin: 'hú jiǎ hǔ wēi', en: "The Fox Borrows the Tiger's Terror" },
  { idiom: '拔苗助长', pinyin: 'bá miáo zhù zhǎng', en: 'Pulling Up Seedlings to Grow' },
  { idiom: '郑人买履', pinyin: 'zhèng rén mǎi lǚ', en: 'A Man from Zheng Buys Shoes' },
  { idiom: '邯郸学步', pinyin: 'hán dān xué bù', en: 'Learning to Walk in Handan' },
];
