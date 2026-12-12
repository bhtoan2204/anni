(function (root) {
  // Classic script (works from file://), also requirable from node tests.
  function diffParts(from, to) {
    var ms = Math.max(0, to.getTime() - from.getTime());
    var s = Math.floor(ms / 1000);
    return {
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60
    };
  }

  var START = new Date('2025-12-07T00:00:00+07:00');
  var NOEL = new Date('2026-12-25T00:00:00+07:00');

  function initCounter() {
    var units = {};
    document.querySelectorAll('[data-u]').forEach(function (el) { units[el.dataset.u] = el; });
    var noel = document.getElementById('noel-text');
    function tick() {
      var now = new Date();
      var p = diffParts(START, now);
      for (var k in p) if (units[k]) units[k].textContent = String(p[k]);
      if (noel) {
        if (now >= NOEL) {
          noel.textContent = 'Giáng sinh vui vẻ nha bà xã.';
        } else {
          var n = diffParts(now, NOEL);
          noel.textContent = n.days > 0
            ? 'Còn ' + n.days + ' ngày ' + n.hours + ' giờ nữa là Noel. Mình đi chơi Noel nha bà xã.'
            : 'Còn ' + n.hours + ' giờ ' + n.minutes + ' phút nữa là Noel.';
        }
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  var api = { diffParts: diffParts, initCounter: initCounter };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.App = root.App || {}; root.App.diffParts = diffParts; root.App.initCounter = initCounter; }
})(typeof window !== 'undefined' ? window : globalThis);
