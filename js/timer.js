/* ==========================================================================
   DRIFT — Timer System
   Countdown timer for the quiz: setInterval-driven ticking, warning/critical
   visual states, and a timeout hook that quiz.js supplies. Kept generic so
   quiz.js owns what "expired" and "locked" actually do to the question UI.
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. STATE
   -------------------------------------------------------------------------- */
const timer = {
  total: 0,
  remaining: 0,
  endTimestamp: 0,
  intervalId: null
};

// quiz.js assigns these before calling startTimer() so the timer module
// never has to know about question rendering or scoring internals.
const timerHooks = {
  onExpire: () => {}
};

/* --------------------------------------------------------------------------
   2. CORE COUNTDOWN — driven off a real end-timestamp (not a plain
   decrementing counter) so a resumed quiz can compute "how much time is
   actually left" from wall-clock time, including time spent away from the
   tab entirely.
   -------------------------------------------------------------------------- */
function startTimer(seconds) {
  beginCountdown(Date.now() + seconds * 1000, seconds);
}

// Restarts the countdown against a previously-saved end-timestamp, e.g. after
// a page reload mid-quiz. If time already ran out while the page was closed,
// this expires immediately instead of silently resuming a dead timer.
function resumeTimer(endTimestamp, totalSeconds) {
  beginCountdown(endTimestamp, totalSeconds);
}

function beginCountdown(endTimestamp, totalSeconds) {
  const timerEl = document.getElementById('timer-pill');

  timer.total = totalSeconds;
  timer.endTimestamp = endTimestamp;
  timerEl.classList.remove('timer-warning', 'timer-critical', 'timer-expired');
  clearInterval(timer.intervalId);

  function tick() {
    timer.remaining = Math.max(0, Math.ceil((timer.endTimestamp - Date.now()) / 1000));
    updateTimerDisplay();

    // Warning threshold: last 25% of total time
    if (timer.remaining <= timer.total * 0.25) {
      timerEl.classList.add('timer-warning');
    }

    // Critical threshold: last 60 seconds
    if (timer.remaining <= 60) {
      timerEl.classList.add('timer-critical');
    }

    if (timer.remaining <= 0) {
      clearInterval(timer.intervalId);
      timerEl.classList.add('timer-expired');
      lockQuiz();
      showTimeoutOverlay();
      timerHooks.onExpire();
    }
  }

  tick();
  timer.intervalId = setInterval(tick, 1000);
}

function updateTimerDisplay() {
  const timerText = document.getElementById('timer-text');
  const min = Math.floor(Math.max(timer.remaining, 0) / 60);
  const sec = Math.max(timer.remaining, 0) % 60;
  timerText.textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

/* --------------------------------------------------------------------------
   3. TIMEOUT HANDLING
   -------------------------------------------------------------------------- */
function lockQuiz() {
  document.querySelectorAll('.option-card, .hotspot-zone, .audio-btn, .video-btn, .btn-outline, .btn-solid-nav').forEach(el => {
    el.style.pointerEvents = 'none';
    el.style.opacity = '0.5';
  });
}

function showTimeoutOverlay() {
  document.getElementById('timeout-overlay').classList.remove('hidden');
}

function stopTimer() {
  clearInterval(timer.intervalId);
}
