// ===== Em família: as brincadeiras de casa com o Papaleco e a Mamaleca =====
// [nome no menu, cômodo, plaquinha, ao ar livre, quem fala o quê: uma sequência por vez, sem repetir]
const EM_FAMILIA = [
  ['Passear juntos', 'jardim', 'PASSEIO EM FAMÍLIA', true, [
    [['MAMALECA', 'Bora dar uma volta? Um de cada lado e você no meio.'], ['', 'Ela apontou para tudo: árvore, cachorro, moto. Uau!']],
    [['PAPALECO', 'Olha aquele passarinho! Dá tchau para ele.'], ['', 'O passarinho voou e ela continuou dando tchau.']],
    [['MAMALECA', 'Ventinho bom. Cheira essa flor aqui, filha.'], ['', 'Ela cheirou e espirrou. Todo mundo riu!']],
    [['PAPALECO', 'Devagarinho, que passeio bom é sem pressa.'], ['MAMALECA', 'E com parada para olhar formiga.']]]],
  ['Cantar juntos', 'musica', 'CANTORIA EM FAMÍLIA', false, [
    [['PAPALECO', 'Eu toco e a Mamaleca canta. Você bate palma!'], ['', 'Palmas para cá, palmas para lá, e um gritinho no refrão.']],
    [['MAMALECA', 'Canta comigo: lá, lá, lá...'], ['', 'Ela respondeu "aaa" bem alto, no tom dela.']],
    [['PAPALECO', 'Música inventada agora: a da meia que sumiu!'], ['', 'Foi tanta gargalhada que a música não acabou.']],
    [['MAMALECA', 'Essa é para dançar abraçadinho.'], ['', 'Os três dançaram no meio da sala.']]]],
  ['Ler história', 'leitura', 'HISTÓRIA EM FAMÍLIA', false, 'historia'],
  ['Dançar na sala', 'musica', 'BAILE DA SALA', false, [
    [['PAPALECO', 'Afasta o sofá que o baile começou!'], ['', 'Ela dançou balançando o bumbum e rodou no colo.']],
    [['MAMALECA', 'Um passinho para lá, um para cá...'], ['', 'Ela inventou um passo novo e os dois copiaram. Dançando!']]]],
  ['Cabaninha', 'cabana', 'CABANINHA DA FAMÍLIA', false, [
    [['MAMALECA', 'Lençol, duas cadeiras e pronto: castelo!'], ['', 'Ela entrou, saiu e entrou. Cadê? Achou!']],
    [['PAPALECO', 'Aqui dentro é só para quem faz careta.'], ['', 'Três caretas na luz da lanterna. Que risada!']]]],
  ['Bolhas de sabão', 'bolhas', 'BOLHAS NO QUINTAL', true, [
    [['PAPALECO', 'Lá vai uma bolha gigante!'], ['', 'Ela tentou pegar e ploc! Uau, sumiu.']],
    [['MAMALECA', 'Assopra comigo: fuuu!'], ['', 'Ela fez um biquinho para assoprar. Quase!']]]],
  ['Cozinhar juntos', 'cozinha', 'COZINHA DA FAMÍLIA', false, [
    [['MAMALECA', 'Hoje você é a chefe. Sente só esse cheirinho.'], ['', 'Ela bateu a colher de pau na panela. Música de cozinha!']],
    [['PAPALECO', 'Mexe, mexe, mexe... e o Papaleco lambe a colher.'], ['MAMALECA', 'Eu vi, hein!']]]],
  ['Ver as estrelas', 'estrelas', 'CÉU EM FAMÍLIA', true, [
    [['PAPALECO', 'Olha a lua, filha. Dá tchau para ela.'], ['', 'Ela apontou para o céu e ficou quietinha no colo.']],
    [['MAMALECA', 'Escolhe uma estrela. Aquela é a nossa.'], ['', 'Os três olharam o céu até o soninho chegar.']]]]
];
async function emFamilia(qual) {
  const i = qual !== undefined ? qual : await choose(EM_FAMILIA.map(x => x[0]).concat(['Voltar']), { cols: 2, rows: 5, prompt: 'Em família' });
  const f = EM_FAMILIA[i]; if (!f) return;
  const [, tipo, nome, fora, cenas] = f, antes = { mode, bg: place.bg, actors: place.actors, lx: place.lx, A };
  await fadeTo(1);
  mode = 'place'; A = {}; canto = { tipo, nome, fora }; place.bg = fora ? 'canto_fora' : 'canto'; place.actors = [actor('papaleco', 30), actor('mamaleca', 78)]; place.actors._ok = true; place.lx = 130; sfx('ui');
  try {
    await fadeTo(0);
    if (cenas === 'historia') {
      const h = novaHistoria(); marcar('historia');
      await say('A Mamaleca abriu o livro e o Papaleco fez as vozes.');
      await say('"' + h[0] + '"', { who: 'MAMALECA' }); await say(h[1], { who: 'PAPALECO' }); (S.read = S.read || {})[h[0]] = 1;
      await say('Ela virou a página antes da hora e todo mundo riu.');
    } else {
      if (tipo === 'musica') [262, 330, 392, 523].forEach((n, k) => tone(n, .25, 'triangle', .04, k * .22));
      for (const [who, texto] of cenas[sortear('fam' + i, cenas.map((_, k) => k))]) await say(texto, who ? { who } : {});
    }
    burst('heart', 6, 130, 56); sfx('heart');
  } finally {
    await fadeTo(1); canto = null; mode = antes.mode; A = antes.A; place.bg = antes.bg; place.actors = antes.actors; place.lx = antes.lx; await fadeTo(0);
  }
  passar(20); add({ carinho: 26, diversao: 22 });
}
