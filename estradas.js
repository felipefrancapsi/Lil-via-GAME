'use strict';
// ===== As estradas: o mapa da região, a telinha de cada cidade e a viagem de carro vista de lado =====
const compacto = () => EX < 70;   // celular deitado: não cabe o mapa alto
const nomeDaCidade = i => i < 0 ? 'ALFENAS' : TOWN.areas[i][0];

// onde cada cidade fica no mapa (0 a 1), parecido com o mapa de verdade: [no mapa alto, no mapa baixo]. -1 é Alfenas
const REGIAO = {   // posições como no mapa de verdade: [celular em pé, deitado]
  '-1': [[.56, .46], [.56, .40]], 0: [[.66, .65], [.66, .58]], 7: [[.88, .56], [.89, .44]], 1: [[.29, .66], [.28, .66]], 2: [[.55, .83], [.55, .76]],
  4: [[.25, .92], [.28, .84]], 3: [[.40, .32], [.35, .40]], 5: [[.14, .44], [.11, .54]], 6: [[.21, .20], [.17, .24]]
};
const ROTAS = { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 3: [-1, 3], 4: [-1, 2, 4], 5: [-1, 5], 6: [-1, 3, 6], 7: [-1, 0, 7] };   // por onde passa a estrada de cada uma
const CURVAS = { '-1,0': -.1, '-1,1': .12, '-1,2': .1, '2,4': .14, '-1,3': .1, '-1,5': -.22, '3,6': .16, '0,7': -.12 };
const pontoRegiao = i => { const [x, y] = REGIAO[i][compacto() ? 1 : 0]; return [Math.round(x * W), Math.round(-EX + y * (EX + 112))]; };
function trechoRegiao(a, b) {
  const p = pontoRegiao(a), q = pontoRegiao(b), k = CURVAS[a + ',' + b] || 0, mx = (p[0] + q[0]) / 2 - (q[1] - p[1]) * k, my = (p[1] + q[1]) / 2 + (q[0] - p[0]) * k;
  return Array.from({ length: 49 }, (_, n) => { const t = n / 48, u = 1 - t; return [u * u * p[0] + 2 * u * t * mx + t * t * q[0], u * u * p[1] + 2 * u * t * my + t * t * q[1]]; });
}
const rotaAte = i => i < 0 ? [pontoRegiao(-1)] : ROTAS[i].slice(1).flatMap((b, n) => trechoRegiao(ROTAS[i][n], b));

// o desenho de cada cidade (x = meio, y = chão), com uns 30 x 22
const casinha = (c, x, y, parede, telhado) => { R(c, x - 6, y - 9, 13, 10, '#24243a'); R(c, x - 5, y - 8, 11, 8, parede); for (let i = 0; i < 6; i++) R(c, x - 6 + i, y - 10 - i, 13 - i * 2, 1, telhado); R(c, x - 1, y - 5, 3, 5, '#6a3a22'); };
const torre = (c, x, y, h, parede, cupula) => { R(c, x - 4, y - h - 1, 9, h + 2, '#24243a'); R(c, x - 3, y - h, 7, h, parede); disc(c, x, y - h - 1, 4, 3, cupula); R(c, x, y - h - 8, 1, 4, '#24243a'); R(c, x - 1, y - h - 7, 3, 1, '#24243a'); R(c, x - 1, y - h + 3, 3, 4, '#7a4a3a'); };
const predinho = (c, x, y, h, cor) => { R(c, x, y - h, 8, h + 1, '#24243a'); R(c, x + 1, y - h + 1, 6, h - 1, cor); for (let j = y - h + 3; j < y - 3; j += 4) { R(c, x + 2, j, 1, 2, '#fff6b0'); R(c, x + 5, j, 1, 2, '#fff6b0'); } };
const ICONE_CIDADE = {
  7: (c, x, y) => { R(c, x - 2, y - 16, 5, 17, '#c8ccd8'); disc(c, x, y - 18, 17, 6, '#24243a'); disc(c, x, y - 18, 16, 5, '#c8d0dc'); disc(c, x, y - 22, 8, 5, '#8ac8e8'); for (let i = -11; i <= 11; i += 7) R(c, x + i, y - 18, 3, 2, '#f8e060'); disc(c, x + 14, y - 6, 5, 4, '#8a6a4a'); R(c, x + 11, y - 7, 2, 2, '#e8302c'); R(c, x + 15, y - 7, 2, 2, '#e8302c'); R(c, x + 12, y - 3, 5, 4, '#8a6a4a'); },
  '-1': (c, x, y) => { R(c, x - 14, y - 11, 14, 12, '#24243a'); R(c, x - 13, y - 10, 12, 10, '#f2d488'); torre(c, x - 14, y, 14, '#f6dc94', '#b8503a'); torre(c, x, y, 14, '#f6dc94', '#b8503a'); R(c, x - 9, y - 6, 4, 6, '#b8503a'); casinha(c, x + 12, y, '#fbe4e4', '#c8483a'); },
  0: (c, x, y) => { casinha(c, x - 9, y, '#e4ecf6', '#5a7a9a'); R(c, x - 2, y - 13, 15, 14, '#24243a'); R(c, x - 1, y - 12, 13, 12, '#f8f6ee'); torre(c, x + 5, y, 17, '#ffffff', '#3a6ab8'); },
  1: (c, x, y) => { for (const [dx, w, h, k] of [[-10, 14, 13, '#5a9a7a'], [4, 17, 20, '#3f7a62'], [14, 10, 9, '#6aaa86']]) for (let i = 0; i < h; i++) R(c, x + dx - Math.round(w * (i + 2) / (h + 2)), y - h + i, Math.round(w * (i + 2) / (h + 2)) * 2, 1, k); R(c, x + 3, y - 29, 2, 9, '#ffffff'); R(c, x, y - 27, 8, 2, '#ffffff'); for (let i = 0; i < 26; i++) R(c, x - 17 + i, y - 4 - i * .5, 1, 1, '#24243a'); R(c, x - 8, y - 8, 5, 5, '#24243a'); R(c, x - 7, y - 7, 3, 3, '#e8404a'); },
  2: (c, x, y) => { R(c, x - 9, y - 13, 19, 14, '#24243a'); R(c, x - 8, y - 12, 17, 12, '#e8c8a0'); for (let i = 0; i < 6; i++) R(c, x - 6 + i, y - 14 - i, 13 - i * 2, 1, '#8a5a4a'); torre(c, x - 11, y, 17, '#f0dcb8', '#8a5a4a'); torre(c, x + 11, y, 17, '#f0dcb8', '#8a5a4a'); R(c, x - 2, y - 7, 5, 7, '#6a3a22'); disc(c, x, y - 11, 2, 2, '#4a8ab8'); },
  3: (c, x, y) => { disc(c, x - 6, y - 11, 11, 11, '#24243a'); disc(c, x - 6, y - 11, 10, 10, '#e8782a'); R(c, x - 16, y - 11, 21, 1, '#24243a'); R(c, x - 6, y - 21, 1, 21, '#24243a'); for (let i = -7; i <= 7; i++) { R(c, x - 13 + (i * i >> 4), y - 11 + i, 1, 1, '#24243a'); R(c, x + 1 - (i * i >> 4), y - 11 + i, 1, 1, '#24243a'); } R(c, x + 6, y - 7, 13, 8, '#24243a'); R(c, x + 7, y - 6, 6, 6, '#8a4a2a'); R(c, x + 7, y - 3, 11, 3, '#a8603a'); R(c, x + 7, y - 1, 11, 1, '#f0e0c0'); },
  4: (c, x, y) => { predinho(c, x - 18, y, 17, '#8a96b0'); predinho(c, x - 9, y, 27, '#77849e'); predinho(c, x, y, 21, '#a0aac0'); predinho(c, x + 9, y, 31, '#6a7690'); },
  5: (c, x, y) => { disc(c, x, y - 2, 19, 5, '#24243a'); disc(c, x, y - 2, 18, 4, '#58c8f0'); R(c, x + 8, y - 24, 3, 22, '#8a94a4'); R(c, x + 6, y - 26, 9, 3, '#c8483a'); for (let i = 0; i < 26; i++) { const px = x + 8 - i, py = y - 22 + Math.round(i * .7 + Math.sin(i / 4) * 2); R(c, px, py, 2, 4, '#f8c830'); R(c, px, py, 2, 1, '#c89820'); } disc(c, x - 10, y - 12, 7, 4, '#e8404a'); R(c, x - 10, y - 11, 1, 9, '#8a6a4a'); R(c, x - 12, y - 16, 4, 1, '#ffffff'); },
  6: (c, x, y) => { predinho(c, x - 16, y, 22, '#c8a890'); predinho(c, x - 7, y, 29, '#8aa8a0'); predinho(c, x + 2, y, 18, '#a0aac0'); R(c, x + 14, y - 8, 3, 9, '#7a4a30'); disc(c, x + 15, y - 14, 8, 8, '#2f8a50'); disc(c, x + 13, y - 16, 5, 5, '#6cc46a'); }
};

// o fundo do mapa: campos, o lago de Furnas, cafezais, árvores e as estradas (guardado pronto)
let _regiaoCv = null, _regiaoDe = '';
REPINTAR.push(() => { _regiaoCv = null; });
function fundoRegiao() {
  const nt = isNight(), de = EX + (nt ? 'n' : 'd');
  if (_regiaoCv && _regiaoDe === de) return _regiaoCv;
  const cv2 = document.createElement('canvas'), HH = EX + 112; cv2.width = W; cv2.height = HH; const c = cv2.getContext('2d');
  R(c, 0, 0, W, HH, nt ? '#3f6e62' : '#8ad89a');
  const rnd = (i, m) => Math.abs((i * 7919 + (i * i % 251) * 104729) % m);
  for (let i = 0; i < 46; i++) disc(c, rnd(i, W), rnd(i + 91, HH), 10 + rnd(i, 22), 4 + rnd(i + 3, 9), i % 2 ? (nt ? '#467868' : '#9ce2a6') : (nt ? '#386458' : '#7acc8c'));
  const estradas = Object.keys(ROTAS).map(i => trechoRegiao(ROTAS[i][ROTAS[i].length - 2], +i)), cidades = Object.keys(REGIAO).map(i => pontoRegiao(+i));
  const livre = (x, y, r) => !cidades.some(([a, b]) => Math.abs(x - a) < 28 + r && y > b - 30 - r && y < b + 16 + r) && !estradas.some(e => e.some(([a, b]) => Math.abs(x - a) < 6 + r && Math.abs(y + EX - b - EX) < 6 + r));
  const lx = W - 22, ly = Math.round(HH * .12);   // o lago de Furnas
  [[0, 0, 26, 12], [-18, 8, 14, 7], [12, 12, 18, 10], [-4, -10, 12, 7]].forEach(([dx, dy, rx, ry]) => disc(c, lx + dx, ly + dy, rx + 2, ry + 2, '#d8c890'));
  [[0, 0, 26, 12], [-18, 8, 14, 7], [12, 12, 18, 10], [-4, -10, 12, 7]].forEach(([dx, dy, rx, ry]) => disc(c, lx + dx, ly + dy, rx, ry, nt ? '#2a5a8a' : '#58b8e8'));
  [[-8, -2], [8, 8], [-16, 9]].forEach(([dx, dy]) => R(c, lx + dx, ly + dy, 5, 1, '#c8ecff'));
  R(c, lx - 2, ly + 3, 10, 3, '#8a4a2a'); R(c, lx + 2, ly - 5, 1, 8, '#4a3020'); for (let i = 0; i < 6; i++) R(c, lx + 3, ly - 5 + i, 6 - i, 1, '#ffffff');
  for (let i = 0; i < 9; i++) { const x = 10 + rnd(i + 5, W - 50), y = 12 + rnd(i + 40, HH - 30); if (!livre(x + 14, y + 4, 12)) continue; for (let j = 0; j < 3; j++) { R(c, x, y + j * 5 + 2, 30, 2, '#b88a5a'); for (let k = 0; k < 30; k += 5) disc(c, x + k + 2, y + j * 5, 2, 2, nt ? '#245040' : '#2f8a50'); } }
  for (let i = 0; i < 260; i++) { const x = 4 + rnd(i * 3 + 1, W - 8), y = 8 + rnd(i * 5 + 2, HH - 12); if (!livre(x, y - EX, 2) || Math.hypot(x - lx, y - ly) < 34) continue; R(c, x - 1, y - 2, 2, 4, '#7a4a30'); disc(c, x, y - 5, 4, 4, nt ? '#1c4a3a' : '#2f8a50'); disc(c, x - 1, y - 6, 2, 2, nt ? '#347058' : '#6cc46a'); }
  c.save(); c.translate(0, EX);
  const pintar = (r, cor) => estradas.forEach(e => e.forEach(([x, y]) => disc(c, Math.round(x), Math.round(y), r, r, cor)));
  pintar(5, '#f0e6c8'); pintar(3, nt ? '#4a4e60' : '#6a6e7a');
  estradas.forEach(e => e.forEach(([x, y], n) => { if (n % 4 < 2) R(c, Math.round(x), Math.round(y), 1, 1, '#f8d95e'); }));
  c.restore();
  _regiaoCv = cv2; _regiaoDe = de; return cv2;
}
function placaNome(c, texto, cx, y, fundo, cor) {
  const w = Font.width(texto) + 8, x = Math.round(clamp(cx - w / 2, 2, W - w - 2));
  R(c, x, y, w, 13, '#24243a'); R(c, x + 1, y + 1, w - 2, 11, fundo); Font.draw(c, texto, x + 4, y + 3, cor);
}
const estrelinha = (c, x, y) => { disc(c, x, y, 6, 6, '#24243a'); disc(c, x, y, 5, 5, '#f8c830'); R(c, x - 3, y - 1, 7, 2, '#fff6c0'); R(c, x - 1, y - 3, 2, 7, '#fff6c0'); };
const aviso = (c, x, y) => { R(c, x - 8, y - 6, 17, 12, '#24243a'); R(c, x - 7, y - 5, 15, 10, '#ffffff'); for (let i = 0; i < 6; i++) { R(c, x - 7 + i, y - 5 + i, 2, 1, '#e8407a'); R(c, x + 6 - i, y - 5 + i, 2, 1, '#e8407a'); } disc(c, x + 8, y - 6, 4, 4, '#e8303a'); R(c, x + 8, y - 8, 1, 3, '#ffffff'); R(c, x + 8, y - 4, 1, 1, '#ffffff'); };
function nuvens(c, y0, passo, alfa) { c.globalAlpha = alfa; for (let i = 0; i < 4; i++) { const x = ((i * 83 + T * passo) % (W + 70)) - 35, y = y0 + (i * 47) % Math.max(20, EX); disc(c, x, y, 14, 5, '#ffffff'); disc(c, x + 9, y - 3, 10, 6, '#ffffff'); disc(c, x - 9, y + 1, 9, 4, '#ffffff'); } c.globalAlpha = 1; }

function drawRegiao(c) {
  const v = viagem; R(c, 0, -EX, W, EX + 112, '#8ad89a'); c.drawImage(fundoRegiao(), 0, -EX);
  const i = v.cidade, rota = rotaAte(i);
  rota.forEach(([x, y], n) => { if ((n + (T >> 3)) % 4 < 2) disc(c, Math.round(x), Math.round(y), 2, 2, '#ff4a80'); });   // a estrada escolhida vai andando
  [6, 5, 3, 1, -1, 0, 7, 2, 4].forEach(k => {
    const [x, y] = pontoRegiao(k), sel = k === i, lugares = v.lugares.filter(l => areaDe(l) === k);
    if (sel) { c.globalAlpha = .55 + .25 * Math.sin(T / 10); disc(c, x, y - (compacto() ? 0 : 6), compacto() ? 16 : 30, compacto() ? 10 : 18, '#fff6a0'); c.globalAlpha = 1; }
    if (compacto()) { disc(c, x, y, 5, 5, '#24243a'); disc(c, x, y, 4, 4, '#ffffff'); disc(c, x, y, 2, 2, '#e8407a'); }   // deitado: só o ponto e o nome
    else { disc(c, x, y + 1, 21, 5, 'rgba(20,70,50,.3)'); ICONE_CIDADE[k](c, x, y); }
    placaNome(c, nomeDaCidade(k), x, y + 4, sel ? '#e8407a' : '#2a7a4a', '#ffffff');
    if (S && S.visited && k >= 0 && lugares.some(l => S.visited[l.id])) estrelinha(c, x - 20, y - 18);
    if (v.convite && lugares.some(l => l.id === v.convite)) aviso(c, x + 22, y - 20 - Math.round(Math.abs(Math.sin(T / 14)) * 4));
  });
  { const [x, y] = pontoRegiao(v.de); drawCarrinho(c, x + (compacto() ? 14 : 32), y + (compacto() ? 0 : -2), 'volta'); }
  nuvens(c, -EX + 8, .12, .5);
  const t = 'PARA QUAL CIDADE?', w = Font.width(t) + 12, x = (W - w) >> 1; R(c, x - 1, -EX + 3, w + 2, 16, '#24243a'); R(c, x, -EX + 4, w, 14, '#fff6c0'); Font.draw(c, t, x + 6, -EX + 8, '#303040');
}
function textoRegiao() {
  const v = viagem, i = v.cidade, q = TOWN.areas[i];
  return [nomeDaCidade(i), i === v.de ? 'Vocês estão aqui.' : i < 0 ? 'Nossa cidade: casa, família e aulas.' : q[7] + ' km de Alfenas, ' + horasDe(q[8]) + ' de estrada.'];
}
// a cidade mais próxima naquela direção
function cidadeNaDirecao(de, tecla) {
  const [dx, dy] = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[tecla], [x, y] = pontoRegiao(de); let melhor = null, custo = 1e9;
  Object.keys(REGIAO).map(Number).forEach(k => { const [a, b] = pontoRegiao(k), ax = (a - x) * dx + (b - y) * dy, lado = Math.abs((a - x) * dy) + Math.abs((b - y) * dx); if (ax > 4 && ax + lado * 1.6 < custo) { custo = ax + lado * 1.6; melhor = k; } });
  return melhor;
}
const toqueNaRegiao = (x, y) => Object.keys(REGIAO).map(Number).map(k => { const [a, b] = pontoRegiao(k); return [k, Math.hypot((x - a) * .7, y - (b - 4))]; }).filter(([, d]) => d < 24).sort((a, b) => a[1] - b[1]).map(([k]) => k)[0];

// ---------- dentro da cidade: as ruas de verdade, e o carro anda livre ----------
// a cidade é uma só, com os bairros colados: o carro passa de um para o outro pela avenida
function lugaresDaCidade() { const v = viagem; if (!v._lug || v._lug.k !== v.cidade) v._lug = { k: v.cidade, L: v.lugares.filter(l => areaDe(l) === v.cidade), b: {} }; return v._lug.L; }
function lugaresDoBairro(p = viagem.pedaco) { const L = lugaresDaCidade(), b = viagem._lug.b; return b[p] || (b[p] = L.filter(l => pedacoDe(l) === p)); }
const caixaDoBairro = (k, p) => p ? bairrosDe(k)[p - 1].slice(2, 8) : TOWN.areas[k].slice(1, 7);   // [da coluna, até a coluna, da avenida, até a avenida, rua 1, rua 2]
function bairroDoCarro() {   // em que bairro o carro está agora
  const v = viagem, k = v.cidade; if (k < 0) return 0; let melhor = 0, custo = 1e9;
  for (let p = 0; p <= bairrosDe(k).length; p++) { const [a, z] = caixaDoBairro(k, p), d = Math.max(a * 16 - v.car.x, v.car.x - z * 16, 0); if (d < custo) { custo = d; melhor = p; } }
  return melhor;
}
const botaoBairro = () => { const w = Font.width(nomeDoBairro(viagem.cidade, viagem.pedaco)) + 20; return [W - w - 5, -EX + 19, w + 4, 17]; };
// a rua de cima para baixo que passa por aqui
const ruaEm = (x, y, folga) => TOWN.ruas.find(([t, p, q]) => { const r = avDe(y) / (FILA * 16) | 0; return Math.abs(x - t * 16 - 16) <= folga && r >= p - 1 && r <= q + 1; });
// tocou na plaquinha do bairro, ou a rua acabou: para onde ir (outro bairro ou outra cidade)
async function escolherBairro(fimDaRua) {
  const v = viagem, k = v.cidade, n = bairrosDe(k).length, nomes = n ? Array.from({ length: n + 1 }, (_, p) => nomeDoBairro(k, p)) : []; v.rota = null; v.chegarEm = null;
  const q = await choose(nomes.concat('Outra cidade', 'Ficar aqui'), { cols: 2, prompt: fimDaRua ? 'Fim da rua. Para onde?' : 'Para onde?' }); tapHandler = toqueNoMapa; v.parado = false;
  if (q === nomes.length) { abrirCidades(); return; }
  if (q < 0 || q >= nomes.length || q === v.pedaco) return;
  estacionar(k, q); v.troca = T;
  const l = q && lugaresDoBairro()[0]; if (!l) return;   // chega na porta do ponto principal do bairro, para já ver onde está
  Object.assign(v.car, { x: l.x + 40, y: avDe(l.y) + 2 }); v.c = { x: v.car.x, y: v.car.y - 20 }; limparVaga(v.car); v.marcar(l);
}
const botaoMapa = () => [3, -EX + 3, 58, 18];   // VIAJAR: o carro vai sozinho até a saída
function drawBotaoMapa(c) {
  const [x, y, w, h] = botaoMapa(); R(c, x, y, w, h, '#24243a'); R(c, x + 1, y + 1, w - 2, h - 2, '#fffaf0');
  for (let i = 0; i < 5; i++) R(c, x + 7 + i, y + 4 + i, 1, 9 - i * 2, '#e8407a'); Font.draw(c, 'VIAJAR', x + 17, y + 5, '#303040');
}
// até onde o carro vai: um pouco além dos lugares da cidade; passando disso, é a saída para outra cidade
function limitesDaCidade() { const m = viagem._lim; if (m && m.k === viagem.cidade) return m.r; viagem._lim = { k: viagem.cidade, r: limitesDe(lugaresDaCidade(), Array.from({ length: bairrosDe(viagem.cidade).length + 1 }, (_, p) => p)) };
  if (viagem.cidade < 0) { const t = TOWN.doors.concat(TOWN.pontos).find(l => l.id === 'dede'); viagem._lim.r[2] = Math.max((TOWN.rio + 8) * 16, t ? t.x * 16 + 72 : 0); }  /* Alfenas acaba logo depois da ponte, com a trilha do Dedê inteira */ return viagem._lim.r; }
const limitesDoBairro = (p = viagem.pedaco) => limitesDe(lugaresDoBairro(p), [p]);
function limitesDe(L, pedacos) {
  const xs = L.map(l => l.x), ys = L.map(l => l.y);
  const k = viagem.cidade, ruas = k < 0 ? [] : pedacos.flatMap(p => caixaDoBairro(k, p).slice(4));
  ruas.forEach(t => xs.push(t * 16 + 16));   // o carro sempre alcança as duas ruas do bairro
  return [Math.max(12, Math.min(...xs) - 90), Math.max(20, Math.min(...ys) - 96), Math.min(TOWN.w * 16 - 12, Math.max(...xs) + 90), Math.min(TOWN.h * 16 - 8, Math.max(...ys) + 80)];
}
// canto da tela (em pontos da cidade) quando o meio dela está em (cx, cy)
function cantoDaCidade(cx, cy) {
  const [x0, y0, x1, y1] = limitesDaCidade(), alt = EX + 112;
  const lim = (p, tam, a, b, max) => clamp(b - a <= tam ? (a + b - tam) / 2 : clamp(p, a, b - tam), 0, max - tam);
  return [lim(cx - W / 2, W, x0 - 30, x1 + 30, TOWN.w * 16), lim(cy - alt / 2, alt, y0 - 40, y1 + 30, TOWN.h * 16)];
}
function arrastarMapa(dx, dy) {
  const v = viagem; if (!v || v.tela !== 'cidade') return;
  const [left, top] = cantoDaCidade(v.c.x, v.c.y); v.c = { x: left + W / 2 - dx, y: top + (EX + 112) / 2 - dy }; v.livre = true;
}
// a rua (avenida) logo abaixo de um ponto, e a porta de cada lugar
const avDe = y => meioAv(clamp(Math.floor(y / (FILA * 16)), 0, TOWN.avenidas.length - 1));
const portaDe = l => [l.x, l.y + 30];
// o carro não anda na água: o rio só se atravessa pela ponte, e no lago de Furnas não entra
const naAgua = (x, y) => {
  const rx = TOWN.rio * 16 + Math.sin(y / 46) * 9;
  if (x > rx - 12 && x < rx + 48 && !TOWN.avenidas.some(([a, b], r) => a < TOWN.rio && b > TOWN.rio && Math.abs(y - meioAv(r)) <= 12)) return true;
  return TOWN.blds.some(q => q.id === 'furnas' && ((x - q.x * 16 - 56) / 94) ** 2 + ((y - q.y * 16 + 28) / 36) ** 2 < 1);
};
// o carro não passa por cima das casas
const sobreCasa = (d, x, y) => Math.abs(x - d.x * 16 - 8) < 28 && y > d.y * 16 - 30 && y < d.y * 16 + 18;
const noQuintal = (x, y) => TOWN.quintais.some(q => x > q.x - 6 && x < q.x + q.w + 6 && y > q.y - 2 && y < q.y + q.h + 8);
const bloqueado = (x, y, car) => naAgua(x, y) && !naAgua(car.x, car.y) || noQuintal(x, y) && !noQuintal(car.x, car.y) || TOWN.doors.concat(TOWN.pontos).some(d => sobreCasa(d, x, y) && !sobreCasa(d, car.x, car.y));
// o caminho pelas ruas, para quando o carro vai sozinho
function rotaDeCarro([ax, ay], [bx, by]) {
  const a0 = Math.floor(avDe(ay) / (FILA * 16)), a1 = Math.floor(avDe(by) / (FILA * 16)), nos = [[ax, a0], [bx, a1]];
  TOWN.ruas.forEach(([t, i, j]) => { for (let r = i; r <= j; r++) nos.push([t * 16 + 16, r]); });
  const dist = nos.map(() => 1e9), de = [], feitos = new Set(); dist[0] = 0;
  while (feitos.size < nos.length) {
    let u = -1; nos.forEach((_, i) => { if (!feitos.has(i) && (u < 0 || dist[i] < dist[u])) u = i; }); if (u === 1 || dist[u] >= 1e9) break; feitos.add(u);
    nos.forEach(([x, r], i) => {
      const [x0, r0] = nos[u]; let w = 1e9;
      if (r === r0) w = Math.abs(x - x0);
      else if (x === x0 && TOWN.ruas.some(([t, p, q]) => t * 16 + 16 === x && r >= p && r <= q && r0 >= p && r0 <= q)) w = Math.abs(r - r0) * FILA * 16;
      if (w < 1e9 && dist[u] + w < dist[i]) { dist[i] = dist[u] + w; de[i] = u; }
    });
  }
  const volta = []; for (let i = 1; i !== undefined; i = de[i]) volta.push(nos[i]);
  return volta.reverse().map(([x, r]) => [x, meioAv(r)]).concat([[bx, by]]);
}
function andarPara(car, x, y) {
  const dx = x - car.x, dy = y - car.y; if (Math.abs(dx) < .01 && Math.abs(dy) < .01) return;
  const s = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'lado' : 'volta') : dy > 0 ? 'baixo' : 'cima';
  if (s === car.s) return;
  // só vira quando há espaço: virar muda de faixa e o carro entraria em cima de quem está ao lado
  const nova = caixaDoCarro(car.x, car.y, s), velha = caixaDoCarro(car.x, car.y, car.s), entra = o => bate(nova, o) && !bate(velha, o);
  if (!transito().some(q => entra(caixaDoVeiculo(q))) && !genteDaRua().some(g => entra(caixaDaPessoa(g)))) car.s = s;
}
// a cada quadro: as setas seguradas dirigem; sem elas, o carro segue o caminho escolhido com o toque
// sinal vermelho: o carro da família para sozinho antes da faixa (a avenida fecha na fase 0; a rua de cima para baixo só abre nela)
function sinalFechado(car, dx, dy) {
  if (!dx && !dy) return false;
  const vert = !dx, dir = Math.sign(vert ? dy : dx), frente = (vert ? car.y : car.x) + dir * 13;
  const fechou = cruzamentos().some(([x, y, n]) => {
    if (Math.abs(vert ? car.x - x : car.y - y) > 13) return false;
    const d = ((vert ? y : x) - frente) * dir, fase = faseDoSinal(n);
    return d >= 19 && d < 26 && (vert ? fase !== 0 : fase === 0);
  });
  if (fechou) { if (!viagem.vermelho || T - viagem.vermelho > 30) tone(330, .12, 'square', .04); viagem.vermelho = T; }
  return fechou;
}
function dirigir(dt) {
  const v = viagem, car = v.car;
  if (v.tela !== 'cidade' || v.parado || dlg || menuUI) return;
  const dx = held.right - held.left, dy = held.down - held.up, antes = [car.x, car.y];
  if (dx || dy) {
    v.rota = null; v.chegarEm = null;
    const n = Math.hypot(dx, dy), mx = dx / n * dt * .12 * lento(), my = dy / n * dt * .12 * lento(), [x0, y0, x1, y1] = limitesDaCidade();
    andarPara(car, car.x + mx, car.y + my);
    if (sinalFechado(car, mx, my)) { v.travado = 0; return; }
    let barrou = null;
    if (mx && !bloqueado(car.x + mx, car.y, car) && !(barrou = noCaminho(car.x + mx, car.y, car))) car.x = clamp(car.x + mx, x0, x1);
    if (my && !bloqueado(car.x, car.y + my, car)) { const q = noCaminho(car.x, car.y + my, car); if (q) barrou = q; else car.y = clamp(car.y + my, y0, y1); }
    if (barrou) esperarPassar(v, barrou); else v.travado = 0;
    // andando de lado o carro vai reto; só quando está na calçada o volante o traz de volta para o asfalto
    const fora = car.y - avDe(car.y);
    if (mx && !my && !barrou && Math.abs(fora) > 10 && Math.abs(fora) <= 24) { const d = avDe(car.y) + Math.sign(fora) * 10 - car.y, ny = car.y + Math.sign(d) * Math.min(Math.abs(d), dt * .07); if (!bloqueado(car.x, ny, car) && !noCaminho(car.x, ny, car)) car.y = ny; }
    const perto = lugaresDaCidade().map(l => [Math.hypot(car.x - l.x, car.y - portaDe(l)[1]), l]).filter(q => q[0] < 30).sort((a, b) => a[0] - b[0])[0];
    v.perto = perto ? perto[1] : null;
    const alvo = lugaresDaCidade().find(l => l.id === v.convite) || v.perto; if (alvo) v.marcar(alvo);   // a seta continua no destino da missão ou do convite, mesmo passando por outras casas
    const nasaida = Math.abs(car.y - avDe(car.y)) <= 16 && ((dx < 0 && car.x <= x0) || (dx > 0 && car.x >= x1));   // sai da cidade só pelo fim da avenida, nunca pelo mato
    // na ponta de uma rua de cima para baixo, pergunta para onde ir (pelo mato não se sai)
    if (dy && !dx && (dy > 0 ? car.y >= y1 - 1 : car.y <= y0 + 1) && ruaEm(car.x, car.y, 22)) { v.parado = true; press('fimdarua'); }
    else if (nasaida) { v.parado = true; press('sair'); }
  } else if (v.rota) {
    let passo = dt * .24 * lento();
    while (passo > 0 && v.rota.length) {
      const [tx, ty] = v.rota[0], d = Math.hypot(tx - car.x, ty - car.y);
      andarPara(car, tx, ty);
      const chega = d <= passo, nx = chega ? tx : car.x + (tx - car.x) / d * passo, ny = chega ? ty : car.y + (ty - car.y) / d * passo, q = noCaminho(nx, ny, car);
      if (q) { esperarPassar(v, q); break; }
      if (sinalFechado(car, nx - car.x, ny - car.y)) break;
      v.travado = 0; car.x = nx; car.y = ny; if (chega) { passo -= d; v.rota.shift(); } else passo = 0;
    }
    if (!v.rota.length) { v.rota = null; v.parado = true; press('chegou'); }
  }
  const bairro = bairroDoCarro(); if (bairro !== v.pedaco) { v.pedaco = bairro; v.troca = T; }   // entrou no bairro vizinho: o nome aparece
  if (car.x !== antes[0] || car.y !== antes[1]) { v.livre = false; if (T % 9 === 0) tone(150 + (T % 18), 0.1, 'triangle', 0.02); }
}
function irAte(l) { const v = viagem; v.marcar(l); v.chegarEm = l; v.perto = null; v.parado = false; v.rota = rotaDeCarro([v.car.x, v.car.y], portaDe(l)); sfx('ok'); }
function irParaOPonto(x, y) {
  const v = viagem, [x0, y0, x1, y1] = limitesDaCidade(); v.chegarEm = null; v.perto = null; v.parado = false;
  let px = clamp(x, x0 + 2, x1 - 2), py = clamp(y, y0 + 2, y1 - 2);
  if ((x < x0 || x > x1) && Math.abs(y - avDe(y)) <= 26) { const d = x < x0 ? -1 : 1; v.chegarEm = 'saida'; px = d < 0 ? x0 : x1; py = avDe(y); }   // tocou na estrada além da beirada
  const rua = (y < y0 || y > y1) && ruaEm(px, py, 26); if (rua) { px = rua[0] * 16 + 16; v.chegarEm = 'fimdarua'; }   // tocou na rua além da beirada
  if ((noQuintal(px, py) || naAgua(px, py)) && !rua) py = avDe(py);   // no quintal dos outros não se estaciona
  v.rota = rotaDeCarro([v.car.x, v.car.y], [px, py]); sfx('ok');
}
function irParaASaida() {   // VIAJAR: o carro vai pela avenida até o fim dela mais perto
  const v = viagem, car = v.car, [x0, , x1] = limitesDaCidade();
  v.chegarEm = 'saida'; v.perto = null; v.parado = false; const fim = car.x - x0 < x1 - car.x ? x0 : x1; v.rota = rotaDeCarro([car.x, car.y], [v.cidade < 0 && x1 - car.x < 1300 ? x1 : clamp(fim, car.x - 620, car.x + 620), avDe(car.y)]); sfx('ok');   // cidade comprida: pega a estrada na primeira saída
}
// põe o carro na cidade i: em Alfenas sai de casa; nas outras, chega pela rua de baixo
function estacionar(i, p) {
  const v = viagem; v.tela = 'cidade';
  const c = v.lugares.find(l => l.id === v.convite); v.pedaco = p !== undefined ? p : c && areaDe(c) === i ? pedacoDe(c) : 0; v.troca = -999; v.de = v.cidade = i; v.rota = null; v.chegarEm = null; v.perto = null; v.parado = false; v.livre = false;
  const L = lugaresDoBairro(), casa = TOWN.doors.find(d => d.id === 'casa');
  v.car = i < 0 ? { x: casa.x * 16 + 46, y: avDe(casa.y * 16) + 2, s: 'lado' } : { x: Math.round(L.reduce((m, l) => m + l.x, 0) / L.length) + 40, y: avDe(Math.max(...L.map(l => l.y))) + 2, s: 'lado' };
  v.c = { x: v.car.x, y: v.car.y - 20 };
  limparVaga(v.car);
  v.marcar(L.find(l => l.id === v.convite) || L.find(l => l.id === 'voinha') || L.find(l => l.id.startsWith('tur_')) || L[0]);
}
// a casa (ou o chão) que está debaixo do dedo
function pontoDaCidade(x, y) { const [left, top] = cantoDaCidade(viagem.c.x, viagem.c.y).map(Math.round); return [x + left, y + EX + top]; }
function casaNoToque(x, y) {
  const [wx, wy] = pontoDaCidade(x, y), longe = l => Math.hypot(l.x - wx, l.y - wy);
  return lugaresDaCidade().filter(l => Math.abs(l.x - wx) < 36 && wy - l.y > -70 && wy - l.y < 30).sort((a, b) => longe(a) - longe(b))[0];
}
// onde começa o nome de um lugar (a seta fica logo acima dele)
const topoDaPlaca = l => { const p = PLACAS_NO_MAPA.find(([x, y, w]) => Math.abs(x + w / 2 - l.x) < 20 && y > l.y - 80 && y < l.y + 20); return p ? p[1] : l.y - 20; };
// as placas com nome voltam por cima de gente e trânsito (o carro da família continua à frente delas)
function placasPorCima(c, left, top, v) {
  const fundo = townBackground(), cx = v.car.x + v.ox, cy = v.car.y + v.oy; let noCarro = false;
  PLACAS_NO_MAPA.forEach(([x, y, w, h]) => {
    if (x + w < left || x > left + W || y + h < top || y > top + EX + 112) return;
    c.drawImage(fundo, x, y, w, h, x, y, w, h);
    if (cx + 16 > x && cx - 16 < x + w && cy + 8 > y && cy - 22 < y + h) noCarro = true;
  });
  if (noCarro) drawCarrinho(c, Math.round(cx), Math.round(cy), v.car.s);
}
function drawCidadeTela(c) {
  const v = viagem, agora = performance.now(), dt = Math.min(60, agora - (v.t || agora)); v.t = agora; dirigir(dt);
  if (!v.livre) { v.c.x += (v.car.x - v.c.x) * .14; v.c.y += (v.car.y - 20 - v.c.y) * .14; }   // a tela segue o carro
  const [left, top] = cantoDaCidade(v.c.x, v.c.y).map(Math.round), [x0, y0, x1, y1] = limitesDaCidade();
  R(c, 0, -EX, W, EX + 112, '#7ecf9c');
  c.save(); c.translate(-left, -top - EX); c.drawImage(townBackground(), 0, 0);
  drawRuaViva(c, left, top);
  lugaresDaCidade().forEach(l => {
    if (v.convite === l.id) aviso(c, l.x - 31, l.y + 4 - Math.round(Math.abs(Math.sin(T / 14)) * 4));
  });
  drawEstrelasDaRua(c);
  { const p = posDoCarro(v.car.x, v.car.y, v.car.s); v.ox = (v.ox || 0) * .7 + (p.x - v.car.x) * .3; v.oy = (v.oy || 0) * .7 + (p.y - v.car.y) * .3; }   // muda de faixa sem pulo
  drawCarrinho(c, Math.round(v.car.x + v.ox), Math.round(v.car.y + v.oy), v.car.s);
  drawRuaViva(c, left, top, true);
  placasPorCima(c, left, top, v);
  setaDestino(c, v.sel.x, topoDaPlaca(v.sel) - (festaNo(v.sel.id) ? 18 : 2) - Math.round(Math.abs(Math.sin(T / 12)) * 6));
  c.restore();
  drawTempoRua(c, 0, -EX, W, EX + 112);
  // o lugar marcado está fora da tela: uma bolinha na beirada aponta para lá (tocar nela leva)
  v.ponteiro = null;
  { const sx = v.sel.x - left, sy = v.sel.y - top - EX;
    if (sx < 6 || sx > W - 6 || sy < -EX + 16 || sy > 118) {
      // o canto de cima, à esquerda, é do VIAJAR e do tanque
      const px = Math.round(clamp(sx, 14, W - 14)), py = Math.round(clamp(sy, -EX + (px < 80 ? 70 : px > 150 ? 82 : 36), 92)), ang = Math.atan2(sy - py || sy - 40, sx - px || sx - 120);
      disc(c, px, py, 12, 12, '#24243a'); disc(c, px, py, 11, 11, '#e8407a');
      for (let i = -5; i <= 6; i++) { const meia = Math.round((6 - i) * .6); for (let j = -meia; j <= meia; j++) R(c, Math.round(px + Math.cos(ang) * i - Math.sin(ang) * j), Math.round(py + Math.sin(ang) * i + Math.cos(ang) * j), 2, 2, '#ffffff'); }
      const emCima = py + 14 + 13 > 109;   // embaixo a caixa de texto esconderia o nome: ele vai para cima da bolinha
      placaNome(c, nomeCurto(v.sel.id), px, emCima ? py - 27 : py + 14, '#fffaf0', '#303040');
      v.ponteiro = [px - 16, emCima ? py - 28 : py - 16, 32, 44];
    } }
  // a saída para outras cidades: uma placa nas duas pontas da avenida
  const saida = (x, y, lado) => {
    const d = lado === 'esquerda' ? -1 : 1, t = 'OUTRAS CIDADES', w = Font.width(t) + 20, px = Math.round(clamp(x - w / 2, 2, W - w - 2)), py = Math.round(clamp(y, -EX + 42, 94));
    R(c, px - 1, py - 1, w + 2, 15, '#24243a'); R(c, px, py, w, 13, '#e8407a'); Font.draw(c, t, px + 15, py + 3, '#ffffff');
    for (let i = 0; i < 4; i++) {   // a setinha aponta para a beirada
      if (lado === 'cima') R(c, px + 7 - i, py + 4 + i, 1 + i * 2, 1, '#ffffff'); else if (lado === 'baixo') R(c, px + 7 - i, py + 8 - i, 1 + i * 2, 1, '#ffffff');
      else if (lado === 'esquerda') R(c, px + 5 + i, py + 6 - i, 1, 1 + i * 2, '#ffffff'); else R(c, px + 9 - i, py + 6 - i, 1, 1 + i * 2, '#ffffff');
    }
  };
  const sx = v.car.x - left, sy = avDe(v.car.y) - top - EX;
  // se houver um lugar logo acima do carro, a placa vai para baixo, para não tampar
  const tampa = lugaresDaCidade().some(q => Math.abs(q.x - v.car.x) < 72 && q.y < avDe(v.car.y) && q.y > avDe(v.car.y) - 100);
  if (v.car.x - x0 < 60) saida(sx, sy + (tampa ? 18 : -44), 'esquerda');
  else if (x1 - v.car.x < 60) saida(sx, sy + (tampa ? 18 : -44), 'direita');
  drawBotaoMapa(c); drawTanque(c);
  drawContaDaRua(c);
  const nome = nomeDaCidade(v.cidade), w = Font.width(nome) + 10, x = W - w - 4;
  R(c, x - 1, -EX + 4, w + 2, 15, '#24243a'); R(c, x, -EX + 5, w, 13, '#2a7a4a'); Font.draw(c, nome, x + 5, -EX + 8, '#ffffff');
  if (bairrosDe(v.cidade).length) {   // em que bairro o carro está
    const b = nomeDoBairro(v.cidade, v.pedaco), bw = Font.width(b) + 20, bx = W - bw - 3;
    R(c, bx - 1, -EX + 20, bw + 2, 14, '#24243a'); R(c, bx, -EX + 21, bw, 12, '#fff6c0'); Font.draw(c, b, bx + 5, -EX + 23, '#5a3a10'); for (let i = 0; i < 4; i++) R(c, bx + bw - 11 + i, -EX + 25 + i, 7 - i * 2, 1, '#c84a2a');   // a setinha diz que dá para tocar
    if (T - v.troca < 110) { const m = Font.width(b) + 24, mx = 120 - (m >> 1); R(c, mx - 1, 29, m + 2, 20, '#24243a'); R(c, mx, 30, m, 18, '#e8407a'); Font.draw(c, b, mx + 12, 36, '#ffffff'); }
  }
}

// ---------- a viagem: a estrada sobe ou desce, conforme o lado em que o destino fica no mapa ----------
const PASSA_POR = { 7: [['PARAGUAÇU', .35]], 1: [['PARAGUAÇU', .3]], 4: [['POUSO ALEGRE', .35]] };   // cidades do caminho
const ACHAVEIS = {   // o que dá para achar na beira da estrada
  vaca: 'Uma vaquinha! Muuu!', cavalo: 'Um cavalo! Pocotó, pocotó.', ipe: 'Ipê florido! Que lindo.', tucano: 'Um tucano de bico laranja!', balao: 'Um balão lá no céu!',
  cachorro: 'Um cachorrinho abanando o rabo!', capivara: 'Uma capivara tomando sol!', caminhao: 'Caminhão! Buzina pra gente, moço.'
};
const acaso = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const xDaRua = w => Math.round(120 + 24 * Math.sin(w / 120) + 9 * Math.sin(w / 47));
// onde o carro fica na tela, e a altura de um ponto da estrada (w) na tela
const yDoCarro = v => v.sobe ? 112 - (compacto() ? 14 : Math.round((EX + 112) * .24)) : -EX + Math.max(52, Math.round((EX + 112) * .34));
const yNaTela = (v, w) => yDoCarro(v) + (v.sobe ? v.d - w : w - v.d);
function desenharAchado(c, tipo, x, y) {
  disc(c, x, y + 1, 11, 3, 'rgba(20,60,40,.25)');
  if (tipo === 'vaca') { R(c, x - 9, y - 11, 17, 9, '#24243a'); R(c, x - 8, y - 10, 15, 7, '#ffffff'); R(c, x - 5, y - 9, 5, 4, '#24243a'); R(c, x + 6, y - 15, 8, 8, '#24243a'); R(c, x + 7, y - 14, 6, 6, '#ffffff'); R(c, x + 10, y - 11, 4, 3, '#f8b0b0'); [-7, -3, 3, 6].forEach(a => R(c, x + a, y - 3, 2, 4, '#24243a')); }
  else if (tipo === 'cavalo') { R(c, x - 9, y - 11, 16, 8, '#8a5028'); R(c, x + 4, y - 18, 5, 10, '#8a5028'); R(c, x + 6, y - 19, 8, 5, '#8a5028'); R(c, x + 3, y - 18, 2, 9, '#3a2010'); R(c, x - 12, y - 11, 3, 8, '#3a2010'); [-8, -4, 2, 5].forEach(a => R(c, x + a, y - 3, 2, 4, '#5a3418')); }
  else if (tipo === 'cachorro') { const r = (T >> 3) & 1; R(c, x - 6, y - 8, 11, 6, '#c8955a'); R(c, x + 3, y - 13, 7, 7, '#c8955a'); R(c, x + 3, y - 13, 2, 4, '#8a5a30'); R(c, x + 8, y - 11, 1, 1, '#24243a'); R(c, x - 8, y - 11 + r, 2, 4, '#c8955a'); [-5, 2].forEach(a => R(c, x + a, y - 2, 2, 3, '#8a5a30')); }
  else if (tipo === 'capivara') { disc(c, x - 2, y - 6, 9, 6, '#a87a4a'); disc(c, x + 7, y - 10, 5, 5, '#a87a4a'); R(c, x + 6, y - 16, 2, 2, '#7a5430'); R(c, x + 10, y - 9, 3, 3, '#7a5430'); R(c, x + 8, y - 11, 1, 1, '#24243a'); [-7, 2].forEach(a => R(c, x + a, y - 1, 3, 2, '#7a5430')); }
  else if (tipo === 'ipe') { R(c, x - 2, y - 9, 4, 9, '#7a4a30'); [[0, -19, 10], [-7, -14, 7], [7, -14, 7]].forEach(([a, b, r]) => disc(c, x + a, y + b, r, r - 2, '#f8c830')); [[-4, -21], [3, -17], [-8, -13], [7, -15]].forEach(([a, b]) => R(c, x + a, y + b, 2, 2, '#fff2a0')); for (let i = 0; i < 4; i++) R(c, x - 9 + i * 6, y + 1 + (i & 1) * 2, 2, 1, '#f8c830'); }
  else if (tipo === 'tucano') { const a = (T >> 4) & 1; disc(c, x, y - 14, 7, 6, '#24243a'); R(c, x + 2, y - 17, 5, 5, '#ffffff'); R(c, x + 6, y - 17, 9, 4, '#f8902a'); R(c, x + 12, y - 16, 3, 3, '#e8402a'); R(c, x - 8, y - 16 - a * 4, 8, 3 + a * 2, '#3a3a50'); R(c, x + 3, y - 16, 2, 2, '#24243a'); }
  else if (tipo === 'balao') { const a = Math.round(Math.sin(T / 20) * 3); disc(c, x, y - 24 + a, 10, 11, '#24243a'); disc(c, x, y - 24 + a, 9, 10, '#e8407a'); R(c, x - 2, y - 33 + a, 4, 19, '#f8c830'); R(c, x - 3, y - 9 + a, 7, 5, '#8a5a30'); R(c, x - 3, y - 14 + a, 1, 5, '#24243a'); R(c, x + 3, y - 14 + a, 1, 5, '#24243a'); }
  else { R(c, x - 8, y - 27, 17, 28, '#24243a'); R(c, x - 7, y - 26, 15, 19, '#e8b030'); R(c, x - 7, y - 26, 15, 2, '#f8d870'); R(c, x - 6, y - 5, 13, 5, '#d8302c'); R(c, x - 4, y - 4, 9, 2, '#9ac8e8'); [-9, 8].forEach(a => { R(c, x + a, y - 22, 2, 6, '#101018'); R(c, x + a, y - 8, 2, 6, '#101018'); }); }
}
function enfeite(c, tipo, x, y, n) {
  if (tipo === 0 || tipo === 1) arvoreGBA(c, x, y, n);
  else if (tipo === 2) { R(c, x - 14, y - 12, 30, 14, '#b88a5a'); for (let i = -12; i <= 12; i += 8) { disc(c, x + i + 2, y - 10, 4, 3, '#2f8a50'); disc(c, x + i + 2, y - 3, 4, 3, '#2f8a50'); R(c, x + i + 1, y - 11, 1, 1, '#d8302c'); R(c, x + i + 4, y - 3, 1, 1, '#d8302c'); } }
  else if (tipo === 3) { casinha(c, x, y, ['#fbe4e4', '#e4ecf6', '#f8ecd4', '#e8f0e4'][n % 4], ['#c8483a', '#5a7a9a', '#a8683c', '#7a8a5a'][(n >> 2) % 4]); }
  else if (tipo === 4) { disc(c, x, y - 3, 8, 4, '#8a94a4'); disc(c, x - 2, y - 4, 4, 2, '#b8c0cc'); }
  else florzinhas(c, x - 8, y - 2);
}
function drawEstrada(c) {
  const v = viagem, nt = isNight(), base = yDoCarro(v), cidade = v.area >= 0;
  const wDe = y => v.sobe ? v.d + base - y : v.d + y - base, agua = w => v.ponte && w > v.ponte && w < v.ponte + 130;
  for (let y = -EX; y < 112; y += 2) {
    const w = wDe(y), a = agua(w), x = xDaRua(w), m = Math.floor(w / 2);
    R(c, 0, y, W, 2, a ? (nt ? '#2a5a8a' : '#58b8e8') : nt ? (Math.floor(w / 46) & 1 ? '#3a665a' : '#3f6e62') : (Math.floor(w / 46) & 1 ? '#84d294' : '#8ad89a'));
    if (a && (Math.floor(w) % 22 < 2)) { R(c, (m * 37) % 70, y, 9, 1, '#c8ecff'); R(c, 170 + (m * 53) % 60, y, 9, 1, '#c8ecff'); }
    R(c, x - 36, y, 72, 2, a ? '#c8b090' : '#e8dcb8'); R(c, x - 32, y, 64, 2, nt ? '#4a4e60' : '#6a6e7a');
    R(c, x - 29, y, 2, 2, '#e8e8f0'); R(c, x + 27, y, 2, 2, '#e8e8f0');
    if (((Math.floor(w) % 26) + 26) % 26 < 13) R(c, x - 1, y, 3, 2, '#f8d95e');
    if (a) { R(c, x - 37, y, 3, 2, '#8a5a3a'); R(c, x + 34, y, 3, 2, '#8a5a3a'); if (((Math.floor(w) % 18) + 18) % 18 < 3) { R(c, x - 39, y, 7, 2, '#5a3a22'); R(c, x + 32, y, 7, 2, '#5a3a22'); } }
  }
  // árvores, cafezais e casas dos dois lados, desenhados de cima para baixo
  const w1 = Math.min(wDe(-EX - 30), wDe(150)), w2 = Math.max(wDe(-EX - 30), wDe(150)), k1 = Math.floor(w1 / 24), k2 = Math.ceil(w2 / 24);
  for (let i = 0; i <= k2 - k1; i++) {
    const k = v.sobe ? k2 - i : k1 + i, w = k * 24, y = Math.round(yNaTela(v, w)); if (agua(w) || agua(w - 24) || agua(w + 24)) continue;
    const urbano = !cidade || w < 150 || w > v.total - 190 || v.via.some(([, f]) => Math.abs(w - v.total * f) < 90);
    [-1, 1].forEach(lado => [0, 1].forEach(col => {
      const n = k * 4 + (lado > 0 ? 2 : 0) + col, h = acaso(n); if (h > (col ? .85 : .7)) return;
      const tipo = urbano ? (h < .42 ? 3 : h < .6 ? 0 : 5) : h < .34 ? 0 : h < .5 ? 2 : h < .56 ? 3 : h < .62 ? 4 : h < .68 ? 5 : 1;
      const x = xDaRua(w) + lado * (52 + col * 38 + Math.round(acaso(n + 7) * 14)); if (x < 6 || x > W - 6) return;
      enfeite(c, tipo, x, y + Math.round(acaso(n + 3) * 10), Math.abs(n));
    }));
  }
  // coisas para achar
  v.coisas.forEach(q => {
    const y = Math.round(yNaTela(v, q.w)); if (y < -EX - 40 || y > 150) { q.tela = null; return; }
    const x = q.tipo === 'caminhao' ? xDaRua(q.w) + (v.sobe ? -15 : 15) : xDaRua(q.w) + q.lado * (q.tipo === 'balao' || q.tipo === 'tucano' ? 68 : 48);
    q.tela = [x, y - 10];
    if (!q.achado) { c.globalAlpha = .5 + .35 * Math.sin(T / 8); disc(c, x, y - 10, 15, 13, '#fff6a0'); c.globalAlpha = 1; }
    desenharAchado(c, q.tipo, x, y);
    if (q.achado) c.drawImage(ICON.heart, x - 4, y - 36 - Math.min(8, (T - q.achado) / 3));
  });
  // placas na beira da estrada
  v.placas.forEach(([w, texto, lado]) => { const y = Math.round(yNaTela(v, w)); if (y < -EX - 20 || y > 130) return; const tw = Font.width(texto) + 8, x = Math.round(clamp(xDaRua(w) + lado * 40 - (lado < 0 ? tw : 0), 2, W - tw - 2)); R(c, x + 3, y, 2, 10, '#6a6a78'); R(c, x + tw - 5, y, 2, 10, '#6a6a78'); R(c, x - 1, y - 14, tw + 2, 15, '#24243a'); R(c, x, y - 13, tw, 13, '#2a7a4a'); Font.draw(c, texto, x + 4, y - 10, '#ffffff'); });
  // a chegada: o desenho da cidade (ou a casa visitada) e o portal
  const yf = Math.round(yNaTela(v, v.total + (v.sobe ? (compacto() ? 44 : 62) : 74))), alto = compacto() && v.sobe ? 22 : 36;   // o portal fica um pouco à frente do carro
  if (yf > -EX - 60 && yf < 175) {
    const x = xDaRua(v.total + 40), lado = x > 120 ? -1 : 1;
    if (v.casaFim) { const px = Math.round(clamp(x + lado * 62, 30, W - 30)); if (PREDIOS[v.casaFim]) { c.save(); c.translate(px - 24, yf - 30); c.beginPath(); c.rect(-10, -22, 68, 55); c.clip(); PREDIOS[v.casaFim](c, 0, 0); c.restore(); } setaDestino(c, px, yf - 30 - Math.round(Math.abs(Math.sin(T / 12)) * 5)); }
    else {
      const px = Math.round(clamp(x + lado * 72, 34, W - 34)); c.save(); c.translate(px, yf + 4); c.scale(2, 2); ICONE_CIDADE[v.volta ? -1 : v.area](c, 0, 0); c.restore();
      const t = v.volta ? 'DE VOLTA A ALFENAS' : 'BEM-VINDO A ' + nomeDaCidade(v.area), tw = Font.width(t) + 12, bx = Math.round(clamp(x - tw / 2, 3, W - tw - 3));
      R(c, x - 39, yf - 24, 5, 28, '#24243a'); R(c, x + 34, yf - 24, 5, 28, '#24243a'); R(c, bx - 1, yf - alto - 1, tw + 2, 17, '#24243a'); R(c, bx, yf - alto, tw, 15, '#e8407a'); Font.draw(c, t, bx + 6, yf - alto + 4, '#ffffff');
    }
  }
  // o nosso carro, visto de cima, na mão direita
  const cx = xDaRua(v.d) + (v.sobe ? 15 : -15), balanco = (T >> 3) & 1;
  c.save(); c.translate(cx, base + balanco); c.scale(2, 2); drawCarrinho(c, 0, 0, v.sobe ? 'cima' : 'baixo'); c.restore();
  if (v.rapido) for (let i = 0; i < 4; i++) R(c, cx - 14 + i * 9, base + (v.sobe ? 14 : -48) + ((T * 3 + i * 7) % 12), 2, 10, '#ffffff');
  if (nt) R(c, 0, -EX, W, EX + 112, 'rgba(10,14,50,.22)');
  drawTempoRua(c, 0, -EX, W, EX + 112);
  drawFaixaDaViagem(c);
  box(c, 0, 112, W, 48);
  const fala = T < v.ditoAte ? v.dito : v.titulo;
  if (S.letra) { legendaGrande(c, fala, 'B: chegar'); return; }
  Font.wrap(fala, 222).slice(0, 2).forEach((t, i) => Font.draw(c, t, 10, 121 + i * 10, T < v.ditoAte ? '#8a1a48' : '#303040'));
  Font.draw(c, 'Toque no que aparecer na estrada!', 10, 141, '#6a6a88');
  Font.draw(c, v.rapido ? 'Toque aqui: devagar.  B: chegar' : 'Toque aqui: correr.  B: chegar', 10, 150, '#b0306a');
}
// em cima: de onde para onde, o quanto falta e os achados
function drawFaixaDaViagem(c) {
  const v = viagem, y = -EX + 3, f = Math.min(1, v.d / v.total);
  R(c, 3, y, 234, 24, '#24243a'); R(c, 4, y + 1, 232, 22, '#fffaf0');
  const nome = LONGE[v.id] ? (v.volta ? LONGE[v.id].nome + ' para ALFENAS' : 'Alfenas para ' + LONGE[v.id].nome) : v.de !== undefined ? nomeDaCidade(v.de) + ' para ' + nomeDaCidade(v.volta ? -1 : v.area) : v.volta ? 'Voltando para casa' : v.area >= 0 ? 'Alfenas para ' + nomeDaCidade(v.area) : 'Passeio em Alfenas';
  Font.draw(c, nome, 9, y + 4, '#303040');
  if (v.km) { const falta = Math.ceil(v.km * (1 - f)) + ' km'; Font.draw(c, falta, 231 - Font.width(falta), y + 4, '#b05a10'); }
  R(c, 10, y + 16, 220, 3, '#c8c8d8'); R(c, 10, y + 16, Math.round(220 * f), 3, '#e8407a');
  [[0], ...v.via.map(([, p]) => [v.volta ? 1 - p : p]), [1]].forEach(([p]) => { disc(c, 10 + Math.round(220 * p), y + 17, 3, 3, '#24243a'); disc(c, 10 + Math.round(220 * p), y + 17, 2, 2, '#ffffff'); });
  const px = 10 + Math.round(220 * f); R(c, px - 5, y + 13, 11, 6, '#24243a'); R(c, px - 4, y + 14, 9, 4, '#c6ccd6'); R(c, px - 4, y + 19, 2, 2, '#24243a'); R(c, px + 3, y + 19, 2, 2, '#24243a');
  if (v.achados) { const t = 'Achados: ' + v.achados, w = Font.width(t) + 8; R(c, 236 - w, y + 27, w + 1, 13, '#24243a'); R(c, 237 - w, y + 28, w - 1, 11, '#fff6c0'); Font.draw(c, t, 240 - w, y + 30, '#6a4a10'); }
}
// quantos km (ou minutos, campo 8) entre duas cidades: pelo mesmo ramo é a diferença; em ramos diferentes, passa por Alfenas
function entreCidades(a, b, campo) {
  const d = i => i < 0 ? 0 : TOWN.areas[i][campo], mesmo = a >= 0 && b >= 0 && (ROTAS[a].includes(b) || ROTAS[b].includes(a));
  return mesmo ? Math.abs(d(a) - d(b)) : d(a) + d(b);
}
function montarViagem(id, volta, trecho) {
  const curto = !!trecho && trecho.de === trecho.para; if (curto) trecho = null;   // de uma casa para outra na mesma cidade
  const area = curto ? undefined : trecho ? TOWN.areas[trecho.para] : cidadeDe(id), i = area ? TOWN.areas.indexOf(area) : -1, casa = TOWN.doors.find(d => d.id === 'casa'), alvo = noMapa(id);
  const paraBaixo = i >= 0 ? REGIAO[i][0][1] > REGIAO[-1][0][1] : !!alvo && alvo.y > casa.y;
  const km = trecho ? entreCidades(trecho.de, trecho.para, 7) : area ? area[7] : 0, dura = area || trecho ? 6000 + km * 32 : 3600, total = Math.round(dura * .07);
  const via = (PASSA_POR[i] || []).map(([n, f]) => [n, volta ? 1 - f : f]);
  const v = { estrada: true, escolhe: false, area: i, id, volta, km, total, d: 0, sobe: volta ? paraBaixo : !paraBaixo, via: PASSA_POR[i] || [], achados: 0, dito: '', ditoAte: 0, rapido: false, coisas: [], placas: [], titulo: volta ? 'Voltando para casa' : PLACE_NAMES[id] || '', casaFim: !area && !volta ? id : volta && !area ? 'casa' : null };
  const passa = trecho ? [] : via.map(([n, f]) => [n, f]);
  if (trecho) {
    const de = nomeDaCidade(trecho.de), para = nomeDaCidade(trecho.para);
    Object.assign(v, { de: trecho.de, via: [], titulo: 'Indo para ' + para });
    v.placas.push([60, de, -1], [Math.round(total * .18), para + ' ' + Math.round(km * .82) + ' KM', 1], [Math.round(total * .66), para + ' ' + Math.round(km * .34) + ' KM', -1]);
  } else if (area) {
    const destino = volta ? 'ALFENAS' : nomeDaCidade(i);
    v.ponte = total > 640 && (i === 3 || i === 5 || i === 6) ? Math.round(total * .46) : 0;   // para o lado de Franca, a ponte sobre a represa
    v.placas.push([60, volta ? nomeDaCidade(i) : 'ALFENAS', -1], [Math.round(total * .18), destino + ' ' + Math.round(km * .82) + ' KM', 1]);
    if (total > 500) v.placas.push([Math.round(total * .66), destino + ' ' + Math.round(km * .34) + ' KM', -1]);
    passa.forEach(([n, f]) => v.placas.push([Math.round(total * f), n, 1]));
  }
  const tipos = Object.keys(ACHAVEIS);
  for (let w = 170, n = 0; w < total - 90; w += 105, n++) {
    if (v.ponte && w > v.ponte - 30 && w < v.ponte + 160) continue;
    v.coisas.push({ w: w + Math.round(acaso(n + Math.floor(Math.random() * 999)) * 30), tipo: tipos[Math.floor(Math.random() * tipos.length)], lado: n % 2 ? 1 : -1, achado: 0 });
  }
  // caminhão: no máximo um por viagem, e nem em toda viagem
  const semCaminhao = tipos.filter(t => t !== 'caminhao'); let temCaminhao = Math.random() >= .4;
  v.coisas.forEach(q => { if (q.tipo !== 'caminhao') return; if (temCaminhao) temCaminhao = false; else q.tipo = semCaminhao[Math.floor(Math.random() * semCaminhao.length)]; });
  return v;
}
function acharNaEstrada(x, y) {
  const v = viagem, q = v.coisas.find(q => !q.achado && q.tela && Math.hypot(x - q.tela[0], y - q.tela[1]) < 22); if (!q) return false;
  q.achado = T; v.achados++; v.dito = ACHAVEIS[q.tipo]; v.ditoAte = T + 110; sfx('heart'); burst('heart', 3, q.tela[0], q.tela[1]);
  return true;
}
async function viagemNaEstrada(id, volta, trecho) {
  // a estrada só aparece de uma cidade para outra: dentro da mesma cidade a família chega direto
  const saiDe = trecho ? trecho.de : volta ? areaDoLugar(id) : -1, vaiPara = trecho ? trecho.para : volta ? -1 : areaDoLugar(id);
  if (saiDe === vaiPara && !LONGE[id]) { viagem = null; gastarTanque(1); sfx('ok'); await wait(500); return; }
  viagem = montarViagem(id, volta, trecho);
  await fadeTo(1); mode = 'mapa'; await fadeTo(0);
  const v = viagem; let chegar = false;
  const tecla = k => { if (k === 'b') chegar = true; else { v.rapido = !v.rapido; sfx('ok'); } waiters.push(tecla); }; waiters.push(tecla);
  tapHandler = (x, y) => { if (y >= 112) press('a'); else acharNaEstrada(x, y); };
  if (lento() < 1) await say('O ponteiro está lá embaixo! Vamos bem devagarinho e abastecer no primeiro posto.', { who: 'PAPALECO' });
  let t0 = performance.now(), tick = 0;
  while (v.d < v.total && !chegar) {
    const t1 = performance.now(), dt = Math.min(120, t1 - t0); t0 = t1;
    v.d = Math.min(v.total, v.d + dt * .07 * (v.rapido ? 3 : 1) * lento());
    if (++tick % 9 === 0) tone(150 + (tick % 18), 0.12, 'triangle', 0.02);
    await wait(30);
  }
  v.d = v.total; v.rapido = false;
  gastarTanque(Math.max(1, Math.round(v.km * .1)));
  { const i = waiters.indexOf(tecla); if (i >= 0) waiters.splice(i, 1); }
  tapHandler = null; sfx('good'); await wait(900);
  if (v.achados >= 3) { add({ diversao: Math.min(24, v.achados * 4), carinho: 6 }); await say('Que olho bom! A família achou ' + v.achados + ' coisas na estrada.'); await rewardStars('estrada', 1); }
}
