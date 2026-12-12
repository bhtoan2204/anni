(function(){
  function safe(fn) { try { fn(); } catch (e) { console.error(e); } }
  var audio = { play: function () {} };
  var snow = document.getElementById('snow'), confetti = document.getElementById('confetti');
  safe(function () { audio = App.initAudio(document.getElementById('music')); });
  // Gate first: nothing below may be able to leave the page stuck on the gift screen.
  App.initGate(function (pt) {
    safe(function () { audio.play(); });
    safe(function () { App.burstConfetti(confetti, pt.x, pt.y); });
  });
  safe(function () { App.startSnow(snow); });   // snow falls over the gift screen too
  safe(App.initCounter);
  safe(App.initReveal);
  safe(App.initParallax);
  safe(function () { App.initLightbox(document.getElementById('together')); });
  safe(function () { App.initStrip(document.querySelector('.strip')); });
  safe(function () { App.initLetter(document.getElementById('letter')); });
})();
