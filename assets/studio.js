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

// Mobile App Hub controller (Tabs + To Post / Posted Filter + localStorage)
(function () {
  const KEY = 'gc_posted_v1';
  const cards = Array.from(document.querySelectorAll('.app-card[data-id]'));
  if (!cards.length) return;

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}

  let activeTab = 'posts';     // 'posts' | 'stories' | 'menu'
  let filterMode = 'todo';     // 'todo' | 'posted'

  function isPosted(card) {
    const id = card.dataset.id;
    return id in saved ? saved[id] : card.dataset.posted === 'true';
  }

  function render() {
    let todoPosts = 0, todoStories = 0, postedTabCount = 0, totalPosted = 0;

    cards.forEach(card => {
      const done = isPosted(card);
      const tab = card.dataset.tab;
      card.classList.toggle('is-posted', done);
      const btn = card.querySelector('.post-check');
      if (btn) btn.textContent = done ? '✓ Posted' : 'Mark Posted';

      if (done) totalPosted++;
      if (tab === 'posts' && !done) todoPosts++;
      if (tab === 'stories' && !done) todoStories++;

      const show = (tab === activeTab) && (filterMode === 'posted' ? done : !done);
      card.classList.toggle('is-hidden', !show);
      if (tab === activeTab && done) postedTabCount++;
    });

    // Tab panels
    document.getElementById('seg-bar').classList.toggle('hidden', activeTab === 'menu');
    document.getElementById('list-cards').classList.toggle('hidden', activeTab === 'menu');
    document.getElementById('tab-menu').classList.toggle('hidden', activeTab !== 'menu');

    // Counts
    const bp = document.getElementById('badge-posts');
    const bs = document.getElementById('badge-stories');
    if (bp) { bp.textContent = todoPosts; bp.classList.toggle('hidden', todoPosts === 0); }
    if (bs) { bs.textContent = todoStories; bs.classList.toggle('hidden', todoStories === 0); }

    const todoTabCount = activeTab === 'posts' ? todoPosts : todoStories;
    const segTodo = document.getElementById('seg-todo');
    const segPosted = document.getElementById('seg-posted');
    if (segTodo) segTodo.textContent = `Ready to Post (${todoTabCount})`;
    if (segPosted) segPosted.textContent = `Posted (${postedTabCount})`;

    const pill = document.getElementById('header-count');
    if (pill) pill.textContent = `${totalPosted} Posted`;

    // Empty state
    const emptyEl = document.getElementById('app-empty');
    if (emptyEl && activeTab !== 'menu') {
      const visibleCount = filterMode === 'posted' ? postedTabCount : todoTabCount;
      emptyEl.classList.toggle('hidden', visibleCount > 0);
    }
  }

  cards.forEach(card => {
    const btn = card.querySelector('.post-check');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = card.dataset.id;
      saved[id] = !isPosted(card);
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (err) {}
      render();
    });
  });

  window.switchTab = function (tab, btn) {
    activeTab = tab;
    filterMode = 'todo';
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('seg-todo').classList.add('active');
    document.getElementById('seg-posted').classList.remove('active');
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.setFilter = function (mode, btn) {
    filterMode = mode;
    document.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  };

  render();
})();
