// Ink Fables · 墨韵成语 — Main Interactive App Controller

import { STORIES, UPCOMING_IDIOMS } from './data.js';
import { renderScene, renderCardThumb } from './scenes.js';
import {
  isSoundEnabled,
  setSoundEnabled,
  playPluck,
  playClink,
  playBonk,
  playStampFanfare,
  speak,
} from './audio.js';

const STORAGE_KEY = 'ink_fables_stamps_v1';

const appState = {
  view: 'home', // 'home' | 'story'
  lang: 'both', // 'both' | 'en' | 'zh'
  activeStoryId: null,
  sceneIdx: 0,
  sceneState: {},
  quizAnswered: null, // null | { idx, correct }
  stamps: loadStamps(),
};

function loadStamps() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function saveStamps() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...appState.stamps]));
  } catch {
    // ignore storage errors
  }
}

function getActiveStory() {
  return STORIES.find((s) => s.id === appState.activeStoryId) || null;
}

function updateTopBar() {
  document.getElementById('stampCount').textContent = `${appState.stamps.size} / ${STORIES.length}`;
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === appState.lang);
  });
}

function renderHome() {
  const root = document.getElementById('appRoot');
  const cardsHtml = STORIES.map((story) => {
    const earned = appState.stamps.has(story.id);
    return `
      <button class="story-card" data-open-story="${story.id}">
        <div class="card-art">
          ${renderCardThumb(story.id)}
          ${earned ? `<div class="card-stamp-done" title="Seal earned!">${story.sealChar}</div>` : ''}
        </div>
        <div class="card-body">
          <div class="card-idiom-row">
            <span class="card-cn">${story.idiom}</span>
          </div>
          <div class="card-pinyin">${story.pinyin}</div>
          <h3 class="card-en">${story.englishTitle}</h3>
          <p class="card-teaser">${story.teaser}</p>
          <div class="card-footer">
            <span>4 Interactive Scenes</span>
            <span class="play-cta">Open Scroll →</span>
          </div>
        </div>
      </button>
    `;
  }).join('');

  const upcomingHtml = UPCOMING_IDIOMS.map(
    (u) => `
      <div class="upcoming-chip">
        <span class="upcoming-cn">${u.idiom}</span>
        <span class="upcoming-en">${u.pinyin} · ${u.en}</span>
      </div>
    `
  ).join('');

  root.innerHTML = `
    <section class="hero-scroll">
      <div class="hero-kicker">✦ Traditional Ink-Wash Folklore · Bilingual Edition ✦</div>
      <h1 class="hero-title">
        Chinese Proverbs Come Alive
        <span class="hero-title-cn">墨韵成语</span>
      </h1>
      <p class="hero-subtitle">
        Unroll classic Chinese fables crafted in traditional ink-wash animation. Tap inside each scene to act out the story, hear English &amp; Chinese narration, and collect every vermilion seal stamp!
      </p>
    </section>

    <div class="section-heading">
      <h2>Playable Folklore Scrolls · 精选互动故事</h2>
      <span>First 3 Stories Ready</span>
    </div>
    <section class="story-grid">${cardsHtml}</section>

    <div class="section-heading">
      <h2>Next Scrolls in the Collection · 即将登场</h2>
      <span>${UPCOMING_IDIOMS.length} more classic idioms queued</span>
    </div>
    <section class="upcoming-grid">${upcomingHtml}</section>
  `;

  root.querySelectorAll('[data-open-story]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playPluck(4);
      openStory(btn.dataset.openStory);
    });
  });
}

function openStory(storyId) {
  appState.view = 'story';
  appState.activeStoryId = storyId;
  appState.sceneIdx = 0;
  appState.sceneState = {};
  appState.quizAnswered = null;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleSceneAction(actionId) {
  const s = appState.sceneState;
  switch (actionId) {
    case 'clinkSilver':
      s.silverClinks = (s.silverClinks || 0) + 1;
      playClink();
      break;
    case 'buryNext':
      s.buryStep = Math.min(2, (s.buryStep || 0) + 1);
      playBonk();
      break;
    case 'wangSteal':
      s.wangStole = true;
      playPluck(5);
      setTimeout(() => playBonk(), 180);
      break;
    case 'feelBreeze':
      s.breezeCount = (s.breezeCount || 0) + 1;
      playPluck(2);
      setTimeout(() => playPluck(4), 120);
      break;
    case 'bonkRabbit':
      s.rabbitBonked = true;
      playBonk();
      break;
    case 'waitSeason':
      s.waitDays = Math.min(3, (s.waitDays || 0) + 1);
      playPluck(s.waitDays);
      break;
    case 'tapJug':
      s.jugTapped = true;
      playClink();
      break;
    case 'drawSnake':
      s.snakeStrokes = Math.min(3, (s.snakeStrokes || 0) + 1);
      playPluck(s.snakeStrokes + 1);
      break;
    case 'addLeg':
      s.snakeLegs = Math.min(4, (s.snakeLegs || 0) + 1);
      if (s.snakeLegs >= 4) playBonk();
      else playPluck(6 - s.snakeLegs);
      break;
    default:
      playPluck(3);
  }
  renderStory();
}

function renderStory() {
  const story = getActiveStory();
  if (!story) return renderHome();

  const root = document.getElementById('appRoot');
  const scene = story.scenes[appState.sceneIdx];
  const stage = renderScene(story.id, appState.sceneIdx, appState.sceneState);
  const showEn = appState.lang === 'both' || appState.lang === 'en';
  const showZh = appState.lang === 'both' || appState.lang === 'zh';

  const pillsHtml = story.scenes
    .map(
      (_, i) => `
        <button class="scene-pill ${i === appState.sceneIdx ? 'active' : i < appState.sceneIdx ? 'visited' : ''}" data-go-scene="${i}">
          ${i + 1}. ${i === 0 ? 'Begin' : i === 1 ? 'Play' : i === 2 ? 'Twist' : 'Lesson'}
        </button>
      `
    )
    .join('');

  const actionsHtml = stage.actions
    .map(
      (a) => `
        <button class="action-btn ${a.style || ''}" data-action="${a.id}" ${a.disabled ? 'disabled' : ''}>
          ${a.label}
        </button>
      `
    )
    .join('');

  const charsHtml = story.chars
    .map(
      (c) => `
        <button class="char-tile" data-speak-char="${c.ch}" title="Tap to hear '${c.ch}' (${c.py})">
          <div class="char-hanzi">${c.ch}</div>
          <div class="char-py">${c.py}</div>
          <div class="char-meaning">${c.en}</div>
        </button>
      `
    )
    .join('');

  const isLastScene = appState.sceneIdx === story.scenes.length - 1;
  const quizHtml = isLastScene ? renderQuizSection(story) : '';

  root.innerHTML = `
    <div class="story-shell">
      <div class="story-topbar">
        <button class="back-btn" id="backToHome">← All Scrolls</button>
        <div class="story-title-bar">
          <span class="story-title-cn">${story.idiom}</span>
          <span class="story-title-pinyin">${story.pinyin}</span>
          <button class="speak-btn" id="speakIdiomBtn">🔊 Hear Idiom</button>
        </div>
      </div>

      <div class="scene-steps">${pillsHtml}</div>

      <section class="scroll-theater">
        <div class="stage-wrap">
          <div class="stage-hint">✨ ${scene.hint}</div>
          ${stage.svg}
          ${actionsHtml ? `<div class="stage-action-bar">${actionsHtml}</div>` : ''}
        </div>

        <div class="narration-panel">
          <div class="narration-header">
            <span class="scene-label">${scene.label}</span>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              ${showEn ? `<button class="speak-btn" id="readEnBtn">🔊 Read English</button>` : ''}
              ${showZh ? `<button class="speak-btn" id="readZhBtn">🔊 朗读中文</button>` : ''}
            </div>
          </div>

          ${showEn ? `<p class="narration-en">${scene.en}</p>` : ''}
          ${showZh ? `<p class="narration-zh">${scene.zh}</p><p class="narration-pinyin">${scene.py}</p>` : ''}

          <div class="narration-nav">
            <button class="nav-btn" id="prevSceneBtn" ${appState.sceneIdx === 0 ? 'disabled' : ''}>← Previous Scene</button>
            <button class="nav-btn primary" id="nextSceneBtn" ${isLastScene ? 'disabled' : ''}>
              ${isLastScene ? 'Scroll Complete ✦' : 'Next Scene →'}
            </button>
          </div>
        </div>
      </section>

      ${quizHtml}

      <section class="learn-grid">
        <div class="scroll-card">
          <h3>🖌️ Character Breakdown · 字解 <span style="font-size:12px; color:#7a6f61; font-weight:700;">(Tap to hear!)</span></h3>
          <div class="char-tiles">${charsHtml}</div>
        </div>

        <div class="scroll-card">
          <h3>🏮 Wisdom &amp; Modern Twist · 寓意</h3>
          <div class="moral-box">
            <div class="moral-label">Ancient Moral</div>
            ${showEn ? `<p class="moral-text">${story.moralEn}</p>` : ''}
            ${showZh ? `<p class="moral-text" style="margin-top:4px; font-family:var(--font-cn);">${story.moralZh}</p>` : ''}
          </div>
          <div class="modern-twist">
            <div class="moral-label" style="color:var(--jade);">In Real Life Today</div>
            <p>${story.modernTwist}</p>
          </div>
        </div>
      </section>
    </div>
  `;

  // Wire story events
  document.getElementById('backToHome').addEventListener('click', () => {
    playPluck(2);
    appState.view = 'home';
    render();
  });

  document.getElementById('speakIdiomBtn').addEventListener('click', () => {
    speak(story.idiom, 'zh-CN');
  });

  const readEnBtn = document.getElementById('readEnBtn');
  if (readEnBtn) readEnBtn.addEventListener('click', () => speak(scene.en, 'en-US'));

  const readZhBtn = document.getElementById('readZhBtn');
  if (readZhBtn) readZhBtn.addEventListener('click', () => speak(scene.zh, 'zh-CN'));

  root.querySelectorAll('[data-go-scene]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playPluck(3);
      appState.sceneIdx = Number(btn.dataset.goScene);
      renderStory();
    });
  });

  document.getElementById('prevSceneBtn').addEventListener('click', () => {
    if (appState.sceneIdx > 0) {
      playPluck(2);
      appState.sceneIdx -= 1;
      renderStory();
    }
  });

  document.getElementById('nextSceneBtn').addEventListener('click', () => {
    if (appState.sceneIdx < story.scenes.length - 1) {
      playPluck(5);
      appState.sceneIdx += 1;
      renderStory();
    }
  });

  // Both action buttons and direct SVG clickable hotspots
  root.querySelectorAll('[data-action]').forEach((el) => {
    el.addEventListener('click', () => handleSceneAction(el.dataset.action));
  });

  // Character tile pronunciation
  root.querySelectorAll('[data-speak-char]').forEach((tile) => {
    tile.addEventListener('click', () => {
      playPluck(4, 0.25);
      speak(tile.dataset.speakChar, 'zh-CN');
    });
  });

  // Quiz options
  root.querySelectorAll('[data-quiz-idx]').forEach((optBtn) => {
    optBtn.addEventListener('click', () => {
      const idx = Number(optBtn.dataset.quizIdx);
      const chosen = story.quiz.options[idx];
      appState.quizAnswered = { idx, correct: chosen.correct };
      if (chosen.correct) {
        appState.stamps.add(story.id);
        saveStamps();
        updateTopBar();
        playStampFanfare();
      } else {
        playBonk();
      }
      renderStory();
    });
  });
}

function renderQuizSection(story) {
  const ans = appState.quizAnswered;
  const alreadyEarned = appState.stamps.has(story.id);

  const optsHtml = story.quiz.options
    .map((o, idx) => {
      let cls = 'quiz-opt';
      if (ans && ans.idx === idx) {
        cls += ans.correct ? ' correct' : ' wrong';
      }
      return `<button class="${cls}" data-quiz-idx="${idx}">${o.text}</button>`;
    })
    .join('');

  let feedback = '';
  if (ans && ans.correct) {
    feedback = `
      <div class="quiz-feedback ok">
        <span class="stamp-pop">${story.sealChar}</span>
        <span>${story.quiz.successMsg}</span>
      </div>
    `;
  } else if (ans && !ans.correct) {
    feedback = `
      <div class="quiz-feedback retry">
        <span>Not quite — think about what happened in <strong>${story.idiom}</strong> and try again!</span>
      </div>
    `;
  } else if (alreadyEarned) {
    feedback = `
      <div class="quiz-feedback ok">
        <span class="stamp-pop">${story.sealChar}</span>
        <span>You already earned the <strong>${story.sealChar}</strong> seal stamp for this fable!</span>
      </div>
    `;
  }

  return `
    <section class="quiz-card">
      <div class="scene-label" style="margin-bottom:10px; display:inline-block;">🎯 Earn Your Folklore Seal Stamp · 集印章挑战</div>
      <p class="quiz-question">${story.quiz.question}</p>
      <div class="quiz-options">${optsHtml}</div>
      ${feedback}
    </section>
  `;
}

function renderPassportModal() {
  const grid = document.getElementById('passportGrid');
  grid.innerHTML = STORIES.map((s) => {
    const earned = appState.stamps.has(s.id);
    return `
      <div class="passport-item ${earned ? 'earned' : ''}">
        <div class="passport-seal">${s.sealChar}</div>
        <strong style="font-family:var(--font-cn); font-size:17px;">${s.idiom}</strong>
        <span style="font-size:12px; color:var(--ink-soft);">${s.englishTitle}</span>
        <span style="font-size:12px; font-weight:800; color:${earned ? 'var(--jade)' : 'var(--ink-muted)'};">
          ${earned ? '✓ Seal Collected' : 'Not yet earned'}
        </span>
      </div>
    `;
  }).join('');
}

function render() {
  updateTopBar();
  if (appState.view === 'story') renderStory();
  else renderHome();
}

// Global Top-Bar Wiring
document.getElementById('homeBtn').addEventListener('click', () => {
  playPluck(3);
  appState.view = 'home';
  render();
});

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    playPluck(4);
    appState.lang = btn.dataset.lang;
    render();
  });
});

document.getElementById('soundToggle').addEventListener('click', (e) => {
  const next = !isSoundEnabled();
  setSoundEnabled(next);
  const btn = e.currentTarget;
  btn.setAttribute('aria-pressed', String(next));
  btn.querySelector('.sound-icon').textContent = next ? '🔊' : '🔇';
  btn.querySelector('.pill-label').textContent = next ? 'Sound On' : 'Muted';
  if (next) playPluck(5);
});

const modal = document.getElementById('passportModal');
document.getElementById('passportBtn').addEventListener('click', () => {
  playPluck(5);
  renderPassportModal();
  modal.classList.remove('hidden');
});
document.getElementById('closePassport').addEventListener('click', () => {
  modal.classList.add('hidden');
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.add('hidden');
});

// Initial Boot
render();
