import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';

function setup() {
  const log = { played: 0, paused: 0 };
  class FakeAudio {            // iOS: volume is read-only, always 1
    constructor() { this.loop = false; }
    get volume() { return 1; } set volume(v) {}
    play() { log.played++; return Promise.resolve(); }
    pause() { log.paused++; }
  }
  const btn = { _a: {}, _t: { textContent: '' },
    setAttribute(k, v) { this._a[k] = v; }, querySelector() { return this._t; },
    addEventListener(e, f) { this.click = f; } };
  const ctx = { window: {}, Audio: FakeAudio, setInterval, clearInterval, setTimeout, clearTimeout };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(new URL('../js/audio.js', import.meta.url), 'utf8'), ctx);
  return { api: ctx.App.initAudio(btn), btn, log };
}

test('toggle off pauses the audio immediately even when volume cannot change (iOS)', () => {
  const { api, btn, log } = setup();
  api.play();
  assert.equal(log.played, 1);
  btn.click();                         // user taps "Nhạc: bật" to turn it off
  assert.equal(log.paused, 1);
  assert.equal(btn._a['aria-pressed'], 'false');
});

test('play() twice starts the audio once', () => {
  const { api, log } = setup();
  api.play(); api.play();
  assert.equal(log.played, 1);
});
