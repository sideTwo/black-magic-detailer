(() => {
  'use strict';
  const stage = document.querySelector('.ambient-stage');
  const toggle = document.querySelector('.ambient-toggle');
  if (!stage || !toggle) return;
  const sections = [...document.querySelectorAll('.studio-section')];
  const panels = [...stage.querySelectorAll('.ambient-panel')];
  const mobile = matchMedia('(max-width: 760px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = false, queued = false, activeVideo = null;
  const health = new Map(panels.map(panel => [panel.querySelector('video'), {time: -1, changedAt: Date.now(), lastReload: 0, reloads: 0}]));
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
    activeVideo = null;
    panels.forEach((panel, n) => {
      const active = visible && index % panels.length === n;
      panel.classList.toggle('is-active', active);
      const video = panel.querySelector('video');
      if (!active || staticMode || userPaused || document.hidden) {
        video.pause();
        const state = health.get(video);
        state.time = video.currentTime; state.changedAt = Date.now(); state.reloads = 0;
        if (staticMode) video.classList.remove('is-playing');
        return;
      }
      activeVideo = video;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      if (!video.getAttribute('src')) video.src = video.dataset.src;
      if (video.ended) video.currentTime = 0;
      if (video.paused) video.play().catch(() => { if (video.paused) video.classList.remove('is-playing'); });
    });
  }
  function schedule() {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }
  panels.forEach(panel => {
    const video = panel.querySelector('video');
    video.addEventListener('playing', () => video.classList.add('is-playing'));
    video.addEventListener('error', () => video.classList.remove('is-playing'));
    // Some browsers stop at the end despite loop, or pause after an interruption.
    video.addEventListener('ended', () => {
      if (video === activeVideo) { video.currentTime = 0; schedule(); }
    });
    video.addEventListener('stalled', schedule);
    video.addEventListener('canplay', schedule);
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
  addEventListener('pageshow', schedule);
  addEventListener('online', schedule);
  const dialogs = new MutationObserver(schedule);
  document.querySelectorAll('dialog').forEach(dialog => dialogs.observe(dialog, {attributes: true, attributeFilter: ['open']}));
  // Retry unexpected pauses without requiring a scroll. A real stall gets a bounded
  // reload after six seconds; intentional pauses and static modes never retry.
  setInterval(() => {
    update();
    if (!activeVideo) return;
    const video = activeVideo, state = health.get(video), now = Date.now();
    if (Math.abs(video.currentTime - state.time) > .01) {
      state.time = video.currentTime; state.changedAt = now; state.reloads = 0;
      return;
    }
    if (now - state.changedAt < 6000 || video.seeking || state.reloads >= 2 || now - state.lastReload < 15000) return;
    state.lastReload = now; state.reloads += 1; state.changedAt = now;
    video.load();
    state.time = video.currentTime;
    update();
  }, 1500);
  update();
})();
