'use strict';
// ===== Varginha, a terra do ET: a nave na caixa de água, o Memorial, a praça, o museu, o shopping e a prefeitura =====

// um ET simpático (x = meio, y = pés, k = tamanho)
function etzinho(c, x, y, k = 1) {
  const P = (dx, dy, w, h, cor) => R(c, x + Math.round(dx * k), y + Math.round(dy * k), Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k)), cor);
  const D = (dx, dy, rx, ry, cor) => disc(c, x + Math.round(dx * k), y + Math.round(dy * k), Math.max(1, Math.round(rx * k)), Math.max(1, Math.round(ry * k)), cor);
  P(-4, -6, 3, 6, '#6a4a30'); P(1, -6, 3, 6, '#6a4a30'); P(-5, -15, 10, 10, '#8a6a4a'); P(-8, -14, 3, 8, '#8a6a4a'); P(5, -14, 3, 8, '#8a6a4a');
  [-6, 0, 6].forEach(a => D(a, -31 + Math.abs(a) / 3, 3, 3, '#7a5a3e'));
  D(0, -23, 11, 10, '#24243a'); D(0, -23, 10, 9, '#8a6a4a');
  D(-4, -23, 3, 4, '#d8302c'); D(4, -23, 3, 4, '#d8302c'); P(-5, -26, 1, 2, '#ffffff'); P(3, -26, 1, 2, '#ffffff'); P(-2, -17, 5, 1, '#3a2418'); P(-3, -18, 1, 1, '#3a2418'); P(3, -18, 1, 1, '#3a2418');
}
// o disco voador em cima da coluna (x = meio, y = chão, k = tamanho)
function naveNaCaixa(c, x, y, k, t = 0) {
  const h = 46 * k;
  R(c, x - 4 * k, y - h, 8 * k + 1, h, '#24243a'); R(c, x - 3 * k, y - h, 6 * k + 1, h, '#c8ccd8'); R(c, x - 3 * k, y - h, 2 * k + 1, h, '#e8ecf4');
  disc(c, x, y - h - 7 * k, 11 * k, 9 * k, '#24243a'); disc(c, x, y - h - 7 * k, 10 * k, 8 * k, '#8ac8e8'); disc(c, x - 3 * k, y - h - 10 * k, 3 * k, 2 * k, '#d8f0ff');
  disc(c, x, y - h, 24 * k + 1, 7 * k + 1, '#24243a'); disc(c, x, y - h, 24 * k, 7 * k, '#c8d0dc'); disc(c, x, y - h - 2 * k, 20 * k, 4 * k, '#e8ecf4');
  for (let i = -3; i <= 3; i++) R(c, x + i * 6 * k - 1, y - h + 2 * k, Math.max(2, 3 * k), Math.max(2, 2 * k), ((t >> 3) + i + 9) % 2 ? '#f8e060' : '#8ae8a0');
}
const discoDePonto = (c, x, y) => { R(c, x - 1, y - 20, 3, 20, '#8a92a4'); disc(c, x, y - 21, 15, 5, '#24243a'); disc(c, x, y - 21, 14, 4, '#c8d0dc'); disc(c, x, y - 24, 6, 4, '#8ac8e8'); R(c, x - 9, y - 6, 18, 3, '#8a5a30'); };

// a nave vista de perto: o disco toma a tela toda. No celular em pé ela fica lá no alto, no céu
function colunaDaNave(c, y0, y1) { R(c, 103, y0, 34, y1 - y0, '#24243a'); R(c, 104, y0, 32, y1 - y0, '#c8ccd8'); R(c, 104, y0, 9, y1 - y0, '#e8ecf4'); R(c, 127, y0, 9, y1 - y0, '#a8aebc'); }
function discoDaNave(c, t, y) {   // y = meio do disco
  disc(c, 120, y - 18, 48, 27, '#24243a'); disc(c, 120, y - 18, 47, 26, '#8ac8e8'); disc(c, 100, y - 30, 12, 7, '#d8f0ff');
  disc(c, 120, y, 117, 22, '#24243a'); disc(c, 120, y, 116, 21, '#c8d0dc'); disc(c, 120, y - 5, 100, 13, '#e8ecf4'); disc(c, 120, y + 11, 76, 9, '#a8aebc');
  for (let i = -6; i <= 6; i++) { const x = 120 + i * 17; R(c, x - 4, y + 1, 9, 7, '#24243a'); R(c, x - 3, y + 2, 7, 5, ((t >> 3) + i + 12) % 2 ? '#f8e060' : '#8ae8a0'); }
}
CEU_ALTO.nave_et = (c, t) => { colunaDaNave(c, -18, 0); discoDaNave(c, t, -20); };
function naveGigante(c, t) {
  if (EX >= 70) { colunaDaNave(c, 0, 96); return; }
  colunaDaNave(c, 55, 96); discoDaNave(c, t, 52);
}

// ---------- as cenas ----------
CENAS.nave_et = (c, t) => {
  fundo(c, '#7ac860'); copa(c, 14, 54, 18); copa(c, 228, 50, 20); R(c, 60, 96, 140, 16, '#d8d0c0');
  if (isNight()) for (let i = 0; i < 30; i++) R(c, (i * 71) % 240, 22 + (i * 37) % 46, 2, 2, (t + i * 9) % 60 < 6 ? '#8a9ae8' : '#fff6c0');
  naveGigante(c, t); etzinho(c, 190, 96, 1.1);
};
CENAS.praca_et = (c, t) => {
  fundo(c, '#7ac860'); copa(c, 16, 50, 20); copa(c, 224, 52, 18); R(c, 0, 92, 240, 20, '#d8d0c0');
  discoDePonto(c, 224, 90); etzinho(c, 130, 92, 1.5); etzinho(c, 164, 92, 1.1); flores(c, 10, 86, 5); flores(c, 196, 86, 4);
  R(c, 122, 92, 17, 5, '#8a8a94'); R(c, 158, 92, 13, 5, '#8a8a94');
};
CENAS.memorial_et = (c, t) => {
  R(c, 0, 0, 240, 112, '#1c2450'); R(c, 0, 84, 240, 28, '#3a3a58'); disc(c, 120, 10, 130, 44, '#242e66');
  for (let i = 0; i < 40; i++) R(c, (i * 53) % 240, 22 + (i * 29) % 34, i % 7 ? 1 : 2, i % 7 ? 1 : 2, (t + i * 13) % 80 < 8 ? '#8a9ae8' : '#fff6c0');
  [14, 46].forEach((x, i) => { R(c, x, 46 + i * 4, 24, 30, '#e8e0c8'); for (let j = 0; j < 6; j++) R(c, x + 3, 50 + i * 4 + j * 4, j % 3 ? 18 : 12, 2, '#8a8478'); });
  disc(c, 148, 84, 28, 6, '#8a92a4'); etzinho(c, 148, 80, 1.6);
};
CENAS.museu_vg = (c) => {
  R(c, 0, 0, 240, 112, '#e8d8b0'); R(c, 0, 82, 240, 30, '#8a5a3a'); for (let x = 0; x < 240; x += 24) R(c, x, 82, 1, 30, '#6a4228');
  [16, 176].forEach(x => { R(c, x, 30, 46, 3, '#6a4228'); disc(c, x + 23, 30, 23, 14, '#bcd8ee'); R(c, x, 30, 46, 40, '#bcd8ee'); [0, 22, 44].forEach(a => R(c, x + a, 30, 2, 40, '#f4f0e8')); });
  [76, 126].forEach(x => { R(c, x, 58, 38, 4, '#8a5a30'); R(c, x + 4, 62, 4, 20, '#6a4228'); R(c, x + 30, 62, 4, 20, '#6a4228'); });
  R(c, 84, 46, 22, 12, '#24243a'); disc(c, 88, 46, 5, 4, '#24243a'); disc(c, 102, 46, 5, 4, '#24243a'); disc(c, 95, 52, 4, 4, '#e8c060');   // telefone
  R(c, 136, 44, 18, 14, '#a8683c'); R(c, 140, 38, 10, 6, '#c8a860'); R(c, 150, 36, 12, 2, '#24243a'); disc(c, 162, 37, 2, 2, '#c8303a');   // moedor
  R(c, 98, 22, 44, 24, '#6a4228'); R(c, 101, 25, 38, 18, '#d8c8a8'); [108, 118, 130].forEach((x, i) => { disc(c, x, 31, 3, 3, '#8a6a5a'); R(c, x - 3, 35, 7, 8 - i, '#8a6a5a'); });
};
COBERTOS.push('memorial_et', 'museu_vg', 'shopping');

// ---------- no mapa ----------
NOMES_MAPA.memorial_et = 'MEMORIAL\nDO ET'; NOMES_MAPA.praca_et = 'PRAÇA\nDO ET'; NOMES_MAPA.museu_vg = 'MUSEU\nMUNICIPAL'; NOMES_MAPA.shopping = 'VIA CAFÉ\nSHOPPING';
MINIATURA.memorial_et = (c, x, y) => {   // um prédio em forma de nave, com a cúpula do planetário
  disc(c, x + 24, y + 14, 14, 13, '#24243a'); disc(c, x + 24, y + 14, 13, 12, '#5a6ab0'); R(c, x + 18, y + 7, 2, 2, '#fff6c0'); R(c, x + 28, y + 11, 2, 2, '#fff6c0');
  disc(c, x + 24, y + 22, 27, 9, '#24243a'); disc(c, x + 24, y + 22, 26, 8, '#e8ecf4'); for (let a = 4; a < 46; a += 7) R(c, x + a, y + 21, 3, 3, '#3a9ad0');
  R(c, x + 12, y + 28, 24, 6, '#c8ccd8'); R(c, x + 20, y + 26, 9, 8, '#24386a'); etzinho(c, x + 45, y + 34, .55);
};
MINIATURA.praca_et = (c, x, y) => { R(c, x - 2, y + 26, 52, 8, '#d8d0c0'); discoDePonto(c, x + 30, y + 32); etzinho(c, x + 8, y + 33, .8); };
MINIATURA.museu_vg = (c, x, y) => {   // o casarão antigo, amarelo de janelas brancas em arco
  R(c, x + 1, y + 6, 46, 27, '#24243a'); R(c, x + 2, y + 7, 44, 26, '#f0d078'); R(c, x, y + 2, 48, 6, '#24243a'); R(c, x + 1, y + 3, 46, 4, '#a8543c');
  [6, 16, 27, 37].forEach(a => { [10, 21].forEach(b => { R(c, x + a, y + b, 6, 8, '#ffffff'); R(c, x + a + 1, y + b + 1, 4, 7, '#5a86b0'); R(c, x + a, y + b, 1, 1, '#f0d078'); R(c, x + a + 5, y + b, 1, 1, '#f0d078'); }); });
  R(c, x + 21, y + 22, 6, 11, '#6a3a22');
};
MINIATURA.shopping = (c, x, y) => {   // o shopping: fachada larga de vidro e a caixa de água pintada atrás
  R(c, x + 62, y - 26, 12, 40, '#24243a'); R(c, x + 63, y - 25, 10, 39, '#e8e0d0'); disc(c, x + 68, y - 28, 13, 9, '#24243a'); disc(c, x + 68, y - 28, 12, 8, '#3a9ad0');
  [[-7, -31, '#f8c838'], [2, -26, '#e8505a'], [-2, -33, '#4aa860'], [7, -30, '#f4f0e8']].forEach(([a, b, k]) => disc(c, x + 68 + a, y + b, 3, 3, k));
  R(c, x - 25, y + 4, 98, 30, '#24243a'); R(c, x - 24, y + 5, 96, 28, '#e8d8c0'); R(c, x - 26, y, 100, 6, '#24243a'); R(c, x - 25, y + 1, 98, 4, '#8a4a30');
  for (let a = -20; a < 70; a += 15) if (a < 6 || a > 36) { R(c, x + a, y + 12, 12, 16, '#bcd8ee'); R(c, x + a + 6, y + 12, 1, 16, '#ffffff'); }
  R(c, x + 8, y - 6, 32, 39, '#24243a'); R(c, x + 9, y - 5, 30, 38, '#8ac8e8'); disc(c, x + 24, y - 5, 16, 8, '#24243a'); disc(c, x + 24, y - 4, 15, 7, '#8ac8e8');
  [17, 24, 31].forEach(a => R(c, x + a, y - 8, 1, 30, '#ffffff')); R(c, x + 18, y + 20, 12, 13, '#3a4a6a'); R(c, x + 24, y + 20, 1, 13, '#ffffff');
};
PREDIOS.tur_varginha = (c, x, y) => { R(c, x - 2, y + 24, 52, 9, '#d8d0c0'); naveNaCaixa(c, x + 24, y + 32, 1.25); placa(c, x, y + 7, 'NAVE\nDO ET'); };
PREFEITURA.varginha = (c, x, y) => {   // o Paço: bloco de quatro andares com beiral curvo e o anexo amarelo de telha
  R(c, x + 2, y - 46, 52, 46, '#24243a'); R(c, x + 3, y - 45, 50, 45, '#f4f0e8'); R(c, x + 3, y - 12, 50, 12, '#d8905a');
  for (let i = 0; i < 6; i++) R(c, x - 1 + i, y - 52 + i, 60 - i * 2, 1, '#4a4450');
  [y - 40, y - 31, y - 22, y - 9].forEach(t => { for (let a = 7; a < 50; a += 9) { R(c, x + a, t, 5, 6, '#4a6a8a'); R(c, x + a, t, 5, 1, '#d8f0ff'); } });
  [3, 27, 51].forEach(a => R(c, x + a, y - 45, 2, 45, '#d8905a'));
  R(c, x + 54, y - 18, 40, 18, '#24243a'); R(c, x + 55, y - 17, 38, 17, '#f0cc58'); for (let i = 0; i < 8; i++) R(c, x + 62 - i, y - 26 + i, 26 + i * 2, 1, i % 3 === 2 ? '#8a4a2a' : '#b8603c');
  [60, 70, 80].forEach(a => R(c, x + a, y - 12, 6, 7, '#f4f0e8')); R(c, x + 88, y - 11, 4, 11, '#6a3a22'); palma(c, x + 96, y, 30);
};

// ---------- o shopping ----------
const desenhoNoCinema = (c, t) => {
  R(c, 0, 0, 240, 112, '#14101c'); R(c, 30, 24, 180, 62, '#24243a'); R(c, 34, 27, 172, 56, '#2a3a7a');
  for (let i = 0; i < 18; i++) R(c, 36 + (i * 47 + t) % 168, 30 + (i * 23) % 50, 1, 1, '#fff6c0');
  const x = 60 + (t % 240) / 2; disc(c, x, 52, 16, 6, '#c8d0dc'); disc(c, x, 47, 8, 6, '#8ac8e8'); R(c, x - 12, 58, 4, 2, '#f8e060'); R(c, x + 8, 58, 4, 2, '#f8e060'); etzinho(c, 176, 82, .9);
  for (let i = 0; i < 9; i++) disc(c, 14 + i * 27, 108, 13, 12, '#5a1c2c');
};
function cenaShopping(c, t) {
  if (place.cinema) { desenhoNoCinema(c, t); return; }
  R(c, 0, 0, 240, 112, '#f0e6d4'); R(c, 0, 18, 240, 6, '#bcd8ee'); for (let x = 0; x < 240; x += 20) R(c, x, 18, 1, 6, '#8aa8c8');
  [[80, 'CINEMA', '#8a2a4a'], [133, 'LANCHES', '#c8681a'], [186, 'JOGOS', '#2a6ab8']].forEach(([x, nome, cor], i) => {
    R(c, x, 40, 50, 40, '#24243a'); R(c, x + 1, 41, 48, 38, '#d8f0ff'); R(c, x + 1, 41, 48, 12, cor); Font.draw(c, nome, x + 25 - (Font.width(nome) >> 1), 43, '#ffffff');
    if (i === 0) { R(c, x + 24, 56, 20, 24, '#3a1c2c'); R(c, x + 6, 58, 13, 18, '#f8c838'); }
    if (i === 1) [12, 36].forEach(a => { disc(c, x + a, 68, 8, 4, '#d89848'); R(c, x + a - 8, 70, 16, 3, '#7a4a28'); });
    if (i === 2) { disc(c, x + 10, 66, 6, 6, '#e8505a'); R(c, x + 21, 58, 8, 18, '#4aa860'); disc(c, x + 39, 68, 7, 7, '#f8c838'); }
  });
  R(c, 0, 24, 240, 3, '#8a4a30'); R(c, 0, 80, 240, 32, '#d8cab0'); for (let x = 0; x < 240; x += 24) R(c, x, 80, 1, 32, '#c0b098'); R(c, 0, 96, 240, 1, '#c0b098');
  faixaNome(c, 'VIA CAFÉ SHOPPING', '#8a4a30');
}
const interiorSemShopping = drawInterior;
drawInterior = function (c, kind, t) { if (kind === 'shopping') return cenaShopping(c, t); return interiorSemShopping(c, kind, t); };

async function irAoCinema() {
  place.cinema = true; const antes = place.actors; place.actors = [];
  [0, .25, .5].forEach((s, i) => tone([523, 659, 784][i], .3, 'sine', .05, s));
  await say('Luz apagada... hoje é o desenho do disco voador!', { who: 'PAPALECO' });
  await say('Ela apontou a telona e disse "ó!" umas dez vezes.');
  await say('Acabou a pipoca antes de começar o filme. Ninguém sabe quem foi.', { who: 'MAMALECA' });
  place.cinema = false; place.actors = antes; add({ diversao: 22, carinho: 10 }); marcar('brinquedo'); burst('star', 5, 120, 50); sfx('good');
}

PLACE_NAMES.shopping = 'Via Café Shopping (Varginha)';
CAR_CHEGADA.shopping = 'Chegamos no shopping!'; CAR_DEST.shopping = [['MAMALECA', 'O nosso shopping! Já sabe o caminho, né?'], ['PAPALECO', 'Aqui a gente vem tanto que a escada rolante já cumprimenta.']]; CAR_VOLTA.shopping = [['PAPALECO', 'Alguém lembra onde estacionamos?'], ['MAMALECA', 'Do lado da caixa de água colorida, amor.']];
VENDE.shopping = [['Casquinha de sorvete', 2, 'Lambeu de um lado, pingou do outro. Feliz da vida.', 'F'], ['Pão de queijo do café', 1, 'Quentinho! Soprou igualzinho à mamãe.', 'F'], 'urso', 'foguete', 'arcoiris'];
PLACES.shopping = async function () {
  place.lx = 196; place.actors = [actor('papaleco', 18), actor('mamaleca', 52)]; marcar('v_tur_varginha');
  await say('Ela reconheceu a porta de vidro e já foi puxando a mão do papai.');
  await noPonto({ curto: 'Shopping', nome: 'Via Café Shopping', acoes: [
    ['Ir ao cinema', irAoCinema], ['Comprar', () => comprarNaLoja('shopping')],
    ['Corredor das lojas', async () => {   // sorveteria, gelateria, suplementos e moda fitness do shopping
      const gente_ = place.actors; await fadeTo(1); await fadeTo(0); await PLACES.gal_vg(); await fadeTo(1); place.bg = 'shopping'; lugarLimpo(); place.lx = 196; place.actors = gente_; await fadeTo(0); }],
    ['Praça de alimentação', 'Batata, suco e a Lilívia roubando a batata dos dois.', 'F', 'f'],
    ['Brinquedoteca', brinca('Pulou na piscina de bolinhas e sumiu. Achamos pela risada.', 'star')],
    ['Escada rolante', brinca('Subiu no colo, olhando os degraus sumirem. Quis ir de novo.')],
    ['Ver as vitrines', brinca('Deu um beijo na vitrine. O vidro agora tem carimbo.')]] });
  place.lx = 190;
};
