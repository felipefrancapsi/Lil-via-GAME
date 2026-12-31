'use strict';
// ===== O mapa de perto e de longe: zoom (+ e −, ou pinça), arrastar com o dedo e a visão geral =====
const ZOOMS = [0, 0.25, 0.5, 1, 2];   // 0 = visão geral, com todas as cidades
const NOMES_CURTOS = {
  voinha: 'VOINHA', vovosil: 'VOVÓ SIL', simone: 'TIA SIMONE', binho: 'TIO BINHO', bisavo: 'BISA', bar: 'BAR', edilene: 'COXINHA', thamirez: 'DOCE SONHO', jhow: 'PADRINHOS', rayssa: 'BENÍCIO', kadu: 'DUDINHA',
  consultorio: 'CONSULTÓRIO', nany: 'AÇAÍ', nana: 'NANÁ', tia_te: 'TIA TÊ', parque: 'PARQUINHO', hospital: 'HOSPITAL', distrib: 'DISTRIBUIDORA', casaedson: 'TIO EDSON', praca: 'PRAÇA', saopedro: 'IGREJA',
  pizzaria: 'PIZZARIA', laranjais: 'THERMAS', furnas: 'FURNAS', zoo: 'ZOO', museu: 'MUSEU', cultura: 'CULTURA', unifenas: 'UNIFENAS', feira: 'FEIRA', casaro: 'TIA RÔ', casaamalia: 'TIA AMÁLIA', agnaldo: 'TIO AGNALDO', dede: 'TIO DEDÊ',
  pouso: 'ANA ALICE', napoliana: 'NAPOLIANA', decor: 'DECOR', academia: 'ACADEMIA', casapetrous: 'TIO PETROUS', piscina: 'NATAÇÃO', musica: 'MÚSICA', lago: 'PESCA', clube: 'TÊNIS', ingles: 'INGLÊS'
};
const nomeCurto = id => id.startsWith('tur_') ? 'PASSEIO' : NOMES_CURTOS[id] || (PLACE_NAMES[id] || id).toUpperCase();
const areaDe = l => { const tx = l.x / 16, f = Math.floor(l.y / 16 / 9); return TOWN.areas.findIndex(([, x0, x1, r0, r1]) => tx >= x0 && tx <= x1 + 1 && f >= r0 && f <= r1); };   // -1: Alfenas e arredores
const dentro = (x, y, a) => x >= a[0] && x < a[0] + a[2] && y >= a[1] && y < a[1] + a[3];
const botaoZoom = k => [218, -EX + 4 + k * 23, 20, 20];   // 0: aproximar, 1: afastar

// o pedaço da cidade que aparece: canto em pixels da cidade e escala
function janelaDoMapa(v) {
  const z = ZOOMS[v.z], vw = W / z, vh = (EX + 112) / z, lim = (p, tam, max) => tam >= max ? (max - tam) / 2 : clamp(p, 0, max - tam);
  return { z, vw, vh, left: lim(v.c.x - vw / 2, vw, TOWN.w * 16), top: lim(v.c.y - vh / 2, vh, TOWN.h * 16) };
}
function mudarZoom(d) {
  const v = viagem; if (!v) return; const n = clamp(v.z + d, 0, ZOOMS.length - 1); if (n === v.z) return;
  v.z = n; if (!v.livre) v.c = { x: v.x, y: v.y + 16 }; sfx('ok');
}
function arrastarMapa(dx, dy) {
  const v = viagem; if (!v || !ZOOMS[v.z]) return;
  const j = janelaDoMapa(v); v.livre = true; v.c = { x: j.left + j.vw / 2 - dx / j.z, y: j.top + j.vh / 2 - dy / j.z };
}
// a visão geral: Alfenas primeiro e as cidades da mais perto para a mais longe
function caixasGeral() {
  const ordem = [[-1, 'ALFENAS']].concat(TOWN.areas.map((q, i) => [i, q[0]]));   // as cidades já estão em ordem de distância
  const y0 = -EX + 2, rh = Math.floor((EX + 108) / 4);
  return ordem.map(([i, nome], k) => ({ i, nome, r: [2 + (k % 2) * 119, y0 + rh * (k >> 1), 117, rh - 2] }));
}
// em que cidade fica o destino, e quanto de estrada é
const cidadeDe = id => { const d = TOWN.doors.find(p => p.id === id); return d ? TOWN.areas[areaDe({ x: d.x * 16 + 8, y: d.y * 16 })] : undefined; };
const horasDe = m => m < 60 ? m + ' min' : Math.floor(m / 60) + 'h' + (m % 60 ? String(m % 60).padStart(2, '0') : '');
TOWN.doors.forEach(d => { const q = cidadeDe(d.id); if (q) VIAGEM[d.id] = q[8]; });   // o tempo gasto segue a distância
function abrirCidade(i) {
  const v = viagem, la = v.lugares.filter(l => areaDe(l) === i), l = la.find(q => q.id === (i < 0 ? 'praca' : '')) || la.find(q => q.id.startsWith('tur_')) || la[0];
  if (l) v.marcar(l);
  if (i < 0) { v.z = 2; v.c = { x: 60 * 16, y: 22 * 16 }; } else { const [, x0, x1, r0, r1] = TOWN.areas[i]; v.z = 1; v.c = { x: (x0 + x1 + 1) * 8, y: (r0 + (r1 - r0 + 1) / 2) * 9 * 16 }; }
  v.livre = true; sfx('ok');
}
function drawMapaGeral(c) {
  const v = viagem; R(c, 0, -EX, W, EX + 112, '#7ecf9c');
  caixasGeral().forEach(q => {
    const [x, y, w, h] = q.r, aqui = areaDe(v.sel) === q.i, la = v.lugares.filter(l => areaDe(l) === q.i);
    R(c, x, y, w, h, aqui ? '#e8407a' : '#24243a'); R(c, x + 2, y + 2, w - 4, h - 4, aqui ? '#fff0f6' : '#fffaf0'); R(c, x + 2, y + 2, w - 4, 11, '#2a7a4a');
    Font.draw(c, q.nome, x + (w >> 1) - (Font.width(q.nome) >> 1), y + 4, '#ffffff');
    const dist = q.i < 0 ? '' : TOWN.areas[q.i][7] + ' km, ' + horasDe(TOWN.areas[q.i][8]); if (dist && h >= 34) Font.draw(c, dist, x + 5, y + 15, '#b05a10');
    const y1 = dist && h >= 34 ? 10 : 0, max = Math.floor((h - 16 - y1) / 9), texto = la.map(l => nomeCurto(l.id)).join(', '), linhas = Font.wrap(texto, w - 10);
    if (linhas.length > max && max > 0) linhas.splice(max - 1, linhas.length, la.length + ' LUGARES...');
    linhas.slice(0, Math.max(0, max)).forEach((t, i) => Font.draw(c, t, x + 5, y + 15 + y1 + i * 9, '#383858'));
  });
}
// de longe as plaquinhas ficam ilegíveis: os nomes vão por cima, sem um tapar o outro
function rotulosDoMapa(c, v, tela, z) {
  const ocupados = [botaoZoom(0), botaoZoom(1)].concat(temMini() ? [[MINI.x, miniY(), MINI.w, MINI.h]] : []); v.rotulos = [];
  const tag = (t, px, py, fundo, cor) => {
    const r = [px - ((Font.width(t) + 6) >> 1), py, Font.width(t) + 6, 11];
    if (r[0] < 0 || r[0] + r[2] > W || r[1] < -EX || r[1] + r[3] > 111 || ocupados.some(([a, b, p, q]) => r[0] < a + p && a < r[0] + r[2] && r[1] < b + q && b < r[1] + r[3])) return null;
    R(c, r[0], r[1], r[2], r[3], '#24243a'); R(c, r[0] + 1, r[1] + 1, r[2] - 2, 9, fundo); Font.draw(c, t, r[0] + 3, r[1] + 2, cor); ocupados.push(r); return r;
  };
  const nomear = (l, fundo, cor) => { const [px, py] = tela(l.x, l.y + 20), t = nomeCurto(l.id), r = tag(t, px, py, fundo, cor) || tag(t, px, py - Math.round(52 * z) - 11, fundo, cor); if (r) v.rotulos.push([l, r]); };
  nomear(v.sel, '#ffd4e6', '#8a1a48');
  TOWN.areas.forEach(([nome, x0, x1, r0]) => tag(nome, ...tela((x0 + x1 + 1) * 8, r0 * 9 * 16 + 2), '#2a7a4a', '#ffffff'));
  tag('ALFENAS', ...tela(60 * 16, 16), '#2a7a4a', '#ffffff');
  v.lugares.forEach(l => { if (l !== v.sel) nomear(l, '#fffaf0', '#303040'); });
}
function drawMapaEscolha(c) {
  const v = viagem;
  if (!ZOOMS[v.z]) { drawMapaGeral(c); return; }
  if (!v.livre) { v.c.x += (v.x - v.c.x) * 0.16; v.c.y += (v.y + 16 - v.c.y) * 0.16; }   // a tela desliza até o lugar marcado
  const j = v.j = janelaDoMapa(v), { z, left, top } = j;
  R(c, 0, -EX, W, EX + 112, '#7ecf9c');
  c.save(); c.translate(0, -EX); c.scale(z, z); c.translate(-Math.round(left), -Math.round(top)); c.imageSmoothingEnabled = z < 1; c.drawImage(townBackground(), 0, 0); c.restore();
  const tela = (x, y) => [Math.round((x - left) * z), Math.round((y - top) * z) - EX];
  drawCarrinho(c, ...tela(v.carro[0], v.carro[1] + 4), 'lado');
  if (z < 1) rotulosDoMapa(c, v, tela, z); else v.rotulos = [];
  const [ax, ay] = tela(v.x, v.y); setaDestino(c, ax, Math.max(-EX + 34, ay - Math.round(24 * Math.min(1, z))) - Math.round(Math.abs(Math.sin(T / 12)) * 7) + 7);
}
function drawControlesDoMapa(c) {
  [0, 1].forEach(k => { const [x, y, w, h] = botaoZoom(k), fim = viagem.z === (k ? 0 : ZOOMS.length - 1); R(c, x, y, w, h, '#24243a'); R(c, x + 1, y + 1, w - 2, h - 2, '#fffaf0'); const cor = fim ? '#b8b8c8' : '#303040'; R(c, x + 5, y + 9, 10, 2, cor); if (!k) R(c, x + 9, y + 5, 2, 10, cor); });
}
function toqueNoMapa(x, y) {
  const v = viagem; if (!v) return;
  if (y >= 112) { press('a'); return; }
  if (!ZOOMS[v.z]) { const q = caixasGeral().find(q => dentro(x, y, q.r)); if (q) abrirCidade(q.i); return; }
  const b = [0, 1].find(k => dentro(x, y, botaoZoom(k))); if (b !== undefined) { mudarZoom(b ? -1 : 1); return; }
  if (temMini() && dentro(x, y, [MINI.x, miniY(), MINI.w, MINI.h])) {   // tocar no mapinha leva direto para aquele canto
    const mx = (x - MINI.x - 2) * 32, my = (y - miniY() - 2) * 32; v.marcar(v.lugares.slice().sort((a, b) => Math.hypot(a.x - mx, a.y - my) - Math.hypot(b.x - mx, b.y - my))[0]); sfx('ok'); return;
  }
  const j = janelaDoMapa(v), wx = x / j.z + j.left, wy = (y + EX) / j.z + j.top, raio = Math.max(34, 16 / j.z);
  const rot = (v.rotulos || []).find(([, r]) => dentro(x, y, r));
  const perto = rot ? rot[0] : v.lugares.filter(l => Math.abs(l.x - wx) < raio && Math.abs(l.y + 4 - wy) < raio + 6).sort((a, b) => Math.hypot(a.x - wx, a.y - wy) - Math.hypot(b.x - wx, b.y - wy))[0];
  if (perto) {
    if (perto === v.sel) press('a'); else { const c = { x: j.left + j.vw / 2, y: j.top + j.vh / 2 }; v.marcar(perto); if (j.z < 1) { v.livre = true; v.c = c; } sfx('ok'); }   // de longe, a tela fica onde está
  } else if (j.z >= 1 && !v.livre) { const dx = wx - v.x, dy = wy - v.y; press(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down'); }
}
// dedos no mapa: um toque escolhe, um dedo arrastando anda pelo mapa, dois dedos aproximam ou afastam
const DEDOS = { p: new Map(), ini: null, mexeu: false, dist: 0 };
const escolhendoNoMapa = () => mode === 'mapa' && viagem && viagem.escolhe;
const pontoNaTela = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * (H + EX) / r.height - EX]; };
const distDedos = () => { const [a, b] = [...DEDOS.p.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
function gestoNoMapa(e) {
  if (!escolhendoNoMapa()) return false;
  if (e.isPrimary) DEDOS.p.clear();
  const q = pontoNaTela(e); DEDOS.p.set(e.pointerId, q);
  if (DEDOS.p.size === 1) { DEDOS.ini = q; DEDOS.mexeu = false; } else if (DEDOS.p.size === 2) { DEDOS.dist = distDedos(); DEDOS.mexeu = true; }
  return true;
}
cv.addEventListener('pointermove', e => {
  if (!DEDOS.p.has(e.pointerId) || !escolhendoNoMapa()) return;
  const antes = DEDOS.p.get(e.pointerId), q = pontoNaTela(e);
  if (DEDOS.p.size >= 2) { DEDOS.p.set(e.pointerId, q); const d = distDedos(); if (d > DEDOS.dist * 1.3) { mudarZoom(1); DEDOS.dist = d; } else if (d < DEDOS.dist / 1.3) { mudarZoom(-1); DEDOS.dist = d; } return; }
  if (!DEDOS.mexeu && Math.hypot(q[0] - DEDOS.ini[0], q[1] - DEDOS.ini[1]) < 6) return;
  DEDOS.mexeu = true; DEDOS.p.set(e.pointerId, q); arrastarMapa(q[0] - antes[0], q[1] - antes[1]);
});
const soltarDedo = e => {
  if (!DEDOS.p.delete(e.pointerId) || DEDOS.p.size || DEDOS.mexeu) return;
  if (e.type === 'pointerup' && escolhendoNoMapa() && DEDOS.ini[1] > -EX - 1) toqueNoMapa(...DEDOS.ini);
};
['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, soltarDedo));
cv.addEventListener('wheel', e => { if (escolhendoNoMapa()) { e.preventDefault(); mudarZoom(e.deltaY < 0 ? 1 : -1); } }, { passive: false });
addEventListener('keydown', e => { if (escolhendoNoMapa() && (e.key === '+' || e.key === '=' || e.key === '-')) mudarZoom(e.key === '-' ? -1 : 1); });
