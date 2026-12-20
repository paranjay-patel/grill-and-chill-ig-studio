function toggleSafe() {
  const on = document.body.classList.toggle('show-safe');
  const b = document.getElementById('safe-btn');
  if (b) {
    b.classList.toggle('active', on);
    b.textContent = on ? 'Hide IG Safe Zones' : 'Show IG Safe Zones';
  }
}

async function downloadCanvas(id, filename) {
  const el = document.getElementById(id);
  const w = el.offsetWidth;
  const h = el.offsetHeight;

  // Keep offscreen clone inside viewport at opacity:0 so Safari/mobile always paints images & fonts
  const host = document.createElement('div');
  host.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px;opacity:0;pointer-events:none;overflow:hidden;z-index:-9999;`;
  const clone = el.cloneNode(true);
  clone.style.transform = 'none';
  clone.querySelectorAll('.safe-top,.safe-bot').forEach(n => n.remove());
  host.appendChild(clone);
  document.body.appendChild(host);

  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const opts = { pixelRatio: 1, width: w, height: h, cacheBust: true };
    // Warm-up pass ensures Safari/iOS decodes all SVG foreignObject fonts & images
    await htmlToImage.toPng(clone, opts);
    const dataUrl = await htmlToImage.toPng(clone, opts);
    const a = document.createElement('a');
    a.download = filename;
    a.href = dataUrl;
    a.click();
  } catch (err) {
    alert('Direct PNG export failed. Please try again or check browser permissions.');
  } finally {
    host.remove();
  }
}

function copyCap(btn) {
  const ta = btn.closest('.cap-box').querySelector('textarea');
  navigator.clipboard.writeText(ta.value).then(() => {
    const old = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = old, 1500);
  });
}

// Clean exact-resolution export mode: page.html?export=<canvas-id>
(function () {
  const id = new URLSearchParams(location.search).get('export');
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  document.body.classList.add('export-mode');
  document.body.classList.remove('show-safe');
  el.classList.add('export-target');
  document.body.innerHTML = '';
  document.body.appendChild(el);
})();

// Hub "Mark as Posted" checklist (persisted in localStorage + default data-posted)
(function () {
  const KEY = 'gc_posted_v1';
  const cards = document.querySelectorAll('.hub-card-wrap[data-id]');
  if (!cards.length) return;

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}

  function syncUI() {
    let postedCount = 0;
    cards.forEach(wrap => {
      const id = wrap.dataset.id;
      const isDone = id in saved ? saved[id] : wrap.dataset.posted === 'true';
      wrap.classList.toggle('is-posted', isDone);
      const btn = wrap.querySelector('.post-check');
      if (btn) btn.textContent = isDone ? '✓ Posted (Undo)' : '○ Mark as Posted';
      if (isDone) postedCount++;
    });
    const toggleBtn = document.getElementById('posted-toggle');
    if (toggleBtn) {
      const showing = document.body.classList.contains('show-posted');
      toggleBtn.textContent = showing ? `Hide Posted (${postedCount})` : `Show Posted (${postedCount})`;
    }
  }

  cards.forEach(wrap => {
    const btn = wrap.querySelector('.post-check');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const id = wrap.dataset.id;
      const cur = id in saved ? saved[id] : wrap.dataset.posted === 'true';
      saved[id] = !cur;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
      syncUI();
    });
  });

  window.togglePosted = function () {
    const on = document.body.classList.toggle('show-posted');
    const toggleBtn = document.getElementById('posted-toggle');
    if (toggleBtn) toggleBtn.classList.toggle('active', on);
    syncUI();
  };

  syncUI();
})();
