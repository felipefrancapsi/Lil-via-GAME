'use strict';
// ===== Falas de cada lugar: uma nova a cada visita, sem repetir até ver todas.
// FALAS_LUGAR[id][etapa] = uma fala por linha, começando por quem fala (P Papaleco, M Mamaleca, L Lilívia).
// Quem já viu todas de uma etapa ganha as da etapa seguinte quando ela crescer; quem não viu, continua nas mesmas.
const FALAS_LUGAR = {};
const falasDe = (id, etapa, texto) => { (FALAS_LUGAR[id] = FALAS_LUGAR[id] || {})[etapa] = texto.trim().split('\n'); };
const QUEM_FALA = { P: 'PAPALECO', M: 'MAMALECA', L: 'LILÍVIA' };
let falaPendente = null;   // o lugar em que acabamos de chegar: a fala sai antes do primeiro menu
function proximaFalaDoLugar(id) {
  const f = FALAS_LUGAR[id]; if (!f) return null;
  const etapa = Object.keys(f).map(Number).filter(k => k <= curStage()).sort((a, b) => b - a)[0];   // a mais nova que já vale
  S.fl = S.fl || {}; let g = S.fl[id];
  if (!g || !f[g.e]) { if (etapa === undefined) return null; g = S.fl[id] = { e: etapa, v: [], n: 0 }; }
  if (etapa > g.e && (g.s || g.v.length >= f[g.e].length)) Object.assign(g, { e: etapa, v: [], s: 0 });   // já viu tudo e cresceu
  const lista = f[g.e];
  if (g.v.length >= lista.length) { g.v = g.v.slice(-1); g.s = 1; }   // viu todas: recomeça, sem repetir a última
  const livres = lista.map((_, i) => i).filter(i => !g.v.includes(i)), i = pick(livres);
  g.v.push(i); g.n++; if (g.v.length >= lista.length) g.s = 1; save();
  return { who: QUEM_FALA[lista[i][0]], txt: lista[i].slice(2) };
}
