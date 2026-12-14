// Mechanis Obscura // interface chrome (purely cosmetic — no puzzle logic)
(function () {
  const reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Live UTC clock in the status bar ---
  const clocks = document.querySelectorAll('.mo-clock');
  function tick() {
    const now = new Date();
    const t = [now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds()]
      .map(n => String(n).padStart(2, '0')).join(':');
    clocks.forEach(el => { el.textContent = t + ' UTC'; });
  }
  if (clocks.length) { tick(); setInterval(tick, 1000); }

  // --- Session identifier ---
  const hex = n => Array.from({ length: n }, () =>
    '0123456789ABCDEF'[Math.floor(Math.random() * 16)]).join('');
  document.querySelectorAll('.mo-session').forEach(el => {
    el.innerHTML = 'Session <b>' + hex(4) + '-' + hex(4) + '</b>';
  });

  // --- Decrypt-in effect for headings marked data-decrypt ---
  const GLYPHS = '0123456789ABCDEF#%&@$*+=<>/\\[]{}';
  function decrypt(el) {
    const finalText = el.textContent;
    if (reduceMotion || !finalText.trim()) return;
    el.setAttribute('aria-label', finalText);
    const total = 28;
    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      const revealed = Math.floor((frame / total) * finalText.length);
      let out = '';
      for (let i = 0; i < finalText.length; i++) {
        const ch = finalText[i];
        out += (i < revealed || ch === ' ')
          ? ch
          : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      el.textContent = out;
      if (frame >= total) {
        clearInterval(timer);
        el.textContent = finalText;
      }
    }, 40);
  }
  document.querySelectorAll('[data-decrypt]').forEach(decrypt);
})();
