// ADHD Classroom Task Simulation
// State variables
let hasStarted = false;
let currentQuestionIndex = 0;
let advanceTimerId = null; // the short wait between an answer and the next question
let paused = false;
let intensity = 'mild';
let distractionEnabled = false;
let isAdvancingQuestion = false;
let endHeading = 'reflection-h'; // the heading that gets focus at the end
let finished = false; // true once the reflection shows; nothing may start again after that
let chosen = []; // the answer pressed for each question; kept only in this page, never saved
let refocusQuestion = false; // the pressed answer disappeared while a dialog was open

// DOM elements
let questionTextEl;
let answerButtonsEl;
let resetBtnEl;
let pauseBtnEl;
let intensitySelectEl;
let toastLayerEl;
let interruptOverlayEl;
let interruptTextEl;
let dismissInterruptBtnEl;
let ambientAudioEl;
let simHudEl;
let screensEl;
let reflectionEl;

// Distraction scheduler
let toastIntervalId = null;
let nextToastTime = 0;
let nextInterruptTime = 0;
let toastIdCounter = 0;
let activeToasts = [];
const MAX_TOASTS = 3;

// Toast messages pool
const toastMessages = [
  "Group chat: Are we sitting together at lunch?",
  "Reminder: Math homework due tonight",
  "Class website: New assignment posted",
  "Text from Mom: What time is practice over?",
  "Team chat: Link to the vocab flashcards",
  "School app: Bus route delayed 10 minutes",
  "Coach: Practice starts 30 min earlier today",
  "Friend: Can you send me yesterday's notes?",
  "Calendar: Science test tomorrow",
  "Student portal: Grade posted in English",
  "Reminder: Bring signed permission slip",
  "Group project chat: Who is doing slide 4?",
  "Notification: Yearbook order deadline Friday",
  "Text from Dad: I'm here for pickup",
  "Club chat: Meeting after school in Room 203",
  "New photo message from a friend"
];

// Interruption messages pool
const interruptMessages = [
  "Your phone keeps buzzing in your backpack.",
  "You remember you forgot your PE clothes.",
  "Your friend whispers and tries to get your attention.",
  "The hallway gets loud during passing period.",
  "You suddenly remember a quiz in your next class.",
  "An announcement comes over the classroom speaker.",
  "Someone nearby drops a water bottle loudly.",
  "You start thinking about lunch plans with friends.",
  "You realize your assignment might be in your locker.",
  "A classmate taps your desk to ask a question."
];

// Hardcoded questions (no randomization yet)
const questions = [
  {
    question: "Birk lives in an orange tractor on the coast of Chile. On Monday, Birk shovels sand in his tractor for 15 hours. That day, Birk has 2 eggs for breakfast, 4 tacos and 2 apples for lunch, and a salad for dinner. Birk works for the same number of hours on Tuesday, but eats a different set of meals. He has cereal for breakfast, 5 sandwiches and 3 bananas for lunch, and pasta for dinner. Birk works 15 hours each day for the rest of the week. The food Birk eats on Monday is the same food he eats on Wednesday and Friday, and the food Birk eats on Tuesday is the same food he eats on Thursday. From Monday through Friday, how many pieces of fruit does Birk eat?",
    answers: ["10", "12", "11", "9"],
    correct: "12",
    ask: "How many pieces of fruit does Birk eat from Monday through Friday?",
    why: "He eats 2 apples on each of three days and 3 bananas on each of two days. 6 + 6 = 12."
  },  
  {
  question: "Every day after school, Jordan does the same three activities, but the order can change. On Monday, Jordan studies, then plays video games, then eats dinner. On Tuesday, Jordan plays video games, then eats dinner, then studies. On Wednesday, Jordan follows the same order as on Monday. On Thursday, Jordan follows the same order as on Tuesday. On Friday, Jordan studies first and eats dinner last. Which activity does Jordan do right before eating dinner on Wednesday?",
  answers: ["Studying", "Playing video games", "Going to bed", "Watching TV"],
  correct: "Playing video games",
  ask: "Which activity does Jordan do right before eating dinner on Wednesday?",
  why: "Wednesday follows Monday's order: study, play video games, eat dinner."
  },
  {
  question: "Lena has three pets: a dog, a cat, and a fish. On Monday, she feeds the dog in the morning and the cat at night. On Tuesday, she feeds the cat in the morning and the fish at night. On Wednesday, she feeds the dog in the morning and the cat at night again. On Thursday, she feeds the cat in the morning and the fish at night again. On Friday, she feeds the dog in the morning and the cat at night. On Saturday, she feeds the same pets as on Monday. Which pet has been fed at night most often by the end of the week?",
  answers: ["Dog", "Cat", "Fish", "All equally"],
  correct: "Cat",
  ask: "Which pet has been fed at night most often by the end of the week?",
  why: "The cat is fed at night on Monday, Wednesday, Friday and Saturday. The fish is fed at night twice."
  },
  {
  question: "Jordan's routine can change from day to day. On Monday, Jordan writes notes, then reads a page. On Tuesday, Jordan reads a page, then solves one problem. On Wednesday, Jordan writes notes, then reads a page, and then watches a video. On Thursday, Jordan reads a page, then solves one problem again. On Friday, Jordan writes notes, then solves one problem, then reads a page. On Saturday and Sunday, Jordan follows the same routine as on Monday. On how many days is reading a page Jordan's last activity?",
  answers: ["3", "4", "5", "6"],
  correct: "4",
  ask: "On how many days is reading a page Jordan's last activity?",
  why: "It comes last on Monday, Friday, Saturday and Sunday."
  },
];

function getElements() {
  questionTextEl = document.getElementById('question-text');
  answerButtonsEl = document.getElementById('answer-buttons');
  resetBtnEl = document.getElementById('resetBtn');
  pauseBtnEl = document.getElementById('pauseBtn');
  intensitySelectEl = document.getElementById('intensitySelect');
  toastLayerEl = document.getElementById('toastLayer');
  interruptOverlayEl = document.getElementById('interruptOverlay');
  interruptTextEl = document.getElementById('interruptText');
  dismissInterruptBtnEl = document.getElementById('dismissInterruptBtn');
  ambientAudioEl = document.getElementById('adhdAmbientAudio');
  simHudEl = document.getElementById('simHud');
  screensEl = document.getElementById('screens');
  reflectionEl = document.getElementById('reflection');
}

function setup() {
  // Configure audio settings
  if (ambientAudioEl) {
    ambientAudioEl.volume = 0.2;
    ambientAudioEl.loop = true;
    ambientAudioEl.play().catch(err => {
      console.warn('Audio playback failed:', err);
    });
  }

  // Set up event listeners
  if (resetBtnEl) {
    resetBtnEl.addEventListener('click', handleReset);
  }

  if (pauseBtnEl) {
    pauseBtnEl.addEventListener('click', handlePause);
  }

  if (intensitySelectEl) {
    intensitySelectEl.addEventListener('change', handleIntensityChange);
  }

  if (dismissInterruptBtnEl) {
    dismissInterruptBtnEl.addEventListener('click', handleDismissInterrupt);
  }

  // Initialize the simulation
  initState();
  handleStart();
  SimSafety.newScreen(document.getElementById('task-h'), true);
}

function initState() {
  hasStarted = false;
  currentQuestionIndex = 0;
  chosen = [];
  clearTimeout(advanceTimerId); // or an answer pressed just before Reset skips question 1
  paused = false;
  intensity = 'mild';
  distractionEnabled = false;
  isAdvancingQuestion = false;

  // Clear any existing question
  if (questionTextEl) {
    questionTextEl.textContent = '';
  }
  if (answerButtonsEl) {
    answerButtonsEl.innerHTML = '';
  }

  if (screensEl) {
    screensEl.hidden = false;
  }
  if (simHudEl) {
    simHudEl.hidden = false;
  }
  if (reflectionEl) {
    reflectionEl.hidden = true;
  }

  // Clear toasts and interruption
  clearAllToasts();
  hideInterrupt();

  // Stop distraction scheduler
  stopDistractionScheduler();

  // Update UI controls
  updateControlsUI();
}

function updateControlsUI() {
  if (pauseBtnEl) {
    pauseBtnEl.textContent = paused ? 'Resume' : 'Pause';
  }
  if (intensitySelectEl) {
    intensitySelectEl.value = intensity;
  }
}

function handleStart() {
  hasStarted = true;
  distractionEnabled = true;

  // Show first question
  showQuestion();

  // Start distraction scheduler
  startDistractionScheduler();
}

function showQuestion() {
  if (ambientAudioEl && ambientAudioEl.paused && !paused) {
    ambientAudioEl.play().catch(err => {
      console.warn('Audio playback failed:', err);
    });
  }

  if (currentQuestionIndex >= questions.length) {
    // All questions completed
    showReflection();
    return;
  }

  isAdvancingQuestion = false;

  const currentQuestion = questions[currentQuestionIndex];

  // Display question text
  if (questionTextEl) {
    // The count is inside the text that gets keyboard focus, so screen readers read it with each new question.
    const count = document.createElement('span');
    count.className = 'question-count';
    count.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    questionTextEl.replaceChildren(count, ' ', currentQuestion.question);
  }

  // Clear and create answer buttons
  const focusWasHere = focusIsLost() || answerButtonsEl.contains(document.activeElement);
  if (answerButtonsEl) {
    answerButtonsEl.innerHTML = '';

    currentQuestion.answers.forEach((answer) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option answer-btn';
      btn.textContent = answer;
      btn.addEventListener('click', () => handleAnswerClick(answer));
      answerButtonsEl.appendChild(btn);
    });
  }

  // The first question's focus and position are handled by setup() and handleReset().
  if (currentQuestionIndex > 0) showNewQuestion(focusWasHere);
}

// ---- Keyboard focus when the question changes ----
function focusIsLost() {
  const el = document.activeElement;
  return !el || el === document.body || !el.getClientRects().length; // a hidden button keeps focus for a moment
}

function showNewQuestion(moveFocus) {
  const dialogOpen = document.querySelector('main').inert;
  if (dialogOpen) refocusQuestion = true; // wait until it closes
  SimSafety.newScreen(moveFocus && !dialogOpen ? questionTextEl : null, true);
}

function handleAnswerClick(answer) {
  if (isAdvancingQuestion) return;
  isAdvancingQuestion = true;
  chosen[currentQuestionIndex] = answer; // nothing on screen says right or wrong until the end

  // Auto-advance to next question after brief delay
  advanceTimerId = setTimeout(() => {
    currentQuestionIndex++;
    showQuestion();
  }, 200);
}

function handleReset() {
  currentQuestionIndex = 0;
  // Stop and reset audio
  if (ambientAudioEl) {
    ambientAudioEl.pause();
    ambientAudioEl.currentTime = 0;
  }
  
  initState();
  // Start again from question 1, the same way the simulation starts after Start.
  handleStart();
  SimSafety.newScreen(document.getElementById('task-h'), true);
}

// The four answers, shown above the reflection. Hidden when someone opens the reflection without finishing.
function drawResults() {
  const done = chosen.length === questions.length;
  document.getElementById('results').hidden = !done;
  if (!done) return false;
  const right = questions.filter((q, i) => chosen[i] === q.correct).length;
  document.getElementById('results-score').textContent = `You got ${right} of ${questions.length} right.`;
  document.getElementById('resultCols').replaceChildren(...questions.map((q, i) => {
    const col = document.createElement('div');
    col.className = 'result-col';
    const add = (tag, text) => { const el = document.createElement(tag); el.textContent = text; col.appendChild(el); };
    add('h3', q.ask);
    add('p', `You chose: ${chosen[i]}. ${chosen[i] === q.correct ? 'That is right.' : `The right answer is: ${q.correct}.`}`);
    add('p', q.why);
    return col;
  }));
  return true;
}

// The end, and also what the #reflection address shows without starting anything.
function showReflection() {
  // Stop everything for good: after this, Pause, Resume and Esc can't restart it.
  finished = true;
  clearTimeout(advanceTimerId);
  hasStarted = false;
  distractionEnabled = false;
  stopDistractionScheduler();
  clearAllToasts();
  document.body.classList.remove('sim-shake');
  // An interruption can open just before the end. Close it as a dialog, or the page stays inert.
  hideInterrupt();
  SimSafety.closeModal(interruptOverlayEl);

  if (ambientAudioEl) {
    ambientAudioEl.pause();
  }

  if (screensEl) {
    screensEl.hidden = true;
  }
  if (simHudEl) {
    simHudEl.hidden = true;
  }
  if (reflectionEl) {
    reflectionEl.hidden = false;
  }
  const dialogOpen = document.querySelector('main').inert; // the pause menu
  if (dialogOpen) refocusQuestion = true;
  endHeading = drawResults() ? 'results-h' : 'reflection-h';
  SimSafety.newScreen(dialogOpen ? null : document.getElementById(endHeading), false);
}

// Control handlers
function handlePause() {
  paused = !paused;
  
  // Pause/resume audio
  if (ambientAudioEl && !finished) {
    if (paused) {
      ambientAudioEl.pause();
    } else {
      ambientAudioEl.play().catch(err => {
        console.warn('Audio playback failed:', err);
      });
    }
  }
  
  updateControlsUI();
}

function handleIntensityChange(e) {
  intensity = e.target.value;
  // Restart scheduler with new intensity
  if (distractionEnabled && hasStarted) {
    stopDistractionScheduler();
    startDistractionScheduler();
  }
}

// Distraction scheduler
function startDistractionScheduler() {
  stopDistractionScheduler();
  
  const now = Date.now();
  nextToastTime = now + getRandomToastInterval();
  nextInterruptTime = now + getRandomInterruptInterval();

  scheduleDistractions();
}

function stopDistractionScheduler() {
  if (toastIntervalId) {
    cancelAnimationFrame(toastIntervalId);
    toastIntervalId = null;
  }
}

function scheduleDistractions() {
  const now = Date.now();
  
  // Only spawn new distractions if not paused and started
  if (!paused && distractionEnabled && hasStarted) {
    // Check if it's time for a toast
    if (now >= nextToastTime) {
      spawnToast();
      nextToastTime = now + getRandomToastInterval();
    }
    
    // Check if it's time for an interruption (and no interruption is currently showing)
    if (now >= nextInterruptTime && !isInterruptVisible()) {
      showInterrupt();
      nextInterruptTime = now + getRandomInterruptInterval();
    }
  }
  
  // Continue the loop
  toastIntervalId = requestAnimationFrame(scheduleDistractions);
}

function isInterruptVisible() {
  if (!interruptOverlayEl) return false;
  if (interruptOverlayEl.classList.contains('hidden')) return false;
  const computedStyle = window.getComputedStyle(interruptOverlayEl);
  return computedStyle.display !== 'none' && computedStyle.visibility !== 'hidden';
}

function getRandomToastInterval() {
  let min, max;
  
  switch (intensity) {
    case 'strong':
      min = 1500;
      max = 3000;
      break;
    case 'moderate':
      min = 2800;
      max = 5600;
      break;
    case 'mild':
    default:
      min = 9000;
      max = 14000;
      break;
  }
  
  return min + Math.random() * (max - min);
}

function getRandomInterruptInterval() {
  let min, max;
  
  switch (intensity) {
    case 'strong':
      min = 8000;
      max = 15000;
      break;
    case 'moderate':
      min = 14000;
      max = 23000;
      break;
    case 'mild':
    default:
      min = 32000;
      max = 52000;
      break;
  }
  
  return min + Math.random() * (max - min);
}

// Toast management
function spawnToast() {
  if (!toastLayerEl) return;
  
  // Remove oldest toast if we're at max capacity
  if (activeToasts.length >= MAX_TOASTS) {
    const oldestToast = activeToasts.shift();
    if (oldestToast && oldestToast.element) {
      oldestToast.element.remove();
    }
  }
  
  // Create new toast
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.backgroundColor = getRandomBrightColor();
  
  const message = toastMessages[Math.floor(Math.random() * toastMessages.length)];
  toast.textContent = message;
  
  toastLayerEl.appendChild(toast);

  triggerScreenShake();
  
  const toastId = toastIdCounter++;
  const toastData = { id: toastId, element: toast };
  activeToasts.push(toastData);
  
  // Auto-remove after duration
  const duration = 3500;
  setTimeout(() => {
    if (toast.parentNode) {
      toast.remove();
    }
    const index = activeToasts.findIndex(t => t.id === toastId);
    if (index > -1) {
      activeToasts.splice(index, 1);
    }
  }, duration);
}

function getRandomBrightColor() {
  const colors = [
    '#FFD166',
    '#FF6B6B',
    '#4D96FF',
    '#6BCB77',
    '#F15BB5',
    '#F7B801',
    '#AA76E9', // was #9B5DE5; lightened just enough for 4.5:1 with the dark text
    '#00BBF9'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

function triggerScreenShake() {
  const root = document.body;
  if (!root || !root.classList) return;
  root.classList.remove('sim-shake');
  void root.offsetWidth;
  root.classList.add('sim-shake');
  setTimeout(() => {
    root.classList.remove('sim-shake');
  }, 260);
}

function clearAllToasts() {
  if (toastLayerEl) {
    toastLayerEl.innerHTML = '';
  }
  activeToasts = [];
}

// Interruption management
function showInterrupt() {
  if (!interruptOverlayEl || !interruptTextEl) return;
  
  const message = interruptMessages[Math.floor(Math.random() * interruptMessages.length)];
  interruptTextEl.textContent = message;
  
  interruptOverlayEl.classList.remove('hidden');
  interruptOverlayEl.style.display = 'flex';
  interruptOverlayEl.style.pointerEvents = 'auto';
}

function hideInterrupt() {
  if (interruptOverlayEl) {
    interruptOverlayEl.classList.add('hidden');
    interruptOverlayEl.style.display = 'none';
    interruptOverlayEl.style.pointerEvents = 'none';
  }
}

function handleDismissInterrupt() {
  hideInterrupt();
  
  // Apply task-switching friction if not paused
  if (!paused && hasStarted) {
    applyTaskSwitchingFriction();
  }
}

// Task-switching friction
function applyTaskSwitchingFriction() {
  const questionCard = document.querySelector('.sim-adhd-page .question-card');
  
  if (!questionCard) return;
  
  // Step 1: Apply visual disruption (blur + dim)
  questionCard.classList.add('task-blur');
  
  // Step 2: Remove blur and apply question highlight after brief delay
  const blurDuration = 400;
  
  setTimeout(() => {
    // Remove blur effect
    questionCard.classList.remove('task-blur');
    
    // Apply re-orientation highlight to question text
    if (questionTextEl) {
      questionTextEl.classList.add('question-highlight');
      
      // Remove highlight after duration
      setTimeout(() => {
        questionTextEl.classList.remove('question-highlight');
      }, 800);
    }
    
  }, blurDuration);
}

// ---- Sound button, dialogs and the shared safety layer ----
document.getElementById('muteBtn').addEventListener('click', (e) => {
  const audio = document.getElementById('adhdAmbientAudio');
  audio.muted = !audio.muted;
  e.currentTarget.textContent = audio.muted ? 'Unmute' : 'Mute';
});
document.getElementById('againBtn').addEventListener('click', SimSafety.restart);

// Treat the interruption as a real dialog: move focus in, then back out.
const interruptDialog = document.getElementById('interruptOverlay');
new MutationObserver(() => {
  if (interruptDialog.classList.contains('hidden')) {
    SimSafety.closeModal(interruptDialog);
  } else {
    SimSafety.openModal(interruptDialog, document.getElementById('dismissInterruptBtn'));
  }
}).observe(interruptDialog, { attributes: true, attributeFilter: ['class'] });

// When the last dialog closes and the button that had focus is gone, focus the
// question that replaced it, or the reflection.
new MutationObserver(() => {
  if (document.querySelector('main').inert || !refocusQuestion) return;
  refocusQuestion = false;
  if (focusIsLost()) document.getElementById(finished ? endHeading : 'question-text').focus({ preventScroll: true });
}).observe(document.querySelector('main'), { attributes: true, attributeFilter: ['inert'] });

// Esc first closes the phone menu if it's open there, and pauses only on the next press.
let escClosedMenu = false;
document.addEventListener('keydown', (e) => {
  escClosedMenu = !!e.target.closest('.topnav') && !!document.querySelector('.menu-btn[aria-expanded="true"]');
}, true);

getElements();
SimSafety.init({
  name: 'ADHD',
  warningPoints: [
    '<strong>Play classroom background sound.</strong> You can turn it off with the Mute button.',
    'Show notification pop-ups and give the screen a small shake.',
    'Interrupt you with messages you have to dismiss while you answer questions.',
  ],
  note: 'This is an approximation. The sound, pop-ups and shaking are effects added for this page.',
  start: () => setup(),
  showReflection,
  pause: () => { if (!paused) handlePause(); },
  resume: () => { if (paused) handlePause(); },
  isPaused: () => paused,
  onEscape: () => {
    if (escClosedMenu) return true;
    if (!isInterruptVisible()) return false;
    document.getElementById('dismissInterruptBtn').click();
    return true;
  },
});
