(() => {
  const intro = document.querySelector('#photon-intro');
  if (!intro) return;
  // Leave the document usable if scripts, storage or animations are unavailable.
  try { if (sessionStorage.getItem('photon-intro-seen')) return; } catch (_) {}
  if (window.self !== window.top) return;
  intro.hidden = false;
  const content = [...document.body.children].filter(el => el !== intro && el.tagName !== 'SCRIPT');
  content.forEach(el => { el.inert = true; });
  const previousFocus = document.activeElement;
  const skip = intro.querySelector('button');
  skip.focus();
  let timer;
  function close() {
    clearTimeout(timer);
    intro.hidden = true;
    content.forEach(el => { el.inert = false; });
    try { sessionStorage.setItem('photon-intro-seen', '1'); } catch (_) {}
    document.removeEventListener('keydown', onKey);
    if (previousFocus && previousFocus !== document.body) previousFocus.focus();
    else document.querySelector('header a.brand')?.focus();
  }
  function onKey(event) {
    if (event.key === 'Escape') close();
    if (event.key === 'Tab') { event.preventDefault(); skip.focus(); }
  }
  skip.addEventListener('click', close);
  document.addEventListener('keydown', onKey);
  timer = setTimeout(close, matchMedia('(prefers-reduced-motion: reduce)').matches ? 1200 : 4600);
})();
