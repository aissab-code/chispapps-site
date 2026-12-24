// Közös segédek: sorsolás magból (mindenkinél ugyanaz a feladat), számírás, toldalékok, ábrák.
export function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995);
  return (h ^ (h >>> 15)) >>> 0;
}
export function rng(seed) {
  let a = seed >>> 0;
  const f = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const r = {
    f, int: (lo, hi) => lo + Math.floor(f() * (hi - lo + 1)), pick: a => a[Math.floor(f() * a.length)], chance: p => f() < p,
    shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    sample: (a, n) => r.shuffle(a).slice(0, n),
  };
  return r;
}
export const range = (a, b, s = 1) => { const o = []; for (let i = a; i <= b; i += s) o.push(i); return o; };
export const uniq = a => [...new Set(a)];
export const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
export const lcm = (a, b) => a / gcd(a, b) * b;
export const rd = (x, d = 6) => Math.round((x + Number.EPSILON) * 10 ** d) / 10 ** d;

/* számírás magyarul: tizedesvessző, valódi mínuszjel, ezres tagolás öt számjegytől */
export function fmt(x) {
  if (typeof x !== 'number') return String(x);
  const [i, d] = String(rd(Math.abs(x), 8)).split('.');
  return (x < 0 ? '−' : '') + (i.length > 4 ? i.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : i) + (d ? ',' + d : '');
}
export const par = x => x < 0 ? `(${fmt(x)})` : fmt(x);
export const frac = (a, b) => `<span class="fr"><i>${fmt(a)}</i><i>${fmt(b)}</i></span>`;
export const sup = x => `<sup>${typeof x === 'number' ? fmt(x) : x}</sup>`;
export const sub = x => `<sub>${x}</sub>`;
export const root = x => `√<span class="rt">${typeof x === 'number' ? fmt(x) : x}</span>`;
export const chem = f => f.replace(/(\d+)/g, '<sub>$1</sub>');
export const emo = (e, c = '') => `<span class="e ${c}">${e}</span>`;
export const reps = (e, n) => `<span class="many">${Array(n).fill(emo(e)).join('')}</span>`;
export const cap = s => s[0].toLocaleUpperCase('hu') + s.slice(1);

/* névelő és számokhoz illő toldalék */
export const az = w => {
  w = String(w).replace(/<[^>]+>/g, '');
  if (/^\d/.test(w)) { const n = w.replace(/[\s\u00a0]/g, '').match(/^\d+/)[0]; return /^5/.test(n) || (n[0] === '1' && n.length % 3 === 1) ? 'az' : 'a'; }
  return /^[aáeéiíoóöőuúüű]/i.test(w) ? 'az' : 'a';
};
const tail = n => { n = Math.abs(Math.trunc(n)); if (n === 0) return 0; if (n % 10) return n % 10; if (n % 100) return n % 100; if (n % 1000) return 100; if (n % 1e6) return 1000; return 1e6; };
const back = n => [0, 3, 6, 8, 20, 30, 60, 80, 100, 1e6].includes(tail(n));
const VAL = { 0: 'val', 1: 'gyel', 2: 'vel', 3: 'mal', 4: 'gyel', 5: 'tel', 6: 'tal', 7: 'tel', 8: 'cal', 9: 'cel', 10: 'zel', 20: 'szal', 30: 'cal', 40: 'nel', 50: 'nel', 60: 'nal', 70: 'nel', 80: 'nal', 90: 'nel', 100: 'zal', 1000: 'rel', 1e6: 'val' };
export const val = n => `${fmt(n)}-${VAL[tail(n)]}`;
export const nek = n => `${fmt(n)}-${back(n) ? 'nak' : 'nek'}`;
export const ra = n => `${fmt(n)}-${back(n) ? 'ra' : 're'}`;

/* ---------- feladatépítők ---------- */
// szám beírós kérdés
export const N = (q, a, o = {}) => ({ k: 'n', q, a: typeof a === 'number' ? rd(a) : a, ...o });
// választós kérdés: a jó válasz és a rosszak
export function P(r, q, good, bad, o = {}) {
  const wrong = uniq(bad.map(String)).filter(x => x !== String(good));
  const opts = o.fixed ? uniq(o.fixed.map(String)) : r.shuffle([String(good), ...wrong.slice(0, o.n || 3)]);
  const { fixed, n, ...rest } = o;
  return { k: 'p', q, opts, ok: opts.indexOf(String(good)), ...rest };
}
// n különböző kérdés
export function many(n, fn) {
  const out = [], seen = new Set();
  for (let i = 0; i < 400 && out.length < n; i++) { const x = fn(out.length); if (!x) continue; const k = qkey(x); if (seen.has(k)) continue; seen.add(k); out.push(x); }
  return out;
}
export const quiz = (title, icon, how, qs, o = {}) => ({ t: 'quiz', title, icon, how, qs, ...o });
export function around(r, a, o = {}) {
  const { step = 1, min = 0, spread = 3, n = 3 } = o, s = new Set();
  for (let i = 0; i < 200 && s.size < n; i++) { const v = rd(a + step * r.int(-spread, spread)); if (v !== a && v >= min) s.add(v); }
  for (let k = spread + 1; s.size < n; k++) s.add(rd(a + step * k));
  return [...s];
}

/* ---------- egyediség: két feladat akkor azonos, ha ugyanaz a tartalma (a sorrend nem számít) ---------- */
export const qkey = q => q.q + (q.fig ? '#' + hash(q.fig) : '') + '=' + (q.k === 'n' ? q.a : q.opts[q.ok]) + (q.k === 'p' && (!q.q || /Melyik/.test(q.q)) && !q.fig ? '|' + [...q.opts].sort().join('~') : '');
export function exkey(x) {
  if (x.id) return x.title + x.id;
  const s = a => [...a].sort().join('¦');
  switch (x.t) {
    case 'quiz': return x.title + (x.fig ? '#' + hash(x.fig) : '') + s(x.qs.map(qkey));
    case 'tap': return x.title + x.q + s(x.items.map(i => i.s + (i.ok ? '+' : '-')));
    case 'order': return x.title + s(x.rows.map(w => w.ans.join('·')));
    case 'letters': return x.title + s(x.rows.map(w => w.w.join('') + w.miss.join(',')));
    case 'match': return x.title + s(x.pairs.map(p => p.join('→')));
    case 'sort': return x.title + s(x.cats.map(c => c.n + ':' + s(c.items)));
    case 'search': return x.title + x.grid.map(l => l.join('')).join('/');
    case 'cross': return x.title + s(x.words.map(w => w.w + w.r + ',' + w.c + w.d));
    case 'sudoku': return x.puz.map(l => l.map(v => v === null ? '.' : v).join('')).join('/') + x.syms.join('');
    case 'maze': return x.g.map(l => l.join('')).join('/');
    case 'nono': return x.sol.map(l => l.join('')).join('/');
    case 'cells': return x.title + x.rows.map(l => l.map(c => c ? (c.b ? '?' : '') + c.v : '').join(',')).join('/');
    case 'cipher': return x.text + x.key.map(k => k.join('')).join('');
    case 'memory': return s(x.pairs.map(p => p.join('→')));
  }
  throw new Error('Ismeretlen feladattípus: ' + x.t);
}

/* ---------- magyar betűk, szótagok ---------- */
const DIG = ['DZS', 'CS', 'DZ', 'GY', 'LY', 'NY', 'SZ', 'TY', 'ZS'];
export const tokens = w => { const o = []; for (let i = 0; i < w.length;) { const U = w.toUpperCase(), t = DIG.find(d => U.startsWith(d, i)) || w[i]; o.push(w.substr(i, t.length)); i += t.length; } return o; };
const VOW = 'AÁEÉIÍOÓÖŐUÚÜŰ';
export const isVow = c => VOW.includes(c.toUpperCase());
export function syllables(w) {
  const raw = tokens(w), t = [];
  for (let i = 0; i < raw.length; i++) if (raw[i].toUpperCase() === 'A' && (raw[i + 1] || '').toUpperCase() === 'U') { t.push(raw[i] + raw[++i]); } else t.push(raw[i]);
  const v = t.map((x, i) => isVow(x[0]) ? i : -1).filter(i => i >= 0), cuts = [0];
  for (let i = 0; i + 1 < v.length; i++) cuts.push(v[i + 1] === v[i] + 1 ? v[i + 1] : v[i + 1] - 1);
  cuts.push(t.length);
  return cuts.slice(0, -1).map((c, i) => t.slice(c, cuts[i + 1]).join(''));
}
export const NOSYL = new Set(['TŰZOLTÓ', 'TŰZOLTÓAUTÓ', 'SZEMÜVEG', 'RENDŐR', 'VARÁZSPÁLCA', 'KÓRHÁZ', 'POPCORN', 'LAPTOP', 'MŰHOLD', 'TÁVCSŐ', 'MIKROSZKÓP', 'PUDING', 'ORRSZARVÚ', 'GEMKAPOCS']);
export const ABC = ['A', 'B', 'C', 'CS', 'D', 'DZ', 'DZS', 'E', 'F', 'G', 'GY', 'H', 'I', 'J', 'K', 'L', 'LY', 'M', 'N', 'NY', 'O', 'Ö', 'P', 'Q', 'R', 'S', 'SZ', 'T', 'TY', 'U', 'Ü', 'V', 'W', 'X', 'Y', 'Z', 'ZS'];
const BASE = { Á: 'A', É: 'E', Í: 'I', Ó: 'O', Ő: 'Ö', Ú: 'U', Ű: 'Ü' };
export const abcKey = w => tokens(w.toUpperCase()).map(t => ABC.indexOf(BASE[t] || t));
export const abcCmp = (a, b) => { const x = abcKey(a), y = abcKey(b); for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] - y[i]; return x.length - y.length; };

/* ---------- ábrák ---------- */
export const svg = (w, h, body, c = '') => `<svg class="fig ${c}" viewBox="0 0 ${w} ${h}" style="--w:${w}" role="img" aria-hidden="true">${body}</svg>`;
const T = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o}>${s}</text>`;
export { T as txt };
export function clock(h, m) {
  let s = '<circle cx="60" cy="60" r="55" class="pf"/>';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += `<line x1="${rd(60 + 50 * Math.sin(a), 1)}" y1="${rd(60 - 50 * Math.cos(a), 1)}" x2="${rd(60 + 54 * Math.sin(a), 1)}" y2="${rd(60 - 54 * Math.cos(a), 1)}"/>`; const n = i || 12; s += T(rd(60 + 41 * Math.sin(a), 1), rd(64 - 41 * Math.cos(a), 1), n, 'class="tm" font-size="12"'); }
  const hand = (a, l, w) => `<line x1="60" y1="60" x2="${rd(60 + l * Math.sin(a), 1)}" y2="${rd(60 - l * Math.cos(a), 1)}" stroke-width="${w}" stroke-linecap="round"/>`;
  return svg(120, 120, s + hand((h % 12 + m / 60) * Math.PI / 6, 24, 5) + hand(m * Math.PI / 30, 36, 3) + '<circle cx="60" cy="60" r="3" class="dot"/>', 'clk');
}
export const COLORS = { piros: '#e5484d', kék: '#3b82f6', zöld: '#30a46c', sárga: '#f5c400', lila: '#8e4ec6', narancssárga: '#f76b15' };
export const SHAPES = {
  kör: (x, y, s) => `<circle cx="${x}" cy="${y}" r="${s}"/>`,
  négyzet: (x, y, s) => `<rect x="${x - s * .9}" y="${y - s * .9}" width="${s * 1.8}" height="${s * 1.8}"/>`,
  háromszög: (x, y, s) => `<polygon points="${x},${y - s} ${x + s},${y + s * .8} ${x - s},${y + s * .8}"/>`,
  csillag: (x, y, s) => `<polygon points="${range(0, 9).map(i => { const a = i * Math.PI / 5, q = i % 2 ? s * .45 : s * 1.08; return rd(x + q * Math.sin(a), 1) + ',' + rd(y - q * Math.cos(a), 1); }).join(' ')}"/>`,
  szív: (x, y, s) => `<path d="M${x} ${y + s * .9}C${x - s * 1.7} ${y - s * .2} ${x - s * .8} ${y - s * 1.3} ${x} ${y - s * .35}C${x + s * .8} ${y - s * 1.3} ${x + s * 1.7} ${y - s * .2} ${x} ${y + s * .9}Z"/>`,
  ötszög: (x, y, s) => `<polygon points="${range(0, 4).map(i => { const a = i * Math.PI * .4; return rd(x + s * Math.sin(a), 1) + ',' + rd(y - s * Math.cos(a), 1); }).join(' ')}"/>`,
};
export const shape = (n, c, x, y, s) => `<g fill="${COLORS[c]}" stroke="#1d2b53" stroke-width="1.5" stroke-linejoin="round">${SHAPES[n](x, y, s)}</g>`;
export const pie = (n, k) => {
  let s = '';
  for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, p = t => `${rd(50 + 44 * Math.sin(t), 1)} ${rd(50 - 44 * Math.cos(t), 1)}`; s += `<path class="${i < k ? 'on' : 'pf'}" d="M50 50L${p(a)}A44 44 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(b)}Z"/>`; }
  return svg(100, 100, s, 'sm');
};
export const bars = (n, k) => svg(n * 22 + 4, 44, range(0, n - 1).map(i => `<rect class="${i < k ? 'on' : 'pf'}" x="${2 + i * 22}" y="2" width="22" height="40"/>`).join(''), 'sm');
