// Korcsoportok, szintek, tantárgyak és a haladás mentése (csak ezen az eszközön, a böngészőben).
export const COUNT = 5000;
export const LEVELS = ['Bemelegítés', 'Gyakorlás', 'Kihívás', 'Mesterfok'];
export const GROUPS = [
  { id: '4-6', name: '4–6 év', sub: 'Óvodások', c: '#f59e0b' }, { id: '7-8', name: '7–8 év', sub: '1–2. osztály', c: '#e4573d' }, { id: '9-10', name: '9–10 év', sub: '3–4. osztály', c: '#2f9e5b' },
  { id: '11-12', name: '11–12 év', sub: '5–6. osztály', c: '#1c8fb0' }, { id: '13-14', name: '13–14 év', sub: '7–8. osztály', c: '#3d63c9' }, { id: '15-16', name: '15–16 év', sub: '9–10. osztály', c: '#7a4fbf' }, { id: '17-18', name: '17–18 év', sub: '11–12. osztály', c: '#b03a75' },
];
export const SUBJ = { m: 'Matek', l: 'Logika', h: 'Magyar', e: 'Angol', w: 'Világ' };
export const MAX = COUNT;
const key = (g, l) => `gyakorlo.${GROUPS[g].id}.${l + 1}`;
const mem = {};
export const store = { get(k) { try { return localStorage.getItem(k) ?? mem[k] ?? null; } catch { return mem[k] ?? null; } }, set(k, v) { mem[k] = v; try { localStorage.setItem(k, v); } catch { /* privát mód: csak a memóriában */ } } };
// feladatonként egy jel: 0 = még nem, 1 = megoldva, 2 = elsőre hibátlan (piros pont)
export function marks(g, l) { const s = store.get(key(g, l)) || ''; const a = new Uint8Array(COUNT + 1); let n = 1; for (const [, c, d] of s.matchAll(/(\d*)([abc])/g)) { const k = +(c || 1); a.fill('abc'.indexOf(d), n, n + k); n += k; } return a; }
export function mark(g, l, n, v) { const a = marks(g, l); if (v > a[n]) a[n] = v; let s = '', i = 1, last = COUNT; while (last > 0 && !a[last]) last--; while (i <= last) { let j = i; while (j <= last && a[j] === a[i]) j++; s += (j - i > 1 ? j - i : '') + 'abc'[a[i]]; i = j; } store.set(key(g, l), s); }
export const sums = (g, l) => { const a = marks(g, l); let d = 0, p = 0; for (let i = 1; i <= COUNT; i++) { if (a[i]) d++; if (a[i] === 2) p++; } return { done: d, dots: p }; };
