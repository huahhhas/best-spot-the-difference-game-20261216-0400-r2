// scenes2.js — postcards 4–8: night market, farm, rainy city, oasis, moon base.
import { W, H, seeded, sky, ground, circ, ell, rr, poly, line, ring, cloud, sun,
  starField, pine, roundTree, house, lampPost, bird, flowers, grassTufts,
  balloon, flag, cat, signPost, vignette } from './paint.js';

/* 4 ─ Neon Night Market */
export function drawMarket(c, t) {
  sky(c, '#1b1040', '#3b1d6e', '#7b2d8b', 470);
  starField(c, 41, 90, 300);
  circ(c, 106, 88, 34, '#f8f4d8'); circ(c, t ? 96 : 122, 78, 30, '#241458');  // moon phase
  // skyline
  const rnd = seeded(43);
  for (let x = -10; x < W; x += 74) {
    const h = 150 + rnd() * 130;
    rr(c, x, 470 - h, 66, h, 4, '#241458');
    for (let wy = 470 - h + 16; wy < 448; wy += 30)
      for (let wx = x + 10; wx < x + 52; wx += 22)
        if (rnd() > .42) rr(c, wx, wy, 12, 16, 2, rnd() > .3 ? '#ffd166' : '#90e0ef');
  }
  ground(c, 462, '#2d1b4e', '#1b1040');
  ell(c, 400, 640, 560, 150, '#3a2566');
  // string lights
  stringLights(c, 20, 238, 400, 300, t);
  stringLights(c, 400, 300, 786, 232, false);
  // stalls
  stall(c, 52, 548, 210, t ? '#06d6a0' : '#e63946', '#ffd166', 'FRUIT', t);
  stall(c, 300, 560, 220, '#8338ec', '#ff5d8f', t ? 'TOYS!' : 'CAKES', false);
  stall(c, 556, 548, 204, '#fb8500', '#118ab2', 'LAMPS', false);
  // lanterns hanging
  lantern(c, 168, 330, 1, '#ff5d8f'); lantern(c, 400, 356, 1.15, t ? '#06d6a0' : '#ffd166');
  if (!t) lantern(c, 640, 330, 1, '#90e0ef');
  // shoppers (simple happy silhouettes with hats)
  person(c, 272, 586, 1, '#ffd166', t ? '#e63946' : '#118ab2');
  person(c, 532, 592, 1.08, '#ff8fab', '#2a9d8f');
  if (!t) person(c, 668, 600, .92, '#90e0ef', '#fb8500');
  cat(c, 116, 596, .95, '#26304d');
  if (t) balloon(c, 736, 420, .8, '#ff5d8f');
  signPost(c, 400, 606, .8, '#e63946', t ? 'OPEN!' : 'NIGHT');
  vignette(c);
}
function stringLights(c, x1, y1, x2, y2, t) {
  const cols = ['#ffd166', '#ff5d8f', '#06d6a0', '#90e0ef', '#fb8500'];
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 56, x2, y2); c.stroke();
  for (let i = 1; i < 10; i++) {
    const u = i / 10, mx = (x1 + x2) / 2, my = Math.max(y1, y2) + 56;
    const x = (1 - u) ** 2 * x1 + 2 * (1 - u) * u * mx + u ** 2 * x2;
    const y = (1 - u) ** 2 * y1 + 2 * (1 - u) * u * my + u ** 2 * y2;
    if (t && i === 5) continue;                                // one bulb goes out
    circ(c, x, y + 12, 13, 'rgba(255,209,102,.30)');
    circ(c, x, y + 12, 7.5, cols[i % 5]);
  }
}
function stall(c, x, y, w, awning, stripe, label, t) {
  rr(c, x + 8, y - 118, 10, 118, 3, '#5b3a1e'); rr(c, x + w - 18, y - 118, 10, 118, 3, '#5b3a1e');
  rr(c, x, y - 74, w, 74, 6, '#7a4a21'); rr(c, x, y - 74, w, 16, 6, '#9c6644');
  for (let i = 0; i < 6; i++) poly(c, [x - 8 + i * (w + 16) / 6, y - 118, x - 8 + (i + 1) * (w + 16) / 6, y - 118,
    x - 2 + (i + 1) * (w + 16) / 6, y - 146, x - 14 + i * (w + 16) / 6, y - 146], i % 2 ? stripe : awning);
  rr(c, x + w / 2 - 52, y - 108, 104, 30, 7, '#fff7e6');
  c.fillStyle = '#26304d'; c.font = '900 20px Trebuchet MS, sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, x + w / 2, y - 92);
  const cols = ['#ff5d8f', '#ffd166', '#06d6a0', '#fb8500', '#c77dff', '#90e0ef'];
  for (let i = 0; i < 7; i++) circ(c, x + 24 + i * (w - 48) / 6, y - 34, 13, cols[i % 6]);
  for (let i = 0; i < 6; i++) circ(c, x + 36 + i * (w - 64) / 5, y - 56, 11, cols[(i + 3) % 6]);
  if (t) circ(c, x + w / 2, y - 34, 15, '#ffffff');            // one prize turns white
}
function lantern(c, x, y, s, color) {
  line(c, x, y - 58 * s, x, y - 30 * s, '#ffd166', 3);
  ell(c, x, y, 27 * s, 32 * s, color);
  ell(c, x, y, 15 * s, 32 * s, 'rgba(255,255,255,.28)');
  rr(c, x - 12 * s, y - 36 * s, 24 * s, 8 * s, 3, '#ffd166');
  rr(c, x - 12 * s, y + 28 * s, 24 * s, 8 * s, 3, '#ffd166');
  line(c, x, y + 36 * s, x, y + 56 * s, '#ffd166', 4);
}
function person(c, x, y, s, coat, hat) {
  rr(c, x - 17 * s, y - 72 * s, 34 * s, 58 * s, 13 * s, coat);
  circ(c, x, y - 90 * s, 17 * s, '#f2c29b');
  ell(c, x, y - 104 * s, 24 * s, 8 * s, hat); rr(c, x - 14 * s, y - 122 * s, 28 * s, 20 * s, 6 * s, hat);
  line(c, x - 8 * s, y - 14 * s, x - 10 * s, y, '#26304d', 9 * s);
  line(c, x + 8 * s, y - 14 * s, x + 12 * s, y, '#26304d', 9 * s);
  circ(c, x - 6 * s, y - 92 * s, 2.6 * s, '#26304d'); circ(c, x + 6 * s, y - 92 * s, 2.6 * s, '#26304d');
}

/* 5 ─ Autumn Farm at Dusk */
export function drawFarm(c, t) {
  sky(c, '#7b2d8b', '#e65c7a', '#ffb703', 420);
  sun(c, 400, 356, 58, '#ffdf8e');
  cloud(c, 150, 92, .95, 'rgba(255,196,214,.9)'); cloud(c, 640, 76, .8, 'rgba(255,196,214,.85)');
  if (!t) cloud(c, 420, 140, .7, 'rgba(255,220,200,.9)');
  bird(c, 240, 170, 1, '#3b1d4e'); bird(c, 300, 146, .8, '#3b1d4e'); if (t) bird(c, 560, 180, 1.1, '#3b1d4e');
  poly(c, [0, 430, 0, 340, 260, 300, 520, 430], '#8e5ea2');
  poly(c, [800, 430, 800, 330, 560, 306, 360, 430], '#7a4a8f');
  ground(c, 408, '#d98e4a', '#a85f2a');
  // wheat field stripes
  for (let i = 0; i < 9; i++) poly(c, [i * 96 - 30, 600, i * 96 + 26, 600, 430 + i * 18, 428, 402 + i * 18, 428],
    i % 2 ? 'rgba(255,209,102,.35)' : 'rgba(146,64,14,.22)');
  // barn
  rr(c, 84, 330, 216, 168, 6, '#c1121f');
  poly(c, [66, 338, 318, 338, 192, 238], t ? '#3d5a80' : '#780000');
  rr(c, 150, 398, 84, 100, 5, '#780000');
  line(c, 150, 398, 234, 498, '#fff7e6', 8); line(c, 234, 398, 150, 498, '#fff7e6', 8);
  rr(c, 166, 318, 52, 52, 6, '#fff7e6'); rr(c, 174, 326, 36, 36, 4, t ? '#33415c' : '#ffe45e');
  circ(c, 192, 282, 17, '#fff7e6'); circ(c, 192, 282, 12, t ? '#06d6a0' : '#e63946');
  flag(c, 192, 248, .8, '#ffd166');
  // silo + windmill
  rr(c, 330, 300, 64, 198, 8, '#adb5bd'); ell(c, 362, 302, 32, 20, '#6c757d');
  for (let y = 340; y < 490; y += 36) line(c, 332, y, 392, y, '#868e96', 4);
  windmill(c, 668, 498, t);
  // trees, hay, pumpkins, tractor, fence
  roundTree(c, 486, 500, 1.15, '#d95d39', '#f2a541', t ? '#ffd166' : '#e63946');
  roundTree(c, 56, 540, .95, '#bc4749', '#e07a5f');
  if (!t) roundTree(c, 590, 528, .8, '#d95d39', '#f2a541');
  hayBale(c, 430, 548, 1); hayBale(c, t ? 250 : 214, 566, .85);
  pumpkin(c, 120, 566, 1); pumpkin(c, 168, 578, .8); if (t) pumpkin(c, 640, 572, 1.05);
  tractor(c, 700, 566, t);
  for (let x = 16; x < 790; x += 62) rr(c, x, 506, 9, 36, 3, '#7a4a21');
  line(c, 6, 518, 794, 518, '#7a4a21', 6); line(c, 6, 534, 794, 534, '#7a4a21', 6);
  flowers(c, 53, 26, 540, 594, ['#ffd166', '#ff8fab', '#ffffff']);
  vignette(c);
}
function windmill(c, x, y, t) {
  poly(c, [x - 42, y, x + 42, y, x + 16, y - 196, x - 16, y - 196], '#8d99ae');
  rr(c, x - 15, y - 64, 30, 64, 12, '#5b3a1e');
  const blades = t ? 3 : 4;
  for (let i = 0; i < blades; i++) {
    const a = i * Math.PI * 2 / 4 + .5;
    poly(c, [x, y - 212, x + Math.cos(a) * 86, y - 212 + Math.sin(a) * 86,
      x + Math.cos(a + .34) * 62, y - 212 + Math.sin(a + .34) * 62], '#fff7e6');
  }
  circ(c, x, y - 212, 13, '#e63946');
}
function hayBale(c, x, y, s) {
  circ(c, x, y, 30 * s, '#f2c14e'); ring(c, x, y, 20 * s, '#d99a26', 5 * s);
  ring(c, x, y, 10 * s, '#d99a26', 4 * s);
}
function pumpkin(c, x, y, s) {
  ell(c, x, y, 30 * s, 24 * s, '#fb8500');
  ell(c, x - 15 * s, y, 17 * s, 23 * s, '#f3722c'); ell(c, x + 15 * s, y, 17 * s, 23 * s, '#f3722c');
  rr(c, x - 5 * s, y - 34 * s, 10 * s, 14 * s, 4, '#2a9d4f');
}
function tractor(c, x, y, t) {
  rr(c, x - 58, y - 52, 78, 40, 9, t ? '#118ab2' : '#2a9d4f');
  rr(c, x - 6, y - 96, 52, 52, 8, t ? '#118ab2' : '#2a9d4f');
  rr(c, x + 2, y - 88, 36, 34, 5, '#caf0f8');
  line(c, x - 48, y - 52, x - 48, y - 88, '#26304d', 8);
  circ(c, x + 26, y - 16, 27, '#26304d'); circ(c, x + 26, y - 16, 12, '#ffd166');
  circ(c, x - 44, y - 8, 18, '#26304d'); circ(c, x - 44, y - 8, 8, '#ffd166');
  if (!t) { circ(c, x - 48, y - 102, 9, 'rgba(255,255,255,.85)'); circ(c, x - 40, y - 122, 12, 'rgba(255,255,255,.6)'); }
}

/* 6 ─ Rainy City Corner */
export function drawCity(c, t) {
  sky(c, '#3d5a80', '#6d8ea0', '#a8c3cf', 500);
  cloud(c, 170, 82, 1.25, '#5b7d94'); cloud(c, 470, 62, 1.1, '#4a6b82'); cloud(c, 700, 96, 1, '#5b7d94');
  // buildings with lit windows
  building(c, 24, 500, 168, 330, '#7f5539', t);
  building(c, 208, 500, 150, 396, '#5b6bb3', false);
  building(c, 374, 500, 176, 300, '#9d4edd', false);
  building(c, 566, 500, 150, 372, '#2a9d8f', false);
  building(c, 724, 500, 92, 282, '#e07a5f', false);
  // clock tower window / sign / awning cafe
  circ(c, 283, 168, 34, '#fff7e6'); ring(c, 283, 168, 34, '#26304d', 6);
  line(c, 283, 168, 283, 144, '#26304d', 6);
  line(c, 283, 168, t ? 262 : 303, t ? 182 : 176, '#e63946', 6);
  rr(c, 388, 372, 148, 128, 6, '#fff3d6');
  for (let i = 0; i < 6; i++) poly(c, [382 + i * 27, 386, 409 + i * 27, 386, 402 + i * 27, 356, 376 + i * 27, 356],
    i % 2 ? '#ffffff' : (t ? '#118ab2' : '#e63946'));
  rr(c, 404, 404, 52, 62, 5, '#ffe45e'); rr(c, 474, 404, 44, 96, 5, '#5b3a1e');
  c.fillStyle = '#26304d'; c.font = '900 25px Trebuchet MS, sans-serif'; c.textAlign = 'center';
  c.fillText(t ? 'TEA' : 'CAFÉ', 462, 344);
  ground(c, 500, '#33415c', '#1d273b');
  for (let x = 30; x < W; x += 92) rr(c, x, 548, 52, 9, 4, '#ffd166');
  ell(c, 190, 566, 92, 15, 'rgba(144,224,239,.5)'); ell(c, 620, 580, 110, 16, 'rgba(144,224,239,.45)');
  // bus, umbrella people, lamp, bike, cat under awning
  bus(c, 150, 540, t);
  umbrellaPerson(c, 600, 578, 1.05, t ? '#ffd166' : '#e63946', '#118ab2');
  umbrellaPerson(c, 700, 586, .92, '#8338ec', '#fb8500');
  if (!t) umbrellaPerson(c, 486, 584, .88, '#06d6a0', '#ffd166');
  lampPost(c, 352, 566, 1.05); lampPost(c, 756, 560, .95, t ? '#5b6bb3' : '#ffe9a8');
  cat(c, 430, 500, .9, t ? '#f4a259' : '#26304d');
  // rain
  const rnd = seeded(61);
  c.strokeStyle = 'rgba(202,240,248,.75)'; c.lineWidth = 2.6; c.lineCap = 'round';
  const drops = t ? 95 : 70;
  for (let i = 0; i < drops; i++) {
    const x = rnd() * W, y = rnd() * 540;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 7, y + 24); c.stroke();
  }
  balloon(c, 96, 300, .72, t ? '#06d6a0' : '#ff5d8f');
  vignette(c);
}
function building(c, x, y, w, h, color, t) {
  rr(c, x, y - h, w, h, 5, color); rr(c, x - 5, y - h - 12, w + 10, 16, 5, '#26304d');
  const rnd = seeded(x * 3 + h);
  for (let wy = y - h + 24; wy < y - 44; wy += 46)
    for (let wx = x + 16; wx < x + w - 30; wx += 42) {
      const lit = rnd() > .38;
      rr(c, wx, wy, 26, 32, 4, lit ? '#ffe45e' : '#26304d');
    }
  if (t) rr(c, x + 16, y - h + 24, 26, 32, 4, '#26304d');       // one window goes dark
  rr(c, x + w / 2 - 17, y - 52, 34, 52, 14, '#26304d');
}
function bus(c, x, y, t) {
  rr(c, x - 118, y - 104, 236, 92, 18, t ? '#e63946' : '#ffb703');
  for (let i = 0; i < 5; i++) rr(c, x - 102 + i * 44, y - 90, 34, 38, 6, '#caf0f8');
  rr(c, x - 118, y - 44, 236, 14, 6, '#26304d');
  circ(c, x - 72, y - 8, 24, '#26304d'); circ(c, x - 72, y - 8, 10, '#adb5bd');
  circ(c, x + 74, y - 8, 24, '#26304d'); circ(c, x + 74, y - 8, 10, '#adb5bd');
  circ(c, x + 106, y - 34, 9, '#ffe45e');
  c.fillStyle = '#26304d'; c.font = '900 21px Trebuchet MS, sans-serif'; c.textAlign = 'center';
  c.fillText(t ? '42' : '7', x, y - 112);
}
function umbrellaPerson(c, x, y, s, umb, coat) {
  c.fillStyle = umb; c.beginPath(); c.arc(x, y - 104 * s, 52 * s, Math.PI, 0); c.fill();
  for (let i = -2; i <= 2; i++) circ(c, x + i * 26 * s, y - 104 * s, 13 * s, umb);
  line(c, x, y - 156 * s, x, y - 66 * s, '#26304d', 5 * s);
  rr(c, x - 16 * s, y - 74 * s, 32 * s, 56 * s, 12 * s, coat);
  circ(c, x, y - 88 * s, 15 * s, '#f2c29b');
  line(c, x - 7 * s, y - 18 * s, x - 11 * s, y, '#26304d', 9 * s);
  line(c, x + 7 * s, y - 18 * s, x + 13 * s, y, '#26304d', 9 * s);
}

/* 7 ─ Desert Oasis */
export function drawOasis(c, t) {
  sky(c, '#ff9e5e', '#ffc46b', '#ffe8b3', 400);
  sun(c, 664, 104, 44, '#fff3b0');
  cloud(c, 180, 84, .8, 'rgba(255,240,214,.95)'); if (!t) cloud(c, 430, 64, .65, 'rgba(255,240,214,.9)');
  // dunes + pyramids
  poly(c, [40, 402, 210, 212, 380, 402], '#e0a458');
  poly(c, [210, 212, 380, 402, 252, 402], '#c98a3e');
  poly(c, [300, 402, 430, 262, 560, 402], '#e8b06a');
  poly(c, [430, 262, 560, 402, 468, 402], '#d19a4a');
  if (!t) { circ(c, 210, 206, 8, '#e63946'); line(c, 210, 206, 210, 228, '#26304d', 4); }
  ell(c, 120, 470, 340, 110, '#f2c078'); ell(c, 720, 452, 320, 104, '#eab266');
  ground(c, 470, '#f6cd8b', '#e0a458');
  // oasis pool
  ell(c, 400, 522, 218, 56, '#118ab2'); ell(c, 400, 514, 196, 46, '#48cae4');
  ell(c, 340, 506, 74, 14, 'rgba(255,255,255,.55)'); ell(c, 486, 528, 52, 10, 'rgba(255,255,255,.45)');
  // palms
  palm(c, 176, 520, 1.25, t); palm(c, 624, 526, 1.35, false); palm(c, 96, 552, .95, false);
  if (!t) palm(c, 712, 560, .9, false);
  // tent + camel + jars
  poly(c, [470, 470, 566, 470, 518, 386], t ? '#8338ec' : '#e63946');
  poly(c, [498, 470, 538, 470, 518, 420], '#5b1f2e');
  flag(c, 518, 392, .72, '#ffd166');
  camel(c, 258, 560, 1.05, t);
  jar(c, 452, 562, 1, '#c1443c'); jar(c, 492, 570, .8, t ? '#06d6a0' : '#118ab2');
  if (!t) jar(c, 420, 574, .7, '#fb8500');
  // cactus, rocks, scorpion sign, birds
  cactus(c, 56, 500, .9, false); cactus(c, 758, 486, .75, t);
  ell(c, 150, 584, 38, 16, '#b08968'); ell(c, 676, 588, 46, 18, '#b08968');
  signPost(c, 350, 606, .82, '#118ab2', t ? 'POOL' : 'OASIS');
  bird(c, 300, 130, 1, '#7a3b1e'); bird(c, 356, 108, .8, '#7a3b1e'); if (t) bird(c, 520, 150, 1.05, '#7a3b1e');
  grassTufts(c, 71, 30, 486, 592, '#7a9a3d');
  flowers(c, 73, 18, 540, 594, ['#ff5d8f', '#ffffff', '#ffd166']);
  vignette(c);
}
function palm(c, x, y, s, t) {
  c.strokeStyle = '#8a5a33'; c.lineWidth = 15 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y);
  c.quadraticCurveTo(x + 14 * s, y - 90 * s, x + 38 * s, y - 152 * s); c.stroke();
  const tx = x + 38 * s, ty = y - 156 * s;
  c.strokeStyle = '#1d7a44'; c.lineWidth = 10 * s;
  for (const a of [-2.75, -2.25, -1.75, -1.25, -.75, -.3]) {
    c.beginPath(); c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 62 * s, ty + Math.sin(a) * 62 * s - 16 * s,
      tx + Math.cos(a) * 96 * s, ty + Math.sin(a) * 96 * s + 30 * s); c.stroke();
  }
  circ(c, tx - 12 * s, ty + 12 * s, 10 * s, '#7a4a21');
  circ(c, tx + 12 * s, ty + 14 * s, 10 * s, '#7a4a21');
  if (!t) circ(c, tx, ty + 24 * s, 10 * s, '#9c6644');
}
function camel(c, x, y, s, t) {
  ell(c, x, y - 58 * s, 62 * s, 34 * s, '#d9a05b');
  ell(c, x - 24 * s, y - 92 * s, 27 * s, 24 * s, '#d9a05b');
  ell(c, x + 24 * s, y - 92 * s, 27 * s, 24 * s, '#c98f45');
  rr(c, x - 26 * s, y - 108 * s, 52 * s, 30 * s, 8 * s, t ? '#06d6a0' : '#e63946');
  c.strokeStyle = '#d9a05b'; c.lineWidth = 21 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x + 54 * s, y - 72 * s);
  c.quadraticCurveTo(x + 92 * s, y - 108 * s, x + 96 * s, y - 142 * s); c.stroke();
  ell(c, x + 108 * s, y - 146 * s, 24 * s, 15 * s, '#d9a05b');
  circ(c, x + 104 * s, y - 152 * s, 3.6 * s, '#26304d');
  poly(c, [x + 88 * s, y - 158 * s, x + 94 * s, y - 176 * s, x + 102 * s, y - 160 * s], '#c98f45');
  for (const dx of [-42, -20, 34, 52]) line(c, x + dx * s, y - 34 * s, x + dx * s, y, '#c98f45', 13 * s);
  line(c, x - 62 * s, y - 70 * s, x - 76 * s, y - 22 * s, '#c98f45', 8 * s);
}
function jar(c, x, y, s, color) {
  ell(c, x, y - 24 * s, 21 * s, 27 * s, color);
  rr(c, x - 11 * s, y - 60 * s, 22 * s, 16 * s, 5 * s, color);
  rr(c, x - 21 * s, y - 34 * s, 42 * s, 8 * s, 4 * s, 'rgba(255,255,255,.55)');
}
function cactus(c, x, y, s, t) {
  rr(c, x - 13 * s, y - 104 * s, 26 * s, 104 * s, 13 * s, '#2a9d4f');
  rr(c, x - 42 * s, y - 76 * s, 17 * s, 44 * s, 8 * s, '#2a9d4f');
  rr(c, x - 42 * s, y - 42 * s, 32 * s, 15 * s, 7 * s, '#2a9d4f');
  rr(c, x + 26 * s, y - 88 * s, 17 * s, 50 * s, 8 * s, '#2a9d4f');
  rr(c, x + 10 * s, y - 50 * s, 32 * s, 15 * s, 7 * s, '#2a9d4f');
  if (!t) circ(c, x, y - 112 * s, 9 * s, '#ff5d8f');
}

/* 8 ─ Moon Base (finale) */
export function drawMoon(c, t) {
  sky(c, '#050816', '#101b3d', '#26304d', 460);
  starField(c, 83, 150, 420);
  circ(c, 668, 112, 52, '#48cae4');                            // Earth
  ell(c, 646, 92, 26, 17, '#2a9d4f', -.5); ell(c, 690, 132, 22, 14, '#2a9d4f', .4);
  ell(c, 700, 84, 15, 10, '#57c46a', .2);
  ell(c, 650, 126, 30, 9, 'rgba(255,255,255,.75)', -.3);
  if (t) ring(c, 668, 112, 74, '#ffd166', 7);                  // Earth gains a ring
  circ(c, 120, 96, 30, '#e8e8e8'); circ(c, 108, 86, 7, '#c9c9c9'); circ(c, 132, 108, 9, '#c9c9c9');
  if (!t) { circ(c, 452, 74, 5, '#ffd166'); line(c, 430, 92, 474, 56, '#ffd166', 4); } // shooting star
  // mountains + regolith
  poly(c, [0, 460, 120, 330, 260, 460], '#3a4566');
  poly(c, [560, 460, 700, 316, 800, 460], '#323e5c');
  ground(c, 448, '#9aa3b2', '#6b7280');
  ell(c, 180, 540, 120, 22, '#7d8595'); ell(c, 640, 572, 150, 24, '#7d8595');
  ell(c, 420, 500, 70, 13, '#868f9f');
  const rnd = seeded(89);
  for (let i = 0; i < 40; i++) circ(c, rnd() * W, 470 + rnd() * 118, 2 + rnd() * 5, '#7d8595');
  // habitat domes
  dome(c, 216, 486, 118, t);
  dome(c, 520, 500, 84, false);
  rr(c, 322, 452, 118, 34, 15, '#dbe7ff');                     // tunnel
  for (let x = 344; x < 430; x += 28) circ(c, x, 469, 8, '#ffe45e');
  // rocket
  rocket(c, 688, 520, t);
  // rover + astronaut + flag + dish
  rover(c, 118, 566, t);
  astronaut(c, 392, 578, 1.05, t);
  astronaut(c, 470, 588, .9, false);
  flag(c, 300, 590, 1, t ? '#06d6a0' : '#e63946');
  dish(c, 596, 470, t);
  lampPost(c, 52, 540, .95, '#90e0ef');
  if (!t) balloon(c, 470, 250, .62, '#ff5d8f');                // lost balloon in space
  signPost(c, 716, 606, .8, '#3d5a80', t ? 'MARS?' : 'MOON');
  vignette(c);
}
function dome(c, x, y, r, t) {
  c.fillStyle = 'rgba(144,224,239,.88)';
  c.beginPath(); c.arc(x, y, r, Math.PI, 0); c.fill();
  c.strokeStyle = '#eafcff'; c.lineWidth = 6;
  c.beginPath(); c.arc(x, y, r, Math.PI, 0); c.stroke();
  line(c, x - r, y, x + r, y, '#eafcff', 7);
  rr(c, x - 46, y - 64, 92, 64, 10, '#fff7e6');
  poly(c, [x - 56, y - 62, x + 56, y - 62, x, y - 104], '#e63946');
  rr(c, x - 15, y - 46, 30, 46, 13, '#26304d');
  rr(c, x - 38, y - 52, 20, 20, 4, '#ffe45e');
  rr(c, x + 18, y - 52, 20, 20, 4, t ? '#33415c' : '#ffe45e');
  line(c, x, y - r, x, y - r - 34, '#eafcff', 5);
  circ(c, x, y - r - 42, 9, t ? '#06d6a0' : '#ff5964');
}
function rocket(c, x, y, t) {
  ell(c, x, y - 118, 34, 96, '#f1faee');
  poly(c, [x - 34, y - 176, x + 34, y - 176, x, y - 244], t ? '#8338ec' : '#e63946');
  circ(c, x, y - 150, 17, '#90e0ef'); ring(c, x, y - 150, 17, '#26304d', 5);
  circ(c, x, y - 104, 12, '#90e0ef'); ring(c, x, y - 104, 12, '#26304d', 4);
  poly(c, [x - 30, y - 66, x - 66, y - 8, x - 28, y - 14], '#e63946');
  poly(c, [x + 30, y - 66, x + 66, y - 8, x + 28, y - 14], '#e63946');
  rr(c, x - 20, y - 34, 40, 22, 6, '#5b6bb3');
  if (!t) { poly(c, [x - 15, y - 12, x + 15, y - 12, x, y + 34], '#ffb703');
    poly(c, [x - 8, y - 12, x + 8, y - 12, x, y + 20], '#ff5964'); }
}
function rover(c, x, y, t) {
  rr(c, x - 56, y - 58, 112, 36, 9, '#ffd166');
  rr(c, x - 34, y - 88, 62, 34, 7, '#eafcff');
  line(c, x + 40, y - 58, x + 62, y - 108, '#adb5bd', 7);
  circ(c, x + 66, y - 114, 11, t ? '#ff5964' : '#90e0ef');
  for (const dx of [-40, 0, 40]) { circ(c, x + dx, y - 14, 19, '#26304d'); circ(c, x + dx, y - 14, 8, '#adb5bd'); }
  if (!t) flag(c, x - 52, y - 58, .55, '#118ab2');
}
function astronaut(c, x, y, s, t) {
  rr(c, x - 24 * s, y - 82 * s, 48 * s, 58 * s, 16 * s, '#f1faee');
  circ(c, x, y - 104 * s, 26 * s, '#f1faee');
  ell(c, x, y - 104 * s, 19 * s, 16 * s, t ? '#ffd166' : '#26304d');
  ell(c, x - 7 * s, y - 110 * s, 6 * s, 4 * s, 'rgba(255,255,255,.8)', -.5);
  rr(c, x - 15 * s, y - 72 * s, 30 * s, 24 * s, 5 * s, t ? '#e63946' : '#118ab2');
  circ(c, x - 7 * s, y - 62 * s, 4 * s, '#06d6a0'); circ(c, x + 6 * s, y - 62 * s, 4 * s, '#ffd166');
  line(c, x - 24 * s, y - 70 * s, x - 44 * s, y - 38 * s, '#f1faee', 15 * s);
  line(c, x + 24 * s, y - 70 * s, x + 46 * s, y - 96 * s, '#f1faee', 15 * s);   // waving
  line(c, x - 12 * s, y - 24 * s, x - 16 * s, y, '#f1faee', 16 * s);
  line(c, x + 12 * s, y - 24 * s, x + 18 * s, y, '#f1faee', 16 * s);
}
function dish(c, x, y, t) {
  line(c, x, y, x, y - 56, '#adb5bd', 9);
  c.fillStyle = '#eafcff'; c.beginPath();
  c.ellipse(x + (t ? 14 : 0), y - 78, 46, 30, t ? .9 : -.65, 0, 7); c.fill();
  circ(c, x + (t ? 30 : -16), y - 92, 7, '#ff5964');
}
