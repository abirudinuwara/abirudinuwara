/* Original, dependency-free portfolio interactions. */
(() => {
  'use strict';
  const home = document.getElementById('home');
  const cases = Array.from(document.querySelectorAll('.case'));
  const filters = document.querySelector('.filters');
  const buttons = Array.from(filters.querySelectorAll('button'));
  const cards = Array.from(document.querySelectorAll('.projects-grid > .project'));
  const feedback = document.getElementById('filter-result');
  let activeCase = null;
  filters.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let count = 0;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    cards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.kind !== filter;
      if (!card.hidden) count++;
    });
    feedback.textContent = count + ' projects shown.';
  }));
  function route() {
    const hash = location.hash;
    const prefix = '#/project/';
    const id = hash.startsWith(prefix) ? hash.slice(prefix.length) : '';
    const selected = cases.find(item => item.id === 'case-' + id);
    const wasCase = activeCase !== null;
    activeCase = selected || null;
    home.hidden = Boolean(selected);
    cases.forEach(item => { item.hidden = item !== selected; });
    if (selected) {
      document.title = selected.querySelector('h1').textContent + ' | Abiru Dinuwara';
      selected.tabIndex = -1;
      selected.focus({preventScroll:true});
      window.scrollTo({top:0,behavior:'instant'});
    } else {
      document.title = 'Abiru Dinuwara | Network Engineering Portfolio';
      if (hash === '#/' || hash === '' || hash.startsWith(prefix)) {
        window.scrollTo({top:0,behavior:'instant'});
      } else if (wasCase) {
        const target = document.getElementById(hash.slice(1));
        if (target) requestAnimationFrame(() => target.scrollIntoView());
      }
    }
  }
  window.addEventListener('hashchange', route);
  route();
})();