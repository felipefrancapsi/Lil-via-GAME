'use strict';
// ===== A cidade: quarteirões com avenidas (de lado) e ruas (de cima para baixo). Cada fileira tem 9 quadros de altura =====
// fileira r: quadros 9r e 9r+1 = jardim, 9r+2 e 9r+3 = casas, 9r+4 = calçada, 9r+5 e 9r+6 = avenida, 9r+7 e 9r+8 = verde
const FILA = 9;
const TOWN = {
  w: 996, h: 64, fim: 120, filas: 6,   // até a coluna 'fim' é Alfenas (seis avenidas); depois são as estradas: só de carro
  ruas: [[20, 0, 5], [46, 0, 5], [72, 0, 5], [98, 0, 5], [158, 3, 6], [178, 4, 6], [190, 0, 3], [210, 0, 2], [222, 3, 6], [242, 4, 6], [254, 0, 3], [274, 0, 2], [286, 3, 6], [306, 4, 6], [318, 0, 3], [338, 0, 2], [350, 3, 6], [370, 4, 6], [402, 0, 3], [422, 0, 2], [464, 0, 2], [484, 0, 2], [464, 4, 6], [484, 4, 6], [524, 0, 2], [544, 0, 2], [524, 4, 6], [544, 4, 6], [584, 0, 2], [604, 0, 2], [584, 4, 6], [604, 4, 6], [644, 0, 2], [664, 0, 2], [704, 0, 2], [724, 0, 2], [764, 0, 2], [784, 0, 2], [824, 0, 2], [844, 0, 2], [884, 0, 2], [904, 0, 2], [944, 0, 2], [964, 0, 2], [644, 4, 6], [664, 4, 6], [704, 4, 6], [724, 4, 6], [764, 4, 6], [784, 4, 6], [824, 4, 6], [844, 4, 6], [884, 4, 6], [904, 4, 6], [944, 4, 6], [964, 4, 6], [404, 4, 6], [424, 4, 6], [148, 0, 2], [164, 0, 2]],   // [coluna, da avenida, até a avenida]
  avenidas: [[0, 994], [0, 994], [0, 994], [0, 994], [0, 994], [0, 994], [142, 994]],   // começo e fim de cada avenida, em quadros
  // as cidades vizinhas, cada uma um bairro, da mais perto para a mais longe de Alfenas (distância por estrada de verdade):
  // [nome, da coluna, até a coluna, da avenida, até a avenida, rua 1, rua 2, km, minutos de viagem]
  areas: [['PARAGUAÇU', 142, 196, 4, 6, 158, 178, 30, 30], ['POÇOS DE CALDAS', 174, 228, 0, 2, 190, 210, 105, 105], ['POUSO ALEGRE', 206, 260, 4, 6, 222, 242, 109, 110], ['FRANCA', 238, 292, 0, 2, 254, 274, 256, 220], ['SÃO PAULO', 270, 324, 4, 6, 286, 306, 314, 270], ['OLÍMPIA', 302, 356, 0, 2, 318, 338, 392, 330], ['UBERLÂNDIA', 334, 388, 4, 6, 350, 370, 486, 400], ['VARGINHA', 386, 440, 0, 2, 402, 422, 82, 75]],
  // os outros bairros das cidades grandes, depois de Varginha no desenho; de carro, passa-se de um para o outro pela avenida
  // [cidade, bairro, da coluna, até a coluna, da avenida, até a avenida, rua 1, rua 2]
  bairros: [['SÃO PAULO', 'LIBERDADE', 448, 502, 4, 6, 464, 484], ['SÃO PAULO', 'LUZ', 508, 562, 4, 6, 524, 544], ['UBERLÂNDIA', 'FUNDINHO', 568, 622, 4, 6, 584, 604], ['UBERLÂNDIA', 'SANTA MÔNICA', 568, 622, 0, 2, 584, 604], ['POÇOS DE CALDAS', 'BORTOLAN', 448, 502, 0, 2, 464, 484], ['POUSO ALEGRE', 'JARDIM OLÍMPICO', 508, 562, 0, 2, 524, 544], ['PARAGUAÇU', 'ZONA RURAL', 628, 682, 0, 2, 644, 664], ['VARGINHA', 'JARDIM PETRÓPOLIS', 688, 742, 0, 2, 704, 724], ['POÇOS DE CALDAS', 'SERRA', 748, 802, 0, 2, 764, 784], ['POUSO ALEGRE', 'SÃO JOÃO', 808, 862, 0, 2, 824, 844], ['POUSO ALEGRE', 'PRIMAVERA', 868, 922, 0, 2, 884, 904], ['POUSO ALEGRE', 'SANTA EDWIGES', 928, 982, 0, 2, 944, 964], ['FRANCA', 'ESTAÇÃO', 628, 682, 4, 6, 644, 664], ['FRANCA', 'CITY PETRÓPOLIS', 688, 742, 4, 6, 704, 724], ['OLÍMPIA', 'PATRIMÔNIO', 748, 802, 4, 6, 764, 784], ['OLÍMPIA', 'AURORA', 808, 862, 4, 6, 824, 844], ['SÃO PAULO', 'IPIRANGA', 868, 922, 4, 6, 884, 904], ['UBERLÂNDIA', 'JARAGUÁ', 928, 982, 4, 6, 944, 964], ['UBERLÂNDIA', 'JARDIM AMÉRICA', 388, 442, 4, 6, 404, 424], ['SÃO PAULO', 'MORUMBI', 142, 172, 0, 2, 148, 164]],
  // chão que já tem desenho próprio (prédios altos, parque, laranjais): ali não entra casa
  ocupado: [[290, 34, 299, 40], [309, 34, 320, 40], [356, 34, 365, 40], [321, 7, 338, 14], [303, 1, 317, 5], [341, 19, 351, 23], [114, 25, 131, 32], [136, 34, 145, 40], [213, 0, 223, 4], [375, 55, 381, 58], [205, 10, 209, 13]],
  blds: [
    { id: 'clube', x: 39, y: 2, label: 'Alfenas Tênis Clube' }, { id: 'piscina', x: 33, y: 2, label: 'Aula de natação' }, { id: 'cemiterio', x: 52, y: 2, label: 'Cemitério de Alfenas' }, { id: 'musica', x: 59, y: 2, label: 'Aula de música' }, { id: 'lago', x: 84, y: 2, label: 'Pesqueiro' }, { id: 'ingles', x: 108, y: 2, label: 'Aula de inglês' },
    { id: 'voinha', x: 6, y: 11, label: 'Casa da Voinha' }, { id: 'bisavo', x: 11, y: 11, label: 'Casa da Bisa' }, { id: 'bar', x: 15, y: 11, label: 'Bar do Zé Soldado' }, { id: 'thamirez', x: 1, y: 11, label: 'Doce Sonho' },   // vizinhos, um colado no outro
    { id: 'estudio', x: 31, y: 11, label: 'Estúdio do Papaleco' }, { id: 'nilson', x: 67, y: 29, label: 'Casa do Tio Nilson e da Tia Fran' }, { id: 'casa_henry', x: 63, y: 29, label: 'Casa do Henry' }, { id: 'casa_livia', x: 51, y: 29, label: 'Casa da Lívia' }, { id: 'consultorio', x: 49, y: 20, label: 'Consultório do Papaleco' }, { id: 'teatro_alf', x: 68, y: 11, label: 'Teatro Municipal de Alfenas' }, { id: 'dentista', x: 67, y: 20, label: 'Consultório da Tia Jessikinha' }, { id: 'es_alfenense', x: 14, y: 2, label: 'Estádio do Alfenense' }, { id: 'kadu', x: 85, y: 11, label: 'Casa da Dudinha' },
    { id: 'edilene', x: 11, y: 47, label: 'Coxinha da Rafa e Miguel' }, { id: 'academia', x: 108, y: 20, label: 'Academia do Tio Petrous' },
    { id: 'tia_te', x: 6, y: 29, label: 'Casa da Tia Tê' }, { id: 'distrib', x: 25, y: 11, label: 'Distribuidora do Edson' }, { id: 'casa', x: 55, y: 29, label: 'Nossa Casa' }, { id: 'rayssa', x: 59, y: 29, label: 'Casa do Benício e da Tia Rayssa' },
    { id: 'jhow', x: 11, y: 38, label: 'Casa dos Padrinhos' }, { id: 'casaedson', x: 33, y: 38, label: 'Casa do Tio Edson e da Tia Iraídes' }, { id: 'nany', x: 107, y: 38, label: 'Açaí Doce Sonho' }, { id: 'napoliana', x: 92, y: 29, label: 'Casa da Tia Napoliana' }, { id: 'casaamalia', x: 33, y: 29, label: 'Casa do Tio Matheus e da Tia Amália' },
    { id: 'saofrancisco', x: 1, y: 47, label: 'Igreja de São Francisco' }, { id: 'futsal', x: 6, y: 47, label: 'Quadra do Pinheirinho' }, { id: 'decor', x: 26, y: 47, label: 'Iraídes Decor' }, { id: 'casapetrous', x: 32, y: 47, label: 'Casa do Tio Petrous e da Tia Estela' }, { id: 'pizzaria', x: 40, y: 38, label: 'Bacana Pizzaria' }, { id: 'museu', x: 63, y: 11, label: 'Museu da Memória' }, { id: 'cultura', x: 37, y: 20, label: 'Casa de Cultura' }, { id: 'feira', x: 61, y: 20, label: 'Feira Livre' }, { id: 'unifenas', x: 121, y: 29, label: 'Unifenas' }, { id: 'campo', x: 58, y: 47, label: 'Campo do América' }, { id: 'zoo', x: 136, y: 29, label: 'Parque e Zoológico' }, { id: 'furnas', x: 120, y: 38, label: 'Lago de Furnas' }, { id: 'saopedro', x: 75, y: 29, label: 'Igreja São Pedro' }, { id: 'hospital', x: 108, y: 47, label: 'Hospital' },
    { id: 'agnaldo', x: 145, y: 38, label: 'Loja do Tio Agnaldo (Paraguaçu)' },
    { id: 'dede', x: 137, y: 38, label: 'Trilha do Tio Dedê' },
    { id: 'nana', x: 177, y: 2, label: 'Casa Naná e Silas (Poços de Caldas)' }, { id: 'simone', x: 186, y: 11, label: 'Casa da Tia Simone' },
    { id: 'pouso', x: 209, y: 38, label: 'Casa da Ana Alice e da Regiane (Pouso Alegre)' },
    { id: 'binho', x: 294, y: 56, label: 'Casa do Tio Binho e da Tia Carla' }, { id: 'vovosil', x: 375, y: 56, label: 'Casa da Vovó Sil e do Vovô Ivo' },
    // o ponto principal de cada cidade, onde o carro para
    { id: 'tur_paraguacu', x: 166, y: 47, label: 'Passear em Paraguaçu' }, { id: 'tur_pocos', x: 198, y: 11, label: 'Passear em Poços de Caldas' }, { id: 'tur_pouso', x: 230, y: 47, label: 'Passear em Pouso Alegre' },
    { id: 'tur_varginha', x: 410, y: 11, label: 'Passear em Varginha' },
    { id: 'tur_sp', x: 294, y: 47, label: 'Passear em São Paulo' }, { id: 'tur_franca', x: 262, y: 11, label: 'Passear em Franca' }, { id: 'laranjais', x: 326, y: 11, label: 'Thermas dos Laranjais (Olímpia)' }, { id: 'cemiterio_fr', x: 262, y: 20, label: 'Cemitério de Franca' }, { id: 'casaro', x: 281, y: 20, label: 'Casa da Tia Rô e do Tio Ju (Franca)' }, { id: 'pedrocao', x: 281, y: 2, label: 'Ginásio Pedrocão (Franca)' }, { id: 'tur_uber', x: 358, y: 47, label: 'Passear em Uberlândia' }
  ],
  // as prefeituras, só de enfeite: [cidade, coluna, linha, largura em pixels] (o desenho está em prefeituras.js)
  prefeituras: [['alfenas', 53, 20, 80], ['paraguacu', 161, 38, 80], ['pocos', 204, 11, 80], ['pouso', 235, 47, 88], ['franca', 267, 11, 90], ['sp', 299, 38, 64], ['olimpia', 309, 11, 80], ['uber', 353, 56, 104], ['varginha', 428, 20, 96]],
  // casas de enfeite, sem placa: [coluna, linha, parede, telhado]
  vizinhas: [[4, 2, '#f8ecd4', '#7a8a5a'], [66, 2, '#fbe4e4', '#a86a6a'], [115, 2, '#fbeee0', '#5a7a9a'], [28, 29, '#fbeee0', '#a86a6a'], [40, 11, '#e4ecf6', '#5a7a9a'],  [78, 11, '#fbe4e4', '#6a8a9a'], [104, 11, '#f8ecd4', '#6a8a9a'], [112, 11, '#eef0f6', '#a86a6a'],
    [77, 20, '#e8f0e4', '#a8683c'], [13, 29, '#e4ecf6', '#7a6a9a'], [37, 29, '#fbeee0', '#6a8a9a'], [41, 29, '#f8ecd4', '#7a6a9a'], [52, 11, '#eef0f6', '#7a8a5a'], [101, 47, '#e4ecf6', '#a86a6a'], [104, 29, '#fbe4e4', '#7a8a5a'], 
    [3, 38, '#fbeee0', '#5a7a9a'], [25, 38, '#e8f0e4', '#a86a6a'], [52, 38, '#eef0f6', '#6a8a9a'], [64, 38, '#f8ecd4', '#7a6a9a'], [78, 38, '#fbeee0', '#7a8a5a'], [90, 38, '#e4ecf6', '#a86a6a'], [40, 47, '#fbe4e4', '#7a8a5a'], [78, 47, '#e8f0e4', '#5a7a9a'], ],
  doors: [], arvores: [],
  park: { x: 80, y: 29, w: 9, h: 2, door: { x: 84, y: 30 } },
  praca: { x: 83, y: 19, w: 13, h: 3 },
  campo: { x: 52, y: 45, w: 14, h: 4 },
  // os outros pontos turísticos das cidades: [lugar, coluna, linha]
  marcos: [['aviao', 185, 38], ['teatro_pg', 145, 56], ['relogio', 177, 20], ['fonte_pa', 209, 56], ['mercadao_pa', 249, 56], ['relogiosol', 241, 2], ['sapato', 241, 20], ['ibira', 273, 38], ['tubal', 337, 38], ['mercado', 337, 56], ['teatro', 377, 38],
    // o comércio de cada cidade (desenho e falas em lojas.js)
    ['pad_alf', 42, 20], ['pos_alf', 76, 2], ['rou_alf', 24, 20], ['mus_alf', 33, 20],
    ['pad_pg', 171, 47], ['pos_pg', 170, 38], ['rou_pg', 182, 47], ['mus_pg', 152, 47],
    ['pad_pc', 193, 11], ['pos_pc', 214, 20], ['rou_pc', 214, 11], ['mus_pc', 193, 20],
    ['pad_pa', 225, 47], ['pos_pa', 232, 56], ['rou_pa', 246, 47], ['mus_pa', 225, 38],
    ['pad_fr', 257, 11], ['pos_fr', 282, 11], ['rou_fr', 278, 20], ['mus_fr', 257, 20],
    ['pad_sp', 289, 47], ['pos_sp', 310, 47], ['rou_sp', 301, 47], ['mus_sp', 289, 56],
    ['pad_ol', 342, 11], ['pos_ol', 310, 20], ['rou_ol', 323, 20], ['mus_ol', 347, 2],
    ['pad_ub', 353, 47], ['pos_ub', 364, 56], ['rou_ub', 363, 47], ['mus_ub', 340, 47],
    ['baraviao', 181, 38],
    // os bairros (bairros.js)
    ['lib_torii', 450, 38], ['lib_lamen', 456, 47], ['lib_jardim', 470, 38], ['lib_loja', 490, 38], ['lib_feira', 493, 47],
    ['luz_estacao', 510, 38], ['luz_cantina', 516, 47], ['luz_pina', 530, 38], ['luz_teatro', 550, 38], ['luz_bazar', 553, 47],
    ['fd_praca', 570, 38], ['fd_cafe', 576, 47], ['fd_museu', 590, 38], ['fd_casa', 610, 38], ['fd_atelie', 613, 47],
    ['sm_ufu', 570, 2], ['sm_espeto', 576, 11], ['sm_dica', 590, 2], ['sm_sebo', 610, 2], ['sm_pamonha', 613, 11],
    ['bt_represa', 450, 2], ['bt_truta', 456, 11], ['bt_veu', 470, 2], ['bt_cristal', 490, 2], ['bt_doce', 493, 11],
    ['jo_manduzao', 510, 2], ['jo_pastel', 516, 11], ['jo_praca', 530, 2], ['jo_loja', 550, 2],
    // os pontos turísticos nos bairros de verdade de cada cidade (os desenhos estão em pontos.js e cidades.js)
    ['pg_fazenda', 630, 2], ['pg_horto', 650, 2], ['pg_levatapas', 670, 2], ['vg_zoo', 710, 2], ['teleferico', 750, 2], ['pc_recanto', 770, 2], ['fonte', 790, 2], ['pc_pedra', 750, 20], ['cristo_pa', 830, 2], ['pa_museu', 890, 2], ['pa_horto', 950, 2], ['fr_estacao', 630, 38], ['fr_parque', 650, 38], ['fr_teatro', 670, 38], ['fr_zoo', 710, 38], ['ol_matriz', 750, 38], ['ol_sacra', 770, 38], ['ol_santuario', 790, 38], ['ol_estacao', 750, 56], ['ol_folclore', 770, 56], ['ol_praca', 790, 56], ['ol_cera', 810, 38], ['ol_gelo', 830, 38], ['ol_dinos', 850, 38], ['ol_hotbeach', 810, 56], ['sp_ipiranga', 870, 38], ['sp_monumento', 890, 38], ['ub_espirito', 950, 38], ['ub_siqui', 410, 38],
    // Varginha, a terra do ET (varginha.js e cidades.js)
    ['memorial_et', 389, 2], ['museu_vg', 395, 2], ['praca_et', 428, 11], ['shopping', 412, 20],
    ['pad_vg', 409, 2], ['pos_vg', 431, 2], ['rou_vg', 390, 11], ['mus_vg', 396, 11]],
  vacas: [[124, 9], [127, 11], [124, 45], [124, 20], [318, 9], [320, 18], [150, 29], [210, 30], [618, 18], [621, 9], [802, 9], [803, 18], [259, 45], [383, 54], [660, 45]],
  rio: 132,   // o rio passa por baixo das estradas
  // onde não nasce árvore: [x, y, x, y]
  livres: [[350, 28, 358, 32], [273, 27, 305, 32], [163, 27, 189, 31], [649, 27, 666, 31], [690, 27, 719, 31], [7, 55, 87, 63], [120, 0, 134, 4], [119, 36, 131, 40], [130, 0, 135, 63], [137, 27, 143, 32], [290, 34, 299, 40], [309, 34, 320, 40], [356, 34, 365, 40], [321, 7, 338, 14], [303, 1, 317, 5], [341, 19, 351, 23], [113, 23, 132, 32], [135, 33, 145, 41], [212, 0, 224, 4]],
  blocked(x, y) {
    if (x < 0 || y < 0 || x >= this.fim || y >= FILA * this.filas) return true;
    if (this.doors.some(d => d.x === x && d.y === y)) return false;
    for (const b of this.blds) { const e = b.id === 'lago' ? 1 : 0; if (x >= b.x - e && x < b.x + 3 + e && y >= b.y - 1 && y < b.y + 2) return true; }
    if (this.prefeituras.some(([, u, v, w]) => x >= u && x < u + Math.ceil(w / 16) && y >= v - 1 && y < v + 2)) return true;
    if (this.vizinhas.some(v => x >= v[0] && x < v[0] + 3 && y >= v[1] - 1 && y < v[1] + 2)) return true;
    const p = this.park; if (x >= p.x && x < p.x + p.w && y >= p.y && y < p.y + p.h) return true;
    const m = this.praca; if (y >= m.y && y < m.y + 2 && x >= m.x + 9 && x < m.x + 13) return true; if (y === m.y + 1 && x >= m.x + 4 && x < m.x + 7) return true;   // igreja e fonte da praça
    return this.arv.has(x + ',' + y);
  }
};
// ---------- cada cidade com os bairros dela colados, um depois do outro na mesma avenida ----------
// os números acima são de quando os bairros ficavam soltos; aqui cada pedaço vai para o lugar certo, com tudo o que tem dentro
const JUNTAS = [   // [avenida de cima, coluna, cidades na ordem]; na fila de baixo, da mais perto para a mais longe
  [0, 142, ['POÇOS DE CALDAS', 'POUSO ALEGRE', 'FRANCA', 'OLÍMPIA']], [4, 142, ['PARAGUAÇU', 'VARGINHA', 'SÃO PAULO', 'UBERLÂNDIA']]];
const ENTRE_BAIRROS = 6, ENTRE_CIDADES = 10;
const juntarBairros = (() => {
  const antes = TOWN.areas.map(a => [a[0], a[0], ...a.slice(1, 7)]).concat(TOWN.bairros.map(b => b.slice())), vai = {};
  JUNTAS.forEach(([r, x, cidades]) => cidades.forEach(cid => {
    antes.filter(q => q[0] === cid).forEach(q => { vai[q[1]] = [x - q[2], (r - q[4]) * FILA]; x += q[3] - q[2] + ENTRE_BAIRROS; });
    x += ENTRE_CIDADES - ENTRE_BAIRROS;
  }));
  const de = (x, y) => { const q = antes.find(q => x >= q[2] - 3 && x <= q[3] + 3 && (y >= 33) === (q[4] === 4)); return q ? vai[q[1]] : [0, 0]; };
  return { vai, de };
})();
(function mudar() {
  const { vai, de } = juntarBairros, ponto = (o, i) => { const [dx, dy] = de(o[i], o[i + 1]); o[i] += dx; o[i + 1] += dy; }, caixa = q => { const [dx, dy] = de(q[0], q[1]); q[0] += dx; q[1] += dy; q[2] += dx; q[3] += dy; };
  TOWN.blds.forEach(b => { const [dx, dy] = de(b.x, b.y); b.x += dx; b.y += dy; });
  TOWN.marcos.forEach(m => ponto(m, 1)); TOWN.prefeituras.forEach(p => ponto(p, 1)); TOWN.ocupado.forEach(caixa); TOWN.livres.forEach(caixa); PARQUES_SP.forEach(caixa);
  const pedaco = (a, i, nome) => { const [dx, dy] = vai[nome]; a[i] += dx; a[i + 1] += dx; a[i + 2] += dy / FILA; a[i + 3] += dy / FILA; a[i + 4] += dx; a[i + 5] += dx; };
  TOWN.areas.forEach(a => pedaco(a, 1, a[0])); TOWN.bairros.forEach(b => pedaco(b, 2, b[1]));
  // as ruas de cima para baixo: as quatro de Alfenas e duas em cada pedaço; a primeira de cada centro desce até a rodovia
  TOWN.ruas = TOWN.ruas.slice(0, 4).concat(TOWN.areas.flatMap(a => [a[3] ? [a[5], 3, 6] : [a[5], 0, 3], [a[6], a[3], a[4]]]), TOWN.bairros.flatMap(b => [[b[6], b[4], b[5]], [b[7], b[4], b[5]]]));
})();
// cada pedaço de cidade (o centro e os bairros): [nome, da coluna, até a coluna, da avenida, até a avenida, rua 1, rua 2]
TOWN.pedacos = TOWN.areas.map(a => a.slice(0, 7)).concat(TOWN.bairros.map(b => b.slice(1)));
TOWN.blds.forEach(b => TOWN.doors.push({ id: b.id, x: b.x + 1, y: b.y + 1, label: b.label }));
TOWN.pontos = TOWN.marcos.map(([id, x, y]) => ({ id, x: x + 1, y: y + 1 }));   // cada ponto turístico abre ele mesmo
const noMapa = id => TOWN.doors.find(d => d.id === id) || TOWN.pontos.find(d => d.id === id);
// em cada cidade: a praça do centro e as casas espalhadas pelos quarteirões (o miolo fica livre para a praça)
TOWN.pracinhas = [];   // o largo em volta do ponto principal
TOWN.lotes = [];       // a praça de brincar de cada pedaço (pracas.js)
// pontos turísticos que ficam no centro (ou no bairro) deles: o jogo procura o lugar vago
TOWN.noPedaco = {
  'PARAGUAÇU': ['pg_praca', 'pg_museu', 'pg_casarao', 'pg_capcem', 'es_aep'],
  'VARGINHA': ['vg_estacao', 'vg_matriz', 'vg_capitolio', 'vg_concha', 'vg_mercado', 'es_melao', 'es_vtc', 'tet_vg'],
  'POÇOS DE CALDAS': ['pc_palace', 'pc_macacos', 'es_ronaldao', 'rio_pc', 'roca_pc', 'vital_urban', 'vital_mall'],
  'FRANCA': ['fr_museu', 'fr_fonte', 'fr_capelinha', 'es_lanchao'],
  'POUSO ALEGRE': ['pa_teatro', 'pa_joao', 'pa_santuario'],
  'UBERLÂNDIA': ['ub_rosario'],
  'SANTA MÔNICA': ['es_sabia', 'es_sabiazinho'],
  'MORUMBI': ['es_morumbi'],
  'PATRIMÔNIO': ['es_terezabreda'],
  'SÃO PAULO': ['sp_pacaembu'],
  'LIBERDADE': ['sp_se', 'mercadao'],
};
const DE_PASSEIO = ['ZONA RURAL', 'JARDIM PETRÓPOLIS', 'SERRA', 'SÃO JOÃO', 'PRIMAVERA', 'SANTA EDWIGES', 'ESTAÇÃO', 'CITY PETRÓPOLIS', 'PATRIMÔNIO', 'AURORA', 'IPIRANGA', 'JARAGUÁ', 'JARDIM AMÉRICA', 'MORUMBI'];   // os bairros dos pontos turísticos
(function povoar() {
  const FIXOS = TOWN.livres.slice();   // os desenhos grandes, que não podem ser tampados
  TOWN.prefeituras.forEach(([, x, y, w]) => { const q = [x - 1, y - 2, x + Math.ceil(w / 16) + 1, y + 3]; TOWN.ocupado.push(q); TOWN.livres.push([q[0], q[1] - 2, q[2], q[3]]); });
  const cabe = (x, y, larg) => !(PARQUES_SP.some(([u, v, p, z]) => x + larg > u && x < p + 1 && y + 2 > v && y < z + 1) || TOWN.blds.some(d => d.y === y && x + larg > d.x - 1 && x < d.x + 4) || TOWN.marcos.some(m => m[2] === y && x + larg > m[1] - 1 && x < m[1] + 4)
    || TOWN.ocupado.some(([u, v, p, q]) => x + larg > u && x < p && y + 2 > v && y < q) || TOWN.ruas.some(([t, a, z]) => Math.floor(y / 9) >= a && Math.floor(y / 9) <= z && x + larg > t - 1 && x < t + 3));
  // primeiro o lugar da praça de brincar de cada centro, para os pontos e as lojas não tomarem
  const vaga = (nome, x0, x1, r0, r1, s1, s2) => {
    for (const w of [7, 6, 5, 4]) {
      const vagas = [];
      for (const r of [r0, r0 + 1, r1]) for (let x = x0 + 1; x + w <= x1 + 1; x++) if (!(r === r0 + 1 && x + w > s1 + 3 && x < s2 - 1) && cabe(x, r * 9 + 2, w) && !TOWN.blds.some(d => d.y === r * 9 + 2 && x + w > d.x - 1 && x < d.x + 4)) vagas.push([x, r * 9 + 2, Math.abs(x + w / 2 - (s1 + 9)) + Math.abs(r - r0 - 1) * 4]);
      const v = vagas.sort((a, b) => a[2] - b[2])[0];
      if (v) { TOWN.ocupado.push([v[0], v[1] - 1, v[0] + w, v[1] + 2]); TOWN.livres.push([v[0] - 1, v[1] - 3, v[0] + w + 1, v[1] + 3]); return { x: v[0] + (w - 3 >> 1), y: v[1], w }; }
    }
    return null;
  };
  const DO_CENTRO = {}; TOWN.areas.forEach(([nome, x0, x1, r0, r1, s1, s2]) => DO_CENTRO[nome] = vaga(nome, x0, x1, r0, r1, s1, s2));
  // um supermercado em cada cidade, no primeiro espaço livre de cinco quadros
  { const [dx, dy] = juntarBairros.vai.VARGINHA; TOWN.ocupado.push([409 + dx, 18 + dy, 418 + dx, 22 + dy]); TOWN.livres.push([408 + dx, 17 + dy, 419 + dx, 23 + dy]); }
  TOWN.supers = [['ALFENAS', 57, 38]];
  TOWN.areas.forEach(([nome, x0, x1, r0, r1]) => {
    for (const r of [r0, r1, r0 + 1]) for (let x = x0 + 1; x + 5 <= x1; x++) if (!TOWN.supers.some(q => q[0] === nome) && cabe(x, r * 9 + 2, 5)) TOWN.supers.push([nome, x, r * 9 + 2]);
  });
  TOWN.supers.forEach(([, x, y]) => { TOWN.ocupado.push([x, y - 1, x + 5, y + 2]); TOWN.livres.push([x - 1, y - 3, x + 6, y + 3]); });
  // hospital, bombeiros e delegacia em cada cidade (o hospital de Alfenas já existe)
  const reserva = (cidade, tipo, x, y) => { TOWN.servicos.push([cidade, tipo, x, y]); TOWN.ocupado.push([x, y - 1, x + 6, y + 2]); TOWN.livres.push([x - 1, y - 3, x + 7, y + 3]); };
  TOWN.servicos = []; reserva('ALFENAS', 'bomb', 88, 2); reserva('ALFENAS', 'deleg', 101, 2);
  TOWN.areas.forEach(([nome, x0, x1, r0, r1, s1, s2]) => ['hosp', 'bomb', 'deleg'].forEach(tipo => {
    const praca = (x, y) => y === (r0 + 1) * 9 + 2 && x + 6 > s1 + 3 && x < s2 - 1;   // o quarteirão do meio é da praça
    for (const r of [r0 + 1, r1, r0]) for (let x = x0 + 1; x + 6 <= x1; x++) if (!TOWN.servicos.some(q => q[0] === nome && q[1] === tipo) && !praca(x, r * 9 + 2) && cabe(x, r * 9 + 2, 6)) reserva(nome, tipo, x, r * 9 + 2);
  }));
  // galeria, cinema e quiosque de hambúrguer (em Varginha o cinema é o do shopping)
  TOWN.comercio = [];
  const ponto = (cidade, tipo, x, y, w) => { TOWN.comercio.push([cidade, tipo, x, y]); TOWN.ocupado.push([x, y - 1, x + w, y + 2]); TOWN.livres.push([x - 1, y - 3, x + w + 1, y + 3]); };
  ponto('ALFENAS', 'gal', 55, 11, 6); ponto('ALFENAS', 'cin', 12, 20, 5); ponto('ALFENAS', 'ham', 28, 20, 4);
  TOWN.areas.forEach(([nome, x0, x1, r0, r1, s1, s2]) => [['gal', 6], ['cin', 5], ['ham', 4]].forEach(([tipo, w]) => {
    if ((nome === 'VARGINHA' && tipo !== 'ham') || (nome === 'OLÍMPIA' && tipo === 'gal')) return;   // o shopping já tem cinema e corredor de lojas
    const praca = (x, y) => y === (r0 + 1) * 9 + 2 && x + w > s1 + 3 && x < s2 - 1;
    for (const sobra of [false, true]) for (const r of [r0, r1, r0 + 1]) for (let x = x0 + 1; x + w <= x1; x++) if (!TOWN.comercio.some(q => q[0] === nome && q[1] === tipo) && (sobra || !praca(x, r * 9 + 2)) && cabe(x, r * 9 + 2, w)) ponto(nome, tipo, x, r * 9 + 2, w);   // cidade cheia: vale o quarteirão da praça
  }));
  { const [dx, dy] = juntarBairros.vai['PATRIMÔNIO']; ponto('OLÍMPIA', 'gal', 750 + dx, 47 + dy, 6); }   // o centro das águas está cheio: as lojas ficam no Patrimônio
  // os pontos do centro, depois das lojas: um quadro de folga de cada lado, fora do quarteirão da praça
  Object.entries(TOWN.noPedaco).forEach(([nome, ids]) => {
    const [, x0, x1, r0, r1, s1, s2] = TOWN.pedacos.find(q => q[0] === nome);
    ids.forEach(id => {
      for (const folga of [3, 1, 0, -1]) for (const r of [r0, r1, r0 + 1]) for (let x = x0 + 1 + folga; x + 3 + folga <= x1; x++) {
        const y = r * 9 + 2;
        if (TOWN.marcos.some(m => m[0] === id) || (folga >= 0 && r === r0 + 1 && x + 3 > s1 + 2 && x < s2) || !cabe(x - Math.max(0, folga), y, 3 + Math.max(0, folga) * 2)) continue;
        TOWN.marcos.push([id, x, y]); TOWN.pontos.push({ id, x: x + 1, y: y + 1 }); TOWN.livres.push([x - 1, y - 3, x + 4, y + 3]);
      }
    });
  });
  // as lojinhas de criança (lojinhas.js): [cidade, tipo, coluna, linha]
  TOWN.lojinhas = [['alf', 'beb', 52, 11], ['alf', 'cal', 40, 11], ['pg', 'beb', 197, 56], ['pg', 'cal', 197, 38], ['pc', 'beb', 197, 20], ['pc', 'cal', 197, 2], ['pa', 'beb', 356, 20], ['pa', 'cal', 338, 20], ['fr', 'beb', 670, 11], ['fr', 'cal', 683, 20],
    ['sp', 'beb', 440, 47], ['sp', 'cal', 446, 38], ['ol', 'beb', 826, 20], ['ol', 'cal', 845, 20], ['ub', 'beb', 724, 38], ['ub', 'cal', 671, 47], ['vg', 'beb', 322, 56], ['vg', 'cal', 322, 38]];
  TOWN.lojinhas.forEach(([, , x, y]) => { TOWN.ocupado.push([x, y - 1, x + 3, y + 2]); TOWN.livres.push([x - 1, y - 3, x + 4, y + 3]); });
  TOWN.pedacos.forEach(([nome, x0, x1, r0, r1, s1, s2]) => {
    const meio = { x: s1 + 8, y: (r0 + 1) * 9 + 2 }; TOWN.pracinhas.push(meio); TOWN.livres.push([meio.x - 4, meio.y - 2, meio.x + 7, meio.y + 3]);
    // a praça de brincar: nos centros o lugar já foi guardado; nos bairros é o próprio largo
    const daqui = TOWN.areas.some(a => a[0] === nome);
    if (DE_PASSEIO.includes(nome)) TOWN.lotes.push(null);
    else if (daqui) TOWN.lotes.push(DO_CENTRO[nome]);
    else { TOWN.ocupado.push([meio.x - 3, meio.y - 1, meio.x + 6, meio.y + 2]); TOWN.livres.push([meio.x - 4, meio.y - 3, meio.x + 7, meio.y + 3]); TOWN.lotes.push({ x: meio.x, y: meio.y, w: 9 }); }
    if (nome === 'SERRA') return;
    const e = ESTILO[nome], sp = DE_SAMPA.includes(nome), passo = sp ? 3 : nome === 'ZONA RURAL' ? 9 : 4;
    [[x0, s1 - 2], [s1 + 3, s2 - 2], [s2 + 3, x1]].forEach(([a, b], col) => [r0, r0 + 1, r1].forEach((r, lin) => {
      if (col === 1 && lin === 1) return;
      const y = r * 9 + 2;
      // procura quadro a quadro: onde cabe, constrói; a casa do lado vem logo depois
      for (let x = a + 1, salto = 1; x + 3 <= b + 1; x += salto) {
        salto = 1;
        if (!cabe(x, y, 3) || TOWN.blds.some(d => d.y === y && x + 3 > d.x - (sp ? 1 : 2) && x < d.x + (sp ? 4 : 5))) continue;
        salto = passo;
        TOWN.vizinhas.push([x, y, e.p[(x + y * 2) % e.p.length], e.t[(x * 3 + y) % e.t.length], e.mix[(x + y) % e.mix.length], e.teto]);
      }
    }));
  });
  // entre uma avenida e a casa de baixo: quintais, hortas, campinhos... (o desenho está em quintais.js)
  TOWN.quintais = [];
  const P = TOWN.praca, K = TOWN.park, G = TOWN.campo, ALTOS = ['teleferico', 'furnas', 'lago', 'clube', 'unifenas', 'tur_varginha'];
  FIXOS.push([P.x - 1, P.y - 3, P.x + P.w, P.y + P.h], [K.x - 1, K.y - 2, K.x + K.w, K.y + K.h], [G.x - 1, G.y - 2, G.x + G.w, G.y + G.h]);
  [['ALFENAS', 1, 118, 0, 5, 20]].concat(TOWN.pedacos).forEach(([nome, x0, x1, r0, r1, s1], b) => {
    for (let r = r0; r <= r1 && nome !== 'SERRA'; r++) for (let x = x0 + 1, n = b * 5 + r * 3; x + 5 <= x1;) {
      const w = 5 + (n * 7 + r) % 2, topo = 9 * r + 7, placa = r === (b ? r0 + 1 : 2) && x < s1 + 11 && x + w > s1 + 1;
      if (placa || TOWN.ruas.some(([t, a, z]) => r >= a && r <= z && x + w > t - 1 && x < t + 4) || FIXOS.some(([u, v, p, q]) => x + w > u && x < p + 1 && topo + 3 > v && topo < q + 1)
        || TOWN.marcos.map(m => [m[0], m[1], m[2]]).concat(TOWN.blds.map(d => [d.id, d.x, d.y])).some(([id, u, v]) => ALTOS.includes(id) && Math.abs(v - topo) < 7 && x + w > u - 4 && x < u + 7)) { x++; continue; }
      TOWN.quintais.push({ nome, x: x * 16, y: (9 * r + 6) * 16 + 27, w: w * 16, h: 28, n }); TOWN.livres.push([x - 1, topo, x + w, topo + 2]);
      n++; x += w + 1 + (n * 5 + r) % 4;
    }
  });
  // São Paulo quase sem árvore: só nos dois parques
  const q = TOWN.areas.find(a => a[0] === 'SÃO PAULO'); if (q) [[q[1] - 2, q[3] * 9 - 2, q[2] + 2, q[3] * 9 + 8], [q[1] - 2, q[3] * 9 + 9, q[2] + 2, q[4] * 9 - 1], [q[1] - 2, q[4] * 9, 309 + juntarBairros.vai['SÃO PAULO'][0], q[4] * 9 + 8]].forEach(l => TOWN.livres.push(l));
  TOWN.bairros.forEach(([c, , x0, x1, r0, r1]) => { if (c === 'SÃO PAULO') TOWN.livres.push([x0 - 2, r0 * 9 - 2, x1 + 2, r1 * 9 + 8]); });
})();
// em Alfenas, alguns sobrados entre as casas
TOWN.vizinhas.forEach((v, i) => { if (v[0] < TOWN.fim && i % 3 === 1) v[4] = 's'; });
TOWN.vizinhas = TOWN.vizinhas.filter(v => !TOWN.lojinhas.some(q => q[2] === v[0] && q[3] === v[1]) && !(v[0] === 78 && v[1] === 11) && !(v[0] === 327 && v[1] === 56));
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
  guardarPlaca(c, x - 1, y - 1, w + 2, 15); R(c, x + 8, y + 10, 3, 18, '#8a8a98'); R(c, x + w - 11, y + 10, 3, 18, '#8a8a98'); R(c, x - 1, y - 1, w + 2, 15, '#24243a'); R(c, x, y, w, 13, '#2a7a4a'); Font.draw(c, t, x + 4, y + 3, '#ffffff');
}
// campinho de futebol do bairro
function drawCampo(c) {
  const x = TOWN.campo.x * 16, y = TOWN.campo.y * 16, w = TOWN.campo.w * 16, h = TOWN.campo.h * 16 - 6;
  R(c, x - 1, y - 1, w + 2, h + 2, '#3f8f58'); for (let i = 0; i < w; i += 32) { R(c, x + i, y, 16, h, '#6ac068'); R(c, x + i + 16, y, 16, h, '#5cb25c'); }
  const l = '#f4fff0'; R(c, x + 4, y + 3, w - 8, 1, l); R(c, x + 4, y + h - 4, w - 8, 1, l); R(c, x + 4, y + 3, 1, h - 6, l); R(c, x + w - 5, y + 3, 1, h - 6, l); R(c, x + (w >> 1), y + 3, 1, h - 6, l); for (let a = 0; a < 40; a++) R(c, x + (w >> 1) + Math.round(Math.cos(a / 40 * 6.283) * 12), y + (h >> 1) + Math.round(Math.sin(a / 40 * 6.283) * 10), 1, 1, l);
  [[x + 4, 1], [x + w - 5, -1]].forEach(([gx, d]) => { R(c, Math.min(gx, gx + d * 18), y + 14, 19, 1, l); R(c, Math.min(gx, gx + d * 18), y + h - 15, 19, 1, l); R(c, gx + d * 18, y + 14, 1, h - 28, l); const a = d > 0 ? gx - 5 : gx; R(c, a, y + 18, 6, h - 36, 'rgba(255,255,255,.55)'); R(c, a, y + 17, 6, 2, '#ffffff'); R(c, a, y + h - 19, 6, 2, '#ffffff'); });
  disc(c, x + (w >> 1) + 22, y + (h >> 1) + 5, 3, 3, '#24243a'); disc(c, x + (w >> 1) + 22, y + (h >> 1) + 5, 2, 2, '#ffffff');
}
// enfeites de época, discretos: um por poste e um cantinho em cada praça
const enfeiteAgora = () => typeof enfeiteDaCidade === 'function' && S ? enfeiteDaCidade() : null;
const CORES_FESTA = { carnaval: ['#f0508a', '#f8a820', '#3ab070', '#3a8ae0'], junina: ['#e84a5a', '#f8c830', '#3a8ae0', '#3ab070'], natal: ['#c8202c', '#2f8a4a', '#f8c840'], anonovo: ['#ffffff', '#f8c840'], pascoa: ['#f8b0c8', '#b8e0f8', '#f8e890', '#c8b0f0'], patria: ['#1f9a4a', '#f8d020'], criancas: ['#f0606a', '#5aa8e8', '#f8c830'] };
function ovoDePascoa(c, x, y, k) { disc(c, x, y + 1, 3, 4, '#5a4a6a'); disc(c, x, y + 1, 2, 3, k); R(c, x - 2, y, 5, 1, '#ffffff'); R(c, x - 1, y + 3, 3, 1, '#8a6ac0'); }
function balao(c, x, y, k) { R(c, x, y + 4, 1, 6, '#8a8294'); disc(c, x, y, 3, 4, k); R(c, x - 1, y - 2, 1, 2, '#ffffff'); }
function enfeiteDoPoste(c, x, y, ef, n) {
  const k = CORES_FESTA[ef]; if (!k) return; forma(c, x - 4, y - 24, temaDoAno()[1][n % 3]); const q = k[n % k.length];
  if (temLuz(ef)) { [-5, -1, 3].forEach(a => luzinha(x + a, y - 28)); [-22, -17, -12, -7].forEach((b, i) => luzinha(x + (i & 1 ? 2 : -2), y + b)); }
  if (ef === 'natal') { disc(c, x + 1, y - 16, 5, 5, '#2f7a44'); disc(c, x + 1, y - 16, 2, 2, '#4a5060'); R(c, x - 1, y - 12, 5, 2, '#c8202c'); R(c, x + 3, y - 19, 2, 2, '#f8c840'); }
  else if (ef === 'anonovo') { R(c, x - 2, y - 17, 7, 1, q); R(c, x + 1, y - 20, 1, 7, q); R(c, x - 1, y - 19, 5, 5, q); }
  else if (ef === 'pascoa') ovoDePascoa(c, x + 1, y - 18, q);
  else if (ef === 'patria') { R(c, x + 2, y - 22, 11, 8, '#1f9a4a'); R(c, x + 5, y - 20, 5, 4, '#f8d020'); R(c, x + 4, y - 19, 7, 2, '#f8d020'); R(c, x + 6, y - 19, 3, 2, '#2a4ab0'); }
  else if (ef === 'criancas') [[-4, -20], [3, -24], [7, -18]].forEach(([a, b], i) => balao(c, x + a, y + b, k[i]));
  else if (ef === 'junina') for (let i = 0; i < 3; i++) { R(c, x - 7 + i * 6, y - 23, 5, 4, k[(n + i) % 4]); R(c, x - 6 + i * 6, y - 19, 3, 1, k[(n + i) % 4]); }
  else for (let j = 0; j < 12; j += 2) { R(c, x - 5 + ((j >> 1) & 1) * 2, y - 24 + j, 2, 2, k[n % 4]); R(c, x + 5 - ((j >> 1) & 1) * 2, y - 24 + j, 2, 2, k[(n + 2) % 4]); }   // serpentinas
}
function enfeiteDaPraca(c, x, y, w, ax, ay) {
  const ef = enfeiteAgora(), k = CORES_FESTA[ef]; if (!k) return;
  if (ef === 'natal') { drawPinheiro(c, ax, ay, 1.2); drawPresepio(c, ax + 30, ay); drawCasinhaNoel(c, x + w - 8, ay, 1, Math.round((x - 800) / 900)); [[-8, -10], [6, -14], [-3, -22], [2, -30], [-6, -4], [8, -5]].forEach(([a, b]) => luzinha(ax + a, ay + b)); }
  const n = Math.floor(w / 9); for (let i = 0; i < n; i++) { const px = x + i * 9, py = y + Math.round(Math.sin(i / (n - 1) * Math.PI) * 6), q = i % 2 ? temaDoAno()[1][(i >> 1) % 3] : k[(i >> 1) % k.length]; R(c, px, py, 9, 1, '#8a7a6a'); forma(c, px + 4, py + 1, q); if (temLuz(ef)) luzinha(px + 3, py + 2); }
  if (ef === 'junina') { R(c, ax - 8, ay - 3, 16, 3, '#7a5030'); disc(c, ax, ay - 8, 5, 6, '#f07820'); disc(c, ax, ay - 7, 3, 4, '#f8d040'); }   // fogueira
  if (ef === 'pascoa') { [[-8, '#f8b0c8'], [0, '#b8e0f8'], [8, '#f8e890']].forEach(([a, q]) => ovoDePascoa(c, ax + a, ay - 6, q)); drawCristo(c, ax + 26, ay); drawCruz(c, x + w - 12, ay); }
  if (ef === 'criancas') { carrinhoDeAlgodao(c, x - 10, y + 22); vendedorDeBaloes(c, x + w + 2, y + 22); }   // nas duas esquinas
  if (ef === 'anonovo') [[-7, -14, '#ffffff'], [0, -19, '#f8c840'], [7, -13, '#ffffff']].forEach(([a, b, q]) => balao(c, ax + a, ay + b, q));
}
function drawPraca(c) {
  const x = TOWN.praca.x * 16, y = TOWN.praca.y * 16 - 14, w = TOWN.praca.w * 16, h = 62;
  R(c, x - 2, y - 2, w + 4, h + 4, '#b8ac90'); R(c, x, y, w, h, '#e8dcc0'); for (let j = 0; j < h; j += 8) for (let i = (j / 8 & 1) * 8; i < w; i += 16) R(c, x + i, y + j, 8, 8, '#dccdac');
  // como na praça de verdade: árvores e bancos, a fonte entre palmeiras e a Matriz na ponta
  const palmeira = (px, py) => { R(c, px, py - 30, 3, 31, '#8a6a4a'); [[-9, -30, 10], [2, -30, 10], [-6, -34, 7], [2, -34, 7], [-1, -37, 5]].forEach(([dx, dy, l]) => R(c, px + dx, py + dy, l, 3, '#3f8a4a')); [[-10, -27], [10, -27]].forEach(([dx, dy]) => R(c, px + dx, py + dy, 3, 4, '#2f6a3a')); };
  const arvore = (px, py) => { R(c, px - 2, py - 10, 4, 11, '#6a4a32'); disc(c, px, py - 18, 13, 11, '#2f6a3a'); disc(c, px - 4, py - 21, 8, 7, '#3f8a4a'); disc(c, px + 5, py - 17, 7, 6, '#4a9a5a'); };
  [[126, 28], [140, 50], [204, 46]].forEach(([a, b]) => palmeira(x + a, y + b));
  const ix = x + 153, iy = y + 48; R(c, ix + 10, iy - 38, 28, 39, '#24243a'); R(c, ix + 11, iy - 37, 26, 37, '#f6e2bc'); R(c, ix + 14, iy - 41, 20, 4, '#f6e2bc'); R(c, ix + 18, iy - 44, 12, 3, '#b86a50'); R(c, ix + 23, iy - 51, 2, 8, '#8a6a30'); R(c, ix + 21, iy - 49, 6, 2, '#8a6a30');
  [0, 34].forEach(a => { R(c, ix + a, iy - 48, 14, 49, '#24243a'); R(c, ix + a + 1, iy - 47, 12, 47, '#f6e2bc'); [-47, -31, -17].forEach(d => R(c, ix + a + 1, iy + d, 12, 2, '#c87a5a')); R(c, ix + a + 4, iy - 42, 6, 9, '#b86a50'); R(c, ix + a + 4, iy - 13, 6, 9, '#b86a50'); disc(c, ix + a + 7, iy - 51, 6, 5, '#a8b4b8'); R(c, ix + a + 6, iy - 59, 2, 5, '#a8b4b8'); R(c, ix + a + 1, iy - 49, 12, 2, '#c87a5a'); });
  disc(c, ix + 24, iy - 30, 5, 5, '#b86a50'); disc(c, ix + 24, iy - 30, 3, 3, '#f6e2bc'); R(c, ix + 23, iy - 31, 3, 3, '#b86a50'); [17, 28].forEach(a => R(c, ix + a, iy - 23, 3, 6, '#b86a50')); disc(c, ix + 24, iy - 13, 5, 4, '#b86a50'); R(c, ix + 19, iy - 13, 11, 13, '#b86a50'); R(c, ix + 20, iy - 12, 9, 12, '#5a3222');
  // a fonte e as palmeiras em volta
  [[52, 34], [106, 34]].forEach(([a, b]) => palmeira(x + a, y + b));
  const fx_ = x + 80, fy = y + 40; disc(c, fx_, fy, 24, 10, '#8a94a4'); disc(c, fx_, fy - 1, 22, 8, '#c8d0da'); disc(c, fx_, fy - 1, 19, 6, '#5ab4e8'); R(c, fx_ - 3, fy - 16, 7, 15, '#e8e4c8'); disc(c, fx_, fy - 10, 14, 4, '#4a9a6a'); disc(c, fx_, fy - 19, 9, 4, '#4a9a6a'); [['#e8c030', -7], ['#d8403a', -2], ['#3a6ac0', 3]].forEach(([k, a]) => R(c, fx_ + a, fy - 20, 5, 3, k)); [[-7, -12], [7, -12], [-9, -6], [9, -6]].forEach(([a, b]) => R(c, fx_ + a, fy + b, 1, 5, '#e8f8ff'));
  // árvores grandes e bancos na outra ponta, canteiros no que sobra
  [[16, 24], [36, 40], [14, 54]].forEach(([a, b]) => arvore(x + a, y + b));
  [[24, 55], [50, 55], [110, 55]].forEach(([a, b]) => { R(c, x + a, y + b - 5, 18, 2, '#c8955a'); R(c, x + a, y + b, 18, 3, '#a87a50'); [2, 14].forEach(k => R(c, x + a + k, y + b + 3, 2, 3, '#5a3a2a')); }); [[60, 6], [180, 52], [114, 10]].forEach(([a, b]) => { disc(c, x + a + 6, y + b + 3, 9, 4, '#4a9a5a'); florzinhas(c, x + a, y + b); });
  enfeiteDaPraca(c, x + 70, y + 4, 128, x + 44, y + 58);
  const t = 'PRAÇA DE ALFENAS', tw = Font.width(t) + 4; R(c, x + 104 - (tw >> 1) - 1, y + h + 1, tw + 2, 11, '#24243a'); R(c, x + 104 - (tw >> 1), y + h + 2, tw, 9, '#fffaf0'); Font.draw(c, t, x + 106 - (tw >> 1), y + h + 3, '#303040');
}
// a praça no miolo de cada cidade: piso, bancos, canteiros e duas árvores
function pracaDoCentro(c, lot) {
  const x = (lot.x - 3) * 16, y = lot.y * 16 - 8, w = 9 * 16, h = 52;
  R(c, x - 2, y - 2, w + 4, h + 4, '#b8ac90'); R(c, x, y, w, h, '#e8dcc0'); for (let j = 0; j < h; j += 8) for (let i = (j / 8 & 1) * 8; i < w; i += 16) R(c, x + i, y + j, 8, Math.min(8, h - j), '#dccdac');
  [8, w - 30].forEach(a => { R(c, x + a, y + h - 12, 22, 2, '#c8955a'); R(c, x + a, y + h - 8, 22, 3, '#a87a50'); [2, 18].forEach(k => R(c, x + a + k, y + h - 5, 2, 4, '#5a3a2a')); });
  [[20, 10], [w - 20, 10]].forEach(([a, b]) => { arvoreGBA(c, x + a, y + b + 18); florzinhas(c, x + a - 8, y + b + 22); });
  enfeiteDaPraca(c, x + 34, y + 2, w - 68, x + (w >> 1), y + h - 14);
}
function drawPaisagem(c) {
  // cafezal ao sul de Alfenas e na beira da estrada, terra do café
  const cafe = (x0, x1, y0, n) => { for (let j = 0; j < n; j++) { const y = y0 * 16 + j * 19; R(c, x0 * 16, y + 8, (x1 - x0) * 16, 7, '#b88a5a'); for (let x = x0 * 16; x < x1 * 16; x += 13) { disc(c, x + 6, y + 6, 7, 6, '#1f5a44'); disc(c, x + 6, y + 5, 6, 5, '#3a8a4a'); disc(c, x + 4, y + 3, 3, 2, '#6ab85a'); R(c, x + 3 + (x + j) % 6, y + 7, 2, 2, '#e8404a'); } } };
  cafe(7, 87, FILA * TOWN.filas + 3, 6); cafe(163, 188, 28, 2); cafe(649, 665, 28, 2);
  [[304, 4], [308, 4], [312, 4], [316, 4], [344, 22], [348, 22]].forEach(([x, y]) => laranjeira(c, (x + juntarBairros.vai['OLÍMPIA'][0]) * 16, y * 16));   // os laranjais de Olímpia
  // girassóis no caminho de Uberlândia
  for (let j = 0; j < 4; j++) for (let x = 690 * 16 + (j & 1) * 6; x < 718 * 16; x += 13) { const y = 28 * 16 + j * 15; R(c, x + 4, y + 6, 2, 9, '#3f8f48'); R(c, x + 1, y + 10, 4, 2, '#4a9a5a'); disc(c, x + 5, y + 4, 5, 5, '#d8901c'); disc(c, x + 5, y + 4, 4, 4, '#f8d040'); disc(c, x + 5, y + 4, 2, 2, '#6a4028'); }
  // rio, que cruza as estradas por baixo da ponte
  for (let y = 0; y < TOWN.h * 16; y += 2) { const x = TOWN.rio * 16 + Math.round(Math.sin(y / 46) * 9); R(c, x - 2, y, 40, 2, '#d8c890'); R(c, x, y, 36, 2, '#4aa8dc'); if (y % 14 === 0) R(c, x + 6 + (y * 7) % 20, y, 7, 1, '#b8e4fa'); }
  // posto de gasolina, no meio da estrada comprida
  const gx = 351 * 16, gy = 29 * 16; novaObra(); R(c, gx, gy - 8, 74, 10, '#24243a'); R(c, gx + 1, gy - 7, 72, 8, '#e8404a'); R(c, gx + 1, gy - 2, 72, 2, '#ffffff'); [6, 64].forEach(a => R(c, gx + a, gy + 2, 4, 28, '#8a96a8')); [20, 42].forEach(a => { R(c, gx + a, gy + 12, 12, 19, '#24243a'); R(c, gx + a + 1, gy + 13, 10, 17, '#f8d040'); R(c, gx + a + 3, gy + 15, 6, 5, '#bfe4f8'); }); R(c, gx - 4, gy + 30, 84, 4, '#c8c8c8'); placa(c, gx + 13, gy - 8, 'POSTO');
  // serra de Poços de Caldas, com o bondinho
  const sx = 275, b = 32 * 16;   // a serra fica junto de Poços, antes da rodovia
  for (const [mx, w, h, cor] of [[sx, 130, 50, '#5a9a7a'], [sx + 10, 150, 70, '#4a8a6a'], [sx + 19, 120, 46, '#5a9a7a']]) for (let i = 0; i < h; i++) { const l = Math.round(w * (i + 3) / (h + 3)); R(c, mx * 16 - (l >> 1), b - h + i, l, 1, i < 5 ? '#a8d0b0' : i % 9 === 0 ? tom(cor, .92) : cor); }
  const cx = (sx + 2) * 16; for (let i = 0; i < 160; i++) R(c, cx + i, b - 40 - i * .2, 1, 1, '#383848'); [30, 110].forEach(a => { const y = b - 40 - a * .2; R(c, cx + a + 5, y, 1, 5, '#383848'); R(c, cx + a, y + 5, 11, 9, '#e84a4a'); R(c, cx + a + 2, y + 7, 7, 3, '#bfe4f8'); });
  // o Cristo de braços abertos, no alto da serra
  { const x = (sx + 10) * 16, y = b - 69; R(c, x - 5, y - 4, 11, 5, '#9a9aa8'); R(c, x - 5, y - 4, 11, 1, '#d0d0d8'); R(c, x - 2, y - 20, 5, 16, '#f6f6fa'); R(c, x + 2, y - 20, 1, 16, '#c8ccd8'); R(c, x - 11, y - 18, 23, 3, '#f6f6fa'); R(c, x - 11, y - 16, 23, 1, '#c8ccd8'); R(c, x - 2, y - 26, 5, 6, '#f6f6fa'); R(c, x + 2, y - 26, 1, 6, '#c8ccd8'); }
  // prédios: São Paulo (muitos) e Uberlândia
  const dsp = juntarBairros.vai['SÃO PAULO'][0];
  const predio = (x, y, h, cor, w = 22) => { R(c, x, y - h, w, h, '#24243a'); R(c, x + 1, y - h + 1, w - 2, h - 1, cor); for (let j = y - h + 5; j < y - 6; j += 7) for (let i = 4; i < w - 5; i += 6) R(c, x + i, j, 3, 4, (i + j) % 5 ? '#ffe890' : '#5a86b0'); };
  [[0, 48, '#8a96b0'], [1.7, 72, '#77849e'], [3.4, 56, '#a0aac0'], [5.1, 84, '#6a7690']].forEach(([x, h, k]) => predio((291 + dsp + x) * 16, 38 * 16 + 30, h, k));   // São Paulo
  [[0, 62, '#8a96b0'], [1.7, 70, '#77849e'], [3.4, 50, '#a0aac0'], [5.1, 78, '#6a7690'], [6.8, 58, '#8a96b0'], [8.5, 42, '#77849e']].forEach(([x, h, k]) => predio((310 + dsp + x) * 16, 38 * 16 + 30, h, k));
  [[0, 42, '#c8d4e0'], [1.8, 34, '#e8c8a8'], [3.6, 48, '#b8d8d0']].forEach(([x, h, k]) => predio((357 + juntarBairros.vai['UBERLÂNDIA'][0] + x) * 16, 38 * 16 + 30, h, k));   // Uberlândia
  // vaquinhas e porteira na estrada
  TOWN.vacas.forEach(([tx, ty]) => { const x = tx * 16, y = ty * 16; R(c, x, y, 18, 8, '#fff'); R(c, x + 4, y + 2, 5, 4, '#24242c'); R(c, x + 15, y - 4, 8, 7, '#fff'); R(c, x + 21, y - 2, 3, 3, '#f8b0b8'); [1, 6, 11, 15].forEach(a => R(c, x + a, y + 8, 2, 3, '#24242c')); });
}
function townBackground() {
  const de = (typeof estacao === 'function' ? estacao() : '') + (enfeiteAgora() ? enfeiteAgora() + anoDaFesta() : '') + (S && ehSabado() ? 'sab' : '');
  if (_townCv && _townDe === de) return _townCv;
  const WW = TOWN.w * 16, HH = TOWN.h * 16, cv = document.createElement('canvas'); cv.width = WW; cv.height = HH;
  const c = cv.getContext('2d', { willReadFrequently: true }), inv = de.startsWith('inverno'), out = de.startsWith('outono');
  PLACAS_NO_MAPA.length = 0; LUZES.length = 0; fundoDoMapa = c; medirAltura(c);
  R(c, 0, 0, WW, HH, inv ? '#a8c890' : out ? '#a4cc8c' : '#7ecf9c');
  for (let y = 0; y < HH; y += 8) for (let x = 0; x < WW; x += 8) { const h = (x * 7 + y * 13 + (x * y >> 5)) % 23; if (h < 3) R(c, x + h, y + 3, 2, 1, inv ? '#bcd6a0' : out ? '#c8d890' : '#96dcae'); }
  const tufo = (x, y) => { [[0, 2, 4], [3, 0, 6], [6, 2, 4]].forEach(([dx, dy, h]) => { R(c, x + dx, y + dy, 2, h, '#3f9c6c'); R(c, x + dx, y + dy, 1, 2, '#66bc88'); }); };
  for (let ty = 0; ty < TOWN.h; ty++) for (let tx = 0; tx < TOWN.w; tx++) { const n = Math.abs((tx * 37 + ty * 91 + tx * ty * 13) % 89), x = tx * 16 + n % 8, y = ty * 16 + n % 7; if (n % 13 === 1) tufo(x, y); else if (n % 29 === 3) { const k = ['#f68ab4', '#ffffff', '#f8d95e'][n % 3]; R(c, x + 1, y, 2, 4, k); R(c, x, y + 1, 4, 2, k); R(c, x + 1, y + 1, 2, 2, '#e8a020'); } else if (out && n % 11 === 2) { R(c, x, y, 3, 2, '#d8843a'); R(c, x + 6, y + 5, 2, 2, '#e8b04a'); } }
  drawPaisagem(c); chaoDeSaoPaulo(c); chaoDaSerraEDaRoca(c);
  // ruas: calçada, asfalto, faixa amarela e faixa de pedestre
  const asf = '#6a6e7a', guia = '#d8d8d0', calc = '#d6cdb8';
  const trechos = r => (r < TOWN.filas ? [[TOWN.avenidas[r][0], Math.min(TOWN.avenidas[r][1], TOWN.fim)]] : []).concat(TOWN.pedacos.filter(q => r >= q[3] && r <= q[4]).map(q => [q[1] - (TOWN.areas.some(a => a[0] === q[0]) ? 0 : ENTRE_BAIRROS), q[2]]));
  TOWN.avenidas.forEach((_, r) => { const y = meioAv(r); trechos(r).forEach(([a, f]) => { R(c, a * 16, y - 24, (f - a) * 16, 10, calc); R(c, a * 16, y + 14, (f - a) * 16, 8, calc); for (let x = a * 16; x < f * 16; x += 12) { R(c, x, y - 24, 1, 10, '#c4b99f'); R(c, x, y + 14, 1, 8, '#c4b99f'); } }); });
  TOWN.ruas.slice(0, 4).concat(TOWN.pedacos.flatMap(q => [[q[5], q[3], q[4]], [q[6], q[3], q[4]]])).forEach(([t, a, b]) => { const x = t * 16 + 16, y0 = meioAv(a), h = meioAv(b) - y0; R(c, x - 22, y0, 44, h, calc); for (let y = y0; y < y0 + h; y += 12) R(c, x - 22, y, 44, 1, '#c4b99f'); });
  TOWN.avenidas.forEach(([a, b], r) => R(c, a * 16, meioAv(r) - 14, (b - a) * 16, 28, guia)); TOWN.ruas.forEach(([t, a, b]) => R(c, t * 16 + 2, meioAv(a) - 14, 28, meioAv(b) - meioAv(a) + 28, guia));
  TOWN.avenidas.forEach(([a, b], r) => R(c, a * 16, meioAv(r) - 12, (b - a) * 16, 24, asf)); TOWN.ruas.forEach(([t, a, b]) => R(c, t * 16 + 4, meioAv(a) - 12, 24, meioAv(b) - meioAv(a) + 24, asf));
  const cruza = x => TOWN.ruas.some(([t]) => x > t * 16 - 22 && x < t * 16 + 42);
  TOWN.avenidas.forEach(([a, b], r) => { for (let x = a * 16 + 6; x < b * 16; x += 22) if (!TOWN.ruas.some(([t, i, j]) => r >= i && r <= j && x > t * 16 - 22 && x < t * 16 + 42)) R(c, x, meioAv(r) - 1, 11, 2, '#f8d95e'); });
  TOWN.ruas.forEach(([t, a, b]) => { for (let y = meioAv(a) + 30; y < meioAv(b) - 34; y += 22) R(c, t * 16 + 15, y, 2, 11, '#f8d95e'); for (let r = a; r <= b && (a === 0 || a === 4); r++) [-26, 34].forEach(d => { for (let i = 0; i < 6; i++) R(c, t * 16 + d, meioAv(r) - 11 + i * 4, 8, 2, '#f4f4f0'); }); });
  TOWN.pracinhas.forEach(p => pracaDoCentro(c, p));
  // caminho da porta até a calçada, postes e lixeirinhas
  TOWN.blds.concat(TOWN.vizinhas.map(v => ({ x: v[0], y: v[1] }))).forEach(b => { if (b.id !== 'lago' && b.id !== 'clube') R(c, b.x * 16 + 17, b.y * 16 + 32, 14, b.x > TOWN.fim ? 20 : 10, '#ecdc9c'); });
  for (let r = 0; r < TOWN.avenidas.length; r++) for (const [a0, f] of trechos(r)) for (let x = a0 * 16 + 40; x < f * 16; x += 118) { if (cruza(x)) continue; const y = meioAv(r) + 20; R(c, x, y - 26, 2, 26, '#4a5060'); R(c, x - 5, y - 27, 9, 2, '#4a5060'); R(c, x - 6, y - 25, 4, 3, '#ffe890'); enfeiteDoPoste(c, x, y, enfeiteAgora(), Math.round(x / 118)); }
  // placa da rua na frente de cada ponto, com o endereço real dele
  { const postas = [], onde = id => { if (id === 'alf_matriz') return [TOWN.praca.x + 10, TOWN.praca.y]; const m = TOWN.marcos.find(q => q[0] === id); if (m) return [m[1] + 1.5, m[2]]; const d = TOWN.blds.find(q => q.id === id); return d ? [d.x + 1.5, d.y] : null; };
    Object.entries(typeof RUA_DE === 'undefined' ? {} : RUA_DE).forEach(([id, nome]) => {
      const p = onde(id); if (!p) return; const r = Math.floor(p[1] / 9); if (!TOWN.avenidas[r]) return;
      const w = Font.width(nome) + 6, y = meioAv(r) + 13, x0 = Math.round(p[0] * 16 - w / 2);
      const ocupada = x => TOWN.ruas.some(([u]) => x < u * 16 + 56 && x + w > u * 16 - 30) || postas.some(q => q[1] === y && x < q[0] + q[2] + 6 && x + w + 6 > q[0]);
      let x = x0; for (let n = 1; n < 60 && ocupada(x); n++) x = x0 + (n % 2 ? -1 : 1) * Math.ceil(n / 2) * 8;   // o mais perto possível da porta, dos dois lados
      postas.push([x, y, w]);
      R(c, x + (w >> 1), y + 9, 2, 5, '#5a6270'); R(c, x - 1, y - 1, w + 2, 11, '#ffffff'); R(c, x, y, w, 9, '#1c4fa0'); Font.draw(c, nome, x + 3, y + 2, '#ffffff');
    });
  }
  // guarda-corpo das pontes
  TOWN.avenidas.forEach(([a, b], r) => { if (a < TOWN.rio && b > TOWN.rio) [-17, 14].forEach(d => { R(c, TOWN.rio * 16 - 14, meioAv(r) + d, 64, 3, '#8a94a4'); for (let i = 0; i < 9; i++) R(c, TOWN.rio * 16 - 14 + i * 8, meioAv(r) + d - 3, 2, 5, '#c8d0da'); }); });
  drawQuintais(c); drawPraca(c); drawCampo(c);
  fundoDeSaoPaulo(c);
  TOWN.vizinhas.forEach(v => desenharVizinha(c, v));
  TOWN.arvores.forEach(([x, y, n]) => arvoreGBA(c, x * 16 + 8, y * 16 + 14, n));
  drawPlacasDeRua(c);
  TOWN.blds.forEach(b => { novaObra(); PREDIOS[b.id](c, b.x * 16, b.y * 16); });
  drawEstacionados(c); drawParque(c);
  if (typeof drawCidades === 'function') drawCidades(c);
  placaEstrada(c, TOWN.fim * 16 + 16, 40, 'ALFENAS');
  TOWN.pedacos.forEach(([nome, x0, , r0]) => placaEstrada(c, (x0 - 6) * 16 + (nome.length > 12 ? -8 : 8), ((r0 + 1) * 9 + 2) * 16 + 8, x0 === 142 ? 'VIAJAR >' : nome));   // a placa na entrada de cada cidade
  _townCv = cv; _townDe = de; return cv;
}

// altura da câmera: 'fundo' é onde acaba a parte visível (160 a pé, 112 com a caixa de texto do carro)
const camYDe = (y, fundo) => Math.round(clamp(y - (fundo - EX) / 2, EX, TOWN.h * 16 - fundo));
