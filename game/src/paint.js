// paint.js — shared canvas helpers for every postcard scene.
// All scenes draw in an 800x600 space with a seeded RNG, so the original
// and its twin are pixel-identical except for the planted differences.

export const W = 800, H = 600;

export function seeded(seed) {           // deterministic pseudo-random
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

export function sky(c, top, mid, low, split = 430) {
  const g = c.createLinearGradient(0, 0, 0, split);
  g.addColorStop(0, top); g.addColorStop(.62, mid); g.addColorStop(1, low);
  c.fillStyle = g; c.fillRect(0, 0, W, split);
}
export function ground(c, y, color, color2) {
  const g = c.createLinearGradient(0, y, 0, H);
  g.addColorStop(0, color); g.addColorStop(1, color2 || color);
  c.fillStyle = g; c.fillRect(0, y, W, H - y);
}
export function circ(c, x, y, r, fill) {
  c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill();
}
export function rr(c, x, y, w, h, r, fill) {
  c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
export function poly(c, pts, fill) {
  c.fillStyle = fill; c.beginPath(); c.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.closePath(); c.fill();
}
export function line(c, x1, y1, x2, y2, color, width = 4) {
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
export function ring(c, x, y, r, color, width = 7) {
  c.strokeStyle = color; c.lineWidth = width;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
}
export function cloud(c, x, y, s, fill = 'rgba(255,255,255,.92)') {
  ell(c, x, y, 52 * s, 24 * s, fill); ell(c, x - 38 * s, y + 8 * s, 36 * s, 18 * s, fill);
  ell(c, x + 40 * s, y + 8 * s, 38 * s, 19 * s, fill); ell(c, x + 4 * s, y - 16 * s, 34 * s, 22 * s, fill);
}
export function sun(c, x, y, r, core = '#ffd166', glow = 'rgba(255,209,102,.35)') {
  circ(c, x, y, r * 1.9, glow); circ(c, x, y, r * 1.35, glow); circ(c, x, y, r, core);
}
export function starField(c, seed, n, ymax = 330, color = '#ffffff') {
  const rnd = seeded(seed);
  for (let i = 0; i < n; i++) {
    const x = rnd() * W, y = rnd() * ymax, r = .8 + rnd() * 2.1;
    circ(c, x, y, r, color);
    if (r > 2.3) { line(c, x - 7, y, x + 7, y, color, 1.6); line(c, x, y - 7, x, y + 7, color, 1.6); }
  }
}
export function pine(c, x, y, s, dark = '#14532d', light = '#1d7a44') {
  rr(c, x - 5 * s, y - 26 * s, 10 * s, 28 * s, 3, '#6b4226');
  for (let i = 0; i < 3; i++) {
    const w = (46 - i * 11) * s, top = y - (58 + i * 34) * s;
    poly(c, [x - w, top + 52 * s, x + w, top + 52 * s, x, top], i % 2 ? light : dark);
  }
}
export function roundTree(c, x, y, s, leaf = '#2e9e57', leaf2 = '#57c46a', fruit = null) {
  rr(c, x - 6 * s, y - 52 * s, 12 * s, 54 * s, 4, '#7a4a21');
  circ(c, x, y - 88 * s, 44 * s, leaf); circ(c, x - 34 * s, y - 64 * s, 30 * s, leaf2);
  circ(c, x + 34 * s, y - 64 * s, 30 * s, leaf); circ(c, x, y - 112 * s, 30 * s, leaf2);
  if (fruit) { const rnd = seeded(x * 7 + y);
    for (let i = 0; i < 9; i++) circ(c, x + (rnd() - .5) * 72 * s, y - (58 + rnd() * 62) * s, 5.5 * s, fruit); }
}
export function house(c, x, y, w, h, wall, roof, win = '#ffe9a8') {
  rr(c, x, y - h, w, h, 4, wall);
  poly(c, [x - 12, y - h + 4, x + w + 12, y - h + 4, x + w / 2, y - h - h * .52], roof);
  rr(c, x + w / 2 - 13, y - 46, 26, 46, 10, '#5b3a1e'); circ(c, x + w / 2 + 7, y - 23, 3.4, '#ffd166');
  rr(c, x + 14, y - h + 26, 26, 26, 4, win); rr(c, x + w - 40, y - h + 26, 26, 26, 4, win);
  line(c, x + 27, y - h + 26, x + 27, y - h + 52, '#8a6d3b', 3);
  line(c, x + w - 27, y - h + 26, x + w - 27, y - h + 52, '#8a6d3b', 3);
}
export function lampPost(c, x, y, s, bulb = '#ffe9a8') {
  line(c, x, y, x, y - 92 * s, '#26304d', 7 * s);
  circ(c, x, y - 104 * s, 17 * s, 'rgba(255,233,168,.35)'); circ(c, x, y - 104 * s, 10 * s, bulb);
  poly(c, [x - 16 * s, y - 112 * s, x + 16 * s, y - 112 * s, x, y - 130 * s], '#26304d');
}
export function bird(c, x, y, s, color = '#26304d') {
  c.strokeStyle = color; c.lineWidth = 3.4 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 11 * s, y, 11 * s, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
  c.beginPath(); c.arc(x + 11 * s, y, 11 * s, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
}
export function flowers(c, seed, n, y0, y1, colors) {
  const rnd = seeded(seed);
  for (let i = 0; i < n; i++) {
    const x = 14 + rnd() * (W - 28), y = y0 + rnd() * (y1 - y0);
    circ(c, x, y, 4.6, colors[i % colors.length]); circ(c, x, y, 1.9, '#fff7e6');
  }
}
export function grassTufts(c, seed, n, y0, y1, color = '#1d7a44') {
  const rnd = seeded(seed);
  for (let i = 0; i < n; i++) {
    const x = rnd() * W, y = y0 + rnd() * (y1 - y0);
    line(c, x, y, x - 6, y - 15, color, 3); line(c, x + 5, y, x + 6, y - 18, color, 3);
    line(c, x + 10, y, x + 16, y - 13, color, 3);
  }
}
export function balloon(c, x, y, s, color) {
  ell(c, x, y, 30 * s, 37 * s, color);
  ell(c, x - 11 * s, y - 14 * s, 9 * s, 15 * s, 'rgba(255,255,255,.45)', -.5);
  poly(c, [x - 6 * s, y + 36 * s, x + 6 * s, y + 36 * s, x, y + 47 * s], color);
  c.strokeStyle = '#26304d'; c.lineWidth = 2.2;
  c.beginPath(); c.moveTo(x, y + 47 * s);
  c.quadraticCurveTo(x + 12 * s, y + 78 * s, x, y + 108 * s); c.stroke();
}
export function flag(c, x, y, s, color) {          // pennant on a pole
  line(c, x, y, x, y - 74 * s, '#5b3a1e', 5 * s);
  poly(c, [x, y - 74 * s, x + 52 * s, y - 60 * s, x, y - 44 * s], color);
}
export function cat(c, x, y, s, fur = '#f4a259') {  // sitting cat, side view
  ell(c, x, y - 20 * s, 27 * s, 22 * s, fur);
  circ(c, x + 20 * s, y - 46 * s, 17 * s, fur);
  poly(c, [x + 8 * s, y - 58 * s, x + 13 * s, y - 76 * s, x + 20 * s, y - 60 * s], fur);
  poly(c, [x + 22 * s, y - 61 * s, x + 31 * s, y - 76 * s, x + 35 * s, y - 57 * s], fur);
  circ(c, x + 27 * s, y - 47 * s, 2.8 * s, '#26304d');
  c.strokeStyle = fur; c.lineWidth = 8 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 24 * s, y - 8 * s);
  c.quadraticCurveTo(x - 48 * s, y - 30 * s, x - 36 * s, y - 58 * s); c.stroke();
  line(c, x + 12 * s, y - 2 * s, x + 26 * s, y - 2 * s, fur, 8 * s);
}
export function signPost(c, x, y, s, board, text) {
  rr(c, x - 5 * s, y - 96 * s, 10 * s, 96 * s, 3, '#6b4226');
  rr(c, x - 52 * s, y - 128 * s, 104 * s, 38 * s, 7, board);
  c.fillStyle = '#fff7e6'; c.font = `900 ${21 * s}px Trebuchet MS, sans-serif`;
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y - 108 * s);
}
export function vignette(c) {                        // postcard edge shading
  const g = c.createRadialGradient(400, 300, 330, 400, 300, 560);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,10,40,.20)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}
