'use strict';
// ===== Passear de carro pelo mapa: dirigir pela cidade e escolher para qual ir =====
const NOMES_CURTOS = {
  estudio: 'ESTÚDIO', casa: 'NOSSA CASA', casa_livia: 'LÍVIA', casa_henry: 'HENRY', nilson: 'TIO NILSON',
  pedrocao: 'PEDROCÃO',
  voinha: 'VOINHA', vovosil: 'VOVÓ SIL', simone: 'TIA SIMONE', binho: 'TIO BINHO', bisavo: 'BISA', bar: 'BAR DO ZÉ', edilene: 'COXINHA', thamirez: 'DOCE SONHO', jhow: 'PADRINHOS', rayssa: 'BENÍCIO', kadu: 'DUDINHA',
  consultorio: 'CONSULTÓRIO', nany: 'AÇAÍ', nana: 'NANÁ', tia_te: 'TIA TÊ', parque: 'PARQUINHO', hospital: 'HOSPITAL', distrib: 'DISTRIBUIDORA', casaedson: 'TIO EDSON', praca: 'PRAÇA', saopedro: 'IGREJA',
  pizzaria: 'PIZZARIA', laranjais: 'THERMAS', furnas: 'FURNAS', zoo: 'ZOO', museu: 'MUSEU', cultura: 'CULTURA', unifenas: 'UNIFENAS', campo: 'CAMPO', feira: 'FEIRA', casaro: 'TIA RÔ', casaamalia: 'TIA AMÁLIA', agnaldo: 'TIO AGNALDO', dede: 'TIO DEDÊ',
  pouso: 'ANA ALICE', napoliana: 'NAPOLIANA', decor: 'DECOR', academia: 'ACADEMIA', casapetrous: 'TIO PETROUS', piscina: 'NATAÇÃO', musica: 'MÚSICA', lago: 'PESCA', clube: 'TÊNIS', ingles: 'INGLÊS'
};
Object.entries(CIDADES).forEach(([cid, k]) => k.lugares.forEach((l, i) => { const id = i ? l.id : cid; NOMES_CURTOS[id] = NOMES_CURTOS[id] || l.curto.toUpperCase(); }));
const NOME_CIDADE = ['Paraguaçu', 'Poços de Caldas', 'Pouso Alegre', 'Franca', 'São Paulo', 'Olímpia', 'Uberlândia', 'Varginha'];   // na ordem de TOWN.areas
const nomeCurto = id => NOMES_CURTOS[id] || (PLACE_NAMES[id] || id).toUpperCase();
Object.entries(LOJAS).forEach(([id, l]) => { NOMES_CURTOS[id] = l.nome.toUpperCase(); });   // as lojas (lojas.js)
NOMES_CURTOS.shopping = 'SHOPPING';
Object.keys(SUPER_DE).forEach(id => { NOMES_CURTOS[id] = 'MERCADO'; });
const noPedaco = (l, x0, x1, r0, r1) => { const tx = l.x / 16, f = Math.floor(l.y / 16 / 9); return tx >= x0 && tx <= x1 + 1 && f >= r0 && f <= r1; };
const areaDe = l => {   // o número da cidade, contando os bairros dela; -1: Alfenas e arredores
  const i = TOWN.areas.findIndex(([, x0, x1, r0, r1]) => noPedaco(l, x0, x1, r0, r1)); if (i >= 0) return i;
  const b = TOWN.bairros.find(([, , x0, x1, r0, r1]) => noPedaco(l, x0, x1, r0, r1)); if (b) return TOWN.areas.findIndex(a => a[0] === b[0]);
  if (l.x / 16 < 140) return -1;
  const fila = l.y / 16 / 9, longe = a => Math.max(a[1] - l.x / 16, l.x / 16 - a[2], 0) + Math.max(a[3] - fila, fila - a[4] - 1, 0) * 99;
  return TOWN.areas.indexOf(TOWN.areas.slice().sort((a, c) => longe(a) - longe(c))[0]);
};
const bairrosDe = k => k < 0 ? [] : TOWN.bairros.filter(b => b[0] === TOWN.areas[k][0]);
const pedacoDe = l => bairrosDe(areaDe(l)).findIndex(([, , x0, x1, r0, r1]) => noPedaco(l, x0, x1, r0, r1)) + 1;   // 0: o centro da cidade
const nomeDoBairro = (k, p) => p ? bairrosDe(k)[p - 1][1] : ({ 'SÃO PAULO': 'PAULISTA', 'OLÍMPIA': 'THERMAS' })[TOWN.areas[k][0]] || 'CENTRO';
const dentro = (x, y, a) => x >= a[0] && x < a[0] + a[2] && y >= a[1] && y < a[1] + a[3];
// em que cidade fica o destino, e quanto de estrada é
const cidadeDe = id => { const d = noMapa(id); return d ? TOWN.areas[areaDe({ x: d.x * 16 + 8, y: d.y * 16 })] : undefined; };
const horasDe = m => m < 60 ? m + ' min' : Math.floor(m / 60) + 'h' + (m % 60 ? String(m % 60).padStart(2, '0') : '');
TOWN.doors.concat(TOWN.pontos).forEach(d => { const q = cidadeDe(d.id); if (q) VIAGEM[d.id] = q[8]; });   // o tempo gasto segue a distância

// o carro saiu da cidade (ou tocou em VIAJAR): para qual cidade?
function abrirCidades() { const v = viagem; v.tela = 'regiao'; v.cidade = v.de; v.rota = null; v.t0 = T; sfx('ok'); }
function voltarParaACidade() {
  const v = viagem; v.tela = 'cidade'; v.cidade = v.de; v.parado = false; v.chegarEm = null;
  const [x0, y0, x1, y1] = limitesDaCidade(); v.car.x = clamp(v.car.x, x0 + 24, x1 - 24); v.car.y = clamp(v.car.y, y0 + 40, y1 - 24); sfx('back');
}
// escolheu a cidade: a cena da estrada e o carro chega lá
async function trocarDeCidade(k) {
  const mapa = viagem, de = mapa.de, l = mapa.lugares.find(l => areaDe(l) === k);
  if (k === de || !l) { voltarParaACidade(); return; }
  sfx('ok'); tapHandler = null;
  await viagemNaEstrada(l.id, k < 0, { de, para: k });
  const min = entreCidades(de, k, 8); S.min = Math.min(1439, S.min + min); decay(min * .35, 0); relogio();
  await fadeTo(1); viagem = mapa; mode = 'mapa'; estacionar(k); tapHandler = toqueNoMapa; await fadeTo(0);
}
function drawMapaEscolha(c) { if (viagem.tela === 'regiao') drawRegiao(c); else drawCidadeTela(c); }
function toqueNoMapa(x, y) {
  const v = viagem; if (!v) return;
  if (y >= 112) { press('a'); return; }
  if (v.tela === 'regiao') {
    const k = toqueNaRegiao(x, y); if (k === undefined) return;
    if (k !== v.cidade) { v.cidade = k; v.t0 = T; sfx('ok'); }
    setTimeout(() => { if (viagem === v && v.tela === 'regiao' && v.cidade === k) press('a'); }, 500);
    return;
  }
  if (dentro(x, y, botaoMapa())) { irParaASaida(); return; }
  if (bairrosDe(v.cidade).length && dentro(x, y, botaoBairro())) { press('bairros'); return; }
  if (dentro(x, y, botaoTanque())) { const para = S.quebrado ? oficinaDaqui() : postoDaqui(); if (para) { irAte(para); return; } }
  if (v.ponteiro && dentro(x, y, v.ponteiro)) { irAte(v.sel); return; }
  const l = casaNoToque(x, y); if (l) irAte(l); else irParaOPonto(...pontoDaCidade(x, y));
}
// dedos no mapa: um toque escolhe, arrastar anda pelas ruas da cidade
const DEDOS = { p: new Map(), ini: null, mexeu: false };
const escolhendoNoMapa = () => mode === 'mapa' && viagem && viagem.escolhe && !menuUI && !dlg;
const pontoNaTela = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * (H + EX) / r.height - EX]; };
function gestoNoMapa(e) {
  if (!escolhendoNoMapa()) return false;
  if (e.isPrimary) DEDOS.p.clear();
  const q = pontoNaTela(e); DEDOS.p.set(e.pointerId, q);
  if (DEDOS.p.size === 1) { DEDOS.ini = q; DEDOS.mexeu = false; } else DEDOS.mexeu = true;
  return true;
}
cv.addEventListener('pointermove', e => {
  if (!DEDOS.p.has(e.pointerId) || !escolhendoNoMapa()) return;
  const antes = DEDOS.p.get(e.pointerId), q = pontoNaTela(e);
  if (DEDOS.p.size >= 2) { DEDOS.p.set(e.pointerId, q); return; }
  if (!DEDOS.mexeu && Math.hypot(q[0] - DEDOS.ini[0], q[1] - DEDOS.ini[1]) < 6) return;
  DEDOS.mexeu = true; DEDOS.p.set(e.pointerId, q); arrastarMapa(q[0] - antes[0], q[1] - antes[1]);
});
const soltarDedo = e => {
  if (!DEDOS.p.delete(e.pointerId) || DEDOS.p.size || DEDOS.mexeu) return;
  if (e.type === 'pointerup' && escolhendoNoMapa() && DEDOS.ini[1] > -EX - 1) toqueNoMapa(...DEDOS.ini);
};
['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, soltarDedo));
cv.addEventListener('wheel', e => { if (escolhendoNoMapa()) { e.preventDefault(); arrastarMapa(0, e.deltaY > 0 ? -24 : 24); } }, { passive: false });
