'use strict';
// ===== O jeito de cada um: bordões, manias e a arte do dia do Miguel =====

// ---------- "Mãezinha do Céu", com a melodia de verdade ----------
// cada nota: [som, duração em colcheias]
const MAEZINHA = (() => {
  const s = 262, t = 330, d = 349, r = 392, m = 440, f = 466;
  const fim = [[f, 2], [m, 1], [r, 1], [m, 2], [d, 1], [m, 1], [r, 2], [d, 1], [t, 1]];
  return [[s, 1], [d, 2], [d, 1], [r, 1], [m, 4], [f, 1], [m, 1], [r, 1], [d, 1], [r, 4], [t, 1], [t, 1], [t, 1], [d, 1], [r, 4], [m, 1], [r, 1], [d, 1], [t, 1], [d, 3],
    [s, 1], [d, 2], [d, 1], [r, 1], [m, 2], [m, 2], [f, 1], [m, 1], [r, 1], [d, 1], [f, 3], [f, 1], ...fim, [d, 3], [f, 1], ...fim, [d, 6]];
})();
// toca notas com durações diferentes. Um toque (ou A) encerra a música
async function tocarNotas(notas, passo = .26) {
  let t = 0, parou = false; tocando++; const pulou = nextPress().then(() => { parou = true; });
  try { for (const [som, n] of notas) { if (parou) break; tone(som, n * passo * .96, 'triangle', .085); tone(som / 2, n * passo * .8, 'sine', .03); t += n; await Promise.race([wait(n * passo * 1000), pulou]); } } finally { tocando--; if (!parou) press('a'); await pulou; }
}
async function cantarMaezinha() {
  place.cantiga = T; comecarAnim('colo', 'BISA');
  const brilho = setInterval(() => burst('note', 1, place.lx - 20, 46), 900);
  overlay = c => { box(c, 0, 112, W, 48); const s = 'A Bisa está cantando "Mãezinha do Céu"'; Font.draw(c, s, 120 - (Font.width(s) >> 1), 124, '#303040'); Font.draw(c, 'Toque para parar', 120 - (Font.width('Toque para parar') >> 1), 140, '#8a8aa0'); };
  try { await tocarNotas(MAEZINHA); } finally { clearInterval(brilho); place.anim = null; overlay = null; }
}

// enquanto ela é bebê de colo, a brincadeira muda para o que um bebê faz
const COM_BEBE = {
  'Contar com ela': ['Olhar o treino', 'Um, dois, três... No carrinho, a Lilívia acompanhou o halter subindo e descendo com os olhinhos.', 'S'], 'Água gelada': ['Cheirinho de neta', 'A Voinha parou o treino só para cheirar a cabecinha da neta. Recarregou a energia!', 'C'],
  'Apertar o muque': ['Segurar o dedo', 'A mãozinha dela fechou no dedo dele. "Que força! Puxou a mim."', 'C'], 'Chamar a atenção': ['Olhar para ele', 'Ela olhou para o Guilherme. Ele olhou para o espelho. O espelho olhou para os dois.', 'S'], 'Elogiar': ['Dar um sorrisinho', 'Ela deu um sorrisinho. Ele pôs a mão no peito: "Eu sabia que você ia notar!"', 'C'],
  'Abanar o papai': ['Colo fresquinho', 'O Papaleco se secou bem antes de pegar a filha no colo. Cheirinho de eucalipto!', 'C'], 'Chá gelado': ['Hora do descanso', 'Mamaleca tomou um chá gelado com a Lilívia dormindo no ombro.', 'R'],
  'Catar bolinhas': ['Seguir a bolinha', 'A bolinha foi para lá, e os olhinhos foram atrás. A bolinha voltou, e eles também.', 'S'], 'Raquete grande': ['Sombra da raquete', 'A raquete fez uma sombrinha xadrez no rosto dela. Ela achou o máximo.', 'B'], 'Ser juíza': ['Torcer no colo', 'No colo da mamãe, ela soltou um gritinho bem na hora do ponto.', 'B'],
  'Enterrada': ['Aviãozinho baixo', 'O Tio KaDu segurou firme a cabecinha e fez um aviãozinho bem devagar.', 'C'], 'Quicar a bola': ['Ouvir a bola', 'Poc, poc, poc! Ela arregalou os olhos a cada quique.', 'S'], 'Comemorar': ['Comemorar baixinho', '"Gooool...", cochichou o Tio Fábio, para não acordar a torcedora.', 'C'], 'Rolar na grama': ['Cheiro de grama', 'Na mantinha, à sombra, ela sentiu o cheiro da grama cortada.', 'S'],
  'Servir a mesa': null, 'Castelo de areia': ['Ver o castelo', 'A Tia Nany fez um castelo, e a Lilívia assistiu do carrinho, na sombra.', 'S'], 'Pé na areia': ['Sombra e brisa', 'O ventinho bateu, e ela fechou os olhinhos.', 'R'], 'Voar alto': ['Voo de bebê', 'Ele levantou a Lilívia bem devagarinho, com as duas mãos. E olhou no espelho para ver se estava fofo.', 'C'],
  'Escrever na lousa': ['Olhar a lousa', 'A Tia Tê desenhou um coração de giz, e ela olhou, olhou, olhou.', 'S'], 'Levantar a mão': ['Mãozinha no ar', 'A mãozinha subiu sozinha. A Tia Tê: "Pode falar, aluna!" Saiu um "aguu".', 'B'], 'Silêncio!': ['Silêncio!', 'O silêncio da biblioteca estava tão bom que ela dormiu em dois minutos.', 'R'], 'Apertar as teclas': ['Luzes da tela', 'As luzinhas coloridas da tela deixaram ela hipnotizada.', 'S'], 'Bolinhas na tela': null, 'Fazer de cientista': ['Cara de cientista', 'Ela franziu a testa como quem descobriu alguma coisa. Era sono.', 'B'], 'Escolher um livro': ['Livro de pano', 'A Tia Tê trouxe um livrinho de pano, macio e cheio de cores.', 'S'], 'Correr no pátio': ['Passear no pátio', 'No carrinho, ela conheceu o campus inteiro. Os estudantes pararam para dar oi.', 'S']
};
const daIdade = acoes => bebeDeColo() ? acoes.map(a => a[0] in COM_BEBE ? COM_BEBE[a[0]] : a).filter(Boolean) : acoes;

// ---------- Guilherme: apaixonado pelo espelho, e boa gente ----------
const ESPELHO = ['Espelho, espelho meu... nem precisa responder. Eu já estou vendo.', 'Shhh. Estou num momento romântico. Eu e o meu bíceps.', 'Este é o meu lado bom. Este aqui também. Os dois ganharam.', 'Academia boa é a que tem espelho grande. Esta merecia um maior.',
  'Eu vim treinar às sete. São nove, e ainda estou no espelho. Valeu cada minuto!', 'Pisquei para o espelho e ele piscou de volta. É recíproco!', 'Lilívia, me ajuda: qual dos dois está mais bonito? Eu ou o reflexo?'];
const EU_SOU_DEMAIS = ['Eu sei, eu sei. Sou lindo, forte e ainda cheiroso.', 'Modéstia à parte... não, deixa a modéstia fora disso. Eu sou incrível!', 'Você viu o que eu fiz? Claro que viu. Não dá para olhar para outro lugar.', 'Se eu fosse um sorvete, seria de três bolas. E com cobertura.', 'Você tem muito bom gosto, Lilívia: escolheu brincar comigo.',
  'Eu até ficaria humilde, mas o espelho não deixa.', 'Todo mundo me pergunta o segredo. É ser eu. Infelizmente, só tem um.', 'Pode tirar foto. Eu espero. Eu sempre espero.', 'Linda você, lindo eu. Que família abençoada no visual!', 'O meu bíceps pediu para dizer que também gostou.',
  'Eu sou tão bom em elogio que até me elogiei sem querer.', 'Você puxou o meu carisma. De nada!', 'Anota aí: Guilherme, campeão, bonito e o melhor companhia do dia.', 'Hoje acordei e pensei: coitado do espelho, vai ter que me dar tchau.', 'Ri, Lilívia, ri! O meu humor também é musculoso.', 'Sou o primo mais bonito. Fiz a votação em casa: um voto, unânime.'];
const noEspelho = x => Object.assign(actor('guilherme', x), { costas: true, arms: 'muque', wave: false, oculosEscuros: null, regata: true, semManga: true, estampa: null, top: '#c8303a', espelho: true });
function reflexoDoGuilherme(c, x, y, k) {   // o que ele vê: ele mesmo, com corações
  const pose = (T >> 6) % 3; retrato(c, 'guilherme', x, y, k, { arms: pose === 2 ? 'up' : 'muque', wave: false, regata: true, semManga: true, estampa: null, top: '#c8303a', oculosEscuros: null, face: pose === 1 ? 'feliz' : null });
  [0, 1, 2].forEach(i => { const q = (T / 70 + i / 3) % 1; if (q < .85) c.drawImage(ICON.heart, Math.round(x - 20 + i * 15 + Math.sin(T / 20 + i) * 2), Math.round(y - 46 * k / 2 * 2 * .8 - q * 14), 8, 8); });
}
function espelhoGrande(c, x, y, w, h, gx) {
  sinal(c, x, y, w, h, '#9aa4b4'); R(c, x + 2, y + 2, w - 4, h - 4, '#cfe6f2');
  c.save(); c.beginPath(); c.rect(x + 2, y + 2, w - 4, h - 4); c.clip(); reflexoDoGuilherme(c, gx, y + h + 6, 1.55); c.restore();
  for (let i = 0; i < 20; i++) R(c, x + w - 8 - (i >> 1), y + 5 + i, 2, 1, 'rgba(255,255,255,.7)');
}
// na academia do Tio Petrous o espelho fica maior quando ele está lá
drawInterior2 = (antes => function (c, kind, t) {
  antes(c, kind, t); if (kind === 'academia' && place.actors.some(a => a.espelho)) espelhoGrande(c, 4, 14, 94, 66, 73);
})(drawInterior2);
// copie a sequência de poses dele
const POSES = [['Muque', 'muque'], ['Braços para cima', 'up'], ['Mãos na cintura', null], ['Beijo no ar', 'face']];
async function copiarPoses() {
  const eu = place.actors.find(a => a.id === 'guilherme'), bebe = ageM() < 12, quem = bebe ? 'A Mamaleca copia as poses, e você dá a nota, Lilívia!' : 'Presta atenção nas poses, que depois é a sua vez!';
  await say(quem, { who: 'GUILHERME' }); const N = ageM() < 48 ? 3 : 4, seq = Array.from({ length: N }, () => Math.random() * 4 | 0); let certos = 0;
  const antes = eu ? { costas: eu.costas, arms: eu.arms } : null;
  if (eu) { eu.costas = false; eu.arms = null; await wait(300); for (const i of seq) { eu.arms = POSES[i][1]; tone(330 + i * 90, .2, 'triangle', .06); await wait(850); eu.arms = null; await wait(260); } }
  for (let k = 0; k < N; k++) { const i = await choose(POSES.map(p => p[0]), { cols: 2, prompt: 'Qual foi a pose ' + (k + 1) + ' de ' + N + '?' }); if (i < 0) break; if (i === seq[k]) { certos++; sfx('good'); burst('star', 3, place.lx, 60); if (!bebe) { place.hop = true; await wait(300); place.hop = false; } } else sfx('miss'); }
  if (eu) Object.assign(eu, antes); passar(10); add({ diversao: 14 + certos * 4, carinho: 6 }); marcar('brinquedo');
  await say(certos === N ? 'Perfeito! Quase tão perfeito quanto eu. Quase!' : certos ? 'Gostei! Faltou só um pouquinho de mim em você.' : 'Errou tudo, mas com muito estilo. Isso você puxou de mim!', { who: 'GUILHERME' }); await rewardStars('poses', certos);
}
const guilhermeNoEspelho = () => ({ t: 'Guilherme', who: 'GUILHERME', ach: 'primos', semExtras: true, a: daIdade([
  ['Copiar as poses', copiarPoses],
  ['Apertar o muque', 'A Lilívia apertou o muque com um dedinho. Ele ficou esperando a salva de palmas.', 'B'],
  ['Chamar a atenção', 'A Lilívia puxou a camiseta dele. Ele acenou... para o espelho. "Ah, você está aqui fora!"', 'B'],
  ['Elogiar', 'A Lilívia apontou e sorriu. Ele pôs a mão no peito: "Eu sabia que você ia notar!"', 'C'],
  ['Voar alto', 'O Guilherme levantou a Lilívia dez vezes. Contou doze.', 'A', 'h'],
  ['Foto no espelho', 'Clique! Saiu ele inteiro e metade da Lilívia. Ele achou a foto maravilhosa.', 'S']]) });

// ---------- Voinha: de vez em quando, o joelho reclama da academia do clube ----------
const diaDeJoelho = () => !!S && (S.dia || 1) % 6 === 3, joelhoDoi = () => diaDeJoelho() && S.joelho !== S.dia;
const faixaNoJoelho = (c, q) => { R(c, q.cx + 1, q.legTop + 4, 6, 4, '#f4e4cc'); R(c, q.cx + 1, q.legTop + 5, 6, 1, '#d8bc98'); R(c, q.cx + 1, q.legTop + 7, 6, 1, '#d8bc98'); R(c, q.cx + 3, q.legTop + 4, 2, 2, '#e8505a'); };
async function chegadaComJoelho() {
  await say(sortear('joelho', ['Ai, ai, o meu joelho... Machuquei na academia do clube. Mas vendo você, minha neta, já dói a metade!', 'Fui fazer bonito no agachamento do clube, e o joelho não gostou. Vem cá, que abraço de neta é remédio!', 'O joelho está dodói, filha. Foi na esteira do clube. O colo está ótimo, pode subir!', 'Hoje a Voinha anda devagarinho: o joelho reclamou da academia. Mas o coração está correndo para te ver!']), { who: 'VOINHA EDNA' });
}
async function cuidarDoJoelho() {
  const i = await choose(['Compressa de gelo', 'Beijinho que sara', 'Massagem'], { cols: 1, prompt: 'Como cuidar do joelho?' }); if (i < 0) return;
  await comAMaoNoLugar(['Passe o gelinho no joelho da Voinha!', 'Toque no joelho para dar beijinhos!', 'Faça uma massagem bem leve!'][i], 'voinha', i === 1 ? 'heart' : 'ok');
  S.joelho = S.dia; place.actors.forEach(a => { if (a.id === 'voinha') a.triste = false; }); add({ carinho: 20, diversao: 8 }); passar(10); burst('heart', 7, 60, 60); sfx('good'); save();
  await say(['Que alívio, minha enfermeira! Gelinho com amor sara mais rápido.', 'Pronto! Beijo de neta é melhor do que qualquer pomada.', 'Que mãozinha abençoada! Já estou pronta para dançar. Devagar, mas dançar!'][i], { who: 'VOINHA EDNA' }); await rewardStars('joelho', 3);
}
const acaoDoJoelho = () => joelhoDoi() ? [['Cuidar do joelho', cuidarDoJoelho]] : [];
// um gesto com o dedo em cima de alguém que está no lugar
async function comAMaoNoLugar(dica, id, som) {
  const a = place.actors.find(q => q.id === id), x = a ? a.x : 60; let n = 0; const META = 8;
  await partida(12, (c, q) => {
    drawInterior(c, place.bg, T); place.actors.forEach(b => retrato(c, b.id, b.x, 108, 2, Object.assign({}, b, { wave: false })));
    lili(c, Math.min(place.lx, 196), 108, PSC[curStage()], {}); if ((T >> 3) & 1) { R(c, x - 4, 92, 18, 1, '#f8e040'); R(c, x - 4, 104, 18, 1, '#f8e040'); }
    faixa(c, dica); R(c, 60, 134, 120, 7, '#383848'); R(c, 61, 135, 118 * Math.min(1, n / META), 5, '#f48ab4'); barraTempo(c, q);
  }, e => { if (e.x !== undefined && (Math.abs(e.x - x) > 34 || e.y < 62 || e.y > 114)) return; if (e.k && e.k !== 'a') return; n++; sfx(som); burst('heart', 1, x + 4, 92); return n >= META; });
}

// ---------- Miguel: todo dia uma arte diferente ----------
const _pele = (c, q) => [-5, 1].forEach(a => { R(c, q.cx + a, q.legTop, 4, q.d.leg, q.skin); R(c, q.cx + a + 3, q.legTop, 1, q.d.leg, q.skS); });
const _bermuda = (c, q, cor, pinta) => { [-6, 0].forEach(a => R(c, q.cx + a, q.legTop - 1, 6, 8, cor)); R(c, q.cx - 6, q.legTop - 2, 12, 2, tom(cor, .8)); [[-5, 1], [-2, 4], [1, 1], [4, 4]].forEach(([a, b]) => R(c, q.cx + a, q.legTop + b, 2, 2, pinta)); };
const _cabeca = { m: (c, q) => {   // capacete de melancia
  const x = q.hl - 1, y = q.hy - 5; R(c, x + 3, y, 10, 1, '#1e6a30'); R(c, x + 1, y + 1, 14, 2, '#2e8a40'); R(c, x, y + 3, 16, 6, '#2e8a40'); [2, 6, 10, 13].forEach(a => R(c, x + a, y + 1, 1, 8, '#8ad06a')); R(c, x, y + 9, 16, 1, '#f4f8e0'); R(c, x + 1, y + 10, 14, 1, '#e8404a'); [3, 7, 11].forEach(a => R(c, x + a, y + 10, 1, 1, '#24243a')); R(c, x + 7, y - 2, 2, 2, '#6a4a2a'); } };
const ARTES = [
  { id: 'blusa', o: { top: '#f0cdb0', ml: false, gola: 'sueter', semManga: true }, arte: (c, q) => { R(c, q.cx - 3, q.torsoTop + 4, 1, 1, q.skS); R(c, q.cx + 2, q.torsoTop + 4, 1, 1, q.skS); R(c, q.cx, q.torsoTop + 10, 1, 1, q.skS); },
    oi: 'Bom dia, Catarrenta! Por que está todo mundo me olhando? ... Eita. Saí sem a blusa!', jeito: 'Achar a blusa', fim: 'A blusa estava na moto, tomando vento. "Achei que estava fresquinho demais hoje!"' },
  { id: 'calca', o: {}, arte: (c, q) => { _pele(c, q); _bermuda(c, q, '#f4f4f8', '#e8405a'); },
    oi: 'Catarrenta! Cheguei rapidinho hoje. Tão rápido que... cadê a minha calça?', jeito: 'Achar a calça', fim: 'A calça ficou no varal. "Pelo menos hoje eu pus a cueca de coração!", disse o Miguel, todo orgulhoso.' },
  { id: 'tarja', o: { top: '#f0cdb0', ml: false, gola: 'sueter', semManga: true }, arte: (c, q) => { _pele(c, q); _bermuda(c, q, '#3a7ac8', '#8ac0f0'); const k = ['#f4e0c8', '#9a8a8a', '#e8b890', '#6a6a7c', '#c8c8d4', '#b08868']; for (let y = 0; y < 9; y += 3) for (let x = -9; x < 9; x += 3) R(c, q.cx + x, q.legTop - 2 + y, 3, 3, k[((x + 9) * 5 + y * 7 + (q.t >> 4) * 5) % 6]); },
    oi: 'Catarrenta, não olha! Saí do banho, a porta bateu e a toalha ficou lá dentro!', jeito: 'Jogar a toalha', fim: 'A Rafa jogou uma toalha de mesa. "Calma, gente, eu estava de sunga! A tarja era só para dar suspense."' },
  { id: 'capacete', o: {}, arte: (c, q) => { [[-1, 0], [3, -3], [7, -4], [11, -3], [14, 0]].forEach(([a, b]) => { R(c, q.hl + a, q.hy + b, 2, 5, q.hair); }); },
    oi: 'Catarrenta, olha o meu cabelo! Saí sem o capacete e voltei correndo. A pé, claro: sem capacete a moto nem liga!', jeito: 'Buscar o capacete', fim: 'O capacete estava dentro da panela grande. "Capacete é regra número um, Catarrenta. Nunca esquece disso. Só eu!"' },
  { id: 'melancia', o: {}, arte: _cabeca.m,
    oi: 'Pronto, Catarrenta! Capacete no lugar e... por que está pingando?', jeito: 'Trocar o capacete', fim: 'Era uma melancia! O capacete estava na fruteira. "Por isso que hoje a minha cabeça estava tão docinha."' },
  { id: 'porta', o: {}, arte: (c, q) => { R(c, q.hl, q.hy + 4, 14, 8, '#f0b0a0'); R(c, q.hl + 1, q.hy + 6, 4, 1, '#24243a'); R(c, q.hl + 9, q.hy + 6, 4, 1, '#24243a'); R(c, q.cx - 3, q.hy + 7, 6, 3, '#e8505a'); R(c, q.cx - 4, q.hy + 11, 8, 1, '#8a2a30'); R(c, q.hl + 2, q.hy + 1, 7, 3, '#fff6e0'); R(c, q.hl + 5, q.hy + 1, 1, 3, '#e8c090'); [0, 1, 2].forEach(i => { const a = q.t / 14 + i * 2.1; R(c, q.cx + Math.cos(a) * 12 - 1, q.hy - 4 + Math.sin(a) * 3, 2, 2, '#f8d840'); }); },
    oi: 'Fui sair correndo com a entrega e... BLAM! A porta estava fechada, Catarrenta. Bi-da-riz...', jeito: 'Curar o nariz', fim: 'Um beijinho, um curativo, e a cara desamassou. "A porta está bem?", perguntou o Miguel.' },
  { id: 'cabecacalca', o: {}, arte: (c, q) => { R(c, q.hl - 1, q.hy - 3, 16, 7, '#4a6aa8'); R(c, q.hl - 1, q.hy + 2, 16, 2, '#3a5488'); R(c, q.hl - 5, q.hy, 5, 17, '#4a6aa8'); R(c, q.hr + 1, q.hy, 5, 17, '#4a6aa8'); R(c, q.hl - 5, q.hy + 15, 5, 2, '#8aa8d8'); R(c, q.hr + 1, q.hy + 15, 5, 2, '#8aa8d8'); R(c, q.cx - 1, q.hy + 1, 2, 2, '#f0c040'); },
    oi: 'Que touca estranha, Catarrenta. Ela tem bolso e duas orelhas compridas!', jeito: 'Contar a verdade', fim: '"Miguel, isso é uma calça!", avisou a Rafa. Ele pensou um pouco: "Então o que é que eu pus nas pernas?"' },
  { id: 'farinha', o: { hair: '#f4f0e8' }, arte: (c, q) => { [[-5, 6, 4], [2, 8, 5], [-3, 11, 3]].forEach(([a, b, w]) => R(c, q.cx + a, q.hy + b, w, 2, '#fffdf6')); for (let i = 0; i < 9; i++) R(c, q.cx - 7 + (i * 5) % 14, q.torsoTop + 1 + (i * 7) % 14, 2, 2, '#fffdf6'); R(c, q.cx - 9 + (q.t >> 3) % 18, q.hy - 3 + (q.t >> 4) % 6, 2, 1, '#ffffff'); },
    oi: 'Atchim! Espirrei do lado do saco de farinha, Catarrenta. Agora eu sou um fantasma... Buuu!', jeito: 'Espanar o Miguel', fim: 'A Lilívia soprou, e a farinha foi toda para a Rafa. "Agora são dois fantasmas!"' },
  { id: 'panela', o: {}, arte: (c, q) => { R(c, q.hl - 1, q.hy - 6, 16, 9, '#24243a'); R(c, q.hl, q.hy - 5, 14, 7, '#aab4c8'); R(c, q.hl, q.hy - 5, 14, 2, '#dce4f0'); R(c, q.hl - 2, q.hy + 2, 18, 2, '#8a94a8'); R(c, q.hr + 2, q.hy - 3, 8, 2, '#3a3a48'); },
    oi: 'Catarrenta, troquei de capacete! Este faz "tóim" quando bate. Estranho, tem cheiro de sopa...', jeito: 'Bater na panela', fim: 'Tóim! Era a panela da Rafa. "Agora entendi por que o almoço não saía!"' },
  { id: 'luvas', o: {}, arte: (c, q) => { [-7, 1].forEach(a => { R(c, q.cx + a, q.fy - 6, 7, 6, '#e8505a'); R(c, q.cx + a, q.fy - 6, 7, 2, '#ffffff'); R(c, q.cx + a + (a < 0 ? -2 : 7), q.fy - 4, 2, 3, '#e8505a'); }); },
    oi: 'Meus tênis estão quentinhos hoje, Catarrenta! E com dedão para o lado...', jeito: 'Olhar os pés', fim: 'Eram as luvas do forno! Os tênis estavam na gaveta das luvas. "Está tudo organizado, só que ao contrário."' },
  { id: 'avesso', o: { top: '#c8c8b4', gola: 'sueter' }, arte: (c, q) => { R(c, q.cx - 2, q.torsoTop, 5, 4, '#ffffff'); R(c, q.cx - 1, q.torsoTop + 1, 3, 1, '#e8505a'); for (let i = 1; i < q.d.torso; i += 2) { R(c, q.cx - 7, q.torsoTop + i, 1, 1, '#8a8a70'); R(c, q.cx + 6, q.torsoTop + i, 1, 1, '#8a8a70'); } },
    oi: 'Catarrenta, esta camisa está me fazendo cosquinha no queixo. Será que é a etiqueta?', jeito: 'Virar a camisa', fim: 'Estava do avesso e de trás para a frente! Ele virou... e ficou do avesso de novo. "Deixa assim, é moda."' }
];
const arteDeHoje = () => ARTES[((S && S.dia) || 1) % ARTES.length], miguelFezArte = () => !!S && S.miguelOk !== S.dia;
async function arteDoMiguel() {
  if (!miguelFezArte()) { await say(sortear('migoi', ['Catarrenta! Voltou? Olha só: hoje estou inteiro e vestido!', 'Brrum! Chegou a minha Catarrenta preferida!', 'Entra, Catarrenta! A coxinha está quentinha.']), { who: 'MIGUEL' }); return; }
  await say(arteDeHoje().oi, { who: 'MIGUEL' });
}
const acaoDoMiguel = () => !miguelFezArte() ? [] : [[arteDeHoje().jeito, async () => {
  const a = arteDeHoje(), eu = place.actors.find(q => q.id === 'miguel'); await comAMaoNoLugar('Toque no Miguel para ajudar!', 'miguel', 'ok');
  S.miguelOk = S.dia; if (eu) { for (const k in a.o) delete eu[k]; eu.arte = null; Object.assign(eu, PEOPLE.miguel); } sfx('good'); burst('star', 7, eu ? eu.x : 60, 50); add({ diversao: 24, carinho: 8 }); passar(10); save();
  await say(a.fim, { who: 'MIGUEL' }); await rewardStars('miguelada', 3);
}]];

// ---------- a aparência de hoje ----------
const coracaoNoBraco = (c, q) => { const x = q.cx - q.hw - q.aw + 1, y = q.torsoTop + 7; R(c, x, y, 1, 1, '#d8406a'); R(c, x + 2, y, 1, 1, '#d8406a'); R(c, x, y + 1, 3, 1, '#d8406a'); R(c, x + 1, y + 2, 1, 1, '#d8406a'); R(c, x, y + 4, 3, 1, '#5a4a6a'); };
function lookDoDia(id) {
  if (!S) return null;
  if (id === 'voinha' && diaDeJoelho()) return { triste: joelhoDoi(), arte: faixaNoJoelho };
  if (id === 'miguel' && miguelFezArte()) return Object.assign({ arte: arteDeHoje().arte }, arteDeHoje().o);
  if (id === 'amalia') return { arte: coracaoNoBraco };
  return null;
}

// ---------- Tia Amália: a tatuagem, e tudo o que já foi assim na vez da Mary ----------
async function verTatuagem() {
  const t0 = T; overlay = Object.assign(c => {
    R(c, 0, -EX, W, EX + 112, '#f6e4ec'); for (let i = 0; i < 12; i++) disc(c, 12 + i * 20, 10 + (i % 3) * 38, 3, 3, '#f0c8d8');
    R(c, 0, 30, W, 56, '#24243a'); R(c, 0, 31, W, 54, '#f0c6ac'); R(c, 0, 31, W, 6, '#fbdcc8'); R(c, 0, 76, W, 9, '#d8a88c'); R(c, 0, 28, 34, 60, '#eeece8'); for (let y = 30; y < 86; y += 6) for (let x = 2; x < 32; x += 8) R(c, x + (y % 4), y, 4, 3, '#24242c');
    const q = Math.min(1, (T - t0) / 60), nome = 'Lilívia', w = Font.width(nome) * 2; c.save(); c.beginPath(); c.rect(56, 30, Math.round(150 * q), 56); c.clip();
    c.save(); c.translate(132 - w / 2, 50); c.scale(2, 2); Font.draw(c, nome, 0, 0, '#3a2c4a'); c.restore(); R(c, 132 - w / 2, 70, w, 1, '#3a2c4a'); disc(c, 132 - w / 2 - 15, 54, 4, 4, '#d8406a'); disc(c, 132 - w / 2 - 8, 54, 4, 4, '#d8406a'); for (let i = 0; i < 8; i++) R(c, 132 - w / 2 - 19 + i, 56 + i, 16 - i * 2, 1, '#d8406a'); c.restore();
    if ((T >> 4) % 3) R(c, 60, 40, 2, 2, '#ffffff'); box(c, 0, 112, W, 48);
  }, { cheia: true });
  try { await wait(1100); await say(sortear('tattoo', ['Olha aqui no braço da titia: é o seu nome! Doeu? Doeu. Faria de novo? Faria duas!', 'Eu sou meio doidinha, mas o meu amor por você está assinado na pele.', 'Agora você vai comigo para todo lado. Até para o mercado!']), { who: 'TIA AMÁLIA' }); } finally { overlay = null; }
  add({ carinho: 24, diversao: 8 }); burst('heart', 9, place.lx, 60); sfx('heart'); await rewardStars('tattoo', 2);
}
const VEZ_DA_MARY = ['Na vez da Mary foi igualzinho. Só que ela chorou, eu chorei, e o Matheus chorou mais.', 'Na vez da Mary eu fiz isso de cabeça para baixo. Não perguntem. Eu sou meio doidinha!', 'Ih, na vez da Mary foi tudo ao contrário: ela dormia, e eu é que acordava para ver se estava dormindo.', 'Na vez da Mary eu anotava tudo num caderninho. Perdi o caderninho no primeiro dia.', 'Na vez da Mary a gente brincou tanto disso que eu dormi antes dela.',
  'Com a Mary foi assim: uma risada, um soluço e mais três risadas.', 'Na vez da Mary eu comprei dois de cada. Um para usar e outro para perder.', 'Isso aí? Na vez da Mary durou três horas. Eu contei! Parei de contar em duas.', 'Na vez da Mary foi no susto. Eu gritei, ela riu, e a vizinha bateu na porta.', 'Na vez da Mary não tinha nada disso. Tinha um balde e muita imaginação.', 'Na vez da Mary eu jurei que era normal. Não era. Mas ficou linda do mesmo jeito!',
  'Ai, Lilívia, na vez da Mary foi de outro jeito... Qual jeito? Esqueci! Mas foi lindo.', 'Na vez da Mary eu li três livros sobre isso. Usei um para calçar a mesa.', 'Na vez da Mary foi na segunda tentativa. Com você foi de primeira, sua espertinha!'];

// ---------- o que cada um solta antes e depois das brincadeiras ----------
const DEUS = {
  'TIO NILSON': ['Glória a Deus! Foi bom demais.', 'Obrigado, Jesus, por essa menina!', 'Deus é bom o tempo todo. E o tempo todo Deus é bom!', 'Que Deus te abençoe e te guarde, minha filha.', 'Com Jesus na frente, tudo dá certo.', 'Louvado seja Deus por essa risada!', 'Jesus ama as criancinhas, viu? E o tio também!', 'Se Deus quiser, amanhã tem mais. E Ele quer!'],
  'TIA FRAN': ['Deus caprichou quando fez você, meu amor.', 'Agradeço a Jesus por esta tarde.', 'Que Jesus cuide dos seus sonhos, princesa.', 'Deus te fez com muito carinho, sabia?'],
  'MILENA': ['Deus é maravilhoso: me deu uma prima assim!', 'Vou cantar um louvor para você depois. Jesus adora!', 'Hoje à noite você está na minha oração.'],
  'LARA': ['Papai do céu fez a borboleta e fez você. No mesmo dia bom!', 'Obrigada, Jesus, por essa brincadeira!', 'Deus te abençoe, pequena!'],
  'BIA': ['Eu pedi para Jesus uma prima para brincar. Ele mandou você!', 'Deus viu a gente brincando, sabia? Acho que Ele riu.', 'Amém para essa brincadeira!']
};
const THAMIREZ_DIZ = ['Ah, deixe eu exercer minha maternidade!', 'Ai gente, preciso comprar minha casa, meu carro, meu avião, meu cachorro, meu prédio e apartamento com 21 anos!'];
const SO_MOTO = ['Isso me lembrou a última fase do jogo. Faltou só o chefão!', 'Cem por cento concluído! Salva o jogo, Lilívia!', 'Ganhamos experiência. Mais um pouco e a gente sobe de nível!', 'Já volto: tem entrega. Brrrum! ... Voltei. Entregue quentinho!', 'Lavei a moto hoje. Ela ficou tão brilhante que eu quase pedi autógrafo.', 'Se a vida tivesse botão de pausa, eu pausava agora.', 'Hoje foram dez entregas. Na moto eu conheço até os buracos pelo nome.', 'Você joga no modo fofura, né? É o mais forte!', 'Controle na mão esquerda, guidão na direita. Brincadeira! Um de cada vez.', 'Ontem passei de fase às duas da manhã. A Thamirez passou de paciência.', 'Moto é igual videogame: olho na tela, quer dizer, na rua!', 'Essa foi combo! Três risadas seguidas.'];
const TE_ESTUDA = ['Estudar é a mágica que ninguém tira da gente. Eu fiz mestrado em História na Unifal, aqui em Alfenas, sabia?', 'A tia é advogada, formada na UEMG de Frutal. Então eu declaro: a Lilívia tem direito a mais uma história!', 'Como advogada, eu defendo você de tudo. Como historiadora, eu anoto cada gracinha.', 'Brincar também é aprender. Quantas coisas você descobriu agora?', 'Um dia eu te levo na Unifal para ver a biblioteca. Você vai querer morar lá!', 'Amanhã a gente aprende uma palavra nova. Hoje é "aconchego".', 'Dez pontos para a Lilívia por curiosidade!', 'Pergunta sempre, viu? Quem pergunta vai longe.', 'No mestrado eu aprendi muito. Com você, todo dia, aprendo mais.'];
const JEITO = {
  'TIO NILSON': { antes: ['Bora lá!'], sempre: 1, depois: DEUS['TIO NILSON'], p: 1 },
  'TIA FRAN': { depois: DEUS['TIA FRAN'], p: .6 }, 'MILENA': { depois: DEUS.MILENA, p: .5 }, 'LARA': { depois: DEUS.LARA, p: .5 }, 'BIA': { depois: DEUS.BIA, p: .5 },
  'GUILHERME': { depois: EU_SOU_DEMAIS, p: 1 }, 'TIA AMÁLIA': { depois: VEZ_DA_MARY, p: 1 }, 'TITIA THAMIREZ': { depois: THAMIREZ_DIZ, p: .5 }, 'TIO BRUNO': { depois: SO_MOTO, p: .8 },
  'VOINHO WANDINHO': { depois: ['Bora, pescar?', 'Precisando de ajuda, é só assobiar. E depois... bora, pescar?', 'Consertei, carreguei e guardei. Agora, bora, pescar?', 'Foi bom, mas sabe o que seria melhor? Bora, pescar?', 'Peixe não liga para hora. Bora, pescar?'], p: .6 },
  'TIA TÊ': { depois: TE_ESTUDA, p: .5 }, 'MIGUEL': { depois: ['Boa, Catarrenta!', 'Essa Catarrenta é fera!', 'Catarrenta, você é a minha sócia preferida. Não conta para a Rafa!', 'Opa! Quase derrubei a bandeja. Você não viu nada, Catarrenta.', 'Vem cá, Catarrenta, que eu limpo esse nariz. Pronto: agora é Catarrenta limpinha!'], p: .6 }
};
const RESP = {   // a resposta deles numa conversa
  'GUILHERME': EU_SOU_DEMAIS, 'TIA AMÁLIA': VEZ_DA_MARY, 'TIO BRUNO': SO_MOTO, 'TIA TÊ': TE_ESTUDA, 'TITIA THAMIREZ': THAMIREZ_DIZ, 'TIO NILSON': DEUS['TIO NILSON'], 'TIA FRAN': DEUS['TIA FRAN'], 'MILENA': DEUS.MILENA, 'LARA': DEUS.LARA, 'BIA': DEUS.BIA
};
function respostaPropria(who) { const L = RESP[who]; if (!L) return null; return ['GUILHERME', 'TIA AMÁLIA', 'TIO BRUNO', 'TIO NILSON'].includes(who) || Math.random() < .6 ? sortear('resp:' + who, L) : null; }
const acaoSemJeito = fazerAcao;
fazerAcao = async function (p, acao) {
  const j = JEITO[p.who], noLugar = mode === 'place', bg = place.bg;
  if (j && j.antes && noLugar) await say(j.antes[0], { who: p.who });
  await acaoSemJeito(p, acao);
  if (p.who && p.who !== 'TIA TÊ' && QUEM[p.who] && !/PAPALECO|MAMALECA|TIO FÁBIO/.test(p.who)) S.brincouCom = [p.who, S.dia];
  if (mode !== 'place' || place.bg !== bg) return;
  if (j && j.depois && Math.random() < j.p) await say(sortear('jeito:' + p.who, j.depois), { who: p.who });
  if (p.who === 'TIO FÁBIO' && bg === 'tia_te' && Math.random() < .7) await say(sortear('ciumefa', ['Fábio, devolve! Você já brincou bastante. Agora é a vez da tia!', 'Eu não estou com ciúme. Só contei: foram quatro risadas com ele e três comigo.', 'Pode gostar do Fábio, eu deixo. Mas de mim é mais, né?', 'Terminou com ele? Ótimo. O meu colo estava até esfriando!']), { who: 'TIA TÊ' });
  else if (p.who && p.who !== 'TIA TÊ' && bg !== 'tia_te' && nasceu(ID_DE[p.who]) && !/PAPALECO|MAMALECA/.test(p.who) && S.teCiume !== S.dia && Math.random() < .2) {
    S.teCiume = S.dia; sfx('ok'); await say(comNome('Plim! Chegou uma mensagem da Tia Tê: ' + sortear('ciumezap', ['"Fiquei sabendo que a minha Lilívia está com {o}. Divirta-se! Mas guarda o melhor abraço para mim."', '"Vi a foto de vocês. Linda! Só achei que faltou alguém nela. Eu, por exemplo."', '"Pode brincar com {o}, tudo bem. Eu estou ótima. Só olhando a estante... sozinha... com cem histórias."', '"Diz para {o} que eu emprestei você só até as seis!"']), p.who)); save();
  }
};
async function ciumeDaTe() {
  const b = S.brincouCom; if (!b || S.dia - b[1] > 2 || !QUEM[b[0]]) return; S.brincouCom = null;
  await say(comNome(sortear('ciume', ['Hmmm... esse cheirinho é de quem? Você estava com {o}, não estava? Tudo bem. Agora é a minha vez!', 'Soube que você brincou com {o}. Eu não fiquei com ciúme. Fiquei só cinco minutos olhando para a janela.', 'Com {o} você riu, é? Então comigo tem que rir em dobro!', 'Brincou com {o} primeiro? Meu coração deu um nó. Um abraço desata, sabia?', 'Gosto muito de {do}, viu? Mas a tia que te ama mais sou eu. Está no regulamento!']).replace('de {do}', '{do}'), b[0]), { who: 'TIA TÊ' });
  add({ carinho: 8 });
}

// ---------- falas novas de cada um ----------
Object.assign(QUEM, { 'TIO NILSON': ['o', 'Tio Nilson', 'carinho'], 'TIA FRAN': ['a', 'Tia Fran', 'carinho'], 'MILENA': ['a', 'Milena', 'riso'], 'LARA': ['a', 'Lara', 'papo'], 'BIA': ['a', 'Bia', 'riso'] });
FIGURAS.push('TIO NILSON', 'TIA FRAN', 'MILENA', 'LARA', 'BIA');
Object.assign(SEGREDOS, { 'TIO NILSON': 'Toda noite, na minha oração, eu falo o seu nome para Deus. Ele já conhece até o apelido!', 'TIA FRAN': 'Eu agradeci a Jesus no dia em que soube que você ia nascer. Chorei de alegria na cozinha.', 'MILENA': 'Eu ensaio as dancinhas antes de você chegar. Não conta para a Lara!', 'LARA': 'Guardei o seu primeiro desenho dentro da minha Bíblia.', 'BIA': 'A boneca que eu te empresto é a mais especial. Só você pode!' });
Object.assign(FALAS, {
  'TIO NILSON': `Bora lá! Hoje o dia que o Senhor fez está lindo demais.
Deus te abençoe, minha filha! Fala "amém" para o tio.
Cheguei cansado do serviço, mas Jesus renova as forças. E você também!
Bora lá, Lilívia! Com Deus na frente e a gente atrás.
Hoje o louvor foi bonito. Cantei tão alto que o microfone pediu água.
Você é uma bênção de Deus nesta família.
Bora lá ver o quintal? Foi Deus quem pintou aquele céu.
Antes de comer a gente agradece: "Obrigado, Jesus!" Pronto, agora ataca!
Seu pai era levado quando menino. Só Jesus na causa!
Bora lá, que alegria é coisa de Deus.
Jesus acalmou o mar, viu? Mas criança com sono ainda é mais difícil!
A minha casa é simples, mas é cheia da graça de Deus.
Eu oro por você, pela sua mãe e pelo seu pai. Por ele eu oro em dobro!
Bora lá dar uma volta? Deus abençoa quem anda devagar.
Quando você ri, eu falo: "Glória a Deus!"
n|Já é noite. Bora lá orar um pouquinho antes de dormir?`,
  'TIA FRAN': `Entra, meu amor! Deus te trouxe na hora do café.
Orei por você hoje de manhã. Pedi saúde, alegria e bastante soninho.
Jesus gosta de casa cheia, e eu também!
Você é um presente de Deus, com laço e tudo.
O Nilson falou "Bora lá!" dez vezes hoje. E ainda nem saiu de casa.
Fiz um lanchinho. Primeiro a gente agradece a Jesus, depois repete.
As meninas perguntaram de você na hora da oração.
Deus escolheu a dedo essa bochecha.
Senta no meu colo que eu conto a história da arca. Tem bicho de dois em dois!
Com fé em Deus, você vai crescer forte e boazinha.
Cada visita sua é uma resposta de oração.
Hoje eu cantei um hino lavando a louça. Até o copo brilhou mais.
Jesus disse: "Deixem vir a mim as crianças." Aqui em casa é igual!
Obrigada, Deus, por esse abraço apertado.
n|Boa noite, princesa. Que os anjinhos de Deus cuidem do seu sono.`,
  'MILENA': `Prima! Aprendi um louvor novo com coreografia. Quer ver?
Jesus te ama! E eu também, mas Ele chegou primeiro.
Posso arrumar o seu cabelo? Prometo que Deus vai reconhecer depois.
O meu pai falou "Bora lá!" e a gente já estava no carro. Ele é assim.
Na igreja tem um cantinho das crianças. Você ia amar!
Coloquei o seu nome no meu caderno de oração, com coração no i.
Graças a Deus hoje não tem prova!
Você ri igual ao seu pai. Deus tem senso de humor!
Vem, vamos tirar uma foto de primas. Diz "glória"!
A Bia quer brincar, a Lara quer desenhar, e eu quero dançar. Escolhe!
Deus fez você pequenininha para caber no colo de todo mundo.
Fé, foco e um pouquinho de brilho no cabelo.
Quando eu fico nervosa, eu oro. Funciona mais que bala de goma.
Você já sabe bater palma? Então já sabe louvar!
n|De noite a gente agradece três coisas a Deus. Hoje uma foi você.`,
  'LARA': `Desenhei uma arca de Noé. Coloquei você junto com as girafas!
Deus deve gostar muito de borboleta. Fez tantas!
Quer um lápis? O azul é o céu, e o céu foi Jesus quem preparou.
O meu pai diz "Bora lá!" até para ir dormir.
Hoje eu li uma história da Bíblia que tinha um leão mansinho.
Fica quietinha que eu estou te desenhando. Ou não fica, sai mais engraçado.
A Milena dança, a Bia corre, e eu faço o cartaz.
Deus te fez com capricho. Até o nariz ficou no lugar certo!
Guardei um adesivo de estrela para você.
Eu agradeço a Jesus pelas cores. Já pensou se fosse tudo cinza?
Você sabia que cada borboleta é diferente? Igual gente!
Quando você crescer, a gente desenha um livro juntas, se Deus quiser.
A minha mãe orou por você hoje. Eu falei o amém bem alto.
Posso pintar a sua unha? Com canetinha, sai no banho!
n|Olha as estrelas. Deus acendeu uma por uma.`,
  'BIA': `Você veio! Eu pedi para Jesus, e Ele ouviu!
Quer brincar de igreja? Eu sou a cantora e você é o sino.
A minha boneca também ora antes de dormir. Ela fica quietinha!
Papai falou: "Bora lá!" Aonde? Ninguém sabe, mas eu já vou!
Deus vê tudo, né? Então Ele viu que foi a Lara que comeu o biscoito.
Eu sei um versinho inteiro de cor! Só esqueci o meio.
Bolha de sabão é o sabão indo passear no céu.
Jesus é meu amigo. Você também pode ser amiga dele, tem lugar.
Vamos apostar corrida até o portão? Já ganhei!
A minha mãe diz que você é uma bênção. Bênção é uma coisa muito boa!
Eu te empresto a boneca, mas ela tem que voltar antes do culto.
Obrigada, Papai do céu, pelo bolo. E pela prima. E pelo bolo de novo.
Você cabe no carrinho da boneca? Brincadeira! ... Mas cabe?
Canta comigo bem alto, que Deus escuta até baixinho!
n|Estou com sono, mas é um sono que quer brincar.`
});
['TIO NILSON', 'TIA FRAN', 'MILENA', 'LARA', 'BIA'].forEach(k => { FALAS[k] = FALAS[k].split('\n'); });
// o Tio Bruno só fala de videogame e de moto
FALAS['TIO BRUNO'] = `Fala, minha parceira! Dois controles na mesa: um é meu e o outro é seu.
Hoje fiz doze entregas de moto. Na última, ganhei um pedaço de bolo. Voltei para casa campeão!
Videogame é estudo: eu estudo como passar dessa fase faz três dias.
Essa moto ronca mais bonito que muita música. Brrrum! Ouviu? Afinada.
Achei uma fase secreta! Entrei por engano, mas achei.
Entrega é igual corrida de videogame, só que com semáforo e sem turbo.
Capacete é o meu chapéu preferido. Nunca saio sem ele.
A Thamirez faz o doce, eu levo na moto. Somos uma dupla em modo cooperativo.
Perdi uma vida no jogo hoje. Ainda bem que tem continue!
Troquei o óleo da moto e o de cozinha no mesmo dia. Só não troquei um pelo outro!
Se você apertar este botão, o boneco pula. Se apertar todos, ele dança.
A moto tem nome, mas só conta para quem andar de capacete.
Chefão difícil é aquele que fica entre eu e o almoço.
Sonhei que a moto voava e dava para salvar o progresso. Que sonho!
Deixei o controle carregando. A moto, abastecida. E você, já mamou? Então bora jogar!
Meu recorde ontem foi de dez mil pontos. E uma dor no dedão.
Uma cliente pediu entrega rápida. Cheguei tão rápido que ela ainda estava pedindo.
36+|Vamos jogar no dois? Eu fico com o bonequinho verde, e você manda em tudo.
120+|Quando você for grande, eu te ensino tudo de moto. Começa pelo capacete!
n|De noite eu jogo baixinho para não acordar a Thamirez. Ela acorda com o "Iupi!".`.split('\n');
maisFalas('TITIA THAMIREZ', `Ah, deixe eu exercer minha maternidade! Vem cá que eu sopro esse dodói que nem existe.
Ah, deixe eu exercer minha maternidade! Já dei nome até para a batedeira.
Ai gente, preciso comprar minha casa, meu carro, meu avião, meu cachorro, meu prédio e apartamento com 21 anos! E isso é só na segunda-feira.
Ai gente, preciso comprar minha casa, meu carro, meu avião, meu cachorro, meu prédio e apartamento com 21 anos! Comecei pelo granulado.`);
maisFalas('TIA TÊ', `Eu fiz mestrado em História na Unifal de Alfenas, sabia? Estudei tanto que o café me chamava pelo nome.
A tia é advogada também! Me formei em Direito na UEMG de Frutal. Se alguém pegar o seu biscoito, me chama.
Primeiro eu estudei as leis, em Frutal. Depois, a História, em Alfenas. Agora eu estudo você!
Eu, a sua mãe e a Nany: com tanta gente do Direito na família, ninguém ganha uma discussão!
Um dia você vai estudar o que quiser. E eu vou estar na primeira fila, chorando.
Vamos aprender uma letra hoje? O L é de Lilívia e de leitura.
Quem é a tia preferida? Não precisa responder agora. Mas pode, se quiser!
Você contou essa novidade para mais alguém antes de mim? Não me diz. Diz!
Estudar não é ficar quieta: é ficar curiosa.
Brinca com todo mundo, meu amor. Eu só conto os minutos, de brincadeira!`);
maisFalas('TIA AMÁLIA', `Eu sou meio doidinha, todo mundo sabe. Mas doidinha por você é o que eu mais sou!
Já viu a minha tatuagem? É o seu nome, aqui no braço, para eu nunca perder.
Na vez da Mary eu cantava para ela dormir. Ela dormia para eu parar!
Na vez da Mary os dentinhos vieram de dois em dois. Parecia promoção!`);
maisFalas('VOINHA EDNA', `Hoje treinei com a Edilene na academia do clube. Ela conta até dez, e eu conto as novidades.
Academia todo dia, minha neta! É para ter braço forte e te pegar no colo a vida inteira.`);
maisFalas('TIA EDILENE', `A Edna e eu não perdemos um dia de academia no clube. Da conversa, então, nem um minuto!`);
maisFalas('VOINHO WANDINHO', `Precisa de alguma coisa, minha neta? O Voinho busca, conserta ou inventa. E depois... bora, pescar?
Troquei a lâmpada, arrumei o portão e fiz o café. Agora eu mereço: bora, pescar?
Perguntaram que horas são. Eu falei: hora de... bora, pescar?`);
maisFalas('GUILHERME', `Hoje eu treinei no clube de manhã e no Petrous de tarde. O espelho de lá estava com saudade.
Me perguntaram do que eu mais gosto em mim. Pedi duas horas para responder.`);

// os jovens da família: rosto mais jovem
['maciel', 'thamirez', 'bruno', 'edinho', 'guilherme', 'isabela', 'nany'].forEach(id => { if (PEOPLE[id]) PEOPLE[id].jovem = true; });
if (PEOPLE.bruno) PEOPLE.bruno.beard = 'rala';
