// One myth card at a time. An answer turns the card over, says whether it was right,
// and moves focus to that result. Previous and Next show another card and announce
// it, with the result if it was already answered. data-answer on the card is the
// correct answer.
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
    var card = cards[at], say = [count.textContent + '.', card.querySelector('.statement').textContent];
    if (!card.querySelector('.back').hidden) {
      say[1] += '.';
      say.push(card.querySelector('.verdict').textContent, card.querySelector('.picked p').textContent);
    }
    status.textContent = say.join(' ');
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
        var right = b.dataset.choice === card.dataset.answer;
        var answer = card.querySelector('[data-choice="' + card.dataset.answer + '"]').textContent;
        verdict.textContent = right ? 'Correct!' : 'Incorrect.';
        picked.textContent = 'You chose: ' + b.textContent + '.' + (right ? '' : ' The correct answer is: ' + answer + '.');
        turn(card, true, function () { verdict.focus(); });
      });
    });
    card.querySelector('.again').addEventListener('click', function () {
      turn(card, false, function () { card.querySelector('[data-choice]').focus(); });
    });
  });
})();
