(function(){
  window.App = window.App || {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  App.reduced = reduced;
  function fit(c) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    var x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); return x;
  }

  App.startSnow = function (canvas) {
    if (reduced) return { stop: function () {} };
    var ctx = fit(canvas), n = innerWidth < 600 ? 55 : 110, flakes = [], run = true, raf;
    for (var i = 0; i < n; i++) flakes.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: 1 + Math.random() * 2.6, vy: 0.4 + Math.random() * 1.1, ph: Math.random() * 6.28, a: 0.35 + Math.random() * 0.5 });
    addEventListener('resize', function () { ctx = fit(canvas); });
    function frame(t) {
      if (!run) return;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy; f.x += Math.sin(t / 1500 + f.ph) * 0.35;
        if (f.y > innerHeight + 5) { f.y = -5; f.x = Math.random() * innerWidth; }
        ctx.globalAlpha = f.a; ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { run = false; cancelAnimationFrame(raf); }
      else if (!run) { run = true; raf = requestAnimationFrame(frame); }
    });
    raf = requestAnimationFrame(frame);
    return { stop: function () { run = false; cancelAnimationFrame(raf); ctx.clearRect(0, 0, innerWidth, innerHeight); } };
  };

  App.burstConfetti = function (canvas, x, y) {
    if (reduced) return;
    var ctx = fit(canvas), colors = ['#B3202E', '#F2C46D', '#F7B2C7', '#F7F3EE', '#e8505b'], ps = [];
    for (var i = 0; i < 160; i++) {
      var a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, s = 6 + Math.random() * 11;
      ps.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, w: 6 + Math.random() * 7, h: 3 + Math.random() * 5,
        rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4, c: colors[i % colors.length] });
    }
    (function frame() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      var alive = 0;
      ps.forEach(function (p) {
        p.vy += 0.28; p.vx *= 0.992; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if (p.y < innerHeight + 20) alive++;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (alive) requestAnimationFrame(frame); else ctx.clearRect(0, 0, innerWidth, innerHeight);
    })();
  };
})();
