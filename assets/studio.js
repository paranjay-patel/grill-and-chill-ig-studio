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
  const prevTransform = el.style.transform;
  const hadSafe = document.body.classList.contains('show-safe');
  if (hadSafe) document.body.classList.remove('show-safe');
  el.style.transform = 'none';
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const dataUrl = await htmlToImage.toPng(el, {
      pixelRatio: 1,
      width: el.offsetWidth,
      height: el.offsetHeight,
      cacheBust: true
    });
    const a = document.createElement('a');
    a.download = filename;
    a.href = dataUrl;
    a.click();
  } catch (err) {
    alert('Direct PNG export blocked by local browser file security (file://). Run a local server (python3 -m http.server) or ask me to pre-export PNGs into exports/!');
  } finally {
    el.style.transform = prevTransform;
    if (hadSafe) document.body.classList.add('show-safe');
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
