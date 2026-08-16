/* ==========================================================================
   DRIFT — Quiz Engine
   Sections: question data, scoring engine, quiz state, account gate, pace
   selection, per-type question rendering, media controls, navigation.
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. QUESTION DATA
   Four category keys everywhere: lowLevel, arVr, fullStack, ml.
   -------------------------------------------------------------------------- */
const SPEC_LABELS = {
  lowLevel: 'Low-Level Programming',
  arVr: 'AR/VR',
  fullStack: 'Full-Stack Web Dev',
  ml: 'Machine Learning'
};

const questions = [
  {
    id: 1,
    type: 'standard',
    text: 'When you open your laptop to learn, what pulls you in first?',
    context: 'This helps us understand where your curiosity goes naturally.',
    options: [
      { label: 'How hardware actually works', desc: 'Registers, memory, the bare metal', scores: { lowLevel: 3, arVr: 0, fullStack: 1, ml: 0 } },
      { label: 'Building immersive worlds', desc: '3D spaces, spatial computing, presence', scores: { lowLevel: 0, arVr: 3, fullStack: 1, ml: 0 } },
      { label: 'Making things people use', desc: 'Websites, apps, the full picture', scores: { lowLevel: 0, arVr: 0, fullStack: 3, ml: 1 } },
      { label: 'Teaching machines to think', desc: 'Data, models, predictions', scores: { lowLevel: 1, arVr: 0, fullStack: 0, ml: 3 } }
    ]
  },
  {
    id: 2,
    type: 'standard',
    text: 'Which weekend project sounds most fun, not most impressive?',
    context: 'Go with your gut, not what looks good on a CV.',
    options: [
      { label: 'A tiny OS bootloader', desc: 'Bytes, boot sectors, bare hardware', scores: { lowLevel: 3, arVr: 0, fullStack: 0, ml: 1 } },
      { label: 'A VR mini-game', desc: 'Motion controls, spatial interaction', scores: { lowLevel: 0, arVr: 3, fullStack: 1, ml: 0 } },
      { label: 'A clone of your favourite app', desc: 'Frontend polish, working backend', scores: { lowLevel: 0, arVr: 1, fullStack: 3, ml: 0 } },
      { label: 'A spam-message classifier', desc: 'Feature engineering, evaluation', scores: { lowLevel: 0, arVr: 0, fullStack: 1, ml: 3 } }
    ]
  },
  {
    id: 3,
    type: 'standard',
    text: 'A bug report comes in. Which explanation would satisfy you most?',
    context: 'Different specialisations reward for different kinds of "aha".',
    options: [
      { label: 'It was a race condition at the register level', desc: 'The fix lives in timing and memory', scores: { lowLevel: 3, arVr: 0, fullStack: 0, ml: 0 } },
      { label: 'It was a tracking or occlusion glitch', desc: 'The fix lives in the render pipeline', scores: { lowLevel: 0, arVr: 3, fullStack: 0, ml: 0 } },
      { label: 'It was a state management mistake', desc: 'The fix lives in the app logic', scores: { lowLevel: 0, arVr: 0, fullStack: 3, ml: 1 } },
      { label: 'It was a data drift in the training set', desc: 'The fix lives in the dataset', scores: { lowLevel: 0, arVr: 0, fullStack: 1, ml: 3 } }
    ]
  },
  {
    id: 4,
    type: 'standard',
    text: 'Pick the tool you would rather get fluent in this year.',
    context: '',
    options: [
      { label: 'A debugger and assembly view', desc: 'Stepping through instructions', scores: { lowLevel: 3, arVr: 0, fullStack: 0, ml: 0 } },
      { label: 'A 3D engine editor', desc: 'Scenes, physics, shaders', scores: { lowLevel: 0, arVr: 3, fullStack: 0, ml: 0 } },
      { label: 'A modern JS framework', desc: 'Components, routing, state', scores: { lowLevel: 0, arVr: 0, fullStack: 3, ml: 0 } },
      { label: 'A notebook and a plotting library', desc: 'Experiments, charts, iteration', scores: { lowLevel: 0, arVr: 0, fullStack: 0, ml: 3 } }
    ]
  },
  {
    id: 5,
    type: 'standard',
    text: 'What kind of "fast" do you care about most?',
    context: 'Every specialisation optimises for a different kind of speed.',
    options: [
      { label: 'Fast code', desc: 'Shaving milliseconds and memory', scores: { lowLevel: 3, arVr: 1, fullStack: 0, ml: 0 } },
      { label: 'Fast frame rates', desc: 'Smooth, responsive, no stutter', scores: { lowLevel: 0, arVr: 3, fullStack: 0, ml: 0 } },
      { label: 'Fast shipping', desc: 'Idea to live feature, quickly', scores: { lowLevel: 0, arVr: 0, fullStack: 3, ml: 0 } },
      { label: 'Fast learning', desc: 'A model converging on the right answer', scores: { lowLevel: 0, arVr: 0, fullStack: 0, ml: 3 } }
    ]
  },
  {
    id: 6,
    type: 'standard',
    text: 'Which failure would bother you the most to leave unfixed?',
    context: '',
    options: [
      { label: 'A memory leak nobody noticed yet', desc: 'Quietly eating resources', scores: { lowLevel: 3, arVr: 0, fullStack: 1, ml: 0 } },
      { label: 'A world that doesn’t feel real', desc: 'Broken immersion, odd physics', scores: { lowLevel: 0, arVr: 3, fullStack: 0, ml: 0 } },
      { label: 'A page that breaks on mobile', desc: 'Layout falling apart for real users', scores: { lowLevel: 0, arVr: 0, fullStack: 3, ml: 0 } },
      { label: 'A model that is confidently wrong', desc: 'High confidence, bad predictions', scores: { lowLevel: 0, arVr: 0, fullStack: 0, ml: 3 } }
    ]
  },
  {
    id: 7,
    type: 'hotspot',
    text: 'Here are four corners of a software engineer’s world.',
    context: 'Click the one you would want to be sitting in right now.',
    zones: {
      lowLevel: { label: 'Low-Level Programming', img: 'assets/images/spec-lowlevel.jpg' },
      arVr: { label: 'AR/VR', img: 'assets/images/spec-arvr.jpg' },
      fullStack: { label: 'Full-Stack Web Dev', img: 'assets/images/spec-fullstack.jpg' },
      ml: { label: 'Machine Learning', img: 'assets/images/spec-ml.jpg' }
    },
    compositeImg: 'assets/images/workspace-screenshot.png'
  },
  {
    id: 8,
    type: 'standard',
    text: 'A tricky problem just landed on your desk and everyone is waiting on an answer. What is your first move?',
    context: 'There is no wrong choice — go with your instinct.',
    options: [
      { label: 'Trace it down to the metal', desc: 'Pull out a debugger, check the hardware', scores: { lowLevel: 3, arVr: 0, fullStack: 0, ml: 0 } },
      { label: 'Rebuild it as a 3D prototype', desc: 'See and feel the problem in space', scores: { lowLevel: 0, arVr: 3, fullStack: 0, ml: 0 } },
      { label: 'Ship a quick working version', desc: 'Get something live, iterate after', scores: { lowLevel: 0, arVr: 0, fullStack: 3, ml: 0 } },
      { label: 'Gather data and test a hypothesis', desc: 'Measure before deciding anything', scores: { lowLevel: 0, arVr: 0, fullStack: 0, ml: 3 } }
    ]
  },
  {
    id: 9,
    type: 'standard',
    text: 'Picture four different work sessions happening right now. Which one would you want to keep sitting in on?',
    context: 'Answer honestly. There is no wrong choice.',
    options: [
      { label: 'A systems programming session', desc: 'Deep in registers and memory, tracing execution', scores: { lowLevel: 3, arVr: 0, fullStack: 0, ml: 0 } },
      { label: 'A VR prototyping session', desc: 'Testing interactions in a headset, iterating on feel', scores: { lowLevel: 0, arVr: 3, fullStack: 0, ml: 0 } },
      { label: 'A web app build session', desc: 'Wiring up a frontend to a live API', scores: { lowLevel: 0, arVr: 0, fullStack: 3, ml: 0 } },
      { label: 'A data science session', desc: 'Cleaning a dataset, training a first model', scores: { lowLevel: 0, arVr: 0, fullStack: 0, ml: 3 } }
    ]
  },
  {
    id: 10,
    type: 'standard',
    text: 'Last one. What kind of "done" feels the most satisfying?',
    context: '',
    options: [
      { label: 'It runs with zero wasted cycles', desc: 'Tight, correct, efficient', scores: { lowLevel: 3, arVr: 0, fullStack: 0, ml: 1 } },
      { label: 'It feels like being somewhere else', desc: 'Presence, immersion, wonder', scores: { lowLevel: 0, arVr: 3, fullStack: 0, ml: 0 } },
      { label: 'Someone else is actually using it', desc: 'Real people, real feedback', scores: { lowLevel: 0, arVr: 0, fullStack: 3, ml: 0 } },
      { label: 'It predicts something correctly', desc: 'The model actually generalises', scores: { lowLevel: 0, arVr: 0, fullStack: 0, ml: 3 } }
    ]
  }
];

/* --------------------------------------------------------------------------
   2. SCORING ENGINE
   -------------------------------------------------------------------------- */
const scores = { lowLevel: 0, arVr: 0, fullStack: 0, ml: 0 };
let streak = { category: null, count: 0 };
const STREAK_THRESHOLD = 3;
const STREAK_MULTIPLIER = 1.3;
const SPEED_THRESHOLD_PERCENT = 0.30;
const SPEED_MULTIPLIER = 1.15;

function recordAnswer(questionScores, answerTimeSeconds, perQuestionTimeSeconds) {
  const dominant = Object.entries(questionScores).sort((a, b) => b[1] - a[1])[0][0];

  if (dominant === streak.category) {
    streak.count++;
  } else {
    streak.category = dominant;
    streak.count = 1;
  }

  for (const [cat, val] of Object.entries(questionScores)) {
    let adjusted = val;

    if (streak.count >= STREAK_THRESHOLD && cat === streak.category) {
      adjusted *= STREAK_MULTIPLIER;
    }

    if (answerTimeSeconds < perQuestionTimeSeconds * SPEED_THRESHOLD_PERCENT) {
      adjusted *= SPEED_MULTIPLIER;
    }

    scores[cat] += adjusted;
  }
}

function getResult() {
  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
}

/* --------------------------------------------------------------------------
   3. QUIZ STATE
   -------------------------------------------------------------------------- */
const quizState = {
  currentIndex: 0,
  perQuestionTime: 0,
  questionStartedAt: 0,
  selectedPaceSeconds: null,
  answers: new Array(questions.length).fill(null) // stores selection per question, enables Back
};

const el = {
  timerScreen: document.getElementById('timer-screen'),
  reminder: document.getElementById('pace-reminder'),
  startBtn: document.getElementById('startBtn'),
  quizMain: document.getElementById('quiz-main'),
  progressFill: document.getElementById('progress-fill'),
  timerPill: document.getElementById('timer-pill'),
  questionWrap: document.getElementById('quiz-question'),
  counter: document.getElementById('question-counter'),
  text: document.getElementById('question-text'),
  context: document.getElementById('question-context'),
  body: document.getElementById('question-body'),
  backBtn: document.getElementById('backBtn'),
  nextBtn: document.getElementById('nextBtn')
};

/* --------------------------------------------------------------------------
   4. PACE SELECTION — a full page, not a modal. Pick a card, then Start.
   -------------------------------------------------------------------------- */
let selectionTimer = null;
let selectionAutoTimer = null;

function initPaceSelection() {
  document.querySelectorAll('.pace-card').forEach(card => {
    card.addEventListener('click', () => {
      clearTimeout(selectionTimer);
      clearTimeout(selectionAutoTimer);
      el.reminder.classList.remove('is-visible');

      document.querySelectorAll('.pace-card').forEach(c => c.classList.remove('is-selected'));
      card.classList.add('is-selected');
      quizState.selectedPaceSeconds = parseInt(card.dataset.seconds, 10);
      el.startBtn.disabled = false;
    });
  });

  el.startBtn.addEventListener('click', () => {
    if (quizState.selectedPaceSeconds) beginQuiz(quizState.selectedPaceSeconds);
  });

  // After 15s of no choice: nudge the student. After 10 more (25s total),
  // auto-select Standard and start, so nobody gets stuck on this screen.
  selectionTimer = setTimeout(() => {
    el.reminder.textContent = 'Pick a pace, or we will set one for you';
    el.reminder.classList.add('is-visible');

    selectionAutoTimer = setTimeout(() => {
      const standardCard = document.querySelector('.pace-card[data-pace="standard"]');
      standardCard.classList.add('is-flashing');
      beginQuiz(420);
    }, 10000);
  }, 15000);
}

function beginQuiz(seconds) {
  el.timerScreen.classList.add('hidden');
  el.quizMain.classList.remove('hidden');

  quizState.perQuestionTime = seconds / questions.length;
  timerHooks.onExpire = handleTimeExpired;
  startTimer(seconds);
  renderQuestion(0);
}

/* --------------------------------------------------------------------------
   5. QUESTION RENDERING
   -------------------------------------------------------------------------- */
function renderQuestion(index, direction) {
  const q = questions[index];

  // currentIndex only flips once the outgoing question's DOM is actually gone —
  // otherwise a click during the leave transition would still be able to hit
  // the old (but visually fading) option cards and commit its answer to
  // whatever index we've already moved on to.
  const doRender = () => {
    quizState.currentIndex = index;
    quizState.questionStartedAt = Date.now();

    el.counter.textContent = `${String(index + 1).padStart(2, '0')} / ${questions.length}`;
    el.text.textContent = q.text;
    el.context.textContent = q.context || '';
    el.body.innerHTML = '';

    if (q.type === 'standard') renderStandard(q);
    else if (q.type === 'hotspot') renderHotspot(q);
    else if (q.type === 'audio') renderAudio(q);
    else if (q.type === 'video') renderVideo(q);

    restoreSelectionState(index);
    updateProgress();
    updateNavState();

    el.questionWrap.style.pointerEvents = '';
    el.questionWrap.classList.remove('is-leaving');
    // Force reflow so the re-added class re-triggers the animation
    void el.questionWrap.offsetWidth;
    el.questionWrap.classList.add('is-entering');
  };

  if (direction) {
    el.questionWrap.classList.add('is-leaving');
    el.questionWrap.classList.remove('is-entering');
    el.questionWrap.style.pointerEvents = 'none';
    // Also guard the nav buttons against a rapid double-click firing a
    // second transition before this one has finished.
    el.backBtn.style.pointerEvents = 'none';
    el.nextBtn.disabled = true;
    setTimeout(doRender, 250);
  } else {
    doRender();
  }
}

function updateProgress() {
  const pct = (quizState.currentIndex / questions.length) * 100;
  el.progressFill.style.width = `${pct}%`;
}

function updateNavState() {
  el.backBtn.style.pointerEvents = '';
  el.backBtn.classList.toggle('is-hidden', quizState.currentIndex === 0);

  const hasAnswer = quizState.answers[quizState.currentIndex] !== null;
  el.nextBtn.disabled = !hasAnswer;

  const isLastQuestion = quizState.currentIndex === questions.length - 1;
  const isFrench = localStorage.getItem('drift-lang') === 'fr';
  if (isLastQuestion) {
    el.nextBtn.removeAttribute('data-i18n');
    el.nextBtn.textContent = isFrench ? 'Voir les résultats' : 'See results';
  } else {
    el.nextBtn.setAttribute('data-i18n', 'btnNext');
    el.nextBtn.textContent = isFrench ? 'Suivant' : 'Next';
  }
}

// After Back navigation, re-apply whatever was already chosen for this question
function restoreSelectionState(index) {
  const saved = quizState.answers[index];
  if (!saved) return;

  if (saved.optionEl) {
    const card = el.body.querySelector(`[data-option-index="${saved.optionIndex}"]`);
    if (card) markOptionSelected(card, saved.category);
  } else if (saved.quadrant) {
    const zone = el.body.querySelector(`[data-quadrant="${saved.quadrant}"]`);
    if (zone) selectHotspotZone(zone, saved.quadrant);
  }
}

/* ---- Standard option-card question (also reused as the shell for audio) ---- */
function renderStandard(q, container) {
  const grid = document.createElement('div');
  grid.className = 'option-grid';

  q.options.forEach((opt, i) => {
    const category = dominantCategory(opt.scores);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'option-card';
    card.dataset.optionIndex = String(i);
    card.style.setProperty('--dot-color', categoryColor(category));
    card.innerHTML = `
      <span class="option-select-dot" aria-hidden="true"></span>
      <span class="option-label">${opt.label}</span>
      <span class="option-desc">${opt.desc}</span>
      <span class="option-hint">Leans toward ${SPEC_LABELS[category]}</span>
    `;
    card.addEventListener('click', () => {
      markOptionSelected(card, category);
      commitAnswer({ scores: opt.scores, optionEl: true, optionIndex: i, category });
    });
    grid.appendChild(card);
  });

  (container || el.body).appendChild(grid);
}

function markOptionSelected(card, category) {
  card.parentElement.querySelectorAll('.option-card').forEach(c => c.classList.remove('is-selected'));
  card.classList.add('is-selected');
  card.style.setProperty('--dot-color', categoryColor(category));
}

function dominantCategory(scoreMap) {
  return Object.entries(scoreMap).sort((a, b) => b[1] - a[1])[0][0];
}

const CATEGORY_VAR_SUFFIX = { lowLevel: 'lowlevel', arVr: 'arvr', fullStack: 'fullstack', ml: 'ml' };

function categoryColor(category) {
  const suffix = CATEGORY_VAR_SUFFIX[category] || 'accent';
  return getComputedStyle(document.documentElement).getPropertyValue(`--color-${suffix}`).trim();
}

/* ---- Question 7: image hotspot ---- */
function renderHotspot(q) {
  const wrap = document.createElement('div');
  wrap.className = 'hotspot-image-wrap';
  wrap.innerHTML = `<img src="${q.compositeImg}" alt="Four workspace scenes: terminal, VR editor, code editor, notebook">`;

  Object.entries(q.zones).forEach(([key, zone]) => {
    const zoneEl = document.createElement('div');
    zoneEl.className = 'hotspot-zone';
    zoneEl.dataset.quadrant = key;
    zoneEl.innerHTML = `<span class="hotspot-zone-label">${zone.label}</span>`;
    zoneEl.style.setProperty('--dot-color', categoryColor(key));
    zoneEl.addEventListener('click', () => {
      selectHotspotZone(zoneEl, key);
      commitAnswer({
        scores: { lowLevel: 0, arVr: 0, fullStack: 0, ml: 0, [key]: 3 },
        quadrant: key,
        category: key
      });
    });
    wrap.appendChild(zoneEl);
  });

  el.body.appendChild(wrap);

  const helper = document.createElement('p');
  helper.className = 'hotspot-helper';
  helper.textContent = 'Click the workspace that draws you in';
  el.body.appendChild(helper);

  // Revealed only once a quadrant is picked, same as the standard-card hint
  const hint = document.createElement('p');
  hint.className = 'hotspot-hint';
  hint.id = 'hotspot-hint';
  el.body.appendChild(hint);
}

function selectHotspotZone(zoneEl, key) {
  const wrap = zoneEl.closest('.hotspot-image-wrap');
  wrap.classList.add('has-selection');
  wrap.querySelectorAll('.hotspot-zone').forEach(z => z.classList.remove('is-selected'));
  zoneEl.classList.add('is-selected');
  zoneEl.style.setProperty('--dot-color', categoryColor(key));

  const hint = document.getElementById('hotspot-hint');
  if (hint) {
    hint.textContent = `Leans toward ${SPEC_LABELS[key]}`;
    hint.style.setProperty('--dot-color', categoryColor(key));
    hint.classList.add('is-visible');
  }
}

/* Click-coordinate detection kept as a fallback / demonstration of the
   spec's quadrant math, in case zones are ever laid over a single image
   rather than four separately-clickable divs. */
function detectQuadrant(event, imageEl) {
  const rect = imageEl.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  if (x < 0.5 && y < 0.5) return 'lowLevel';
  if (x >= 0.5 && y < 0.5) return 'arVr';
  if (x < 0.5 && y >= 0.5) return 'fullStack';
  return 'ml';
}

/* ---- Question 8: audio prompt with custom controls ---- */
function renderAudio(q) {
  const player = document.createElement('div');
  player.className = 'audio-player';
  player.innerHTML = `
    <audio id="quiz-audio" src="${q.audioSrc}" preload="metadata"></audio>
    <div class="audio-controls">
      <button type="button" class="audio-btn play-btn" aria-label="Play"><span class="icon-play"></span></button>
      <div class="audio-progress-track"><div class="audio-progress-fill" id="audio-progress-fill"></div></div>
      <span class="audio-time" id="audio-time">0:00 / 0:00</span>
      <button type="button" class="audio-btn replay-btn" aria-label="Replay"><span class="icon-replay"></span></button>
    </div>
  `;
  el.body.appendChild(player);

  const audio = player.querySelector('#quiz-audio');
  const playBtn = player.querySelector('.play-btn');
  const replayBtn = player.querySelector('.replay-btn');
  const progressFill = player.querySelector('#audio-progress-fill');
  const timeDisplay = player.querySelector('#audio-time');

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  playBtn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  });

  audio.addEventListener('play', () => {
    playBtn.innerHTML = '<span class="icon-pause"><span></span><span></span></span>';
  });

  audio.addEventListener('pause', () => {
    playBtn.innerHTML = '<span class="icon-play"></span>';
  });

  replayBtn.addEventListener('click', () => {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  });

  audio.addEventListener('timeupdate', () => {
    const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    progressFill.style.width = `${pct}%`;
    timeDisplay.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
  });

  audio.addEventListener('loadedmetadata', () => {
    timeDisplay.textContent = `${formatTime(0)} / ${formatTime(audio.duration)}`;
  });

  // Standard 2x2 option grid sits below the audio player
  const gridWrap = document.createElement('div');
  gridWrap.style.marginTop = '24px';
  el.body.appendChild(gridWrap);
  renderStandard(q, gridWrap);
}

/* ---- Question 9: video scenario with timestamp pauses ---- */
function renderVideo(q) {
  const wrap = document.createElement('div');
  wrap.className = 'video-wrap';
  wrap.innerHTML = `
    <video id="quiz-video" src="${q.videoSrc}" preload="metadata" playsinline></video>
    <div class="video-controls">
      <button type="button" class="video-btn play-btn" aria-label="Play"><span class="icon-play"></span></button>
      <div class="video-scrub-track"><div class="video-scrub-fill" id="video-scrub-fill"></div></div>
      <span class="video-time" id="video-time">0:00 / 0:00</span>
    </div>
    <div class="video-overlay-question" id="video-overlay-question">
      <div class="video-overlay-question-card">
        <p id="video-overlay-prompt"></p>
        <div class="video-overlay-actions">
          <button type="button" class="btn-solid-nav choice-yes">Yes, this excites me</button>
          <button type="button" class="btn-outline choice-no">Not really</button>
        </div>
      </div>
    </div>
  `;
  el.body.appendChild(wrap);

  const video = wrap.querySelector('#quiz-video');
  const playBtn = wrap.querySelector('.play-btn');
  const scrubFill = wrap.querySelector('#video-scrub-fill');
  const timeDisplay = wrap.querySelector('#video-time');
  const overlay = wrap.querySelector('#video-overlay-question');
  const overlayPrompt = wrap.querySelector('#video-overlay-prompt');
  const yesBtn = wrap.querySelector('.choice-yes');
  const noBtn = wrap.querySelector('.choice-no');

  const paused = {};
  const videoScores = { lowLevel: 0, arVr: 0, fullStack: 0, ml: 0 };
  let activePausePoint = null;

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  playBtn.addEventListener('click', () => {
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  });

  video.addEventListener('play', () => {
    playBtn.innerHTML = '<span class="icon-pause"><span></span><span></span></span>';
  });

  video.addEventListener('pause', () => {
    playBtn.innerHTML = '<span class="icon-play"></span>';
  });

  video.addEventListener('timeupdate', () => {
    const pct = video.duration ? (video.currentTime / video.duration) * 100 : 0;
    scrubFill.style.width = `${pct}%`;
    timeDisplay.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;

    q.pausePoints.forEach(point => {
      if (!paused[point.t] && video.currentTime >= point.t && video.currentTime < point.t + 0.5) {
        video.pause();
        paused[point.t] = true;
        activePausePoint = point;
        overlayPrompt.textContent = point.prompt;
        overlay.classList.add('is-visible');
      }
    });
  });

  function answerOverlay(excited) {
    if (!activePausePoint) return;
    videoScores[activePausePoint.category] += excited ? 3 : 0;
    overlay.classList.remove('is-visible');
    activePausePoint = null;

    const allAnswered = q.pausePoints.every(p => paused[p.t]);
    if (allAnswered) {
      commitAnswer({ scores: videoScores, category: dominantCategory(videoScores) });
    } else {
      video.play().catch(() => {});
    }
  }

  yesBtn.addEventListener('click', () => answerOverlay(true));
  noBtn.addEventListener('click', () => answerOverlay(false));
}

/* --------------------------------------------------------------------------
   6. ANSWER COMMIT + NAVIGATION
   -------------------------------------------------------------------------- */
function commitAnswer(answer) {
  const index = quizState.currentIndex;
  const alreadyScored = quizState.answers[index] !== null;
  quizState.answers[index] = answer;
  el.nextBtn.disabled = false;

  if (alreadyScored) return; // changing a selection doesn't double-score it

  const answerTimeSeconds = (Date.now() - quizState.questionStartedAt) / 1000;
  recordAnswer(answer.scores, answerTimeSeconds, quizState.perQuestionTime);
}

el.backBtn.addEventListener('click', () => {
  if (quizState.currentIndex === 0) return;
  renderQuestion(quizState.currentIndex - 1, 'back');
});

el.nextBtn.addEventListener('click', () => {
  if (quizState.currentIndex === questions.length - 1) {
    finishQuiz();
    return;
  }
  renderQuestion(quizState.currentIndex + 1, 'forward');
});

/* --------------------------------------------------------------------------
   7. FINISH / TIMEOUT
   -------------------------------------------------------------------------- */
function finishQuiz() {
  stopTimer();
  el.progressFill.style.width = '100%';

  const result = {
    scores,
    winner: getResult(),
    answeredCount: quizState.answers.filter(Boolean).length,
    totalQuestions: questions.length
  };
  localStorage.setItem('driftResult', JSON.stringify(result));

  // A short earned-feeling pause before the results page, instead of an
  // instant redirect: "Calculating your profile..." with an animated bar.
  document.getElementById('timeout-overlay').classList.add('hidden');
  const loadingScreen = document.getElementById('loading-screen');
  const loadingBar = document.getElementById('loading-bar-fill');
  loadingScreen.classList.remove('hidden');

  requestAnimationFrame(() => {
    loadingBar.style.transition = 'width 2s linear';
    loadingBar.style.width = '100%';
  });

  setTimeout(() => {
    window.location.href = 'results.html';
  }, 2000);
}

function handleTimeExpired() {
  // timer.js already shows #timeout-overlay; wire its button once.
  const btn = document.getElementById('timeoutResultsBtn');
  btn.addEventListener('click', finishQuiz, { once: true });
}

/* --------------------------------------------------------------------------
   8. ACCOUNT GATE — must exist before pace selection (and therefore the
   evaluation) can begin. Reuses validation.js's REGEX/wireForm. There's no
   backend here, so this is a client-side stand-in for "logged in," not
   real authentication.
   -------------------------------------------------------------------------- */
function initEvaluationFlow() {
  const existingAccount = localStorage.getItem('driftAccount');

  if (existingAccount) {
    document.getElementById('account-gate').classList.add('hidden');
    document.getElementById('timer-screen').classList.remove('hidden');
    initPaceSelection();
  } else {
    wireAccountForm();
  }
}

function wireAccountForm() {
  const form = document.getElementById('account-form');
  const fields = [
    { input: document.getElementById('accName'), regexKey: 'name' },
    { input: document.getElementById('accStudentId'), regexKey: 'studentId' },
    { input: document.getElementById('accInstitutionalEmail'), regexKey: 'institutionalEmail' },
    { input: document.getElementById('accPersonalEmail'), regexKey: 'personalEmail' },
    { input: document.getElementById('accPhone'), regexKey: 'phone' },
    { input: document.getElementById('accPassword'), regexKey: 'password' }
  ];
  const selects = [document.getElementById('accProgrammeYear')];
  const submitBtn = document.getElementById('accountSubmitBtn');

  wireForm(form, fields, selects, submitBtn, () => {
    const account = {
      fullName: fields[0].input.value.trim(),
      studentId: fields[1].input.value.trim(),
      institutionalEmail: fields[2].input.value.trim(),
      personalEmail: fields[3].input.value.trim(),
      phone: fields[4].input.value.trim(),
      password: fields[5].input.value,
      programmeYear: selects[0].value
    };
    localStorage.setItem('driftAccount', JSON.stringify(account));

    document.getElementById('account-gate').classList.add('hidden');
    document.getElementById('timer-screen').classList.remove('hidden');
    initPaceSelection();
  });
}

/* --------------------------------------------------------------------------
   9. BOOTSTRAP
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', initEvaluationFlow);
