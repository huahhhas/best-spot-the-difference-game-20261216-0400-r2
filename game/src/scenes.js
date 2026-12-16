// scenes.js — eight original postcard scenes, drawn entirely in code.
// draw(c, twin): twin=false is the original, twin=true plants the changes.
// Every diff lists where it hides, so clicks, hints and markers agree.
import { W, H, seeded, sky, ground, circ, ell, rr, poly, line, ring, cloud, sun,
  starField, pine, roundTree, house, lampPost, bird, flowers, grassTufts,
  balloon, flag, cat, signPost, vignette } from './paint.js';

const D = (x, y, r, label) => ({ x, y, r, label });

/* 1 ─ Harbor at Dawn (easy warm-up, big bold changes) */
export function drawHarbor(c, t) {
  sky(c, '#3a5a9c', '#e88ca0', '#ffd9a0', 400);
  if (t) sun(c, 140, 105, 34, '#ff8fab'); else sun(c, 140, 105, 46);
  cloud(c, 300, 70, .8, 'rgba(255,214,224,.9)');
  if (!t) cloud(c, 470, 105, 1, 'rgba(255,230,220,.95)');
  cloud(c, 640, 62, .65, 'rgba(255,214,224,.85)');
  bird(c, 360, 150, 1); bird(c, 415, 128, .8); if (!t) bird(c, 520, 158, 1.1);
  bird(c, 565, 120, .75);
  poly(c, [0, 400, 0, 300, 190, 238, 360, 400], '#5b7fa6');          // far headland
  poly(c, [800, 400, 800, 270, 640, 330, 540, 400], '#47688f');
  // lighthouse on the right rocks
  ell(c, 688, 408, 86, 30, '#5d4a3a'); ell(c, 655, 392, 44, 22, '#75604c');
  poly(c, [662, 400, 714, 400, 704, 238, 672, 238], '#fff7e6');
  const stripe = t ? '#118ab2' : '#e63946';
  poly(c, [666, 362, 710, 362, 707, 322, 669, 322], stripe);
  poly(c, [670, 292, 706, 292, 704, 262, 672, 262], stripe);
  rr(c, 664, 214, 48, 28, 5, '#26304d');
  circ(c, 688, 228, 11, t ? '#8ecae6' : '#ffe45e');
  poly(c, [658, 216, 718, 216, 688, 188], '#e63946');
  rr(c, 680, 372, 16, 28, 7, '#26304d');
  // harbour houses, left shore
  ell(c, 130, 416, 190, 34, '#7a5c40');
  house(c, 36, 408, 104, 92, '#ffe5ec', t ? '#118ab2' : '#e63946');
  house(c, 152, 412, 92, 76, '#fef9c3', '#f77f00');
  rr(c, 178, 356, 24, 24, 4, t ? '#33415c' : '#ffe45e');
  pine(c, 272, 414, .9); pine(c, 306, 420, .7);
  // sea
  ground(c, 400, '#1d7a9c', '#0b4f6c');
  const rnd = seeded(11);
  for (let i = 0; i < 46; i++) {
    const x = rnd() * W, y = 414 + rnd() * 168, w = 16 + rnd() * 42;
    line(c, x, y, x + w, y, i % 3 ? 'rgba(255,255,255,.35)' : 'rgba(255,209,102,.55)', 3.4);
  }
  ell(c, 140, 452, 60, 10, 'rgba(255,209,102,.4)');
  // sailboat centre
  line(c, 330, 452, 330, 338, '#5b3a1e', 6);
  poly(c, [338, 348, 338, 444, 404, 444], t ? '#8338ec' : '#ffffff');
  poly(c, [322, 366, 322, 444, 268, 444], '#ffd166');
  flag(c, 330, 342, .62, t ? '#06d6a0' : '#e63946');
  poly(c, [262, 452, 412, 452, 384, 488, 290, 488], '#9c6644');
  rr(c, 262, 444, 150, 12, 5, '#7a4a21');
  // little boat right
  line(c, 520, 492, 520, 420, '#5b3a1e', 5);
  poly(c, [527, 428, 527, 486, 572, 486], '#ffffff');
  if (!t) poly(c, [527, 448, 527, 466, 552, 466], '#e63946');
  poly(c, [513, 438, 513, 486, 478, 486], '#8ecae6');
  poly(c, [470, 492, 582, 492, 560, 516, 492, 516], '#118ab2');
  // buoy + pier + cat
  circ(c, 440, 536, 17, t ? '#06d6a0' : '#fb8500'); rr(c, 424, 530, 32, 9, 4, '#fff7e6');
  line(c, 440, 519, 440, 500, '#26304d', 4); circ(c, 440, 496, 6, '#e63946');
  rr(c, 0, 540, 250, 16, 4, '#8a5a33');
  for (let x = 18; x < 240; x += 44) rr(c, x, 552, 12, 40, 3, '#6b4226');
  lampPost(c, 222, 542, .92, t ? '#5b6bb3' : '#ffe9a8');
  cat(c, 96, 540, 1.05, t ? '#8d99ae' : '#f4a259');
  rr(c, 140, 516, 34, 24, 4, '#e63946'); rr(c, 146, 506, 22, 12, 3, '#ffd166');
  vignette(c);
}

/* 2 ─ Alpine Village */
export function drawAlpine(c, t) {
  sky(c, '#7ec8e3', '#bfe9f5', '#eafcff', 470);
  sun(c, 688, 92, 40);
  cloud(c, 150, 78, .9); if (!t) cloud(c, 420, 60, .75); cloud(c, 580, 140, .6);
  // snowy peaks
  poly(c, [-40, 430, 180, 130, 400, 430], '#6d8ea0');
  poly(c, [180, 130, 128, 218, 168, 196, 196, 226, 232, 200], '#ffffff');
  poly(c, [250, 430, 470, 96, 690, 430], '#5b7d94');
  poly(c, [470, 96, 408, 196, 448, 172, 478, 206, 522, 178], t ? '#ff8fab' : '#ffffff');
  poly(c, [540, 430, 700, 210, 840, 430], '#7595a8');
  poly(c, [700, 210, 662, 268, 692, 250, 716, 276, 738, 254], '#ffffff');
  if (!t) { circ(c, 470, 96, 9, '#e63946'); line(c, 470, 96, 470, 122, '#26304d', 4); }
  ground(c, 418, '#57b26a', '#2e7d46');
  ell(c, 400, 640, 560, 190, '#6fc47c');
  // chalets
  house(c, 70, 512, 150, 108, '#fff3d6', t ? '#2a9d8f' : '#b23a48');
  rr(c, 84, 452, 30, 30, 4, '#ffe45e'); rr(c, 176, 452, 30, 30, 4, t ? '#33415c' : '#ffe45e');
  flowerBox(c, 84, 488); flowerBox(c, 176, 488);
  house(c, 330, 530, 170, 122, '#ffe5ec', '#7f4f24');
  rr(c, 438, 386, 26, 52, 4, '#9c6644');                       // chimney
  if (!t) { circ(c, 452, 368, 13, 'rgba(255,255,255,.9)'); circ(c, 466, 344, 17, 'rgba(255,255,255,.75)');
    circ(c, 484, 316, 21, 'rgba(255,255,255,.55)'); }
  house(c, 600, 516, 140, 100, '#e0fbfc', '#3d5a80');
  // cable car
  line(c, 40, 210, 760, 300, '#26304d', 3.4);
  const cx = t ? 268 : 300;
  line(c, cx, 240, cx, 272, '#26304d', 5);
  rr(c, cx - 34, 272, 68, 52, 10, t ? '#ffd166' : '#e63946');
  rr(c, cx - 26, 280, 52, 24, 5, '#caf0f8');
  // pines, path, fence, cow, sign
  pine(c, 268, 540, 1.15); pine(c, 560, 552, 1.3); pine(c, 44, 566, 1); pine(c, 764, 560, 1.2);
  if (!t) pine(c, 640, 586, .85);
  poly(c, [386, 600, 452, 600, 428, 528, 404, 528], '#e8d5a8');
  for (let x = 20; x < 780; x += 56) if (x < 350 || x > 470) rr(c, x, 556, 9, 34, 3, '#8a5a33');
  line(c, 10, 568, 350, 568, '#8a5a33', 6); line(c, 480, 568, 790, 568, '#8a5a33', 6);
  cow(c, 150, 580, 1, t);
  signPost(c, 716, 600, .95, '#2a9d8f', t ? 'LAKE →' : 'PEAK →');
  flowers(c, 23, 42, 500, 592, ['#ff5d8f', '#ffd166', '#ffffff', '#c77dff']);
  bird(c, 250, 120, .9); if (t) bird(c, 120, 170, 1);
  vignette(c);
}
function flowerBox(c, x, y) {
  rr(c, x - 4, y, 38, 12, 4, '#7a4a21');
  circ(c, x + 5, y - 2, 6, '#ff5d8f'); circ(c, x + 16, y - 4, 6, '#ffd166'); circ(c, x + 27, y - 2, 6, '#e63946');
}
function cow(c, x, y, s, t) {
  ell(c, x, y - 34 * s, 46 * s, 28 * s, '#ffffff');
  circ(c, x - 16 * s, y - 44 * s, 15 * s, t ? '#7f4f24' : '#26304d');
  circ(c, x + 20 * s, y - 26 * s, 12 * s, '#26304d');
  ell(c, x + 52 * s, y - 48 * s, 20 * s, 17 * s, '#ffffff');
  ell(c, x + 62 * s, y - 40 * s, 12 * s, 9 * s, '#ffb3c1');
  circ(c, x + 48 * s, y - 54 * s, 3.4 * s, '#26304d');
  poly(c, [x + 38 * s, y - 62 * s, x + 30 * s, y - 76 * s, x + 46 * s, y - 66 * s], '#e8d5a8');
  for (const dx of [-32, -12, 22, 38]) rr(c, x + dx * s, y - 22 * s, 10 * s, 24 * s, 4, '#f1faee');
  line(c, x - 46 * s, y - 44 * s, x - 56 * s, y - 8 * s, '#26304d', 5 * s);
  if (!t) { circ(c, x + 30 * s, y - 18 * s, 8 * s, '#ffd166'); }
}

/* 3 ─ Coral Reef */
export function drawReef(c, t) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#48cae4'); g.addColorStop(.55, '#0096c7'); g.addColorStop(1, '#023e8a');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 5; i++) poly(c, [90 + i * 160, 0, 150 + i * 160, 0, 90 + i * 160, 430, 20 + i * 160, 430],
    'rgba(255,255,255,.10)');
  ell(c, 400, 648, 560, 110, '#f4e3b2'); ell(c, 120, 620, 260, 70, '#ecd28f');
  // corals + seaweed
  coral(c, 90, 560, 1.2, '#ff5d8f'); coral(c, 700, 566, 1.35, t ? '#8338ec' : '#ff8500');
  coral(c, 560, 584, .9, '#ff5d8f'); coral(c, 240, 588, .8, '#ffb703');
  seaweed(c, 170, 590, 1.1); seaweed(c, 640, 592, 1.25); if (!t) seaweed(c, 430, 594, .9);
  starfish(c, 330, 556, 1, t ? '#06d6a0' : '#fb8500');
  starfish(c, 620, 540, .75, '#ff5d8f');
  shell(c, 470, 574, 1, t);
  // turtle
  ell(c, 250, 250, 74, 48, '#2a9d8f'); ell(c, 250, 244, 56, 36, '#40916c');
  for (const [dx, dy] of [[-30, -12], [0, -20], [30, -12], [-16, 12], [18, 12]])
    poly(c, [250 + dx, 232 + dy, 268 + dx, 244 + dy, 250 + dx, 258 + dy, 232 + dx, 244 + dy], '#74c69d');
  circ(c, 336, 238, 21, '#74c69d'); circ(c, 343, 233, 4, '#023047');
  ell(c, 196, 292, 30, 13, '#74c69d', .7); ell(c, 308, 294, 30, 13, '#74c69d', -.7);
  if (t) circ(c, 336, 210, 10, '#ffd166');                     // turtle's party hat dot -> crown
  if (t) poly(c, [322, 222, 350, 222, 336, 196], '#ffd166');
  // fish school + hero fish
  const cols = ['#ffd166', '#ff5d8f', '#90e0ef', '#ffb703'];
  const rnd = seeded(37);
  for (let i = 0; i < 16; i++) {
    const x = 70 + rnd() * 660, y = 70 + rnd() * 300;
    if (Math.abs(x - 250) < 120 && Math.abs(y - 250) < 80) continue;
    fish(c, x, y, .55 + rnd() * .5, cols[i % 4], i % 2 ? 1 : -1);
  }
  fish(c, 590, 180, 1.5, t ? '#8338ec' : '#ff8500', -1);
  fish(c, 120, 400, 1.15, '#ffd166', 1);
  if (!t) fish(c, 690, 360, 1.05, '#ff5d8f', -1);
  // octopus
  ell(c, 452, 452, 44, 40, '#c77dff');
  for (let i = 0; i < 5; i++) {
    c.strokeStyle = '#c77dff'; c.lineWidth = 15; c.lineCap = 'round';
    c.beginPath(); c.moveTo(420 + i * 16, 484);
    c.quadraticCurveTo(408 + i * 20, 516, 428 + i * 16, 528); c.stroke();
  }
  circ(c, 436, 446, 6, '#26304d'); circ(c, 468, 446, 6, '#26304d');
  circ(c, 438, 444, 2, '#fff'); circ(c, 470, 444, 2, '#fff');
  if (t) { circ(c, 452, 404, 13, '#ffd166'); }                 // octopus bow
  if (t) { poly(c, [452, 404, 428, 390, 428, 418], '#ff5d8f'); poly(c, [452, 404, 476, 390, 476, 418], '#ff5d8f'); }
  // treasure chest + bubbles + anchor
  rr(c, 84, 486, 92, 58, 8, '#7a4a21'); rr(c, 84, 486, 92, 20, 8, '#9c6644');
  rr(c, 122, 486, 16, 58, 3, '#ffd166'); circ(c, 130, 518, 9, t ? '#e63946' : '#ffd166');
  bubbles(c, 130, 470, t ? 3 : 6); bubbles(c, 700, 300, 5); bubbles(c, 380, 160, 4);
  anchor(c, 742, 452, t);
  vignette(c);
}
function coral(c, x, y, s, color) {
  c.strokeStyle = color; c.lineCap = 'round';
  for (const [dx, h, w] of [[0, 74, 17], [-30, 52, 13], [30, 58, 13], [-52, 34, 10], [54, 38, 10]]) {
    c.lineWidth = w * s; c.beginPath(); c.moveTo(x + dx * s, y);
    c.quadraticCurveTo(x + dx * 1.25 * s, y - h * .6 * s, x + dx * 1.45 * s, y - h * s); c.stroke();
    circ(c, x + dx * 1.45 * s, y - h * s, w * .42 * s, '#ffffff');
  }
}
function seaweed(c, x, y, s) {
  c.strokeStyle = '#1d7a44'; c.lineCap = 'round';
  for (const dx of [-16, 0, 16]) {
    c.lineWidth = 11 * s; c.beginPath(); c.moveTo(x + dx * s, y);
    c.bezierCurveTo(x + (dx - 22) * s, y - 60 * s, x + (dx + 22) * s, y - 110 * s, x + dx * s, y - 158 * s);
    c.stroke();
  }
}
function fish(c, x, y, s, color, dir) {
  ell(c, x, y, 30 * s, 17 * s, color);
  poly(c, [x - dir * 26 * s, y, x - dir * 48 * s, y - 18 * s, x - dir * 48 * s, y + 18 * s], color);
  poly(c, [x - 4 * s, y - 14 * s, x + 10 * s, y - 26 * s, x + 14 * s, y - 12 * s], color);
  circ(c, x + dir * 17 * s, y - 4 * s, 4 * s, '#023047');
  c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 4 * s;
  c.beginPath(); c.arc(x + dir * 6 * s, y, 13 * s, -1.1, 1.1); c.stroke();
}
function starfish(c, x, y, s, color) {
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + i * Math.PI * 2 / 5;
    ell(c, x + Math.cos(a) * 17 * s, y + Math.sin(a) * 17 * s, 17 * s, 9 * s, color, a);
  }
  circ(c, x, y, 11 * s, color); circ(c, x, y, 4 * s, '#fff7e6');
}
function shell(c, x, y, s, t) {
  for (let i = 0; i < 5; i++) {
    const a = Math.PI + i * Math.PI / 4;
    ell(c, x + Math.cos(a) * 20 * s, y + Math.sin(a) * 14 * s, 20 * s, 11 * s,
      i % 2 ? '#ffb3c1' : '#ff8fab', a);
  }
  if (t) circ(c, x, y - 8 * s, 10 * s, '#ffffff');            // pearl appears
  circ(c, x, y + 4 * s, 8 * s, '#ff5d8f');
}
function bubbles(c, x, y, n) {
  for (let i = 0; i < n; i++) {
    const bx = x + Math.sin(i * 1.7) * 16, by = y - i * 34;
    ring(c, bx, by, 7 + (i % 3) * 3.4, 'rgba(255,255,255,.85)', 2.6);
    circ(c, bx - 3, by - 3, 2.2, '#ffffff');
  }
}
function anchor(c, x, y, t) {
  c.strokeStyle = '#5b6bb3'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.arc(x, y - 52, 13, 0, 7); c.stroke();
  line(c, x, y - 40, x, y + 46, '#5b6bb3', 9);
  line(c, x - 28, y - 22, x + 28, y - 22, '#5b6bb3', 8);
  c.beginPath(); c.arc(x, y + 12, 38, .25, Math.PI - .25); c.stroke();
  if (!t) { poly(c, [x - 44, y + 34, x - 22, y + 40, x - 36, y + 56], '#5b6bb3'); }
  poly(c, [x + 44, y + 34, x + 22, y + 40, x + 36, y + 56], '#5b6bb3');
}
