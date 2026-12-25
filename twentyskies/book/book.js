// The book: pages, dials, turning, picture quality. Scenes are in pages/, words in atlas.js, sound in sound.js.
'use strict';
{
const $ = id => document.getElementById(id), body = document.body, book = $('book'), canvas = $('view');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
const P = SKIES.pages, N = P.length, two = v => String(v).padStart(2, '0');
const firm = s => s.replace(/(\d) (?=°C|km|mm|cm|m\b|metres|minutes|seconds|times|degrees|tonnes|hPa|per cent|g\b)/g, '$1\u00a0').replace(/\b(Kp|page) (?=\d)/g, '$1\u00a0');
const file = (p, dir) => { const u = `img/${dir}/${p.id}.webp`; return (window.ASSETS && window.ASSETS[u]) || u };

// Where the needle starts on a first visit; it then glides to the page's opening position and the weather arrives with it.
const FROM = { wind: .4, dew: 8, fog: 6.2, rain: 0, rainbow: 27, clouds: .9, heat: 30, dust: 8.6, storm: 7, lightning: 11, hail: 9, tornado: 0, winds: 3.2, hurricane: 25.6, sunset: 6, blizzard: 6, icestorm: 0, halo: 8, aurora: 1.2 };
// Milliseconds one picture takes on the machine this was made on: fixed part, and per million pixels.
// Only the shape matters; `speed` fits it to the reader's machine while the book is open.
const COST = { wind: [2.9, 2.6], dew: [1.1, 1.3], fog: [1.2, 2.1], rain: [3.5, 1.8], rainbow: [5.6, 9.4], clouds: [2.5, 7.3], heat: [1.9, 2.6], dust: [3.4, 11.2], storm: [4.3, 16.8], lightning: [2.7, 8.9], hail: [1.1, .6], tornado: [3.1, 12.4], winds: [4.3, 1.9], hurricane: [4.5, 4.4], sunset: [2.2, 14.1], snow: [2.7, .5], blizzard: [2.5, 10], icestorm: [2.7, 18.8], halo: [2.3, 2.3], aurora: [4.4, 2.5] };
// How dark the shade has to be behind the words, the dial, the top bar and the arrows so that everything stays readable at every dial position (measured, tools/contrast.sh); last: how much of it runs across the middle.
const SHADE = { wind: [.48, .69, .57, .44, .7], dew: [.58, .65, .54, .36, .62], fog: [.28, .67, .61, .4, .62], rain: [.47, .69, .39, .42, .62], rainbow: [.45, .55, .2, 0, .62], clouds: [.5, .61, .54, .43, .62], heat: [.65, .65, .46, .3, .7], dust: [.41, .45, .31, .09, .62], storm: [.39, .51, .32, .18, .62], lightning: [.2, .62, .2, 0, .62], hail: [.2, .6, .5, .32, .62], tornado: [.68, .66, .2, .02, .62], winds: [.2, .55, .24, 0, .62], hurricane: [.59, .66, .2, .25, .62], sunset: [.63, .7, .54, .37, .95], snow: [.52, .54, .24, .05, 1], blizzard: [.57, .63, .2, .14, .62], icestorm: [.49, .68, .57, .46, .62], halo: [.56, .62, .2, 0, .85], aurora: [.27, .4, .49, 0, .62] };
// What a page must rebuild after its picture memory has been given back.
const DROP = { rain: p => { p.envd = null }, winds: p => { p.warmed = false }, icestorm: p => { p.ev = null }, halo: p => { p.sh = null; p.ao = null }, aurora: p => { p.L = null }, snow: p => { p.s = null } };

/* ---------- dial arithmetic: x = 0 (left) to 1 (right), v = the page's own value ---------- */
const val = (d, x) => { const k = clamp(d.flip ? 1 - x : x, 0, 1); return d.log ? d.min * Math.pow(d.max / d.min, k) : d.min + (d.max - d.min) * k };
const pos = (d, v) => { const k = d.log ? Math.log(v / d.min) / Math.log(d.max / d.min) : (v - d.min) / (d.max - d.min); return clamp(d.flip ? 1 - k : k, 0, 1) };
const S = P.map(p => { const x = pos(p.dial, p.dial.start); return { x, to: x, v: p.dial.start, t: 12, sweep: null, seen: false, ready: false, k: 0, kAt: -1e9, still: 0 } });

/* ---------- building the pages ---------- */
book.innerHTML = P.map((p, i) => { const a = ATLAS[p.id], d = p.dial; return `
<section class="page${SHADE[p.id][4] === 1 ? ' even' : ''}" id="${p.id}" aria-labelledby="t-${p.id}" style="--veil:${a.veil.join(' ')};--glow:${a.glow};${SHADE[p.id].map((k, j) => '--' + 'wdbaf'[j] + ':' + k).join(';')}">
  <picture class="plate"><source media="(max-aspect-ratio: 23/20)" srcset="${file(p, 't')}"><img src="${file(p, 'p')}" alt="${a.alt}" decoding="async"${i > 1 ? ' loading="lazy"' : ''}></picture>
  <div class="words">
    <p class="kind">${signSVG(p.sym)}<span>${p.kind}</span></p>
    <h2 id="t-${p.id}">${p.title}</h2>
    <p class="text">${firm(p.text)}</p>
    <button class="more" id="more-${p.id}" aria-controls="sheet" aria-expanded="false">More about ${a.about}</button>
  </div>
  <div class="dial">
    <label for="d-${p.id}">${d.label}</label>
    <output class="big" id="b-${p.id}" for="d-${p.id}"></output>
    <output class="small" id="s-${p.id}" for="d-${p.id}"></output>
    <div class="scale"><input id="d-${p.id}" type="range" min="0" max="1000" step="1"></div>
    <div class="ends" aria-hidden="true"><span>${d.flip ? d.high : d.low}</span><span>${d.flip ? d.low : d.high}</span></div>
    <p class="note" id="n-${p.id}"></p>${p.touch ? `<p class="hint">${p.touch}</p>` : ''}${p.grab ? `<p class="hint mouse">${p.grab}</p>` : ''}
  </div>
</section>` }).join('');
$('strip').innerHTML = P.map(p => `<a href="#${p.id}" aria-label="${p.title}">${signSVG(p.sym)}<span aria-hidden="true">${p.title}</span></a>`).join('');
const pages = [...book.children], links = [...$('strip').children], input = P.map(p => $('d-' + p.id));
const spoken = document.createElement('p'); spoken.setAttribute('role', 'status'); spoken.style.cssText = 'position:fixed;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)'; body.append(spoken);

/* ---------- read-outs ---------- */
// numbers stay on one line with their units
const last = P.map(() => ({}));
const put = (i, k, s) => { if (last[i][k] !== s) { last[i][k] = s; $(k + '-' + P[i].id).textContent = firm(s) } };
function readout(i) {
  const p = P[i], d = p.dial, r = d.read(Math.round(S[i].v / d.step) * d.step); put(i, 'b', r.big); put(i, 's', r.small || '\u00a0'); put(i, 'n', r.note);
  const q = Math.round(S[i].x * 1000); if (!S[i].held && +input[i].value !== q) input[i].value = q; const said = r.small ? r.big + '. ' + r.small : r.big; if (last[i].a !== said) { last[i].a = said; input[i].setAttribute('aria-valuetext', said) }
}
input.forEach((el, i) => {
  el.value = Math.round(S[i].x * 1000);
  const set = x => { S[i].sweep = null; S[i].to = clamp(x, 0, 1); S[i].still = 0; if (!E || calm || !S[i].ready) { S[i].fresh = calm; S[i].x = S[i].to; S[i].v = val(P[i].dial, S[i].x); readout(i); SOUND.set(P[i], S[i].x, S[i].v) } };
  el.addEventListener('input', () => { S[i].held = true; set(el.value / 1000) });
  const free = () => { S[i].held = false }; el.addEventListener('change', free); el.addEventListener('pointerup', free); el.addEventListener('blur', free);
  el.addEventListener('keydown', e => { const k = { ArrowLeft: -.01, ArrowDown: -.01, ArrowRight: .01, ArrowUp: .01, PageDown: -.1, PageUp: .1 }[e.key]; if (!k) return; e.preventDefault(); e.stopPropagation(); S[i].held = false; set(S[i].to + k) });
});
P.forEach((p, i) => readout(i));

/* ---------- turning pages ---------- */
let cur = -1, E = null, glide = null, opened = false, lastWheel = 0, wheelSum = 0;
const width = () => book.clientWidth || 1, at = () => clamp(book.scrollLeft / width(), 0, N - 1);
function go(i, fast) {
  i = clamp(i, 0, N - 1); const from = book.scrollLeft, to = i * width(); if (Math.abs(to - from) < 1) { arrive(i); return }
  if (calm || fast || Math.abs(to - from) > width() * 1.5) { stopGlide(); book.scrollLeft = to; arrive(i); return } // far pages open at once, neighbours turn
  glide = { from, i, t0: performance.now(), T: 950 }; book.classList.add('gliding');
}
function stopGlide() { if (glide) { glide = null; book.classList.remove('gliding') } }
function stepGlide(now) { const g = glide, k = clamp((now - g.t0) / g.T, 0, 1), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; book.scrollLeft = g.from + (g.i * width() - g.from) * e; if (k >= 1) { stopGlide(); book.scrollLeft = g.i * width() } }
function arrive(i) {
  if (i === cur) return; const before = cur; cur = i; const p = P[i], s = S[i];
  body.style.setProperty('--a', SHADE[P[i].id][3]); pages.forEach((q, j) => { q.inert = j !== i }); links.forEach((q, j) => j === i ? q.setAttribute('aria-current', 'page') : q.removeAttribute('aria-current'));
  $('count').textContent = `${i + 1} of ${N}`; $('list').setAttribute('aria-label', `Contents. Page ${i + 1} of ${N}`); $('prev').hidden = i === 0; $('next').hidden = i === N - 1;
  if (before >= 0) { spoken.textContent = `Page ${i + 1} of ${N}: ${p.title}`; try { history.replaceState(null, '', '#' + p.id) } catch { } closeSheet(); if (opened) SOUND.turn() }
  if (opened) begin(i); else readout(i);
  s.fresh = true; s.still = 0; queue(); tidy();
}
function begin(i) { // the first time a page is opened its weather builds up
  const s = S[i], d = P[i].dial; SOUND.page(P[i], s.x, s.v); if (s.seen) return; s.seen = true; const a = FROM[P[i].id]; if (calm || a === undefined || body.classList.contains('stills')) return;
  s.sweep = { a: pos(d, a), b: s.x, t: -.35, T: 3.8 }; s.x = s.sweep.a; s.v = val(d, s.x); readout(i);
}
book.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') stopGlide() });
book.addEventListener('wheel', e => {
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { stopGlide(); return } if (e.ctrlKey) return; const now = performance.now(), dy = e.deltaY * (e.deltaMode ? 33 : 1), a = Math.abs(dy), quiet = now - lastWheel > 240; lastWheel = now;
  // one gesture, one page: the rest of a touchpad's glide is ignored until it stops or a clearly stronger push begins; a turning mouse wheel moves on after a second
  if (quiet || now > wheelHold && (a > 80 || a > wheelLow * 2.5 + 8)) { wheelSum = 0; wheelDone = false } wheelLow = quiet ? a : Math.min(wheelLow * 1.06 + .1, a); if (wheelDone || glide) return; wheelSum += dy; if (Math.abs(wheelSum) < 40) return; wheelDone = true; wheelHold = now + 1000; go(cur + Math.sign(wheelSum));
}, { passive: true }); let wheelHold = 0, wheelDone = false, wheelLow = 0;
$('prev').onclick = () => go(cur - 1); $('next').onclick = () => go(cur + 1); $('home').onclick = () => go(0);
links.forEach((a, i) => a.onclick = e => { e.preventDefault(); go(i) });
const byHash = () => P.findIndex(p => '#' + p.id === location.hash); addEventListener('hashchange', () => { const i = byHash(); if (i >= 0 && i !== cur) go(i) });
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || !opened || $('contents').open) return; if (e.key === 'Escape') { if (!$('sheet').hidden) closeSheet(true); return }
  const k = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (k && !e.repeat) { e.preventDefault(); go((glide ? glide.i : cur) + k) } else if (e.key === 'Home') go(0); else if (e.key === 'End') go(N - 1); else if (e.key === 'h') $('hide').click(); else if (e.key === 'm') $('sound').click();
});

/* ---------- touching the sky ---------- */
let down = null, lastTap = -1e9;
book.addEventListener('pointerdown', e => { if (e.target.closest('.words,.dial,button,a')) return; down = { x: e.clientX, y: e.clientY, m: 0, mouse: e.pointerType === 'mouse' } });
addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; down.m += Math.abs(dx) + Math.abs(dy); if (down.mouse && P[cur].drag) { P[cur].drag(E, dx / innerWidth, dy / innerHeight); S[cur].still = 0 } down.x = e.clientX; down.y = e.clientY });
addEventListener('pointerup', e => { const d = down; down = null; if (!d || d.m > 14 || !E || !P[cur].tap || !S[cur].ready) return; const now = performance.now(); if (now - lastTap < 1300) return; lastTap = now; S[cur].still = 0; E.w = canvas.width; E.h = canvas.height; P[cur].tap(E, e.clientX / innerWidth, 1 - e.clientY / innerHeight) });
SKIES.onStrike = (km, lead) => { if (P[cur].id === 'lightning') SOUND.strike(km, lead) };

/* ---------- compiling pages in the background, giving memory back ---------- */
let busy = false;
async function openPage(i) { const s = S[i], p = P[i]; await E.open(p); const T = E.target('tiny', 160, 90, 'rgba8'); E.render(p, s.t, s.v, { w: 160, h: 90, dst: T }); if (p.id === 'snow') p.s = null; s.mem = true; s.fresh = true; s.ready = true }
async function queue() {
  if (!E || busy) return; busy = true;
  for (;;) { const want = [cur, cur + 1, cur - 1, cur + 2].filter(i => i >= 0 && i < N && !S[i].ready && !S[i].bad); if (!want.length || !E) break; try { await openPage(want[0]) } catch (e) { console.error(P[want[0]].id, e); S[want[0]].bad = true } await new Promise(r => setTimeout(r, 60)) }
  busy = false;
}
function tidy() { if (!E) return; P.forEach((p, i) => { const far = Math.abs(i - cur), s = S[i]; if ((s.drawn && far > 1) || (s.mem && far > 2)) { s.drawn = s.mem = false; s.told = false; pages[i].classList.remove('live'); E.free(p.id); DROP[p.id]?.(p) } }) }

/* ---------- picture size: as many pixels as the machine can draw in one screen refresh ---------- */
let speed = touch ? 3 : 1.3, rest = 16.7, timer = null, queries = [], avg = 16, tried = 0;
const clampAim = () => clamp(rest * .74, 11.5, 24), cost = i => COST[P[i].id];
function fit() { const r = Math.min(devicePixelRatio || 1, 2), W = innerWidth * r, H = innerHeight * r, k = Math.min(1, Math.sqrt((touch ? 2.4 : 3.7) * 1e6 / (W * H))), w = Math.max(2, Math.round(W * k)), h = Math.max(2, Math.round(H * k)); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; S.forEach(s => { s.kAt = -1e9; s.still = 0 }) } }
function sizeOf(i, now) {
  const s = S[i], full = canvas.width * canvas.height / 1e6, c = cost(i), can = clampAim() / speed; let k = calm ? 1 : Math.sqrt(Math.max(.02, (can - c[0]) / c[1]) / full); const least = Math.min(1, 400 / Math.min(canvas.width, canvas.height)); k = clamp(Math.round(k * 12) / 12, least, 1);
  if (!s.k || now - s.kAt > 1600 && Math.abs(k - s.k) > .1 && !glide) { if (s.k !== k) { s.k = k } s.kAt = now } return [Math.max(2, Math.round(canvas.width * s.k)), Math.max(2, Math.round(canvas.height * s.k))];
}
const steer = (to, k) => { speed = clamp(speed + (to - speed) * k, .08, 30) };
function tune(ms, i) {
  if (timer) { const gl = E.gl; if (gl.getParameter(timer.GPU_DISJOINT_EXT)) { queries.forEach(q => gl.deleteQuery(q[0])); queries = []; return } while (queries.length && gl.getQueryParameter(queries[0][0], gl.QUERY_RESULT_AVAILABLE)) { const [q, w] = queries.shift(), took = gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6; gl.deleteQuery(q); if (took > .2) steer(took / w, took / w > speed ? .10 : .05) } }
  else { if (ms > 250) return; avg += (ms - avg) * .1; if (++tried < 45) return; if (avg > rest * 1.35 && S[i].k > .45) { steer(speed * 1.25, 1); tried = 0 } else if (avg < rest * 1.12) { steer(speed * .95, 1); tried = 15 } }
}

/* ---------- every frame ---------- */
let then = 0, tick = 0; const held = [-1, -1];
function advance(i, dt) {
  const s = S[i], d = P[i].dial; if (s.sweep) { const w = s.sweep; w.t += dt; const k = clamp(w.t / w.T, 0, 1), e = k * k * k * (k * (6 * k - 15) + 10); s.x = w.a + (w.b - w.a) * e; if (k >= 1) { s.x = s.to = w.b; s.sweep = null } }
  else if (s.x !== s.to) { s.x += (s.to - s.x) * (1 - Math.exp(-dt * 6.5)); if (Math.abs(s.x - s.to) < 4e-4) s.x = s.to }
  const v = val(d, s.x); if (v !== s.v || !s.told) { s.v = v; s.told = true; s.still = 0; readout(i); if (i === cur) SOUND.set(P[i], s.x, v) }
  if (!calm) s.t += dt;
}
function draw(i, dt, w, h, dst) { const s = S[i]; if (s.fresh) { E.cut = true; s.fresh = false } E.render(P[i], s.t, s.v, { w, h, dt: calm && P[i].id !== 'snow' ? 0 : dt, dst }); if (!s.drawn) { s.drawn = s.mem = true; requestAnimationFrame(() => pages[i].classList.add('live')) } s.still++ }
function frame(now) {
  requestAnimationFrame(frame); const ms = now - then; then = now; const dt = clamp(ms, 1, 100) / 1000; if (glide) stepGlide(now);
  const x = at(), near = Math.round(x), i = Math.min(N - 1, Math.floor(x + .002)), f = x - i < .002 ? 0 : x - i; if (near !== cur) arrive(near);
  if (!E || !opened) return; fit();
  if (f === 0) { if (!S[i].ready) return; advance(i, dt); if (calm && S[i].still > 90 && !(P[i].id === 'snow' && !P[i].s?.held)) return; tune(ms, i);
    const [w, h] = sizeOf(i, now), q = timer && queries.length < 6 ? E.gl.createQuery() : null; if (q) E.gl.beginQuery(timer.TIME_ELAPSED_EXT, q); draw(i, dt, w, h, null); if (q) { E.gl.endQuery(timer.TIME_ELAPSED_EXT); const c = cost(i); queries.push([q, c[0] + c[1] * w * h / 1e6]) } held[0] = held[1] = -1; return }
  // between two pages both stay alive, taking turns
  const both = S[i].ready && S[i + 1].ready, first = held[i & 1] !== i, pick = both ? first ? (cur === i ? i : i + 1) : held[(i + 1) & 1] !== i + 1 ? i + 1 : i + (tick++ & 1) : S[i].ready ? i : S[i + 1].ready ? i + 1 : -1; if (pick < 0) return;
  advance(pick, both ? dt * 2 : dt); const [w, h] = sizeOf(pick, now), T = E.target('leaf' + (pick & 1), w, h, 'rgba8'); draw(pick, both ? dt * 2 : dt, w, h, T); held[pick & 1] = pick;
  const leaf = j => held[j & 1] === j ? E.rt['leaf' + (j & 1)] : E.dummy2; E.cur = null; E.pass('turn', null, { uA: leaf(i), uB: leaf(i + 1), uX: f });
}

/* ---------- starting the engine ---------- */
function noLive(why) { E = null; body.classList.add('stills'); S.forEach((s, i) => { if (s.sweep) { s.x = s.to = s.sweep.b; s.sweep = null; s.v = val(P[i].dial, s.x); readout(i) } }); pages.forEach(p => p.classList.remove('live')); $('state').textContent = why }
async function start() {
  try { fit(); const e = new Engine(canvas, {}); await e.load(); timer = e.gl.getExtension('EXT_disjoint_timer_query_webgl2'); E = e; queue() }
  catch (err) { console.warn('No live pictures:', err.message); noLive('This browser can’t draw the live pages, so you will see still pictures.') }
}
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); noLive(''); spoken.textContent = 'The live pictures stopped. Reload the page to bring them back.' });
function measureRest() { const d = []; let a = 0; const f = n => { if (a) d.push(n - a); a = n; if (d.length < 24) requestAnimationFrame(f); else { const g = d.filter(q => q < 100).sort((p, q) => p - q); if (g.length > 5) avg = rest = clamp(g[g.length >> 1], 6, 40) } }; requestAnimationFrame(f) }

/* ---------- cover: the twenty skies pass by ---------- */
const ORDER = ['aurora', 'rainbow', 'lightning', 'dew', 'tornado', 'snow', 'storm', 'icestorm', 'hurricane', 'wind', 'blizzard', 'rain', 'halo', 'hail', 'dust', 'fog', 'winds', 'sunset', 'heat', 'clouds'], reel = $('reel'); let shown = -1, reelTimer = 0;
async function nextCover() {
  clearTimeout(reelTimer); if (opened) return; shown = (shown + 1) % N; const p = P.find(q => q.id === ORDER[shown]), im = new Image(); im.src = file(p, innerWidth / innerHeight < 1.15 ? 't' : 'p'); im.alt = ''; try { await im.decode() } catch { reelTimer = setTimeout(nextCover, 400); return }
  if (opened) return; reel.append(im); im.offsetWidth; im.classList.add('up'); $('caption').innerHTML = signSVG(p.sym) + p.title; const old = [...reel.children].slice(0, -1); setTimeout(() => old.forEach(o => o.remove()), 2000);
  const n = new Image(); n.src = file(P.find(q => q.id === ORDER[(shown + 1) % N]), innerWidth / innerHeight < 1.15 ? 't' : 'p'); if (!calm) reelTimer = setTimeout(nextCover, shown === 0 ? 5200 : 4400);
}
function openBook(silent) {
  if (opened) return; opened = true; clearTimeout(reelTimer); body.classList.remove('closed'); SOUND.start(silent); body.classList.toggle('sounding', !silent); label(); measureRest(); begin(cur); S[cur].fresh = true; book.focus({ preventScroll: true }); setTimeout(() => { reel.innerHTML = '' }, 1500);
}
$('open').onclick = () => openBook(false); $('quiet').onclick = () => openBook(true);

/* ---------- bar ---------- */
const label = () => $('sound').setAttribute('aria-label', body.classList.contains('sounding') ? 'Turn sound off' : 'Turn sound on');
$('sound').onclick = () => { const on = body.classList.toggle('sounding'); SOUND.mute(!on); label() };
$('hide').onclick = () => { const b = body.classList.toggle('bare'); $('hide').setAttribute('aria-pressed', b); $('hide').setAttribute('aria-label', b ? 'Show the text' : 'Hide the text'); if (b) closeSheet() };
if (document.fullscreenEnabled) $('full').onclick = () => { const r = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); r?.catch?.(() => { $('full').hidden = true }) }; else $('full').hidden = true;
addEventListener('resize', () => { stopGlide(); book.scrollLeft = cur * width() });
document.addEventListener('visibilitychange', () => { then = performance.now(); SOUND.sleep(document.hidden) });

/* ---------- more about a page ---------- */
const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>', sheet = $('sheet');
function openSheet(i, find) {
  const p = P[i], a = ATLAS[p.id]; sheet.style.setProperty('--veil', a.veil.map(c => Math.round(c * .72)).join(' ')); sheet.style.setProperty('--glow', a.glow);
  sheet.innerHTML = `<header><h2 id="sheet-title" tabindex="-1">${p.title}</h2><button class="close" aria-label="Close">${CROSS}</button></header>
  <p class="whole">${firm(p.text)}</p>
  <dl class="facts">${a.facts.map(f => `<div><dt>${firm(f[0])}</dt><dd>${firm(f[1])}</dd></div>`).join('')}</dl>${a.note ? `<p class="hint">${a.note}</p>` : ''}
  <h3>Relatives</h3><ul class="kin">${a.kin.map(k => `<li data-name="${k[0]}">${k[2] ? signSVG(k[2]) : '<i></i>'}<p><b>${k[0]}</b><br>${firm(k[1])}</p></li>`).join('')}</ul>
  <h3>See it yourself</h3><p>${firm(a.see)}</p>
  <h3>Sources</h3><ul class="src">${a.src.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul>`;
  sheet.hidden = false; body.classList.add('reading'); sheet.scrollTop = 0; $('more-' + p.id).setAttribute('aria-expanded', 'true'); sheet.querySelector('.close').onclick = () => closeSheet(true); $('sheet-title').focus({ preventScroll: true });
  if (find) [...sheet.querySelectorAll('.kin li')].find(l => l.dataset.name.includes(find))?.scrollIntoView({ block: 'center' });
}
function closeSheet(back) { if (sheet.hidden) return; sheet.hidden = true; body.classList.remove('reading'); const b = pages[cur].querySelector('.more'); document.querySelectorAll('.more[aria-expanded=true]').forEach(m => m.setAttribute('aria-expanded', 'false')); if (back === true) b.focus({ preventScroll: true }) }
pages.forEach((q, i) => q.querySelector('.more').onclick = () => openSheet(i));

/* ---------- contents and index ---------- */
const AKA = { dew: ['Frost'], fog: ['Radiation fog'], rain: ['Petrichor', 'Downpour'], clouds: ['Nacreous clouds', 'Kelvin–Helmholtz clouds'], heat: ['Mirage'], dust: ['Haboob'], hail: ['Soft hail', 'Snow pellets', 'Sleet'], lightning: ['Heat lightning'], winds: ['Westerlies'], halo: ['Sun dogs', 'False suns', 'Circumzenithal arc'], aurora: ['Northern lights'], icestorm: ['Glaze'], sunset: ['Twilight', 'Golden hour'] };
const GROUP = { 'Cirrus, cirrocumulus, cirrostratus': 1, 'Altocumulus, altostratus': 1, 'Stratus, stratocumulus, cumulus': 1, 'Nimbostratus, cumulonimbus': 1 };
function buildContents() {
  const all = []; P.forEach((p, i) => { all.push([p.title, i, '']); for (const k of ATLAS[p.id].kin) for (const n of GROUP[k[0]] ? k[0].split(', ') : [k[0]]) all.push([n[0].toUpperCase() + n.slice(1), i, n]); for (const n of AKA[p.id] || []) all.push([n, i, '']) });
  all.sort((a, b) => a[0].replace(/^The /, '').localeCompare(b[0].replace(/^The /, ''), 'en'));
  $('contents').innerHTML = `<div class="inner"><header><h2 id="contents-title">Contents</h2><button class="close" aria-label="Close">${CROSS}</button></header>
  <ul class="grid">${P.map((p, i) => `<li><a href="#${p.id}" data-i="${i}"><img src="${file(p, 's')}" alt="" loading="lazy" width="480" height="270"><span>${signSVG(p.sym)}${p.title}<small>${i + 1}</small></span></a></li>`).join('')}</ul>
  <h3>From A to Z</h3><ul class="all">${all.map(a => `<li><a href="#${P[a[1]].id}" data-i="${a[1]}"${a[2] ? ` data-find="${a[2]}"` : ''}>${a[0]}</a></li>`).join('')}</ul>
  <h3>About this book</h3><div class="prose"><p>Everything here is calculated while you look at it, without photographs or filmed footage. The halo is made of light sent through ice crystals one ray at a time, and the snow crystal grows from vapour cell by cell. The scenes are still models: sizes, distances and speeds are simplified, and the great winds follow a typical year, not today’s weather.</p>
  <p>The signs beside the titles are the ones weather observers use, from the International Cloud Atlas. Wind, clouds, the great winds, hurricanes and sunsets have no sign in its tables, so they carry an ordinary map sign or one drawn for this book.</p><p>The music and the sounds of the weather are synthesised too.</p></div></div>`;
  const D = $('contents'); D.querySelector('.close').onclick = () => D.close(); D.querySelectorAll('a[data-i]').forEach(a => a.onclick = e => { e.preventDefault(); D.close(); const i = +a.dataset.i; go(i, true); if (a.dataset.find) openSheet(i, a.dataset.find) });
}
$('list').onclick = () => { if (!$('contents').firstChild) buildContents(); $('contents').showModal(); $('contents').scrollTop = 0 };

/* ---------- open at the cover, or at the page named in the address ---------- */
const first = byHash(); book.scrollLeft = Math.max(0, first) * width(); arrive(Math.max(0, first)); $('state').textContent = 'Best on a large screen, with headphones.'; nextCover(); start(); requestAnimationFrame(frame);
window.BOOK = { S, P, go, get E() { return E }, get cur() { return cur }, get speed() { return speed }, get size() { return S[cur].k }, openSheet, ready: i => S[i].ready, quiet: () => openBook(true) };
}
