// On phones the links sit behind a Menu button. Without JavaScript they just show.
(function () {
  var nav = document.querySelector('.topnav'), btn = nav.querySelector('.menu-btn'), list = nav.querySelector('.nav-links');
  function set(open) { btn.setAttribute('aria-expanded', open); list.classList.toggle('is-open', open); }
  nav.classList.add('has-menu'); btn.hidden = false;
  // Safari doesn't focus a clicked button, and Esc below needs focus in the menu.
  btn.addEventListener('click', function () { btn.focus(); set(btn.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
  });
})();
