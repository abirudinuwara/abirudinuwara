// Preserve bookmarks from the previous hash-based project routes.
(() => {
  function resolveLegacyHash() {
    const hash = window.location.hash;
    if (hash === '#/') { history.replaceState(null, '', '#home'); return; }
    const match = hash.match(/^#\/project\/(campus-network|packet-analysis|secure-branch|linux-lab|cloud-network|civicpulse|readify)\/?$/);
    if (!match) return;
    const target = document.getElementById('project-' + match[1]);
    if (!target) return;
    history.replaceState(null, '', '#' + target.id);
    const details = target.querySelector('details');
    if (details) details.open = true;
    target.scrollIntoView({block: 'start', behavior: 'auto'});
  }
  window.addEventListener('hashchange', resolveLegacyHash);
  resolveLegacyHash();
})();