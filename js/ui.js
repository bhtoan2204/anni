(function(){
  window.App = window.App || {};

  App.initGate = function (onOpen) {
    var gate = document.getElementById('gate'), btn = gate.querySelector('.gift'), opened = false;
    var sky = gate.querySelector('.gate__stars');
    if (sky) for (var i = 0; i < 70; i++) {
      var s = document.createElement('i'), z = 1 + Math.random() * 2.2;
      s.style.cssText = 'left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;--s:' + z + 'px;--t:' + (1.8 + Math.random() * 3) + 's;--dl:-' + (Math.random() * 4) + 's';
      sky.appendChild(s);
    }
    btn.addEventListener('click', function () {
      if (opened) return;
      opened = true; btn.setAttribute('aria-disabled', 'true');
      gate.classList.add('opening');
      setTimeout(function () {
        gate.classList.add('done'); document.body.classList.remove('locked');
        setTimeout(function () { gate.remove(); var m = document.getElementById('music'); if (m) m.focus(); }, 1000);
      }, App.reduced ? 100 : 1800);
      try {
        var r = btn.getBoundingClientRect();
        onOpen({ x: r.left + r.width / 2, y: r.top + r.height / 3 });
      } catch (e) { console.error(e); }
    });
  };

  App.initReveal = function () {
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach(function (i) { i.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    items.forEach(function (i) { io.observe(i); });
  };

  App.initParallax = function () {
    if (App.reduced) return;
    var img = document.querySelector('.hero__photo img'), ticking = false;
    addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(scrollY, innerHeight);
        img.style.transform = 'translateY(' + (y * 0.25) + 'px) scale(1.08)'; ticking = false;
      });
    }, { passive: true });
  };

  App.initLightbox = function (root) {
    var dlg = document.getElementById('lightbox'), img = dlg.querySelector('img'), last = null;
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-full]'); if (!b) return;
      last = b; img.src = b.dataset.full; img.alt = b.dataset.alt || '';
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target === img) dlg.close(); });
    dlg.addEventListener('close', function () { if (last) last.focus(); });
  };

  // Drag-to-scroll with a mouse. Touch and trackpad already scroll natively.
  App.initStrip = function (strip) {
    var down = false, startX = 0, startLeft = 0, lastX = 0, lastT = 0, vel = 0, raf = 0;
    function glide() {            // inertia: keep moving after release, slowing down
      strip.scrollLeft -= vel;
      vel *= 0.94;
      if (Math.abs(vel) > 0.4) raf = requestAnimationFrame(glide);
    }
    strip.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      cancelAnimationFrame(raf);
      down = true; startX = lastX = e.clientX; startLeft = strip.scrollLeft; lastT = performance.now(); vel = 0;
      strip.classList.add('dragging'); strip.setPointerCapture(e.pointerId);
    });
    strip.addEventListener('pointermove', function (e) {
      if (!down) return;
      strip.scrollLeft = startLeft - (e.clientX - startX);
      var now = performance.now(), dt = Math.max(1, now - lastT);
      vel = 0.8 * vel + 0.2 * ((e.clientX - lastX) / dt * 16);   // px per frame, smoothed
      lastX = e.clientX; lastT = now;
    });
    function end() {
      if (!down) return; down = false; strip.classList.remove('dragging');
      if (performance.now() - lastT > 80) vel = 0;               // paused before release: no fling
      if (!App.reduced && Math.abs(vel) > 0.4) raf = requestAnimationFrame(glide);
    }
    strip.addEventListener('pointerup', end);
    strip.addEventListener('pointercancel', end);
    strip.addEventListener('dragstart', function (e) { e.preventDefault(); });
  };

  App.initLetter = function (root) {
    var btn = root.querySelector('.envelope__btn'), body = root.querySelector('.envelope__letter');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open)); body.classList.toggle('open', open);
      btn.querySelector('.envelope__label').textContent = open ? 'Gấp thư lại' : 'Bấm để mở thư';
    });
    document.getElementById('hearts').addEventListener('click', App.burstHearts);
  };

  App.burstHearts = function () {
    if (App.reduced) return;
    for (var i = 0; i < 18; i++) (function (i) {
      setTimeout(function () {
        var h = document.createElement('span'); h.className = 'heart'; h.textContent = '♥'; h.setAttribute('aria-hidden', 'true');
        h.style.left = (5 + Math.random() * 90) + 'vw'; h.style.fontSize = (18 + Math.random() * 28) + 'px';
        h.style.color = Math.random() > 0.5 ? '#B3202E' : '#F7B2C7';
        h.style.setProperty('--d', (3 + Math.random() * 2.5) + 's');
        h.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
        h.style.setProperty('--rot', (Math.random() * 60 - 30) + 'deg');
        document.body.appendChild(h);
        h.addEventListener('animationend', function () { h.remove(); });
      }, i * 90);
    })(i);
  };
})();
