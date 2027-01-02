'use strict';
// ===== Vida da Lilívia: o jeito de ser, as missões da família e o Livro da vida =====

// ---------- 1. o jeito de ser: nasce do que a família mais faz ----------
// f: feminino do jeito · de: o que forma esse jeito · b/g: frases de bebê e de maior · chega: ao chegar nos lugares preferidos · r: reação própria nas conversas
const JEITOS = {
  curiosa: { n: 'Curiosa', cor: '#5a8ad8', ic: 'book', faz: 'histórias e perguntas', jobs: ['professora', 'medica', 'psicologa'],
    de: { historia: 2, contraste: 2, v_ingles: 3, v_consultorio: 3, v_tia_te: 1, v_hospital: 1 },
    b: ['Os olhinhos curiosos seguem tudo.', 'Ela virou o chocalho do avesso para ver como funciona.', 'Uma página, um dedinho, um "ó!".'], g: ['"Por que a lua vem junto com o carro?"', '"E antes de existir ontem, era o quê?"', 'Ela está fazendo a lista das perguntas de hoje.'],
    chega: ['Mal chegou, a Lilívia já queria saber o que tem dentro de cada gaveta.', 'A Lilívia olhou em volta como quem lê um livro novo.'],
    r: ['Fazer pergunta', 'papo', ['"Como você era quando tinha a minha idade?" E ouviu tudo sem piscar.', '"Isso é de verdade ou é de história?" Boa pergunta!']], livro: 'Perguntou "por quê?" até a pergunta ficar cansada.', livroB: 'Olhou para o mundo como quem abre um livro novo.' },
  aventureira: { n: 'Aventureira', cor: '#4aa860', ic: 'sun', faz: 'passeios e descobertas ao ar livre', jobs: ['biologa', 'comerciante', 'atleta'],
    de: { passeio: 1, fora: 2, v_parque: 2, v_lago: 2, pesca: 2, v_binho: 2, v_vovosil: 2, v_nana: 2, v_simone: 2, missao: 2 },
    b: ['Ela ouviu a palavra "rua" e já mexeu os pezinhos.', 'A janela é pequena para tanta vontade de passear.', 'Hoje o tapete da sala é uma ilha.'], g: ['"Já posso calçar a bota de explorar?"', 'Ela desenhou um mapa. O tesouro fica na geladeira.', 'A mochila de aventura está pronta desde cedo.'],
    chega: ['A Lilívia desceu do carro como quem descobre um país novo.', '"Vamos explorar!", dizia a carinha dela.'],
    r: ['Contar aventura', 'papo', ['Contou da vez em que quase viu um jacaré. Era um tronco. Mas quase!', 'Falou do caminho secreto atrás do escorregador.']], livro: 'Voltou de cada passeio com uma pedrinha no bolso.', livroB: 'Bastava abrir a porta para ela esticar os bracinhos.' },
  cozinheira: { n: 'Cozinheira', cor: '#e08a3a', ic: 'cupcake', faz: 'cozinhar com a família', jobs: ['chef', 'confeiteira', 'comerciante'],
    de: { cozinha: 3, bolo: 3, v_voinha: 1, v_thamirez: 1, v_nany: 1, v_edilene: 1 },
    b: ['Ela reconhece o cheiro de bolo de longe.', 'A colher de pau virou o brinquedo preferido.', 'Mexe, mexe, mexe... a panela está vazia, mas ela mexe.'], g: ['"Falta uma pitadinha de sal", avisou a chef.', 'Ela criou a receita de sopa de nuvem.', 'O avental já está amarrado. Quem ajuda?'],
    chega: ['A Lilívia sentiu o cheiro no ar e adivinhou o que tem para comer.', 'O narizinho dela chegou primeiro, direto para a cozinha.'],
    r: ['Oferecer bolinho', 'carinho', ['Ofereceu um bolinho de mentirinha. "Cuidado, está quente!"', 'Serviu um cafezinho imaginário com muito capricho.']], livro: 'Quebrou uns ovos, sujou o nariz e adoçou a família toda.', livroB: 'Morou no colo da cozinha, entre o cheiro de bolo e o de café.' },
  artista: { n: 'Artista', cor: '#c05ab0', ic: 'note', faz: 'música, dança e desenho', jobs: ['artista', 'professora', 'confeiteira'],
    de: { violao: 3, ritmo: 2, danca: 2, radio: 1, v_musica: 3, v_tia_te: 2, foto: 1, piano: 2, caraoque: 2, v_decor: 3 },
    b: ['Ela já balança no ritmo antes da música começar.', 'Um "aaaa" bem afinado encheu a sala.', 'O tambor de hoje é a barriga do Papaleco.'], g: ['"Senhoras e senhores, o show vai começar!"', 'Ela pintou a família. Todo mundo de cabelo azul.', 'A escova de cabelo virou microfone de novo.'],
    chega: ['A Lilívia entrou como quem sobe no palco.', 'Ela já chegou cantarolando a trilha sonora do passeio.'],
    r: ['Cantar', 'riso', ['Cantou uma música inventada na hora. O refrão era "lá lá pão de queijo".', 'Fez um show de dez segundos e agradeceu a plateia.']], livro: 'Transformou a sala em palco e a família em plateia.', livroB: 'Dormiu e acordou com música, e aprendeu a balançar antes de andar.' },
  carinhosa: { n: 'Carinhosa', cor: '#e8607a', ic: 'heart', faz: 'conversas, colo e visitas', jobs: ['psicologa', 'medica', 'professora'],
    de: { conversa: 2, video: 2, cosquinha: 1, esconde: 1, v_bisavo: 2, v_voinha: 1, v_jhow: 1, v_kadu: 2, v_casaedson: 2 },
    b: ['Ela encostou a bochecha e ficou ali, quietinha.', 'Hoje tem sorriso de graça para todo mundo.', 'A mãozinha dela procurou a sua.'], g: ['"Hoje eu vou dar vinte abraços. Já dei doze!"', 'Ela guardou o maior pedaço para dividir.', 'Fez um bilhete: "eu te amo daqui até a Bisa".'],
    chega: ['A Lilívia chegou distribuindo abraços, um para cada um.', 'Antes de entrar, ela já estava de braços abertos.'],
    r: ['Abraço apertado', 'carinho', ['Um abraço tão apertado que deu para ouvir dois corações.', 'Encostou a cabeça e disse baixinho: "que bom que é você".']], livro: 'Lembrou o nome de todo mundo e abraçou até quem estava com pressa.', livroB: 'Foi de colo em colo e deixou um sorriso em cada um.' },
  esportista: { n: 'Esportista', cor: '#d8a020', ic: 'ball', faz: 'nadar, correr e pular', jobs: ['atleta', 'medica', 'biologa'],
    de: { pega: 3, bola: 2, v_piscina: 3, v_clube: 3, v_academia: 3, tummy: 2, brinquedo: 1, v_parque: 1 },
    b: ['As perninhas não param nem no colo.', 'Virou, rolou, sentou: treino completo!', 'Ela apertou o dedo do Papaleco com força de campeã.'], g: ['"Aposto uma corrida até a porta!"', 'Ela está treinando pulo de um pé só.', 'Hoje já teve gol, cambalhota e medalha de papel.'],
    chega: ['A Lilívia entrou correndo e só depois lembrou de dar oi.', 'Ela mediu o espaço com os olhos: dá para dar cambalhota!'],
    r: ['Mostrar o pulo', 'riso', ['Mostrou o pulo novo. Quase tocou o teto, segundo ela.', 'Deu uma corridinha em volta e parou com pose de campeã.']], livro: 'Correu, nadou, pulou e só parou para beber água.', livroB: 'Fez do tapete uma quadra e de cada esticada um treino.' }
};
// conta tudo o que ela faz: forma o jeito de ser e escreve o livro do ano
function contarVida(k) {
  if (!S || !S.ano) return;
  for (const j in JEITOS) { const p = JEITOS[j].de[k]; if (p) S.jeito[j] = (S.jeito[j] || 0) + p; }
  if (k.startsWith('v_')) S.ano.l[k.slice(2)] = (S.ano.l[k.slice(2)] || 0) + 1; else if (ATIVIDADE[k]) S.ano.n[k] = (S.ano.n[k] || 0) + 1;
  const j = JEITOS[S.jeitoVisto]; if (j && j.de[k]) add({ diversao: 3 });   // ela se diverte mais no que é a cara dela
}
function contarGente(who, n) { if (S.ano) S.ano.g[who] = (S.ano.g[who] || 0) + n; }
const maior = o => Object.keys(o || {}).sort((a, b) => o[b] - o[a])[0];
function jeitoAtual() {
  const j = maior(S.jeito), v = S.jeitoVisto; if (!j || S.jeito[j] < 10) return null;
  return v && S.jeito[v] && S.jeito[j] < S.jeito[v] * 1.15 ? v : j;   // só muda quando o outro passa com folga
}
const falaDoJeito = () => { const j = JEITOS[S.jeitoVisto]; if (!j) return null; const l = ageM() < 24 ? j.b : j.g; return l[(S.dia + (T >> 11)) % l.length]; };
const combina = job => { const j = JEITOS[S.jeitoVisto]; return !!j && j.jobs.includes(job); };
async function jeitoNovo() {
  const j = jeitoAtual(); if (!j || j === S.jeitoVisto) return;
  const antes = S.jeitoVisto, J = JEITOS[j]; S.jeitoVisto = j; sfx('grow'); burst(J.ic, 8, 150, 70);
  await say(antes ? 'Todo mundo muda um pouquinho! Com mais ' + J.faz + ', a Lilívia agora está mais ' + J.n.toLowerCase() + '.' : 'Olha só! Com tanto tempo de ' + J.faz + ', a Lilívia está ficando ' + J.n.toLowerCase() + '!');
  if (!antes) await say('O jeito dela nasce do que vocês mais fazem juntos. Muda as falas, as reações e as profissões. Veja em MAIS > Status.');
  grant('j_' + j); save();
}

function drawJeito(c) {   // segunda página do Status
  Font.draw(c, 'O JEITO DA LILÍVIA', 12, 12, '#303040'); const J = JEITOS[S.jeitoVisto], t = J ? J.n : 'Descobrindo'; Font.draw(c, t, 228 - Font.width(t), 12, J ? J.cor : '#8a8aa0'); const mx = Math.max(10, ...Object.values(S.jeito));
  Object.keys(JEITOS).forEach((j, i) => { const y = 29 + i * 14, q = JEITOS[j]; c.drawImage(ICON[q.ic], 12, y - 1); Font.draw(c, q.n, 24, y, j === S.jeitoVisto ? q.cor : '#303040'); R(c, 92, y, 136, 7, '#383848'); R(c, 93, y + 1, 134, 5, '#ece4d8'); R(c, 93, y + 1, Math.round(134 * (S.jeito[j] || 0) / mx), 5, q.cor); });
  Font.wrap('Nasce do que vocês mais fazem juntos. Muda as falas, as conversas e as profissões que combinam com ela.', 214).slice(0, 4).forEach((l, i) => Font.draw(c, l, 12, 116 + i * 10, '#8a5a6a'));
}

// ---------- 2. as missões da família ----------
// procurar: seis esconderijos, com dica de quente e frio
ICON.urso = mk('.mm....mm./mmmm..mmmm/.mmmmmmmm./.mmpmmpmm./.mmmcpcmm./..mmccmm../.mmmmmmmm./mm.mccm.mm/...mccm.../..mmmmmm../.mmm..mmm.', { m: '#a8703c', p: '#201008', c: '#e0b888' });
// o ursinho aparece na cena, ao lado dela
{ const _semUrso = drawPlace; drawPlace = function (c) { _semUrso(c); if (place.urso) big(c, 'urso', place.lx - 36, 84, 2); }; }
const ONDE = [['moita', 'Na moita'], ['caixa', 'Na caixa'], ['cesto', 'No cesto'], ['vaso', 'No vaso'], ['gaveta', 'Na gaveta'], ['almofada', 'Na almofada']];
function drawOnde(c, tipo, x, y, mexe, aberto) {
  if (mexe) x += Math.round(Math.sin(T / 2) * 2); disc(c, x, y + 1, 19, 3, 'rgba(0,0,0,.14)'); const u = aberto ? 6 : 0;
  if (tipo === 'moita') { disc(c, x - 9, y - 9, 10, 9, '#3a8a48'); disc(c, x + 9, y - 9, 10, 9, '#3a8a48'); disc(c, x, y - 15 - u, 11, 10, '#4aa458'); [[-10, -11], [5, -18], [11, -8], [-3, -8]].forEach(([a, b], i) => R(c, x + a, y + b, 2, 2, i % 2 ? '#ff9ec0' : '#8ad888')); }
  if (tipo === 'caixa') { R(c, x - 15, y - 19, 30, 19, '#d8a060'); R(c, x - 15, y - 2, 30, 2, '#a87840'); R(c, x - 17, y - 23 - u * 2, 34, 6, '#e8b878'); R(c, x - 2, y - 17, 4, 8, '#f4dca8'); }
  if (tipo === 'cesto') { for (let i = 0; i < 16; i++) R(c, x - 15 + (i >> 2), y - 16 + i, 30 - (i >> 2) * 2, 1, (i >> 1) % 2 ? '#c89048' : '#b07a38'); R(c, x - 17, y - 19 - u, 34, 4, '#dcaa60'); if (!aberto) disc(c, x, y - 20, 11, 4, '#f4e4f0'); }
  if (tipo === 'vaso') { for (let i = 0; i < 15; i++) R(c, x - 11 + (i >> 2), y - 15 + i, 22 - (i >> 2) * 2, 1, '#c86a48'); R(c, x - 13, y - 18, 26, 4, '#e08a60'); [[-6, -26], [0, -31], [6, -26]].forEach(([a, b], i) => { R(c, x + a, y + b, 1, 9 - u, '#3a8a48'); disc(c, x + a, y + b - u, 4, 4, ['#f8d040', '#ff8ab4', '#ffffff'][i]); disc(c, x + a, y + b - u, 1, 1, '#e08a2a'); }); }
  if (tipo === 'gaveta') { R(c, x - 17, y - 27, 34, 27, '#9a6a40'); R(c, x - 17, y - 27, 34, 2, '#b8845a'); [-23, -11].forEach((d, i) => { R(c, x - 14, y + d + (i && aberto ? 3 : 0), 28, 9, '#b8845a'); R(c, x - 3, y + d + 3 + (i && aberto ? 3 : 0), 6, 2, '#f2c230'); }); }
  if (tipo === 'almofada') { disc(c, x, y - 7, 18, 7, '#5a9ad0'); disc(c, x, y - 9, 15, 5, '#7ab4e4'); disc(c, x + 1, y - 18 - u, 14, 6, '#f0a04a'); disc(c, x + 1, y - 20 - u, 11, 4, '#f8b868'); }
}
async function procurar(titulo, ic, achou) {
  const L = ONDE.slice().sort(() => Math.random() - .5), alvo = Math.floor(Math.random() * 6), P2 = i => [42 + (i % 3) * 78, i < 3 ? 56 : 104], dist = i => Math.hypot(i % 3 - alvo % 3, (i / 3 | 0) - (alvo / 3 | 0));
  let sel = 1, aberto = -1, msg = '', n = 0; const vistos = {};
  await rodada(c => {
    R(c, 0, 0, W, 112, '#fdf0da'); for (let i = 0; i < 12; i++) R(c, i * 20 + 9, 0, 1, 62, '#f4e2c2'); R(c, 0, 62, W, 50, '#e6c496'); R(c, 0, 62, W, 2, '#c89c68'); Font.draw(c, titulo, 8, 6, '#a04a6a');
    L.forEach((o, i) => { const [x, y] = P2(i); c.globalAlpha = vistos[i] && i !== alvo ? .5 : 1; drawOnde(c, o[0], x, y, aberto < 0 && i === alvo && T % 170 < 20, aberto === i); c.globalAlpha = 1; if (aberto === i && i === alvo) big(c, ic, x - 12, y - 50 + Math.round(Math.sin(T / 6) * 2), 3); if (sel === i && aberto < 0) { const s = y - 42 + Math.round(Math.sin(T / 8) * 2); for (let k = 0; k < 4; k++) R(c, x - 3 + k, s + k, 7 - k * 2, 1, '#e84a4a'); } });
    faixa(c, msg || 'Onde será que está? ' + L[sel][1] + '?');
  }, async () => {
    for (; ;) {
      const e = await entrada(); if (e.k === 'b') break;
      if (e.k === 'left') { sel = Math.max(0, sel - 1); sfx('ok'); continue; } if (e.k === 'right') { sel = Math.min(5, sel + 1); sfx('ok'); continue; } if (e.k === 'up' || e.k === 'down') { sel = (sel + 3) % 6; sfx('ok'); continue; }
      if (e.x !== undefined) { if (e.y > 112) continue; sel = clamp(Math.floor((e.x - 3) / 78), 0, 2) + (e.y < 60 ? 0 : 3); }
      aberto = sel; n++; vistos[sel] = 1;
      if (sel === alvo) { msg = achou; sfx('grow'); burst('star', 7, P2(sel)[0], P2(sel)[1] - 26); await wait(1500); return; }
      msg = dist(sel) <= 1 ? 'Está quente! É bem pertinho daqui.' : dist(sel) < 2 ? 'Morno... chegue mais para lá.' : 'Frio, frio! Longe daqui.'; sfx('miss'); await wait(1000); aberto = -1; msg = '';
    }
  });
  add({ diversao: 10, carinho: 3 });
}
// pergunta com uma resposta certa: quem erra tenta de novo
async function decidir(prompt, ops, erros) {
  const L = ops.map((t, i) => [t, i]).sort(() => Math.random() - .5);
  for (; ;) { const i = await choose(L.map(x => x[0]), { cols: 1, cancel: false, prompt }); if (L[i][1] === 0) { sfx('good'); burst('star', 4, place.lx, 60); return; } sfx('miss'); await say(erros[L[i][1] - 1]); }
}
function emCenaCom(nomes, x0) {
  const X = { 1: [58], 2: [44, 104], 3: [30, 78, 126], 4: [24, 62, 100, 138] }[nomes.length], pe = ['PÉROLA', 'LÍVIA', 'BENÍCIO', 'HENRY', 'PEDRINHO'];
  place.actors = nomes.map((n, i) => pe.includes(n) ? par(ID_DE[n], X[i]) : actor(ID_DE[n], X[i])); place.lx = x0 || 190;
}
const F = (who, t) => say(t, { who });
const ESTA = () => ageM() < 24;   // bebê ainda não fala nem corre: a família conta por ela
const MISSOES = [
  { id: 'receita', nome: 'A receita perdida', de: 'BISA', oi: 'Alô? É a Bisa! A receita do meu bolo de fubá sumiu. Será que a minha detetive me ajuda?', premio: 'chef', passos: [
    { em: 'voinha', dica: 'Pergunte à Voinha sobre a receita da Bisa.', faz: async () => {
      emCenaCom(['VOINHA EDNA', 'VOINHO WANDINHO']); await F('VOINHA EDNA', 'A receita da Bisa? Eu copiei um pedaço e emprestei o caderno... para quem foi mesmo?'); await F('VOINHO WANDINHO', 'Para a Edilene, lá no bar! Eu lembro porque ela me pagou com uma coxinha.');
      await say('Primeira pista anotada: o caderno foi parar no Bar do Zé Soldado.'); } },
    { em: 'bar', dica: 'O caderno está no Bar do Zé Soldado. Vá procurar!', faz: async () => {
      emCenaCom(['TIA EDILENE', 'MAGAL']); await F('TIA EDILENE', 'O caderno de receitas? Guardei tão bem guardado que nem eu acho. Me ajuda a procurar!'); await procurar('O CADERNO DA BISA', 'book', 'Achou o caderno de receitas!');
      await F('MAGAL', 'Eu ia dizer que estava aí! Só que ninguém me perguntou.'); await say('Na página 12, com uma manchinha de manteiga: Bolo de fubá da Bisa.'); } },
    { em: 'bisavo', dica: 'Leve o caderno para a Bisa e façam o bolo juntas.', faz: async () => {
      emCenaCom(['BISA']); await F('BISA', 'Meu caderninho! Achei que nunca mais ia ver. Agora põe o avental, que a gente vai fazer esse bolo juntas.'); await irComodo('bisa_cozinha'); const h = await timing({ theme: 'bolo', title: 'BOLO DE FUBÁ DA BISA', ings: ['flour', 'egg', 'milk', 'sweet'] }); marcar('cozinha');
      await F('BISA', h >= 3 ? 'Cresceu dourado e fofinho! Igual ao de antigamente.' : 'Ficou meio torto, mas o gosto... ah, o gosto é de casa de vó!'); await say('Agora a receita tem duas guardiãs: a Bisa e a Lilívia.'); } }] },
  { id: 'urso', nome: 'O ursinho sumiu', de: 'MAMALECA', oi: 'Cadê o ursinho de dormir? Procurei no berço, na bolsa e até na geladeira! Vamos refazer o passeio de ontem?', passos: [
    { em: 'parque', dica: 'Procure pistas do ursinho no Parque.', faz: async () => {
      emCenaCom(['PÉROLA']); await say('A Pérola estava no balanço e apontou para a grama: alguém deixou cair uma fitinha azul!'); await procurar('A FITINHA DO URSO', 'flower', 'A fitinha! Tem cheirinho de doce.'); await say('A fitinha tem açúcar de confeiteiro. Quem é que vive cheia de açúcar?'); } },
    { em: 'thamirez', dica: 'A fitinha cheira a doce. Vá até a Doce Sonho!', faz: async () => {
      emCenaCom(['TITIA THAMIREZ', 'TIO BRUNO']); await F('TITIA THAMIREZ', 'Um ursinho? Achei um caído na calçada! Dei banho nele, e o Bruno levou para secar.'); await F('TIO BRUNO', 'Ele tomou tanto sol que ficou moreninho. Deixei com a Voinha, para costurar o bracinho.'); } },
    { em: 'voinha', dica: 'O ursinho foi para a costura da Voinha.', faz: async () => {
      emCenaCom(['VOINHA EDNA']); await F('VOINHA EDNA', 'Paciente operado com sucesso! Dois pontinhos e um beijo. Mas o danadinho saiu para brincar de esconder. Procura ele?'); await procurar('CADÊ O URSINHO?', 'urso', 'Achou o ursinho!'); place.urso = true; await F('VOINHA EDNA', 'Olha ele aí! Só falta a dona dele dar o abraço de alta.'); const h = await timing({ theme: 'danca', title: 'ABRAÇO DE ALTA', rounds: 3 }); burst('heart', 8, place.lx, 60); sfx('grow');
      await say(h >= 2 ? 'Um abraço nota dez! O ursinho está curado e mais cheiroso do que nunca.' : 'O abraço saiu meio de lado, mas o ursinho aprovou.'); await say('Naquela noite, os dois dormiram sem soltar.'); place.urso = false; } }] },
  { id: 'serenata', nome: 'A serenata secreta', de: 'PAPALECO', oi: 'Psiu! Quero fazer uma surpresa para a Mamaleca, mas preciso de uma ajudante que saiba guardar segredo...', passos: [
    { em: 'parque', dica: 'Escolha as flores da Mamaleca no Parque.', faz: async () => {
      emCenaCom(['PAPALECO']); await F('PAPALECO', 'Primeiro, as flores. Ela é apaixonada por verde e coisas delicadas. O que a gente leva?'); await decidir('Qual buquê?', ['Florzinhas do campo', 'Um cacto bem grande', 'Um galho seco'], ['Ai! O cacto espetou o Papaleco. Melhor outro.', 'Hum, isso aí é a espada do Benício. Tente outro!']); await say('Florzinhas do campo amarradas com uma fita. Lindo!'); } },
    { em: 'thamirez', dica: 'Busque o bolinho na Doce Sonho.', faz: async () => {
      emCenaCom(['TITIA THAMIREZ']); await F('TITIA THAMIREZ', 'Bolinho para uma serenata? Que chique! Me ajuda com o coração de cobertura?'); const h = await timing({ theme: 'bolo', title: 'CORAÇÃO DE COBERTURA', ings: ['cupcake', 'choc', 'sweet'] }); marcar('cozinha'); await F('TITIA THAMIREZ', h >= 2 ? 'Que coração mais perfeito!' : 'Ficou um coração... abraçando outro coração. Amei!'); } },
    { em: 'musica', dica: 'Ensaie a música na aula de música.', faz: async () => {
      emCenaCom(['PAPALECO']); await F('PAPALECO', 'Agora o ensaio. Eu toco, você faz o ritmo. Se eu desafinar, tosse!'); await jogoRitmo(); await F('PAPALECO', 'Estamos prontos. Quer dizer... você está. Eu estou nervoso!'); } },
    { em: 'casa', dica: 'Volte para casa: chegou a hora da serenata!', faz: async () => {
      emCenaCom(['PAPALECO', 'MAMALECA']); await say('A Mamaleca abriu a porta. Flores, bolinho, violão e uma ajudante de sorriso enorme.'); place.hop = true; await playMelody(MELODIA.slice(0, 16), .24); place.hop = false; burst('heart', 12, 110, 60);
      await F('MAMALECA', 'Vocês dois... Eu estou chorando ou é cebola?'); await say('Não era cebola. Foi a melhor serenata da rua inteira.'); } }] },
  { id: 'surpresa', nome: 'Festa para a Voinha', de: 'VOINHO WANDINHO', oi: 'Psiu, é o Voinho. A Voinha sempre faz festa para todo mundo. E se a gente fizesse uma para ela?', passos: [
    { em: 'distrib', dica: 'Busque os balões na Distribuidora do Edson.', faz: async () => {
      emCenaCom(['TIO EDSON', 'NATHALIA']); await F('TIO EDSON', 'Balão eu tenho, mas estão no meio de quinhentas caixas. Quem procura comigo?'); await procurar('CADÊ OS BALÕES?', 'ball', 'Uma caixa cheia de balões!'); await F('NATHALIA', 'Eu encho os balões! Se eu voar, me segurem.'); } },
    { em: 'nany', dica: 'Encomende o açaí da festa com a Tia Nany.', faz: async () => {
      emCenaCom(['TIA NANY', 'TIO MACIEL']); await F('TIA NANY', 'Açaí para a festa da Edna? É por minha conta! O segredo é bater no ponto certo.'); const h = await timing({ theme: 'bolo', title: 'AÇAÍ DA FESTA', ings: ['acai', 'milk', 'grapes'] }); marcar('cozinha'); await F('TIO MACIEL', h >= 2 ? 'Cremoso! Provei só três vezes, para ter certeza.' : 'Ficou mais para suco, mas eu adoro suco!'); } },
    { em: 'voinha', dica: 'Tudo pronto! Vá até a casa da Voinha.', faz: async () => {
      emCenaCom(['VOINHA EDNA', 'VOINHO WANDINHO', 'TITIA THAMIREZ']); place.festa = { baloes: true, velas: 3 }; await F('TODO MUNDO', 'SURPRESAAA!'); sfx('grow'); burst('star', 12, 110, 50); await F('VOINHA EDNA', 'Gente! E eu de avental! Quem foi que planejou isso?'); await say('Todos apontaram para a Lilívia ao mesmo tempo.');
      await F('VOINHA EDNA', 'Vem cá, minha pequena. Hoje quem ganha colo sou eu.'); burst('heart', 10, 110, 60); place.festa = null; } }] },
  { id: 'carta', nome: 'A carta para Uberlândia', de: 'VOVÔ IVO', min: 12, oi: 'Alô, minha netinha! Aqui em Uberlândia a gente ama receber carta de papel. Sabe, daquelas com desenho?', passos: [
    { em: 'tia_te', dica: 'Faça o desenho com a Tia Tê.', faz: async () => {
      emCenaCom(['TIA TÊ', 'TIO FÁBIO']); await F('TIA TÊ', 'Um desenho para viajar 400 quilômetros precisa de um toque de magia. O que vai no papel?'); const i = await choose(['A família toda', 'A Lessi de coroa', 'Um arco-íris'], { cols: 1, cancel: false, prompt: 'O que desenhar?' }); S.missao.x = ['a família toda', 'a Lessi de coroa', 'um arco-íris enorme'][i];
      await say(ESTA() ? 'A Tia Tê desenhou ' + S.missao.x + ', e a Lilívia assinou com a mãozinha cheia de tinta.' : 'A Lilívia desenhou ' + S.missao.x + ' e assinou com um coração.'); } },
    { em: 'distrib', dica: 'Peça um envelope na Distribuidora do Edson.', faz: async () => {
      emCenaCom(['TIO EDSON', 'GUILHERME']); await F('GUILHERME', 'Envelope tem. Agora, onde vai o selo?'); await decidir('Onde colar o selo?', ['No canto, em cima', 'Na testa do Guilherme', 'No meio do desenho'], ['Colou direitinho! Mas o correio não entrega o Guilherme.', 'Aí tampa o desenho! Tente outro lugar.']); await F('TIO EDSON', 'Selada! Mas olha... carta entregue em mãos vale o dobro.'); } },
    { em: 'vovosil', dica: 'Entregue a carta em Uberlândia, na casa da Vovó Sil.', faz: async () => {
      emCenaCom(['VOVÓ SIL', 'VOVÔ IVO']); await say('A carta viajou 400 quilômetros no colo da carteira mais querida do Brasil.'); await F('VOVÔ IVO', 'Olha, Sil! É ' + (S.missao.x || 'um desenho') + '! Vou pôr na porta da geladeira.'); await F('VOVÓ SIL', 'Na geladeira nada, vai para a sala! Vem cá me dar um abraço, meu amor.'); burst('heart', 10, 110, 60); } }] },
  { id: 'coxinha', nome: 'Quem comeu a coxinha?', de: 'RAFA', min: 24, premio: 'detetive', oi: 'Socorro, detetive! A última coxinha da vitrine sumiu, e ninguém sabe quem foi!', passos: [
    { em: 'edilene', dica: 'Investigue a vitrine da Coxinha da Rafa e do Miguel.', faz: async () => {
      emCenaCom(['MIGUEL', 'RAFA']); await F('RAFA', 'Estava bem aqui. Virei as costas um minutinho e... puf!'); await procurar('PROCURE UMA PISTA', 'coxinha', 'Migalhas! Elas vão até a porta.'); await F('MIGUEL', 'As migalhas vão na direção do bar...'); } },
    { em: 'bar', dica: 'As migalhas levam ao Bar do Zé. Faça perguntas!', faz: async () => {
      emCenaCom(['MAGAL', 'TIA EDILENE']); await F('MAGAL', 'Eu não fui! Eu só como torresmo. Mas vi alguém de boné passar assobiando, com cara de satisfeito.'); await F('TIA EDILENE', 'E levava uma vara de pescar no ombro. Hummm...'); await say('Pistas: boné, assobio e vara de pescar.'); } },
    { em: 'lago', dica: 'Boné, assobio e vara de pescar... Vá ao Pesqueiro!', faz: async () => {
      emCenaCom(['VOINHO WANDINHO', 'PAPALECO']); await decidir('Detetive, quem foi?', ['O Voinho Wandinho', 'O Papaleco', 'Um peixe'], ['O Papaleco virou os bolsos: só tinha lista de mercado.', 'O peixe jurou inocência. Glub!']); await F('VOINHO WANDINHO', 'Fui eu, confesso! Mas eu deixei o dinheiro... no bolso. Do meu casaco. Ih!'); } },
    { em: 'edilene', dica: 'Leve a solução do caso para a Rafa.', faz: async () => {
      emCenaCom(['RAFA', 'MIGUEL', 'VOINHO WANDINHO']); await F('VOINHO WANDINHO', 'Vim pagar a coxinha e pedir desculpa. E mais seis, para viagem.'); await F('RAFA', 'Caso encerrado! A detetive ganha coxinha por conta da casa.'); sfx('eat'); add({ fome: 20 }); await say('O Miguel pendurou um cartaz: "Protegido pela Detetive Lilívia".'); } }] },
  { id: 'peixao', nome: 'O peixe de dois quilos', de: 'VOINHO WANDINHO', min: 12, oi: 'Hoje eu pego aquele peixão! E dessa vez eu quero uma testemunha.', passos: [
    { em: 'lago', dica: 'Vá pescar com o Voinho no Pesqueiro.', faz: async () => {
      emCenaCom(['VOINHO WANDINHO']); await F('VOINHO WANDINHO', 'Silêncio total. Peixe grande tem ouvido fino!'); const L = (await pescaria()).filter(f => !f.boot).length; S.missao.x = L; await F('VOINHO WANDINHO', L >= 3 ? 'Minha nossa! A testemunha pescou mais do que eu!' : L ? 'Esse aí tem dois quilos, fácil! Na balança deu trezentos gramas, mas a balança está com fome.' : 'Hoje o peixe ganhou. Mas eu trouxe um da peixaria, e isso fica entre nós.'); } },
    { em: 'voinha', dica: 'Leve o peixe para a Voinha assar.', faz: async () => {
      emCenaCom(['VOINHA EDNA', 'VOINHO WANDINHO']); await F('VOINHA EDNA', 'Dois quilos, é? Cabe na minha mão! Mas com limão e carinho, qualquer peixe cresce.'); await timing({ theme: 'bolo', title: 'PEIXE ASSADO', ings: ['fish', 'drop', 'apple'] }); marcar('cozinha'); await say('O cheirinho chegou até a casa da Bisa.'); } },
    { em: 'bar', dica: 'O Voinho quer contar a história no Bar do Zé.', faz: async () => {
      emCenaCom(['VOINHO WANDINHO', 'MAGAL', 'TIO EDSON']); await F('VOINHO WANDINHO', 'E aí o peixe puxou a vara, a cadeira e quase puxou eu! Não foi, testemunha?'); const i = await choose(['Era enorme mesmo!', 'Era do tamanho da mão', 'Era uma baleia!'], { cols: 1, cancel: false, prompt: 'De que tamanho era?' }); await F(i === 1 ? 'MAGAL' : 'TIO EDSON', ['Dois quilos! Está registrado na história do bar.', 'Ahá! Eu sabia! Mas aplaudo a coragem da menina.', 'Uma baleia no pesqueiro! Essa eu quero ver no jornal.'][i]); await say('O Voinho piscou para a Lilívia. Os dois sabem a verdade, e ela é ótima.'); } }] },
  { id: 'corrida', nome: 'A grande corrida', de: 'BENÍCIO', min: 36, premio: 'medalha', oi: 'Lili! Vai ter corrida no parque, e a gente precisa de um time. Bora treinar?', passos: [
    { em: 'rayssa', dica: 'Encontre o Benício na casa dele, aqui do lado.', faz: async () => {
      emCenaCom(['BENÍCIO', 'TIO PHELIPE']); await F('TIO PHELIPE', 'Todo time precisa de um nome. Qual vai ser?'); const L = ['Foguetes de Alfenas', 'Pés de Vento', 'Turbo Coxinha'], i = await choose(L, { cols: 1, cancel: false, prompt: 'Nome do time?' }); S.missao.x = L[i]; await F('BENÍCIO', L[i] + '! Já ganhamos, só pelo nome.'); } },
    { em: 'jhow', dica: 'Chame a Pérola para o time, na casa dos padrinhos.', faz: async () => {
      emCenaCom(['PÉROLA', 'PADRINHO JHOW']); await F('PADRINHO JHOW', 'Bençabençoe, Migles! Vão levar a minha corredora? Só se ela alongar primeiro.'); await jogoRitmo(); await F('PÉROLA', 'Alonguei até a orelha. Estou dentro!'); } },
    { em: 'clube', dica: 'Treinem no Alfenas Tênis Clube.', faz: async () => {
      emCenaCom(['PAPALECO', 'MAMALECA']); await F('MAMALECA', 'Treinadora Mamaleca na área! Beber água, respirar e... valendo!'); await jogoPega(3); await F('PAPALECO', 'Eu corri junto. Agora preciso de uma cadeira. E de um açaí.'); } },
    { em: 'parque', dica: 'É hoje! Corram no Parque.', faz: async () => {
      emCenaCom(['BENÍCIO', 'PÉROLA', 'LÍVIA']); await say('Time ' + (S.missao.x || 'Pés de Vento') + ' na linha de largada. Preparar... apontar...'); const n = await jogoPega(4); await say(n >= 3 ? 'Primeiro lugar! O time cruzou a linha de mãos dadas.' : 'A Lívia tropeçou, e o time inteiro voltou para ajudar. Chegaram por último, e com a maior salva de palmas do dia.'); burst('star', 12, 120, 50); } }] },
  { id: 'show', nome: 'O show de talentos', de: 'TIA TÊ', min: 60, premio: 'estrela', oi: 'Atenção, artistas! O bairro vai ter um show de talentos, e a atração principal é você!', passos: [
    { em: 'musica', dica: 'Prepare o número na aula de música.', faz: async () => {
      emCenaCom(['PAPALECO']); const L = ['Cantar', 'Dançar', 'Tocar violão'], i = await choose(L, { cols: 1, cancel: false, prompt: 'Qual vai ser o número?' }); S.missao.x = ['cantou', 'dançou', 'tocou violão'][i]; await jogoRitmo(); await F('PAPALECO', 'Ficou lindo. E se der frio na barriga no dia, respira: é só a coragem esquentando.'); } },
    { em: 'tia_te', dica: 'Prove o figurino com a Tia Tê.', faz: async () => {
      emCenaCom(['TIA TÊ', 'TIO FÁBIO']); await F('TIA TÊ', 'Brilho, capa ou os dois?'); const i = await choose(['Brilho!', 'Capa!', 'Os dois!'], { cols: 1, cancel: false, prompt: 'O figurino?' }); await F('TIO FÁBIO', ['Precisei de óculos escuros para olhar. Aprovado!', 'Com essa capa, até eu subia no palco.', 'É muito! E muito é perfeito.'][i]); } },
    { em: 'voinha', dica: 'Convide a Voinha e o Voinho para a plateia.', faz: async () => {
      emCenaCom(['VOINHA EDNA', 'VOINHO WANDINHO']); await F('VOINHA EDNA', 'Primeira fila! E levo bolo para o camarim.'); await F('VOINHO WANDINHO', 'Eu puxo as palmas. Já estou treinando!'); } },
    { em: 'parque', dica: 'O palco está montado no Parque. Hora do show!', faz: async () => {
      emCenaCom(['BISA', 'VOINHA EDNA', 'MAMALECA']); await say('As luzes acenderam. O parque inteiro ficou em silêncio.'); const h = await timing({ theme: 'danca', title: 'O GRANDE SHOW', rounds: 5 }); burst('star', 14, 120, 40); await say('A Lilívia ' + (S.missao.x || 'dançou') + (h >= 4 ? ' de um jeito que ninguém vai esquecer. Aplausos de pé!' : ', errou um pedacinho, sorriu e continuou. Foi a parte mais aplaudida!')); await F('BISA', 'Eu disse para a moça do lado: aquela ali é a minha bisneta.'); } }] },
  { id: 'capsula', nome: 'A cápsula do tempo', de: 'MADRINHA MARINA', min: 120, oi: 'Afilhada, tive uma ideia: uma caixinha de lembranças para abrir só daqui a muitos anos. Me ajuda a encher?', passos: [
    { em: 'bisavo', dica: 'Peça uma lembrança para a Bisa.', faz: async () => {
      emCenaCom(['BISA']); await irComodo('bisa_costura'); await F('BISA', 'Leva este botão. É do vestido que eu usei no dia em que conheci você.'); await say('A Lilívia guardou o botão com muito cuidado.'); } },
    { em: 'jhow', dica: 'Busque a caixinha na casa dos padrinhos.', faz: async () => {
      emCenaCom(['MADRINHA MARINA', 'PADRINHO JHOW', 'PÉROLA']); await F('MADRINHA MARINA', 'A caixinha está pronta. Só não lembro onde pus!'); await procurar('A CAIXINHA', 'heart', 'A caixinha de lembranças!'); await F('PÉROLA', 'Vou pôr uma foto nossa fazendo careta. A do futuro vai rir muito.'); } },
    { em: 'casa', dica: 'Escreva a sua carta em casa e feche a cápsula.', faz: async () => {
      emCenaCom(['PAPALECO', 'MAMALECA']); const L = ['Continue curiosa', 'Ligue para a família', 'Coma mais brigadeiro'], i = await choose(L, { cols: 1, cancel: false, prompt: 'Recado para a Lilívia do futuro:' }); await say('"' + L[i] + '. Com amor, eu mesma."'); await F('MAMALECA', 'A gente pôs um bilhete também. Mas esse você só lê quando abrir.'); await say('A cápsula foi enterrada no quintal, embaixo da árvore. O futuro já sabe onde procurar.'); burst('heart', 10, 110, 60); } }] }
];
// missão começada cedo demais é guardada para quando ela tiver idade
const missaoAtual = () => { const m = S.missao && MISSOES.find(m => m.id === S.missao.id); if (m && ageM() < (m.min || 0)) { (S.guardadas = S.guardadas || {})[m.id] = S.missao; S.missao = null; return null; } return m; };
const passoAtual = () => { const m = missaoAtual(); return m ? passoNoSabado(m.passos[S.missao.p], S.missao.id + ':' + S.missao.p) : null; };
async function comecarMissao(m) { const g = S.guardadas || {}; S.missao = g[m.id] || { id: m.id, p: 0 }; delete g[m.id]; save(); sfx('good'); await say('Missão: ' + m.nome + '!\n' + passoAtual().dica); }
async function fazerPasso() {
  const m = missaoAtual(), p = passoAtual(); if (!p) return;
  const antes = { actors: place.actors, lx: place.lx, bg: place.bg }; await p.faz(); Object.assign(place, antes); place.hop = false; passar(20); add({ diversao: 14, carinho: 10 });
  if (!S.missao || S.missao.id !== m.id) return; S.missao.p++;
  if (S.missao.p < m.passos.length) { sfx('good'); save(); await say('Missão ' + S.missao.p + '/' + m.passos.length + '. ' + (passoAtual().espera ? '' : 'Agora: ') + passoAtual().dica); return; }
  const nova = !S.missoes[m.id]; S.missoes[m.id] = (S.missoes[m.id] || 0) + 1; S.missao = null; marcar('missao'); contarGente(m.de, 3); const n = nova ? 6 : 2; S.stars += n; sfx('grow'); burst('star', 14, 120, 50);
  await playMelody([523, 659, 784, 1047], .14); await say('Missão cumprida: ' + m.nome + '! A Lilívia ganhou ' + n + ' estrelinhas! ★');
  if (m.premio && darItem(m.premio)) await say('E um presente especial: ' + itemDe(m.premio).nome + '! Está na Lojinha, em "' + LOJA.find(l => l[0] === itemDe(m.premio).cat)[1] + '".');
  grant('missao'); if (Object.keys(S.missoes).length >= 5) grant('missao5'); if (MISSOES.every(x => S.missoes[x.id])) grant('missaotudo'); save();
}
// ao chegar num lugar: passo da missão e a reação do jeito dela
async function chegadaVida(id) {
  const p = passoAtual(); if (p && p.em === id && !p.espera) { try { await fazerPasso(); } catch (e) { limparTela(e); } await flushAch(); return; }
  const j = JEITOS[S.jeitoVisto]; if (j && j.de['v_' + id] && Math.random() < .5) { burst(j.ic, 3, place.lx, 60); await say(sortear('ch:' + S.jeitoVisto, j.chega)); }
}
async function missaoEmCasa() { const p = passoAtual(); if (p && p.em === 'casa') { await cena('casa', [], 190, fazerPasso); await flushAch(); } }
const missoesLivres = () => MISSOES.filter(m => !S.missoes[m.id] && ageM() >= (m.min || 0));
// de vez em quando alguém da família chama para uma missão
async function convidarMissao() {
  if (QS.has('meses') && !QS.has('missao')) return; if (S.missao || S.sick || S.dia < 2 || S.dia < (S.missaoDia || 0) || S.min < 480 || S.min > 960) return;
  const L = missoesLivres(); if (!L.length) return; const m = L[0]; S.missaoDia = S.dia + 2;
  sfx('good'); await say(m.oi, { who: m.de }); const i = await choose(['Vamos!', 'Agora não'], { cols: 1, prompt: 'Missão: ' + m.nome }); if (i === 0) await comecarMissao(m); else await say('Tudo bem! As missões ficam guardadas em MAIS > Missões.');
}
async function missoesMenu() {
  for (let sel = 0; ;) {
    const at = missaoAtual(), idade = m => m.min >= 24 ? (m.min / 12) + ' anos' : m.min + ' meses';
    const L = MISSOES.slice().sort((a, b) => (b === at) - (a === at) || (S.missoes[a.id] ? 1 : 0) - (S.missoes[b.id] ? 1 : 0));
    const i = sel = await choose(L.map(m => m === at ? '> ' + m.nome + ' (' + S.missao.p + '/' + m.passos.length + ')' : S.missoes[m.id] ? '★ ' + m.nome : ageM() < (m.min || 0) ? { t: m.nome + ': aos ' + idade(m), off: true } : m.nome).concat('Voltar'), { cols: 1, rows: 6, start: Math.max(0, sel), prompt: 'Missões: ' + Object.keys(S.missoes).length + ' de ' + MISSOES.length });
    if (i < 0 || i >= L.length) return; const m = L[i];
    if (m === at) {
      await say((passoAtual().espera ? '' : 'Agora: ') + passoAtual().dica); const r = await choose(['Ir agora', 'Desistir da missão', 'Voltar'], { cols: 1, prompt: m.nome });
      if (r === 0) { const em = passoAtual().em; if (passoAtual().espera) return; if (em === 'casa') await missaoEmCasa(); else if (em === 'rayssa' || destinosDeCarro().includes(em) || TOWN.pontos.some(q => q.id === em)) await carPasseio(em); return; }
      if (r === 1) { S.missao = null; save(); await say('Sem problema. Ela fica aqui para quando vocês quiserem.'); } continue;
    }
    if (at) { await say('Uma missão de cada vez! Terminem "' + at.nome + '" primeiro.'); continue; }
    await say(m.oi, { who: m.de }); if (await choose(['Vamos!', 'Agora não'], { cols: 1, prompt: S.missoes[m.id] ? 'Viver de novo?' : 'Começar esta missão?' }) === 0) { await comecarMissao(m); return; }
  }
}

// ---------- 3. o Livro da vida: uma página a cada aniversário ----------
const ATIVIDADE = { fase: 'ganhar medalhas', decorar: 'decorar o quarto', passeio: 'passear', historia: 'ouvir histórias', conversa: 'conversar', video: 'fazer videochamada', foto: 'tirar foto', violao: 'ouvir violão', bolhas: 'estourar bolhas', cosquinha: 'cosquinha', esconde: 'esconde-esconde', ritmo: 'brincar de ritmo', pega: 'pega-pega', brinquedo: 'brincar no quarto', bolo: 'enfeitar bolos', cozinha: 'cozinhar', danca: 'dançar', bola: 'jogar bola', pesca: 'pescar', fora: 'brincar lá fora', tummy: 'tummy time', contraste: 'ver os cartões', missao: 'cumprir missões', bicho: 'cuidar do bichinho', rua: 'fazer amigos na rua' };
const anoNovo = () => ({ n: {}, l: {}, g: {}, m0: Math.floor(ageM()) });
const paginaDe = () => { const a = S.ano; return { m: Math.floor(ageM()), j: S.jeitoVisto || null, a: maior(a.n), an: a.n[maior(a.n)] || 0, l: maior(a.l), q: maior(a.g), p: a.n.passeio || 0, h: a.n.historia || 0, f: a.n.foto || 0, w: Object.keys(S.missoes).length, bow: S.bow, hair: S.hair, dress: S.dress, cab: S.usa.cabeca || null, est: S.usa.estampa || null, d: +hojeDela(), b: S.bicho ? { esp: S.bicho.esp, pelo: S.bicho.pelo, cor: S.bicho.cor } : null }; };
async function escreverLivro(y) {
  S.livro[y] = paginaDe(); S.ano = anoNovo(); for (const j in S.jeito) S.jeito[j] = Math.round(S.jeito[j] * .6);   // o que é recente pesa mais
  save(); const at = S.livro[y]; await say('O Livro da vida ganhou uma página nova: ' + y + (y === 1 ? ' aninho' : ' anos') + '!'); await verPaginas([[y, at]]);
}
// desenha tudo com a idade, o vestido e o laço que ela tinha naquele ano
function naquele(p, fn) {
  const k = { age0: S.age0, dress: S.dress, bow: S.bow, hair: S.hair, nails: S.nails }, v = _prova; Object.assign(S, { age0: p.m, dress: p.dress, bow: p.bow, hair: p.hair, nails: null }); _prova = { cabeca: p.cab, estampa: p.est }; vestir();
  try { fn(); } finally { Object.assign(S, k); _prova = v; vestir(); }
}
const pagTitulo = y => y === 0 ? 'O COMEÇO DE TUDO' : y === 'agora' ? 'ESTE ANO, ATÉ AGORA' : 'QUANDO ELA FEZ ' + y + (y === 1 ? ' ANO' : ' ANOS');
function drawPagina(c, y, p) {
  const J = JEITOS[p.j], cor = J ? J.cor : '#e8607a', d = new Date(p.d);
  R(c, 0, 0, W, H, '#c8a27a'); R(c, 3, 3, 234, 154, '#fffaf0'); R(c, 3, 3, 234, 1, '#ffffff'); for (let i = 0; i < 17; i++) R(c, 97, 23 + i * 8, 134, 1, '#f3e8d4'); for (let i = 0; i < 9; i++) disc(c, 6, 12 + i * 17, 1, 1, '#d8c0a0');
  R(c, 3, 3, 234, 17, cor); Font.draw(c, pagTitulo(y), 12, 9, '#ffffff'); const ds = dataCurta(d) + '/' + d.getFullYear(); Font.draw(c, ds, 230 - Font.width(ds), 9, '#ffffff');
  // a foto do ano
  R(c, 13, 29, 78, 96, 'rgba(90,60,30,.18)'); R(c, 11, 27, 78, 96, '#ffffff'); R(c, 15, 31, 70, 74, '#bfe4f8'); disc(c, 74, 42, 6, 6, '#fff2b0'); disc(c, 30, 45, 9, 3, '#ffffff'); disc(c, 37, 42, 6, 3, '#ffffff'); R(c, 15, 88, 70, 17, '#8fd07a'); [[22, 95], [52, 100], [78, 94]].forEach(([a, b], i) => { R(c, a, b, 2, 2, ['#ff8ab4', '#f8d040', '#ffffff'][i]); });
  c.save(); c.beginPath(); c.rect(15, 31, 70, 74); c.clip(); naquele(p, () => { const st = curStage(); if (p.q && ID_DE[p.q]) retrato(c, ID_DE[p.q], 33, 103, 1.05, { wave: false, prop: null }); lili(c, p.q ? 64 : 50, 103, st < 2 ? 1.05 : [1, 1, 1.15, 1.2, 1.05, .98, 1.02, 1][st]); if (p.b && PELOS[p.b.pelo]) drawBicho(c, p.b, p.q ? 48 : 74, 104, 1, { vira: !p.q }); }); c.restore();
  R(c, 36, 23, 28, 8, 'rgba(248,216,120,.85)'); const leg = p.q && QUEM[p.q] ? 'Com ' + QUEM[p.q][0] + ' ' + QUEM[p.q][1] : 'Lilívia'; Font.wrap(leg, 74).slice(0, 1).forEach(l => Font.draw(c, l, 50 - (Font.width(l) >> 1), 110, '#5a4a5a'));
  let yy = 26; const linha = (a, b) => { Font.draw(c, a, 97, yy, cor); yy += 10; Font.wrap(b, 132).slice(0, 2).forEach(l => { Font.draw(c, l, 97, yy, '#303040'); yy += 10; }); yy += 4; };
  if (y === 0) { linha('Nome', 'Lilívia'); linha('Nasceu em', ds); linha('Família', 'Papaleco, Mamaleca e muita gente apaixonada'); linha('Primeiro presente', 'Um colo quentinho'); }
  else {
    linha('Jeito de ser', J ? J.n : 'Ainda descobrindo'); linha('O que mais fez', p.a ? ATIVIDADE[p.a][0].toUpperCase() + ATIVIDADE[p.a].slice(1) + ' (' + p.an + 'x)' : 'Crescer bastante'); linha('Lugar do coração', p.l && PLACE_NAMES[p.l] ? PLACE_NAMES[p.l].replace(/ \(.*/, '') : 'O colo de casa');
    Font.draw(c, 'No ano', 97, yy, cor); [['book', p.h], ['sun', p.p], ['star', p.f]].forEach(([ic, n], i) => { const x = 97 + i * 46; c.drawImage(ICON[ic], x, yy + 11); Font.draw(c, String(n), x + 11, yy + 12, '#303040'); }); Font.draw(c, 'livros, passeios, fotos', 97, yy + 22, '#8a8aa0');
  }
  R(c, 11, 129, 220, 1, cor); const fr = y === 0 ? 'E a família, que já era feliz, ficou completa.' : J ? (p.m < 30 ? J.livroB : J.livro) : 'Um ano inteiro de primeiras vezes.'; Font.wrap(fr, 214).slice(0, 2).forEach((l, i) => Font.draw(c, l, 13, 134 + i * 10, '#8a5a6a'));
}
const paginasDoLivro = () => [[0, { m: 0, bow: 'verde', hair: 'pig', dress: 'verde', d: +NASCEU, q: null }]].concat(Object.keys(S.livro).map(Number).sort((a, b) => a - b).map(y => [y, S.livro[y]]), [['agora', paginaDe()]]);
async function entregarImagem(tela, nome, compartilhar) {
  await wait(250);   // espera o dedo sair da tela: o celular exige isso para compartilhar
  const blob = await new Promise(r => tela.toBlob(r, 'image/png')), arq = new File([blob], nome, { type: 'image/png' });
  if (compartilhar && navigator.canShare && navigator.canShare({ files: [arq] })) { try { await navigator.share({ files: [arq] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  await say('Imagem salva nos downloads do celular!');
}
function telaDoLivro(L) {
  const col = L.length > 1 ? 2 : 1, K = L.length > 1 ? 3 : 4, lin = Math.ceil(L.length / col), t = document.createElement('canvas'); t.width = W * K * col; t.height = H * K * lin; const f = t.getContext('2d'); f.imageSmoothingEnabled = false; f.fillStyle = '#c8a27a'; f.fillRect(0, 0, t.width, t.height);
  L.forEach(([y, p], i) => { f.save(); f.scale(K, K); f.translate((i % col) * W, Math.floor(i / col) * H); drawPagina(f, y, p); f.restore(); }); return t;
}
async function verPaginas(L, ini = 0) {
  let pg = ini;
  try {
    for (; ;) {
      tapHandler = x => press(x < 70 ? 'left' : x > 170 ? 'right' : 'a');
      overlay = c => { R(c, 0, -EX, W, EX + H, '#c8a27a'); drawPagina(c, L[pg][0], L[pg][1]); const d = (L.length > 1 ? '< ' + (pg + 1) + '/' + L.length + ' >  ' : '') + 'A: guardar'; Font.draw(c, d, 230 - Font.width(d), 146, '#a08a70'); };
      const k = await nextPress(); if (k === 'b') break; sfx('ok');
      if (k === 'right') { if (pg === L.length - 1 && L.length === 1) break; pg = Math.min(L.length - 1, pg + 1); } if (k === 'left') { if (L.length === 1) break; pg = Math.max(0, pg - 1); }
      if (k === 'a') {
        const ops = ['Compartilhar esta página', 'Salvar esta página'].concat(L.length > 2 ? ['Salvar o livro inteiro'] : [], ['Voltar ao livro', 'Fechar']), i = await choose(ops, { cols: 1, rows: Math.min(5, ops.length), prompt: 'Livro da vida' }), o = ops[i];
        if (o === 'Fechar') break; if (i < 0 || o === 'Voltar ao livro') continue;
        const tudo = o === 'Salvar o livro inteiro'; await entregarImagem(telaDoLivro(tudo ? L.filter(x => x[0] !== 'agora' || L.length < 3) : [L[pg]]), 'livro-da-lilivia' + (tudo ? '' : '-' + L[pg][0]) + '.png', !i); grant('livro_vida');
      }
    }
  } finally { overlay = null; tapHandler = null; sfx('back'); }
}
async function livroDaVida() { const L = paginasDoLivro(); await verPaginas(L, L.length > 2 ? L.length - 2 : 0); }

// ---------- profissões novas, que combinam com cada jeito ----------
Object.assign(JOBS, { artista: { name: 'Artista', col: '#c05ab0', colD: '#9a4090' }, atleta: { name: 'Atleta', col: '#f2c230', colD: '#c8981c' }, biologa: { name: 'Bióloga', col: '#8a9a5a', colD: '#6a7a40' } });
Object.assign(TRABALHOS, {
  artista: [['A tinta azul acabou no meio do mural.', 'Misturar outro tom', 'Nasceu um azul que ninguém tinha visto. Virou a marca do mural!', 'Deixar pela metade', 'Pintar com molho', 'O mural ficou com cheiro de lanche. Melhor planejar a tinta.'], ['Uma criança rabiscou o seu quadro.', 'Pintar junto com ela', 'O quadro a quatro mãos foi o mais visitado da exposição!', 'Expulsar a criança', 'Chorar no banheiro', 'O clima ficou pesado. Arte também é convite.'], ['O microfone falhou no show.', 'Cantar com a plateia', 'Todo mundo cantou junto, e foi o melhor momento da noite.', 'Ir embora', 'Fingir que canta', 'A plateia percebeu e ficou sem entender.'], ['Pediram para você copiar o desenho de outra pessoa.', 'Criar um original', 'O seu desenho ganhou o coração do cliente.', 'Copiar escondido', 'Trocar só a cor', 'A pessoa reconheceu na hora. Que vergonha!']],
  atleta: [['Você acordou com dor no joelho.', 'Avisar a treinadora', 'Um dia de descanso, e você voltou mais forte.', 'Treinar dobrado', 'Esconder a dor', 'A dor piorou. O corpo avisa, e a gente escuta.'], ['Uma colega caiu na largada.', 'Parar e ajudar', 'O estádio inteiro aplaudiu de pé.', 'Pular por cima', 'Aproveitar para ganhar', 'Você chegou primeiro, mas ninguém bateu palma.'], ['A final é amanhã cedo.', 'Jantar leve e dormir', 'Acordou voando! Melhor marca do ano.', 'Ver filme até tarde', 'Comer dez coxinhas', 'As pernas pesaram na hora H.'], ['O juiz errou a seu favor.', 'Contar a verdade', 'Você perdeu o ponto e ganhou o respeito de todo mundo.', 'Comemorar rapidinho', 'Piscar para o juiz', 'O vídeo mostrou tudo. Que chato!']],
  biologa: [['Um filhote de capivara apareceu sozinho.', 'Observar de longe', 'A mãe voltou em dez minutos e levou o filhote!', 'Levar para casa', 'Dar pão de queijo', 'Bicho do mato precisa do mato. Ainda bem que a mãe esperou.'], ['Tem lixo na beira do lago.', 'Chamar um mutirão', 'Trinta pessoas, vinte sacos e um lago brilhando.', 'Fingir que não viu', 'Empurrar com o pé', 'O lixo foi parar na água. Vamos limpar juntos?'], ['Uma flor rara nasceu na trilha.', 'Cercar e fotografar', 'A foto saiu na revista, e a flor continua lá.', 'Arrancar para guardar', 'Pisar sem querer', 'Ela era a única. Melhor olhar com os olhos.'], ['O peixe do pesqueiro mudou de cor.', 'Testar a água', 'Faltava oxigênio. Você salvou o lago do Voinho!', 'Pintar o peixe', 'Chamar de mágica', 'O problema continuou. Ciência é investigar.']]
});
// novos marcos
ACH.push(...Object.keys(JEITOS).map(j => ['j_' + j, 'Jeito de ser: ' + JEITOS[j].n.toLowerCase()]), ['missao', 'Primeira missão da família'], ['missao5', 'Cinco missões cumpridas'], ['missaotudo', 'Todas as missões cumpridas'], ['livro_vida', 'Guardou o Livro da vida']);
