'use strict';
// ===== Conversas, amizade, desejo do dia, videochamada, fotos e trabalho =====

// ---------- sorteio sem repetição: só volta a sair depois que todas as outras saíram ----------
function sortear(chave, lista, vale) {
  const pode = i => i < lista.length && (!vale || vale(lista[i])), g = S.sac[chave] || (S.sac[chave] = { r: [], u: -1 });
  let k = g.r.findIndex(pode);
  if (k < 0) {
    g.r = lista.map((_, i) => i);
    for (let i = g.r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [g.r[i], g.r[j]] = [g.r[j], g.r[i]]; }
    const ok = g.r.filter(pode); if (!ok.length) return lista[0];
    if (ok.length > 1 && ok[0] === g.u) { g.r.splice(g.r.indexOf(ok[0]), 1); g.r.push(ok[0]); }   // nunca duas vezes seguidas
    k = g.r.findIndex(pode);
  }
  g.u = g.r.splice(k, 1)[0];
  return lista[g.u];
}
const COND = /^(?:(\d+)\+|-(\d+)|([dn])|(\d+)-(\d+))\|/;   // 12+ = dos 12 meses em diante; -12 = antes; 20-26 = entre um e outro; d/n = dia/noite
const valeAgora = l => { const m = COND.exec(l); if (!m) return true; if (m[1]) return ageM() >= +m[1]; if (m[2]) return ageM() < +m[2]; if (m[4]) return ageM() >= +m[4] && ageM() < +m[5]; return m[3] === 'n' ? isNight() : !isNight(); };
// {o} = "o Tio Bruno", {O} no começo da frase, {do}; "texto|texto" = masculino|feminino
function comNome(t, who) {
  const q = QUEM[who] || ['a', 'família']; const [m, f] = t.split('|'); t = f && q[0] === 'a' ? f : m;
  return t.replace(/\{O\}/g, q[0].toUpperCase() + ' ' + q[1]).replace(/\{o\}/g, q[0] + ' ' + q[1]).replace(/\{do\}/g, 'd' + q[0] + ' ' + q[1]).replace(/\{n\}/g, q[0].toUpperCase() + ' ' + q[1]);
}
// frases fixas do jogo ganham outras versões
function variar(t) { const v = VARIACOES[t]; return v ? sortear('v:' + t.slice(0, 24), [t].concat(v)) : t; }
const PET = who => who === 'LESSI' || who === 'LAIKA';
// a mesma ação de novo não repete o mesmo texto
function falaDaAcao(a, who, tipo) {
  const orig = a[1].split('|'), k = who + '|' + a[0], n = S.vez[k] = (S.vez[k] || 0) + 1;
  if (n <= orig.length) return orig[n - 1];
  if (!QUEM[who] || n % 5 === 0) return sortear('o:' + k, orig);
  if (PET(who)) return falaDe(who);
  return comNome(sortear('n:' + tipo, DE_NOVO[tipo] || DE_NOVO.B), who);
}

// ---------- quem é quem ----------
const ID_DE = {}; Object.keys(PEOPLE).forEach(id => { ID_DE[(PEOPLE[id].nm || '').toUpperCase()] = id; }); ID_DE['PEDRINHO'] = 'pedro';
const chaveDe = p => p.t === 'Pedrinho' || p.who === 'PEDRO' ? 'PEDRINHO' : p.who;
const idadeDoAmigo = who => { const m = PEER_MODEL[ID_DE[who]]; return m ? ageM() + m.dage : null; };
const FALAS_JOVEM = `E aí, Lili! Sabia que a gente se conhece desde bebê?
Achei uma foto nossa de fralda. Vou guardar como chantagem!
Lembra quando a gente brigava pelo mesmo balde de areia?
Hoje a aula foi comprida, mas pensei: depois tem a Lili!
Bora pedalar mais tarde? Quem chegar por último paga o açaí.
Fiz uma playlist nova e coloquei aquela música que você gosta.
Crescer é estranho. Ainda bem que a gente cresce junto.
Me ajuda com um conselho? Você sempre fala a coisa certa.
Nossos pais já estão combinando churrasco de novo. Adoro!
Se um dia eu ficar famoso, você entra de graça!|Se um dia eu ficar famosa, você entra de graça!
Vi um bebê engatinhando no parque e lembrei da nossa turma.
Você mudou muita coisa, mas a sua risada é a mesma.
Vamos marcar de não marcar nada? Só ficar conversando.
Aprendi a cozinhar um prato! É macarrão. Mas é um prato!
Amigo de infância é igual irmão que a gente escolheu.|Amiga de infância é igual irmã que a gente escolheu.
Qual é o seu plano maluco dessa semana? Eu topo!`.split('\n');
function falaDe(who) {
  const m = idadeDoAmigo(who);
  if (m !== null && m < 20) return comNome(sortear('bb:' + who, FALAS_BB), who);
  if (m !== null && m >= 132) return comNome(sortear('jv:' + who, FALAS_JOVEM), who);
  // as próprias e as da fase dela; o que alguém acabou de dizer, outra pessoa não repete logo em seguida
  const lista = typeof falasDaIdade === 'function' ? falasDaIdade(who) : FALAS[who] || FALAS.PAPALECO;
  const ditas = S.ditas || (S.ditas = []);
  let t = sortear('f' + (typeof FASE_DE === 'function' ? FASE_DE(ageM()) : '') + ':' + who, lista, l => valeAgora(l) && !ditas.includes(l.slice(0, 28)));
  ditas.push(t.slice(0, 28)); if (ditas.length > 80) ditas.shift();
  return comNome(t.replace(COND, ''), who);
}
// retrato de qualquer pessoa, em qualquer tela
function retrato(c, id, x, y, k, extra) {
  const a = Object.assign({}, PEOPLE[id], extra), pm = PEER_MODEL[id], st = pm ? stageOf(Math.max(0, ageM() + pm.dage)) : 9;
  drawSized(c, x, y, k * (a.sz || 1), cc => {
    if (a.custom) desenhaBicho(a.custom)(cc, 0, 0, T);
    else if (st < 2) withLook(pm.pal || {}, () => (st ? drawCrawler : drawBaby)(cc, 0, 0, { stage: st, mood: 'happy', bow: pm.bow, suit: pm.suit, t: T }));
    else drawPerson(cc, 0, 0, Object.assign({ t: T, ph: x }, a, pm ? (st >= 6 ? { kid: false } : st >= 4 ? { kid: false, teen: true } : { kid: true }) : null));
  });
}

// ---------- conversar ----------
// [rótulo, jeito, o que a Lilívia faz (duas versões), pose]
const REACOES = [
  [['Sorrir', 'carinho', ['A Lilívia abriu um sorriso que parou o tempo.', 'Um sorrisinho de canto de boca, só para você.']], ['Segurar o dedo', 'carinho', ['A mãozinha fechou em volta do dedo e não soltou.', 'Que apertão forte para uma mão tão pequena!']], ['Se aninhar', 'carinho', ['Ela encaixou a cabecinha e suspirou.', 'Achou o cantinho perfeito do colo.']],
    ['Mexer os pés', 'riso', ['Os pezinhos pedalaram no ar, toda animada!', 'Chuta, chuta, chuta! A meia voou longe.']], ['Fazer biquinho', 'riso', ['Um biquinho tão engraçado que todo mundo imitou.', 'Biquinho para cá, biquinho para lá...']], ['Soltar um pum', 'riso', ['Prrr! Tão pequena e tão barulhenta!', 'Foi ela? Foi! E ainda fez cara de quem não sabe de nada.']],
    ['Olhar bem', 'papo', ['Ela olhou fundo, como se entendesse cada palavra.', 'Os olhinhos seguiram a voz, sem piscar.']], ['Levantar a mão', 'papo', ['Levantou a mãozinha, como quem pede a palavra.', 'A mãozinha subiu: ela tem uma opinião!']], ['Franzir a testa', 'papo', ['Franziu a testa, pensando muito no assunto.', 'Uma carinha séria de quem está analisando tudo.']]],
  [['Mandar beijo', 'carinho', ['Mandou um beijo que saiu com um pouco de baba. Valeu dois!', 'Smack! O beijo voou pela sala.']], ['Pedir colo', 'carinho', ['Os bracinhos esticaram: colo, agora!', 'Subiu no colo e tomou conta do lugar.']], ['Abraçar a perna', 'carinho', ['Agarrou a perna e não deixou mais ninguém andar.', 'Um abraço na altura do joelho. O melhor que existe!']],
    ['Bater palminhas', 'riso', ['Palminhas para tudo o que foi dito!', 'Clap, clap! Plateia animada.']], ['Esconder rosto', 'riso', ['Tapou os olhos: agora ninguém está vendo ela!', 'Cadê? Achou! E tapou de novo.']], ['Fazer careta', 'riso', ['Mostrou a língua e riu da própria careta.', 'Uma careta nova, com direito a barulhinho.']],
    ['Balbuciar', 'papo', ['"Ba-ba, da-dá, gu!" Um discurso completo.', '"Ma-ma-ma, tá!" Falou bonito e ninguém discordou.']], ['Apontar', 'papo', ['Apontou para a janela, para o teto e para o nariz.', 'O dedinho mostrou uma coisa muito importante. Era a lâmpada.']], ['Dar tchau', 'papo', ['Deu tchau e continuou ali, toda feliz.', 'Tchau, tchau! Ninguém foi embora, mas ficou lindo.']]],
  [['Abraçar', 'carinho', ['Um abraço de corpo inteiro, daqueles que quase derrubam.', 'Pulou no colo sem avisar!']], ['"Te amo!"', 'carinho', ['"Te amo daqui até a lua!", disse ela.', '"Te amo muitão!" E abriu os braços para mostrar o tamanho.']], ['Dar uma flor', 'carinho', ['Tirou uma florzinha do bolso, meio amassada e muito especial.', '"Achei para você!" Era uma folha. Era linda.']],
    ['Contar piada', 'riso', ['"Por que a galinha atravessou? Porque sim!" E caiu na risada.', '"Toc, toc!" "Quem é?" "Pum!" Ela riu por cinco minutos.']], ['Fazer cócegas', 'riso', ['Atacou com cosquinha e saiu correndo!', 'Os dedinhos acharam o ponto certo da risada.']], ['Imitar', 'riso', ['Imitou direitinho, com a voz e tudo!', 'Fez igualzinho. Todo mundo reconheceu na hora!']],
    ['"Por quê?"', 'papo', ['"Por quê?" E depois: "Mas por quê?" E mais um: "Por quê?"', '"Por que o céu não cai?" Ninguém esperava essa.']], ['Contar novidade', 'papo', ['Contou tudo: a joaninha, o tombo e o sonho com o dragão.', '"Sabia que eu sei pular?" E pulou, para provar.']], ['Mostrar desenho', 'papo', ['Mostrou um desenho: "Esse é você. Esse é o sol. Esse é um queijo."', 'O papel tinha a família inteira, e um dinossauro.']]],
  [['Abraçar', 'carinho', ['Um abraço demorado, sem precisar dizer nada.', 'Abraçou forte e encostou a cabeça no ombro.']], ['Agradecer', 'carinho', ['"Obrigada por estar sempre aqui." Simples assim.', '"Eu lembro de tudo o que você fez por mim, viu?"']], ['Elogiar', 'carinho', ['"Você está tão lindo hoje!"|"Você está tão linda hoje!"', '"Eu tenho muita sorte de ter você na minha vida."']],
    ['Fazer piada', 'riso', ['Soltou uma piada tão ruim que ficou ótima.', 'Contou um mico da semana e riu de si mesma.']], ['Lembrar um mico', 'riso', ['"Lembra daquela vez?" Pronto, ninguém parou mais de rir.', 'Desenterrou uma história antiga. Que vergonha! Que delícia!']], ['Tirar selfie', 'riso', ['Uma foto séria e dez fazendo careta.', 'Clique! Saiu todo mundo de olho fechado. Ficou perfeita.']],
    ['Pedir conselho', 'papo', ['Contou uma dúvida e ouviu com atenção.', '"O que você faria no meu lugar?"']], ['Contar um sonho', 'papo', ['Falou dos planos dela com os olhos brilhando.', 'Dividiu um sonho grande, daqueles de contar baixinho.']], ['Perguntar', 'papo', ['"Como era quando você tinha a minha idade?"', '"E você, como está de verdade?"']]]
];
const RESPOSTAS = {
  carinho: ['{O} derreteu inteirinho.|{O} derreteu inteirinha.', '{O} guardou esse momento no bolso do coração.', '{O} ficou sem palavras e respondeu com um abraço.', 'Os olhos {do} brilharam.', '{O} sussurrou: "Eu também amo você."', '{O} respirou fundo para esse minuto durar mais.', '{O} encheu a Lilívia de beijinhos.', 'Pronto: {o} já ganhou a semana.'],
  riso: ['{O} riu tanto que precisou enxugar os olhos.', 'A risada {do} encheu a sala.', '{O} tentou ficar sério... e não deu!|{O} tentou ficar séria... e não deu!', '{O} imitou de volta, e aí ninguém parou mais.', '"De novo, de novo!", pediu {o}.', '{O} segurou a barriga de tanto rir.', '{O} quase caiu da cadeira!', 'Virou piada interna entre {o} e a Lilívia.'],
  papo: ['{O} escutou até o fim, sem pressa nenhuma.', '{O} respondeu: "Que ideia mais interessante!"', '{O} balançou a cabeça, concordando com tudo.', '{O} puxou a cadeira para ouvir melhor.', '{O} ficou impressionado com tanta esperteza.|{O} ficou impressionada com tanta esperteza.', 'A conversa foi longe, e {o} adorou cada parte.', '{O} contou um pouco da própria história também.', '{O} disse: "Eu nunca tinha pensado nisso!"'],
  pet: ['{O} abanou o rabo sem parar.', '{O} deu uma lambida na mão da Lilívia.', '{O} rodou no lugar, de tanta alegria.', '{O} levantou as orelhinhas e chegou mais perto.', '{O} latiu baixinho, como quem concorda.', '{O} deitou do lado e ficou ali.']
};
const GOSTO_NOME = { carinho: 'carinho', riso: 'dar risada', papo: 'um bom papo' };
const NIVEIS = [2, 7, 14, 24, 36];   // pontos de cada coração
const coracoes = who => { const p = S.amigo[who] || 0; return NIVEIS.filter(n => p >= n).length; };
async function ganharAmizade(who, pts) {
  if (!QUEM[who]) return;
  contarGente(who, pts); const antes = coracoes(who); S.amigo[who] = (S.amigo[who] || 0) + pts;
  const n = coracoes(who); if (n <= antes) return;
  sfx('grow'); burst('heart', 8, mode === 'place' ? place.lx : 150, 60);
  await say(comNome('A amizade com {o} cresceu: ' + n + ' de 5 corações!', who));
  if (n === 3 && SEGREDOS[who]) { await say(PET(who) ? SEGREDOS[who] : '"' + SEGREDOS[who] + '"', { who }); }
  if (n === 5) { S.stars += 5; grant('melhor'); await say(comNome('Amizade completa! {O} e a Lilívia não se largam mais. Ganhou 5 estrelinhas! ★', who)); } else S.stars += 1;
  save();
}
async function conversar(p) {
  const who = chaveDe(p), m = ageM(), naVisita = mode === 'place' && place.actors.length;
  if (naVisita) comecarAnim('perto', p.who);
  await say(falaDe(who), { who });
  const lista = REACOES[m < 6 ? 0 : m < 18 ? 1 : m < 96 ? 2 : 3];
  const meu = m >= 12 && JEITOS[S.jeitoVisto] ? JEITOS[S.jeitoVisto].r : null;   // o jeito dela aparece nas respostas
  const op = ['carinho', 'riso', 'papo'].map(j => meu && meu[1] === j ? meu : pick(lista.filter(r => r[1] === j))).sort(() => Math.random() - 0.5);
  const i = await choose(op.map(r => r[0]), { cols: 1, rows: 3, prompt: 'E a Lilívia?' });
  if (i < 0) { place.anim = null; return; }
  const [, jeito, textos] = op[i], gosta = QUEM[who] && QUEM[who][2] === jeito;
  if (naVisita) { if (jeito === 'carinho') comecarAnim('abraco', p.who); else if (jeito === 'riso') { comecarAnim('careta', p.who); } place.hop = false; }
  burst(jeito === 'carinho' ? 'heart' : jeito === 'riso' ? 'star' : 'note', gosta ? 7 : 3, naVisita ? place.lx : 150, 66); sfx(gosta ? 'good' : 'heart');
  await say(comNome(sortear('r:' + op[i][0], textos), who));
  const propria = respostaPropria(who, jeito); if (propria) await say(propria + (gosta ? ' ★' : ''), { who }); else await say(comNome(sortear(PET(who) ? 'p:pet' : 'p:' + jeito, RESPOSTAS[PET(who) ? 'pet' : jeito]), who) + (gosta ? ' ★' : ''));
  if (gosta && !S.gosto[who]) { S.gosto[who] = 1; await say(comNome('Descoberta! O que {o} mais gosta é de ' + GOSTO_NOME[jeito] + '.', who)); }
  passar(5); add({ carinho: 10, diversao: 10 }); marcar('conversa'); grant('conversa');
  const hoje = S.amigoDia[who]; const vezes = hoje && hoje[0] === S.dia ? hoje[1] : 0; S.amigoDia[who] = [S.dia, vezes + 1];
  if (vezes < 4) await ganharAmizade(who, (vezes === 0 ? 2 : 1) + (gosta ? 1 : 0));
  place.anim = null;
}

// ---------- a família: amizade de cada um ----------
async function familiaScreen() {
  const L = Object.keys(QUEM), conh = who => (S.amigo[who] || 0) > 0; L.sort((a, b) => conh(b) - conh(a));
  const POR = 4, pags = Math.ceil(L.length / POR);
  tapHandler = x => press(x < 70 ? 'left' : x > 170 ? 'right' : 'b');
  await pageScreen((c, pg) => {
    R(c, 0, 0, W, H, '#f6ecdc'); box(c, 4, 4, 232, 152, { fill: '#fffaf0' }); Font.draw(c, 'NOSSA FAMÍLIA', 12, 11, '#303040');
    const n = L.filter(w => coracoes(w) >= 5).length, s = n + ' com amizade completa'; Font.draw(c, s, 228 - Font.width(s), 11, '#8a5a6a');
    L.slice(pg * POR, pg * POR + POR).forEach((who, i) => {
      const x = 8 + (i % 2) * 114, y = 23 + (i >> 1) * 59, h = coracoes(who); R(c, x, y, 110, 56, conh(who) ? '#fdeef2' : '#efeae0');
      if (conh(who)) retrato(c, ID_DE[who], x + 19, y + 52, 1.0, { wave: false }); else Font.draw(c, '?', x + 17, y + 24, '#b8b0a0');
      Font.draw(c, QUEM[who][1], x + 40, y + 6, conh(who) ? '#303040' : '#a0a0b0');
      for (let k = 0; k < 5; k++) { c.globalAlpha = k < h ? 1 : 0.2; c.drawImage(ICON.heart, x + 40 + k * 11, y + 19); } c.globalAlpha = 1;
      if (conh(who)) { Font.draw(c, S.gosto[who] ? 'Gosta de' : 'Do que', x + 40, y + 32, '#8a8aa0'); Font.draw(c, S.gosto[who] ? GOSTO_NOME[QUEM[who][2]] : 'gosta?', x + 40, y + 43, '#8a5a6a'); }
      else Font.draw(c, 'Vá visitar!', x + 40, y + 36, '#a0a0b0');
    });
    Font.draw(c, '< ' + (pg + 1) + '/' + pags + ' >   Setas: mais gente   B: voltar', 12, 145, '#6a6a88');
  }, pags);
  tapHandler = null;
}

// ---------- videochamada ----------
const LIGAR = ['VOINHA EDNA', 'VOINHO WANDINHO', 'BISA', 'VOVÓ SIL', 'VOVÔ IVO', 'MADRINHA NANÁ', 'TIO SILAS', 'PADRINHO JHOW', 'MADRINHA MARINA', 'TIA RAYSSA', 'TIO PHELIPE', 'TIO KADU', 'TIA CAROL', 'TIO PETROUS', 'TIA ESTELA', 'TITIA THAMIREZ', 'TIO BRUNO', 'TIA NANY', 'TIO MACIEL', 'TIA TÊ', 'TIO FÁBIO', 'TIA SIMONE', 'MAÍRA', 'MAIARA', 'TIO BINHO', 'TIA CARLA', 'TIO EDSON', 'TIA IRAÍDES', 'ISABELLA', 'EDINHO', 'NATHALIA', 'GUILHERME', 'TIA EDILENE', 'MIGUEL', 'RAFA', 'LELÊ'];
async function videochamada(who, ligaramPraCa) {
  const vovo = () => who === 'VOVÓ SIL';   // ela aparece de pertinho na tela
  if (typeof who !== 'string') {
    const i = await choose(['Surpresa!'].concat(LIGAR.map(w => QUEM[w][1]), ['Voltar']), { cols: 2, rows: 5, prompt: 'Ligar para quem?' });
    if (i < 0 || i > LIGAR.length) return;
    who = i ? LIGAR[i - 1] : sortear('ligar', LIGAR);
  }
  let toca = true; const cor = pick(['#cfe6f6', '#f6dce6', '#dcf0d4', '#f8ecc8', '#e4dcf6']);
  overlay = c => {
    const A = -EX;   // o celular da ligação ocupa a tela inteira, até o alto
    R(c, 0, A, W, EX + 112, '#241c4e'); R(c, 16, A + 2, 208, EX + 108, '#101018'); R(c, 20, A + 6, 200, EX + 100, toca ? '#2a3a5a' : cor);
    if (toca) { centro(c, ligaramPraCa ? QUEM[who][1] + ' está ligando...' : 'Chamando ' + QUEM[who][1] + '...', A + 14, '#ffffff'); c.save(); c.beginPath(); c.rect(20, A + 36, 200, EX + 70); c.clip(); retrato(c, ID_DE[who], 120, vovo() ? 176 : 118, (vovo() ? 3.4 : 1.8) + EX / 90); c.restore(); for (let i = 0; i < 3; i++) disc(c, 104 + i * 16, A + 30, 4, 4, ((T >> 4) % 3) === i ? '#5ad07a' : '#4a5a7a'); return; }
    R(c, 20, 92, 200, 14, 'rgba(0,0,0,.10)'); c.save(); c.beginPath(); c.rect(20, A + 6, 200, EX + 100); c.clip(); retrato(c, ID_DE[who], 106, vovo() ? 178 : 118, (vovo() ? 4 : 2.1) + EX / 70); c.restore();
    c.save(); c.translate(26, A); R(c, 158, 10, 32, 36, '#ffffff'); R(c, 159, 11, 30, 34, '#f8dce8'); c.save(); c.beginPath(); c.rect(159, 11, 30, 34); c.clip(); const st = curStage(), o = { stage: st, t: T, mood: 'happy', bow: S.bow, hair: S.hair };
    drawSized(c, 174, st < 2 ? 46 : 62, 1, cc => { if (st === 0) drawBaby(cc, 0, 0, o); else if (st === 1) drawCrawler(cc, 0, 0, o); else drawGirl(cc, 0, 0, o); }); c.restore();
    c.restore(); disc(c, 30, A + 14, 3, 3, (T >> 5) & 1 ? '#e84a4a' : '#8a2a2a');
  };
  overlay.cheia = true;   // a ligação ocupa a tela: sem as barrinhas por cima
  try {
    for (let k = 0; k < 2; k++) { tone(660, .15, 'triangle', .05); tone(880, .2, 'triangle', .05, .16); await wait(800); }
    toca = false; sfx('ok');
    if (!ligaramPraCa) await say(comNome(sortear('alo', ['Atendeu! {O} apareceu bem pertinho da câmera.', '{O} atendeu de cabeça para baixo e já virou o celular.', '"Alô, alô! Estão me vendo?" {O} acenou.', 'A tela acendeu, e {o} já estava sorrindo.', '{O} atendeu no primeiro toque!', 'Travou um pouquinho... pronto! Olha {o} aí!']), who));
    if (who === 'VOVÓ SIL') await falasDeVideoDaVovo();
    else if (BORDAO[who]) await say(BORDAO[who], { who });
    await conversar({ who });
    marcar('video'); grant('video');
    await say(comNome(sortear('fimalo', ['Beijo na tela, tchauzinho e... desligou. A saudade ficou menor.', '"Desliga você!" "Não, desliga você!" Foi assim por um tempinho.', '{O} mandou beijo até a imagem sumir.', 'A Lilívia tentou pegar {o} atrás do celular.', 'Antes de desligar, {o} pediu: "Vem me visitar!"']), who));
  } finally { overlay = null; }
}
// de vez em quando, alguém da família liga
async function alguemLigou() {
  if (S.dia < 2 || S.sick || S.min < 9.5 * 60 || S.min > 19.5 * 60 || (S.surpresa && S.surpresa === S.dia)) return;
  if (Math.random() > 0.22) return;
  S.surpresa = S.dia; const who = sortear('ligou', LIGAR);
  sfx('good'); const i = await choose(['Atender', 'Agora não'], { cols: 1, rows: 2, prompt: comNome('Trim, trim! É {o}!', who) });
  if (i === 0) await videochamada(who);
}

// ---------- foto de lembrança ----------
let semRelogio = false;
async function tirarFoto(altura) {
  const emCasa = mode === 'home', legenda = 'Lilívia, ' + ageLong(), onde = emCasa ? 'Em casa' : (PLACE_NAMES[place.bg] || 'Passeio').replace(/ \(.*/, '');
  await say(sortear('xis', ['Todo mundo olhando para cá... Xis!', 'Preparar... sorrir... e...', 'Um, dois, três... abacaxi!', 'Junta mais! Mais um pouquinho! Agora!', 'Olha o passarinho! Piu, piu!']));
  const foto = document.createElement('canvas'), K = 4, alt = altura || 112 + Math.min(EX, 30); foto.width = W * K; foto.height = (alt + 26) * K;
  if (emCasa) A = { pose: 'up', nopanel: true }; else place.anim = null;
  semRelogio = true; fx.length = 0; render(); const f = foto.getContext('2d'); f.imageSmoothingEnabled = false;
  f.fillStyle = '#fffaf0'; f.fillRect(0, 0, foto.width, foto.height); f.drawImage(cv, 0, EX + 112 - alt, W, alt, 6 * K, 6 * K, (W - 12) * K, (alt - 6) * K);
  f.scale(K, K); Font.draw(f, legenda, 8, alt + 4, '#303040'); Font.draw(f, onde, 8, alt + 14, '#8a5a6a'); const d = dataCurta(hojeDela()) + '/' + hojeDela().getFullYear(); Font.draw(f, d, 232 - Font.width(d), alt + 14, '#8a8aa0'); f.drawImage(ICON.heart, 224, alt + 3);
  semRelogio = false; A = {}; sfx('good');
  const t0 = T; overlay = c => {
    R(c, 0, -EX, W, EX + H, 'rgba(20,14,40,.82)'); const kk = Math.min(0.72, 100 / foto.height * 4) / 4; c.drawImage(foto, Math.round((W - foto.width * kk) / 2), 5, Math.round(foto.width * kk), Math.round(foto.height * kk));
    const b = 1 - (T - t0) / 18; if (b > 0) R(c, 0, -EX, W, EX + H, 'rgba(255,255,255,' + b.toFixed(2) + ')');
  };
  try {
    marcar('foto'); grant('foto'); S.fotos = (S.fotos || 0) + 1; add({ diversao: 6, carinho: 8 }); save();
    const i = await choose(['Compartilhar', 'Salvar no celular', 'Continuar'], { cols: 1, prompt: 'Que foto linda!' });
    if (i === 0 || i === 1) {
      await entregarImagem(foto, 'lilivia-' + diaReal(hojeDela()) + '-' + S.fotos + '.png', i === 0);
    }
  } finally { overlay = null; }
}

// ---------- desejo do dia ----------
const DESEJOS = [['passeio', 'passear'], ['conversa', 'conversar com alguém'], ['video', 'fazer uma videochamada'], ['foto', 'tirar uma foto'], ['bolhas', 'estourar bolhas'], ['cosquinha', 'cosquinha'], ['esconde', 'brincar de Cadê? Achou!'], ['ritmo', 'brincar de ritmo'], ['historia', 'ouvir uma história'], ['violao', 'ouvir o Papaleco no violão'],
  ['v_voinha', 'ver a Voinha'], ['v_bisavo', 'visitar a Bisa'], ['v_thamirez', 'ver a Titia Thamirez'], ['v_nany', 'ver a Tia Nany'], ['v_jhow', 'ver os padrinhos'], ['v_clube', 'ir ao clube'], ['v_rayssa', 'ir na casa do Benício'], ['v_academia', 'treinar com o Tio Petrous'], ['v_kadu', 'brincar com a Dudinha'], ['v_casapetrous', 'ir na casa da Tia Estela'], ['v_parque', 'ir ao parque'], ['v_tia_te', 'ver a Tia Tê'], ['v_bar', 'ver o Magal'], ['v_edilene', 'ver a Rafa e o Miguel'], ['v_distrib', 'ver o Tio Edson'], ['v_casaedson', 'brincar com a Isabella'], ['v_decor', 'ir na Iraídes Decor'], ['v_lago', 'ir pescar com o Voinho'], ['v_musica', 'ir à aula de música'], ['v_piscina', 'ir à natação']];
function desejoDeHoje() {
  if (!S.desejo || S.desejo.dia !== S.dia) { const v = conviteDeHoje(); S.desejo = { dia: S.dia, k: v.chave, t: v.resumo, ok: false, ja: feito(v.chave) }; }
  return S.desejo;
}
async function conferirDesejo() {
  const d = desejoDeHoje(); if (d.ok || feito(d.k) <= (d.ja || 0)) return;
  d.ok = true; S.stars += 3; add({ diversao: 20, carinho: 12 }); grant('desejo'); sfx('grow'); burst('star', 10, mode === 'place' ? place.lx : 150, 60);
  await say('Convite de hoje cumprido! A Lilívia ganhou 3 estrelinhas! ★'); save();
}

// ---------- roupa: cor do vestido ----------
const VESTIDOS = { verde: ['Verde', '#a9c9a0', '#bcd8b2', '#86aa80'], rosa: ['Rosa', '#f2a8c0', '#f8c2d4', '#d0809c'], azul: ['Azul', '#92bce4', '#aed0f0', '#6e98c4'], lilas: ['Lilás', '#c0aee6', '#d4c6f2', '#9a86c6'], amarelo: ['Amarelo', '#f4d878', '#fae6a0', '#d0b04c'], vermelho: ['Vermelho', '#e27078', '#ee9096', '#b84c56'] };
function vestir() { const v = VESTIDOS[(S && S.dress) || 'verde'] || VESTIDOS.verde; P.dress = v[1]; P.dressL = v[2]; P.dressD = v[3]; }

// ---------- falas do carro ----------
const CAR_SO_PEQUENA = /cadeirinha|espelhinho|chocalho|bocejo|ursinho|cadê|soninho|sonequinha|carrinho da família|palminhas|princesa|bonec/i, CAR_NAO_BEBE = /lanchinho|palminhas|quantas árvores|dando tchau pra ela|pipoqueiro|pãozinho|motor cantando/i;
function carFalas(n, id, volta) {
  const night = isNight(), m = ageM(), out = [], esp = volta ? CAR_VOLTA[id] : CAR_DEST[id];
  if (esp) { out.push(sortear((volta ? 'cv:' : 'cd:') + id, esp)); if (!volta && esp.length > 1) out.push(sortear('cd:' + id, esp)); }
  if (night) out.push(sortear('cn', CAR_NIGHT));
  const ft = falaDoCarro(), fd = festasDeHoje()[0]; if (fd && !volta) out.push(['MAMALECA', fd.oi + ' O passeio hoje é de festa!']); else if (ft && out.length < n) out.push(ft);
  const vale = f => !(night && CAR_DAY_ONLY.test(f[1])) && !(m >= 60 && CAR_SO_PEQUENA.test(f[1])) && !(m < 6 && CAR_NAO_BEBE.test(f[1]));
  while (out.length < n) out.push(sortear('cf', CAR_FALAS, vale));
  return out;
}

// ---------- trabalho: cada situação tem as próprias escolhas ----------
// [situação, escolha boa, o que acontece, escolha ruim, escolha ruim, o que acontece]
const TRABALHOS = {
  chef: [['O molho da mesa 5 ficou salgado demais.', 'Refazer o molho', 'O cliente esperou um pouquinho e raspou o prato!', 'Mandar assim mesmo', 'Pôr açúcar por cima', 'O prato voltou para a cozinha. Vamos provar antes de servir!'], ['O fornecedor de tomate atrasou.', 'Trocar o prato do dia', 'O prato improvisado virou o mais pedido!', 'Fechar o restaurante', 'Fingir que tem tomate', 'A fila reclamou. Um plano B ajudaria.'], ['Um cliente avisa que tem alergia a camarão.', 'Usar panela limpa', 'Cuidado de verdade! O cliente agradeceu na saída.', 'Só tirar o camarão', 'Dizer que não faz mal', 'Isso é perigoso! Alergia é coisa séria.'], ['A ajudante nova derrubou a bandeja.', 'Ajudar a limpar', 'Ela sorriu aliviada, e a cozinha voltou a andar.', 'Gritar com ela', 'Fingir que não viu', 'O clima pesou. Todo mundo erra no começo.']],
  confeiteira: [['A noiva quer um bolo mais alto do que a receita aguenta.', 'Desenhar outro modelo', 'Ela amou o desenho novo, e o bolo ficou firme!', 'Prometer e torcer', 'Fazer de isopor calada', 'O bolo tombou. Melhor explicar antes!'], ['O cliente tem alergia a nozes.', 'Conferir cada rótulo', 'Festa segura e todo mundo feliz.', 'Tirar as nozes de cima', 'Dizer que é pouquinho', 'Que susto! Até um pouquinho faz mal.'], ['Faltam 20 brigadeiros para a encomenda.', 'Avisar e fazer mais', 'Chegaram quentinhos, e a cliente elogiou.', 'Entregar faltando', 'Fazer bem pequenos', 'A cliente contou um por um. Ops!'], ['A Titia Thamirez pediu a sua receita secreta.', 'Trocar receitas', 'Agora existem dois doces novos na família!', 'Dar a receita errada', 'Sair correndo', 'Ela riu, mas ficou sentida.']],
  advogada: [['O cliente pede para esconder um documento.', 'Recusar e orientar', 'A Mamaleca ligou só para dizer que está orgulhosa.', 'Esconder na gaveta', 'Fingir que não viu', 'O juiz descobriu. A verdade sempre aparece.'], ['O acordo é justo, mas a outra parte está nervosa.', 'Propor uma pausa', 'Um cafezinho, uma conversa e acordo assinado!', 'Falar mais alto', 'Ir embora', 'Os ânimos esquentaram. Calma também convence.'], ['Você achou um erro no próprio parecer.', 'Corrigir e avisar', 'O cliente confiou ainda mais em você.', 'Torcer para ninguém ver', 'Pôr a culpa no café', 'Alguém viu. Assumir teria sido mais simples.'], ['Uma senhora não entende o contrato.', 'Explicar sem juridiquês', 'Ela saiu tranquila e deixou um bolo na recepção!', 'Mandar assinar logo', 'Ler bem rápido', 'Ela foi embora com mais dúvida ainda.']],
  professora: [['Um aluno não entendeu, e a turma está agitada.', 'Virar uma brincadeira', 'A turma inteira aprendeu, e ele levantou a mão!', 'Seguir a aula', 'Mandar decorar', 'Ele ficou para trás. Vamos tentar outro jeito.'], ['Dois alunos brigaram no recreio.', 'Ouvir os dois lados', 'Eles fizeram as pazes e dividiram o lanche.', 'Castigar os dois', 'Escolher um culpado', 'Um deles chorou, porque não teve como explicar.'], ['A prova ficou longa demais.', 'Tirar duas questões', 'Todo mundo terminou no tempo certo.', 'Deixar assim', 'Mandar correr', 'Metade da turma não terminou.'], ['Uma aluna nova está sozinha.', 'Formar uma dupla', 'No fim do dia, ela já tinha três amigas.', 'Esperar passar', 'Apresentar em voz alta', 'Ela ficou com mais vergonha ainda.']],
  medica: [['A fila está grande e chegou alguém com muita dor.', 'Atender a dor primeiro', 'Era urgente mesmo. Ainda bem que você viu!', 'Seguir a senha', 'Pedir para voltar', 'A situação piorou. Urgência passa na frente.'], ['O exame veio com resultado duvidoso.', 'Repetir o exame', 'Era só um engano do aparelho. Que alívio!', 'Chutar o resultado', 'Esconder a dúvida', 'Na dúvida, o melhor é conferir.'], ['Um menino tem medo da vacina.', 'Vacinar o urso antes', 'O urso foi corajoso, e o menino também!', 'Dizer que não dói', 'Segurar à força', 'Ele saiu assustado. Acolher ajuda mais.'], ['Você está cansada depois do plantão.', 'Passar o caso e dormir', 'A Lelê assumiu, e você acordou novinha.', 'Tomar oito cafés', 'Atender dormindo', 'Quem cuida também precisa descansar.']],
  psicologa: [['Uma paciente conta algo muito difícil.', 'Escutar com calma', 'Ela respirou fundo: "Obrigada por me ouvir."', 'Mudar de assunto', 'Dar um sermão', 'Ela se fechou. Escutar já é cuidar.'], ['Um amigo pede para você atender a esposa dele.', 'Indicar uma colega', 'O Papaleco aprovou: ética em primeiro lugar!', 'Aceitar o pedido', 'Atender escondido', 'Ficou confuso para todo mundo.'], ['Perguntam o que um paciente contou.', 'Guardar o sigilo', 'Segredo de consultório fica no consultório.', 'Contar só um pouco', 'Contar sem dizer o nome', 'A confiança se quebrou. Sigilo é sigilo.'], ['Uma criança não quer falar.', 'Desenhar junto com ela', 'O desenho contou tudo o que faltava.', 'Insistir na pergunta', 'Encerrar a sessão', 'Ela ficou mais quietinha ainda.']],
  comerciante: [['O produto mais vendido está acabando.', 'Encomendar hoje', 'Chegou bem a tempo. O Tio Edson aplaudiu!', 'Esperar acabar', 'Esconder o último', 'Os clientes foram embora de mãos vazias.'], ['Um cliente reclama do atendimento.', 'Ouvir e resolver', 'Ele voltou no dia seguinte e trouxe um amigo.', 'Discutir com ele', 'Rir da reclamação', 'Ele nunca mais voltou.'], ['Você deu troco a menos sem querer.', 'Correr e devolver', 'O cliente contou para o bairro todo!', 'Deixar para lá', 'Guardar na gaveta', 'O cliente percebeu. Honestidade vale mais.'], ['Choveu, e a loja está vazia.', 'Ligar para os clientes', 'A chuva passou, e três pessoas já vieram!', 'Dormir no balcão', 'Fechar mais cedo', 'Dia parado também é dia de cuidar da loja.']]
};
async function trabalhar() {
  if (!S.job) { if (!(await escolherProfissao())) return; }
  if (S.needs.sono < 25 || S.needs.fome < 25) { await say('Ela está cansada ou com fome demais para trabalhar com atenção. Cuide dela primeiro!'); return; }
  const j = JOBS[S.job], nome = j.name.toLowerCase(); S.turnos = S.turnos || {}; const t = S.turnos[S.job] = (S.turnos[S.job] || 0) + 1;
  await fadeTo(1); place.bg = 'casa'; place.actors = []; place.hideLili = false; place.working = true; place.anim = null; place.lx = 120; mode = 'place'; await fadeTo(0);
  await say(t === 1 ? 'Primeiro dia de trabalho como ' + nome + '! Que frio na barriga!' : sortear('turno', ['Mais um dia como ' + nome + '. Café tomado, crachá no peito!', 'Turno número ' + t + ' como ' + nome + '. Já está ficando craque!', 'Bom dia, equipe! A Lilívia chegou cheia de energia.', 'A agenda está cheia hoje. Vamos lá!']));
  let ok = 0;
  for (let r = 0; r < 3; r++) {
    const s = sortear('tb:' + S.job, TRABALHOS[S.job]); await say(s[0]);
    const op = [[s[1], 1], [s[3], 0], [s[4], 0]].sort(() => Math.random() - 0.5), i = await choose(op.map(x => x[0]), { cols: 1, cancel: false, prompt: 'O que a Lilívia faz?' });
    if (op[i][1]) { ok++; sfx('good'); burst('star', 4, 120, 60); await say(s[2]); } else { sfx('miss'); await say(s[5]); }
  }
  const hits = await timing({ theme: S.job === 'chef' || S.job === 'confeiteira' ? 'bolo' : 'danca', title: 'FIM DO EXPEDIENTE', rounds: 4 });
  const voc = combina(S.job), pay = 5 + ok * 4 + hits * 2 + (voc ? 5 : 0); S.coins = (S.coins || 0) + pay; S.stars += Math.floor(pay / 5);
  passar(240); add({ sono: -14, fome: -14, diversao: -6, carinho: 4 }); grant('trabalho'); if (S.coins >= 20) grant('salario');
  place.working = false; await say('Fim do turno! ' + ok + ' de 3 boas decisões. Ganhou ' + pay + ' moedas (total ' + S.coins + ').' + (voc ? ' Essa profissão é a cara dela!' : ''));
  await fadeTo(1); mode = 'home'; await fadeTo(0);
}
ACH.push(['loja', 'Primeira compra na Lojinha'], ['b_piano', 'Pianista'], ['b_foguete', 'Astronauta'], ['b_cavalo', 'Pocotó até o castelo'], ['b_piscina', 'Mergulho nas bolinhas'], ['t_chuva', 'Dia de chuva'], ['t_frio', 'Dia de cobertinha'], ['t_arcoiris', 'Viu o arco-íris'], ['achuva', 'A CHUVA! do Biso'], ['festa', 'Primeira data especial'], ['f_natal', 'Natal em família'], ['f_anonovo', 'Virada de ano'], ['f_junina', 'Arraiá da Lilívia'], ['f_niver', 'Aniversário de quem ama'], ['backup', 'Progresso bem guardado'], ['rayssa', 'Estrela da Tia Rayssa'], ['phelipe', 'Gol com o Tio Phelipe'], ['petrous', 'Treino com o Tio Petrous'], ['estela', 'Circuito da Tia Estela'], ['elefantes', 'Levantou dois elefantes'], ['pietro', 'Conheceu o Pietro'], ['vitamina', 'Vitamina campeã'], ['iraides', 'Amiga da Tia Iraídes'], ['isabela', 'Prima da Isabella'], ['decoradora', 'Decoradora mirim'], ['vitrine', 'Vitrine da Lilívia'], ['decor', 'Cliente da Iraídes Decor'], ['charadas', 'Rainha das charadas'], ['vet', 'Doutora dos bichinhos'], ['antonelinha', 'Conheceu a Antonela'], ['luta', 'Campeã do tatame'], ['dudinha', 'Amiga da Dudinha'], ['kadu', 'Turma do Tio KaDu'], ['carol', 'Desfile da Tia Carol'], ['torre', 'Torre de 10 blocos'], ['arvore', 'Árvore enfeitada'], ['boloLindo', 'Confeiteira de bolos'], ['conversa', 'Primeira conversa'], ['melhor', 'Amizade completa'], ['desejo', 'Desejo realizado'], ['foto', 'Primeira foto'], ['video', 'Videochamada em família']);
