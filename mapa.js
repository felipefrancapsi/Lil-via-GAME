'use strict';
// ===== Escolher o destino no mapa: a região, a cidade e o lugar. Tudo na vertical, com o dedo =====
const NOMES_CURTOS = {
  voinha: 'VOINHA', vovosil: 'VOVÓ SIL', simone: 'TIA SIMONE', binho: 'TIO BINHO', bisavo: 'BISA', bar: 'BAR DO ZÉ', edilene: 'COXINHA', thamirez: 'DOCE SONHO', jhow: 'PADRINHOS', rayssa: 'BENÍCIO', kadu: 'DUDINHA',
  consultorio: 'CONSULTÓRIO', nany: 'AÇAÍ', nana: 'NANÁ', tia_te: 'TIA TÊ', parque: 'PARQUINHO', hospital: 'HOSPITAL', distrib: 'DISTRIBUIDORA', casaedson: 'TIO EDSON', praca: 'PRAÇA', saopedro: 'IGREJA',
  pizzaria: 'PIZZARIA', laranjais: 'THERMAS', furnas: 'FURNAS', zoo: 'ZOO', museu: 'MUSEU', cultura: 'CULTURA', unifenas: 'UNIFENAS', feira: 'FEIRA', casaro: 'TIA RÔ', casaamalia: 'TIA AMÁLIA', agnaldo: 'TIO AGNALDO', dede: 'TIO DEDÊ',
  pouso: 'ANA ALICE', napoliana: 'NAPOLIANA', decor: 'DECOR', academia: 'ACADEMIA', casapetrous: 'TIO PETROUS', piscina: 'NATAÇÃO', musica: 'MÚSICA', lago: 'PESCA', clube: 'TÊNIS', ingles: 'INGLÊS'
};
const nomeCurto = id => id.startsWith('tur_') ? 'PASSEIO' : NOMES_CURTOS[id] || (PLACE_NAMES[id] || id).toUpperCase();
const areaDe = l => { const tx = l.x / 16, f = Math.floor(l.y / 16 / 9); return TOWN.areas.findIndex(([, x0, x1, r0, r1]) => tx >= x0 && tx <= x1 + 1 && f >= r0 && f <= r1); };   // -1: Alfenas e arredores
const dentro = (x, y, a) => x >= a[0] && x < a[0] + a[2] && y >= a[1] && y < a[1] + a[3];
// em que cidade fica o destino, e quanto de estrada é
const cidadeDe = id => { const d = TOWN.doors.find(p => p.id === id); return d ? TOWN.areas[areaDe({ x: d.x * 16 + 8, y: d.y * 16 })] : undefined; };
const horasDe = m => m < 60 ? m + ' min' : Math.floor(m / 60) + 'h' + (m % 60 ? String(m % 60).padStart(2, '0') : '');
TOWN.doors.forEach(d => { const q = cidadeDe(d.id); if (q) VIAGEM[d.id] = q[8]; });   // o tempo gasto segue a distância

// entrar numa cidade, já com o convite do dia (ou o lugar de sempre) marcado
function abrirCidade(i) {
  const v = viagem, la = v.lugares.filter(l => areaDe(l) === i); if (!la.length) return;
  const l = la.find(q => q.id === v.convite) || (i < 0 ? la.find(q => q.id === 'voinha') : la.find(q => q.id.startsWith('tur_'))) || la[0];
  v.cidade = i; v.tela = 'cidade'; v.marcar(l); v.rola = 0; mostrarNaTela(l); sfx('ok');
}
function voltarAsEstradas() { const v = viagem; v.tela = 'regiao'; v.t0 = T; sfx('back'); }
// Alfenas tem muitos lugares: dá para aproximar (casas grandes) ou afastar (3 por rua); afastando mais, volta às estradas
function mudarZoom(d) {
  const v = viagem; if (!v || v.tela !== 'cidade' || v.cidade >= 0) return;
  if (d < 0 && !v.perto) { voltarAsEstradas(); return; }
  const n = d > 0; if (n === v.perto) return; v.perto = n; mostrarNaTela(v.sel); sfx('ok');
}
function rolarMapa(dy) { const v = viagem; if (v && v.tela === 'cidade' && v.cidade < 0) v.rola = clamp(v.rola + dy, 0, cartoes().max); }
function drawMapaEscolha(c) { if (viagem.tela === 'regiao') drawRegiao(c); else drawCidadeTela(c); }
function toqueNoMapa(x, y) {
  const v = viagem; if (!v) return;
  if (y >= 112) { press('a'); return; }
  if (v.tela === 'regiao') {
    const k = toqueNaRegiao(x, y); if (k === undefined) return;
    if (k !== v.cidade) { v.cidade = k; v.t0 = T; sfx('ok'); }
    setTimeout(() => { if (viagem === v && v.tela === 'regiao' && v.cidade === k) abrirCidade(k); }, 650);   // o carrinho vai pela estrada e entra
    return;
  }
  if (dentro(x, y, botaoMapa())) { voltarAsEstradas(); return; }
  if (v.cidade < 0) { const b = [0, 1].find(k => dentro(x, y, botaoZoom(k))); if (b !== undefined) { mudarZoom(b ? -1 : 1); return; } }
  const { L, topo } = cartoes(); if (y < topo) return;
  const q = L.find(q => dentro(x, y, q.r)); if (q) { v.marcar(q.l); press('a'); }
}
// dedos no mapa: um toque escolhe, arrastar para cima ou para baixo anda pela cidade, dois dedos aproximam ou afastam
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
  DEDOS.mexeu = true; DEDOS.p.set(e.pointerId, q); rolarMapa(antes[1] - q[1]);
});
const soltarDedo = e => {
  if (!DEDOS.p.delete(e.pointerId) || DEDOS.p.size || DEDOS.mexeu) return;
  if (e.type === 'pointerup' && escolhendoNoMapa() && DEDOS.ini[1] > -EX - 1) toqueNoMapa(...DEDOS.ini);
};
['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, soltarDedo));
cv.addEventListener('wheel', e => { if (escolhendoNoMapa()) { e.preventDefault(); rolarMapa(e.deltaY > 0 ? 24 : -24); } }, { passive: false });
addEventListener('keydown', e => { if (escolhendoNoMapa() && (e.key === '+' || e.key === '=' || e.key === '-')) mudarZoom(e.key === '-' ? -1 : 1); });
