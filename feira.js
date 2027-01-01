'use strict';
// ===== Sábado de feira: o crochê da Bisa, os bolos da Voinha e os docinhos da Titia Thamirez =====
// No sábado as três ficam na Feira Livre. Nas casas delas, quem ficou (ou um bilhete) avisa.
const ehSabado = () => !!S && (S.dia || 1) % 7 === 6;
const NA_FEIRA = { voinha: 'VOINHA EDNA', bisavo: 'BISA', thamirez: 'TITIA THAMIREZ' };
const foraDeCasa = id => ehSabado() && !!NA_FEIRA[id];
const noitesAteAFeira = () => ((6 - (S.dia || 1) % 7) + 7) % 7;
// quem está na feira não aparece no menu da própria casa
const quemFicou = pessoas => foraDeCasa(place.bg) ? pessoas.filter(p => p.who !== NA_FEIRA[place.bg]) : pessoas;
// partes de missão que dão certo na feira; as que precisam da cozinha ou da casa esperam o dia seguinte
const PASSO_NA_FEIRA = ['receita:0', 'urso:1', 'urso:2', 'capsula:0', 'show:2'];
function passoNoSabado(p, chave) {
  if (!p || !foraDeCasa(p.em)) return p;
  if (PASSO_NA_FEIRA.includes(chave)) return Object.assign({}, p, { em: 'feira', dica: 'Hoje é sábado: vá até a banca da família, na Feira Livre!' });
  return Object.assign({}, p, { espera: true, dica: 'Hoje é sábado, e ela está na feira. Essa parte da missão fica para amanhã!' });
}
async function avisoDaFeira() {
  if ((QS.has('meses') && !QS.has('feira')) || !ehSabado() || S.feiraVista === S.dia) return;
  S.feiraVista = S.dia; save(); sfx('good');
  await say('Hoje é sábado, dia de feira! A Bisa vende crochê, a Voinha vende bolo e a Titia Thamirez, docinho. Vamos lá?', { who: 'MAMALECA' });
}

// ---------- as peças de crochê ----------
const roda = (n, f) => Array.from({ length: n }, (_, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / n, [rx, ry] = f(k); return [Math.round(120 + Math.cos(a) * rx), Math.round(62 + Math.sin(a) * ry)]; });
const PECAS_CROCHE = [
  { id: 'flor', nome: 'uma flor', cor: '#f06a9a', pontos: roda(10, k => k % 2 ? [24, 20] : [46, 38]) },
  { id: 'coracao', nome: 'um coração', cor: '#d8405a', pontos: [[120, 42], [137, 27], [157, 30], [165, 48], [152, 68], [120, 96], [88, 68], [75, 48], [83, 30], [103, 27]] },
  { id: 'touca', nome: 'uma touquinha', cor: '#7a5ac8', pontos: [[78, 90], [80, 66], [92, 42], [112, 30], [128, 30], [148, 42], [160, 66], [162, 90], [134, 94], [106, 94]] },
  { id: 'sapatinho', nome: 'um sapatinho', cor: '#3a8ac8', pontos: [[84, 32], [116, 32], [118, 58], [146, 62], [164, 76], [162, 92], [122, 94], [84, 92]] },
  { id: 'toalhinha', nome: 'uma toalhinha', cor: '#3a9a6a', pontos: roda(12, k => k % 2 ? [38, 28] : [50, 38]) },
  { id: 'sapinho', nome: 'um sapinho', cor: '#5aa83a', pontos: [[84, 72], [82, 50], [88, 32], [102, 30], [110, 42], [130, 42], [138, 30], [152, 32], [158, 50], [156, 72], [138, 92], [102, 92]] }
];
const pecasFeitas = () => S.croche || (S.croche = []);
function pecinha(c, id, x, y, cor) {   // miniatura, com uns 11 x 10
  if (id === 'flor') { [[0, -4], [4, -1], [2, 4], [-2, 4], [-4, -1]].forEach(([a, b]) => disc(c, x + a, y + b, 3, 3, cor)); disc(c, x, y, 2, 2, '#ffe060'); }
  else if (id === 'coracao') { disc(c, x - 3, y - 2, 3, 3, cor); disc(c, x + 3, y - 2, 3, 3, cor); for (let i = 0; i < 6; i++) R(c, x - 5 + i, y + i, 11 - i * 2, 1, cor); }
  else if (id === 'touca') { disc(c, x, y, 6, 5, cor); R(c, x - 6, y + 2, 13, 3, '#fff4e4'); disc(c, x, y - 6, 2, 2, '#fff4e4'); }
  else if (id === 'sapatinho') { R(c, x - 5, y - 5, 6, 9, cor); disc(c, x + 2, y + 2, 5, 3, cor); R(c, x - 5, y - 5, 6, 2, '#fff4e4'); }
  else if (id === 'toalhinha') { disc(c, x, y, 7, 5, cor); disc(c, x, y, 5, 3, '#fff4e4'); disc(c, x, y, 2, 1, cor); }
  else { disc(c, x, y, 6, 4, cor); disc(c, x - 3, y - 4, 2, 2, cor); disc(c, x + 3, y - 4, 2, 2, cor); R(c, x - 3, y - 4, 1, 1, '#24243a'); R(c, x + 3, y - 4, 1, 1, '#24243a'); R(c, x - 2, y + 1, 5, 1, '#2a6a2a'); }
}
// as duas bancas ficam à direita, atrás da Lilívia: crochê e doces
function bancaDeCroche(c) {
  const banca = (x, w, k, t, cor) => {
    R(c, x, 28, w, 62, '#f0e0c4'); [x + 1, x + w - 3].forEach(a => R(c, a, 40, 2, 50, '#6a4428'));
    for (let a = 0; a < w; a += 8) { const m = (a / 8) & 1 ? k : '#fffaf0', l = Math.min(8, w - a); R(c, x + a, 24, l, 10, m); disc(c, x + a + (l >> 1), 34, l >> 1, 3, m); }
    const lt = Font.width(t), tx = x + ((w - lt) >> 1); R(c, tx - 4, 38, lt + 8, 12, cor); R(c, tx - 3, 39, lt + 6, 10, '#fff8fa'); Font.draw(c, t, tx, 41, cor);
    R(c, x, 78, w, 4, '#a87a4a'); R(c, x + 2, 82, w - 4, 12, '#c89a62');
  };
  banca(110, 56, '#f0a0c0', 'CROCHÊ', '#a03a6a'); banca(168, 72, '#f8c868', 'BOLO E DOCE', '#8a4a1a');
  R(c, 113, 53, 50, 1, '#8a6a4a');
  PECAS_CROCHE.forEach((p, i) => { const x = 121 + (i % 3) * 17, y = i < 3 ? 60 : 72, m = i < 3 ? Math.round(Math.sin(T / 26 + i)) : 0; if (i < 3) R(c, x, 53, 1, 4, '#8a6a4a'); pecinha(c, p.id, x, y + m, p.cor); });
  // bolos da Voinha e docinhos da Thamirez
  const bolo = (x, massa, cob) => { R(c, x - 8, 76, 17, 2, '#ffffff'); R(c, x - 6, 67, 13, 9, massa); R(c, x - 6, 71, 13, 1, '#fff4dc'); R(c, x - 7, 64, 15, 4, cob); [-5, 0, 5].forEach(a => R(c, x + a, 67, 2, 3, cob)); disc(c, x, 62, 2, 2, '#e8303a'); };
  bolo(179, '#e8a850', '#6a3a1e'); bolo(230, '#f0d078', '#f8b0cc');
  R(c, 190, 76, 30, 2, '#ffffff'); for (let i = 0; i < 6; i++) { const x = 193 + i * 5; disc(c, x, 73, 2, 2, ['#5a2e18', '#fff4e0', '#f090b0'][i % 3]); } for (let i = 0; i < 5; i++) disc(c, 195 + i * 5, 69, 2, 2, ['#fff4e0', '#f090b0', '#5a2e18'][i % 3]);
}
async function fazerCroche() {
  const tem = pecasFeitas(), falta = PECAS_CROCHE.filter(p => !tem.includes(p.id)), L = falta.length ? falta : PECAS_CROCHE, p = L.find(q => q.id === sortear('croche', PECAS_CROCHE.map(x => x.id))) || L[0];
  await say('Agulha, linha e paciência! Vamos fazer ' + p.nome + '?', { who: 'BISA' });
  const pano = c => { R(c, 0, 0, W, 112, '#a05a7a'); R(c, 34, 16, 172, 92, '#fff4e4'); for (let y = 20; y < 106; y += 6) for (let x = 38 + (y / 6 & 1) * 4; x < 203; x += 8) R(c, x, y, 2, 2, '#f2dcc4'); };
  if (!await pontosDeCabeca({ titulo: 'CROCHÊ DA BISA', fundo: pano, pontos: p.pontos, cor: p.cor })) return;
  await say(ageM() < 24 ? 'A Bisa fez os pontos, a Lilívia segurou o novelo e saiu ' + p.nome + '!' : 'Ponto por ponto, com a Bisa guiando a mão, saiu ' + p.nome + '!', { who: 'BISA' });
  if (!tem.includes(p.id)) { tem.push(p.id); await say('Coleção de crochê: ' + tem.length + ' de ' + PECAS_CROCHE.length + (tem.length === PECAS_CROCHE.length ? '. Está completa! ★' : '.')); if (tem.length === PECAS_CROCHE.length) grant('croche'); }
  selo('bisavo'); await depoisDeBrincar({ diversao: 20, carinho: 14 }); await rewardStars('croche', 3);
}
async function verPecas() {
  const tem = pecasFeitas();
  overlay = c => { R(c, 0, 0, W, 112, '#fff4e4'); R(c, 0, 0, W, 18, '#a05a7a'); Font.draw(c, 'MINHA COLEÇÃO DE CROCHÊ', 8, 5, '#ffffff');
    PECAS_CROCHE.forEach((p, i) => { const x = 40 + (i % 3) * 80, y = 44 + (i / 3 | 0) * 44, ok = tem.includes(p.id); disc(c, x, y, 17, 15, '#e8c4a0'); c.save(); c.translate(x, y); c.scale(2, 2); pecinha(c, p.id, 0, 0, ok ? p.cor : '#dcc8b0'); c.restore(); if (!ok) Font.draw(c, '?', x - 2, y + 16, '#8a6a4a'); }); };
  await say(tem.length ? 'Já são ' + tem.length + ' de ' + PECAS_CROCHE.length + ' peças feitas com a Bisa.' : 'Ainda está vazia. Faça a primeira peça com a Bisa!'); overlay = null;
}
// vender na banca: ouvir o pedido e entregar na ordem certa
const vender = (who, coisas, bom, ruim) => async () => {
  const r = await lembrarPedido(who, coisas, 'O que a freguesa pediu?');
  add({ diversao: 16, carinho: 8 }); marcar('brinquedo'); sfx('good');
  await say(r.certos === r.n ? bom : ruim, { who }); await rewardStars('banca', 1 + r.certos);
};

// ---------- a feira no sábado (nos outros dias, a banca não abre) ----------
const feiraComum = PLACES.feira;
PLACES.feira = async function () {
  if (!ehSabado()) { const n = noitesAteAFeira(); depoisDasPessoas(() => say('A banca da Bisa, da Voinha e da Thamirez abre no sábado: ' + (n === 1 ? 'falta 1 noite' : 'faltam ' + n + ' noites') + '.', { who: 'MAMALECA' })); return feiraComum(); }
  place.lx = 204; place.actors = [actor('voinha', 16), actor('thamirez', 49), actor('bisavo', 82)]; const treino = emTreino(); if (treino) place.actors.shift();
  await say(sortear('feirasab', ['Olha quem chegou na nossa banca! Agora sim, a feira ficou completa.', 'Vem cá, minha bisneta! Guardei um lugar para você do lado do novelo.', 'Chegou a ajudante mais linda da feira!']), { who: 'BISA' });
  if (treino) await say('A Edna chega depois das oito e meia, filha: está na academia do clube com a Edilene. Eu olho os bolos dela!', { who: 'BISA' });
  await carimbar('feira');
  await comQuem([
    { t: 'Bisa', who: 'BISA', semExtras: true, a: [
      ['Fazer crochê', fazerCroche],
      ['Minha coleção', verPecas],
      ['Vender crochê', vender('BISA', ['Touquinha', 'Sapatinho', 'Toalhinha', 'Flor', 'Coração', 'Sapinho'], 'Pedido certinho! A freguesa levou tudo e ainda elogiou a vendedora.', 'A freguesa levou outra peça, gostou e disse que volta no sábado que vem.')],
      ['Colo da Bisa', 'A Bisa largou a agulha na mesma hora: colo de bisneta vem antes de qualquer ponto.', 'C'],
      ['Enrolar o novelo', 'O novelo rolou pela feira inteira, e a Lilívia foi atrás rindo.|A Lilívia enrolou o novelo. E a própria mão. E o cabelo da Bisa.', 'B']] },
    { t: 'Voinha', who: 'VOINHA EDNA', semExtras: true, a: [
      ['Vender bolo', vender('VOINHA EDNA', ['Fubá', 'Cenoura', 'Coco', 'Laranja', 'Milho', 'Chocolate'], 'Tudo certo! O bolo saiu da banca ainda quentinho.', 'Trocou o bolo, mas a freguesa provou e levou dois!')],
      ['Provar o bolo', 'A Voinha cortou uma fatia "só para experimentar". Foi a terceira.', 'F', 'f'],
      ['Arrumar a banca', 'A Lilívia arrumou os bolos por ordem de fofura. Ninguém teve coragem de mudar.', 'S'],
      ['Colo da Voinha', 'A Voinha mostrou a neta para a feira toda. Esqueceu até de dar o troco!', 'C']] },
    { t: 'Titia Thamirez', who: 'TITIA THAMIREZ', semExtras: true, a: [
      ['Vender docinhos', vender('TITIA THAMIREZ', ['Brigadeiro', 'Beijinho', 'Cajuzinho', 'Bem-casado', 'Olho de sogra', 'Bicho de pé'], 'Caixinha perfeita! A freguesa já pediu outra para a festa da filha.', 'Foi um docinho no lugar do outro. Ninguém reclamou: todos são uma delícia!')],
      ['Provar docinho', 'A Titia abriu a forminha, e a Lilívia ficou com bigode de brigadeiro.', 'F', 'f'],
      ['Enfeitar bolo', () => enfeitarBolo('TITIA THAMIREZ')],
      ['Colo da Titia', 'A Titia fez um laço de fita no pulso dela: "Pronto, agora você é o meu docinho mais caro!"', 'C']] },
    { t: 'Ver a feira', who: '', semExtras: true, a: PONTOS.feira.acoes }
  ].filter(p => !treino || p.who !== 'VOINHA EDNA'));
};
// ---------- as casas delas no sábado ----------
async function irAFeira(fica) {
  if (!place.deCarro) { await say('A Feira Livre fica no mapa da cidade. As bancas delas ficam lado a lado!'); return false; }
  if (await choose(['Ir para a feira', fica], { cols: 1, rows: 2, prompt: 'E agora?' }) !== 0) return false;
  place.irPara = 'feira'; return true;
}
const bisaEmCasa = PLACES.bisavo;
PLACES.bisavo = async function () {
  if (!ehSabado()) return bisaEmCasa.call(PLACES);
  await say('A casa está quietinha. Na mesa, um bilhete: "É sábado! Estou na feira com o meu crochê. Venham me ver! Beijos, Bisa."'); await irAFeira('Voltar');
};
const voinhaEmCasa = PLACES.voinha;
PLACES.voinha = async function () {
  if (!ehSabado()) return voinhaEmCasa();
  place.actors = [actor('wandinho', 90)];
  await say('Bora, pescar?', { who: 'VOINHO WANDINHO' }); await say('A Voinha? Sábado ela vende bolo na feira. Eu fiquei tomando conta do que sobrou. Quer dizer... da casa!', { who: 'VOINHO WANDINHO' });
  if (await irAFeira('Ficar com o Voinho')) return; await comQuem(GENTE_DA_VOINHA());
};
const thamirezEmCasa = PLACES.thamirez;
PLACES.thamirez = async function () {
  if (!ehSabado()) return thamirezEmCasa();
  place.actors = [actor('bruno', 90)];
  await say('A Thamirez foi vender os docinhos na feira, com a Bisa e a Voinha. Eu fiquei vigiando os que ficaram. Só vigiando, juro!', { who: 'TIO BRUNO' });
  if (await irAFeira('Ficar com o Tio Bruno')) return; await comQuem(GENTE_DA_THAMIREZ());
};
CONVITES.push(['feira', 'BISA', 'Hoje é sábado! Tem crochê, bolo e docinho na nossa banca da feira. Venham!', 'Feira com Bisa, Voinha e Thamirez']);
ACH.push(['croche', 'Coleção de crochê da Bisa']);
