'use strict';
// ===== Unifal: a sede em Alfenas e o campus de Varginha. A Tia Tê fez mestrado lá =====
// ---------- as duas frentes, como nas fotos do site da universidade ----------
function frenteUnifal(c) {   // o pórtico: o arco azul, a guarita redonda e a grade
  _ceu(c, '#8a8880'); [[18, 46, 20], [60, 40, 17], [190, 42, 19], [226, 46, 18]].forEach(([x, y, r]) => _arvore(c, x, y, r));
  R(c, 0, 58, 240, 26, '#5a8a50'); R(c, 0, 80, 240, 4, '#c8c0b0');
  for (let x = 0; x < 240; x += 4) if (x < 70 || x > 176) R(c, x, 56, 2, 26, '#1c3a78'); R(c, 0, 56, 70, 2, '#1c3a78'); R(c, 177, 56, 63, 2, '#1c3a78');
  sinal(c, 48, 18, 14, 66, '#c8c8c4'); R(c, 49, 19, 4, 64, '#e0e0dc'); sinal(c, 192, 24, 12, 60, '#1f4488'); R(c, 193, 25, 3, 58, '#3a64b0');
  R(c, 62, 38, 130, 9, '#24243a'); R(c, 62, 39, 130, 7, '#efe6cc'); R(c, 62, 44, 130, 2, '#cfc4a4');
  for (let i = 0; i < 172; i++) { const y = 24 - Math.round(Math.sin(i / 171 * Math.PI) * 11); R(c, 38 + i, y - 1, 1, 23, '#24243a'); R(c, 38 + i, y, 1, 21, '#1f4488'); R(c, 38 + i, y, 1, 2, '#4a74c0'); }
  _letras(c, 'UNIVERSIDADE FEDERAL', 124, 17, '#ffffff'); _letras(c, 'DE ALFENAS', 124, 25, '#ffffff');
  disc(c, 124, 50, 17, 5, '#24243a'); R(c, 107, 50, 35, 34, '#24243a'); R(c, 108, 50, 33, 33, '#f0e8d0'); R(c, 108, 56, 33, 11, '#2a3a4a'); for (let x = 116; x < 140; x += 8) R(c, x, 56, 1, 11, '#f0e8d0'); R(c, 110, 58, 4, 2, '#8ac0e0'); R(c, 108, 78, 33, 5, '#cfc4a4');
  [[78, 20], [150, 20]].forEach(([x, w]) => { R(c, x, 68, w, 2, '#e8b82a'); R(c, x, 70, w, 2, '#24243a'); });
  R(c, 24, 58, 3, 26, '#6a4a2a'); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; for (let k = 2; k < 13; k += 2) R(c, 25 + Math.cos(a) * k, 56 + Math.sin(a) * k * .8, 2, 1, i % 2 ? '#3a8a4a' : '#5aaa58'); }
  for (let x = 84; x < 164; x += 12) R(c, x, 88, 7, 16, '#f0f0ec'); R(c, 0, 84, 240, 2, '#e8c83a');
}
function frenteUnifalVga(c) {   // o prédio comprido, os brises e a torre escura no meio
  _ceu(c, '#8a8880'); [[10, 54, 15], [232, 52, 16]].forEach(([x, y, r]) => _arvore(c, x, y, r));
  R(c, 14, 24, 212, 46, '#24243a'); R(c, 15, 25, 210, 44, '#f0ead8'); R(c, 15, 25, 210, 2, '#ffffff');
  [30, 41, 52, 62].forEach((y, j) => { for (let x = 19; x < 222; x += 11) { R(c, x, y, 8, 5, j === 3 ? '#4a5a6a' : '#7ab0d0'); R(c, x, y, 8, 1, '#d8ecf8'); } R(c, 15, y + 7, 210, 1, '#a8a8b0'); R(c, 15, y + 8, 210, 1, '#d8d4c4'); });
  R(c, 102, 8, 36, 62, '#24243a'); R(c, 103, 9, 34, 61, '#4a4a78'); R(c, 103, 9, 5, 61, '#5f5f92'); R(c, 132, 9, 5, 61, '#3a3a62'); _letras(c, 'UNIFAL', 120, 13, '#ffffff'); _letras(c, 'MG', 120, 22, '#ffffff'); for (let y = 33; y < 54; y += 7) R(c, 114, y, 12, 4, '#8ac0e0');
  R(c, 110, 56, 20, 14, '#24243a'); R(c, 111, 57, 18, 13, '#bfe4f8'); R(c, 119, 57, 2, 13, '#24243a');
  for (let y = 70; y < 84; y++) R(c, 0, y, 240, 1, y % 3 ? '#5aa850' : '#4e9a48'); R(c, 108, 70, 24, 14, '#d8d0c0'); [[40, 74], [84, 76], [160, 75], [204, 74]].forEach(([x, y]) => { disc(c, x, y, 7, 5, '#3a8a4a'); disc(c, x - 2, y - 1, 4, 3, '#5ab05a'); });
}
function miniUnifal(c, x, y) {
  disc(c, x + 6, y + 14, 8, 8, '#3a8a4a'); disc(c, x + 42, y + 14, 8, 8, '#3a8a4a'); for (let i = 0; i < 48; i += 3) R(c, x + i, y + 20, 1, 12, '#1c3a78'); R(c, x, y + 20, 48, 1, '#1c3a78'); R(c, x + 4, y + 9, 5, 24, '#24243a'); R(c, x + 5, y + 10, 3, 22, '#d0d0cc'); R(c, x + 40, y + 11, 5, 22, '#24243a'); R(c, x + 41, y + 12, 3, 20, '#1f4488');
  for (let i = 0; i < 46; i++) { const d = Math.round(Math.sin(i / 45 * Math.PI) * 5); R(c, x + 1 + i, y + 8 - d, 1, 9, '#24243a'); R(c, x + 1 + i, y + 9 - d, 1, 7, '#1f4488'); } R(c, x + 8, y + 17, 32, 2, '#efe6cc'); R(c, x + 17, y + 19, 14, 14, '#24243a'); R(c, x + 18, y + 19, 12, 13, '#f0e8d0'); R(c, x + 18, y + 22, 12, 4, '#2a3a4a');
}
function miniUnifalVga(c, x, y) {
  R(c, x - 2, y + 9, 52, 24, '#24243a'); R(c, x - 1, y + 10, 50, 22, '#f0ead8'); [12, 18, 24].forEach(j => { for (let i = 1; i < 48; i += 5) R(c, x + i, y + j, 3, 3, '#7ab0d0'); R(c, x - 1, y + j + 4, 50, 1, '#a8a8b0'); });
  R(c, x + 17, y + 1, 14, 32, '#24243a'); R(c, x + 18, y + 2, 12, 31, '#4a4a78'); R(c, x + 20, y + 5, 8, 3, '#ffffff'); R(c, x + 21, y + 26, 6, 7, '#bfe4f8'); R(c, x - 1, y + 31, 50, 2, '#5aa850');
}

// ---------- por dentro ----------
const patioUnifal = nome => (c, t) => {
  R(c, 0, 0, 240, 50, '#bfe6fa'); [[46, 12], [170, 18]].forEach(([x, y]) => { const q = x + Math.sin(t / 90 + x) * 5; disc(c, q, y, 11, 5, '#ffffff'); disc(c, q + 9, y + 2, 8, 4, '#ffffff'); });
  R(c, 0, 50, 240, 62, '#86c866'); R(c, 20, 20, 200, 40, '#24243a'); R(c, 21, 21, 198, 38, '#f0ead8'); R(c, 21, 21, 198, 4, '#1f4488'); for (let x = 28; x < 212; x += 20) { R(c, x, 29, 12, 9, '#7ab0d0'); R(c, x, 29, 12, 2, '#d8ecf8'); R(c, x, 43, 12, 9, '#7ab0d0'); } sinal(c, 108, 40, 24, 19, '#1f4488'); R(c, 119, 41, 2, 18, '#bfd4f0');
  for (let y = 60; y < 112; y++) { const w = 13 + (y - 60) * .8; R(c, 120 - w, y, w * 2, 1, '#dcd4c4'); } [[18, 72], [222, 72]].forEach(([x, y]) => _arvore(c, x, y - 14, 15)); placaDaSala(c, nome, '#1f4488');
};
Object.assign(CENAS, {
  unifal: (c, t) => patioUnifal('UNIFAL - ALFENAS')(c, t), unifal_vga: (c, t) => patioUnifal('UNIFAL - VARGINHA')(c, t),
  unifal_bib(c) {
    chaoDaSala(c, '#f4ecdc', '#a87850', '#c89a68'); for (let e = 0; e < 4; e++) { const x = 6 + e * 60; sinal(c, x, 22, 48, 50, '#8a5a38'); for (let j = 0; j < 3; j++) { R(c, x + 3, 25 + j * 16, 42, 13, '#4a2e1c'); for (let i = 0; i < 40;) { const w = 2 + (i * 7 + j * 3 + e) % 3, h = 9 + (i * 5 + e) % 4; R(c, x + 4 + i, 38 + j * 16 - h, w, h, ['#c8303a', '#2a6ab0', '#f0c040', '#3a9a5a', '#8a5ac8', '#f4ece0'][(i + j + e) % 6]); i += w + 1; } } }
    placaDaSala(c, 'BIBLIOTECA', '#8a5a38');
  },
  unifal_lab(c, t) {
    chaoDaSala(c, '#e4eef8', '#8aa8c8', '#c8d0dc'); for (let i = 0; i < 4; i++) { const x = 12 + i * 58; sinal(c, x, 30, 38, 24, '#2e3240'); R(c, x + 2, 32, 34, 19, ['#4a9ad8', '#5ac07a', '#f0a040', '#a86ad8'][i]); for (let j = 0; j < 4; j++) R(c, x + 5, 35 + j * 4, 8 + (j * 9 + i * 5 + (t >> 4)) % 20, 2, '#ffffff'); R(c, x + 16, 54, 6, 5, '#2e3240'); } R(c, 0, 59, 240, 5, '#a8b4c4'); R(c, 0, 64, 240, 2, '#8a96a8'); for (let i = 0; i < 4; i++) sinal(c, 18 + i * 58, 59, 26, 4, '#f0f0f4');
    placaDaSala(c, 'LABORATÓRIO', '#2a6ab0');
  },
  unifal_mest(c, t, aula) {
    chaoDaSala(c, '#f0eaf4', '#9a8ab8', '#b88a5a'); sinal(c, 50, 22, 140, 34, '#2a5a44'); R(c, 50, 54, 140, 3, '#a87850'); Font.draw(c, 'Estudar é voar', 120 - (Font.width('Estudar é voar') >> 1), 29, '#f4f8f0'); Font.draw(c, 'a + b = Lilívia', 120 - (Font.width('a + b = Lilívia') >> 1), 42, '#f8e0a0'); R(c, 60, 54, 8, 2, '#ffffff'); R(c, 74, 54, 6, 2, '#f8b0c0');
    [14, 204].forEach(x => { sinal(c, x, 26, 22, 28, '#d8a860'); R(c, x + 2, 28, 18, 24, '#fffaf0'); for (let i = 0; i < 5; i++) R(c, x + 4, 32 + i * 3, 14, 1, '#8a8aa0'); disc(c, x + 11, 48, 2, 2, '#c8303a'); }); placaDaSala(c, aula ? 'SALA DE AULA' : 'SALA DO MESTRADO', aula ? '#1f4488' : '#6a4a9a');
  }
});
CENAS.unifal_aula = (c, t) => CENAS.unifal_mest(c, t, true);
CENAS.unifal_ru = c => { chaoDaSala(c, '#f4f0e4', '#c87838', '#d8c8a8'); sinal(c, 20, 24, 200, 28, '#c8d0d8'); for (let x = 30; x < 214; x += 30) { sinal(c, x, 32, 22, 12, '#8a92a4'); disc(c, x + 11, 38, 8, 3, ['#ffffff', '#6a3a22', '#3a8a4a', '#f8a030'][(x / 30 | 0) % 4]); } [24, 132].forEach(x => { R(c, x, 78, 84, 7, '#a87850'); R(c, x + 6, 85, 5, 18, '#6a4428'); R(c, x + 73, 85, 5, 18, '#6a4428'); R(c, x + 24, 73, 30, 5, '#4a86d0'); }); placaDaSala(c, 'RESTAURANTE UNIVERSITÁRIO', '#c87838'); };
CENAS.unifal_palco = (c, t) => { patioUnifal('PALQUINHO')(c, t); sinal(c, 44, 70, 152, 22, '#8a5a34'); R(c, 44, 70, 152, 4, '#c89a68'); for (let x = 48; x < 196; x += 13) disc(c, x, 24 + (x % 26 ? 3 : 0), 3, 3, ['#e84a5a', '#f8c830', '#3a8ae0'][(x / 13 | 0) % 3]); [60, 176].forEach(x => { R(c, x, 40, 2, 30, '#5a6270'); disc(c, x + 1, 38, 4, 4, '#24243a'); }); };
CENAS.unifal_quadra = (c, t) => { CENAS.uni_quadra ? CENAS.uni_quadra(c, t) : SALAS.uni_quadra(c, t); placaDaSala(c, 'QUADRA DA UNIFAL', '#1f4488'); };
COBERTOS.push('unifal_ru', 'unifal_aula', 'unifal_bib', 'unifal_lab', 'unifal_mest');
const beca = { top: '#24243a', ml: true, gola: 'v', prop: null, arte: (c, q) => { R(c, q.hl - 3, q.hy - 3, 20, 3, '#24243a'); R(c, q.hl + 1, q.hy - 1, 12, 3, '#34344c'); R(c, q.hl + 15, q.hy - 1, 1, 7, '#f0c040'); R(c, q.hl + 14, q.hy + 6, 3, 3, '#f0c040'); } };
const SALAS_UNIFAL = [
  ['unifal_mest', 'Sala do mestrado', [
    ['Ouvir a história', async () => { const t = place.actors.find(a => a.id === 'tia_te'), antes = t && { arte: t.arte, top: t.top, gola: t.gola, prop: t.prop }; if (t) Object.assign(t, beca); sfx('grow'); burst('star', 8, 120, 40); try { await say(sortear('mestrado', ['Foi aqui que a tia fez o mestrado em História. Estudei muito, e no fim deu um orgulho enorme!', 'Antes do mestrado, a tia se formou em Direito na UEMG de Frutal. Sou advogada e contadora de histórias!', 'História é descobrir como as pessoas viviam antes da gente. A sua começou agora, e eu não perco um capítulo!', 'Quando eu vesti esta roupa, pensei: um dia a Lilívia vai vestir também. Se ela quiser!']), { who: 'TIA TÊ' }); } finally { if (t) Object.assign(t, antes); } add({ carinho: 18, diversao: 8 }); await rewardStars('mestrado', 2); }],
    ['Escrever na lousa', 'Ela fez um risco, uma bola e outro risco. A Tia Tê deu dez e copiou no caderno.', 'S'], ['Levantar a mão', 'Ela levantou a mão. A Tia Tê: "Pode falar, aluna!" Era só para mostrar a mão mesmo.', 'B'], ['Colo de professora', 'A aula acabou em colo. É a matéria preferida das duas.', 'C']]],
  ['unifal_bib', 'Biblioteca', [['Escolher um livro', 'Entre milhares de livros, ela escolheu o que tinha um gato na capa. Ótimo critério.', 'S'], ['Ler no cantinho', 'A Tia Tê leu bem baixinho. No fim, as duas cochilaram no mesmo capítulo.', 'R'], ['Silêncio!', '"Shhh!", fez a Lilívia para a estante. A estante obedeceu.', 'B']]],
  ['unifal_lab', 'Laboratório', [['Apertar as teclas', 'Ela escreveu "ggggjjjhhh". A Tia Tê guardou o arquivo: "Primeira pesquisa da Lilívia".', 'S'], ['Bolinhas na tela', 'Cada toque fazia uma bolinha colorida. Logo não cabia mais bolinha!', 'B'], ['Fazer de cientista', 'Com a mão no queixo, ela pensou muito. Conclusão: está na hora do lanche.', 'S']]]
];
const AULA_VARGINHA = ['unifal_aula', 'Sala de aula', [['Aula da Tia Tê', 'A Tia Tê contou que fez o mestrado em História na Unifal de Alfenas. Aqui em Varginha, ela veio só passear com a aluna preferida.', 'C'], ...SALAS_UNIFAL[0][2].slice(1)]];
PLACE_NAMES.unifal_aula = 'Unifal';
const PATIO_UNIFAL = [['Piquenique na grama', 'Toalha no gramado do campus, frutinha e estudante passando e dando tchau.', 'F', 'f'], ['Correr no pátio', 'Ela correu de um prédio ao outro. Aprovada em educação física!', 'A']];
const SALAS_DA_SEDE = [
  ['unifal_ru', 'Restaurante Universitário', [['Almoçar no bandejão', 'Arroz, feijão e couve na bandeja. Ela bateu a colher pedindo mais feijão.', 'F', 'f'], ['Entrar na fila', 'A fila andou, ela andou, a fila parou, ela sentou. Fila de universitário!', 'S'], ['Jogar o lixo na lixeira', 'Ela jogou o guardanapo na lixeira do RU e olhou em volta esperando palmas. Ganhou.', 'S']]],
  ['unifal_palco', 'Palquinho', [['Cantar no palquinho', 'Subiu no palquinho e cantou uma música inteira de "lá lá". Foi aplaudida de pé.', 'B'], ['Dançar com a Tia Tê', 'Rodaram tanto que as duas ficaram tontas e sentaram na grama.', 'A'], ['Assistir sentadinha', 'Ficou olhando o violão, sem piscar. Lembrou o papai cantando.', 'C']]],
  ['unifal_quadra', 'Quadra da Unifal', [['Rolar a bola', 'A Tia Tê rolou a bola, ela abraçou a bola e não devolveu. Jogo encerrado.', 'A'], ['Correr atrás da Tê', 'A titia fingiu que não conseguia fugir. Foi alcançada três vezes.', 'A', 'a']]]
];
for (const id of SALAS_UNIFAL.concat(SALAS_DA_SEDE).map(s => s[0])) PLACE_NAMES[id] = 'Unifal';
[['unifal', 78, 11, 'Unifal, a sede (Alfenas)', 'UNIFAL', 'A Unifal! O arco azul é a entrada. Foi aqui que a titia fez mestrado em História.'],
['unifal_vga', 327, 56, 'Unifal, o campus (Varginha)', 'UNIFAL', 'Este é o campus da Unifal em Varginha. Olha a torre com o nome lá no alto!']].forEach(([id, x, y, nome, placaDele, fala]) => {
  noMapaComercio(id, x, y, 0, placaDele, c => c); NOMES_CURTOS[id] = 'UNIFAL'; PLACE_NAMES[id] = nome; VIAGEM[id] = 15;
  CAR_DEST[id] = [['MAMALECA', 'A Tia Tê está esperando a gente na Unifal. Hoje a Lilívia é universitária!'], ['PAPALECO', 'Pequena desse jeito e já na faculdade. Como o tempo voa!']]; CAR_VOLTA[id] = [['PAPALECO', 'Formada em rabisco e doutora em biscoito.'], ['MAMALECA', 'A Tia Tê já quer fazer a sua matrícula, filha.']]; CAR_CHEGADA[id] = id === 'unifal' ? 'Chegamos na Unifal! Olha o arco azul da entrada.' : 'Chegamos na Unifal de Varginha! Olha a torre no meio do prédio.';
  PLACES[id] = async function () {
    const gente = () => { place.actors = [actor('tia_te', 34), actor('mamaleca', 86)]; place.lx = 190; }; gente(); await say(fala, { who: 'TIA TÊ' });
    let no = null, sel = 0;
    const salasDaqui = id === 'unifal' ? SALAS_UNIFAL.concat(SALAS_DA_SEDE) : SALAS_UNIFAL;
    for (; ;) {
      const ajuda = socorro(), n = ajuda.length, acoes = daIdade(no ? no[2] : PATIO_UNIFAL), op = no ? acoes.map(a => a[0]).concat('Voltar ao campus') : salasDaqui.map((s, i) => id === 'unifal_vga' && !i ? AULA_VARGINHA[1] : s[1]).concat(acoes.map(a => a[0]), 'Tirar foto', 'Ir embora');
      const r = await choose(ajuda.map(a => a[0]).concat(op), { cols: 2, start: no || n ? 0 : sel, prompt: avisoSocorro(ajuda) || (no ? no[1] : PLACE_NAMES[id]) }), k = r < 0 ? -1 : r - n, faz = a => fazerAcao({ who: 'TIA TÊ', t: 'Tia Tê', semExtras: true }, a);
      if (r >= 0 && r < n) { await ajuda[r][1](); continue; }
      if (no) { if (k >= 0 && k < acoes.length) { await faz(acoes[k]); continue; } no = null; await irComodo(id); gente(); continue; }
      if (k === op.length - 2) { await tirarFoto(); await flushAch(); await conferirDesejo(); continue; } if (k < 0 || k === op.length - 1) return; sel = k;
      if (k < salasDaqui.length) { no = id === 'unifal_vga' && k === 0 ? AULA_VARGINHA : salasDaqui[k]; await irComodo(no[0]); gente(); } else await faz(acoes[k - salasDaqui.length]);
    }
  };
});
