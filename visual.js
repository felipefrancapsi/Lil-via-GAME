'use strict';
// ===== Menu em roda, sombras, chão com profundidade e gente que pisca e comemora a chegada =====

// ---------- o menu da casa vira botões com desenho, num arco em volta dela ----------
const icoCarrinho = (c, x, y) => { R(c, x - 5, y - 6, 10, 5, '#e8407a'); R(c, x - 3, y - 5, 2, 3, '#bfe4f8'); R(c, x + 1, y - 5, 2, 3, '#bfe4f8'); R(c, x - 8, y - 1, 16, 5, '#e8407a'); [-5, 5].forEach(d => disc(c, x + d, y + 4, 2, 2, '#24243a')); };
const icoMais = (c, x, y) => [-5, 0, 5].forEach(d => R(c, x + d - 1, y - 1, 3, 3, '#6a4a8a'));
const desenho = n => (c, x, y) => { const im = ICON[n]; if (im) c.drawImage(im, x - im.width, y - im.height, im.width * 2, im.height * 2); };
const RODA_CASA = [[desenho('apple'), '#ffe0d0'], [desenho('ball'), '#fff0c0'], [desenho('heart'), '#ffd8e8'], [desenho('moon'), '#e0d8f8'], [icoCarrinho, '#d8f0d8'], [icoMais, '#ffffff']];
// celular em pé: meia-roda pela esquerda e por cima, porque ela fica do lado direito; deitado: fileira embaixo
const ARCO = [[22, 84], [39, 48], [74, 22], [117, 7], [217, 36], [219, 78]];
function lugarNaRoda(i, n) { return EX < 70 || n !== ARCO.length ? [20 + i * (200 / (n - 1)), 125] : ARCO[i]; }
const tocouNaRoda = (m, x, y) => m.items.findIndex((_, i) => { const [a, b] = lugarNaRoda(i, m.items.length); return Math.hypot(x - a, y - b - 3) < 18; });
function drawRoda(c) {
  const m = menuUI, n = m.items.length, baixo = EX < 70;
  if (!baixo) box(c, 0, 112, W, 48);
  m.items.forEach((it, i) => {
    const [x, y] = lugarNaRoda(i, n), on = i === m.sel, r = on ? 15 : 13, [ico, cor] = m.roda[i];
    disc(c, x + 1, y + 2, r + 1, r + 1, 'rgba(20,10,40,.25)');
    disc(c, x, y, r + 1, r + 1, on ? '#e8407a' : '#383848'); if (on) disc(c, x, y, r - 1, r - 1, '#ffffff'); disc(c, x, y, r - 2, r - 2, cor);
    ico(c, x, y);
    const w = Font.width(it.t);
    R(c, x - (w >> 1) - 2, y + (baixo ? 13 : r) + 1, w + 4, 10, on ? '#e8407a' : '#fffaf0'); Font.draw(c, it.t, x - (w >> 1), y + (baixo ? 13 : r) + 2, on ? '#ffffff' : '#303040');
  });
  const frase = m.live ? promptText() : m.prompt; if (!frase) return;
  Font.wrap(frase, 224).slice(0, baixo ? 1 : 3).forEach((l, i) => Font.draw(c, l, 10, (baixo ? 150 : 122) + i * 11, '#303040'));
}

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

// quem preferir o menu antigo troca em MAIS > Ajustes
{ const _ajustes = GRUPOS[3].itens; GRUPOS[3].itens = () => _ajustes().concat([[S.lista ? 'Menu em roda' : 'Menu em lista', async () => {
  S.lista = S.lista ? 0 : 1; save(); await say(S.lista ? 'Pronto: o menu da casa voltou a ser em lista.' : 'Pronto: o menu da casa agora é em roda.');
}]]); }
