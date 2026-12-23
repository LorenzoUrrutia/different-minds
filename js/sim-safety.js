// Shared safety layer for the simulations (sim-*.html).
//
// The simulations are research-based and intentionally difficult. This file
// does NOT change what they simulate. It only adds safety *around* them:
//   - a warning card before anything moves or plays
//   - Esc opens a pause menu (Resume / Restart / Exit) at any time
//   - a "calmer version" option, pre-selected when the device asks for reduced motion
//   - simple modal handling (focus in, focus back, background made inert)
//   - every new screen opens at the top of the page (newScreen)
//   - the page's #reflection address opens the reflection, with no start card
//
// Each page calls SimSafety.init({...}) with small adapters for its simulation.
// showReflection must end the simulation, and must also work before it has started.
//
// Optional, for a simulation whose start card needs its own words and buttons:
//   - bodyHtml: replaces the standard text of the card (warningPoints and note are then unused)
//   - actions: [{ choice, label, calm }] replaces the two start buttons. With reduced
//     motion, a calm action comes first. The choice is passed on to start(calm, choice).
(function () {
  const reducedMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  const SimSafety = {
    calm: false,       // true when the student chose the calmer version
    started: false,
    reducedMotion,
    init,
    openModal,
    closeModal,
    newScreen,
    restart,
    openPauseMenu: null, // set by init, for a page with its own Pause button
  };
  window.SimSafety = SimSafety;

  // ---- Modal stack: focus in, background inert, focus back on close ----
  const modalStack = [];

  function setBackgroundInert() {
    const top = modalStack[modalStack.length - 1];
    Array.from(document.body.children).forEach((el) => {
      if (el.tagName === 'SCRIPT') return;
      el.inert = !!top && el !== top.el;
    });
  }

  // Opening or closing a dialog may scroll the dialog, but never the page behind it.
  // Safari's engine can move the page while it lays out the change, so this puts it back.
  function keepPlace(change) {
    const y = window.scrollY;
    change();
    if (window.scrollY !== y) window.scrollTo({ top: y, behavior: 'instant' });
  }

  function openModal(el, focusTarget) {
    if (modalStack.some((m) => m.el === el)) return;
    modalStack.push({ el, returnTo: document.activeElement });
    setBackgroundInert();
    const target = focusTarget || el.querySelector('button, [href], select, [tabindex]');
    if (target) keepPlace(() => target.focus());
  }

  function closeModal(el) {
    const index = modalStack.findIndex((m) => m.el === el);
    if (index === -1) return;
    const [entry] = modalStack.splice(index, 1);
    setBackgroundInert();
    const top = modalStack[modalStack.length - 1];
    const back = entry.returnTo;
    if (back && back.isConnected && back !== document.body && (!top || top.el.contains(back))) {
      back.focus({ preventScroll: true }); // closing a dialog must not move the page
    } else if (top) {
      const t = top.el.querySelector('button, [href], select, [tabindex]');
      if (t) keepPlace(() => t.focus());
    }
  }

  function isOpen(el) {
    return modalStack.some((m) => m.el === el);
  }

  // ---- Screens ----
  // A new screen, question or round: the page goes to the very top, with the menu and the
  // title in view, and focus moves to the new heading (null leaves focus where it is).
  // While a task is running, the banner is a slim strip.
  let screenChangedAt = -Infinity;
  function newScreen(heading, running) {
    document.querySelector('main').classList.toggle('is-running', running);
    if (heading) heading.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
    screenChangedAt = performance.now();
  }

  // The second click of a double-click would press whatever the new screen puts under
  // the pointer, such as a link. Ignore it.
  function ignoreSecondClick(e) {
    if (e.detail > 1 && performance.now() - screenChangedAt < 400) { e.preventDefault(); e.stopPropagation(); }
  }
  document.addEventListener('mousedown', ignoreSecondClick, true); // keeps focus on the new heading
  document.addEventListener('click', ignoreSecondClick, true);

  // Back to the start card, also from the #reflection address.
  function restart() {
    history.replaceState(null, '', location.pathname + location.search);
    location.reload();
  }

  // ---- Markup ----
  function el(html) {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function buildWarning(opts) {
    const calmFirst = reducedMotion;
    if (opts.bodyHtml) return buildCustomWarning(opts, calmFirst);
    const points = opts.warningPoints.map((p) => `<li>${p}</li>`).join('');
    const note = opts.note ? `<p>${opts.note}</p>` : ''; // optional: what the effects do and don't mean
    const standardBtn = '<button type="button" class="sim-safety-btn" data-start="standard">Start</button>';
    const calmBtn = '<button type="button" class="sim-safety-btn" data-start="calm">Start calmer version</button>';
    const node = el(`
      <div id="simWarning" class="sim-safety-overlay" role="dialog" aria-modal="true"
           aria-labelledby="simWarningTitle" aria-describedby="simWarningBody">
        <div class="sim-safety-card">
          <h2 id="simWarningTitle">Before you start: ${opts.name} simulation</h2>
          <div id="simWarningBody">
            <p>This simulation is meant to feel hard. It will:</p>
            <ul>${points}</ul>
            ${note}
            <p>Press <kbd>Esc</kbd> at any time to pause or leave.</p>
            <p>The calmer version keeps the same tasks with less movement.${
              calmFirst ? ' Your device is set to reduce motion, so we suggest it.' : ''
            }</p>
          </div>
          <div class="sim-safety-actions">
            ${calmFirst ? calmBtn + standardBtn : standardBtn + calmBtn}
            <a class="sim-safety-btn sim-safety-btn--quiet" href="simulations.html">Go back</a>
          </div>
        </div>
      </div>`);
    node.querySelector('.sim-safety-btn').classList.add('sim-safety-btn--primary');
    return node;
  }

  function buildCustomWarning(opts, calmFirst) {
    const actions = calmFirst
      ? [...opts.actions].sort((a, b) => Number(!!b.calm) - Number(!!a.calm))
      : opts.actions;
    const node = el(`
      <div id="simWarning" class="sim-safety-overlay" role="dialog" aria-modal="true"
           aria-labelledby="simWarningTitle" aria-describedby="simWarningBody">
        <div class="sim-safety-card">
          <h2 id="simWarningTitle">Before you start: ${opts.name} simulation</h2>
          <div id="simWarningBody">${opts.bodyHtml}</div>
          <div class="sim-safety-actions">
            ${actions.map((a) => `<button type="button" class="sim-safety-btn" data-start="${a.choice}">${a.label}</button>`).join('')}
            <a class="sim-safety-btn sim-safety-btn--quiet" href="simulations.html">Go back</a>
          </div>
        </div>
      </div>`);
    node.querySelector('.sim-safety-btn').classList.add('sim-safety-btn--primary');
    return node;
  }

  function buildPauseMenu() {
    return el(`
      <div id="simPauseMenu" class="sim-safety-overlay" role="dialog" aria-modal="true"
           aria-labelledby="simPauseTitle" aria-describedby="simPauseBody" hidden>
        <div class="sim-safety-card">
          <h2 id="simPauseTitle">Simulation paused</h2>
          <p id="simPauseBody">Take a break. Nothing will change until you resume.</p>
          <div class="sim-safety-actions">
            <button type="button" class="sim-safety-btn sim-safety-btn--primary" data-action="resume">Resume</button>
            <button type="button" class="sim-safety-btn" data-action="restart">Restart from the beginning</button>
            <a class="sim-safety-btn sim-safety-btn--quiet" href="simulations.html">Exit simulation</a>
          </div>
        </div>
      </div>`);
  }

  // ---- Init ----
  function init(opts) {
    const warning = buildWarning(opts);
    const pauseMenu = buildPauseMenu();
    document.body.appendChild(warning);
    document.body.appendChild(pauseMenu);
    let pausedByMenu = false;

    function start(calm, choice) {
      SimSafety.calm = calm;
      SimSafety.started = true;
      document.body.classList.toggle('sim-calm', calm);
      closeModal(warning);
      warning.remove();
      opts.start(calm, choice);
    }

    warning.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-start]');
      if (btn) start(btn.dataset.start === 'calm', btn.dataset.start);
    });

    function openPauseMenu() {
      pausedByMenu = !opts.isPaused();
      keepPlace(() => {
        if (pausedByMenu) opts.pause();
        pauseMenu.hidden = false;
        openModal(pauseMenu);
      });
    }

    SimSafety.openPauseMenu = openPauseMenu;

    function resumeFromMenu() {
      keepPlace(() => {
        pauseMenu.hidden = true;
        closeModal(pauseMenu);
        if (pausedByMenu) opts.resume();
      });
      pausedByMenu = false;
    }

    pauseMenu.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      if (btn.dataset.action === 'resume') resumeFromMenu();
      if (btn.dataset.action === 'restart') restart();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (!SimSafety.started) return; // warning card: nothing is running yet
      e.preventDefault();
      if (isOpen(pauseMenu)) {
        resumeFromMenu();
      } else if (opts.onEscape && opts.onEscape()) {
        // the simulation handled it (e.g. closed its own pop-up)
      } else {
        openPauseMenu();
      }
    });

    // sim-….html#reflection: the reflection itself, without starting the simulation.
    const wantsReflection = () => location.hash === '#reflection';
    function openReflection() {
      if (isOpen(pauseMenu)) resumeFromMenu();
      if (warning.isConnected) { closeModal(warning); warning.remove(); }
      opts.showReflection();
    }
    window.addEventListener('hashchange', (e) => {
      if (wantsReflection()) openReflection();
      else if (!location.hash && e.oldURL.endsWith('#reflection')) location.reload(); // the Back button
    });

    if (wantsReflection()) {
      openReflection();
      // As the page finishes loading, the browser goes to the address itself and takes focus off the heading.
      window.addEventListener('load', () => setTimeout(() => {
        if (document.activeElement === document.body) opts.showReflection();
      }));
    } else openModal(warning, warning.querySelector('.sim-safety-btn--primary'));
  }
})();
