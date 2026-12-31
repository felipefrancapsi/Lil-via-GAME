'use strict';
// ===== A cidade: quarteirões com avenidas (de lado) e ruas (de cima para baixo). Cada fileira tem 9 quadros de altura =====
// fileira r: quadros 9r e 9r+1 = jardim, 9r+2 e 9r+3 = casas, 9r+4 = calçada, 9r+5 e 9r+6 = avenida, 9r+7 e 9r+8 = verde
const FILA = 9;
const TOWN = {
  w: 392, h: 64, fim: 120, filas: 6,   // até a coluna 'fim' é Alfenas (seis avenidas); depois são as estradas: só de carro
  ruas: [[20, 0, 5], [46, 0, 5], [72, 0, 5], [98, 0, 5], [158, 3, 6], [178, 4, 6], [190, 0, 3], [210, 0, 2], [222, 3, 6], [242, 4, 6], [254, 0, 3], [274, 0, 2], [286, 3, 6], [306, 4, 6], [318, 0, 3], [338, 0, 2], [350, 3, 6], [370, 4, 6]],   // [coluna, da avenida, até a avenida]
  avenidas: [[0, 390], [0, 390], [0, 390], [0, 390], [0, 390], [0, 390], [142, 390]],   // começo e fim de cada avenida, em quadros
  // as cidades vizinhas, cada uma um bairro, da mais perto para a mais longe de Alfenas (distância por estrada de verdade):
  // [nome, da coluna, até a coluna, da avenida, até a avenida, rua 1, rua 2, km, minutos de viagem]
  areas: [['PARAGUAÇU', 142, 196, 4, 6, 158, 178, 30, 30], ['POÇOS DE CALDAS', 174, 228, 0, 2, 190, 210, 105, 105], ['POUSO ALEGRE', 206, 260, 4, 6, 222, 242, 109, 110], ['FRANCA', 238, 292, 0, 2, 254, 274, 256, 220], ['SÃO PAULO', 270, 324, 4, 6, 286, 306, 314, 270], ['OLÍMPIA', 302, 356, 0, 2, 318, 338, 392, 330], ['UBERLÂNDIA', 334, 388, 4, 6, 350, 370, 486, 400]],
  // chão que já tem desenho próprio (prédios altos, parque, laranjais): ali não entra casa
  ocupado: [[290, 34, 299, 40], [309, 34, 320, 40], [356, 34, 365, 40], [321, 7, 338, 14], [303, 1, 317, 5], [341, 19, 351, 23]],
  blds: [
    { id: 'clube', x: 4, y: 2, label: 'Alfenas Tênis Clube' }, { id: 'piscina', x: 33, y: 2, label: 'Aula de natação' }, { id: 'musica', x: 59, y: 2, label: 'Aula de música' }, { id: 'lago', x: 84, y: 2, label: 'Pesqueiro' }, { id: 'ingles', x: 108, y: 2, label: 'Aula de inglês' },
    { id: 'voinha', x: 3, y: 11, label: 'Casa da Voinha' }, { id: 'bisavo', x: 7, y: 11, label: 'Casa da Bisa' }, { id: 'bar', x: 11, y: 11, label: 'Bar do Zé Soldado' }, { id: 'thamirez', x: 15, y: 11, label: 'Doce Sonho' },   // vizinhos, um colado no outro
    { id: 'consultorio', x: 31, y: 11, label: 'Consultório do Papaleco' }, { id: 'kadu', x: 85, y: 11, label: 'Casa da Dudinha' },
    { id: 'edilene', x: 8, y: 20, label: 'Coxinha da Rafa e Miguel' }, { id: 'academia', x: 108, y: 20, label: 'Academia do Tio Petrous' },
    { id: 'tia_te', x: 6, y: 29, label: 'Casa da Tia Tê' }, { id: 'distrib', x: 28, y: 29, label: 'Distribuidora do Edson' }, { id: 'casa', x: 51, y: 29, label: 'Nossa Casa' }, { id: 'rayssa', x: 56, y: 29, label: 'Casa do Benício e da Tia Rayssa' },
    { id: 'jhow', x: 11, y: 38, label: 'Casa dos Padrinhos' }, { id: 'casaedson', x: 33, y: 38, label: 'Casa do Tio Edson e da Tia Iraídes' }, { id: 'nany', x: 107, y: 38, label: 'Açaí Doce Sonho' }, { id: 'napoliana', x: 92, y: 29, label: 'Casa da Tia Napoliana' }, { id: 'casaamalia', x: 84, y: 20, label: 'Casa do Tio Matheus e da Tia Amália' },
    { id: 'decor', x: 9, y: 47, label: 'Iraídes Decor' }, { id: 'casapetrous', x: 32, y: 47, label: 'Casa do Tio Petrous e da Tia Estela' }, { id: 'pizzaria', x: 40, y: 38, label: 'Bacana Pizzaria' }, { id: 'museu', x: 63, y: 11, label: 'Museu da Memória' }, { id: 'cultura', x: 37, y: 20, label: 'Casa de Cultura' }, { id: 'feira', x: 79, y: 20, label: 'Feira Livre' }, { id: 'unifenas', x: 113, y: 29, label: 'Pirâmide da Unifenas' }, { id: 'zoo', x: 88, y: 47, label: 'Parque e Zoológico' }, { id: 'furnas', x: 125, y: 38, label: 'Lago de Furnas' }, { id: 'saopedro', x: 101, y: 47, label: 'Igreja São Pedro' }, { id: 'hospital', x: 108, y: 47, label: 'Hospital' },
    { id: 'agnaldo', x: 145, y: 38, label: 'Loja do Tio Agnaldo (Paraguaçu)' },
    { id: 'dede', x: 139, y: 29, label: 'Trilha do Tio Dedê' },
    { id: 'nana', x: 177, y: 2, label: 'Casa Naná e Silas (Poços de Caldas)' }, { id: 'simone', x: 217, y: 2, label: 'Casa da Tia Simone' },
    { id: 'pouso', x: 209, y: 38, label: 'Casa da Ana Alice e da Regiane (Pouso Alegre)' },
    { id: 'binho', x: 294, y: 56, label: 'Casa do Tio Binho e da Tia Carla' }, { id: 'vovosil', x: 377, y: 56, label: 'Casa da Vovó Sil e do Vovô Ivo' },
    // o ponto principal de cada cidade, onde o carro para
    { id: 'tur_paraguacu', x: 166, y: 47, label: 'Passear em Paraguaçu' }, { id: 'tur_pocos', x: 198, y: 11, label: 'Passear em Poços de Caldas' }, { id: 'tur_pouso', x: 230, y: 47, label: 'Passear em Pouso Alegre' },
    { id: 'tur_sp', x: 294, y: 47, label: 'Passear em São Paulo' }, { id: 'tur_franca', x: 262, y: 11, label: 'Passear em Franca' }, { id: 'laranjais', x: 326, y: 11, label: 'Thermas dos Laranjais (Olímpia)' }, { id: 'casaro', x: 281, y: 20, label: 'Casa da Tia Rô e do Tio Ju (Franca)' }, { id: 'tur_uber', x: 358, y: 47, label: 'Passear em Uberlândia' }
  ],
  // casas de enfeite, sem placa: [coluna, linha, parede, telhado]
  vizinhas: [[12, 2, '#e8f0e4', '#6a8a9a'], [40, 2, '#f8ecd4', '#7a8a5a'], [66, 2, '#fbe4e4', '#a86a6a'], [115, 2, '#fbeee0', '#5a7a9a'], [25, 11, '#fbeee0', '#a86a6a'], [40, 11, '#e4ecf6', '#5a7a9a'], [52, 11, '#f8ecd4', '#a8683c'], [78, 11, '#fbe4e4', '#6a8a9a'], [104, 11, '#f8ecd4', '#6a8a9a'], [112, 11, '#eef0f6', '#a86a6a'],
    [25, 20, '#eef0f6', '#7a8a5a'], [90, 20, '#e8f0e4', '#a8683c'], [13, 29, '#e4ecf6', '#7a6a9a'], [38, 29, '#fbeee0', '#6a8a9a'], [65, 29, '#e8f0e4', '#a86a6a'], [104, 29, '#fbe4e4', '#7a8a5a'], 
    [3, 38, '#fbeee0', '#5a7a9a'], [25, 38, '#e8f0e4', '#a86a6a'], [52, 38, '#eef0f6', '#6a8a9a'], [64, 38, '#f8ecd4', '#7a6a9a'], [78, 38, '#fbeee0', '#7a8a5a'], [90, 38, '#e4ecf6', '#a86a6a'], [40, 47, '#fbe4e4', '#7a8a5a'], [78, 47, '#e8f0e4', '#5a7a9a'], ],
  doors: [], arvores: [],
  park: { x: 80, y: 29, w: 9, h: 2, door: { x: 84, y: 30 } },
  praca: { x: 53, y: 19, w: 13, h: 3 },
  campo: { x: 52, y: 45, w: 14, h: 4 },
  // os outros pontos turísticos das cidades: [lugar, coluna, linha]
  marcos: [['aviao', 185, 38], ['teatro_pg', 145, 56], ['fonte', 198, 2], ['relogio', 177, 20], ['teleferico', 217, 20], ['cristo_pa', 249, 38], ['fonte_pa', 209, 56], ['mercadao_pa', 249, 56], ['relogiosol', 241, 2], ['pedrocao', 281, 2], ['sapato', 241, 20], ['ibira', 273, 38], ['mercadao', 273, 56], ['tubal', 337, 38], ['mercado', 337, 56], ['teatro', 377, 38]],
  vacas: [[124, 9], [127, 11], [124, 45], [124, 20], [150, 9], [160, 20], [150, 34], [168, 34], [232, 12], [297, 14], [366, 10], [378, 20], [200, 45], [264, 50], [328, 45]],
  rio: 132,   // o rio passa por baixo das estradas
  // onde não nasce árvore: [x, y, x, y]
  livres: [[7, 55, 87, 63], [120, 0, 134, 4], [119, 36, 131, 40], [130, 0, 135, 63], [137, 27, 143, 32], [232, 28, 240, 32], [194, 27, 224, 32], [160, 27, 186, 31], [230, 33, 250, 36], [262, 27, 282, 31], [355, 27, 385, 31], [290, 34, 299, 40], [309, 34, 320, 40], [356, 34, 365, 40], [321, 7, 338, 14], [303, 1, 317, 5], [341, 19, 351, 23]],
  blocked(x, y) {
    if (x < 0 || y < 0 || x >= this.fim || y >= FILA * this.filas) return true;
    if (this.doors.some(d => d.x === x && d.y === y)) return false;
    for (const b of this.blds) { const e = b.id === 'lago' ? 1 : 0; if (x >= b.x - e && x < b.x + 3 + e && y >= b.y - 1 && y < b.y + 2) return true; }
    if (this.vizinhas.some(v => x >= v[0] && x < v[0] + 3 && y >= v[1] - 1 && y < v[1] + 2)) return true;
    const p = this.park; if (x >= p.x && x < p.x + p.w && y >= p.y && y < p.y + p.h) return true;
    const m = this.praca; if (y >= m.y && y < m.y + 2 && x > m.x && x < m.x + 4) return true; if (y === m.y + 1 && x >= m.x + 6 && x < m.x + 9) return true;   // igreja e fonte da praça
    return this.arv.has(x + ',' + y);
  }
};
TOWN.blds.forEach(b => TOWN.doors.push({ id: b.id, x: b.x + 1, y: b.y + 1, label: b.label }));
// em cada cidade: a praça do centro e as casas espalhadas pelos quarteirões (o miolo fica livre para a praça)
TOWN.pracinhas = [];
(function povoar() {
  const paredes = ['#e8f0e4', '#f8ecd4', '#fbe4e4', '#fbeee0', '#e4ecf6', '#eef0f6'], telhados = ['#6a8a9a', '#7a8a5a', '#a86a6a', '#5a7a9a', '#a8683c', '#7a6a9a'];
  TOWN.areas.forEach(([, x0, x1, r0, r1, s1, s2], n) => {
    const meio = { x: s1 + 8, y: (r0 + 1) * 9 + 2 }; TOWN.pracinhas.push(meio); TOWN.livres.push([meio.x - 4, meio.y - 2, meio.x + 7, meio.y + 3]);
    [[x0, s1 - 2], [s1 + 3, s2 - 2], [s2 + 3, x1]].forEach(([a, b], col) => [r0, r0 + 1, r1].forEach((r, lin) => {
      if (col === 1 && lin === 1) return;
      const y = r * 9 + 2;
      for (let x = a + 1; x + 3 <= b + 1; x += 5) {
        if (TOWN.blds.some(d => d.y === y && x + 3 > d.x - 3 && x < d.x + 6) || TOWN.marcos.some(m => m[2] === y && x + 3 > m[1] - 3 && x < m[1] + 6)) continue;
        if (TOWN.ocupado.some(([u, v, p, q]) => x + 3 > u && x < p && y + 2 > v && y < q)) continue;
        const k = (x * 7 + y * 3 + n) % 6; if (k === 5) continue;
        TOWN.vizinhas.push([x, y, paredes[k], telhados[(x + y + n) % 6]]);
      }
    }));
  });
})();
TOWN.doors.push({ id: 'parque', x: TOWN.park.door.x, y: TOWN.park.door.y, label: 'Parquinho (Henry e Lívia)' });
const filaDe = d => Math.floor(d.y / FILA), meioAv = r => (FILA * r + 6) * 16;   // centro do asfalto da avenida r
// árvores: sorteadas sempre do mesmo jeito, longe de casas, ruas e calçadas
(function plantar() {
  TOWN.arv = new Set();
  const ruaEm = (x, y) => TOWN.ruas.some(([c, a, b]) => x >= c - 1 && x <= c + 2 && y >= a * FILA + 4 && y <= b * FILA + 7), P0 = TOWN.praca, K = TOWN.park;
  for (let y = 0; y < TOWN.h; y++) for (let x = 0; x < TOWN.w; x++) {
    const r = Math.floor(y / FILA), q = y - r * FILA, av = TOWN.avenidas[r], n = Math.abs((x * 73 + y * 151 + x * y * 29) % 97), roca = x > TOWN.fim || y >= FILA * TOWN.filas, G = TOWN.campo;
    if (av && x >= av[0] - 1 && x <= av[1] && q >= 4 && q <= 7) continue;
    if (ruaEm(x, y)) continue;
    if (TOWN.blds.some(b => { const g = b.id === 'lago' || b.x > TOWN.fim ? 3 : 1; return x >= b.x - g && x < b.x + 3 + g + (b.x > TOWN.fim ? 3 : 0) && y >= b.y - (b.id === 'lago' ? 1 : 2) && y <= b.y + 3; })) continue;
    if (TOWN.vizinhas.some(v => x >= v[0] - 1 && x < v[0] + 4 && y >= v[1] - 1 && y <= v[1] + 2)) continue;
    if (y >= P0.y - 1 && y <= P0.y + 3 && x >= P0.x - 1 && x <= P0.x + P0.w) continue;
    if (y >= K.y - 1 && y <= K.y + 3 && x >= K.x - 1 && x <= K.x + K.w) continue;
    if (x >= G.x - 1 && x <= G.x + G.w && y >= G.y - 1 && y <= G.y + G.h) continue;
    if (TOWN.livres.some(q => x >= q[0] && x <= q[2] && y >= q[1] && y <= q[3])) continue;
    if (TOWN.marcos.some(m => x >= m[1] - 2 && x <= m[1] + 5 && y >= m[2] - 2 && y <= m[2] + 3)) continue;
    if (TOWN.vacas.some(v => x >= v[0] - 1 && x <= v[0] + 2 && y >= v[1] - 1 && y <= v[1] + 2)) continue;
    if (n % (roca ? 6 : 5) === 0 && !TOWN.arv.has((x - 1) + ',' + y) && ![-1, 0, 1].some(d => TOWN.arv.has((x + d) + ',' + (y - 1)))) { TOWN.arvores.push([x, y, n]); TOWN.arv.add(x + ',' + y); }
  }
})();

// árvore redondinha em camadas, com a cor da estação; (x, y) é o pé do tronco. ipe: 0 comum, 1 florida
const COPAS = { verde: ['#1f5a44', '#4cae5c', '#84d468', '#2f8a50', '#c4f090'], outono1: ['#7a4420', '#d8843a', '#f0b05a', '#b8622a', '#ffd890'], outono2: ['#6a5a20', '#c8a83a', '#e8d060', '#a08428', '#fff0a0'], rosa: ['#8a3a6a', '#e878b0', '#f8a8cc', '#c85a94', '#ffd8ea'], amarelo: ['#8a6a18', '#f0c030', '#ffe068', '#d09a20', '#fff4b0'], inverno: ['#2a5a48', '#5a9a68', '#88b880', '#3f7a54', '#b8d8a8'] };
function copaDe(n) { const e = typeof estacao === 'function' ? estacao() : 'verao'; if (e === 'outono') return COPAS[n % 5 === 0 ? 'outono1' : n % 5 === 2 ? 'outono2' : 'verde']; if (e === 'inverno') return COPAS[n % 4 === 0 ? 'amarelo' : n % 7 === 1 ? 'rosa' : 'inverno']; if (e === 'primavera') return COPAS[n % 6 === 0 ? 'rosa' : 'verde']; return COPAS.verde; }
function arvoreGBA(c, x, y, n = Math.abs((x * 7 + y * 3) | 0)) {
  const [o, m, cl, som, luz] = copaDe(n);
  disc(c, x, y - 2, 9, 3, 'rgba(20,70,50,.28)'); R(c, x - 3, y - 7, 6, 6, '#7a4a30');
  [[-9, 11, 6], [-15, 9, 6], [-21, 6, 5]].forEach(([dy, rx, ry]) => { disc(c, x, y + dy, rx + 1, ry + 1, o); disc(c, x, y + dy, rx, ry, m); disc(c, x - 2, y + dy - 2, rx - 3, ry - 3, cl); for (let i = -rx + 3; i < rx - 2; i += 5) R(c, x + i, y + dy + ry - 3, 2, 2, som); });
  R(c, x - 3, y - 25, 3, 2, luz);
}
let _townCv = null, _townDe = '';
const esquecerCidade = () => { _townCv = null; };
function placaEstrada(c, x, y, t) {
  const w = Font.width(t) + 8;
  R(c, x + 8, y + 10, 3, 18, '#8a8a98'); R(c, x + w - 11, y + 10, 3, 18, '#8a8a98'); R(c, x - 1, y - 1, w + 2, 15, '#24243a'); R(c, x, y, w, 13, '#2a7a4a'); Font.draw(c, t, x + 4, y + 3, '#ffffff');
}
// campinho de futebol do bairro
function drawCampo(c) {
  const x = TOWN.campo.x * 16, y = TOWN.campo.y * 16, w = TOWN.campo.w * 16, h = TOWN.campo.h * 16 - 6;
  R(c, x - 1, y - 1, w + 2, h + 2, '#3f8f58'); for (let i = 0; i < w; i += 32) { R(c, x + i, y, 16, h, '#6ac068'); R(c, x + i + 16, y, 16, h, '#5cb25c'); }
  const l = '#f4fff0'; R(c, x + 4, y + 3, w - 8, 1, l); R(c, x + 4, y + h - 4, w - 8, 1, l); R(c, x + 4, y + 3, 1, h - 6, l); R(c, x + w - 5, y + 3, 1, h - 6, l); R(c, x + (w >> 1), y + 3, 1, h - 6, l); for (let a = 0; a < 40; a++) R(c, x + (w >> 1) + Math.round(Math.cos(a / 40 * 6.283) * 12), y + (h >> 1) + Math.round(Math.sin(a / 40 * 6.283) * 10), 1, 1, l);
  [[x + 4, 1], [x + w - 5, -1]].forEach(([gx, d]) => { R(c, Math.min(gx, gx + d * 18), y + 14, 19, 1, l); R(c, Math.min(gx, gx + d * 18), y + h - 15, 19, 1, l); R(c, gx + d * 18, y + 14, 1, h - 28, l); const a = d > 0 ? gx - 5 : gx; R(c, a, y + 18, 6, h - 36, 'rgba(255,255,255,.55)'); R(c, a, y + 17, 6, 2, '#ffffff'); R(c, a, y + h - 19, 6, 2, '#ffffff'); });
  disc(c, x + (w >> 1) + 22, y + (h >> 1) + 5, 3, 3, '#24243a'); disc(c, x + (w >> 1) + 22, y + (h >> 1) + 5, 2, 2, '#ffffff');
}
function drawPraca(c) {
  const x = TOWN.praca.x * 16, y = TOWN.praca.y * 16 - 14, w = TOWN.praca.w * 16, h = 62;
  R(c, x - 2, y - 2, w + 4, h + 4, '#b8ac90'); R(c, x, y, w, h, '#e8dcc0'); for (let j = 0; j < h; j += 8) for (let i = (j / 8 & 1) * 8; i < w; i += 16) R(c, x + i, y + j, 8, 8, '#dccdac');
  // a Matriz de Alfenas: amarela com detalhes vermelhos, duas torres com cúpula, relógio e cruz
  const ix = x + 16, iy = y + 48; R(c, ix + 10, iy - 34, 28, 35, '#24243a'); R(c, ix + 11, iy - 33, 26, 33, '#f2d488'); R(c, ix + 15, iy - 38, 18, 5, '#f2d488'); R(c, ix + 19, iy - 41, 10, 3, '#b8503a'); R(c, ix + 23, iy - 48, 2, 8, '#8a6a30'); R(c, ix + 21, iy - 46, 6, 2, '#8a6a30');
  [0, 34].forEach(a => { R(c, ix + a, iy - 46, 14, 47, '#24243a'); R(c, ix + a + 1, iy - 45, 12, 45, '#f6dc94'); R(c, ix + a + 1, iy - 45, 12, 2, '#b8503a'); R(c, ix + a + 1, iy - 27, 12, 2, '#b8503a'); R(c, ix + a + 4, iy - 40, 6, 9, '#b8503a'); R(c, ix + a + 4, iy - 17, 6, 9, '#b8503a'); disc(c, ix + a + 7, iy - 49, 6, 4, '#7a9a8a'); R(c, ix + a + 6, iy - 57, 2, 5, '#7a9a8a'); R(c, ix + a + 1, iy - 48, 12, 3, '#b8503a'); });
  disc(c, ix + 24, iy - 27, 4, 4, '#b8503a'); disc(c, ix + 24, iy - 27, 3, 3, '#ffffff'); R(c, ix + 24, iy - 29, 1, 3, '#24243a'); R(c, ix + 19, iy - 15, 10, 15, '#b8503a'); R(c, ix + 20, iy - 13, 8, 13, '#6a3a22');
  // fonte, bancos e canteiros
  const fx_ = x + 120, fy = y + 38; disc(c, fx_, fy, 24, 10, '#8a94a4'); disc(c, fx_, fy - 1, 22, 8, '#c8d0da'); disc(c, fx_, fy - 1, 19, 6, '#5ab4e8'); R(c, fx_ - 3, fy - 16, 7, 15, '#e8e4c8'); disc(c, fx_, fy - 10, 14, 4, '#4a9a6a'); disc(c, fx_, fy - 19, 9, 4, '#4a9a6a'); [['#e8c030', -7], ['#d8403a', -2], ['#3a6ac0', 3]].forEach(([k, a]) => R(c, fx_ + a, fy - 20, 5, 3, k)); [[-7, -12], [7, -12], [-9, -6], [9, -6]].forEach(([a, b]) => R(c, fx_ + a, fy + b, 1, 5, '#e8f8ff'));
  [[74, 52], [146, 52], [176, 22]].forEach(([a, b]) => { R(c, x + a, y + b - 5, 22, 2, '#c8955a'); R(c, x + a, y + b, 22, 3, '#a87a50'); [2, 18].forEach(k => R(c, x + a + k, y + b + 3, 2, 4, '#5a3a2a')); }); [[72, 6], [176, 44], [152, 8]].forEach(([a, b]) => { disc(c, x + a + 6, y + b + 3, 10, 5, '#4a9a5a'); florzinhas(c, x + a, y + b); });
  const ef = typeof enfeiteDaEpoca === 'function' && S ? enfeiteDaEpoca() : null;
  if (ef === 'natal' || ef === 'anonovo') drawPinheiro(c, x + 190, y + 58, 1.2);
  if (ef === 'junina' || ef === 'carnaval') for (let i = 0; i < 16; i++) { const px = x + 70 + i * 8, py = y + 4 + Math.round(Math.sin(i / 15 * Math.PI) * 6), k = ['#e84a5a', '#f8c830', '#3a8ae0', '#3ab070'][i % 4]; R(c, px, py, 8, 1, '#8a7a6a'); R(c, px + 1, py + 1, 5, 4, k); }
  const t = 'PRAÇA DE ALFENAS', tw = Font.width(t) + 4; R(c, x + 104 - (tw >> 1) - 1, y + h + 1, tw + 2, 11, '#24243a'); R(c, x + 104 - (tw >> 1), y + h + 2, tw, 9, '#fffaf0'); Font.draw(c, t, x + 106 - (tw >> 1), y + h + 3, '#303040');
}
// a praça no miolo de cada cidade: piso, bancos, canteiros e duas árvores
function pracaDoCentro(c, lot) {
  const x = (lot.x - 3) * 16, y = lot.y * 16 - 8, w = 9 * 16, h = 52;
  R(c, x - 2, y - 2, w + 4, h + 4, '#b8ac90'); R(c, x, y, w, h, '#e8dcc0'); for (let j = 0; j < h; j += 8) for (let i = (j / 8 & 1) * 8; i < w; i += 16) R(c, x + i, y + j, 8, Math.min(8, h - j), '#dccdac');
  [8, w - 30].forEach(a => { R(c, x + a, y + h - 12, 22, 2, '#c8955a'); R(c, x + a, y + h - 8, 22, 3, '#a87a50'); [2, 18].forEach(k => R(c, x + a + k, y + h - 5, 2, 4, '#5a3a2a')); });
  [[20, 10], [w - 20, 10]].forEach(([a, b]) => { arvoreGBA(c, x + a, y + b + 18); florzinhas(c, x + a - 8, y + b + 22); });
}
function drawPaisagem(c) {
  // cafezal ao sul de Alfenas e na beira da estrada, terra do café
  const cafe = (x0, x1, y0, n) => { for (let j = 0; j < n; j++) { const y = y0 * 16 + j * 19; R(c, x0 * 16, y + 8, (x1 - x0) * 16, 7, '#b88a5a'); for (let x = x0 * 16; x < x1 * 16; x += 13) { disc(c, x + 6, y + 6, 7, 6, '#1f5a44'); disc(c, x + 6, y + 5, 6, 5, '#3a8a4a'); disc(c, x + 4, y + 3, 3, 2, '#6ab85a'); R(c, x + 3 + (x + j) % 6, y + 7, 2, 2, '#e8404a'); } } };
  cafe(7, 87, FILA * TOWN.filas + 3, 6); cafe(160, 186, 28, 2); cafe(230, 250, 34, 1); cafe(262, 282, 28, 2);
  [[304, 4], [308, 4], [312, 4], [316, 4], [344, 22], [348, 22]].forEach(([x, y]) => laranjeira(c, x * 16, y * 16));   // os laranjais de Olímpia
  // girassóis no caminho de Uberlândia
  for (let j = 0; j < 4; j++) for (let x = 356 * 16 + (j & 1) * 6; x < 384 * 16; x += 13) { const y = 28 * 16 + j * 15; R(c, x + 4, y + 6, 2, 9, '#3f8f48'); R(c, x + 1, y + 10, 4, 2, '#4a9a5a'); disc(c, x + 5, y + 4, 5, 5, '#d8901c'); disc(c, x + 5, y + 4, 4, 4, '#f8d040'); disc(c, x + 5, y + 4, 2, 2, '#6a4028'); }
  // rio, que cruza as estradas por baixo da ponte
  for (let y = 0; y < TOWN.h * 16; y += 2) { const x = TOWN.rio * 16 + Math.round(Math.sin(y / 46) * 9); R(c, x - 2, y, 40, 2, '#d8c890'); R(c, x, y, 36, 2, '#4aa8dc'); if (y % 14 === 0) R(c, x + 6 + (y * 7) % 20, y, 7, 1, '#b8e4fa'); }
  // posto de gasolina, no meio da estrada comprida
  const gx = 234 * 16, gy = 29 * 16; R(c, gx, gy - 8, 74, 10, '#24243a'); R(c, gx + 1, gy - 7, 72, 8, '#e8404a'); R(c, gx + 1, gy - 2, 72, 2, '#ffffff'); [6, 64].forEach(a => R(c, gx + a, gy + 2, 4, 28, '#8a96a8')); [20, 42].forEach(a => { R(c, gx + a, gy + 12, 12, 19, '#24243a'); R(c, gx + a + 1, gy + 13, 10, 17, '#f8d040'); R(c, gx + a + 3, gy + 15, 6, 5, '#bfe4f8'); }); R(c, gx - 4, gy + 30, 84, 4, '#c8c8c8'); placa(c, gx + 13, gy - 8, 'POSTO');
  // serra de Poços de Caldas, com o bondinho
  const sx = 195, b = 32 * 16;   // a serra fica junto de Poços, antes da rodovia
  for (const [mx, w, h, cor] of [[sx, 130, 50, '#5a9a7a'], [sx + 10, 150, 70, '#4a8a6a'], [sx + 19, 120, 46, '#5a9a7a']]) for (let i = 0; i < h; i++) { const l = Math.round(w * (i + 3) / (h + 3)); R(c, mx * 16 - (l >> 1), b - h + i, l, 1, i < 5 ? '#a8d0b0' : i % 9 === 0 ? tom(cor, .92) : cor); }
  const cx = (sx + 2) * 16; for (let i = 0; i < 160; i++) R(c, cx + i, b - 40 - i * .2, 1, 1, '#383848'); [30, 110].forEach(a => { const y = b - 40 - a * .2; R(c, cx + a + 5, y, 1, 5, '#383848'); R(c, cx + a, y + 5, 11, 9, '#e84a4a'); R(c, cx + a + 2, y + 7, 7, 3, '#bfe4f8'); });
  // o Cristo de braços abertos, no alto da serra
  { const x = (sx + 10) * 16, y = b - 69; R(c, x - 5, y - 4, 11, 5, '#9a9aa8'); R(c, x - 5, y - 4, 11, 1, '#d0d0d8'); R(c, x - 2, y - 20, 5, 16, '#f6f6fa'); R(c, x + 2, y - 20, 1, 16, '#c8ccd8'); R(c, x - 11, y - 18, 23, 3, '#f6f6fa'); R(c, x - 11, y - 16, 23, 1, '#c8ccd8'); R(c, x - 2, y - 26, 5, 6, '#f6f6fa'); R(c, x + 2, y - 26, 1, 6, '#c8ccd8'); }
  // prédios: São Paulo (muitos) e Uberlândia
  const predio = (x, y, h, cor, w = 22) => { R(c, x, y - h, w, h, '#24243a'); R(c, x + 1, y - h + 1, w - 2, h - 1, cor); for (let j = y - h + 5; j < y - 6; j += 7) for (let i = 4; i < w - 5; i += 6) R(c, x + i, j, 3, 4, (i + j) % 5 ? '#ffe890' : '#5a86b0'); };
  [[0, 48, '#8a96b0'], [1.7, 72, '#77849e'], [3.4, 56, '#a0aac0'], [5.1, 84, '#6a7690']].forEach(([x, h, k]) => predio((291 + x) * 16, 38 * 16 + 30, h, k));   // São Paulo
  [[0, 62, '#8a96b0'], [1.7, 70, '#77849e'], [3.4, 50, '#a0aac0'], [5.1, 78, '#6a7690'], [6.8, 58, '#8a96b0'], [8.5, 42, '#77849e']].forEach(([x, h, k]) => predio((310 + x) * 16, 38 * 16 + 30, h, k));
  [[0, 42, '#c8d4e0'], [1.8, 34, '#e8c8a8'], [3.6, 48, '#b8d8d0']].forEach(([x, h, k]) => predio((357 + x) * 16, 38 * 16 + 30, h, k));   // Uberlândia
  // vaquinhas e porteira na estrada
  TOWN.vacas.forEach(([tx, ty]) => { const x = tx * 16, y = ty * 16; R(c, x, y, 18, 8, '#fff'); R(c, x + 4, y + 2, 5, 4, '#24242c'); R(c, x + 15, y - 4, 8, 7, '#fff'); R(c, x + 21, y - 2, 3, 3, '#f8b0b8'); [1, 6, 11, 15].forEach(a => R(c, x + a, y + 8, 2, 3, '#24242c')); });
}
function townBackground() {
  const de = (typeof estacao === 'function' ? estacao() : '') + (S && typeof enfeiteDaEpoca === 'function' ? enfeiteDaEpoca() : '');
  if (_townCv && _townDe === de) return _townCv;
  const WW = TOWN.w * 16, HH = TOWN.h * 16, cv = document.createElement('canvas'); cv.width = WW; cv.height = HH;
  const c = cv.getContext('2d', { willReadFrequently: true }), inv = de.startsWith('inverno'), out = de.startsWith('outono');
  R(c, 0, 0, WW, HH, inv ? '#a8c890' : out ? '#a4cc8c' : '#7ecf9c');
  for (let y = 0; y < HH; y += 8) for (let x = 0; x < WW; x += 8) { const h = (x * 7 + y * 13 + (x * y >> 5)) % 23; if (h < 3) R(c, x + h, y + 3, 2, 1, inv ? '#bcd6a0' : out ? '#c8d890' : '#96dcae'); }
  const tufo = (x, y) => { [[0, 2, 4], [3, 0, 6], [6, 2, 4]].forEach(([dx, dy, h]) => { R(c, x + dx, y + dy, 2, h, '#3f9c6c'); R(c, x + dx, y + dy, 1, 2, '#66bc88'); }); };
  for (let ty = 0; ty < TOWN.h; ty++) for (let tx = 0; tx < TOWN.w; tx++) { const n = Math.abs((tx * 37 + ty * 91 + tx * ty * 13) % 89), x = tx * 16 + n % 8, y = ty * 16 + n % 7; if (n % 13 === 1) tufo(x, y); else if (n % 29 === 3) { const k = ['#f68ab4', '#ffffff', '#f8d95e'][n % 3]; R(c, x + 1, y, 2, 4, k); R(c, x, y + 1, 4, 2, k); R(c, x + 1, y + 1, 2, 2, '#e8a020'); } else if (out && n % 11 === 2) { R(c, x, y, 3, 2, '#d8843a'); R(c, x + 6, y + 5, 2, 2, '#e8b04a'); } }
  drawPaisagem(c);
  // ruas: calçada, asfalto, faixa amarela e faixa de pedestre
  const asf = '#6a6e7a', guia = '#d8d8d0', calc = '#d6cdb8';
  const trechos = r => (r < TOWN.filas ? [[TOWN.avenidas[r][0], Math.min(TOWN.avenidas[r][1], TOWN.fim)]] : []).concat(TOWN.areas.filter(q => r >= q[3] && r <= q[4]).map(q => [q[1], q[2]]));
  TOWN.avenidas.forEach((_, r) => { const y = meioAv(r); trechos(r).forEach(([a, f]) => { R(c, a * 16, y - 24, (f - a) * 16, 10, calc); R(c, a * 16, y + 14, (f - a) * 16, 8, calc); for (let x = a * 16; x < f * 16; x += 12) { R(c, x, y - 24, 1, 10, '#c4b99f'); R(c, x, y + 14, 1, 8, '#c4b99f'); } }); });
  TOWN.ruas.slice(0, 4).concat(TOWN.areas.flatMap(q => [[q[5], q[3], q[4]], [q[6], q[3], q[4]]])).forEach(([t, a, b]) => { const x = t * 16 + 16, y0 = meioAv(a), h = meioAv(b) - y0; R(c, x - 22, y0, 44, h, calc); for (let y = y0; y < y0 + h; y += 12) R(c, x - 22, y, 44, 1, '#c4b99f'); });
  TOWN.avenidas.forEach(([a, b], r) => R(c, a * 16, meioAv(r) - 14, (b - a) * 16, 28, guia)); TOWN.ruas.forEach(([t, a, b]) => R(c, t * 16 + 2, meioAv(a) - 14, 28, meioAv(b) - meioAv(a) + 28, guia));
  TOWN.avenidas.forEach(([a, b], r) => R(c, a * 16, meioAv(r) - 12, (b - a) * 16, 24, asf)); TOWN.ruas.forEach(([t, a, b]) => R(c, t * 16 + 4, meioAv(a) - 12, 24, meioAv(b) - meioAv(a) + 24, asf));
  const cruza = x => TOWN.ruas.some(([t]) => x > t * 16 - 22 && x < t * 16 + 42);
  TOWN.avenidas.forEach(([a, b], r) => { for (let x = a * 16 + 6; x < b * 16; x += 22) if (!TOWN.ruas.some(([t, i, j]) => r >= i && r <= j && x > t * 16 - 22 && x < t * 16 + 42)) R(c, x, meioAv(r) - 1, 11, 2, '#f8d95e'); });
  TOWN.ruas.forEach(([t, a, b]) => { for (let y = meioAv(a) + 30; y < meioAv(b) - 34; y += 22) R(c, t * 16 + 15, y, 2, 11, '#f8d95e'); for (let r = a; r <= b && (a === 0 || a === 4); r++) [-26, 34].forEach(d => { for (let i = 0; i < 6; i++) R(c, t * 16 + d, meioAv(r) - 11 + i * 4, 8, 2, '#f4f4f0'); }); });
  TOWN.pracinhas.forEach(p => pracaDoCentro(c, p));
  // caminho da porta até a calçada, postes e lixeirinhas
  TOWN.blds.concat(TOWN.vizinhas.map(v => ({ x: v[0], y: v[1] }))).forEach(b => { if (b.id !== 'lago' && b.id !== 'clube') R(c, b.x * 16 + 17, b.y * 16 + 32, 14, b.x > TOWN.fim ? 20 : 10, '#ecdc9c'); });
  for (let r = 0; r < TOWN.avenidas.length; r++) for (const [a0, f] of trechos(r)) for (let x = a0 * 16 + 40; x < f * 16; x += 118) { if (cruza(x)) continue; const y = meioAv(r) + 20; R(c, x, y - 26, 2, 26, '#4a5060'); R(c, x - 5, y - 27, 9, 2, '#4a5060'); R(c, x - 6, y - 25, 4, 3, '#ffe890'); }
  // guarda-corpo das pontes
  TOWN.avenidas.forEach(([a, b], r) => { if (a < TOWN.rio && b > TOWN.rio) [-17, 14].forEach(d => { R(c, TOWN.rio * 16 - 14, meioAv(r) + d, 64, 3, '#8a94a4'); for (let i = 0; i < 9; i++) R(c, TOWN.rio * 16 - 14 + i * 8, meioAv(r) + d - 3, 2, 5, '#c8d0da'); }); });
  drawPraca(c); drawCampo(c);
  TOWN.vizinhas.forEach(([x, y, p, t]) => { casaBase(c, x * 16, y * 16, p, t); florzinhas(c, x * 16 + 34, y * 16 + 28); });
  TOWN.arvores.forEach(([x, y, n]) => arvoreGBA(c, x * 16 + 8, y * 16 + 14, n));
  TOWN.blds.forEach(b => PREDIOS[b.id](c, b.x * 16, b.y * 16));
  drawParque(c);
  if (typeof drawCidades === 'function') drawCidades(c);
  placaEstrada(c, TOWN.fim * 16 + 16, 40, 'ALFENAS');
  TOWN.areas.forEach(([nome, x0, , r0]) => placaEstrada(c, (x0 - 6) * 16 + (nome.length > 12 ? -8 : 8), ((r0 + 1) * 9 + 2) * 16 + 8, nome));   // a placa na entrada de cada cidade
  _townCv = cv; _townDe = de; return cv;
}

// ---------- caminhos do carro ----------
// da porta desce até a avenida, segue pelas ruas de menor distância e sobe até a porta do destino
function caminho(id) {
  const casa = TOWN.doors.find(d => d.id === 'casa'), alvo = TOWN.doors.find(d => d.id === id); if (!casa || !alvo) return null;
  const px = d => d.x * 16 + 8, a0 = filaDe(casa), a1 = filaDe(alvo), nos = [[px(casa), a0], [px(alvo), a1]];
  TOWN.ruas.forEach(([t, a, b]) => { for (let r = a; r <= b; r++) nos.push([t * 16 + 16, r]); });
  const dist = nos.map(() => 1e9), de = [], feitos = new Set(); dist[0] = 0;
  while (feitos.size < nos.length) {
    let u = -1; nos.forEach((_, i) => { if (!feitos.has(i) && (u < 0 || dist[i] < dist[u])) u = i; }); if (u === 1 || dist[u] >= 1e9) break; feitos.add(u);
    nos.forEach(([x, r], i) => { const [x0, r0] = nos[u]; let w = 1e9; const av = TOWN.avenidas[r]; if (r === r0 && Math.min(x, x0) >= av[0] * 16 && Math.max(x, x0) <= av[1] * 16) w = Math.abs(x - x0) * (r !== 3 && Math.max(x, x0) > TOWN.fim * 16 ? 1.05 : 1); else if (x === x0 && TOWN.ruas.some(([t, a, b]) => t * 16 + 16 === x && r >= a && r <= b && r0 >= a && r0 <= b)) w = Math.abs(r - r0) * FILA * 16; if (w < 1e9 && dist[u] + w < dist[i]) { dist[i] = dist[u] + w; de[i] = u; } });
  }
  const volta = []; for (let i = 1; i !== undefined; i = de[i]) volta.push(nos[i]);
  const porta = d => d.y * 16 + 16;
  return [[px(casa), porta(casa)]].concat(volta.reverse().map(([x, r]) => [x, meioAv(r)]), [[px(alvo), porta(alvo)]]);
}
// mapinha: a região inteira num quadro pequeno (um ponto a cada dois quadros da cidade)
const MINI = { x: 4, w: (TOWN.w >> 1) + 4, h: 36 }, miniY = () => -EX + 4, temMini = () => EX >= 44;
function drawMapinha(c, aqui, alvo) {
  if (!temMini()) return; const X = MINI.x + 2, Y = miniY() + 2, m = v => Math.round(v / 32);
  R(c, MINI.x, miniY(), MINI.w, MINI.h, '#24243a'); R(c, X - 1, Y - 1, MINI.w - 2, MINI.h - 2, '#ffffff'); R(c, X, Y, TOWN.w >> 1, 32, '#8ed49c'); R(c, X, Y, TOWN.fim >> 1, TOWN.filas * FILA >> 1, '#b4e4b4'); TOWN.areas.forEach(([, a, b, r0, r1]) => R(c, X + (a >> 1), Y + (r0 * FILA >> 1), (b - a) >> 1, (r1 - r0 + 1) * FILA >> 1, '#b4e4b4')); R(c, X + (TOWN.rio >> 1), Y, 2, 32, '#4aa8dc');
  TOWN.avenidas.forEach(([a, b], r) => R(c, X + (a >> 1), Y + m(meioAv(r)), (b - a) >> 1, 1, '#5a5e6a')); TOWN.ruas.forEach(([t, a, b]) => R(c, X + (t >> 1), Y + m(meioAv(a)), 1, m(meioAv(b)) - m(meioAv(a)) + 1, '#5a5e6a'));
  TOWN.doors.forEach(d => R(c, X + (d.x >> 1) - 1, Y + (d.y >> 1) - 1, 2, 2, d.id === 'casa' ? '#e8303a' : '#3a4a9a'));
  if (alvo && (T >> 4) & 1) { R(c, X + m(alvo[0]) - 2, Y + m(alvo[1]) - 2, 5, 5, '#ffffff'); R(c, X + m(alvo[0]) - 1, Y + m(alvo[1]) - 1, 3, 3, '#ff2a5a'); }
  if (aqui) { R(c, X + m(aqui[0]) - 2, Y + m(aqui[1]) - 1, 5, 3, '#24243a'); R(c, X + m(aqui[0]) - 1, Y + m(aqui[1]), 3, 1, '#f8d95e'); }
}
const camDoMapa = x => Math.max(0, Math.min(TOWN.w * 16 - W, x - 120));
// altura da câmera: 'fundo' é onde acaba a parte visível (160 a pé, 112 com a caixa de texto do carro)
const camYDe = (y, fundo) => Math.round(clamp(y - (fundo - EX) / 2, EX, TOWN.h * 16 - fundo));
