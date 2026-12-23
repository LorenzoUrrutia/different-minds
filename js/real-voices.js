// Real Voices page: builds the story cards from window.REAL_VOICES
// (js/voices-data.js), shows only real stories with consent, and runs the
// condition filter and the "Read more" toggles. With no story to show, the
// page says that stories are coming, and there are no filters or cards.
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('voices-grid');
  const status = document.getElementById('voices-status');
  const filterButtons = Array.from(document.querySelectorAll('.voices-filter'));
  if (!grid || !status) return;

  const CONDITIONS = { adhd: 'ADHD', dyslexia: 'Dyslexia', dyscalculia: 'Dyscalculia', other: 'Other' };

  // Shows the part of the page that fits the data: 'ready', 'empty' or 'failed'.
  function showState(state) {
    document.querySelectorAll('[data-voices]').forEach((part) => {
      part.hidden = part.dataset.voices !== state;
    });
  }

  // Placeholder entries in the data file are never shown.
  function isPlaceholder(story) {
    return /^placeholder/i.test(String(story.id || ''))
      || Object.values(story).flat().some((value) => /\[placeholder/i.test(String(value)));
  }

  // A story is shown only with consent === true and a consent date.
  function hasConsent(story) {
    if (story.consent !== true) return false;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(story.consentDate || ''))) {
      console.warn(`Real Voices: story "${story.id}" has consent but no consentDate (YYYY-MM-DD), so it is hidden.`);
      return false;
    }
    return true;
  }

  function displayName(story) {
    const name = String(story.name || '').trim();
    if (!name) return 'Anonymous';
    if (story.showName === 'full') return name;
    if (story.showName === 'first') return name.split(/\s+/)[0];
    return 'Anonymous';
  }

  function conditionsOf(story) {
    const list = (Array.isArray(story.conditions) ? story.conditions : [story.conditions])
      .map((c) => String(c || '').toLowerCase())
      .filter((c) => {
        if (CONDITIONS[c]) return true;
        if (c) console.warn(`Real Voices: story "${story.id}" has an unknown condition "${c}".`);
        return false;
      });
    return list.length ? list : ['other'];
  }

  function asList(value) {
    if (Array.isArray(value)) return value.filter(Boolean);
    return value ? [value] : [];
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Builds one card. All story text goes in with textContent, never as HTML.
  function buildCard(story, index) {
    const slug = String(story.id || `story-${index}`).toLowerCase().replace(/[^a-z0-9-]/g, '-');
    const conditions = conditionsOf(story);
    const main = conditions.find((c) => c !== 'other') || 'other';

    const item = el('li', 'voices-grid-item');
    item.dataset.conditions = conditions.join(' ');

    const card = el('article', 'voice-card');
    if (main !== 'other') card.dataset.topic = main; // sets the topic color
    const personId = `voice-${slug}-person`;
    card.setAttribute('aria-labelledby', personId);

    const person = el('h3', 'voice-person');
    person.id = personId;
    person.append(displayName(story));
    if (story.ageOrRole) person.append(el('span', 'voice-role', `, ${story.ageOrRole}`));
    card.append(person);

    if (story.quote) {
      const quote = el('blockquote', 'voice-quote');
      quote.append(el('p', '', story.quote));
      card.append(quote);
    }

    const tags = el('ul', 'voice-tags');
    tags.setAttribute('aria-label', 'Conditions');
    conditions.forEach((c) => {
      const tag = el('li', 'voice-tag', CONDITIONS[c]);
      if (c !== 'other') tag.dataset.topic = c;
      tags.append(tag);
    });
    card.append(tags);

    const helps = asList(story.whatHelps);
    if (helps.length) {
      card.append(el('h4', '', 'What helps me'));
      if (helps.length === 1) {
        card.append(el('p', '', helps[0]));
      } else {
        const list = el('ul', 'voice-helps');
        helps.forEach((h) => list.append(el('li', '', h)));
        card.append(list);
      }
    }

    if (story.strength) {
      card.append(el('h4', '', 'A strength I want people to know about'));
      card.append(el('p', '', story.strength));
    }

    const fullStory = String(story.fullStory || '').trim();
    if (fullStory) {
      const regionId = `voice-${slug}-full`;
      const toggle = el('button', 'btn btn--soft voice-toggle', 'Read more');
      toggle.type = 'button';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-controls', regionId);
      toggle.setAttribute('aria-describedby', personId);

      const region = el('div', 'voice-full-story');
      region.id = regionId;
      region.hidden = true;
      fullStory.split(/\n\s*\n/).forEach((para) => region.append(el('p', '', para.trim())));

      toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', String(open));
        toggle.textContent = open ? 'Show less' : 'Read more';
        region.hidden = !open;
      });

      card.append(toggle, region);
    }

    item.append(card);
    return item;
  }

  const stories = Array.isArray(window.REAL_VOICES) ? window.REAL_VOICES : null;
  if (!stories) {
    showState('failed');
    return;
  }

  const shownStories = stories.filter((story) => !isPlaceholder(story) && hasConsent(story));
  if (!shownStories.length) {
    showState('empty');
    return;
  }
  showState('ready');

  shownStories.forEach((story, i) => grid.append(buildCard(story, i)));
  const items = Array.from(grid.children);

  function applyFilter(condition) {
    let shown = 0;
    items.forEach((item) => {
      const match = condition === 'all' || item.dataset.conditions.split(' ').includes(condition);
      item.hidden = !match;
      if (match) shown += 1;
    });
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.condition === condition)));

    const about = condition === 'all' ? '' : condition === 'other' ? ' about other learning differences' : ` about ${CONDITIONS[condition]}`;
    status.textContent = shown
      ? `Showing ${shown} ${shown === 1 ? 'story' : 'stories'}${about}.`
      : `No stories${about} yet.`;
  }

  // Start from ?condition=... (used by the links at the end of each simulation).
  const params = new URLSearchParams(window.location.search);
  const requested = (params.get('condition') || '').toLowerCase();
  let current = filterButtons.some((b) => b.dataset.condition === requested) ? requested : 'all';
  applyFilter(current);

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      current = button.dataset.condition;
      applyFilter(current);
      // Keep the address in step with the filter, so it can be shared or bookmarked.
      const url = new URL(window.location.href);
      if (current === 'all') url.searchParams.delete('condition');
      else url.searchParams.set('condition', current);
      history.replaceState(null, '', url);
    });
  });
});
