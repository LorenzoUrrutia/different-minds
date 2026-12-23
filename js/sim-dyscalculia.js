let paused = false;
let intensity = 'mild'; // mild | medium | high
let currentTaskIndex = 0;
let animationTimerId = null;

const totalTasks = 2;
const totalSymbolRounds = 3;
const totalQuantityRounds = 3;
const taskDurationHint = 'Take your time. The full simulation usually takes about 2–3 minutes.';

const intensityMap = {
  mild: { tickMs: 260, amp: 1.2, chance: 0.06 },
  medium: { tickMs: 180, amp: 2.1, chance: 0.11 },
  high: { tickMs: 120, amp: 3.2, chance: 0.17 }
};

let simTaskAreaEl;
let reflectionEl;
let screensEl; // the task and its control bar
let pauseBtnEl;
let resetBtnEl;
let intensitySelectEl;
let symbolRoundIndex = 1;
let quantityRoundIndex = 1;

// Seizure-safety cap: the operator may swap at most 3 times per second
// (WCAG 2.3.1). In the calmer version (js/sim-safety.js) at most 2 per second.
const MIN_SWAP_GAP_MS = 340;
const CALM_MIN_SWAP_GAP_MS = 500;
// Calmer version: the same effects, updated less often.
const CALM_MIN_TICK_MS = 700;
let lastSwapAt = -Infinity;

function isCalm() {
  return !!(window.SimSafety && window.SimSafety.calm);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function randBetween(min, max) {
  return min + Math.random() * (max - min);
}

function toRoman(value) {
  const numerals = [
    ['M', 1000], ['CM', 900], ['D', 500], ['CD', 400],
    ['C', 100], ['XC', 90], ['L', 50], ['XL', 40],
    ['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1]
  ];

  let remaining = Math.max(1, Math.floor(value));
  let output = '';

  numerals.forEach(([symbol, amount]) => {
    while (remaining >= amount) {
      output += symbol;
      remaining -= amount;
    }
  });

  return output;
}

function evaluateExpression(left, right, op) {
  if (op === '+') return left + right;
  if (op === '-') return left - right;
  return left * right;
}

function buildAnswerChoices(correctValue) {
  const choices = new Set([correctValue]);
  const deltas = [-8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8];

  while (choices.size < 3) {
    const delta = deltas[Math.floor(Math.random() * deltas.length)];
    const candidate = correctValue + delta;
    if (candidate > 0) choices.add(candidate);
  }

  return Array.from(choices).sort(() => Math.random() - 0.5);
}

function clearTaskEffects() {
  const unstableEls = simTaskAreaEl.querySelectorAll('.unstable-number, .unstable-expression, .unstable-dots, .number-line-shell, .line-marker, .dot');
  unstableEls.forEach((el) => {
    el.style.transform = '';
    el.style.filter = '';
    el.style.opacity = '';
    el.style.gap = '';
  });
  const ticks = simTaskAreaEl.querySelectorAll('.number-line-tick');
  ticks.forEach((tick) => {
    tick.style.opacity = '';
  });
}

function updatePauseUI() {
  if (!pauseBtnEl) return;
  pauseBtnEl.textContent = paused ? 'Resume' : 'Pause';
}

function setPaused(nextPaused) {
  paused = !!nextPaused;
  updatePauseUI();
  if (paused) {
    clearTaskEffects();
  }
}

function setIntensity(level) {
  if (!intensityMap[level]) return;
  intensity = level;
  restartAnimationLoop();
}

function resetSimulation() {
  currentTaskIndex = 0;
  symbolRoundIndex = 1;
  quantityRoundIndex = 1;
  paused = false;
  updatePauseUI();
  renderTask();
  restartAnimationLoop();
}

function advanceSymbolRound() {
  if (symbolRoundIndex < totalSymbolRounds) {
    symbolRoundIndex += 1;
    renderSymbolInstabilityTask();
    focusTask();
    return;
  }
  nextTask();
}

function nextTask() {
  currentTaskIndex += 1;
  if (currentTaskIndex >= totalTasks) {
    showReflection();
    return;
  }
  renderTask();
  focusTask();
}

function advanceQuantityRound() {
  if (quantityRoundIndex < totalQuantityRounds) {
    quantityRoundIndex += 1;
    renderQuantityMatchingTask();
    focusTask();
    return;
  }
  nextTask();
}

// The pressed button is gone after a change, so keyboard focus moves to the new
// heading. The page scrolls only if that heading is out of view.
function focusTask() {
  const heading = simTaskAreaEl.querySelector('h2');
  heading.focus({ preventScroll: true });
  const box = heading.getBoundingClientRect();
  if (box.top < 0 || box.bottom > window.innerHeight) heading.parentElement.scrollIntoView({ block: 'start' });
}

// The end: every effect stops for good. The simulation stays paused, so closing
// the pause menu with Resume starts nothing.
let endedAt = -Infinity;
function showReflection() {
  if (!simTaskAreaEl || !reflectionEl) return;

  setPaused(true);
  if (animationTimerId) {
    clearInterval(animationTimerId);
    animationTimerId = null;
  }
  simTaskAreaEl.innerHTML = '';
  screensEl.hidden = true;
  reflectionEl.hidden = false;
  endedAt = performance.now();
  const heading = document.getElementById('reflection-h');
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: 'start' });
}

function renderTask() {
  if (!simTaskAreaEl) return;
  if (reflectionEl) reflectionEl.hidden = true;

  switch (currentTaskIndex) {
    case 0:
      renderSymbolInstabilityTask();
      break;
    case 1:
      renderQuantityMatchingTask();
      break;
    default:
      showReflection();
  }
}

function renderNumberComparisonTask() {
  const pair = [7, 9];
  simTaskAreaEl.innerHTML = `
    <div class="dyscalc-task-card" data-task="compare">
      <h3>Number Comparison</h3>
      <p>Which number is larger?</p>
      <div class="compare-row">
        <button type="button" class="dyscalc-option-btn unstable-number" data-value="${pair[0]}">${pair[0]}</button>
        <button type="button" class="dyscalc-option-btn unstable-number" data-value="${pair[1]}">${pair[1]}</button>
      </div>
      <p class="task-feedback" id="taskFeedback">Select one option.</p>
      <button type="button" class="cta-button" id="nextTaskBtn" disabled>Next Task</button>
    </div>
  `;

  const buttons = simTaskAreaEl.querySelectorAll('.dyscalc-option-btn');
  const feedback = document.getElementById('taskFeedback');
  const nextBtn = document.getElementById('nextTaskBtn');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      const chosen = Number(btn.dataset.value);
      const isCorrect = chosen === Math.max(...pair);
      if (feedback) {
        feedback.textContent = isCorrect
          ? 'You picked the larger number.'
          : 'This choice is understandable under instability. Review and continue when ready.';
      }
      if (nextBtn) nextBtn.disabled = false;
    });
  });

  if (nextBtn) nextBtn.addEventListener('click', nextTask);
}

function renderSymbolInstabilityTask() {
  const operatorPool = [
    { symbol: '+', label: 'Addition (+)' },
    { symbol: '-', label: 'Subtraction (-)' },
    { symbol: '×', label: 'Multiplication (×)' }
  ];
  const intendedOp = operatorPool[Math.floor(Math.random() * operatorPool.length)].symbol;

  let leftNum;
  let rightNum;

  if (intendedOp === '-') {
    leftNum = Math.floor(randBetween(12, 29));
    rightNum = Math.floor(randBetween(3, 12));
  } else if (intendedOp === '×') {
    leftNum = Math.floor(randBetween(3, 10));
    rightNum = Math.floor(randBetween(2, 7));
  } else {
    leftNum = Math.floor(randBetween(5, 23));
    rightNum = Math.floor(randBetween(3, 16));
  }

  const correctAnswer = evaluateExpression(leftNum, rightNum, intendedOp);
  const answerChoices = buildAnswerChoices(correctAnswer);
  const leftDisplay = toRoman(leftNum);
  const rightDisplay = toRoman(rightNum);

  simTaskAreaEl.innerHTML = `
    <div class="dyscalc-task-card sim-task" data-task="symbol">
      <h2 tabindex="-1">Changing Symbols</h2>
      <p><strong>Round ${symbolRoundIndex} of ${totalSymbolRounds}</strong></p>
      <p>Solve the problem. The math symbol may change for a moment, then change back. Use the original symbol, the one you see most of the time.</p>
      <div class="symbol-expression unstable-expression" aria-live="polite">
        <span>${leftDisplay}</span>
        <span id="operatorEl" class="operator" data-original="${intendedOp}">${intendedOp}</span>
        <span>${rightDisplay}</span>
      </div>
      <div class="symbol-options options options--row">
        ${answerChoices.map((value) => `<button type="button" class="option dyscalc-option-btn" aria-pressed="false" data-answer="${value}">${toRoman(value)}</button>`).join('')}
      </div>
      <p class="task-feedback" id="taskFeedback">Pick the right answer.</p>
      <button type="button" class="btn" id="nextTaskBtn" aria-disabled="true">${symbolRoundIndex < totalSymbolRounds ? 'Next Round' : 'Next Task'}</button>
    </div>
  `;

  const buttons = simTaskAreaEl.querySelectorAll('.dyscalc-option-btn');
  const feedback = document.getElementById('taskFeedback');
  const nextBtn = document.getElementById('nextTaskBtn');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      markSelected(buttons, btn);
      const selectedAnswer = Number(btn.dataset.answer);
      const isCorrect = selectedAnswer === correctAnswer;
      if (feedback) {
        feedback.textContent = isCorrect
          ? `Correct. ${leftDisplay} ${intendedOp} ${rightDisplay} = ${toRoman(correctAnswer)}.`
          : 'Not quite. Use the original symbol, the one you see most of the time.';
      }

      if (nextBtn) setNextEnabled(nextBtn, isCorrect);
    });
  });

  if (nextBtn) onNext(nextBtn, advanceSymbolRound);
}

function markSelected(buttons, chosen) {
  buttons.forEach((b) => {
    b.classList.toggle('selected', b === chosen);
    b.setAttribute('aria-pressed', String(b === chosen));
  });
}

// aria-disabled looks disabled and keeps keyboard focus; its clicks are ignored below.
function setNextEnabled(btn, enabled) {
  if (enabled) btn.removeAttribute('aria-disabled');
  else btn.setAttribute('aria-disabled', 'true');
}
function onNext(btn, advance) {
  btn.addEventListener('click', () => {
    if (!btn.hasAttribute('aria-disabled')) advance();
  });
}

function createDotGroup(count) {
  const group = document.createElement('button');
  group.type = 'button';
  group.className = 'option dot-group unstable-dots';
  group.setAttribute('aria-pressed', 'false');
  group.dataset.count = String(count);
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement('span');
    dot.className = 'dot';
    group.appendChild(dot);
  }
  return group;
}

function buildQuantityOptions() {
  const highestAdjusted = Math.floor(randBetween(6, 14));
  const targetAdjustedValues = [highestAdjusted, highestAdjusted - 1, highestAdjusted - 1];

  const options = targetAdjustedValues.map((adjusted) => {
    const sign = Math.random() < 0.5 ? 1 : -1;
    const maxMagnitude = sign > 0 ? Math.max(1, adjusted - 1) : 6;
    const magnitude = Math.floor(randBetween(1, Math.min(6, maxMagnitude) + 1));
    const baseCount = adjusted - (sign * magnitude);

    return {
      baseCount,
      sign,
      magnitude,
      adjusted
    };
  });

  return options.sort(() => Math.random() - 0.5);
}

function renderQuantityMatchingTask() {
  const options = buildQuantityOptions();
  const greatest = Math.max(...options.map((o) => o.adjusted));

  simTaskAreaEl.innerHTML = `
    <div class="dyscalc-task-card sim-task" data-task="quantity">
      <h2 tabindex="-1">Quantity Matching</h2>
      <p><strong>Round ${quantityRoundIndex} of ${totalQuantityRounds}</strong></p>
      <p>Count the dots in each box. Then add or subtract the Roman numeral. Pick the box with the highest total.</p>
      <div class="dot-groups options options--row" id="dotGroups"></div>
      <p class="task-feedback" id="taskFeedback">Pick a box.</p>
      <button type="button" class="btn" id="nextTaskBtn" aria-disabled="true">${quantityRoundIndex < totalQuantityRounds ? 'Next Round' : 'Finish Simulation'}</button>
    </div>
  `;

  const groupsEl = document.getElementById('dotGroups');
  const feedback = document.getElementById('taskFeedback');
  const nextBtn = document.getElementById('nextTaskBtn');
  if (!groupsEl) return;

  const groups = options.map((option) => {
    const group = createDotGroup(option.baseCount);
    group.dataset.adjusted = String(option.adjusted);

    const modifier = document.createElement('div');
    modifier.className = 'dot-group-modifier';
    const symbol = option.sign > 0 ? '+' : '−';
    modifier.innerHTML = `<span class="modifier-sign">${symbol}</span><span class="modifier-roman">${toRoman(option.magnitude)}</span>`;
    group.appendChild(modifier);
    // Screen readers can't count the dots, so say the same thing in words: "9 dots, minus IV".
    group.setAttribute('aria-label', `${option.baseCount} ${option.baseCount === 1 ? 'dot' : 'dots'}, ${option.sign > 0 ? 'plus' : 'minus'} ${toRoman(option.magnitude)}`);

    return group;
  });

  groups.forEach((group) => groupsEl.appendChild(group));

  groups.forEach((group) => {
    group.addEventListener('click', () => {
      markSelected(groups, group);
      const selectedTotal = Number(group.dataset.adjusted);
      const isCorrect = selectedTotal === greatest;
      if (feedback) {
        feedback.textContent = isCorrect
          ? 'Correct. That box has the highest total.'
          : 'Not quite. Count the dots in each box again. Then add or subtract the Roman numeral.';
      }
      if (nextBtn) setNextEnabled(nextBtn, isCorrect);
    });
  });

  if (nextBtn) onNext(nextBtn, advanceQuantityRound);
}

function applyDistortionEffects() {
  if (paused || !simTaskAreaEl) return;

  const settings = intensityMap[intensity] || intensityMap.mild;
  const amp = settings.amp;
  const chance = settings.chance;
  const taskName = simTaskAreaEl.querySelector('.dyscalc-task-card')?.dataset.task;

  if (taskName === 'compare') {
    const nums = simTaskAreaEl.querySelectorAll('.unstable-number');
    nums.forEach((num) => {
      const x = randBetween(-amp, amp);
      const y = randBetween(-amp * 0.6, amp * 0.6);
      const scale = randBetween(0.98, 1.04);
      const blur = randBetween(0, amp * 0.25);
      const fade = randBetween(0.86, 1);
      num.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      num.style.filter = `blur(${blur}px)`;
      num.style.opacity = `${fade}`;
    });
  }

  if (taskName === 'symbol') {
    const operatorEl = document.getElementById('operatorEl');

    const now = performance.now();
    const minGap = isCalm() ? CALM_MIN_SWAP_GAP_MS : MIN_SWAP_GAP_MS;
    if (operatorEl && now - lastSwapAt >= minGap && Math.random() < chance) {
      lastSwapAt = now;
      const original = operatorEl.dataset.original || '+';
      const alternatives = ['+', '-', '×'].filter((symbol) => symbol !== original);
      operatorEl.textContent = alternatives[Math.floor(Math.random() * alternatives.length)];
      operatorEl.style.opacity = '0.88';
      setTimeout(() => {
        operatorEl.textContent = original;
        operatorEl.style.opacity = '1';
      }, clamp(130 + amp * 20, 130, 230));
    }
  }

  if (taskName === 'quantity') {
    const groups = simTaskAreaEl.querySelectorAll('.unstable-dots');
    groups.forEach((group) => {
      group.style.transform = `translate(${randBetween(-amp * 1.6, amp * 1.6)}px, ${randBetween(-amp * 0.9, amp * 0.9)}px)`;
      group.style.gap = `${randBetween(5, 8 + amp)}px`;
      group.style.opacity = `${randBetween(0.9, 1)}`;

      const dots = group.querySelectorAll('.dot');
      dots.forEach((dot) => {
        dot.style.transform = `translate(${randBetween(-amp * 0.45, amp * 0.45)}px, ${randBetween(-amp * 0.45, amp * 0.45)}px)`;
      });
    });
  }

}

function restartAnimationLoop() {
  if (animationTimerId) {
    clearInterval(animationTimerId);
    animationTimerId = null;
  }
  const baseTickMs = (intensityMap[intensity] || intensityMap.mild).tickMs;
  const tickMs = isCalm() ? Math.max(CALM_MIN_TICK_MS, baseTickMs) : baseTickMs;
  animationTimerId = setInterval(applyDistortionEffects, tickMs);
}

function setupControls() {
  pauseBtnEl = document.getElementById('pauseBtn');
  resetBtnEl = document.getElementById('resetBtn');
  intensitySelectEl = document.getElementById('intensitySelect');

  if (pauseBtnEl) {
    pauseBtnEl.addEventListener('click', () => {
      setPaused(!paused);
    });
  }

  if (resetBtnEl) {
    resetBtnEl.addEventListener('click', resetSimulation);
  }

  if (intensitySelectEl) {
    intensitySelectEl.value = intensity;
    intensitySelectEl.addEventListener('change', (event) => {
      setIntensity(event.target.value);
    });
  }
}

// Runs once the student presses Start on the warning card.
function setup() {
  simTaskAreaEl = document.getElementById('simTaskArea');
  reflectionEl = document.getElementById('reflectionCard');
  screensEl = document.getElementById('screens');

  setupControls();
  screensEl.hidden = false;
  renderTask();
  restartAnimationLoop();
  updatePauseUI();

  // The task goes to the top of the window, so all of it and its controls are in view.
  const heading = simTaskAreaEl.querySelector('h2');
  heading.focus({ preventScroll: true });
  heading.parentElement.scrollIntoView({ block: 'start' });
}

document.getElementById('againBtn').addEventListener('click', () => window.location.reload());

// The second click of a double-click on Finish Simulation would press whatever
// link the reflection puts under the pointer. Ignore it.
document.addEventListener('click', (e) => {
  if (e.detail > 1 && performance.now() - endedAt < 400) { e.preventDefault(); e.stopPropagation(); }
}, true);

// Esc first closes the phone menu if it's open there, and pauses only on the next press.
let escClosedMenu = false;
document.addEventListener('keydown', (e) => {
  escClosedMenu = !!e.target.closest('.topnav') && !!document.querySelector('.menu-btn[aria-expanded="true"]');
}, true);

SimSafety.init({
  name: 'Dyscalculia',
  warningPoints: [
    'Show math problems written in Roman numerals.',
    'Make the math symbol briefly change to a different one (never more than 3 times a second).',
    'Make groups of dots drift and spread apart while you count them.',
  ],
  start: () => setup(),
  pause: () => setPaused(true),
  resume: () => setPaused(false),
  isPaused: () => paused,
  onEscape: () => escClosedMenu,
});
