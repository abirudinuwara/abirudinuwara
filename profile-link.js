/* Professional profile shortcut for the existing interactive site.
   Original portfolio concept: David Heckhoff (https://david-hckh.com).
   Kept separate from compiled Vue bundles for easier maintenance. */
(() => {
  const style = document.createElement('style');
  style.textContent = '.professional-profile-link{position:fixed;z-index:100;bottom:max(1rem,env(safe-area-inset-bottom));left:max(1rem,env(safe-area-inset-left));display:inline-flex;align-items:center;gap:.45rem;background:#111c2e;color:#f1f5f9!important;border:1px solid #38bdf8;border-radius:999px;padding:.65rem 1rem;font:600 .85rem/1.2 system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 18px #080f1c55;transition:opacity .2s}.professional-profile-link:hover{background:#38bdf8;color:#080f1c!important}.professional-profile-link:focus-visible{outline:3px solid #2dd4bf;outline-offset:4px}.is-loading .professional-profile-link{visibility:hidden}.professional-profile-link[hidden]{display:none}@media(max-width:500px){.professional-profile-link{font-size:.75rem;padding:.55rem .8rem;bottom:max(.65rem,env(safe-area-inset-bottom));left:.65rem}}@media(prefers-reduced-motion:reduce){.professional-profile-link{transition:none}}';
  document.head.append(style);
  const link = document.createElement('a');
  link.className = 'professional-profile-link';
  link.href = './profile.html';
  link.textContent = 'Professional profile ↗';
  document.body.append(link);
  const sync = () => { link.hidden = !['', '#', '#/'].includes(location.hash); };
  window.addEventListener('hashchange', sync);
  sync();
})();