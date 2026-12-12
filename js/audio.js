(function(){
  window.App = window.App || {};
  var SRC = 'audio/NewJeans_Bubble_Gum_Official_MV.mp3';
  App.initAudio = function (btn) {
    var el = new Audio(SRC);
    el.loop = true; el.preload = 'metadata';
    var wantPlay = false, fade = null;
    function paint(on) {
      btn.setAttribute('aria-pressed', String(on));
      btn.querySelector('.music__text').textContent = on ? 'Nhạc: bật' : 'Nhạc: tắt';
    }
    // Fade in by step count, never by reading volume back (iOS ignores volume writes).
    function fadeIn(target, ms) {
      clearInterval(fade);
      var steps = Math.max(1, Math.round(ms / 50)), i = 0;
      try { el.volume = 0; } catch (e) {}
      fade = setInterval(function () {
        i++;
        try { el.volume = Math.min(target, target * i / steps); } catch (e) {}
        if (i >= steps) clearInterval(fade);
      }, 50);
    }
    function play() {
      if (wantPlay) return;
      wantPlay = true; paint(true);
      var p = el.play();
      if (p && p.catch) p.catch(function () { wantPlay = false; paint(false); clearInterval(fade); });
      fadeIn(0.6, 1500);
    }
    function pause() { wantPlay = false; paint(false); clearInterval(fade); el.pause(); }
    function toggle() { if (wantPlay) pause(); else play(); return wantPlay; }
    btn.addEventListener('click', toggle);
    paint(false);
    return { play: play, toggle: toggle };
  };
})();
