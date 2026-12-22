// One myth card at a time. An answer turns the card over and moves focus to the
// result. Previous and Next show another card and announce it.
(function () {
  var cards = [].slice.call(document.querySelectorAll('.deck .flip'));
  var count = document.querySelector('.deck-count'), status = document.querySelector('.deck [role="status"]');
  var prev = document.querySelector('[data-step="-1"]'), next = document.querySelector('[data-step="1"]');
  var at = 0;
  function show(i) {
    cards[at].hidden = true; at = i; cards[at].hidden = false;
    count.textContent = 'Card ' + (at + 1) + ' of ' + cards.length;
    // aria-disabled keeps focus on the button at either end of the deck.
    prev.setAttribute('aria-disabled', at === 0); next.setAttribute('aria-disabled', at === cards.length - 1);
  }
  function step(by) {
    var to = at + by;
    if (to < 0 || to >= cards.length) return;
    show(to);
    var side = cards[at].querySelector('.face:not([hidden])');
    status.textContent = count.textContent + '. ' + side.querySelector('.statement, .verdict').textContent;
  }
  prev.addEventListener('click', function () { step(-1); });
  next.addEventListener('click', function () { step(1); });
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  function turn(card, toBack, then) {
    var front = card.querySelector('.front'), back = card.querySelector('.back');
    function swap() { front.hidden = toBack; back.hidden = !toBack; card.classList.remove('is-turning'); then(); }
    if (still.matches) { swap(); return; }
    card.classList.add('is-turning'); setTimeout(swap, 180);
  }
  cards.forEach(function (card) {
    var verdict = card.querySelector('.verdict'), picked = card.querySelector('.picked p');
    card.querySelectorAll('[data-choice]').forEach(function (b) {
      b.addEventListener('click', function () {
        picked.textContent = 'You chose: ' + b.textContent + '.';
        turn(card, true, function () { verdict.focus(); });
      });
    });
    card.querySelector('.again').addEventListener('click', function () {
      turn(card, false, function () { card.querySelector('[data-choice]').focus(); });
    });
  });
})();
