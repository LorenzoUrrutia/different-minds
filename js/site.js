// Minimal site JS: smooth anchor scrolling
document.addEventListener('DOMContentLoaded', () => {
  // Delegate clicks on same-page hash links
  document.body.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      // Jump instead of gliding when the visitor asks for reduced motion.
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', href);
      // Focus moves too, so keyboard and screen-reader users go on from the
      // place they followed: a source, a section, or the main text (skip link).
      if (!target.matches('a[href], button, input, select, textarea') && !target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });
});
