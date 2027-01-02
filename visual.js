'use strict';
// ===== Sombras, chão com profundidade e gente que pisca e comemora a chegada =====

// ---------- sombra de gente e o chão mais escuro na frente ----------
const SEM_CHAO = ['carro', 'piscina', 'clube_piscina', 'laranjais'];
function sombra(c, x, y, meia) { disc(c, Math.round(x), y, Math.round(meia), 3, 'rgba(20,10,40,.22)'); }
function chaoDaFrente(c) { R(c, 0, 102, W, 10, 'rgba(20,10,40,.05)'); R(c, 0, 107, W, 5, 'rgba(20,10,40,.07)'); }
// quem está no lugar dá um pulinho quando ela chega, um de cada vez
function puloDaChegada(i) {
  if (place._ult !== place.bg) { place._ult = place.bg; place._t0 = T; }
  const t = T - place._t0 - 14 - i * 9; return t > 0 && t < 22 ? -Math.round(Math.sin(t / 22 * Math.PI) * 5) : 0;
}

// ---------- piscar os olhos ----------
{ const _cabecaSemPiscar = drawHead; drawHead = function (c, cx, top, o) {
  if (!o.closed && (T + (o.w || 0) * 37 + (o.h || 0) * 71 + Math.round(o.ph || 0) * 13) % 210 < 7) o = Object.assign({}, o, { closed: true });
  return _cabecaSemPiscar(c, cx, top, o);
}; }
