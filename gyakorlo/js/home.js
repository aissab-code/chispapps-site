// Főoldal: a füzetek alatti haladás és a „folytasd” sor.
import { GROUPS, LEVELS, store, sums } from './conf.js';
document.querySelectorAll('[data-book]').forEach(b => { let d = 0, p = 0; for (let l = 0; l < 4; l++) { const s = sums(+b.dataset.book, l); d += s.done; p += s.dots; } if (d) b.querySelector('.bprog').innerHTML = `${d} kész, <b class="dots">${p}</b> piros pont`; });
const m = (store.get('gyakorlo.utolso') || '').match(/^(\d)\/(\d)\/(\d+)$/);
if (m && GROUPS[m[1]]) { const a = document.querySelector('#resume'), G = GROUPS[m[1]]; a.href = `${G.id}/#${+m[2] + 1}-${m[3]}`; a.textContent = `Folytasd itt: ${G.name}, ${LEVELS[m[2]]}, ${m[3]}. feladat`; a.hidden = false; }
