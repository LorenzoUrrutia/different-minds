// Dyslexia simulation: read a story, learn a code of made-up symbols for sounds,
// then read a second story with some words in that code. Nothing moves, there is
// no visible timer, and nothing is saved or sent.

// ---- The code: one symbol per sound. "sh" is the s symbol, then the k symbol. ----
const SYMBOLS = {
  // a wave over two dots
  s: '<path d="M3 11C6 3 10 3 12 9S18 15 21 7"/><circle class="dot" cx="8" cy="18" r="1.6"/><circle class="dot" cx="16" cy="18" r="1.6"/>',
  // a circle, half filled
  a: '<circle class="fill" cx="12" cy="12" r="8"/><path class="dot" d="M12 4a8 8 0 0 1 0 16z"/>',
  // a diamond over a line
  m: '<path class="fill" d="M12 2.500L19 9.500L12 16.500L5 9.500Z"/><path d="M6 21H18"/>',
  // a comb
  p: '<path class="fill" d="M3 4H21V10H3Z"/><path d="M4 10V20M8 10V20M12 10V20M16 10V20M20 10V20"/>',
  // a leaning drop
  i: '<path class="fill" d="M19 3C20 12 18 20 11 20C4 20 4 11 10 8C13 6.5 16 5.5 19 3Z"/>',
  // three circles, like a clover
  t: '<circle class="fill" cx="12" cy="7.5" r="4"/><circle class="fill" cx="7" cy="16" r="4"/><circle class="fill" cx="17" cy="16" r="4"/>',
  // steps
  o: '<path d="M3 20H8V15H13V10H18V5H21"/><circle class="dot" cx="6" cy="8" r="2"/>',
  // a bowl with two sticks in it
  k: '<path class="fill" d="M4 12H20C20 17 16.5 20.5 12 20.500S4 17 4 12Z"/><path d="M9 12L6 5M15 12L16 5"/><circle class="dot" cx="6" cy="4.5" r="1.5"/><circle class="dot" cx="16" cy="4.5" r="1.5"/>',
};
const KEY = [['s', 'sun'], ['a', 'apple'], ['m', 'moon'], ['p', 'pen'], ['i', 'igloo'], ['t', 'table'], ['o', 'octopus'], ['k', 'kite'], ['sh', 'shell']];

// Each coded word as its sounds.
const SOUNDS = {
  mat: ['m', 'a', 't'], tip: ['t', 'i', 'p'], shop: ['sh', 'o', 'p'],
  sam: ['s', 'a', 'm'], camp: ['k', 'a', 'm', 'p'], ship: ['sh', 'i', 'p'],
  mist: ['m', 'i', 's', 't'], top: ['t', 'o', 'p'], stop: ['s', 't', 'o', 'p'],
  map: ['m', 'a', 'p'], stamp: ['s', 't', 'a', 'm', 'p'],
};
const PRACTICE = ['mat', 'tip', 'shop'];

// ---- The stories. [Brackets] mark the coded words and never reach the page. ----
const STORIES = {
  full: {
    plain: 'Nina planted beans along the back fence in April. By June the rabbits had eaten all but one. She moved it to a pot on the kitchen windowsill and watered it every morning. In August it had two flowers, and her brother drew them on the calendar.',
    coded: '[Sam] left [camp] early to meet the [ship]. The harbor was quiet, and the boats were half hidden in the [mist]. At the [top] of the steps, [Sam] had to [stop] and check the [map]. But the coat pocket held only a [stamp]. The [map] was still at [camp].',
  },
  shorter: {
    plain: 'Nina planted beans in April. By June the rabbits had eaten all but one. She moved it to a pot on the windowsill.',
    coded: '[Sam] left [camp] early to meet the [ship]. At the harbor, the coat pocket held only a [stamp]. The [map] was still at [camp].',
  },
};
const QUESTIONS = {
  questions1: [
    { ask: 'What ate the beans?', choices: ['Rabbits', 'Birds', 'Snails'], answer: 'Rabbits' },
    { ask: 'Where did Nina put the last plant?', choices: ['On the windowsill', 'By the fence', 'On the porch'], answer: 'On the windowsill' },
  ],
  questions2: [
    { ask: 'Where was the map?', choices: ['In the coat pocket', 'At camp', 'On the ship'], answer: 'At camp' },
    { ask: 'What was in the coat pocket?', choices: ['A map', 'A ticket', 'A stamp'], answer: 'A stamp' },
  ],
};

const $ = (id) => document.getElementById(id);

// ---- State. Reading time counts only while a story is showing and not paused. ----
let paused = false;
let readingSince = null; // when the current stretch of reading began
const readingMs = { story1: 0, story2: 0 };
const picked = { questions1: [], questions2: [] };
let current = null;

function stopClock() {
  if (readingSince !== null) readingMs[current] += performance.now() - readingSince;
  readingSince = null;
}
function startClock() {
  if (current in readingMs) readingSince = performance.now();
}
function setPaused(on) {
  if (on === paused) return;
  paused = on;
  if (on) stopClock(); else startClock();
}

// ---- Drawing the code ----
function symbolsFor(sounds) {
  return sounds.join('').replace(/sh/g, 'sk').split('')
    .map((s) => `<svg class="sym" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${SYMBOLS[s]}</svg>`).join('');
}
// Screen readers get the separate sounds, never the word, so the listener blends them too.
function codedWord(word) {
  const sounds = SOUNDS[word.toLowerCase()];
  return `<span class="coded" role="img" aria-label="sounds: ${sounds.join(', ')}">${symbolsFor(sounds)}</span>`;
}
function storyHtml(text) {
  // Punctuation stays on the same line as its coded word.
  return text.replace(/\[(\w+)\]([.,]?)/g, (m, word, end) => `<span class="coded-group">${codedWord(word)}${end}</span>`);
}

function drawKey() {
  const items = KEY.map(([sound, word]) =>
    `<li>${symbolsFor([sound])}<span><b>${sound}</b><span class="visually-hidden"> as in</span> ${word}</span></li>`).join('');
  document.querySelectorAll('.key').forEach((k) => { k.innerHTML = items; });
}

function drawPractice() {
  $('practice').innerHTML = PRACTICE.map((word, i) =>
    `<li>${codedWord(word)}<button type="button" class="btn btn--soft" data-word="${i}">Show answer ${i + 1}</button><span class="answer" role="status"></span></li>`).join('');
  $('practice').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-word]');
    if (!btn || btn.getAttribute('aria-disabled')) return;
    btn.setAttribute('aria-disabled', 'true'); // keeps focus, unlike disabled
    btn.nextElementSibling.textContent = `The word is ${PRACTICE[btn.dataset.word]}.`;
  });
}

// ---- Questions ----
function drawQuestions(id) {
  const form = $(id).querySelector('form');
  form.innerHTML = QUESTIONS[id].map((q, i) => `
    <fieldset class="question" aria-describedby="${id}-${i}-error">
      <legend>${q.ask}</legend>
      ${q.choices.map((c) => `<label><input type="radio" name="${id}-${i}" value="${c}"> ${c}</label>`).join('')}
      <p class="error" id="${id}-${i}-error"></p>
    </fieldset>`).join('') + '<button class="btn">Continue</button>';
  form.addEventListener('change', (e) => {
    e.target.closest('fieldset').querySelector('.error').textContent = '';
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const sets = Array.from(form.querySelectorAll('fieldset'));
    const missing = sets.filter((f) => !f.querySelector(':checked'));
    missing.forEach((f) => { f.querySelector('.error').textContent = 'Choose an answer to this question to continue.'; });
    if (missing.length) { missing[0].querySelector('input').focus(); return; }
    picked[id] = sets.map((f) => f.querySelector(':checked').value);
    show(form.dataset.next);
  });
}

// ---- Results: times and answers in words, no score ----
function inWords(ms) {
  const total = Math.max(1, Math.round(ms / 1000));
  const min = Math.floor(total / 60);
  const sec = total % 60;
  const part = (n, unit) => (n ? `${n} ${unit}${n === 1 ? '' : 's'}` : '');
  return [part(min, 'minute'), part(sec, 'second')].filter(Boolean).join(' ');
}
function drawResults() {
  $('resultCols').innerHTML = [['Ordinary story', 'story1', 'questions1'], ['Coded story', 'story2', 'questions2']]
    .map(([name, story, id]) => `<div class="result-col"><h3>${name}</h3>
      <p>Reading time: ${inWords(readingMs[story])}</p>
      <dl>${QUESTIONS[id].map((q, i) => `<dt>${q.ask}</dt><dd>You chose: ${picked[id][i]}</dd><dd>Answer: ${q.answer}</dd>`).join('')}</dl></div>`).join('');
}

// ---- Moving between screens ----
let screenChangedAt = 0;
function show(id) {
  stopClock();
  screenChangedAt = performance.now();
  current = id;
  const finished = id === 'results' || id === 'reflection';
  document.querySelectorAll('.screen').forEach((s) => { s.hidden = s.id !== id; });
  $('screens').hidden = id === 'reflection';
  $('simBar').hidden = finished;
  $('reflection').hidden = !finished;
  if (id === 'results') drawResults();
  const heading = $(`${id}-h`);
  heading.focus({ preventScroll: true });
  (heading.previousElementSibling || heading).scrollIntoView({ block: 'start' });
  startClock();
}

function begin(calm, choice) {
  if (choice === 'skip') { show('reflection'); return; }
  const story = STORIES[calm ? 'shorter' : 'full'];
  $('plainStory').textContent = story.plain;
  $('codedStory').innerHTML = storyHtml(story.coded);
  show('story1');
}

// ---- Setup ----
drawKey();
drawPractice();
drawQuestions('questions1');
drawQuestions('questions2');
document.querySelectorAll('button[data-next]').forEach((b) => b.addEventListener('click', () => show(b.dataset.next)));
$('skipBtn').addEventListener('click', () => show('reflection'));
$('againBtn').addEventListener('click', () => window.location.reload());

// A double-click that changes the screen would also press whatever lands under the
// pointer next, such as Skip. Ignore a second click in the same spot right after a change.
let lastClick = { x: 0, y: 0, at: -Infinity };
function ignoreRepeat(e) {
  const repeat = performance.now() - lastClick.at < 400
    && Math.hypot(e.clientX - lastClick.x, e.clientY - lastClick.y) < 20;
  if (repeat && screenChangedAt >= lastClick.at) { e.preventDefault(); e.stopPropagation(); }
}
document.addEventListener('mousedown', ignoreRepeat, true); // keeps focus on the new heading
document.addEventListener('click', (e) => {
  if (!e.detail) return; // pressed with the keyboard or a screen reader
  ignoreRepeat(e);
  lastClick = { x: e.clientX, y: e.clientY, at: performance.now() };
}, true);

// Esc first closes the phone menu if it's open there, and pauses only on the next press.
let escClosedMenu = false;
document.addEventListener('keydown', (e) => {
  escClosedMenu = !!e.target.closest('.topnav') && !!document.querySelector('.menu-btn[aria-expanded="true"]');
}, true);

SimSafety.init({
  name: 'Dyslexia',
  bodyHtml: `
    <p>You'll read a short story in ordinary letters and answer two questions. Then you'll learn eight made-up symbols that stand for sounds, and read a second story with some words written in them. The second story is meant to feel hard.</p>
    <p>This is an approximation. The symbols aren't meant to show what people with dyslexia see.</p>
    <p>You can stop or skip ahead at any time. Press <kbd>Esc</kbd> to pause or leave, or use the buttons under each part.</p>
    <p>The Shorter version is the calmer choice, with stories about half as long. Neither version has a time limit, and nothing moves.${
      SimSafety.reducedMotion ? ' Your device is set to reduce motion, so the Shorter version comes first here.' : ''
    }</p>`,
  actions: [
    { choice: 'standard', label: 'Start the Full version' },
    { choice: 'calm', label: 'Start the Shorter version', calm: true },
    { choice: 'skip', label: 'Skip to the reflection' },
  ],
  start: begin,
  pause: () => setPaused(true),
  resume: () => setPaused(false),
  isPaused: () => paused,
  onEscape: () => escClosedMenu,
});
// Safari doesn't focus a clicked button, so focus would have nowhere to return to on Resume.
$('pauseBtn').addEventListener('click', () => { $('pauseBtn').focus(); SimSafety.openPauseMenu(); });
