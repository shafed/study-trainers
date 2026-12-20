/* Per-tab view only. Never sync grades, answers, or scroll state between devices. */
(() => {
  const key = 'trainer-reload-view-v1:' + location.pathname.replace(/(?:index\.html)?\/?$/, '/');
  const summary = el => el.querySelector(':scope > summary')?.firstChild?.textContent?.trim() || '';
  const usable = el => !el.closest('[hidden],dialog,[role="dialog"]');
  let saved;
  try {
    if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
      saved = JSON.parse(sessionStorage.getItem(key));
      if (Number.isFinite(saved?.y)) history.scrollRestoration = 'manual';
      else saved = null;
    }
  } catch { saved = null; }

  // Scope repeated labels (e.g. "Формулировка") to their panel, not the whole page.
  function signature(el) {
    return el.id ? '#' + el.id :
      el.tagName + ':' + (el.closest('[id]')?.id || '') + ':' +
      (el.tagName === 'DETAILS' ? summary(el) : el.textContent.trim()).slice(0, 100);
  }
  function indexed(selector) {
    const seen = new Map(), result = new Map();
    for (const el of document.querySelectorAll(selector)) {
      if (!usable(el)) continue;
      const id = signature(el), n = seen.get(id) || 0;
      seen.set(id, n + 1);
      result.set(id + ':' + n, el);
    }
    return result;
  }
  const headings = 'summary,h2,h3,h4';
  function mount({ capture, restore } = {}) {
    window.TrainerView.ready = true;
    function snapshot() {
      const entries = indexed('details');
      let anchor = null, distance = Infinity;
      const y = window.scrollY, height = window.innerHeight;
      if (y > 5) for (const [id, el] of indexed(headings)) {
        if (!el.getClientRects().length) continue;
        const { top } = el.getBoundingClientRect();
        if (top < -height / 2 || top > height * .8 || Math.abs(top) >= distance) continue;
        anchor = { id, top };
        distance = Math.abs(top);
      }
      try {
        sessionStorage.setItem(key, JSON.stringify({
          y, anchor, panel: [...entries].map(([id, el]) => [id, el.open]),
          extra: capture?.()
        }));
      } catch { /* Reload still works with storage disabled. */ }
    }
    if (saved) {
      if (saved.extra) restore?.(saved.extra);
      const state = new Map(Array.isArray(saved.panel) ? saved.panel : []);
      for (const [id, el] of indexed('details')) {
        if (state.has(id)) el.open = state.get(id) === true;
      }
      requestAnimationFrame(() => {
        const node = saved.anchor && indexed(headings).get(saved.anchor.id);
        const y = node?.getClientRects().length && Number.isFinite(saved.anchor.top)
          ? window.scrollY + node.getBoundingClientRect().top - saved.anchor.top : saved.y;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      });
    }
    window.addEventListener('pagehide', snapshot);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') snapshot();
    });
  }
  window.TrainerView = { mount };
})();
