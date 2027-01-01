'use strict';
// ===== O comércio de cada cidade: padaria, posto, loja de roupas e loja de instrumentos (e o Bar do Avião) =====
// cada cidade tem o seu dono, o seu jeito de falar, o que vende e a fachada. As posições no mapa estão em cidade.js

// ---------- o tanque do carro: nunca acaba, mas quase vazio o carro anda devagar ----------
const tanque = () => (S && S.tanque !== undefined ? S.tanque : 100);
const lento = () => tanque() <= 10 || S && S.quebrado ? .45 : 1;
// o pneu vai gastando junto com a gasolina; calibrar no posto deixa ele em dia
const pneu = () => (S && S.pneu !== undefined ? S.pneu : 100);
// de vez em quando, depois de umas viagens, o carro quebra e precisa da oficina
function gastarTanque(n) { if (!S) return; S.tanque = Math.max(0, tanque() - n); S.pneu = Math.max(0, pneu() - n * .7); if (!S.quebrado && (S.rodou = (S.rodou || 0) + 1) > 6 && Math.random() < .2) { S.quebrado = true; S.rodou = 0; } }

// ---------- os gestos das lojas ----------
const somDaLoja = (quem, notas, tipo, fala) => async () => {
  notas.forEach(([f, t]) => { tone(f, .28, tipo, .06, t); });
  burst('note', 7, place.lx, 50); sfx('good'); add({ diversao: 16, carinho: 7 }); marcar('brinquedo'); await say(fala, { who: quem });
}
const abastecendo = (quem, fala) => async () => {
  if (tanque() >= 96) { await say('O tanque já está cheio. Volte quando o ponteiro descer!', { who: quem }); return; }
  await cenaAbastecendo(quem);
  sfx('good'); burst('star', 5, 120, 30); add({ carinho: 4 }); save(); await say(fala, { who: quem });
}
// a hora de abastecer aparece: o carro na bomba, a mangueira no tanque, o frentista segurando o bico e o ponteiro subindo
async function cenaAbastecendo(quem) {
  const frentista = place.actors.find(a => a.nm === quem), ini = tanque(), t0 = T, O = '#24243a';
  await rodada(c => {
    R(c, 0, 0, 240, 112, isNight() ? '#2a2c5a' : '#bfe4f8'); R(c, 0, 84, 240, 28, '#8a8e9a'); R(c, 0, 84, 240, 2, '#c8ccd4');
    R(c, 0, 6, 240, 7, '#f4f4f8'); R(c, 0, 13, 240, 3, '#a8543c'); R(c, 220, 16, 4, 68, '#b8bcc8');   // a cobertura do posto
    // a bomba, com os litros correndo
    R(c, 170, 38, 30, 50, O); R(c, 171, 39, 28, 48, '#e84a4a'); R(c, 175, 44, 20, 13, '#e8f8ff'); const litros = ((tanque() - ini) * .45).toFixed(1); Font.draw(c, litros, 185 - (Font.width(litros) >> 1), 47, O); R(c, 178, 62, 14, 3, '#f4f4f8');
    // o carro de lado, grandão
    c.save(); c.translate(72, 92); c.scale(3, 3); drawCarrinho(c, 0, 0, 'lado'); c.restore();
    if (frentista) { c.save(); c.translate(146, 96); c.scale(1.3, 1.3); drawPerson(c, 0, 0, Object.assign({}, frentista, { t: T, wave: false })); c.restore(); }
    // a mangueira: sai da bomba, faz a barriga e entra na tampa do tanque
    const bx = 106, by = 72;
    for (let i = 0; i <= 40; i++) { const u = i / 40, x = (1 - u) * (1 - u) * 171 + 2 * u * (1 - u) * 140 + u * u * (bx + 8), y = (1 - u) * (1 - u) * 68 + 2 * u * (1 - u) * 108 + u * u * by; R(c, x - 1, y - 1, 3, 3, O); }
    R(c, bx - 2, by - 3, 12, 5, O); R(c, bx - 1, by - 2, 10, 3, '#c8ccd8'); disc(c, bx - 2, by - 1, 3, 3, O);
    if (tanque() < 100) for (let i = 0; i < 3; i++) { const q = ((T - t0) / 12 + i / 3) % 1; R(c, bx - 6 - q * 4, by - 2 + q * 8, 2, 2, '#f8c830'); }
    // o ponteiro do tanque
    R(c, 58, 20, 124, 16, O); R(c, 59, 21, 122, 14, '#fffaf0'); Font.draw(c, 'TANQUE', 63, 25, O); R(c, 108, 25, 68, 6, '#c8c4b0'); R(c, 108, 25, Math.round(68 * tanque() / 100), 6, '#3aa85a');
  }, async () => {
    await wait(500);
    while (tanque() < 100) { S.tanque = Math.min(100, tanque() + 3); tone(220 + tanque() * 3, .08, 'square', .03); await wait(110); }
    await wait(700);
  });
}
// calibrar é um joguinho: o pneu chega murcho (ou cheio demais) e é preciso deixar o ponteiro no verde
const calibrando = quem => async () => {
  let psi = pick([20, 22, 24, 40, 42]), msg = '', pronto = false, largou = false; const O = '#24243a';
  await rodada(c => {
    R(c, 0, 0, 240, 112, isNight() ? '#2a2c5a' : '#bfe4f8'); R(c, 0, 90, 240, 22, '#8a8e9a'); R(c, 0, 90, 240, 2, '#c8ccd4');
    Font.draw(c, 'CALIBRAR O PNEU', 8, 6, isNight() ? '#fffaf0' : '#a04a6a');
    // o pneu: murcho ele senta no chão e estufa dos lados; cheio demais fica redondo e durinho
    const falta = Math.max(0, 30 - psi), rx = 30 + Math.round(falta / 2), ry = 30 - Math.round(falta * .7), cx = 58, cy = 90 - ry;
    disc(c, cx, cy, rx, ry, O); disc(c, cx, cy, rx - 3, ry - 3, '#3a3a48'); disc(c, cx, cy - (falta >> 2), 15, Math.min(15, ry - 7), '#c8ccd8'); disc(c, cx, cy - (falta >> 2), 5, 4, '#8a90a0');
    [[-9, 0], [9, 0], [0, -8], [0, 8]].forEach(([a, b]) => R(c, cx + a - 1, cy - (falta >> 2) + b - 1, 3, 3, '#5a6070'));
    // a mangueira do ar, presa no bico
    for (let i = 0; i <= 30; i++) { const u = i / 30; R(c, cx + 8 + u * 110, cy + 10 + Math.sin(u * 3.14) * 22 - u * (cy - 44), 3, 3, '#2a6ab8'); }
    // o marcador
    const verde = psi >= 30 && psi <= 34, px = n => 106 + Math.round((n - 16) * 4);
    R(c, 100, 22, 132, 58, O); R(c, 101, 23, 130, 56, '#fffaf0');
    const num = psi + ' LIBRAS'; Font.draw(c, num, 166 - (Font.width(num) >> 1), 28, verde ? '#1a7a3a' : '#c83040');
    R(c, px(16), 42, px(44) - px(16), 8, '#e8a0a0'); R(c, px(30), 42, px(34) - px(30) + 1, 8, '#3aa85a');
    R(c, px(psi) - 1, 39, 3, 14, O); R(c, px(psi) - 3, 53, 7, 3, O);
    for (let i = 0; i < 4; i++) { R(c, 109 - i, 61 + i, 1 + i * 2, 1, '#5a3a6a'); R(c, 171 - i, 64 - i, 1 + i * 2, 1, '#5a3a6a'); } Font.draw(c, 'enche', 116, 60, '#5a3a6a'); Font.draw(c, 'esvazia', 178, 60, '#5a3a6a'); Font.draw(c, 'A: pronto', 106, 70, '#5a3a6a');
    if (msg) { const w = Font.width(msg) + 8; R(c, 120 - (w >> 1), 96, w, 13, O); Font.draw(c, msg, 124 - (w >> 1), 99, '#fffaf0'); }
  }, async () => {
    while (!pronto) {
      const k = await nextPress();
      if (k === 'up' || k === 'right') { psi = Math.min(44, psi + 2); msg = 'Tchiiiii!'; tone(300 + psi * 8, .15, 'sawtooth', .03); }
      else if (k === 'down' || k === 'left') { psi = Math.max(16, psi - 2); msg = 'Pssss...'; tone(900 - psi * 8, .15, 'sawtooth', .03); }
      else if (k === 'b') { largou = true; break; }
      else if (k === 'a') { if (psi >= 30 && psi <= 34) pronto = true; else msg = psi < 30 ? 'Ainda está murcho!' : 'Está cheio demais!'; }
    }
    if (pronto) { msg = 'Calibrado!'; sfx('good'); burst('star', 5, 58, 40); await wait(900); }
  });
  if (largou) return;
  S.pneu = 100; add({ diversao: 10, carinho: 6 }); save(); await say('Pneu no ponto! Ela imitou o barulho do ar: tchiiii!', { who: quem });
};
const escala = (base, passos, cada = .16) => passos.map((p, i) => [base * Math.pow(2, p / 12), i * cada]);

// ---------- as lojas ----------
const gente = (nm, o) => Object.assign({ skin: '#e2b08c', hair: '#2a1a16', style: 'short', top: '#8a98a8', bottom: '#3a3a4a', wave: true, nm }, o);
const CIDADE_LOJA = [
  { s: 'alf', nome: 'Alfenas', parede: '#f6e2b8', telha: '#a8543c', teto: 'colonial',
    pad: { nome: 'Padaria Pão Quentinho', placa: 'PADARIA PÃO\nQUENTINHO', itens: ['#e8c060', '#d89848', '#f4e0a0'], dono: gente('DONA ZÉLIA', { hair: '#8a8682', style: 'bob', top: '#c85a4a', apron: '#fff8e8' }),
      fala: 'Bom dia! O pão de queijo saiu agorinha e o café é do sul de Minas, uai.', acoes: [['Pão de queijo', 'Assoprou, assoprou... e o queijo esticou até o nariz.', 'F', 'f'], ['Biscoito de polvilho', 'Crec, crec! Fez mais farelo que a padaria inteira.', 'F', 'f'], ['Cheirar o café', 'Fez cara de quem entende de café. Não entende, mas fez.', 'S']] },
    pos: { nome: 'Posto Trevo', placa: 'POSTO\nTREVO', dono: gente('SEU OTÁVIO', { hair: '#5a5a60', top: '#2a8a5a', hat: '#2a8a5a', beard: 'rala' }),
      fala: 'Vai completar? Enquanto enche, tem cafezinho coado ali.', enche: 'Prontinho, tanque cheio! Vai com Deus e devagar na curva.', acoes: [['Calibrar os pneus', 'Tchiiiii! Ela imitou o barulho do ar e soprou de volta.', 'S'], ['Prosa com o frentista', 'Seu Otávio mostrou o retrovisor. Ela deu um beijo na outra bebê.', 'C']] },
    rou: { nome: 'Armarinho da Cleusa', placa: 'ARMARINHO\nDA CLEUSA', cores: ['#e8505a', '#f8c838', '#58a8d8', '#f090b8'], dono: gente('DONA CLEUSA', { hair: '#4a2a20', style: 'ondas', top: '#8a5ab8', glasses: '#8a5a6a', skirt: true }),
      fala: 'Chegou chita, chapéu de palha e meinha de algodão, benzinho!', acoes: [['Provar chapéu de palha', 'O chapéu era maior que a cabeça. Ela olhou o mundo por baixo da aba.', 'C'], ['Vestido de chita', 'Rodou, rodou, e a chita florida rodou junto.', 'B'], ['Escolher meinha', 'Escolheu uma de cada cor e não devolveu nenhuma.', 'B']] },
    mus: { nome: 'Casa da Viola', placa: 'CASA DA\nVIOLA', inst: ['viola', 'viola', 'pandeiro'], dono: gente('SEU LAZINHO', { hair: '#b8b4b0', style: 'bald', top: '#5a7ab8', beard: 'cavanhaque' }),
      fala: 'Viola boa é a que chora afinada. Senta aí, que o banquinho é seu.', acoes: [['Papaleco toca viola', somDaLoja('PAPALECO', escala(196, [0, 4, 7, 12, 7, 4, 0]), 'triangle', 'Essa o papai compôs de cabeça. Ela balançou do começo ao fim.')], ['Puxar as cordas', somDaLoja('SEU LAZINHO', escala(147, [0, 0, 7, 0], .22), 'triangle', 'Plém! Plém! Já tem mão de violeira.')], ['Ouvir um causo', 'Ouviu o causo inteiro de boca aberta. Nem o Seu Lazinho acreditou.', 'R']] } },
  { s: 'pg', nome: 'Paraguaçu', parede: '#fce8a0', telha: '#c86a3a', teto: 'colonial',
    pad: { nome: 'Panificadora Central', placa: 'PANIFICADORA\nCENTRAL', itens: ['#e8b048', '#f0d890', '#c88838'], dono: gente('SEU NICANOR', { hair: '#6a6a70', style: 'bald', top: '#f4f4f4', apron: '#e8e0d0', beard: 'rala' }),
      fala: 'Aqui todo mundo se conhece: até a fornada das três tem nome.', acoes: [['Broa de fubá', 'A broa esfarelou inteira no colo. Ela achou um ótimo sistema.', 'F', 'f'], ['Rosquinha de nata', 'Usou a rosquinha de anel, depois comeu o anel.', 'F', 'f'], ['Espiar o forno', 'Viu o pão crescer lá dentro e bateu palma para o padeiro.', 'S']] },
    pos: { nome: 'Posto Cafezal', placa: 'POSTO\nCAFEZAL', dono: gente('DONA DALVA', { hair: '#3a2418', style: 'long', top: '#b86a2a', hat: '#6a3a1a' }),
      fala: 'Pode encostar! Posto de cidade pequena: a prosa é de graça.', enche: 'Cheinho! Dá para ir a Alfenas e voltar cantando.', acoes: [['Caminhão de café', 'Um caminhão cheio de sacas de café buzinou só para ela.', 'S'], ['Lavar o carro', 'Espuma no vidro! Ela tentou pegar as bolhas pelo lado de dentro.', 'B']] },
    rou: { nome: 'Loja da Praça', placa: 'LOJA DA\nPRAÇA', cores: ['#8a5a30', '#4a6aa8', '#f4f0e8', '#c8403a'], dono: gente('SEU ARLINDO', { hair: '#4a4444', top: '#d8d0b8', gola: 'camisa', glasses: true }),
      fala: 'Botina, chapéu e roupinha de domingo. Pode pôr no caderninho.', acoes: [['Provar botinha', 'Andou de botinha nova batendo o pé, para todo mundo ouvir.', 'B'], ['Roupa de domingo', 'Ficou tão arrumada que o Seu Arlindo perguntou se era a prefeita.', 'C'], ['Contar os botões', 'Contou um, dois, muitos. A conta fechou.', 'S']] },
    mus: { nome: 'Banda e Fanfarra', placa: 'BANDA E\nFANFARRA', inst: ['bumbo', 'corneta', 'corneta'], dono: gente('MAESTRO JUCA', { hair: '#8a8682', style: 'topete', top: '#c8303a', bottom: '#f4f4f4' }),
      fala: 'Aqui é loja de fanfarra! Desfile bom começa com o bumbo certo.', acoes: [['Bater no bumbo', somDaLoja('MAESTRO JUCA', [[70, 0], [70, .3], [70, .6], [95, .75], [70, .9]], 'sine', 'BUM, BUM! A cidade achou que era Sete de Setembro.')], ['Soprar a corneta', somDaLoja('MAMALECA', escala(262, [0, 0, 7, 7, 12], .14), 'square', 'Saiu mais cuspe que nota, mas saiu forte!')], ['Marchar na calçada', 'Marchou de um pé só e puxou a fila inteira.', 'B']] } },
  { s: 'pc', nome: 'Poços de Caldas', parede: '#f4d8c0', telha: '#6a4a5a', teto: 'chale',
    pad: { nome: 'Confeitaria da Serra', placa: 'CONFEITARIA\nDA SERRA', itens: ['#7a4428', '#f0c8a0', '#f4f0e8'], dono: gente('DONA HORTÊNSIA', { hair: '#c8c4c0', style: 'curto', top: '#6a3a6a', apron: '#fce8f0', glasses: '#a86a8a' }),
      fala: 'Com esse friozinho, um chocolate quente e biscoito amanteigado. Entrem!', acoes: [['Chocolate quente', 'Ganhou um bigode de chocolate e ficou muito séria com ele.', 'F', 'f'], ['Biscoito amanteigado', 'Derreteu na boca. Ela procurou o resto dentro da própria mão.', 'F', 'f'], ['Vitrine de doces', 'Colou o nariz no vidro e escolheu três com os olhos.', 'S']] },
    pos: { nome: 'Posto do Vulcão', placa: 'POSTO DO\nVULCÃO', dono: gente('SEU BALTAZAR', { hair: '#2a1a16', top: '#c84a2a', hat: '#3a3a48', scarf: '#d8a030', beard: 'cheia' }),
      fala: 'Subiu a serra, o carro bebeu tudo. Normal: aqui é cratera de vulcão!', enche: 'Cheio até a boca, igual vulcão. Pode descer a serra!', acoes: [['Fumacinha do frio', 'Saiu fumacinha da boca. Ela tentou pegar antes de sumir.', 'S'], ['Desenhar no vidro', 'Desenhou um coração torto no vidro embaçado.', 'B']] },
    rou: { nome: 'Malharia Poços', placa: 'MALHARIA\nPOÇOS', cores: ['#8a3a4a', '#3a6a8a', '#e8d8b8', '#5a8a5a'], dono: gente('DONA VERA', { hair: '#7a3a20', style: 'ondas', top: '#3a8a8a', ml: true, scarf: '#e8a0b0', skirt: true }),
      fala: 'Tricô feito aqui mesmo: gorro, cachecol e blusa com cara de abraço.', acoes: [['Provar gorro', 'O gorro desceu até o nariz. Ela achou que tinha anoitecido.', 'C'], ['Provar cachecol', 'Três voltas no pescoço e ainda sobrou cachecol no chão.', 'C'], ['Alisar a lã', 'Passou a mão na lã, depois a bochecha, depois o corpo todo.', 'S']] },
    mus: { nome: 'Casa da Música', placa: 'CASA DA\nMÚSICA', inst: ['piano', 'violino'], dono: gente('MAESTRINA LÚCIA', { hair: '#1a1210', style: 'bob', top: '#24242e', ml: true, perola: true, skirt: true }),
      fala: 'Aqui se afina piano desde o tempo dos bailes elegantes de Poços.', acoes: [['Tocar o piano', somDaLoja('MAESTRINA LÚCIA', escala(262, [0, 4, 7, 12, 16, 12, 7]), 'sine', 'Ela apertou cinco teclas de uma vez. Vanguarda pura.')], ['Ouvir o violino', somDaLoja('MAESTRINA LÚCIA', escala(440, [0, 2, 3, 7, 5, 3, 2], .3), 'sawtooth', 'Ficou parada, ouvindo. Só os olhos acompanhavam o arco.')], ['Caixinha de música', 'A bailarina girou e ela girou a cabeça junto.', 'R']] } },
  { s: 'pa', nome: 'Pouso Alegre', parede: '#d8ecd0', telha: '#4a7a5a', teto: 'platibanda',
    pad: { nome: 'Padaria Bom Pouso', placa: 'PADARIA\nBOM POUSO', itens: ['#e8a838', '#e86070', '#f4e0b0'], dono: gente('SEU GERALDO', { hair: '#3a2a20', top: '#f4f4f4', apron: '#d84a5a', glasses: true }),
      fala: 'Chegou na hora: rosca de coco e sonho com geleia de morango da roça!', acoes: [['Rosca de coco', 'Puxou a rosca e ela desenrolou inteira. Susto e alegria.', 'F', 'f'], ['Sonho de morango', 'Mordeu o sonho e o recheio saiu do outro lado.', 'F', 'f'], ['Ajudar a sovar', 'Amassou com a mão inteira. A massa agora tem a marca dela.', 'B']] },
    pos: { nome: 'Posto Rodovia', placa: 'POSTO\nRODOVIA', dono: gente('DONA NEIDE', { hair: '#8a5a34', style: 'curto', top: '#2a6ab8', hat: '#2a6ab8' }),
      fala: 'Caminhoneiro e família, todo mundo bem-vindo. É rapidinho!', enche: 'Completou! Boa viagem e olho na estrada.', acoes: [['Contar caminhões', 'Contou os caminhões: um, um, um. Todos eram o um.', 'S'], ['Tocar a buzina', 'Apertou a buzina. O posto inteiro olhou, e ela achou ótimo.', 'B']] },
    rou: { nome: 'Moda Alegre', placa: 'MODA\nALEGRE', cores: ['#f068a0', '#a870e0', '#48c8c0', '#f8d048'], dono: gente('TATI', { hair: '#c89a50', style: 'long', top: '#f068a0', skirt: true, bow: '#f8d048' }),
      fala: 'Coleção nova, gente! Tiara, brilho e vestidinho que roda muito.', acoes: [['Provar tiara', 'Virou princesa por um minuto e exigiu reverência.', 'C'], ['Desfilar na loja', 'Desfilou engatinhando, andando e sentando. Aplausos nos três.', 'B'], ['Ver no espelho', 'Cumprimentou a menina do espelho. Muito educadas, as duas.', 'S']] },
    mus: { nome: 'Som do Sul', placa: 'SOM DO\nSUL', inst: ['teclado', 'disco', 'disco'], dono: gente('BETO', { hair: '#1a1210', style: 'cacho', top: '#24242e', estampa: 'escrita', beard: 'rala' }),
      fala: 'Disco girando e fone no ouvido. Aqui a gente escuta antes de levar.', acoes: [['Ouvir um disco', somDaLoja('BETO', escala(330, [0, 3, 5, 7, 5, 3, 0], .2), 'square', 'Ela dançou só com os ombros. Estilo próprio.')], ['Batucar no teclado', somDaLoja('MAMALECA', escala(262, [7, 2, 9, 0, 11, 4], .12), 'triangle', 'Achou o botão do ritmo automático e não largou mais.')], ['Fone gigante', 'O fone cobria meia cabeça. Ela falou bem alto, sem perceber.', 'S']] } },
  { s: 'fr', nome: 'Franca', parede: '#e8c8a0', telha: '#7a4428', teto: 'platibanda',
    pad: { nome: 'Padaria Cafeeira', placa: 'PADARIA\nCAFEEIRA', itens: ['#d89848', '#6a3a1a', '#f0d070'], dono: gente('DONA ODETE', { hair: '#6a3a2a', style: 'bob', top: '#7a4a2a', apron: '#f8ecd4' }),
      fala: 'Café de Franca moído na hora e pão francês quentinho. Francês de Franca!', acoes: [['Pãozinho quente', 'Tirou o miolo, devolveu a casca. Sabe o que é bom.', 'F', 'f'], ['Bolo de milho', 'Comeu o bolo e conferiu o prato duas vezes.', 'F', 'f'], ['Girar o moedor', 'Girou a manivela ao contrário. O café continuou inteiro.', 'B']] },
    pos: { nome: 'Posto da Bola', placa: 'POSTO\nDA BOLA', dono: gente('SEU JAIR', { skin: '#b07850', hair: '#1a1210', top: '#e8702a', bottom: '#24243a', sz: 1.12 }),
      fala: 'Aqui é Franca: enquanto o tanque enche, a gente treina arremesso!', enche: 'Cesta! Tanque cheio no estouro do cronômetro.', acoes: [['Arremessar o papel', 'O cupom voou direto na lixeira. Três pontos!', 'B'], ['Girar a bola no dedo', 'Seu Jair girou a bola num dedo. Ela girou o dedo sem bola.', 'S']] },
    rou: { nome: 'Moda e Couro', placa: 'MODA E\nCOURO', cores: ['#8a4a20', '#3a2418', '#c89050', '#6a2a2a'], dono: gente('SEU BENTO', { hair: '#b8b4b0', style: 'short', top: '#d8c8a8', apron: '#8a5a30', glasses: true }),
      fala: 'Sapato costurado ponto por ponto. Pé pequeno também merece capricho.', acoes: [['Provar botinha', 'Franca aprovou: andou de botinha nova sem olhar para trás.', 'B'], ['Cheirar o couro', 'Cheirou o couro e fez cara de entendida.', 'S'], ['Engraxar o sapato', 'Engraxou o sapato do papai, a meia e um pouco do chão.', 'B']] },
    mus: { nome: 'Tambores da Torcida', placa: 'TAMBORES\nDA TORCIDA', inst: ['bumbo', 'bumbo', 'corneta'], dono: gente('NIVALDO', { hair: '#24181a', style: 'short', top: '#d8302c', stripe: '#f4f4f4', beard: 'cavanhaque' }),
      fala: 'Dia de jogo no Pedrocão não pode falhar tambor. Testa esse!', acoes: [['Rufar o tambor', somDaLoja('NIVALDO', [[90, 0], [90, .12], [90, .24], [90, .36], [130, .48], [65, .72]], 'sine', 'Tum-tum-tum-TÁ! Já pode entrar na bateria da torcida.')], ['Soprar o apito', somDaLoja('MAMALECA', [[1800, 0], [1800, .25], [2100, .5]], 'square', 'Priii! Falta! Ninguém sabe de quem.')], ['Ensaiar o grito', 'Gritou "Ééééé!" bem na hora certa. Torcedora nata.', 'B']] } },
  { s: 'sp', nome: 'São Paulo', parede: '#c8ccd8', telha: '#4a4a5a', teto: 'moderno',
    pad: { nome: 'Padoca 24 Horas', placa: 'PADOCA\n24 HORAS', itens: ['#e8b858', '#f8a030', '#d86838'], dono: gente('CHICO', { hair: '#24181a', style: 'topete', top: '#f4f4f4', gola: 'camisa', apron: '#24243a' }),
      fala: 'Um pingado e um pão na chapa saindo, meu! Próximo!', acoes: [['Pão na chapa', 'A manteiga escorreu pelo queixo. Padrão paulistano.', 'F', 'f'], ['Suco de laranja', 'Fez careta no azedo e pediu mais careta.', 'F', 'f'], ['Ver o vai e vem', 'Tanta gente entrando que ela cansou de dar tchau.', 'S']] },
    pos: { nome: 'Posto Paulista', placa: 'POSTO\nPAULISTA', dono: gente('JÉSSICA', { hair: '#1a1210', style: 'long', top: '#e8407a', hat: '#24243a' }),
      fala: 'Abastece e segue, que a fila tá grande e o trânsito não espera!', enche: 'Cheio! Agora é só encarar a marginal com paciência.', acoes: [['Letreiro de neon', 'O neon piscava rosa e azul. Ela piscava junto.', 'S'], ['Lavagem automática', 'As escovas gigantes abraçaram o carro. Ela não sabia se ria ou se escondia.', 'B']] },
    rou: { nome: 'Brechó da Augusta', placa: 'BRECHÓ DA\nAUGUSTA', cores: ['#4a6aa8', '#24243a', '#a870e0', '#48a860'], dono: gente('NINA', { hair: '#7a3ac0', style: 'bob', top: '#24243a', estampa: 'escrita', glasses: '#e8407a' }),
      fala: 'Tudo garimpado: jaqueta jeans, boné e óculos com história.', acoes: [['Usar o boné', 'Boné virado para trás. Já pode andar de skate.', 'C'], ['Provar os óculos', 'Óculos enormes. Ela fingiu que não conhecia ninguém.', 'C'], ['Arara colorida', 'Entrou no meio das roupas e brincou de sumir.', 'B']] },
    mus: { nome: 'Galeria do Som', placa: 'GALERIA\nDO SOM', inst: ['guitarra', 'guitarra', 'bateria'], dono: gente('TIBA', { skin: '#a87048', hair: '#1a1210', style: 'cacho', top: '#24243a', beard: 'cheia', colar: true }),
      fala: 'Guitarra, baixo, batera... tem até o que você não sabe o nome.', acoes: [['Papaleco na guitarra', somDaLoja('PAPALECO', escala(165, [0, 0, 3, 5, 0, 7, 12], .13), 'sawtooth', 'O papai solou de olho fechado. Ela aplaudiu antes do fim.')], ['Bater na bateria', somDaLoja('TIBA', [[80, 0], [500, .15], [80, .3], [500, .45], [80, .6], [900, .75]], 'square', 'Tum, pá, tum, pá, TCHÁ! Já tem banda.')], ['Parede de guitarras', 'Olhou guitarra por guitarra e escolheu a rosa brilhante.', 'S']] } },
  { s: 'ol', nome: 'Olímpia', parede: '#b8e4e8', telha: '#e8703a', teto: 'platibanda',
    pad: { nome: 'Pão e Sorvete', placa: 'PÃO E\nSORVETE', itens: ['#f8d868', '#f078a0', '#a8e070'], dono: gente('DONA LURDINHA', { hair: '#5a3a2a', style: 'ondas', top: '#48b8c8', apron: '#fff8e8', skirt: true }),
      fala: 'Com esse calorão, o pão sai quente e o sorvete sai voando!', acoes: [['Sorvete de milho', 'O sorvete derreteu pelo braço até o cotovelo. Delícia.', 'F', 'f'], ['Água de coco', 'Canudo na boca, olho fechado. Férias de verdade.', 'F', 'f'], ['Freezer geladinho', 'Abriu o freezer e ficou lá, aproveitando o ventinho.', 'S']] },
    pos: { nome: 'Posto do Sol', placa: 'POSTO\nDO SOL', dono: gente('SEU VALDIR', { skin: '#c08860', hair: '#4a4444', style: 'bald', top: '#f8c030', hat: '#e8d8a8' }),
      fala: 'Completa o tanque e joga uma água no rosto, que hoje tá de rachar.', enche: 'Prontinho! O carro bebeu e agora é a vez do coco.', acoes: [['Esguicho de água', 'Tomou esguicho na barriga e pediu outro.', 'B'], ['Sombrinha do posto', 'Deitou na sombra e suspirou igual gente grande.', 'R']] },
    rou: { nome: 'Moda Praia', placa: 'MODA\nPRAIA', cores: ['#f86848', '#28c0d0', '#f8d830', '#f068b0'], dono: gente('KELLY', { skin: '#c89068', hair: '#c89a50', style: 'long', top: '#f86848', skirt: true, shades: true }),
      fala: 'Viseira, boia e chinelinho: ninguém vai para o parque aquático sem!', acoes: [['Provar viseira', 'Puxou a viseira para baixo e virou turista oficial.', 'C'], ['Experimentar a boia', 'Boia de patinho na cintura. Não quis mais tirar.', 'B'], ['Chinelinho', 'Calçou um de cada cor e saiu satisfeita.', 'B']] },
    mus: { nome: 'Violas do Folclore', placa: 'VIOLAS DO\nFOLCLORE', inst: ['pandeiro', 'viola', 'pandeiro'], dono: gente('MESTRE ZICO', { skin: '#a87048', hair: '#e8e4e0', style: 'curto', top: '#2a9a4a', beard: 'cheia', colar: true }),
      fala: 'Na terra do Festival do Folclore, todo pandeiro tem festa dentro.', acoes: [['Bater o pandeiro', somDaLoja('MESTRE ZICO', [[600, 0], [900, .1], [600, .2], [200, .35], [600, .45], [900, .55]], 'square', 'Tchi-qui-tum! Ela balançou a fralda no ritmo.')], ['Chacoalhar o chocalho', somDaLoja('MAMALECA', [[1500, 0], [1700, .12], [1500, .24], [1700, .36], [1500, .48]], 'triangle', 'Chacoalhou com o corpo inteiro, menos a mão do chocalho.')], ['Dançar a folia', 'Girou com as fitas coloridas até cair sentada, rindo.', 'B']] } },
  { s: 'ub', nome: 'Uberlândia', parede: '#e8b888', telha: '#8a3a24', teto: 'moderno',
    pad: { nome: 'Padaria Triângulo', placa: 'PADARIA\nTRIÂNGULO', itens: ['#f0c838', '#e8a030', '#88b838'], dono: gente('SEU RUBENS', { hair: '#3a2a20', style: 'short', top: '#d8d0b8', hat: '#8a5a30', beard: 'cheia' }),
      fala: 'Pamonha, pão de queijo recheado e pequi para quem é corajoso!', acoes: [['Pamonha quentinha', 'Desembrulhou a pamonha como se fosse presente. Era.', 'F', 'f'], ['Pão de queijo recheado', 'Achou o recheio e olhou para todos, muito surpresa.', 'F', 'f'], ['Cheirar o pequi', 'Cheirou o pequi, pensou muito... e empurrou para o papai.', 'S']] },
    pos: { nome: 'Posto Chapadão', placa: 'POSTO\nCHAPADÃO', dono: gente('DONA SÔNIA', { hair: '#2a1a16', style: 'ondas', top: '#8a3a24', hat: '#c89050' }),
      fala: 'Estrada comprida pede tanque cheio e café forte, trem bão!', enche: 'Encheu! Agora aguenta até Alfenas sem choramingar.', acoes: [['Mapa da estrada', 'Segurou o mapa de cabeça para baixo e apontou o rumo certo.', 'S'], ['Adesivo no vidro', 'Colou o adesivo na testa do papai. Ficou bom lá.', 'B']] },
    rou: { nome: 'Country Triângulo', placa: 'COUNTRY\nTRIÂNGULO', cores: ['#8a5a30', '#4a6aa8', '#c8403a', '#e8d8b8'], dono: gente('ZÉ RODEIO', { hair: '#4a2a18', style: 'short', top: '#c8403a', gola: 'camisa', hat: '#8a5a30', beard: 'rala' }),
      fala: 'Chapéu, fivela e bota: aqui até bebê sai peão!', acoes: [['Provar chapéu de peão', 'Chapéu grande, pose maior ainda. Segura, peão!', 'C'], ['Fivela brilhante', 'Viu o próprio nariz na fivela e ficou encantada.', 'S'], ['Cavalo de pau', 'Upa, upa! Deu três voltas na loja sem cair.', 'B']] },
    mus: { nome: 'Casa da Sanfona', placa: 'CASA DA\nSANFONA', inst: ['sanfona', 'sanfona', 'viola'], dono: gente('SEU OTACÍLIO', { hair: '#c8c4c0', style: 'topete', top: '#3a5a8a', gola: 'camisa', glasses: true }),
      fala: 'Sertanejo bom nasce de viola e sanfona, viu? Pode chegar.', acoes: [['Puxar a sanfona', somDaLoja('SEU OTACÍLIO', escala(220, [0, 4, 7, 4, 9, 7, 4, 0], .17), 'sawtooth', 'Ela abriu e fechou os braços junto com o fole.')], ['Papaleco canta', somDaLoja('PAPALECO', escala(147, [0, 2, 4, 7, 4, 2, 0], .32), 'triangle', 'O papai soltou o vozeirão e a loja parou para ouvir.')], ['Bater o pezinho', 'Bateu o pé no compasso. Fora do compasso, mas com força.', 'B']] } },
  { s: 'vg', nome: 'Varginha', parede: '#e8f0d8', telha: '#3f6a4a', teto: 'platibanda',
    pad: { nome: 'Pão do Outro Mundo', placa: 'PÃO DO\nOUTRO MUNDO', itens: ['#e8c060', '#8ab848', '#d89848'], dono: gente('SEU BASTIÃO', { hair: '#8a8682', style: 'bald', top: '#3f6a4a', apron: '#fff8e8', beard: 'cavanhaque' }),
      fala: 'Aqui o café é de primeira e a rosquinha tem formato de disco voador, sô!', acoes: [['Rosquinha voadora', 'A rosquinha fez "vuuum" no ar antes de pousar na boca.', 'F', 'f'], ['Pão verdinho de ervas', 'Olhou o pão verde, olhou o ET da parede... e mordeu.', 'F', 'f'], ['Cheirar o café', 'Franziu o nariz igualzinho a quem provou e aprovou.', 'S']] },
    pos: { nome: 'Posto Disco Voador', placa: 'POSTO\nDISCO VOADOR', dono: gente('DONA MARLI', { hair: '#3a2418', style: 'bob', top: '#4a6aa8', hat: '#3f6a4a' }),
      fala: 'Pode encostar a nave! Quer dizer, o carro. A gente acostuma, né?', enche: 'Tanque cheio! Daqui até Alfenas sem precisar de disco voador.', acoes: [['ET de posto', 'Deu tchau para o ET da entrada e esperou ele responder.', 'S'], ['Lavar o para-brisa', 'Esfregou o vidro por dentro. Ficou uma obra de arte.', 'B']] },
    rou: { nome: 'Moda Galáctica', placa: 'MODA\nGALÁCTICA', cores: ['#4aa860', '#c8ccd8', '#8a5ab8', '#f8c838'], dono: gente('DONA GLÓRIA', { hair: '#6a2a2a', style: 'ondas', top: '#8a5ab8', glasses: '#24242c', skirt: true }),
      fala: 'Em Varginha até a moda é de outro planeta, meu bem!', acoes: [['Provar anteninhas de ET', 'Com as anteninhas, ela balançou a cabeça só para ver mexer.', 'C'], ['Camiseta do ET', 'Apontou o ET da camiseta e deu um beijo nele.', 'S'], ['Capa prateada', 'Saiu voando pela loja com a capa. Voo baixo, pouso no colo.', 'B']] },
    mus: { nome: 'Som das Estrelas', placa: 'SOM DAS\nESTRELAS', inst: ['teclado', 'bateria', 'viola'], dono: gente('SEU JUVENAL', { hair: '#c8c4c0', style: 'topete', top: '#24243a', gola: 'camisa', beard: 'rala' }),
      fala: 'Se o visitante do espaço voltar, vai querer ouvir moda de viola.', acoes: [['Teclado espacial', somDaLoja('SEU JUVENAL', escala(392, [0, 7, 12, 7, 14, 12, 19], .15), 'square', 'Piu, piu, piu! Ela dançou o som de nave.')], ['Papaleco toca viola', somDaLoja('PAPALECO', escala(196, [0, 4, 7, 9, 7, 4, 0]), 'triangle', 'Até o ET do cartaz pareceu gostar da música do papai.')], ['Tambor do planeta', 'Bateu o tambor e olhou para o céu, esperando resposta.', 'B']] } }
];
const BAR_AVIAO = { nome: 'Bar do Avião', placa: 'BAR DO\nAVIÃO', cor: '#b8302c', dono: gente('SEU LALAU', { hair: '#8a8682', style: 'short', top: '#2a4a8a', apron: '#f4f0e8', beard: 'rala' }),
  fala: 'Bem-vindos ao Bar do Avião! Daqui da mesa dá para ver ele pousado na praça.',
  acoes: [['Porção de mandioca', 'Soprou a mandioca, soprou o papai e só depois mordeu.', 'F', 'f'], ['Suco de maracujá', 'Tomou tudo e fez barulhinho no fim do canudo.', 'F', 'f'], ['Ver o avião da mesa', 'Apontou o avião e fez "vuuum" até o suco chegar.', 'S'], ['Dominó com o papai', 'Montou uma torre com as peças. Venceu por unanimidade.', 'B']] };

const TIPOS_LOJA = { pad: ['#a86a20', ['Cheirinho de pão! Vamos parar aqui.', 'Só um pãozinho. Ou três.']], pos: ['#2a6a9a', ['Hora de olhar o ponteiro do tanque.', 'Aproveita e estica as pernas.']], rou: ['#a8407a', ['Só vamos olhar. Juro.', 'Essa menina cresce, precisa de roupa!']], mus: ['#5a3a8a', ['Loja de instrumento! Já me segura.', 'Seu pai some aí dentro, filha.']] };
const LOJAS = {};
CIDADE_LOJA.forEach((k, ci) => Object.keys(TIPOS_LOJA).forEach(tipo => { LOJAS[tipo + '_' + k.s] = Object.assign({ tipo, ci: ci - 1, cidade: k, cor: TIPOS_LOJA[tipo][0] }, k[tipo]); }));
LOJAS.baraviao = Object.assign({ tipo: 'bar', ci: 0, cidade: CIDADE_LOJA[1] }, BAR_AVIAO);

// ---------- a fachada no mapa: 48 pontos de largura, um jeito de telhado por cidade ----------
function fachadaLoja(c, x, y, l) {
  const k = l.cidade;
  if (l.tipo === 'pos') {   // cobertura, bombas e a lojinha
    R(c, x + 34, y + 13, 14, 20, '#24243a'); R(c, x + 35, y + 14, 12, 18, k.parede); R(c, x + 38, y + 22, 6, 10, '#5a86b0');
    [3, 29].forEach(a => R(c, x + a, y + 9, 3, 24, '#8a8a94')); R(c, x - 1, y + 3, 40, 9, '#24243a'); R(c, x, y + 4, 38, 4, '#f4f4f8'); R(c, x, y + 8, 38, 3, k.telha);
    [9, 20].forEach(a => { R(c, x + a, y + 20, 7, 13, '#24243a'); R(c, x + a + 1, y + 21, 5, 11, '#e84848'); R(c, x + a + 2, y + 23, 3, 3, '#d8f0ff'); });
    return;
  }
  R(c, x + 1, y + 9, 46, 24, '#24243a'); R(c, x + 2, y + 10, 44, 22, k.parede); R(c, x + 2, y + 30, 44, 2, 'rgba(0,0,0,.14)');
  if (k.teto === 'colonial') { for (let i = 0; i < 8; i++) R(c, x + 6 - i, y + 2 + i, 36 + i * 2, 1, i % 3 === 2 ? 'rgba(0,0,0,.25)' : k.telha); }
  else if (k.teto === 'chale') { for (let i = 0; i < 17; i++) R(c, x + 24 - i * 1.5, y - 7 + i, i * 3 + 1, 1, i % 4 === 3 ? '#f4f0e8' : k.telha); }
  else if (k.teto === 'platibanda') { R(c, x, y + 3, 48, 7, '#24243a'); R(c, x + 1, y + 4, 46, 5, k.telha); R(c, x + 16, y, 16, 4, k.telha); }
  else { R(c, x + 1, y - 2, 46, 12, '#24243a'); R(c, x + 2, y - 1, 44, 10, k.telha); for (let a = 4; a < 44; a += 8) R(c, x + a, y + 1, 5, 6, '#bcd8ee'); }
  R(c, x + 5, y + 17, 25, 13, '#24243a'); R(c, x + 6, y + 18, 23, 11, '#d8f0ff'); R(c, x + 33, y + 16, 11, 16, '#24243a'); R(c, x + 34, y + 17, 9, 15, '#8a5a38');
  for (let i = 0; i < 9; i++) R(c, x + 3 + i * 5, y + 12, 5, 4, i % 2 ? '#fff8e8' : l.cor);
  if (l.tipo === 'pad') [9, 16, 23].forEach(a => { disc(c, x + a, y + 25, 3, 2, '#d89040'); R(c, x + a - 1, y + 23, 3, 1, '#f8d898'); });
  else if (l.tipo === 'rou') l.cores.slice(0, 3).forEach((cor, i) => { R(c, x + 8 + i * 7, y + 20, 5, 3, cor); R(c, x + 9 + i * 7, y + 23, 3, 2, cor); R(c, x + 7 + i * 7, y + 25, 7, 4, cor); });
  else if (l.tipo === 'mus') [11, 22].forEach(a => { disc(c, x + a, y + 26, 4, 3, '#c87830'); disc(c, x + a, y + 23, 2, 2, '#c87830'); R(c, x + a, y + 18, 1, 6, '#5a3418'); R(c, x + a, y + 25, 1, 1, '#3a2010'); });
  else { R(c, x + 10, y + 22, 15, 3, '#f4f4f8'); R(c, x + 17, y + 19, 3, 9, '#c8ccd8'); R(c, x + 10, y + 19, 3, 4, '#d8302c'); R(c, x + 2, y + 33, 14, 2, '#8a5a30'); }
}
Object.entries(LOJAS).forEach(([id, l]) => {
  MINIATURA[id] = (c, x, y) => fachadaLoja(c, x, y, l);
  NOMES_MAPA[id] = l.placa;
});

// ---------- por dentro ----------
function instrumento(c, tipo, x, y) {
  if (tipo === 'viola' || tipo === 'violino') { const k = tipo === 'viola' ? 1 : .7, m = tipo === 'viola' ? '#c87830' : '#8a3a18'; disc(c, x, y + 22 * k, 10 * k, 9 * k, m); disc(c, x, y + 10 * k, 7 * k, 6 * k, m); disc(c, x, y + 19 * k, 3, 3, '#3a2010'); R(c, x - 2, y - 10 * k, 4, 22 * k, '#5a3418'); R(c, x - 3, y - 14 * k, 6, 5, '#3a2010'); }
  else if (tipo === 'guitarra') { disc(c, x - 2, y + 22, 9, 8, '#e8407a'); disc(c, x + 3, y + 13, 6, 6, '#e8407a'); R(c, x - 5, y + 20, 9, 3, '#f4f4f8'); R(c, x - 1, y - 12, 3, 28, '#d8b878'); R(c, x - 3, y - 16, 7, 6, '#24243a'); }
  else if (tipo === 'bumbo') { disc(c, x, y + 14, 16, 16, '#c8303a'); disc(c, x, y + 14, 12, 12, '#f4f0e8'); [-12, 0, 12].forEach(a => R(c, x + a, y - 2, 2, 4, '#f8d048')); }
  else if (tipo === 'corneta') { R(c, x - 12, y + 10, 22, 4, '#e8b838'); for (let i = 0; i < 8; i++) R(c, x + 10 + i, y + 9 - i, 1, 6 + i * 2, '#f8d058'); R(c, x - 6, y + 6, 3, 8, '#c89828'); }
  else if (tipo === 'pandeiro') { disc(c, x, y + 14, 12, 12, '#8a5a30'); disc(c, x, y + 14, 8, 8, '#f4e8c8'); [[0, -11], [0, 11], [-11, 0], [11, 0]].forEach(([a, b]) => disc(c, x + a, y + 14 + b, 3, 2, '#e8c848')); }
  else if (tipo === 'sanfona') { R(c, x - 16, y + 4, 8, 24, '#c8303a'); R(c, x + 8, y + 4, 8, 24, '#c8303a'); for (let i = 0; i < 8; i++) R(c, x - 8 + i * 2, y + 6, 2, 20, i % 2 ? '#24243a' : '#e8e0d0'); for (let i = 0; i < 6; i++) R(c, x + 10, y + 7 + i * 3, 4, 2, '#f4f4f8'); }
  else if (tipo === 'teclado') { R(c, x - 20, y + 10, 40, 14, '#24243a'); for (let i = 0; i < 12; i++) R(c, x - 18 + i * 3, y + 15, 2, 8, '#f4f4f8'); R(c, x - 15, y + 12, 6, 2, '#48c8c0'); }
  else if (tipo === 'disco') { disc(c, x, y + 14, 12, 12, '#24243a'); disc(c, x, y + 14, 4, 4, '#e8407a'); disc(c, x, y + 14, 1, 1, '#f4f4f8'); }
  else if (tipo === 'piano') { R(c, x - 24, y + 2, 48, 30, '#1c1418'); R(c, x - 26, y, 52, 4, '#3a2a30'); R(c, x - 24, y + 16, 48, 8, '#f4f4f8'); for (let i = 0; i < 15; i++) if (i % 7 !== 2 && i % 7 !== 6) R(c, x - 22 + i * 3, y + 16, 2, 5, '#1c1418'); }
  else if (tipo === 'bateria') { disc(c, x, y + 24, 11, 11, '#2a6ab8'); disc(c, x, y + 24, 8, 8, '#f4f0e8'); [-16, 14].forEach(a => { R(c, x + a, y + 8, 1, 26, '#8a8a94'); disc(c, x + a, y + 8, 9, 2, '#e8c848'); }); R(c, x - 9, y + 8, 8, 8, '#2a6ab8'); R(c, x + 2, y + 8, 8, 8, '#2a6ab8'); }
}
// a vista de cada cidade (na janela das lojas e atrás dos postos)
function vista(c, s, x, y, w, h) {
  const chao = y + h, cx = x + (w >> 1), e = Math.min(1, h / 60), morro = (mx, rx, ry, cor) => disc(c, mx, chao, rx, ry, cor);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); R(c, x, y, w, h, ceuDaCena());
  if (s === 'alf') { morro(x + w * .2, w * .4, h * .5, '#5a9a6a'); R(c, x, chao - h * .22, w, h * .22, '#4a9ac8'); for (let i = 0; i < 24 * e + 2; i++) R(c, cx + w * .2 - i, chao - h * .22 - 24 * e + i, i * 2 + 1, 1, i % 6 === 5 ? '#4a6a8a' : '#bcd8ee'); }
  else if (s === 'pg') { morro(x + w * .25, w * .45, h * .4, '#6aaa5a'); morro(x + w * .8, w * .4, h * .3, '#5a9a4a'); R(c, x, chao - 5, w, 5, '#b88a5a'); R(c, cx - 2, chao - h * .5, 4, h * .5, '#8a8a94'); const ay = chao - h * .62; R(c, cx - 16 * e - 2, ay, 30 * e + 6, 6 * e + 1, '#f4f4f8'); R(c, cx - 16 * e - 2, ay + 3, 30 * e + 6, 2, '#d8302c'); R(c, cx - 16 * e - 2, ay - 8 * e, 5, 8 * e, '#d8302c'); }
  else if (s === 'pc') { morro(x + w * .15, w * .35, h * .75, '#3f6a5a'); morro(x + w * .75, w * .5, h * .9, '#4a7a6a'); const tx = x + w * .75, ty = chao - h * .9; R(c, tx - 1, ty - 8 * e, 3, 10 * e, '#f4f0e8'); R(c, tx - 6 * e, ty - 6 * e, 12 * e + 1, 2, '#f4f0e8'); R(c, x, chao - h * .62, w * .8, 1, '#3a3a48'); [.22, .5].forEach(k => R(c, x + w * k, chao - h * .62, 7, 6, '#e8b838')); }
  else if (s === 'pa') { morro(cx, w * .6, h * .28, '#5aaa6a'); [cx - 14 * e, cx + 8 * e].forEach(tx => { R(c, tx, chao - h * .68, 9 * e + 1, h * .68, '#f0dcb8'); disc(c, tx + 5 * e, chao - h * .68, 6 * e, 5 * e, '#8a5a4a'); R(c, tx + 4 * e, chao - h * .68 - 11 * e, 1, 7 * e, '#4a4a52'); }); R(c, cx - 5 * e, chao - h * .42, 14 * e, h * .42, '#e8c8a0'); }
  else if (s === 'fr') { R(c, x, chao - h * .2, w, h * .2, '#8a6a3a'); for (let i = x + 4; i < x + w; i += 11) disc(c, i, chao - h * .2, 5, 4, '#2f7a44'); R(c, cx - 5 * e, chao - h * .75, 12 * e, h * .55, '#f0dcb8'); for (let i = 0; i < 10 * e; i++) R(c, cx + e - i, chao - h * .75 - 10 * e + i, i * 2 + 1, 1, '#8a5a4a'); disc(c, x + w * .82, y + h * .35, 7 * e + 1, 7 * e + 1, '#e8702a'); R(c, x + w * .82 - 7 * e, y + h * .35, 14 * e + 1, 1, '#5a2a10'); }
  else if (s === 'sp') { for (let i = 0, a = x; a < x + w; i++, a += 13) { const al = h * (.4 + ((i * 37) % 53) / 100); R(c, a, chao - al, 12, al, i % 2 ? '#5a648a' : '#7a84a8'); for (let j = chao - al + 3; j < chao - 3; j += 6) R(c, a + 3, j, 6, 2, (i + j) % 5 < 2 ? '#ffe890' : '#bcd8ee'); } }
  else if (s === 'ol') { R(c, x, chao - h * .25, w, h * .25, '#38b8d8'); [x + w * .12, x + w * .9].forEach(px => { R(c, px, chao - h * .7, 3, h * .5, '#8a6a48'); for (let k = -3; k <= 3; k++) R(c, px + k * 4 * e - 2, chao - h * .72 + Math.abs(k) * 2, 5, 2, '#3f9a48'); }); for (let i = 0; i < w * .4; i++) R(c, cx - w * .2 + i, chao - h * .7 + i * i / (w * .4) * h * .5 / (w * .4) + Math.sin(i / 5) * 2, 2, 4, '#f8c030'); R(c, cx - w * .2 - 3, chao - h * .7, 4, h * .5, '#e8603a'); }
  else if (s === 'vg') { morro(x + w * .2, w * .4, h * .4, '#5a9a5a'); morro(x + w * .85, w * .45, h * .3, '#4a8a4a'); for (let j = 0; j < 4; j++) R(c, x, chao - 3 - j * 4, w, 2, j % 2 ? '#2f6a3a' : '#8a6a3a'); const tx = cx + w * .18; R(c, tx - 2, chao - h * .65, 4, h * .65, '#c8ccd8'); disc(c, tx, chao - h * .68, 16 * e + 2, 5 * e + 1, '#c8d0dc'); disc(c, tx, chao - h * .68 - 4 * e, 7 * e + 1, 4 * e + 1, '#8ac8e8'); for (let i = -12; i <= 12; i += 6) R(c, tx + i * e, chao - h * .68, 2, 2, '#f8e060'); }
  else { R(c, x, chao - h * .3, w, h * .3, '#8ab848'); for (let i = x + 5; i < x + w; i += 9) { disc(c, i, chao - h * .12 - (i % 3), 2, 2, '#f8c820'); R(c, i, chao - h * .1, 1, h * .1, '#3f7a3a'); } [0, 1, 2, 3].forEach(i => { const a = cx - 26 * e + i * 14 * e, al = h * (.4 + (i % 3) * .12); R(c, a, chao - h * .3 - al, 10 * e + 1, al, '#c8b498'); for (let j = 0; j < al - 4; j += 5) R(c, a + 2, chao - h * .3 - al + 3 + j, 6 * e, 2, '#5a6a80'); }); }
  c.restore();
}
const quadro = (c, k, x, y, w, h) => { R(c, x - 3, y - 3, w + 6, h + 6, '#24243a'); R(c, x - 2, y - 2, w + 4, h + 4, k.telha); vista(c, k.s, x, y, w, h); R(c, x + (w >> 1), y, 1, h, k.telha); };
const QUIOSQUE = { vg: 'ET', alf: 'CAFÉ', pg: 'PROSA', pc: 'QUENTE', pa: 'LANCHE', fr: 'CESTA', sp: '24H', ol: 'COCO', ub: 'PÃO' };
function cenaLoja(c, id, t) {
  const l = LOJAS[id], k = l.cidade, faixa = () => faixaNome(c, l.nome.toUpperCase(), l.cor);
  if (l.tipo === 'pos') {
    vista(c, k.s, 0, 0, 240, 78); arcoNoCeu(c); R(c, 0, 78, 240, 34, '#8a8e9a'); R(c, 0, 78, 240, 2, '#c8c0b0');
    R(c, 196, 36, 44, 56, k.parede); R(c, 192, 32, 48, 6, k.telha); R(c, 206, 58, 20, 34, '#5a86b0'); R(c, 198, 43, 40, 11, '#fff8e8'); Font.draw(c, QUIOSQUE[k.s], 218 - (Font.width(QUIOSQUE[k.s]) >> 1), 45, '#8a3a24');
    [10, 150].forEach(x => R(c, x, 26, 6, 66, '#b8bcc8')); R(c, 0, 21, 178, 8, '#f4f4f8'); R(c, 0, 29, 178, 5, k.telha);
    [112, 144].forEach(x => { R(c, x, 56, 18, 34, '#24243a'); R(c, x + 1, 57, 16, 32, '#e84848'); R(c, x + 3, 61, 12, 9, '#d8f0ff'); R(c, x + 16, 70, 4, 2, '#24243a'); R(c, x + 19, 70, 2, 14, '#24243a'); });
    c.save(); c.translate(62, 95); c.scale(2.3, 2.3); drawCarrinho(c, 0, 0, 'lado'); c.restore();
    const n = tanque(); R(c, 169, 4, 70, 14, '#24243a'); R(c, 170, 5, 68, 12, '#fffaf0'); Font.draw(c, 'TANQUE', 172, 7, '#303040'); R(c, 212, 8, 24, 6, '#c8c0b0'); R(c, 212, 8, Math.round(n * .24), 6, n <= 25 ? '#e83848' : '#3aa85a'); faixa(); return;
  }
  R(c, 0, 0, 240, 112, k.parede); R(c, 0, 82, 240, 30, '#a87a52'); for (let x = 0; x < 240; x += 20) { R(c, x, 82, 1, 30, '#8a5a3a'); R(c, x + 10, 96, 1, 16, '#8a5a3a'); } R(c, 0, 80, 240, 3, k.telha);
  if (l.tipo === 'pad') {
    [30, 50].forEach((y, j) => { R(c, 8, y + 9, 100, 3, '#8a5a30'); for (let i = 0; i < 6; i++) { const x = 16 + i * 16; disc(c, x, y + 4, 7, 5, j ? '#c88838' : '#d89c48'); R(c, x - 3, y + 1, 2, 3, '#f8d898'); R(c, x + 2, y + 1, 2, 3, '#f8d898'); } });
    R(c, 124, 56, 112, 28, '#8a5a30'); R(c, 124, 52, 112, 4, '#f4f0e8'); R(c, 128, 58, 104, 18, '#d8f0ff'); l.itens.forEach((cor, i) => { for (let n = 0; n < 4; n++) disc(c, 135 + i * 34 + n * 7, 71 - (n % 2) * 4, 4, 3, cor); });
    R(c, 176, 24, 38, 24, '#24243a'); R(c, 178, 26, 34, 20, '#fff8e8'); Font.draw(c, 'PÃO', 186, 32, '#8a3a24'); R(c, 222, 36, 14, 16, '#9aa0b0'); R(c, 224, 30, 10, 6, '#6a7080'); quadro(c, k, 118, 25, 48, 24);
  } else if (l.tipo === 'rou') {
    R(c, 8, 30, 104, 3, '#8a8a94'); R(c, 10, 30, 2, 52, '#8a8a94'); R(c, 108, 30, 2, 52, '#8a8a94');
    for (let i = 0; i < 7; i++) { const x = 16 + i * 13, cor = l.cores[i % 4]; R(c, x + 4, 33, 2, 4, '#5a5a66'); R(c, x, 37, 10, 16, cor); R(c, x - 3, 37, 3, 7, cor); R(c, x + 10, 37, 3, 7, cor); R(c, x, 53, 10, 6, 'rgba(0,0,0,.18)'); }
    R(c, 200, 30, 30, 52, '#8a5a30'); R(c, 203, 33, 24, 46, '#d8f0ff'); R(c, 207, 36, 3, 24, '#ffffff');
    disc(c, 138, 36, 6, 6, '#e8d8c8'); R(c, 131, 43, 15, 18, l.cores[0]); R(c, 128, 61, 21, 12, l.cores[1]); R(c, 137, 73, 3, 9, '#8a8a94');
    l.cores.forEach((cor, i) => { R(c, 156 + i * 10, 74 - (i % 2) * 3, 9, 8 + (i % 2) * 3, cor); }); quadro(c, k, 156, 28, 36, 28);
  } else if (l.tipo === 'mus') {
    R(c, 6, 28, 228, 52, 'rgba(60,30,40,.18)');
    quadro(c, k, l.inst.length === 2 ? 98 : 62, 30, l.inst.length === 2 ? 48 : 34, 30);
    const xs = l.inst.length === 2 ? [54, 190] : [34, 130, 206]; l.inst.forEach((i, n) => instrumento(c, i, xs[n], i === 'viola' || i === 'guitarra' || i === 'violino' ? 46 : 40));
    for (let i = 0; i < 5; i++) { const x = 40 + i * 42, y = 28 + Math.round(Math.sin(t / 18 + i) * 3); R(c, x, y, 2, 8, '#3a2a4a'); disc(c, x - 2, y + 8, 3, 2, '#3a2a4a'); R(c, x + 2, y, 4, 2, '#3a2a4a'); }
  } else {   // Bar do Avião: mesas, balcão e a janela com o avião lá fora
    R(c, 14, 28, 122, 48, '#24243a'); R(c, 16, 30, 118, 44, ceuDaCena()); R(c, 16, 62, 118, 12, '#7ac860'); R(c, 68, 52, 5, 14, '#a8a8b0');
    R(c, 44, 46, 56, 9, '#f4f4f8'); disc(c, 100, 50, 6, 4, '#f4f4f8'); R(c, 44, 51, 56, 3, '#d8302c'); R(c, 44, 36, 8, 11, '#d8302c'); for (let i = 0; i < 10; i++) R(c, 66 - i, 54 + i, 14, 1, '#c8ccd8');
    R(c, 74, 30, 3, 44, '#24243a'); R(c, 150, 36, 86, 3, '#8a5a30'); for (let i = 0; i < 7; i++) { R(c, 154 + i * 12, 24, 6, 12, ['#3a8a4a', '#e8a030', '#c84040'][i % 3]); R(c, 156 + i * 12, 20, 2, 5, '#c8c0b0'); }
    R(c, 148, 54, 92, 28, '#8a5a30'); R(c, 146, 50, 94, 5, '#c89a62');
    [24, 96].forEach(x => { disc(c, x, 92, 18, 4, '#c8303a'); R(c, x - 1, 94, 3, 14, '#5a5a66'); });
  }
  faixa();
}
const interiorSemLoja = drawInterior;
drawInterior = function (c, kind, t) { if (LOJAS[kind]) return cenaLoja(c, kind, t); return interiorSemLoja(c, kind, t); };

// ---------- o passeio até a loja ----------
function registrarLoja(id, l) {
  const k = l.cidade, quem = l.dono.nm, idDono = 'dono_' + id, falas = l.tipo === 'bar' ? ['Olha o bar do lado do avião!', 'Uma paradinha com vista para o avião.'] : TIPOS_LOJA[l.tipo][1];
  PEOPLE[idDono] = l.dono; ID_DE[quem] = idDono;
  PLACE_NAMES[id] = l.nome + ' (' + k.nome + ')';
  VIAGEM[id] = l.ci < 0 ? 10 : TOWN.areas[l.ci][8];
  CAR_CHEGADA[id] = 'Chegamos! ' + l.nome + '.'; CAR_DEST[id] = [['PAPALECO', falas[0]], ['MAMALECA', falas[1]]]; CAR_VOLTA[id] = [['PAPALECO', 'Tudo no carro? Então vamos.'], ['MAMALECA', 'Volto sempre aqui.']];
  if (l.tipo === 'pos' || l.tipo === 'ham') LA_FORA.push(id); else COBERTOS.push(id);
  PLACES[id] = async function () {
    place.lx = 196; place.actors = [actor('papaleco', 26), actor('mamaleca', 68), actor(idDono, 128)];
    await say(l.fala, { who: quem });
    const acoes = l.tipo === 'pos' ? [['Abastecer', abastecendo(quem, l.enche)], ['Calibrar os pneus', calibrando(quem)]].concat(l.acoes.filter(a => a[0] !== 'Calibrar os pneus')) : l.acoes;
    await noPonto({ curto: l.nome, nome: l.nome, acoes });
    place.lx = 190;
  };
}
Object.entries(LOJAS).forEach(([id, l]) => registrarLoja(id, l));

// ---------- as roupas que dá para provar nas lojas ----------
CENA_REGRAS.unshift([/anteninhas/, { roupa: 'antenas' }], [/chapéu de palha/, { roupa: 'palha' }], [/chapéu de peão/, { roupa: 'peao' }], [/provar gorro/, { roupa: 'gorro' }], [/provar cachecol/, { roupa: 'cachecol' }], [/provar botinha/, { roupa: 'botinha' }], [/provar tiara/, { roupa: 'tiara' }], [/provar viseira/, { roupa: 'viseira' }], [/provar os óculos/, { roupa: 'oculos' }]);
const roupaSemLoja = drawRoupa;
drawRoupa = function (c, roupa, l, h, t) {
  roupaSemLoja(c, roupa, l, h, t);
  if (!['antenas', 'palha', 'peao', 'gorro', 'cachecol', 'botinha', 'tiara', 'viseira'].includes(roupa)) return;
  const st = curStage(), d = DIMS[st], k = PSC[st] * (place.actors._k || 1), alt = (st < 2 ? [37, 32][st] : d.leg + d.torso + d.hh - 1) * k;
  const x = Math.round(l.x), topo = Math.round(l.y - alt), queixo = Math.round(topo + (st < 2 ? [23, 21][st] : d.hh) * k), w = Math.round(alt * 0.34);
  if (roupa === 'antenas') [-1, 1].forEach(s => { const bx = x + s * 7 + Math.round(Math.sin(t / 6 + s) * 2); R(c, x + s * 6, topo - 8, 1, 10, '#24243a'); disc(c, bx, topo - 10, 3, 3, '#4aa860'); R(c, bx - 1, topo - 11, 1, 1, '#d8ffd8'); });
  if (roupa === 'palha') { R(c, x - w - 7, topo + 3, w * 2 + 14, 3, '#e8c060'); R(c, x - w + 3, topo - 6, w * 2 - 6, 9, '#f0d078'); R(c, x - w + 3, topo, w * 2 - 6, 2, '#c8403a'); }
  if (roupa === 'peao') { R(c, x - w - 8, topo + 2, w * 2 + 16, 3, '#8a5a30'); R(c, x - w - 8, topo - 1, 4, 4, '#8a5a30'); R(c, x + w + 4, topo - 1, 4, 4, '#8a5a30'); R(c, x - w + 3, topo - 9, w * 2 - 6, 11, '#a87040'); R(c, x - w + 3, topo - 2, w * 2 - 6, 2, '#3a2010'); }
  if (roupa === 'gorro') { R(c, x - w, topo - 3, w * 2, 9, '#c8486a'); R(c, x - w + 3, topo - 7, w * 2 - 6, 5, '#c8486a'); R(c, x - w, topo + 4, w * 2, 3, '#f4e8d8'); disc(c, x, topo - 9, 4, 4, '#f4e8d8'); }
  if (roupa === 'cachecol') { R(c, x - w + 1, queixo - 2, w * 2 - 2, 5, '#3a8a8a'); R(c, x + 3, queixo + 3, 6, Math.max(6, Math.round((l.y - queixo) * .55)), '#3a8a8a'); R(c, x - w + 1, queixo, w * 2 - 2, 1, '#e8d8b8'); }
  if (roupa === 'botinha') [-1, 1].forEach(s => { R(c, x + s * 6 - 5, l.y - 9, 10, 9, '#8a4a20'); R(c, x + s * 6 - 5, l.y - 3, 12, 3, '#5a2a10'); R(c, x + s * 6 - 5, l.y - 9, 10, 2, '#e8c890'); });
  if (roupa === 'tiara') { R(c, x - w + 2, topo + 2, w * 2 - 4, 2, '#f8d048'); [-7, 0, 7].forEach((a, i) => { R(c, x + a - 1, topo - 3 - (i === 1 ? 2 : 0), 3, 5, '#f8d048'); R(c, x + a, topo - 4 - (i === 1 ? 2 : 0), 1, 1, (t >> 3) & 1 ? '#ffffff' : '#f068b0'); }); }
  if (roupa === 'viseira') { R(c, x - w, topo + 4, w * 2, 4, '#28c0d0'); R(c, x - w - 2, topo + 8, w * 2 + 4, 3, '#1890a0'); }
}

// ---------- o ponteiro do tanque no mapa: tocar nele leva ao posto da cidade ----------
const botaoTanque = () => [3, -EX + 24, 58, 28];
const postoDaqui = () => lugaresDaCidade().filter(q => LOJAS[q.id] && LOJAS[q.id].tipo === 'pos').sort((a, b) => Math.abs(a.x - viagem.car.x) - Math.abs(b.x - viagem.car.x))[0];
function drawTanque(c) {
  const n = tanque(), m = pneu(), [x, y, w, h] = botaoTanque(), baixo = n <= 25, gasto = m <= 25, O = '#24243a';
  R(c, x, y, w, h, O); R(c, x + 1, y + 1, w - 2, h - 2, (baixo || gasto) && (T >> 4) % 2 ? '#ffe0a0' : '#fffaf0');
  // a bomba de gasolina
  const g = baixo ? '#e83848' : '#3a7ab0'; R(c, x + 4, y + 3, 7, 10, g); R(c, x + 5, y + 5, 5, 3, '#e8f8ff'); R(c, x + 3, y + 12, 9, 2, O); R(c, x + 11, y + 5, 2, 1, O); R(c, x + 12, y + 5, 1, 7, O);
  R(c, x + 16, y + 6, 38, 5, '#c8c0b0'); R(c, x + 16, y + 6, Math.round(n * .38), 5, baixo ? '#e83848' : '#3aa85a');
  // o pneu, com a calota
  disc(c, x + 8, y + 20, 5, 5, O); disc(c, x + 8, y + 20, 2, 2, '#c8ccd8'); R(c, x + 8, y + 20, 1, 1, O);
  R(c, x + 16, y + 18, 38, 5, '#c8c0b0'); R(c, x + 16, y + 18, Math.round(m * .38), 5, gasto ? '#e83848' : '#3aa85a');
  const s = S && S.quebrado ? 'QUEBROU!' : baixo ? 'ABASTEÇA!' : gasto ? 'CALIBRE!' : ''; if (s) { const sw = Font.width(s) + 8; R(c, x, y + h + 1, sw, 13, '#e83848'); Font.draw(c, s, x + 4, y + h + 4, '#ffffff'); }
}
