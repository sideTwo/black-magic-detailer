(() => {
  'use strict';
  const stage = document.querySelector('.ambient-stage');
  const toggle = document.querySelector('.ambient-toggle');
  if (!stage || !toggle) return;
  const sections = [...document.querySelectorAll('.studio-section')];
  const panels = [...stage.querySelectorAll('.ambient-panel')];
  const mobile = matchMedia('(max-width: 760px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = false, queued = false;
  try { userPaused = localStorage.getItem('bmd-ambient-paused') === 'true'; } catch {}
  document.body.classList.add('ambient-enabled');
  function update() {
    queued = false;
    const anchor = innerHeight * .5;
    const index = sections.findIndex(section => {
      const box = section.getBoundingClientRect();
      return box.top <= anchor && box.bottom > anchor;
    });
    const visible = index >= 0 && !document.querySelector('dialog[open]');
    const staticMode = mobile.matches || reduced.matches || Boolean(navigator.connection?.saveData);
    stage.classList.toggle('is-visible', visible);
    toggle.hidden = !visible || staticMode;
    toggle.textContent = userPaused ? 'Hintergrund abspielen' : 'Hintergrund pausieren';
    toggle.setAttribute('aria-pressed', String(userPaused));
    panels.forEach((panel, n) => {
      const active = visible && index % panels.length === n;
      panel.classList.toggle('is-active', active);
      const video = panel.querySelector('video');
      if (!active || staticMode || userPaused || document.hidden) {
        video.pause();
        if (staticMode) video.classList.remove('is-playing');
        return;
      }
      if (!video.getAttribute('src')) video.src = video.dataset.src;
      if (video.paused) video.play().catch(() => video.classList.remove('is-playing'));
    });
  }
  function schedule() {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }
  panels.forEach(panel => {
    const video = panel.querySelector('video');
    video.addEventListener('playing', () => video.classList.add('is-playing'));
    video.addEventListener('error', () => video.classList.remove('is-playing'));
  });
  toggle.addEventListener('click', () => {
    userPaused = !userPaused;
    try { localStorage.setItem('bmd-ambient-paused', String(userPaused)); } catch {}
    update();
  });
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', schedule);
  document.addEventListener('visibilitychange', schedule);
  mobile.addEventListener('change', schedule);
  reduced.addEventListener('change', schedule);
  const dialogs = new MutationObserver(schedule);
  document.querySelectorAll('dialog').forEach(dialog => dialogs.observe(dialog, {attributes: true, attributeFilter: ['open']}));
  update();
})();
