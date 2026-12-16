// audio.js — tiny synthesized sound effects, no audio files.
// Starts muted until the first user gesture (browser autoplay rules).
let ctx = null, muted = false;

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

function tone(freq, dur, type = 'sine', gain = .16, when = 0, slide = 0) {
  if (muted) return;
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const t0 = ctx.currentTime + when;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t0);
    if (slide) osc.frequency.exponentialRampToValueAtTime(slide, t0 + dur);
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    osc.connect(g).connect(ctx.destination); osc.start(t0); osc.stop(t0 + dur);
  } catch { /* sound is decoration; never break the game */ }
}

export const sfx = {
  found(streak = 0) { tone(660 + streak * 60, .16, 'triangle', .2); tone(990 + streak * 60, .22, 'triangle', .18, .07); },
  wrong() { tone(190, .24, 'sawtooth', .1, 0, 120); },
  hint() { tone(1180, .3, 'sine', .14, 0, 1560); },
  tick() { tone(880, .06, 'square', .05); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, .34, 'triangle', .2, i * .13)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, .36, 'triangle', .16, i * .16)); },
  click() { tone(520, .07, 'triangle', .1); },
};
