// ---------- a Unifenas (campus na saída da cidade, com a pirâmide e os cursos) e o Campo do América ----------
function predioDoCurso(c, x, y, nome, telhado, parede) {
  R(c, x, y, 66, 36, '#24243a'); R(c, x + 1, y + 1, 64, 34, parede); R(c, x + 1, y + 1, 64, 12, telhado);
  Font.draw(c, nome, x + 33 - (Font.width(nome) >> 1), y + 3, '#ffffff');
  [6, 18, 42, 54].forEach(a => { R(c, x + a, y + 17, 8, 9, '#6a8aa8'); R(c, x + a + 1, y + 18, 3, 3, '#cfe8f6'); }); R(c, x + 29, y + 20, 9, 15, '#6a3a22');
}
PREDIOS.unifenas = function (c, x, y) {   // o campus todo: fica na saída da cidade
  const X = x - 112, Y = y - 56;
  R(c, X, Y, 272, 96, '#4a9a5a'); R(c, X + 2, Y + 2, 268, 92, '#8ad898');
  R(c, X + 126, Y + 60, 20, 36, '#e0d4b0'); R(c, X + 40, Y + 68, 192, 8, '#e0d4b0');
  predioDoCurso(c, X + 4, Y + 5, 'MEDICINA', '#c8303a', '#f8f4ec'); predioDoCurso(c, X + 4, Y + 52, 'ODONTO', '#2a9a8a', '#f4f8f8');
  predioDoCurso(c, X + 202, Y + 5, 'PSICOLOGIA', '#7a4aa8', '#f6eefa'); predioDoCurso(c, X + 202, Y + 52, 'DIREITO', '#8a2430', '#f4e8d0');
  piramide(c, X + 136, Y + 68, 60); R(c, X + 132, Y + 58, 9, 11, '#2a3a5a');
  [[82, 14], [190, 14], [88, 40], [184, 40]].forEach(([a, b]) => { disc(c, X + a, Y + b, 8, 8, '#3f8a48'); disc(c, X + a - 2, Y + b - 2, 4, 4, '#5aa860'); R(c, X + a - 1, Y + b + 7, 3, 6, '#6a4428'); });
  [[96, 74, '#e86a8a'], [172, 76, '#4a86d0'], [186, 72, '#f2c230']].forEach(([a, b, cor]) => { disc(c, X + a, Y + b, 3, 3, '#e9b894'); R(c, X + a - 3, Y + b + 3, 7, 8, cor); });
  const w = Font.width('UNIFENAS') + 14, px = X + 136 - (w >> 1); R(c, px, Y + 79, w, 15, '#24243a'); R(c, px + 1, Y + 80, w - 2, 13, '#2a4a8a'); Font.draw(c, 'UNIFENAS', px + 7, Y + 83, '#ffffff');
};

// por dentro: o campus, com a pirâmide, e uma sala para cada curso
function fundoUnifenas(c, t) {
  const noite = isNight();
  R(c, 0, 0, 240, 112, noite ? '#2a2c5a' : '#bfe4f8');
  [[2, 'MEDICINA', '#c8303a', '#f8f4ec'], [62, 'ODONTO', '#2a9a8a', '#f4f8f8'], [122, 'PSICOLOGIA', '#7a4aa8', '#f6eefa'], [182, 'DIREITO', '#8a2430', '#f4e8d0']].forEach(([x, nome, telhado, parede]) => {
    R(c, x, 2, 56, 70, parede); R(c, x, 2, 56, 13, telhado); Font.draw(c, nome, x + 28 - (Font.width(nome) >> 1), 5, '#ffffff');
    for (let a = 6; a < 46; a += 15) for (let b = 22; b < 62; b += 14) R(c, x + a, b, 10, 9, noite ? '#f8d878' : '#6a8aa8');
  });
  R(c, 0, 72, 240, 40, '#7ac860'); R(c, 0, 92, 240, 20, '#d8d0c0'); for (let x = 0; x < 240; x += 20) R(c, x, 92, 1, 20, '#b8b0a0');
  piramide(c, 130, 92, 52); R(c, 123, 76, 15, 16, '#2a3a5a'); R(c, 130, 76, 1, 16, '#7aa8c8');
}
const chaoDaSala = (c, parede, friso, chao) => { R(c, 0, 0, 240, 112, parede); R(c, 0, 58, 240, 54, chao); R(c, 0, 56, 240, 3, friso); };
const placaDaSala = (c, nome, cor) => { const w = Font.width(nome) + 14; placaNoAlto(c, 18, () => { R(c, 119 - (w >> 1), 3, w + 2, 15, '#24243a'); R(c, 120 - (w >> 1), 4, w, 13, cor); Font.draw(c, nome, 120 - (Font.width(nome) >> 1), 7, '#ffffff'); }); };
const SALAS = {
  uni_med(c) {
    chaoDaSala(c, '#e4f0ea', '#8ab8a8', '#c8d8d4'); placaDaSala(c, 'MEDICINA', '#c8303a');
    R(c, 12, 22, 26, 26, '#ffffff'); R(c, 22, 26, 6, 18, '#e8404a'); R(c, 16, 32, 18, 6, '#e8404a');
    const ex = 150; disc(c, ex, 30, 7, 8, '#f4f0e0'); R(c, ex - 4, 28, 3, 3, '#24243a'); R(c, ex + 2, 28, 3, 3, '#24243a'); R(c, ex - 3, 34, 7, 1, '#24243a'); R(c, ex - 1, 38, 3, 30, '#f4f0e0'); for (let y = 43; y < 60; y += 5) R(c, ex - 9, y, 19, 2, '#f4f0e0'); R(c, ex - 9, 68, 19, 3, '#f4f0e0'); [-7, 5].forEach(a => R(c, ex + a, 71, 3, 24, '#f4f0e0'));
    R(c, 56, 78, 72, 12, '#f8f8fc'); R(c, 56, 76, 18, 6, '#bfe4f8'); R(c, 56, 90, 72, 4, '#8a92a4'); [60, 122].forEach(x => R(c, x, 94, 3, 12, '#8a92a4'));
    R(c, 214, 22, 20, 30, '#ffffff'); R(c, 217, 26, 14, 4, '#e8404a'); [34, 40, 46].forEach(y => R(c, 217, y, 14, 1, '#8a92a4'));
  },
  uni_psi(c) {
    chaoDaSala(c, '#efe4f4', '#a888c0', '#c8a078'); placaDaSala(c, 'PSICOLOGIA', '#7a4aa8');
    const poltrona = (x, cor, esc) => { R(c, x, 62, 40, 30, cor); R(c, x - 6, 74, 8, 24, esc); R(c, x + 38, 74, 8, 24, esc); R(c, x + 2, 82, 36, 14, esc); R(c, x + 2, 96, 5, 7, '#6a4428'); R(c, x + 33, 96, 5, 7, '#6a4428'); };
    poltrona(20, '#8a7ac0', '#6a5a9a'); poltrona(136, '#d88a7a', '#b86a5a');
    R(c, 176, 20, 52, 36, '#8a5a38'); for (let y = 23; y < 54; y += 16) for (let x = 179; x < 224; x += 6) R(c, x, y, 4, 13, ['#e86a8a', '#4a86d0', '#f2c230', '#5aa86a'][(x + y) % 4]);
    R(c, 20, 22, 32, 28, '#ffffff'); R(c, 35, 26, 2, 20, '#7a4aa8'); [[28, 26], [43, 26]].forEach(([x, y]) => R(c, x, y, 2, 10, '#7a4aa8')); R(c, 29, 36, 14, 2, '#7a4aa8'); R(c, 32, 44, 8, 2, '#7a4aa8');
    disc(c, 110, 66, 9, 10, '#4a9a50'); disc(c, 104, 58, 5, 6, '#5aa860'); R(c, 104, 76, 12, 16, '#b8704a');
  },
  uni_odonto(c) {
    chaoDaSala(c, '#e2f4f4', '#6ab8b8', '#d8e4e8'); placaDaSala(c, 'ODONTOLOGIA', '#2a9a8a');
    disc(c, 34, 34, 13, 12, '#ffffff'); R(c, 23, 36, 8, 18, '#ffffff'); R(c, 37, 36, 8, 18, '#ffffff'); R(c, 29, 31, 3, 3, '#24243a'); R(c, 37, 31, 3, 3, '#24243a'); R(c, 30, 39, 9, 2, '#e86a7a');
    R(c, 90, 78, 56, 10, '#4ab0c8'); R(c, 134, 52, 14, 28, '#4ab0c8'); R(c, 136, 48, 12, 8, '#7ac8d8'); R(c, 82, 84, 14, 6, '#4ab0c8'); R(c, 112, 88, 8, 14, '#8a92a4'); R(c, 100, 102, 32, 4, '#8a92a4');
    R(c, 96, 22, 3, 18, '#8a92a4'); R(c, 96, 38, 24, 3, '#8a92a4'); disc(c, 122, 42, 8, 5, '#c8d0e0'); disc(c, 122, 44, 5, 3, '#fff8c0');
    R(c, 168, 62, 34, 30, '#f8f8fc'); R(c, 168, 62, 34, 3, '#8a92a4'); [['#e86a8a', 173], ['#4a86d0', 183], ['#5aa86a', 193]].forEach(([cor, x]) => { R(c, x, 50, 2, 12, cor); R(c, x - 1, 47, 4, 4, '#ffffff'); });
    R(c, 212, 24, 22, 26, '#ffffff'); disc(c, 223, 36, 7, 7, '#cfe8f6');
  },
  uni_dir(c) {
    chaoDaSala(c, '#f0e2c8', '#8a5a38', '#a87850'); placaDaSala(c, 'DIREITO', '#8a2430');
    for (let x = 14; x < 60; x += 9) R(c, x, 24, 7, 24, ['#8a2430', '#2a4a8a', '#2a6a4a'][(x >> 1) % 3]); R(c, 12, 48, 50, 3, '#6a4428'); R(c, 12, 20, 50, 3, '#6a4428');
    const bx = 190; R(c, bx, 22, 3, 34, '#c8a030'); R(c, bx - 20, 24, 43, 2, '#c8a030'); [-18, 18].forEach(a => { R(c, bx + a, 26, 1, 10, '#c8a030'); R(c, bx + a - 6, 36, 13, 3, '#c8a030'); }); R(c, bx - 6, 56, 15, 3, '#c8a030');
    R(c, 66, 74, 108, 30, '#7a4a2a'); R(c, 62, 70, 116, 6, '#8a5a38'); [72, 108, 144].forEach(x => R(c, x, 80, 24, 20, '#6a3a1e'));
    R(c, 132, 66, 16, 5, '#5a3018'); R(c, 138, 60, 5, 7, '#5a3018'); R(c, 134, 57, 13, 4, '#5a3018');
  }
};
const ceuDoCampus = c => { R(c, 0, 0, 240, 50, isNight() ? '#2a2c5a' : '#bfe4f8'); for (let x = 8; x < 240; x += 34) disc(c, x, 50, 20, 14, '#3f8a48'); R(c, 0, 50, 240, 62, '#7ac860'); };
Object.assign(SALAS, {
  uni_lago(c, t) {
    ceuDoCampus(c); disc(c, 130, 78, 108, 24, '#d8c890'); disc(c, 130, 78, 104, 21, isNight() ? '#2a5a8a' : '#58b8e8');
    for (let i = 0; i < 9; i++) R(c, 48 + (i * 47 + (t >> 3)) % 160, 68 + (i * 11) % 22, 8, 1, '#c8ecff');
    [[96, 74, 1], [158, 84, -1]].forEach(([x, y, d]) => { const px = x + Math.round(Math.sin(t / 70 + x) * 14); disc(c, px, y, 7, 4, '#ffffff'); disc(c, px + d * 6, y - 5, 3, 3, '#ffffff'); R(c, px + d * 9, y - 5, 3, 2, '#f8a030'); });
    R(c, 0, 98, 240, 14, '#8a9a5a'); placaDaSala(c, 'LAGO DA UNIFENAS', '#2a6ab0');
  },
  uni_quadra(c) {
    ceuDoCampus(c); R(c, 10, 60, 220, 52, '#c8663a'); R(c, 14, 64, 212, 1, '#ffffff'); R(c, 119, 64, 2, 48, '#ffffff'); for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283; R(c, 120 + Math.cos(a) * 26, 88 + Math.sin(a) * 12, 2, 1, '#ffffff'); }
    [[16, 1], [224, -1]].forEach(([x, d]) => { R(c, x - 1, 28, 3, 44, '#8a94a4'); R(c, x - 8, 22, 17, 13, '#ffffff'); R(c, x + d * 6 - 5, 35, 11, 2, '#e8602a'); });
    placaDaSala(c, 'QUADRA', '#c8502a');
  },
  uni_vet(c) {
    chaoDaSala(c, '#e4f4ea', '#6aa880', '#d0dcd4'); placaDaSala(c, 'HOSPITAL VETERINÁRIO', '#2a7a4a');
    R(c, 16, 24, 30, 30, '#ffffff'); R(c, 27, 28, 8, 22, '#2a9a5a'); R(c, 20, 35, 22, 8, '#2a9a5a');
    R(c, 96, 74, 66, 6, '#c8d0d8'); [100, 154].forEach(x => R(c, x, 80, 4, 24, '#8a92a4')); desenharBicho(c, { a: 128, larg: 1, y: 74, x0: 0, v: .01, cor: '#c87838' }); desenharBicho(c, { gato: true, a: 60, larg: 1, y: 100, x0: 300, v: .01, cor: '#e8a040' });
    R(c, 182, 50, 46, 38, '#8a5a38'); R(c, 185, 53, 40, 32, '#c8a068'); disc(c, 198, 70, 8, 7, '#6a4426'); R(c, 206, 66, 14, 12, '#6a4426'); R(c, 192, 72, 4, 3, '#24243a');
  },
  uni_fazenda(c, t) {
    ceuDoCampus(c); R(c, 150, 26, 60, 34, '#b8442e'); R(c, 146, 20, 68, 8, '#6a2a1e'); R(c, 170, 40, 20, 20, '#f4e8d8');
    for (let x = 0; x < 140; x += 16) R(c, x + 4, 56, 3, 16, '#8a5a34'); R(c, 0, 59, 140, 3, '#a87040'); R(c, 0, 66, 140, 3, '#a87040');
    [[50, 90], [180, 94]].forEach(([x, y]) => { R(c, x - 20, y - 14, 34, 16, '#ffffff'); R(c, x - 12, y - 10, 9, 8, '#24243a'); R(c, x + 12, y - 22, 14, 13, '#ffffff'); R(c, x + 20, y - 14, 8, 5, '#f8b0a8'); R(c, x + 16, y - 18, 2, 2, '#24243a'); [-18, -8, 2, 9].forEach(a => R(c, x + a, y + 2, 4, 9, '#d8d4cc')); });
    placaDaSala(c, 'FAZENDA ESCOLA', '#8a6a2a');
  }
});
const _interiorAntesDaUnifenas = drawInterior2;
drawInterior2 = function (c, kind, t) { return kind === 'unifenas' ? fundoUnifenas(c, t) : SALAS[kind] ? SALAS[kind](c, t) : kind === 'campo' ? campoDoAmerica(c, t) : _interiorAntesDaUnifenas(c, kind, t); };

const aulaDaNany = async () => {
  const antes = place.actors; place.actors = antes.concat([actor('nany', 120)]); add({ diversao: 14, carinho: 12 }); burst('heart', 4, 120, 60);
  await say('Surpresa! A Lilívia veio assistir à minha aula de Direito. Senta aqui do meu lado, doutora!', { who: 'TIA NANY' }); place.actors = antes;
};
const CURSOS = {
  uni_med: ['Medicina', [['Ouvir o coração', 'Tum-tum, tum-tum! Com o estetoscópio, ela ouviu o coração do papai e arregalou os olhos.', 'S'], ['Ver o esqueleto', 'Ela deu tchau para o esqueleto. Ele continuou muito sério.', 'S'], ['Curativo no urso', 'Um curativo na orelha, outro no pé e um na barriga. O ursinho está curadíssimo.', 'B']]],
  uni_psi: ['Psicologia', [['Escutar o papai', 'Ela sentou na poltrona, ouviu com toda a atenção e respondeu com um abraço.', 'C'], ['Fazer carinhas', 'Feliz, brava, curiosa e com sono: a carinha de sono ficou perfeita.', 'B'], ['Lembrar da faculdade', 'O Papaleco olhou em volta: "Foi aqui na Unifenas que o papai se formou, para aprender a escutar as pessoas."', 'C']]],
  uni_odonto: ['Odontologia', [['Cadeira que sobe', 'Zuuum! A cadeira subiu, desceu, subiu. Ela pediu "mais!" com as duas mãos.', 'B'], ['Escovar o dentão', 'Com uma escova maior que o braço, ela escovou o dente gigante até brilhar.', 'S'], ['Contar os dentinhos', 'Um, dois, três... e uma mordidinha no dedo de quem estava contando.', 'B']]],
  uni_dir: ['Direito', [['Aula da Tia Nany', aulaDaNany], ['Lembrar da faculdade', 'A Mamaleca sorriu para a sala de aula: "Foi aqui na Unifenas que a mamãe se formou em Direito, filha."', 'C'], ['Martelinho do juiz', 'Toc, toc, toc! Ela decretou que hoje tem bolo.', 'B'], ['Defender o urso', 'O ursinho foi acusado de comer o biscoito. Ela deu um abraço nele, e o caso foi encerrado.', 'C']]]
,
  uni_lago: ['Lago', [['Dar tchau aos patos', 'Os patos vieram nadando. Ela deu tchau, eles responderam "quá", e a conversa foi longa.', 'B'], ['Piquenique na beira', 'Toalha na grama, frutinha e o lago brilhando. O papai cochilou.', 'F', 'f'], ['Contar os patos', 'Um, dois... o terceiro mergulhou. Ficaram dois.', 'C']]],
  uni_quadra: ['Quadra', [['Arremessar na cesta', 'O papai levantou a Lilívia bem alto: ela largou a bola dentro da cesta. Ponto!', 'A'], ['Correr na quadra', 'Correu de uma linha à outra e se jogou no colo da mamãe na chegada.', 'A', 'a'], ['Torcer pelo time', 'Ela bateu palma para os estudantes. Errou o time, mas torceu muito.', 'B']]],
  uni_vet: ['Hospital veterinário', [['Visitar o cachorro', 'O cachorro abanou o rabo. Ela abanou a mão. Entenderam-se muito bem.', 'C'], ['Carinho no gatinho', 'Carinho bem de leve, na cabecinha. O gato ronronou e ela fez "prrr" junto.', 'C'], ['Curativo no bichinho', 'Ajudou a pôr o curativo no cachorro de pelúcia. Alta concedida.', 'B']]],
  uni_fazenda: ['Fazenda escola', [['Ver as vaquinhas', 'A vaca fez "muuu". Ela fez um "muuu" maior ainda.', 'B'], ['Cheiro de roça', 'Ela torceu o narizinho, depois riu: cheiro de vaca é forte!', 'S'], ['Mamadeira do bezerro', 'O bezerro mamou a mamadeira gigante. Ela quis conferir a dela.', 'C']]]
};
async function visitarUnifenas() {
  const p = PONTOS.unifenas, fazer1 = async a => { if (typeof a[1] === 'function') await a[1](); else await fazerAcao({ who: '', t: p.curto }, a); };
  for (; ;) {
    const salas = Object.keys(CURSOS), no = CURSOS[place.bg], acoes = no ? no[1] : p.acoes;
    const op = no ? acoes.map(a => a[0]).concat('Voltar ao campus') : salas.map(id => CURSOS[id][0]).concat(acoes.map(a => a[0]), 'Ir embora');
    const k = await choose(op, { cols: 2, prompt: no ? no[0] : 'Unifenas' });
    if (no) { if (k < 0 || k >= acoes.length) await irComodo('unifenas'); else await fazer1(acoes[k]); continue; }
    if (k < 0 || k >= op.length - 1) return;
    if (k < salas.length) await irComodo(salas[k]); else await fazer1(acoes[k - salas.length]);
  }
}
PLACES.unifenas = async function () {
  place.lx = 206; place.actors = [actor('papaleco', 22), actor('mamaleca', 66)];
  const [who, fala] = sortear('ponto_unifenas', PONTOS.unifenas.falas); await say(fala, { who }); await carimbar('unifenas');
  await visitarUnifenas(); place.lx = 190;
};
for (const id in SALAS) PLACE_NAMES[id] = 'Unifenas';
VIDROS.uni_psi = [86, 20, 30, 26]; SALAS.uni_psi = (desenho => (c, t) => { desenho(c, t); R(c, 83, 17, 36, 32, '#8a5a38'); R(c, 86, 20, 30, 26, '#bfe4f8'); R(c, 100, 20, 2, 26, '#8a5a38'); })(SALAS.uni_psi);

// ---------- o Campo do América ----------
PREDIOS.campo = function (c, x, y) {   // o gramado já está no mapa: aqui entram a arquibancada e a placa
  R(c, x - 40, y - 34, 112, 10, '#8a92a4'); R(c, x - 40, y - 34, 112, 2, '#c8d0e0'); for (let i = 0; i < 18; i++) disc(c, x - 36 + i * 6, y - 37, 2, 2, ['#c8303a', '#2a7a4a', '#f2c230'][i % 3]);
  const s = 'CAMPO DO AMÉRICA', w = Font.width(s) + 8, px = x + 24 - (w >> 1), y0 = c === fundoDoMapa ? y - 53 : TOWN_LEGENDA(y); guardarPlaca(c, px, y0, w, 11); R(c, px, y0, w, 11, '#24243a'); R(c, px + 1, y0 + 1, w - 2, 9, '#fffaf0'); Font.draw(c, s, px + 4, y0 + 2, '#2a7a4a');
};
function campoDoAmerica(c, t) {
  const noite = isNight(); R(c, 0, 0, 240, 112, noite ? '#2a2c5a' : '#bfe4f8');
  R(c, 0, 30, 240, 28, '#8a92a4'); for (let y = 34; y < 56; y += 8) { R(c, 0, y + 4, 240, 2, '#6a7284'); for (let x = 5 + (y % 16); x < 240; x += 11) disc(c, x, y + ((x + (t >> 4)) % 3 === 0 ? -1 : 0), 3, 3, ['#c8303a', '#2a7a4a', '#f2c230', '#e9b894'][(x + y) % 4]); }
  placaNoAlto(c, 24, () => { R(c, 60, 8, 120, 16, '#24243a'); R(c, 61, 9, 118, 14, '#2a7a4a'); Font.draw(c, 'CAMPO DO AMÉRICA', 120 - (Font.width('CAMPO DO AMÉRICA') >> 1), 12, '#ffffff'); });
  R(c, 0, 58, 240, 54, '#5ab05a'); for (let x = 0; x < 240; x += 40) R(c, x, 58, 20, 54, '#52a652'); R(c, 0, 58, 240, 2, '#ffffff'); R(c, 119, 58, 2, 54, '#ffffff');
  for (let i = 0; i < 64; i++) { const a = i / 64 * 6.283; R(c, 120 + Math.cos(a) * 34, 84 + Math.sin(a) * 15, 2, 1, '#ffffff'); }
}
function bolaDeFutebol(c, x, y, r) { disc(c, x, y, r + 1, r + 1, '#24243a'); disc(c, x, y, r, r, '#ffffff'); disc(c, x, y, r / 3, r / 3, '#24243a'); [[0, -1], [1, 0], [-1, 0], [0, 1]].forEach(([a, b]) => R(c, x + a * (r - 1) - 1, y + b * (r - 1) - 1, 2, 2, '#24243a')); }
// o lance do minijogo: gol = ela chuta e o papai agarra; defesa = o papai chuta e ela agarra
function desenhaLance(c, m) {
  if (place.bg === 'es_alfenense' || /^clube_/.test(place.bg)) CENAS[place.bg](c, T); else campoDoAmerica(c, T); const defesa = m.theme === 'defesa', acertou = m.res === 'ok' || (m.done && m.hits > 0);
  R(c, 62, 34, 118, 52, 'rgba(255,255,255,.18)'); for (let x = 66; x < 178; x += 8) R(c, x, 36, 1, 50, 'rgba(255,255,255,.55)'); for (let y = 42; y < 86; y += 8) R(c, 64, y, 114, 1, 'rgba(255,255,255,.55)');
  R(c, 60, 32, 122, 4, '#ffffff'); R(c, 60, 32, 4, 56, '#ffffff'); R(c, 178, 32, 4, 56, '#ffffff');
  const balanco = Math.round(Math.sin(T / 14) * 34);
  if (!defesa) {
    const gx = m.res === 'ok' ? 90 : m.res === 'miss' ? 138 : 121 + balanco; retrato(c, 'papaleco', gx, 86, 1.3, { wave: false, prop: null });
    bolaDeFutebol(c, m.res === 'ok' ? 156 : m.res === 'miss' ? 138 : 122, m.res === 'ok' ? 52 : m.res === 'miss' ? 66 : 100, m.res ? 4 : 6);
    if (bebeDeColo()) { retrato(c, 'mamaleca', m.res ? 62 : 46 + ((T >> 4) & 1) * 2, 109, 1.3, { wave: false, prop: null, arms: acertou ? 'up' : null }); torcedorLili(c, 16, 110, 1.3, acertou ? 'maos' : null); } else torcedorLili(c, 40, 108, 1.3, acertou ? 'maos' : null);
  } else {
    retrato(c, 'papaleco', 34, 108, 1.6, { wave: false, prop: null }); const gx = m.res === 'ok' ? 138 : m.res === 'miss' ? 92 : 121 + balanco;
    if (bebeDeColo()) { retrato(c, 'mamaleca', gx, 88, 1.3, { wave: false, prop: null, arms: 'up' }); torcedorLili(c, 212, 110, 1.3, m.res === 'ok' ? 'maos' : null); } else torcedorLili(c, gx, 86, 1.3, m.res === 'ok' ? 'maos' : null);
    bolaDeFutebol(c, m.res === 'ok' ? 138 : m.res === 'miss' ? 160 : 68, m.res === 'ok' ? 62 : m.res === 'miss' ? 68 : 100, m.res ? 4 : 6);
  }
}
async function jogarBola(theme, title, bom, ruim) {
  const antes = place.actors;
  if (bebeDeColo()) {   // bebê ainda não joga bola: a Mamaleca entra em campo e ela torce do carrinho
    if (theme === 'defesa') { title = 'MAMALECA NO GOL'; bom = 'Que defesa da Mamaleca! A Lilívia mexeu os pezinhos de alegria.'; ruim = 'Entrou uma! A Mamaleca culpou o sol, e a Lilívia achou graça.'; }
    else { title = 'MAMALECA CHUTA A GOL'; bom = 'GOOOL da Mamaleca! A Lilívia balançou as perninhas: ela já quer jogar também.'; ruim = 'Passou raspando! A Mamaleca jurou que foi o vento, e a Lilívia riu.'; }
    await say(theme === 'defesa' ? 'Você ainda é bebezinha, filha. Hoje a mamãe vai para o gol e você torce!' : 'Você ainda é bebezinha, filha. Deixa que a mamãe chuta e você torce!', { who: 'MAMALECA' });
  }
  place.actors = [];
  const gols = await timing({ theme, rounds: 5, title }); place.actors = antes; marcar('brinquedo');
  add({ diversao: 14 + gols * 4, carinho: 8, sono: -4 }); burst('star', 4, place.lx, 60); await say(gols >= 3 ? bom : ruim, { who: 'PAPALECO' }); await rewardStars('futebol', 1 + gols);
}
const chuteAGol = () => jogarBola('gol', 'CHUTE A GOL', 'GOOOL do América! A torcida gritou o nome dela!', 'A bola passou perto! No próximo chute o goleiro que se cuide.');
const serGoleira = () => jogarBola('defesa', 'LILÍVIA NO GOL', 'Que defesa! Nem o papai acreditou na goleira.', 'A bola entrou, mas ela riu tanto que valeu o jogo.');
const comOBenicio = async () => {
  const antes = place.actors; place.actors = antes.concat([par('benicio', 140)]); add({ diversao: 20, carinho: 10, sono: -4 }); burst('note', 5, place.lx, 60);
  await say(bebeDeColo() ? 'A bola rolou, a Mamaleca devolveu de mansinho, e a Lilívia acompanhou tudo com os olhinhos.' : nasceu('benicio') ? 'O Benício rolou a bola, ela devolveu de mão, e os dois saíram correndo atrás. Placar: muitas risadas.' : 'A bola rolou, ela devolveu de mão e foi atrás. Placar: muitas risadas.'); place.actors = antes;
};
