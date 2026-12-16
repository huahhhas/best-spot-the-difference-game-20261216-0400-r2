// main.js — Twin Postcards game engine: state, HUD, input, effects.
// Two canvases show the original and its twin; found differences get a
// teal ring + check on BOTH panels, with a big LEFT counter up top.
import { LEVELS, TOTAL_DIFFS } from './levels.js';
import { sfx, setMuted, isMuted } from './audio.js';

const $ = (id) => document.getElementById(id);
const leftCv = $('left'), rightCv = $('right');
const save = JSON.parse(localStorage.getItem('twin-postcards') || '{"stars":{},"unlocked":1,"campaign":0}');
const persist = () => localStorage.setItem('twin-postcards', JSON.stringify(save));

const G = {              // live game state
  level: 0, found: new Set(), score: 0, streak: 0, bestStreak: 0,
  hints: 3, wrong: 0, timeLeft: 0, timeTotal: 1, playing: false,
  paused: false, zoom: false, cursor: { side: 0, x: 400, y: 300, show: false },
  mouse: null, effects: [], hintAt: null, lastTick: 0,
};
let sceneL = null, sceneR = null;   // pre-rendered postcard bitmaps

function renderScene(level, twin) {
  const cv = document.createElement('canvas'); cv.width = 800; cv.height = 600;
  level.draw(cv.getContext('2d'), twin);
  return cv;
}

function startLevel(idx, shot = null) {
  G.level = idx;
  const lv = LEVELS[idx];
  sceneL = renderScene(lv, false); sceneR = renderScene(lv, true);
  G.found = new Set(); G.score = 0; G.streak = 0; G.bestStreak = 0;
  G.hints = 3; G.wrong = 0; G.effects = []; G.hintAt = null; G.paused = false;
  const diff = $('difficulty').value;
  G.timeTotal = diff === 'relaxed' ? Infinity : lv.time * (diff === 'expert' ? .5 : 1);
  G.timeLeft = G.timeTotal; G.playing = true;
  $('menu').classList.add('hidden'); $('done').classList.add('hidden'); $('paused').classList.add('hidden');
  $('sceneName').textContent = `${idx + 1}. ${lv.name}`;
  setStatus(`Find ${lv.diffs.length} differences in “${lv.name}”. Click either postcard!`);
  if (shot) applyShot(shot);
  updateHud(); draw();
}

function applyShot(shot) {   // deterministic mid-game poses for screenshots
  const poses = {
    cover:  { level: 0, found: [0, 3, 6, 10], score: 1450, streak: 4, timeFrac: .68,
              msg: 'Found: the harbour cat turned grey ✓  —  8 to go!' },
    market: { level: 3, found: [0, 5, 9], score: 980, streak: 3, timeFrac: .74,
              msg: 'Found: a balloon floated in ✓  —  8 to go!' },
    moon:   { level: 7, found: [0, 4, 8], score: 1620, streak: 5, timeFrac: .58, zoom: true, hint: 10,
              msg: 'Hint rings one hiding difference in gold — magnifier on!' },
  };
  const p = poses[shot]; if (!p) return;
  if (p.level !== G.level) { startLevel(p.level); }
  p.found.forEach((i) => G.found.add(i));
  G.score = p.score; G.streak = p.streak; G.bestStreak = p.streak;
  if (isFinite(G.timeTotal)) G.timeLeft = G.timeTotal * p.timeFrac;
  if (p.zoom) { G.zoom = true; $('zoomBtn').classList.add('on');
    G.mouse = { side: 1, x: 428, y: 498 }; }
  if (p.hint != null) G.hintAt = { idx: p.hint, until: performance.now() + 60000 };
  setStatus(p.msg);
}

function setStatus(msg) { $('status').textContent = msg; }

function updateHud() {
  const lv = LEVELS[G.level], left = lv.diffs.length - G.found.size;
  $('leftNum').textContent = left;
  $('score').textContent = `SCORE ${G.score}`;
  $('streak').textContent = `🔥 ×${G.streak}`;
  $('hintNum').textContent = G.hints;
  $('hintBtn').disabled = G.hints <= 0 || !G.playing;
  $('foundDots').textContent = lv.diffs.map((_, i) => G.found.has(i) ? '●' : '○').join('');
  const clock = $('clock'), bar = $('timerBar');
  if (!isFinite(G.timeTotal)) { clock.textContent = '∞'; bar.style.width = '100%'; }
  else {
    const s = Math.max(0, Math.ceil(G.timeLeft));
    clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    bar.style.width = `${Math.max(0, G.timeLeft / G.timeTotal * 100)}%`;
    const low = G.timeLeft < 30;
    clock.classList.toggle('low', low); bar.classList.toggle('low', low);
  }
}

function drawPanel(cv, scene, side) {
  const c = cv.getContext('2d'), lv = LEVELS[G.level];
  c.clearRect(0, 0, 800, 600); c.drawImage(scene, 0, 0);
  const now = performance.now();
  // hint ring (pulsing gold)
  if (G.hintAt && now < G.hintAt.until) {
    const d = lv.diffs[G.hintAt.idx], r = d.r + 14 + Math.sin(now / 160) * 7;
    c.strokeStyle = '#ffd166'; c.lineWidth = 9;
    c.beginPath(); c.arc(d.x, d.y, r, 0, 7); c.stroke();
    c.strokeStyle = '#fff7e6'; c.lineWidth = 3;
    c.beginPath(); c.arc(d.x, d.y, r + 8, 0, 7); c.stroke();
  }
  // found markers on both panels: teal ring, white halo, check badge
  for (const i of G.found) {
    const d = lv.diffs[i], r = Math.max(30, d.r * .82);
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 13;
    c.beginPath(); c.arc(d.x, d.y, r, 0, 7); c.stroke();
    c.strokeStyle = '#06d6a0'; c.lineWidth = 8;
    c.beginPath(); c.arc(d.x, d.y, r, 0, 7); c.stroke();
    const bx = d.x + r * .72, by = d.y - r * .72;
    c.fillStyle = '#06d6a0'; c.beginPath(); c.arc(bx, by, 17, 0, 7); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke();
    c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(bx - 8, by); c.lineTo(bx - 2, by + 7); c.lineTo(bx + 9, by - 7); c.stroke();
  }
  // transient effects: burst rings, red X, floating score
  G.effects = G.effects.filter((e) => now - e.t0 < 900);
  for (const e of G.effects) {
    const u = (now - e.t0) / 900;
    if (e.kind === 'burst') {
      c.strokeStyle = `rgba(6,214,160,${1 - u})`; c.lineWidth = 7;
      c.beginPath(); c.arc(e.x, e.y, 24 + u * 66, 0, 7); c.stroke();
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4 + u;
        c.fillStyle = `rgba(255,209,102,${1 - u})`;
        c.beginPath(); c.arc(e.x + Math.cos(a) * (30 + u * 62), e.y + Math.sin(a) * (30 + u * 62), 5, 0, 7); c.fill();
      }
    } else if (e.kind === 'miss' && e.side === side) {
      c.strokeStyle = `rgba(230,57,70,${1 - u})`; c.lineWidth = 10; c.lineCap = 'round';
      const r = 24;
      c.beginPath(); c.moveTo(e.x - r, e.y - r); c.lineTo(e.x + r, e.y + r);
      c.moveTo(e.x + r, e.y - r); c.lineTo(e.x - r, e.y + r); c.stroke();
    } else if (e.kind === 'text' && e.side === side) {
      c.font = '900 34px Trebuchet MS, sans-serif'; c.textAlign = 'center';
      c.lineWidth = 7; c.strokeStyle = 'rgba(20,32,77,.85)';
      const y = e.y - 44 - u * 46;
      c.strokeText(e.text, e.x, y); c.fillStyle = e.color; c.fillText(e.text, e.x, y);
    }
  }
  // keyboard cursor
  if (G.cursor.show && G.cursor.side === side && G.playing) {
    c.strokeStyle = '#ffd166'; c.lineWidth = 6;
    c.beginPath(); c.arc(G.cursor.x, G.cursor.y, 34, 0, 7); c.stroke();
    c.fillStyle = '#ffd166'; c.beginPath(); c.arc(G.cursor.x, G.cursor.y, 5, 0, 7); c.fill();
  }
  // magnifier lens follows the pointer on either panel
  if (G.zoom && G.mouse && G.mouse.side === side && G.playing) {
    const { x, y } = G.mouse, R = 118, Z = 2.1;
    c.save(); c.beginPath(); c.arc(x, y, R, 0, 7); c.clip();
    c.fillStyle = '#fff'; c.fillRect(x - R, y - R, R * 2, R * 2);
    c.drawImage(scene, x - R / Z, y - R / Z, R * 2 / Z, R * 2 / Z, x - R, y - R, R * 2, R * 2);
    c.restore();
    c.strokeStyle = '#14204d'; c.lineWidth = 10;
    c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke();
    c.strokeStyle = '#ffd166'; c.lineWidth = 4;
    c.beginPath(); c.arc(x, y, R - 8, 0, 7); c.stroke();
    c.strokeStyle = '#14204d'; c.lineWidth = 17; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + R * .72, y + R * .72); c.lineTo(x + R * 1.22, y + R * 1.22); c.stroke();
  }
}
function draw() { if (sceneL) { drawPanel(leftCv, sceneL, 0); drawPanel(rightCv, sceneR, 1); } }

function guess(side, x, y) {
  if (!G.playing || G.paused) return;
  const lv = LEVELS[G.level];
  let best = -1, bestDist = 1e9;
  lv.diffs.forEach((d, i) => {
    if (G.found.has(i)) return;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= Math.max(d.r, 42) && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    G.found.add(best); G.streak++; G.bestStreak = Math.max(G.bestStreak, G.streak);
    const expert = $('difficulty').value === 'expert' ? 2 : 1;
    const pts = (100 + (G.streak - 1) * 25) * expert;
    G.score += pts;
    const d = lv.diffs[best];
    G.effects.push({ kind: 'burst', x: d.x, y: d.y, t0: performance.now() });
    G.effects.push({ kind: 'text', side, x: d.x, y: d.y, text: `+${pts}`, color: '#06d6a0', t0: performance.now() });
    if (G.hintAt?.idx === best) G.hintAt = null;
    sfx.found(G.streak);
    const left = lv.diffs.length - G.found.size;
    setStatus(`Found: ${d.label} ✓${left ? ` — ${left} to go!` : ''}`);
    $('counter').classList.remove('pop'); void $('counter').offsetWidth; $('counter').classList.add('pop');
    if (left === 0) finishLevel(true);
  } else {
    G.wrong++; G.streak = 0;
    if (isFinite(G.timeTotal)) G.timeLeft = Math.max(0, G.timeLeft - 5);
    G.effects.push({ kind: 'miss', side, x, y, t0: performance.now() });
    G.effects.push({ kind: 'text', side, x, y, text: '−5s', color: '#ff5964', t0: performance.now() });
    sfx.wrong();
    setStatus('Not a difference — minus 5 seconds. Keep hunting!');
    if (isFinite(G.timeTotal) && G.timeLeft <= 0) finishLevel(false);
  }
  updateHud(); draw();
}

function finishLevel(won) {
  G.playing = false;
  const lv = LEVELS[G.level];
  if (won) {
    const timeBonus = isFinite(G.timeTotal) ? Math.round(G.timeLeft) * 5 : 250;
    G.score += timeBonus;
    const stars = 1 + (G.wrong === 0 ? 1 : 0) + (G.hints === 3 ? 1 : 0);
    save.stars[lv.id] = Math.max(save.stars[lv.id] || 0, stars);
    save.unlocked = Math.max(save.unlocked, Math.min(LEVELS.length, G.level + 2));
    save.campaign += G.score; persist();
    $('doneTitle').textContent = `“${lv.name}” complete!`;
    $('stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    $('doneText').innerHTML =
      `All ${lv.diffs.length} differences found · time bonus +${timeBonus}<br>` +
      `Score <b>${G.score}</b> · best streak 🔥 ×${G.bestStreak} · wrong clicks ${G.wrong}`;
    $('nextBtn').textContent = G.level + 1 < LEVELS.length ? 'Next postcard →' : '▦ All postcards';
    sfx.win();
  } else {
    $('doneTitle').textContent = 'Time up!';
    $('stars').textContent = '☆☆☆';
    $('doneText').innerHTML =
      `You found ${G.found.size} of ${lv.diffs.length} in “${lv.name}”.<br>` +
      `Score <b>${G.score}</b> · the twin keeps its secrets… this time.`;
    $('nextBtn').textContent = '↻ Try again';
    sfx.lose();
  }
  updateHud(); draw();
  setTimeout(() => $('done').classList.remove('hidden'), won ? 650 : 350);
}

function useHint() {
  if (!G.playing || G.paused || G.hints <= 0) return;
  const lv = LEVELS[G.level];
  const hidden = lv.diffs.map((_, i) => i).filter((i) => !G.found.has(i));
  if (!hidden.length) return;
  G.hints--; G.score = Math.max(0, G.score - 50); G.streak = 0;
  G.hintAt = { idx: hidden[Math.floor(Math.random() * hidden.length)], until: performance.now() + 2600 };
  sfx.hint(); setStatus('Hint: watch for the golden ring! (−50 points)');
  updateHud(); draw();
}

function buildMenu() {
  const cards = $('cards'); cards.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const locked = i >= save.unlocked;
    const card = document.createElement('div');
    card.className = 'card' + (locked ? ' locked' : '');
    const thumb = document.createElement('canvas'); thumb.width = 400; thumb.height = 300;
    const tc = thumb.getContext('2d');
    tc.scale(.5, .5); lv.draw(tc, false);
    const stars = save.stars[lv.id] || 0;
    card.append(thumb);
    card.insertAdjacentHTML('beforeend',
      `<h3>${i + 1}. ${lv.name}</h3><p>${locked ? '🔒 finish the previous postcard' :
        `${lv.diffs.length} differences · ${lv.sub}`}</p><p class="st">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</p>`);
    if (!locked) card.onclick = () => { sfx.click(); startLevel(i); };
    cards.append(card);
  });
  const totalStars = Object.values(save.stars).reduce((a, b) => a + b, 0);
  $('campaign').textContent =
    `Campaign score ${save.campaign} · ★ ${totalStars}/${LEVELS.length * 3} · ${TOTAL_DIFFS} differences in all`;
}
function showMenu() {
  G.playing = false; buildMenu();
  $('menu').classList.remove('hidden'); $('done').classList.add('hidden'); $('paused').classList.add('hidden');
}

/* input: mouse, touch, keyboard */
function panelPos(cv, ev) {
  const r = cv.getBoundingClientRect();
  return { x: (ev.clientX - r.left) / r.width * 800, y: (ev.clientY - r.top) / r.height * 600 };
}
[leftCv, rightCv].forEach((cv, side) => {
  cv.addEventListener('pointerdown', (ev) => {
    const p = panelPos(cv, ev); G.cursor.show = false; guess(side, p.x, p.y);
  });
  cv.addEventListener('pointermove', (ev) => {
    const p = panelPos(cv, ev); G.mouse = { side, ...p }; if (G.zoom) draw();
  });
  cv.addEventListener('pointerleave', () => { if (G.mouse?.side === side) G.mouse = null; draw(); });
});
document.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (k === 'tab') { ev.preventDefault(); G.cursor.side = 1 - G.cursor.side; G.cursor.show = true; draw(); }
  else if (k.startsWith('arrow')) {
    ev.preventDefault(); G.cursor.show = true;
    const step = ev.shiftKey ? 64 : 26;
    if (k === 'arrowleft') G.cursor.x -= step; if (k === 'arrowright') G.cursor.x += step;
    if (k === 'arrowup') G.cursor.y -= step; if (k === 'arrowdown') G.cursor.y += step;
    G.cursor.x = Math.max(0, Math.min(800, G.cursor.x));
    G.cursor.y = Math.max(0, Math.min(600, G.cursor.y)); draw();
  }
  else if (k === 'enter' || k === ' ') { if (G.playing) { ev.preventDefault(); guess(G.cursor.side, G.cursor.x, G.cursor.y); } }
  else if (k === 'h') useHint();
  else if (k === 'z') toggleZoom();
  else if (k === 'p') togglePause();
  else if (k === 'm') toggleSound();
  else if (k === 'r' && G.playing) startLevel(G.level);
  else if (k === 'escape') showMenu();
});
function toggleZoom() {
  G.zoom = !G.zoom; $('zoomBtn').classList.toggle('on', G.zoom);
  setStatus(G.zoom ? 'Magnifier on — move over either postcard, click to mark.' : 'Magnifier off.');
  draw();
}
function togglePause() {
  if (!G.playing) return;
  G.paused = !G.paused;
  $('paused').classList.toggle('hidden', !G.paused);
}
function toggleSound() {
  setMuted(!isMuted()); $('soundBtn').textContent = isMuted() ? '🔇' : '🔊';
}
$('hintBtn').onclick = useHint;
$('zoomBtn').onclick = toggleZoom;
$('pauseBtn').onclick = togglePause;
$('soundBtn').onclick = toggleSound;
$('menuBtn').onclick = showMenu;
$('resumeBtn').onclick = togglePause;
$('restartBtn').onclick = () => startLevel(G.level);
$('pauseMenuBtn').onclick = showMenu;
$('againBtn').onclick = () => startLevel(G.level);
$('doneMenuBtn').onclick = showMenu;
$('nextBtn').onclick = () => {
  if (!$('doneTitle').textContent.includes('complete') || G.level + 1 >= LEVELS.length) {
    if ($('doneTitle').textContent.includes('complete')) showMenu(); else startLevel(G.level);
  } else startLevel(G.level + 1);
};

/* clock + animation loop */
let prev = performance.now();
function loop(now) {
  const dt = Math.min(.1, (now - prev) / 1000); prev = now;
  if (G.playing && !G.paused && isFinite(G.timeTotal)) {
    G.timeLeft -= dt;
    if (G.timeLeft <= 10 && G.timeLeft > 0 && Math.ceil(G.timeLeft) !== G.lastTick) {
      G.lastTick = Math.ceil(G.timeLeft); sfx.tick();
    }
    if (G.timeLeft <= 0) { G.timeLeft = 0; finishLevel(false); }
    updateHud();
  }
  if (G.playing && (G.effects.length || (G.hintAt && now < G.hintAt.until))) draw();
  requestAnimationFrame(loop);
}

/* boot: menu, or a screenshot pose via ?shot=cover|market|moon|menu */
const shot = new URLSearchParams(location.search).get('shot');
buildMenu();
startLevel(0);
if (shot === 'menu') { save.unlocked = LEVELS.length; showMenu(); }
else if (shot) startLevel(0, shot);
else showMenu();
requestAnimationFrame(loop);
window.__twin = { G, LEVELS, startLevel, guess };   // handy for automated play-tests
