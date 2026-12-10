// Deterministic timeline: every CSS/Web animation is paused and seeked to an exact time,
// so each rendered frame is identical regardless of machine speed.
(function () {
  function splitWords() {
    document.querySelectorAll('.words').forEach(el => {
      const base = +(el.dataset.d || 0), step = +(el.dataset.step || 0.09);
      let i = 0;
      const walk = n => {
        [...n.childNodes].forEach(c => {
          if (c.nodeType === 3) {
            const frag = document.createDocumentFragment();
            c.textContent.split(/(\s+)/).forEach(p => {
              if (!p) return;
              if (/^\s+$/.test(p)) { frag.append(' '); return; }
              const s = document.createElement('span');
              s.className = 'w a wup';
              s.dataset.d = (base + step * i++).toFixed(3);
              s.textContent = p;
              frag.append(s);
            });
            c.replaceWith(frag);
          } else if (c.nodeType === 1 && !c.classList.contains('w')) walk(c);
        });
      };
      walk(el);
      el.removeAttribute('data-d');
    });
  }

  window.__setup = async function () {
    await document.fonts.ready;
    splitWords();
    const dur = +document.body.dataset.duration;
    document.querySelectorAll('[data-in]').forEach(s => {
      const tin = +s.dataset.in, tout = +s.dataset.out, f = +(s.dataset.fade || 0.5);
      s.querySelectorAll('[data-d]').forEach(el => { el.style.animationDelay = (tin + +el.dataset.d) + 's'; });
      const o = x => Math.min(1, Math.max(0, x / dur));
      const hidden = { opacity: 0, filter: 'blur(14px)', transform: 'scale(1.04)' };
      const shown = { opacity: 1, filter: 'blur(0px)', transform: 'scale(1)' };
      const gone = { opacity: 0, filter: 'blur(10px)', transform: 'scale(.97)' };
      const k = [];
      if (tin <= 0) k.push({ ...shown, offset: 0 });
      else { k.push({ ...hidden, offset: 0 }, { ...hidden, offset: o(tin) }, { ...shown, offset: o(tin + f) }); }
      if (tout < dur) { k.push({ ...shown, offset: o(tout - f) }, { ...gone, offset: o(tout) }, { ...gone, offset: 1 }); }
      else k.push({ ...shown, offset: 1 });
      s.animate(k, { duration: dur * 1000, fill: 'both', easing: 'linear' });
    });
    document.querySelectorAll('[data-d]').forEach(el => {
      if (!el.style.animationDelay) el.style.animationDelay = el.dataset.d + 's';
    });
    window.__seek(0);
  };

  const ease = x => 1 - Math.pow(1 - x, 3);
  window.__seek = function (t) {
    document.getAnimations().forEach(a => { a.pause(); a.currentTime = t * 1000; });
    document.querySelectorAll('[data-count]').forEach(el => {
      const [from, to, t0, t1] = el.dataset.count.split(',').map(Number);
      const p = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
      el.textContent = Math.round(from + (to - from) * ease(p));
    });
    return window.onSeek ? window.onSeek(t) : undefined;
  };
})();
