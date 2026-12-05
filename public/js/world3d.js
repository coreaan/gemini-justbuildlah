// Ink Fables · 墨韵古镇 3D — Detailed Traditional Chinese Village (Shared Living World)
// Procedural Roof Tiles, Cobblestones & Lattice Windows · Paifang Archway · Interconnected Shared Districts · Hover-Only Labels

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { speakWithGemini, playPluck, triggerHaptic, stopAllVoice } from './audio.js';

const container = document.getElementById('viewport3d');
const labelLayer = document.getElementById('labelLayer');
const overviewBtn = document.getElementById('overviewBtn');
const nightBtn = document.getElementById('nightBtn');
const langBtn = document.getElementById('langBtn');
const focusCard = document.getElementById('focusCard');
const fcKicker = document.getElementById('fcKicker');
const fcZh = document.getElementById('fcZh');
const fcPy = document.getElementById('fcPy');
const fcEn = document.getElementById('fcEn');
const fcRevisitBtn = document.getElementById('fcRevisitBtn');
const fcSpeakBtn = document.getElementById('fcSpeakBtn');
const fcCloseBtn = document.getElementById('fcCloseBtn');

let speakLang = 'zh';
let focusedEntity = null;
let hoveredEntity = null;

// ============================================================================
// PROCEDURAL TRADITIONAL TEXTURES (Roof Tiles 青瓦, Cobblestone 青石板, Lattice 花格窗)
// ============================================================================
function makeTileTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#333b44'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 24) {
    for (let x = 0; x < 256; x += 24) {
      g.fillStyle = (x + y) % 48 === 0 ? '#3c4650' : '#2c343c';
      g.beginPath(); g.arc(x + 12, y + 12, 13, 0, Math.PI); g.fill();
      g.strokeStyle = '#1f252b'; g.lineWidth = 2; g.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function makeStoneRoadTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#c9b796'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    const off = (y / 32) % 2 === 0 ? 0 : 24;
    for (let x = -24; x < 256; x += 48) {
      g.fillStyle = ((x + y) % 96 === 0) ? '#d6c6a7' : '#bfae8e';
      g.fillRect(x + off + 2, y + 2, 44, 28);
      g.strokeStyle = '#9a896c'; g.lineWidth = 2; g.strokeRect(x + off + 2, y + 2, 44, 28);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 10);
  return tex;
}

function makeLatticeTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#ffebbd'; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = '#5c3318'; g.lineWidth = 8;
  g.strokeRect(4, 4, 120, 120);
  g.lineWidth = 4;
  for (let i = 32; i < 128; i += 32) {
    g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.stroke();
    g.beginPath(); g.moveTo(0, i); g.lineTo(128, i); g.stroke();
  }
  return new THREE.CanvasTexture(c);
}

// ============================================================================
// THREE.JS SCENE, CAMERA & WARM GOLDEN SUNLIGHT
// ============================================================================
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe9d9b7);
scene.fog = new THREE.FogExp2(0xe9d9b7, 0.0072);

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 280);
const OVERVIEW_POS = new THREE.Vector3(0, 32, 40);
const OVERVIEW_TARGET = new THREE.Vector3(0, 0.8, 2);
camera.position.copy(OVERVIEW_POS);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.maxPolarAngle = Math.PI * 0.44;
controls.minPolarAngle = Math.PI * 0.14;
controls.minDistance = 4.6;
controls.maxDistance = 68;
controls.target.copy(OVERVIEW_TARGET);

const hemiLight = new THREE.HemisphereLight(0xfff5dc, 0x5c7856, 0.96);
scene.add(hemiLight);
const sunLight = new THREE.DirectionalLight(0xffe7bd, 1.55);
sunLight.position.set(28, 42, 24);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.left = -44; sunLight.shadow.camera.right = 44;
sunLight.shadow.camera.top = 44; sunLight.shadow.camera.bottom = -44;
scene.add(sunLight);

const fly = { active: false, goalPos: OVERVIEW_POS.clone(), goalTarget: OVERVIEW_TARGET.clone() };
function flyTo(pos, target) { fly.active = true; fly.goalPos.copy(pos); fly.goalTarget.copy(target); }
controls.addEventListener('start', () => { fly.active = false; });

// ============================================================================
// MATERIALS
// ============================================================================
const matGrass = new THREE.MeshStandardMaterial({ color: 0x8ea763, roughness: 0.92 });
const matRoad = new THREE.MeshStandardMaterial({ map: makeStoneRoadTexture(), roughness: 0.9 });
const matTile = new THREE.MeshStandardMaterial({ map: makeTileTexture(), roughness: 0.72 });
const matLattice = new THREE.MeshStandardMaterial({ map: makeLatticeTexture(), emissive: 0xffcf70, emissiveIntensity: 0.25 });
const matRiver = new THREE.MeshStandardMaterial({ color: 0x549e91, roughness: 0.2, metalness: 0.18 });
const matWall = new THREE.MeshStandardMaterial({ color: 0xf4e8d0, roughness: 0.85 });
const matRedWood = new THREE.MeshStandardMaterial({ color: 0xb23224, roughness: 0.5 });
const matDarkWood = new THREE.MeshStandardMaterial({ color: 0x5e3c22, roughness: 0.78 });
const matStone = new THREE.MeshStandardMaterial({ color: 0x999284, roughness: 0.9 });
const matGold = new THREE.MeshStandardMaterial({ color: 0xdfa640, roughness: 0.32, metalness: 0.35 });
const matSkin = new THREE.MeshStandardMaterial({ color: 0xf7dac0, roughness: 0.65 });
const matLantern = new THREE.MeshStandardMaterial({ color: 0xe64532, emissive: 0xd94322, emissiveIntensity: 0.9 });

// ============================================================================
// VILLAGE TERRAIN, STONE CANAL EMBANKMENTS, ARCHED BRIDGES & PAIFANG GATE
// ============================================================================
const ground = new THREE.Mesh(new THREE.CylinderGeometry(45, 48, 2.6, 56), matGrass);
ground.position.y = -1.3; ground.receiveShadow = true; scene.add(ground);

// Interconnected Cobblestone Market Lanes
const laneNS = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.09, 48), matRoad);
laneNS.position.set(0, 0.045, 2); laneNS.receiveShadow = true; scene.add(laneNS);

const laneEW = new THREE.Mesh(new THREE.BoxGeometry(50, 0.09, 3.6), matRoad);
laneEW.position.set(0, 0.045, 2); laneEW.receiveShadow = true; scene.add(laneEW);

// Central Cobblestone Village Square Plaza (shared communal hub!)
const plaza = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 7.0, 0.1, 32), matRoad);
plaza.position.set(0, 0.05, 2); plaza.receiveShadow = true; scene.add(plaza);

// Jade Canal + Carved Stone Embankments (石驳岸)
const river = new THREE.Mesh(new THREE.BoxGeometry(84, 0.14, 5.4), matRiver);
river.position.set(0, 0.02, 11.2); river.receiveShadow = true; scene.add(river);
[8.4, 14.0].forEach((rz) => {
  const bank = new THREE.Mesh(new THREE.BoxGeometry(84, 0.45, 0.55), matStone);
  bank.position.set(0, 0.22, rz); bank.receiveShadow = true; scene.add(bank);
});

// Traditional Arched Stone Bridge (拱桥) with Red Lacquer Posts & Lanterns
function buildArchedBridge(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0.08, z);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.4, 6.6), matStone);
  deck.position.y = 0.62; deck.castShadow = true; g.add(deck);
  [-1.95, 1.95].forEach((rx) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.85, 6.6), matRedWood);
    rail.position.set(rx, 1.15, 0); rail.castShadow = true; g.add(rail);
    [-3.1, 0, 3.1].forEach((pz) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.25, 0.28), matStone);
      post.position.set(rx, 1.25, pz); g.add(post);
    });
  });
  scene.add(g);
}
buildArchedBridge(0, 11.2);
buildArchedBridge(17, 11.2);

// Traditional Chinese Village Entrance Archway (牌坊 Paifang!) at South Bridge
const paifang = new THREE.Group(); paifang.position.set(0, 0, 16.5);
[-2.4, 2.4].forEach((px) => {
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 4.4, 10), matRedWood);
  col.position.set(px, 2.2, 0); col.castShadow = true; paifang.add(col);
  const drum = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.6, 0.65), matStone);
  drum.position.set(px, 0.3, 0); paifang.add(drum);
});
const beam = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.45, 0.42), matRedWood);
beam.position.set(0, 3.7, 0); paifang.add(beam);
const archRoof = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.32, 1.25), matTile);
archRoof.position.set(0, 4.35, 0); archRoof.castShadow = true; paifang.add(archRoof);
const plaque = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.65, 0.16), matGold);
plaque.position.set(0, 3.7, 0.22); paifang.add(plaque);
scene.add(paifang);

// Distant 青绿山水 Mountains
[
  [-42, -40, 16, 22], [-20, -46, 18, 28], [4, -48, 20, 30], [28, -45, 18, 25], [46, -36, 15, 21],
  [-48, -10, 15, 19], [48, -12, 16, 20],
].forEach(([mx, mz, r, h], i) => {
  const m = new THREE.Mesh(
    new THREE.ConeGeometry(r, h, 7),
    new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0x2c7f82 : 0x24678a, roughness: 0.9, flatShading: true })
  );
  m.position.set(mx, h / 2 - 1.5, mz); scene.add(m);
});

// ============================================================================
// AUTHENTIC CHINESE COURTYARD HOUSES (飞檐翘角 + 青瓦 + 花格窗 + 石阶)
// ============================================================================
function buildChineseCourtyard(x, z, { w = 5.4, d = 4.0, h = 2.8, rotY = 0, isManor = false, hasDoorBell = false } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY;

  // Raised carved stone foundation + front steps
  const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.42, d + 0.8), matStone);
  base.position.y = 0.21; base.receiveShadow = true; g.add(base);
  const step = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.22, 0.7), matStone);
  step.position.set(0, 0.11, d / 2 + 0.65); g.add(step);

  // White plaster walls + dark timber framing
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matWall);
  body.position.y = h / 2 + 0.42; body.castShadow = true; body.receiveShadow = true; g.add(body);

  // Red lacquer veranda pillars
  const px = w / 2 - 0.14, pz = d / 2 - 0.14;
  [[-px, -pz], [px, -pz], [-px, pz], [px, pz], [-px * 0.45, pz], [px * 0.45, pz]].forEach(([cx, cz]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, h + 0.15, 8), matRedWood);
    p.position.set(cx, h / 2 + 0.42, cz + 0.18); p.castShadow = true; g.add(p);
  });

  // Glowing Lattice Windows (花格窗) on both sides of the red door!
  [-w * 0.3, w * 0.3].forEach((wx) => {
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 0.12), matLattice);
    win.position.set(wx, h * 0.56 + 0.42, d / 2 + 0.03); g.add(win);
  });

  // Carved Red Double Door + Golden Knocker Rings
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.95, 0.14), matRedWood);
  door.position.set(0, 1.38, d / 2 + 0.03); g.add(door);

  // Sweeping Grey-Tile Pagoda Roof + Ridge Beam + Upturned Corner Eaves!
  const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.88, 2.1, 4), matTile);
  roof.rotation.y = Math.PI / 4; roof.position.y = h + 1.4; roof.castShadow = true; g.add(roof);
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(w * 0.65, 0.24, 0.24), matStone);
  ridge.position.y = h + 2.38; g.add(ridge);

  // Hanging Glowing Red Lanterns under front eaves
  [-w * 0.36, w * 0.36].forEach((lx) => {
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), matLantern);
    l.scale.set(1, 1.28, 1); l.position.set(lx, h + 0.22, d / 2 + 0.42); g.add(l);
  });

  // Manor Second Tier + Enclosed Siheyuan Courtyard Walls!
  if (isManor) {
    const roof2 = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.56, 1.5, 4), matTile);
    roof2.rotation.y = Math.PI / 4; roof2.position.y = h + 2.6; roof2.castShadow = true; g.add(roof2);
    const wallL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.75, 5.8), matWall);
    wallL.position.set(-w / 2 - 0.6, 0.88, 3.0);
    const capL = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.22, 6.0), matTile);
    capL.position.set(-w / 2 - 0.6, 1.82, 3.0);
    const wallR = wallL.clone(); wallR.position.x = w / 2 + 0.6;
    const capR = capL.clone(); capR.position.x = w / 2 + 0.6;
    g.add(wallL, capL, wallR, capR);
  }

  // Hanging Bronze Door-Bell right beside the Neighbor's Front Gate (for 掩耳盗铃!)
  if (hasDoorBell) {
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.14, 0.14), matDarkWood);
    bracket.position.set(1.3, 2.35, d / 2 + 0.55);
    const doorBell = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.42, 0.72, 12), matGold);
    doorBell.position.set(1.55, 1.85, d / 2 + 0.55);
    const ringFx = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.56, 24), new THREE.MeshBasicMaterial({ color: 0xffe082, side: THREE.DoubleSide, transparent: true, opacity: 0.75 }));
    ringFx.rotation.x = Math.PI / 2; ringFx.position.set(1.55, 1.55, d / 2 + 0.55);
    g.add(bracket, doorBell, ringFx);
    g.userData.doorBell = doorBell;
    g.userData.ringFx = ringFx;
  }

  scene.add(g);
  return g;
}

// Weeping Willow & Bamboo Groves along the Riverbank
function buildWillow(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.34, 2.4, 8), matDarkWood);
  trunk.position.y = 1.2; trunk.castShadow = true; g.add(trunk);
  const crown = new THREE.Mesh(new THREE.SphereGeometry(1.6, 10, 10), new THREE.MeshStandardMaterial({ color: 0x5c8f52, roughness: 0.85 }));
  crown.scale.set(1.2, 0.9, 1.2); crown.position.y = 3.0; crown.castShadow = true; g.add(crown);
  scene.add(g);
}

// ============================================================================
// DISTINCT DETAILED 3D VILLAGERS (Individual Faces, Outfits, Legs, Beards!)
// ============================================================================
function buildDetailedVillager({ robeColor, trimColor = 0xdfa640, hatType = 'bamboo', beard = false, prop = null }) {
  const g = new THREE.Group();
  const matRobe = new THREE.MeshStandardMaterial({ color: robeColor, roughness: 0.75 });
  const matTrim = new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.6 });

  // Visible Traditional Cloth Shoes & Trousers
  const matShoe = new THREE.MeshStandardMaterial({ color: 0x26201a });
  [-0.2, 0.2].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.45, 8), matShoe);
    leg.position.set(lx, 0.22, 0); g.add(leg);
  });

  const torso = new THREE.Group();
  // Layered Hanfu skirt + upper tunic
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.62, 0.85, 14), matRobe);
  skirt.position.y = 0.72; skirt.castShadow = true; torso.add(skirt);
  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 0.65, 14), matRobe);
  chest.position.y = 1.32; chest.castShadow = true; torso.add(chest);
  // Crossover lapel V-trim & tucked sash
  const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.56, 0.14), matTrim);
  lapel.position.set(0.06, 1.34, 0.34); lapel.rotation.z = -0.35; torso.add(lapel);
  const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.46, 0.18, 14), matTrim);
  sash.position.y = 1.04; torso.add(sash);

  // Expressive Head with Eyebrows, Eyes, Rosy Cheeks, Mouth & Optional Beard!
  const headGroup = new THREE.Group(); headGroup.position.y = 1.94;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 16), matSkin);
  head.castShadow = true; headGroup.add(head);

  const matInk = new THREE.MeshBasicMaterial({ color: 0x1e1712 });
  const matCheek = new THREE.MeshBasicMaterial({ color: 0xe39484 });
  [-0.13, 0.13].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), matInk);
    eye.position.set(ex, 0.04, 0.34); headGroup.add(eye);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.03), matInk);
    brow.position.set(ex, 0.13, 0.34); headGroup.add(brow);
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), matCheek);
    cheek.scale.set(1.2, 0.7, 0.4); cheek.position.set(ex * 1.55, -0.05, 0.33); headGroup.add(cheek);
  });
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.018, 6, 10, Math.PI), matInk);
  smile.rotation.z = Math.PI; smile.position.set(0, -0.08, 0.35); headGroup.add(smile);

  if (beard) {
    const brd = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 8), matInk);
    brd.rotation.x = Math.PI; brd.position.set(0, -0.28, 0.28); headGroup.add(brd);
  }

  if (hatType === 'bamboo') {
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.84, 0.38, 18), matGold);
    hat.position.y = 0.36; hat.castShadow = true; headGroup.add(hat);
  } else if (hatType === 'scholar') {
    // Traditional Chinese Scholar Cap (儒冠)
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.46), new THREE.MeshStandardMaterial({ color: 0x262d36 }));
    cap.position.y = 0.34; headGroup.add(cap);
  } else if (hatType === 'topknot') {
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.39, 14, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), matInk);
    hair.position.y = 0.04;
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 10), matInk);
    bun.position.y = 0.46;
    headGroup.add(hair, bun);
  } else {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.065, 8, 16), matRedWood);
    band.rotation.x = Math.PI / 2; band.position.y = 0.16; headGroup.add(band);
  }
  torso.add(headGroup);

  // Dual Wide Flowing Sleeves
  const armR = new THREE.Group(); armR.position.set(0.44, 1.48, 0);
  const aR = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.65, 10), matRobe);
  aR.position.set(0.08, -0.24, 0.12); aR.rotation.x = -0.5; armR.add(aR);

  const armL = new THREE.Group(); armL.position.set(-0.44, 1.48, 0);
  const aL = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.65, 10), matRobe);
  aL.position.set(-0.08, -0.24, 0.12); aL.rotation.x = -0.5; armL.add(aL);

  if (prop === 'hoe') {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.85, 6), matDarkWood);
    stick.position.set(0.12, -0.35, 0.45); stick.rotation.x = 0.3;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.12), matStone);
    blade.position.set(0.12, -1.18, 0.72);
    armR.add(stick, blade);
  } else if (prop === 'brush') {
    const bs = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.95, 6), matGold);
    bs.position.set(0.1, -0.2, 0.45); bs.rotation.x = 0.9; armR.add(bs);
  } else if (prop === 'bucket') {
    const bkt = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.19, 0.36, 10), matDarkWood);
    bkt.position.set(0.12, -0.4, 0.44); armR.add(bkt);
  } else if (prop === 'spear') {
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.3, 6), matDarkWood);
    sp.position.set(0.12, 0.15, 0.3);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.35, 6), matStone);
    tip.position.set(0.12, 1.38, 0.3);
    armR.add(sp, tip);
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.08, 12), matRedWood);
    shield.rotation.x = Math.PI / 2; shield.position.set(-0.15, -0.2, 0.38);
    armL.add(shield);
  }

  torso.add(armR, armL);
  g.add(torso);
  g.userData = { torso, headGroup, armR, armL };
  return g;
}

// ============================================================================
// INTERCONNECTED SHARED VILLAGE NEIGHBORHOODS (Everyone Co-Exists!)
// ============================================================================
// Riverbank Willows
[[-20, 7.6], [-11, 14.8], [9.5, 7.8], [22, 14.8], [-19, -8], [21, -9]].forEach(([x, z]) => buildWillow(x, z));

// NEIGHBORHOOD 1 (East Courtyard House with Front Door-Bell):
// 掩耳盗铃 Bell-Ringer stands RIGHT IN FRONT OF HIS NEIGHBOR'S DOOR ringing the doorbell honestly!
const neighborHouse = buildChineseCourtyard(13.5, -5.5, { w: 5.6, d: 4.0, rotY: -0.2, hasDoorBell: true });
const bellMesh = buildDetailedVillager({ robeColor: 0x6b4158, hatType: 'scarf' });
bellMesh.position.set(14.5, 0, -2.0); bellMesh.rotation.y = Math.PI; scene.add(bellMesh);

// Right next to the neighbor's east garden wall: 亡羊补牢 Shepherd & Mended Sheepfold!
const penGroup = new THREE.Group(); penGroup.position.set(18.5, 0, 2.5);
[[-2.2, -2.0], [0, -2.0], [2.2, -2.0], [2.2, 0], [2.2, 2.0], [0, 2.0], [-2.2, 2.0], [-2.2, 0]].forEach(([fx, fz]) => {
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.05, 6), matDarkWood);
  post.position.set(fx, 0.52, fz); penGroup.add(post);
});
const fr1 = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.1, 0.1), matDarkWood); fr1.position.set(0, 0.72, -2.0);
const fr2 = fr1.clone(); fr2.position.set(0, 0.72, 2.0);
const fr3 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 4.2), matDarkWood); fr3.position.set(-2.2, 0.72, 0);
const fr4 = fr3.clone(); fr4.position.set(2.2, 0.72, 0);
penGroup.add(fr1, fr2, fr3, fr4);
function buildSheep() {
  const sg = new THREE.Group();
  const matWool = new THREE.MeshStandardMaterial({ color: 0xfbf7ee, roughness: 0.9 });
  const matDark = new THREE.MeshStandardMaterial({ color: 0x2b2520, roughness: 0.8 });
  // Fluffy multi-puff woolly body
  [[0, 0.45, 0, 0.38], [0.22, 0.46, 0.08, 0.3], [-0.22, 0.44, -0.06, 0.3], [0, 0.56, 0.05, 0.28]].forEach(([x, y, z, r]) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), matWool);
    puff.position.set(x, y, z); puff.castShadow = true; sg.add(puff);
  });
  // Dark charcoal head + floppy ears + bright eyes
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), matDark);
  head.position.set(0.45, 0.54, 0); head.castShadow = true; sg.add(head);
  [-0.14, 0.14].forEach((ez) => {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.08), matDark);
    ear.position.set(0.42, 0.56, ez * 1.45); ear.rotation.x = ez > 0 ? 0.5 : -0.5; sg.add(ear);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    eye.position.set(0.62, 0.58, ez * 0.55); sg.add(eye);
  });
  // 4 stubby dark legs
  [[-0.2, -0.15], [-0.2, 0.15], [0.2, -0.15], [0.2, 0.15]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.32, 6), matDark);
    leg.position.set(lx, 0.16, lz); sg.add(leg);
  });
  // Cute fluffy tail
  const tail = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), matWool);
  tail.position.set(-0.44, 0.48, 0); sg.add(tail);
  return sg;
}

const sheepList = [];
[[-0.9, -0.6], [0.9, 0.7], [-0.4, 1.0]].forEach(([sx, sz]) => {
  const sh = buildSheep();
  sh.position.set(sx, 0, sz);
  penGroup.add(sh); sheepList.push(sh);
});
scene.add(penGroup);
const shepherdMesh = buildDetailedVillager({ robeColor: 0x7c5a3e, hatType: 'bamboo', beard: true });
shepherdMesh.position.set(15.2, 0, 2.5); shepherdMesh.rotation.y = Math.PI / 2; scene.add(shepherdMesh);

// NEIGHBORHOOD 2 (West Shared Tea House & Market Lane):
// 画蛇添足 Artist paints at the Tea House courtyard table while 自相矛盾 Merchant runs his stall across the lane!
buildChineseCourtyard(-13.5, -5.2, { w: 5.4, d: 3.8, rotY: 0.18 });
const stoneTable = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.75, 0.78, 12), matStone);
stoneTable.position.set(-10.5, 0.39, -1.2); stoneTable.castShadow = true; scene.add(stoneTable);
const scrollPaper = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.04, 0.8), matWall);
scrollPaper.position.set(-10.5, 0.8, -1.2); scene.add(scrollPaper);
const artistMesh = buildDetailedVillager({ robeColor: 0x356958, hatType: 'scholar', prop: 'brush' });
artistMesh.position.set(-12.0, 0, -1.2); artistMesh.rotation.y = Math.PI / 2; scene.add(artistMesh);

// Proper Wooden Market Counter Table in front of the Merchant (NO floating red roof covering him!)
const counter = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.75, 0.85), matDarkWood);
counter.position.set(-12.5, 0.38, 3.0); counter.castShadow = true; scene.add(counter);
const counterCloth = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.1, 0.9), matRedWood);
counterCloth.position.set(-12.5, 0.78, 3.0); scene.add(counterCloth);
const merchantMesh = buildDetailedVillager({ robeColor: 0x874236, hatType: 'topknot', beard: true, prop: 'spear' });
merchantMesh.position.set(-12.5, 0, 4.2); merchantMesh.rotation.y = Math.PI; scene.add(merchantMesh);

// NEIGHBORHOOD 3 (Shared Terraced Farmland South-West of the Canal):
// 守株待兔 Farmer (golden rice) & 拔苗助长 Gardener (emerald shoots) share the fertile terraced farm!
const farmGold = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.14, 4.6), new THREE.MeshStandardMaterial({ color: 0xd9b24e, roughness: 0.9 }));
farmGold.position.set(-12.5, 0.08, 18.5); scene.add(farmGold);
const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.6, 0.85, 10), matDarkWood);
stump.position.set(-9.8, 0.42, 17.6); stump.castShadow = true; scene.add(stump);
const farmerMesh = buildDetailedVillager({ robeColor: 0x4b6c55, hatType: 'bamboo', prop: 'hoe' });
farmerMesh.position.set(-12.8, 0.1, 18.8); farmerMesh.rotation.y = 0.7; scene.add(farmerMesh);
const dirtParticles = [];
for (let i = 0; i < 6; i++) {
  const p = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), matGold);
  scene.add(p); dirtParticles.push(p);
}

const farmGreen = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.14, 4.4), new THREE.MeshStandardMaterial({ color: 0x9ab868, roughness: 0.9 }));
farmGreen.position.set(-6.0, 0.08, 18.5); scene.add(farmGreen);
const shoots = [];
for (let i = 0; i < 9; i++) {
  const sh = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.55, 5), new THREE.MeshStandardMaterial({ color: 0x469e4a }));
  sh.position.set(-7.1 + (i % 3) * 1.1, 0.35, 17.4 + Math.floor(i / 3) * 1.1);
  scene.add(sh); shoots.push(sh);
}
const gardenerMesh = buildDetailedVillager({ robeColor: 0x3a5d75, hatType: 'bamboo', prop: 'bucket' });
gardenerMesh.position.set(-8.0, 0, 18.6); gardenerMesh.rotation.y = 1.4; scene.add(gardenerMesh);
const waterDrops = [];
for (let i = 0; i < 5; i++) {
  const wd = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 6), new THREE.MeshBasicMaterial({ color: 0x64b5f6 }));
  scene.add(wd); waterDrops.push(wd);
}

// NEIGHBORHOOD 4 (Communal Village Well beside Central Plaza & River):
// 井底之蛙 Real 3D Stone Well right in the shared square, Frog hopped OUTSIDE beside Sea Turtle!
const wellGroup = new THREE.Group(); wellGroup.position.set(5.4, 0, 5.2);
const wellWall = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 1.15, 16, 1, true), matStone);
wellWall.position.y = 0.58; wellWall.castShadow = true;
const wellRim = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.17, 8, 20), matStone);
wellRim.rotation.x = Math.PI / 2; wellRim.position.y = 1.15;
const wellWater = new THREE.Mesh(new THREE.CircleGeometry(1.02, 16), matRiver);
wellWater.rotation.x = -Math.PI / 2; wellWater.position.y = 0.68;
[-1.1, 1.1].forEach((px) => {
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.5, 8), matDarkWood);
  post.position.set(px, 1.25, 0); wellGroup.add(post);
});
const wellRoof = new THREE.Mesh(new THREE.ConeGeometry(2.0, 0.95, 4), matTile);
wellRoof.rotation.y = Math.PI / 4; wellRoof.position.y = 2.85; wellRoof.castShadow = true;
wellGroup.add(wellWall, wellRim, wellWater, wellRoof); scene.add(wellGroup);

const frogMesh = new THREE.Group();
const frogBody = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 12), new THREE.MeshStandardMaterial({ color: 0x4ca64c, roughness: 0.45 }));
frogBody.scale.set(1.15, 0.85, 1.25); frogBody.position.y = 0.3; frogBody.castShadow = true; frogMesh.add(frogBody);
[-0.16, 0.16].forEach((ex) => {
  const ew = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  ew.position.set(ex, 0.58, 0.22);
  const ep = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), new THREE.MeshBasicMaterial({ color: 0x111111 }));
  ep.position.set(ex, 0.6, 0.3);
  frogMesh.add(ew, ep);
});
frogMesh.position.set(3.6, 0, 5.8); scene.add(frogMesh);
const turtle = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 10), new THREE.MeshStandardMaterial({ color: 0x3b6e58 }));
turtle.scale.set(1.2, 0.55, 1.4); turtle.position.set(7.3, 0.25, 6.0); scene.add(turtle);

// 刻舟求剑 Seamless Extruded Traditional Chinese Sampan Boat (乌篷船)
const boatGroup = new THREE.Group(); boatGroup.position.set(-7.0, 0.14, 11.2);
const matBoatWood = new THREE.MeshStandardMaterial({ color: 0x7c4e2a, roughness: 0.75 });
const matBoatTrim = new THREE.MeshStandardMaterial({ color: 0x4d2e16, roughness: 0.8 });
const matCanopy = new THREE.MeshStandardMaterial({ color: 0x2e353d, roughness: 0.85, side: THREE.DoubleSide });

// Seamless curved almond/canoe hull via ExtrudeGeometry (zero detached pieces!)
const hullShape = new THREE.Shape();
hullShape.moveTo(-2.35, 0);
hullShape.quadraticCurveTo(-1.2, 0.88, 0, 0.88);
hullShape.quadraticCurveTo(1.2, 0.88, 2.35, 0);
hullShape.quadraticCurveTo(1.2, -0.88, 0, -0.88);
hullShape.quadraticCurveTo(-1.2, -0.88, -2.35, 0);

const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 3 });
hullGeo.rotateX(Math.PI / 2);
const hullMesh = new THREE.Mesh(hullGeo, matBoatWood);
hullMesh.position.y = 0.44;
hullMesh.castShadow = true;
boatGroup.add(hullMesh);

// Recessed inner wooden deck planks
const deckShape = new THREE.Shape();
deckShape.moveTo(-1.95, 0);
deckShape.quadraticCurveTo(-0.95, 0.68, 0, 0.68);
deckShape.quadraticCurveTo(0.95, 0.68, 1.95, 0);
deckShape.quadraticCurveTo(0.95, -0.68, 0, -0.68);
deckShape.quadraticCurveTo(-0.95, -0.68, -1.95, 0);
const deckMesh = new THREE.Mesh(new THREE.ShapeGeometry(deckShape), matBoatTrim);
deckMesh.rotation.x = -Math.PI / 2;
deckMesh.position.y = 0.53;
boatGroup.add(deckMesh);

// Neatly fitted curved black bamboo canopy arch (乌篷) with wooden ribs
const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 1.35, 16, 1, true, 0, Math.PI), matCanopy);
canopy.rotation.z = Math.PI / 2;
canopy.position.set(-0.65, 0.52, 0);
canopy.castShadow = true;
boatGroup.add(canopy);
[-1.32, -0.65, 0.02].forEach((rx) => {
  const rib = new THREE.Mesh(new THREE.TorusGeometry(0.69, 0.035, 6, 16, Math.PI), matDarkWood);
  rib.rotation.y = Math.PI / 2;
  rib.position.set(rx, 0.52, 0);
  boatGroup.add(rib);
});

// Wooden bow lantern pole + glowing red lantern
const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.95, 6), matDarkWood);
pole.position.set(1.88, 0.85, 0); pole.rotation.z = -0.35; boatGroup.add(pole);
const bowLantern = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), matLantern);
bowLantern.scale.set(1, 1.25, 1); bowLantern.position.set(2.08, 1.15, 0); boatGroup.add(bowLantern);

// Rowing oar mounted cleanly on side gunwale
const oarPivot = new THREE.Group(); oarPivot.position.set(0.35, 0.54, 0.72);
const oar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.45, 0.16), matGold);
oar.position.set(0, -0.42, 0.25); oar.rotation.x = 0.65;
oarPivot.add(oar); boatGroup.add(oarPivot);

const boatmanMesh = buildDetailedVillager({ robeColor: 0x3b5878, hatType: 'scholar' });
boatmanMesh.position.set(0.55, 0.52, 0); boatmanMesh.rotation.y = Math.PI / 2; boatmanMesh.scale.setScalar(0.82);
boatGroup.add(boatmanMesh); scene.add(boatGroup);

// Night Mode Celestial Assets: Glowing 3D Full Moon + Floating Golden Fireflies + Warm Street Lights!
const moonMesh = new THREE.Mesh(
  new THREE.SphereGeometry(3.4, 20, 20),
  new THREE.MeshBasicMaterial({ color: 0xfff6d6 })
);
moonMesh.position.set(24, 24, -34);
moonMesh.visible = false;
scene.add(moonMesh);

const nightStreetLights = [[-8, 3.2, 0], [8, 3.2, 0], [0, 3.6, 11.2], [14, 3.4, -2], [-12, 3.4, -2]].map(([x, y, z]) => {
  const pl = new THREE.PointLight(0xffb85c, 0, 18);
  pl.position.set(x, y, z);
  scene.add(pl);
  return pl;
});

const fireflies = [];
const matFly = new THREE.MeshBasicMaterial({ color: 0xffe57f });
for (let i = 0; i < 28; i++) {
  const f = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), matFly);
  f.position.set((Math.random() - 0.5) * 44, 0.8 + Math.random() * 2.5, (Math.random() - 0.5) * 38);
  f.visible = false;
  scene.add(f);
  fireflies.push({ mesh: f, bx: f.position.x, by: f.position.y, bz: f.position.z, phase: i * 0.7 });
}

// CENTERPIECE STORY #7 MANOR: 张府 (此地无银三百两) — GROWS & GLOWS!
const manorGroup = buildChineseCourtyard(0, -11.0, { w: 7.2, d: 4.8, h: 3.3, isManor: true });
const manorGlowLight = new THREE.PointLight(0xffcb5c, 2.8, 18);
manorGlowLight.position.set(0, 4.8, -7.8); scene.add(manorGlowLight);
const zhangMesh = buildDetailedVillager({ robeColor: 0x3d5d75, hatType: 'topknot' });
zhangMesh.position.set(0, 0, -6.4); scene.add(zhangMesh);
const portalRing = new THREE.Mesh(
  new THREE.RingGeometry(3.1, 3.75, 36),
  new THREE.MeshBasicMaterial({ color: 0xffd56b, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
);
portalRing.rotation.x = -Math.PI / 2; portalRing.position.set(0, 0.14, -7.4); scene.add(portalRing);

// ============================================================================
// INTERACTIVE ENTITIES (HOVER-ONLY LABELS + REVISIT STORY)
// ============================================================================
const ENTITIES = [
  {
    id: 'story7', isStory7: true, hitMeshes: [zhangMesh, manorGroup],
    anchor: new THREE.Vector3(0, 5.5, -8.5),
    tagCn: '🏮 #7 此地无银三百两', tagEmote: 'Enter Zhang Manor →',
    focusPos: new THREE.Vector3(0, 4.8, 0.2), focusTarget: new THREE.Vector3(0, 1.5, -7.5),
  },
  {
    id: 'bell', hitMeshes: [bellMesh, neighborHouse], anchor: new THREE.Vector3(14.5, 3.3, -2.0),
    role: 'wanger', revisitUrl: '/play.html',
    tagCn: '掩耳盗铃 · 敲门铃', tagEmote: '🔔 Ringing Neighbor’s Doorbell!',
    kicker: '掩耳盗铃 · Ringing the Neighbor’s Doorbell Honestly!',
    zh: '哈哈！捂住耳朵骗不了别人！现在我来邻居家拜访，都堂堂正正按响门口的大铜铃！',
    py: 'Hāhā! Wǔzhù ěrduo piàn bù liǎo biérén! Xiànzài lái línjū jiā, dōu tángtángzhèngzhèng qiāo ménlíng!',
    en: 'Haha! Covering your ears fools nobody — now when I visit my neighbor, I ring the front doorbell honestly!',
    focusPos: new THREE.Vector3(17.5, 3.4, 2.5), focusTarget: new THREE.Vector3(14.2, 1.4, -2.8),
  },
  {
    id: 'farmer', hitMeshes: [farmerMesh, farmGold], anchor: new THREE.Vector3(-12.8, 2.9, 18.8),
    role: 'farmer', revisitUrl: '/play.html#rabbit',
    tagCn: '守株待兔 · 农夫', tagEmote: '🌾 Working Hard!',
    kicker: '守株待兔 · Harvesting Golden Rice Together!',
    zh: '哈哈！我再也不守着树桩等兔子啦！每天努力种地，你看我的金黄稻田多丰收！',
    py: 'Hāhā! Wǒ zài yě bù shǒuzhe shùzhuāng děng tùzi la! Měitiān nǔlì zhòngdì, dàotián duō fēngshōu!',
    en: 'Haha! No more waiting by that old tree stump — working hard every day gave me a golden harvest!',
    focusPos: new THREE.Vector3(-8.2, 3.4, 22.4), focusTarget: new THREE.Vector3(-12.5, 1.1, 18.6),
  },
  {
    id: 'gardener', hitMeshes: [gardenerMesh, farmGreen], anchor: new THREE.Vector3(-7.6, 2.9, 18.6),
    role: 'narrator', revisitUrl: '/play.html',
    tagCn: '拔苗助长 · 农夫', tagEmote: '🌱 Watering Patiently',
    kicker: '拔苗助长 · Patiently Watering Emerald Shoots!',
    zh: '我再也不心急去拔禾苗啦！每天耐心浇水晒太阳，小苗儿自己就会长得壮壮的！',
    py: 'Wǒ zài yě bù xīnjí qù bá hémiáo la! Měitiān nàixīn jiāoshuǐ, xiǎomiáo zhǎng de zhuàngzhuàng de!',
    en: 'No more rushing or pulling shoots — patience, water, and sunshine help them grow strong!',
    focusPos: new THREE.Vector3(-3.2, 3.4, 22.2), focusTarget: new THREE.Vector3(-6.8, 1.0, 18.5),
  },
  {
    id: 'frog', hitMeshes: [frogMesh, wellGroup], anchor: new THREE.Vector3(5.2, 3.6, 5.4),
    role: 'rabbit', revisitUrl: '/play.html',
    tagCn: '井底之蛙 · 青蛙', tagEmote: '🐸 Out of the Village Well!',
    kicker: '井底之蛙 · Hopped OUT of the Village Well!',
    zh: '咕呱！我终于跳出村口的小水井啦！大海龟说得对，外面的世界真的好大好美呀！',
    py: 'Gūguā! Wǒ zhōngyú tiàochū xiǎo shuǐjǐng la! Wàimiàn de shìjiè zhēn dà zhēn měi ya!',
    en: 'Ribbit! I finally hopped out of the village well — the world outside is huge and wonderful!',
    focusPos: new THREE.Vector3(1.6, 3.0, 9.6), focusTarget: new THREE.Vector3(5.2, 1.0, 5.4),
  },
  {
    id: 'shepherd', hitMeshes: [shepherdMesh, penGroup], anchor: new THREE.Vector3(16.8, 2.9, 2.5),
    role: 'rival', revisitUrl: '/play.html',
    tagCn: '亡羊补牢 · 牧羊人', tagEmote: '🐑 Fence Mended!',
    kicker: '亡羊补牢 · Sturdy New Sheepfold!',
    zh: '发现破洞马上修好，一点都不晚！我的小羊们现在每天都在草地上开开心心的！',
    py: 'Fāxiàn pòdòng mǎshàng xiūhǎo, yīdiǎn dōu bù wǎn! Xiǎoyángmen xiànzài hǎo kāixīn!',
    en: 'Fixing a mistake right away is never too late — my fence is sturdy and every sheep is safe!',
    focusPos: new THREE.Vector3(12.2, 3.6, 7.2), focusTarget: new THREE.Vector3(17.2, 1.0, 2.5),
  },
  {
    id: 'artist', hitMeshes: [artistMesh, stoneTable], anchor: new THREE.Vector3(-11.5, 2.9, -1.2),
    role: 'artist', revisitUrl: '/play.html#snake',
    tagCn: '画蛇添足 · 画师', tagEmote: '🖌️ Clean Brush at Tea House',
    kicker: '画蛇添足 · Clean Art at the Shared Tea Courtyard!',
    zh: '学会道理后，我现在在茶馆画画懂得适可而止，再也不给蛇多画没用的脚啦！',
    py: 'Xuéhuì dàolǐ hòu, wǒ xiànzài zài cháguǎn huàhuà zài yě bù gěi shé duō huà jiǎo la!',
    en: 'After learning my lesson, I paint cleanly at the village tea courtyard — zero unnecessary legs!',
    focusPos: new THREE.Vector3(-7.0, 3.4, 2.8), focusTarget: new THREE.Vector3(-11.2, 1.1, -1.2),
  },
  {
    id: 'merchant', hitMeshes: [merchantMesh], anchor: new THREE.Vector3(-12.5, 3.0, 4.2),
    role: 'artist', revisitUrl: '/play.html',
    tagCn: '自相矛盾 · 卖兵器', tagEmote: '🛡️ Honest Market Stall',
    kicker: '自相矛盾 · Honest Merchant on Market Lane!',
    zh: '哈哈，再也不吹牛说矛能刺穿自己的盾啦！诚实做生意，街坊邻居都很信任我！',
    py: 'Hāhā, zài yě bù chuīniú la! Chéngshí zuò shēngyi, línjū dōu hěn xìnrèn wǒ!',
    en: 'Haha, no more contradicting myself! Honest words earned the whole village’s trust!',
    focusPos: new THREE.Vector3(-8.2, 3.3, 7.6), focusTarget: new THREE.Vector3(-12.5, 1.2, 4.2),
  },
  {
    id: 'boatman', hitMeshes: [boatGroup], anchor: new THREE.Vector3(-7.0, 2.6, 11.2),
    role: 'rival', revisitUrl: '/play.html',
    tagCn: '刻舟求剑 · 船客', tagEmote: '⛵ Sailing Under the Bridge',
    kicker: '刻舟求剑 · Adapting to Moving Waters!',
    zh: '河水一直在流，船也一直在走！现在我知道要根据新的情况想办法啦！',
    py: 'Héshuǐ yīzhí zài liú, chuán yě yīzhí zài zǒu! Xiànzài wǒ zhīdào yào gēnjù xīn qíngkuàng xiǎng bànfǎ!',
    en: 'The river flows and the boat moves — now I always adapt my thinking to new situations!',
    focusPos: new THREE.Vector3(-3.0, 3.2, 15.6), focusTarget: new THREE.Vector3(-7.0, 1.0, 11.2),
  },
];

// ============================================================================
// ANCIENT CHINESE TOWN ATMOSPHERE: 3-TIER PAGODA, LANTERN STREET & MORE HOUSES
// ============================================================================
// Tall 3-Tier Traditional Chinese Pagoda Tower (古塔) overlooking East Ridge
const pagoda = new THREE.Group(); pagoda.position.set(22, 0, -14);
const pagBase = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, 0.8, 8), matStone);
pagBase.position.y = 0.4; pagoda.add(pagBase);
[
  { y: 1.8, r: 2.3, rr: 3.6, h: 2.2 },
  { y: 4.3, r: 1.8, rr: 2.9, h: 1.9 },
  { y: 6.5, r: 1.35, rr: 2.3, h: 1.6 },
].forEach((tier) => {
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(tier.r, tier.r, tier.h, 8), matWall);
  wall.position.y = tier.y; wall.castShadow = true; pagoda.add(wall);
  const trim = new THREE.Mesh(new THREE.CylinderGeometry(tier.r + 0.08, tier.r + 0.08, 0.22, 8), matRedWood);
  trim.position.y = tier.y - tier.h * 0.45; pagoda.add(trim);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(tier.rr, 1.15, 8), matTile);
  roof.position.y = tier.y + tier.h * 0.5 + 0.45; roof.castShadow = true; pagoda.add(roof);
});
const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.16, 1.5, 8), matGold);
spire.position.y = 8.4; pagoda.add(spire);
scene.add(pagoda);

// Clustered Traditional Courtyard Houses forming Authentic Ancient Alleyways!
buildChineseCourtyard(-22, -13, { w: 5.2, d: 3.8, rotY: 0.25 });
buildChineseCourtyard(-23, 2, { w: 4.6, d: 3.6, rotY: Math.PI / 2 });
buildChineseCourtyard(23, -4, { w: 4.8, d: 3.6, rotY: -Math.PI / 2 });
buildChineseCourtyard(10, 19.5, { w: 5.0, d: 3.6, rotY: Math.PI });
buildChineseCourtyard(-22, 19, { w: 4.6, d: 3.4, rotY: 0.4 });
buildChineseCourtyard(23, 18.5, { w: 4.8, d: 3.6, rotY: -0.35 });

// Red Lacquer Street Lantern Posts lining the Cobblestone Market Lanes (灯笼长街)
[[-2.4, -2], [2.4, -2], [-2.4, 6.2], [2.4, 6.2], [-8, 0.1], [8, 0.1], [-16, 0.1], [16, 0.1]].forEach(([lx, lz]) => {
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.2, 8), matRedWood);
  post.position.set(lx, 1.6, lz); scene.add(post);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.08, 0.08), matDarkWood);
  arm.position.set(lx + 0.25, 3.05, lz); scene.add(arm);
  const lnt = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), matLantern);
  lnt.scale.set(1, 1.25, 1); lnt.position.set(lx + 0.48, 2.78, lz); scene.add(lnt);
});

// ============================================================================
// 10 MORE INTERACTIVE STORY CHARACTERS ACROSS THE BUSTLING TOWN!
// ============================================================================
const EXTRA_STORIES = [
  { id: 'fox', x: -18, z: -4, robe: 0xc26a32, hat: 'scarf', tagCn: '狐假虎威 · 狐狸与虎', tagEmote: '🦊 Honest Friends!', kicker: '狐假虎威 · No More Borrowing Others’ Power!', zh: '现在我不靠老虎吓唬别人啦，自己堂堂正正交朋友！', py: 'Xiànzài wǒ bù kào lǎohǔ xiàhu biérén la!', en: 'No more borrowing the tiger’s terror — now I make friends honestly!' },
  { id: 'shoes', x: -5.5, z: -4.2, robe: 0x5c6e46, hat: 'topknot', tagCn: '郑人买履 · 买鞋人', tagEmote: '👞 Trying On Real Shoes!', kicker: '郑人买履 · Trusting Common Sense!', zh: '哈哈！买鞋当然要直接用自己的脚试穿呀，再也不死板靠尺子啦！', py: 'Mǎi xié yào yòng zìjǐ de jiǎo shìchuān ya!', en: 'Haha! Now I try shoes right on my own feet instead of trusting a forgotten ruler!' },
  { id: 'handan', x: 18.5, z: -10.5, robe: 0x4b6382, hat: 'scholar', tagCn: '邯郸学步 · 旅人', tagEmote: '🚶 Walking Proudly!', kicker: '邯郸学步 · Proud of My Own Walk!', zh: '学习别人的优点很好，但绝不能忘了自己本来的样子！', py: 'Xuéxí biérén hěn hǎo, dàn bùnéng wàng le zìjǐ!', en: 'Learning from others is great, as long as you never forget who you are!' },
  { id: 'yugong', x: -14.5, z: -15.5, robe: 0x6b5b49, hat: 'bamboo', beard: true, tagCn: '愚公移山 · 愚公', tagEmote: '⛰️ Never Giving Up!', kicker: '愚公移山 · Steady Persistence Moves Mountains!', zh: '只要坚持不懈，每天搬一点石头，再大的困难也能克服！', py: 'Zhǐyào jiānchí bùxiè, zài dà de kùnnan yě néng kèfú!', en: 'With steady persistence day by day, even the tallest mountain can be moved!' },
  { id: 'needle', x: 11.5, z: 14.8, robe: 0x7c4f5e, hat: 'topknot', tagCn: '铁杵磨针 · 老奶奶', tagEmote: '🪡 Patient Grinding', kicker: '铁杵磨针 · Patience Turns Iron into a Needle!', zh: '只要功夫深，铁杵磨成针！读书学习也要有耐心呀！', py: 'Zhǐyào gōngfu shēn, tiěchǔ móchéng zhēn!', en: 'With enough patience and practice, even an iron rod becomes a fine needle!' },
  { id: 'plum', x: -17.5, z: 6.2, robe: 0x4b7856, hat: 'bamboo', tagCn: '望梅止渴 · 卖梅子', tagEmote: '🍈 Fresh Plums!', kicker: '望梅止渴 · Fresh Plums at the Market!', zh: '甜甜酸酸的新鲜梅子来咯！光想可解不了渴，快尝一颗吧！', py: 'Tiántián suānsuān de xīnxiān méizi lái lo!', en: 'Fresh sweet-and-sour plums! Better than just imagining them on a hot day!' },
  { id: 'caochong', x: 5.5, z: 14.8, robe: 0x3f6a8a, hat: 'topknot', tagCn: '曹冲称象 · 曹冲', tagEmote: '⚖️ Clever Thinker!', kicker: '曹冲称象 · Using Clever Ideas!', zh: '大象太重称不了？用小船和石头就能巧算出来，动脑筋真好玩！', py: 'Yòng xiǎochuán hé shítou jiù néng chēng chū dàxiàng!', en: 'Too big for a scale? Floating a boat with stones solves it—creative thinking rocks!' },
  { id: 'pear', x: 16.5, z: 15.8, robe: 0x8f5838, hat: 'topknot', tagCn: '孔融让梨 · 孔融', tagEmote: '🍐 Sharing Big Pears!', kicker: '孔融让梨 · Kindness & Sharing!', zh: '大梨给哥哥吃，小梨留给自己！学会分享大家都很开心！', py: 'Dà lí gěi gēge chī, xiǎo lí liúgěi zìjǐ!', en: 'Give the big pear to my brother and take the small one—sharing makes everyone smile!' },
  { id: 'blind', x: 21.5, z: 8.0, robe: 0x5d526e, hat: 'scholar', tagCn: '盲人摸象 · 看全貌', tagEmote: '🐘 Seeing the Big Picture!', kicker: '盲人摸象 · Always Look at the Whole Picture!', zh: '不能只看一部分就下结论，要看清事物的全貌才行呀！', py: 'Bùnéng zhǐ kàn yī bùfen, yào kànqīng quánmào!', en: 'Never judge from just one tiny piece — always step back and see the whole picture!' },
  { id: 'goujian', x: 7.5, z: -14.5, robe: 0x3b4d63, hat: 'scholar', beard: true, tagCn: '卧薪尝胆 · 越王', tagEmote: '💪 Growing Stronger!', kicker: '卧薪尝胆 · Rising Stronger After Setbacks!', zh: '遇到失败不要气馁，每天提醒自己努力，一定会变得更强大！', py: 'Yùdào shībài bù yào qìněi, nǔlì huì biàn gèng qiángdà!', en: 'Never give up after a setback — steady effort makes you stronger every day!' },
];

const extraAnimated = [];
EXTRA_STORIES.forEach((es, idx) => {
  const mesh = buildDetailedVillager({ robeColor: es.robe, hatType: es.hat, beard: Boolean(es.beard) });
  mesh.position.set(es.x, 0, es.z);
  mesh.rotation.y = (idx % 4) * 0.9 - 1.2;
  const hitMeshes = [mesh];

  // Special custom props & co-star for 孔融让梨: BIG golden pear + SMALL pear + Taller Older Brother!
  if (es.id === 'pear') {
    mesh.scale.setScalar(0.86); // Younger little Kong Rong
    mesh.rotation.y = Math.PI / 2;
    const matPear = new THREE.MeshStandardMaterial({ color: 0xe6c145, roughness: 0.4 });
    const matStem = new THREE.MeshStandardMaterial({ color: 0x4f3218 });
    // BIG golden pear in right hand offered to brother!
    const bigPear = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), matPear);
    bigPear.scale.set(1, 1.25, 1); bigPear.position.set(0.15, -0.32, 0.52);
    const bigStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.12, 5), matStem);
    bigStem.position.set(0.15, -0.02, 0.52);
    mesh.userData.armR.add(bigPear, bigStem);
    // SMALL golden pear in left hand for himself!
    const smallPear = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), matPear);
    smallPear.scale.set(1, 1.25, 1); smallPear.position.set(-0.12, -0.32, 0.45);
    mesh.userData.armL.add(smallPear);

    // Taller Older Brother (哥哥) standing right across from Kong Rong!
    const brother = buildDetailedVillager({ robeColor: 0x4b6a7a, trimColor: 0xdca542, hatType: 'topknot' });
    brother.scale.setScalar(1.08);
    brother.position.set(es.x + 1.65, 0, es.z);
    brother.rotation.y = -Math.PI / 2;
    scene.add(brother);
    extraAnimated.push(brother);
    hitMeshes.push(brother);
  }

  scene.add(mesh);
  extraAnimated.push(mesh);
  ENTITIES.push({
    id: es.id,
    hitMeshes,
    primaryMesh: mesh,
    baseScale: es.id === 'pear' ? 0.86 : 1.0,
    anchor: new THREE.Vector3(es.x, 2.9, es.z),
    role: idx % 2 === 0 ? 'narrator' : 'rival',
    revisitUrl: '/play.html#rabbit',
    tagCn: es.tagCn,
    tagEmote: es.tagEmote,
    kicker: es.kicker,
    zh: es.zh,
    py: es.py,
    en: es.en,
    focusPos: new THREE.Vector3(es.x + 3.8, 3.2, es.z + 4.4),
    focusTarget: new THREE.Vector3(es.id === 'pear' ? es.x + 0.8 : es.x, 1.1, es.z),
  });
});

// Add CLEAR Glowing Golden-Jade Ring underneath EVERY Clickable Story Character (so it's 100% obvious who is clickable!)
const storyRings = [];
ENTITIES.forEach((ent) => {
  if (ent.isStory7) return;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.95, 1.22, 24),
    new THREE.MeshBasicMaterial({ color: 0xf7d070, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(ent.anchor.x, 0.14, ent.anchor.z);
  scene.add(ring);
  storyRings.push(ring);
});

// ============================================================================
// 10 STROLLING BACKGROUND "CALEFARE" VILLAGERS (Plain Linen Clothes, NO Rings!)
// ============================================================================
const CALEFARE_ROUTES = [
  { x0: -22, z0: 2.0, x1: 22, z1: 2.0, speed: 0.08, offset: 0.1, robe: 0x8e8372 },
  { x0: 22, z0: 2.8, x1: -22, z1: 2.8, speed: 0.07, offset: 0.45, robe: 0x7b7568 },
  { x0: 0.6, z0: 24, x1: 0.6, z1: -3, speed: 0.09, offset: 0.2, robe: 0x948774 },
  { x0: -0.7, z0: -3, x1: -0.7, z1: 24, speed: 0.075, offset: 0.65, robe: 0x7a7060 },
  { x0: -18, z0: 1.4, x1: 18, z1: 1.4, speed: 0.065, offset: 0.8, robe: 0x8a7d6c },
  { x0: 17, z0: 20, x1: 17, z1: 3, speed: 0.085, offset: 0.3, robe: 0x766e62 },
  { x0: -15, z0: 18, x1: 15, z1: 18, speed: 0.06, offset: 0.55, robe: 0x857b6b },
  { x0: 15, z0: 17.2, x1: -15, z1: 17.2, speed: 0.07, offset: 0.9, robe: 0x7c7466 },
];
const calefares = CALEFARE_ROUTES.map((r) => {
  const m = buildDetailedVillager({ robeColor: r.robe, trimColor: 0xb8aa92, hatType: 'topknot' });
  m.scale.setScalar(0.82);
  scene.add(m);
  return { mesh: m, ...r };
});

ENTITIES.forEach((ent) => {
  const el = document.createElement('div');
  el.className = `world-tag ${ent.isStory7 ? 'story7' : ''}`;
  el.innerHTML = `<span class="tag-cn">${ent.tagCn}</span><span class="tag-emote">${ent.tagEmote}</span>`;
  labelLayer.appendChild(el);
  ent.tagEl = el;
});

function selectEntity(ent) {
  triggerHaptic(20);
  if (ent.isStory7) {
    playPluck(5);
    flyTo(ent.focusPos, ent.focusTarget);
    setTimeout(() => { window.location.href = '/town.html#story7'; }, 800);
    return;
  }
  focusedEntity = ent;
  flyTo(ent.focusPos, ent.focusTarget);
  overviewBtn.classList.remove('hidden');
  fcKicker.textContent = ent.kicker;
  fcZh.textContent = ent.zh; fcPy.textContent = ent.py; fcEn.textContent = ent.en;
  fcRevisitBtn.onclick = () => { window.location.href = ent.revisitUrl || '/play.html'; };
  focusCard.classList.add('show');
  playPluck(4);
  speakWithGemini({ text: speakLang === 'zh' ? ent.zh : ent.en, role: ent.role, lang: speakLang === 'zh' ? 'zh-CN' : 'en-US' });
}

function exitFocus() {
  stopAllVoice();
  focusedEntity = null;
  focusCard.classList.remove('show');
  overviewBtn.classList.add('hidden');
  flyTo(OVERVIEW_POS, OVERVIEW_TARGET);
}

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 };

function findHitEntity(clientX, clientY) {
  pointer.x = (clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  for (const ent of ENTITIES) {
    for (const m of ent.hitMeshes) {
      if (raycaster.intersectObject(m, true).length > 0) return ent;
    }
  }
  return null;
}

renderer.domElement.addEventListener('pointermove', (e) => {
  hoveredEntity = findHitEntity(e.clientX, e.clientY);
  renderer.domElement.style.cursor = hoveredEntity ? 'pointer' : 'grab';
});
renderer.domElement.addEventListener('pointerdown', (e) => { downPos = { x: e.clientX, y: e.clientY }; });
renderer.domElement.addEventListener('pointerup', (e) => {
  if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 8) return;
  const hit = findHitEntity(e.clientX, e.clientY);
  if (hit) selectEntity(hit);
});

overviewBtn.onclick = exitFocus;
fcCloseBtn.onclick = exitFocus;
fcSpeakBtn.onclick = () => {
  if (!focusedEntity) return;
  speakWithGemini({ text: speakLang === 'zh' ? focusedEntity.zh : focusedEntity.en, role: focusedEntity.role, lang: speakLang === 'zh' ? 'zh-CN' : 'en-US' });
};
let isNightMode = false;
const dayBg = new THREE.Color(0xe9d9b7);
const nightBg = new THREE.Color(0x162236);
const daySunCol = new THREE.Color(0xffe7bd);
const nightMoonCol = new THREE.Color(0x8fb4e8);

nightBtn.onclick = () => {
  isNightMode = !isNightMode;
  nightBtn.textContent = isNightMode ? '☀️ Day Mode' : '🌙 Night Mode';
  moonMesh.visible = isNightMode;
  fireflies.forEach((f) => { f.mesh.visible = isNightMode; });
  playPluck(isNightMode ? 1 : 5);
};

langBtn.onclick = () => {
  speakLang = speakLang === 'zh' ? 'en' : 'zh';
  langBtn.textContent = speakLang === 'zh' ? '🗣️ 中文' : '🗣️ English';
};
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ============================================================================
// 60FPS ANIMATION LOOP
// ============================================================================
const clock = new THREE.Clock();
const projVec = new THREE.Vector3();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  // 1. Farmer hoeing + golden particles
  const chop = Math.sin(t * 4.8);
  farmerMesh.userData.torso.rotation.x = 0.16 + chop * 0.18;
  farmerMesh.userData.armR.rotation.x = -0.3 + chop * 0.95;
  dirtParticles.forEach((p, i) => {
    const dp = (t * 1.6 + i * 0.16) % 1;
    p.position.set(-12.0 + Math.cos(i * 1.2) * dp * 0.9, 0.18 + Math.sin(dp * Math.PI) * 0.85, 19.2 + Math.sin(i * 1.2) * dp * 0.9);
    p.scale.setScalar(1 - dp * 0.8);
  });

  // 2. Gardener watering shoots + blue droplets
  gardenerMesh.userData.torso.rotation.x = 0.2 + Math.sin(t * 2.5) * 0.1;
  gardenerMesh.userData.armR.rotation.x = -0.35 + Math.sin(t * 2.5) * 0.35;
  waterDrops.forEach((wd, i) => {
    const wp = (t * 2.2 + i * 0.2) % 1;
    wd.position.set(-7.1 + (i - 2) * 0.14, 1.0 - wp * 0.85, 18.6 + Math.sin(i) * 0.15);
  });
  shoots.forEach((sh, i) => { sh.scale.y = 0.9 + Math.sin(t * 2 + i) * 0.18; });

  // 3. Frog leaping outside communal village well + Sea Turtle
  frogMesh.position.y = Math.abs(Math.sin(t * 4.2)) * 0.85;
  frogMesh.position.x = 3.6 + Math.cos(t * 1.1) * 0.75;
  frogMesh.position.z = 5.8 + Math.sin(t * 1.1) * 0.75;
  frogMesh.rotation.y = -t * 1.1;
  turtle.rotation.y = Math.sin(t * 1.5) * 0.25;

  // 4. Bell-Ringer ringing the Neighbor's Front Door-Bell!
  bellMesh.userData.armR.rotation.x = -0.5 + Math.sin(t * 3.5) * 0.65;
  neighborHouse.userData.doorBell.rotation.z = Math.sin(t * 3.5) * 0.35;
  const swP = (t * 0.85) % 1;
  neighborHouse.userData.ringFx.scale.setScalar(0.8 + swP * 2.6);
  neighborHouse.userData.ringFx.material.opacity = (1 - swP) * 0.75;

  // 5. Shepherd & hopping fluffy 3D sheep facing their walk direction!
  shepherdMesh.userData.armR.rotation.z = 0.4 + Math.sin(t * 5) * 0.45;
  sheepList.forEach((sh, i) => {
    const a = t * 0.8 + (i * Math.PI * 2) / 3;
    sh.position.x = Math.cos(a) * 1.1; sh.position.z = Math.sin(a) * 1.1;
    sh.position.y = Math.abs(Math.sin(t * 4.5 + i)) * 0.18;
    sh.rotation.y = -a - Math.PI / 2;
  });

  // 6. Artist brushwork & Merchant gesturing
  artistMesh.userData.armR.rotation.x = Math.sin(t * 4.2) * 0.45;
  artistMesh.userData.armR.rotation.z = Math.cos(t * 2.1) * 0.35;
  merchantMesh.userData.armR.rotation.x = Math.sin(t * 2.5) * 0.25;

  // 7. Real Sampan Boat bobbing + rowing oar dipping into the jade canal!
  boatGroup.position.y = 0.18 + Math.sin(t * 2.2) * 0.08;
  boatGroup.rotation.z = Math.sin(t * 1.8) * 0.045;
  oarPivot.rotation.z = Math.sin(t * 2.4) * 0.45;

  // Smooth Day <-> Night Mode Lighting, Glowing Lanterns, Lattice Windows & Fireflies!
  const targetBg = isNightMode ? nightBg : dayBg;
  scene.background.lerp(targetBg, 0.06);
  scene.fog.color.lerp(targetBg, 0.06);
  sunLight.color.lerp(isNightMode ? nightMoonCol : daySunCol, 0.06);
  sunLight.intensity += ((isNightMode ? 0.65 : 1.55) - sunLight.intensity) * 0.06;
  hemiLight.intensity += ((isNightMode ? 0.35 : 0.96) - hemiLight.intensity) * 0.06;
  matLattice.emissiveIntensity += ((isNightMode ? 1.45 : 0.25) - matLattice.emissiveIntensity) * 0.08;
  matLantern.emissiveIntensity += ((isNightMode ? 2.4 : 0.9) - matLantern.emissiveIntensity) * 0.08;
  nightStreetLights.forEach((pl) => {
    pl.intensity += ((isNightMode ? 2.6 : 0) - pl.intensity) * 0.08;
  });
  if (isNightMode) {
    fireflies.forEach((f) => {
      f.mesh.position.x = f.bx + Math.sin(t * 0.9 + f.phase) * 1.4;
      f.mesh.position.y = f.by + Math.sin(t * 1.6 + f.phase) * 0.55;
      f.mesh.position.z = f.bz + Math.cos(t * 0.8 + f.phase) * 1.4;
    });
  }

  // 8. Story #7 Manor grows & glows!
  const pulse = 1 + Math.sin(t * 2.4) * 0.045;
  manorGroup.scale.setScalar(hoveredEntity?.isStory7 ? pulse * 1.06 : pulse);
  manorGlowLight.intensity = 2.4 + Math.sin(t * 3.2) * 1.0;
  portalRing.scale.setScalar(1 + Math.sin(t * 3) * 0.09);
  zhangMesh.position.x = Math.sin(t * 2.4) * 1.0;
  zhangMesh.rotation.y = Math.cos(t * 2.4) > 0 ? 0.5 : -0.5;

  // Animate Extra Story Characters & Pulsing Clickable Rings
  extraAnimated.forEach((m, i) => {
    m.userData.armR.rotation.x = Math.sin(t * 2.8 + i) * 0.35;
    m.userData.headGroup.rotation.y = Math.sin(t * 1.4 + i) * 0.25;
  });
  storyRings.forEach((r, i) => {
    const s = 1 + Math.sin(t * 3 + i * 0.7) * 0.08;
    r.scale.setScalar(s);
  });

  // Animate Strolling Background "Calefare" Villagers along Cobblestone Lanes & Bridges!
  calefares.forEach((c, i) => {
    const u = ((t * c.speed + c.offset) % 2);
    const p = u <= 1 ? u : 2 - u;
    const x = c.x0 + (c.x1 - c.x0) * p;
    const z = c.z0 + (c.z1 - c.z0) * p;
    c.mesh.position.set(x, Math.abs(Math.sin(t * 7 + i)) * 0.08, z);
    const dx = (u <= 1 ? 1 : -1) * (c.x1 - c.x0);
    const dz = (u <= 1 ? 1 : -1) * (c.z1 - c.z0);
    c.mesh.rotation.y = Math.atan2(dx, dz);
    c.mesh.userData.armR.rotation.x = Math.sin(t * 7 + i) * 0.45;
    c.mesh.userData.armL.rotation.x = -Math.sin(t * 7 + i) * 0.45;
  });

  // Lively 3D Hover Scale-Up & Ring Brighten Animation!
  ENTITIES.forEach((ent) => {
    if (ent.isStory7) return;
    const m = ent.primaryMesh || ent.hitMeshes[0];
    if (!m) return;
    const base = ent.baseScale || 1.0;
    const targetS = hoveredEntity === ent ? base * 1.18 : base;
    m.scale.lerp(new THREE.Vector3(targetS, targetS, targetS), 0.14);
  });

  if (fly.active) {
    camera.position.lerp(fly.goalPos, 0.075);
    controls.target.lerp(fly.goalTarget, 0.075);
    if (camera.position.distanceTo(fly.goalPos) < 0.08) fly.active = false;
  }
  controls.update();

  // Hover-Only Labels
  ENTITIES.forEach((ent) => {
    const show = hoveredEntity === ent && !focusedEntity;
    ent.tagEl.classList.toggle('visible', show);
    if (!show) return;
    projVec.copy(ent.anchor); projVec.project(camera);
    ent.tagEl.style.left = `${(projVec.x * 0.5 + 0.5) * window.innerWidth}px`;
    ent.tagEl.style.top = `${(-projVec.y * 0.5 + 0.5) * window.innerHeight}px`;
  });

  renderer.render(scene, camera);
}

animate();
