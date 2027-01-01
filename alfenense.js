'use strict';
// ===== Alfenas: o consultório da Tia Jessikinha (dentista só de crianças) e o estádio do Alfenense =====
Object.assign(PEOPLE, {
  jessikinha: { skin: '#eab896', hair: '#a8764a', style: 'rabo', top: '#f2d878', ml: true, jaleco: '#f2d878', turbante: '#f0602a', glasses: '#1c1c22', bottom: '#4a6a9a', wide: true, shoe: '#f4f4f4', wave: true, nm: 'TIA JESSIKINHA', sz: 1 },
  // a turminha da sala de espera
  sala_teo: { skin: '#85522f', hair: '#18100c', style: 'cacho', top: '#3a86d8', bottom: '#f2c230', short: true, kid: true, wave: true, nm: 'TEO' },
  sala_manu: { skin: '#f0cdb0', hair: '#c8783c', style: 'pigtailsL', top: '#48b488', skirt: true, bottom: '#e8705a', bow: '#f8dc4a', kid: true, wave: true, nm: 'MANU' },
  sala_caio: { skin: '#dca880', hair: '#2a1a14', style: 'short', top: '#e8803a', stripe: '#fff4e0', bottom: '#4a5a8a', short: true, glasses: '#3a6ab8', kid: true, wave: true, nm: 'CAIO' },
  sala_iris: { skin: '#a8683c', hair: '#20141a', style: 'curly', top: '#a86ad0', skirt: true, bottom: '#a86ad0', bow: '#ffffff', kid: true, wave: true, nm: 'ÍRIS' }
});
Object.assign(ID_DE, { 'TIA JESSIKINHA': 'jessikinha', 'TEO': 'sala_teo', 'MANU': 'sala_manu', 'CAIO': 'sala_caio', 'ÍRIS': 'sala_iris' });

// ---------- desenhos ----------
const dente = (c, x, y, k = 1, cor = '#ffffff') => {   // dentinho sorrindo; (x, y) = canto de cima
  const q = (a, b, w, h, t) => R(c, x + a * k, y + b * k, w * k, h * k, t);
  q(1, -1, 10, 1, '#24243a'); q(0, 0, 12, 8, '#24243a'); q(1, 8, 10, 2, '#24243a'); q(1, 10, 4, 4, '#24243a'); q(7, 10, 4, 4, '#24243a');
  q(1, 0, 10, 8, cor); q(2, 8, 8, 2, cor); q(2, 10, 2, 3, cor); q(8, 10, 2, 3, cor); q(3, 3, 1, 2, '#24243a'); q(8, 3, 1, 2, '#24243a'); q(4, 6, 4, 1, '#e0587a');
};
const arvoreDaParede = (c, x, y) => {   // de madeira, com as copas redondas verde e limão
  R(c, x, y, 8, 80 - y, '#8a5a3a'); for (let i = 0; i < 20; i++) { R(c, x - i, y + 4 - i, 6, 3, '#8a5a3a'); R(c, x + 4 + i, y + 2 - i * .7, 6, 3, '#9a6844'); }
  disc(c, x - 20, y - 18, 20, 16, '#4aa860'); disc(c, x + 32, y - 16, 22, 17, '#b8c83a');
};
const paredeDaJessikinha = c => { R(c, 0, 0, 240, 80, '#b4d4ea'); R(c, 0, 76, 240, 4, '#f4f6fa'); R(c, 0, 80, 240, 32, '#e4e0da'); for (let x = 0; x < 240; x += 30) R(c, x, 80, 1, 32, '#cfcac2'); R(c, 0, 95, 240, 1, '#cfcac2'); };
CENAS.dentista = (c, t) => {   // a recepção: só criança
  paredeDaJessikinha(c); arvoreDaParede(c, 42, 44);
  sinal(c, 188, 26, 32, 54, '#f0b040'); R(c, 191, 29, 26, 50, '#f8c864'); dente(c, 198, 36); R(c, 212, 56, 3, 3, '#24243a');   // a porta da salinha
  sinal(c, 112, 28, 62, 26, '#8a5a3a'); R(c, 113, 29, 60, 24, '#5ab8e0'); R(c, 113, 48, 60, 5, '#e8d090'); [[0, '#f08030'], [26, '#f8dc4a'], [44, '#e8587a']].forEach(([a, k], i) => { const x = 116 + (a + t / (6 + i)) % 48, y = 34 + i * 4; disc(c, x, y, 4, 2, k); R(c, x - 6, y - 2, 2, 5, k); R(c, x + 2, y - 1, 1, 1, '#24243a'); }); for (let i = 0; i < 3; i++) R(c, 168, 46 - (t / 3 + i * 7) % 16, 1, 1, '#ffffff');
  [[8, '#e8587a'], [84, '#48b488'], [132, '#f8b040']].forEach(([x, k]) => { sinal(c, x, 62, 20, 12, k); R(c, x - 1, 75, 22, 4, '#24243a'); R(c, x, 75, 20, 3, k); R(c, x + 1, 79, 2, 8, '#24243a'); R(c, x + 17, 79, 2, 8, '#24243a'); });
  disc(c, 120, 101, 70, 9, '#f0c8d8'); disc(c, 120, 101, 56, 6, '#f8e0ea'); [[66, 98, '#e8404a', 'A'], [172, 100, '#4a86d0', 'B']].forEach(([x, y, k, l]) => { sinal(c, x, y, 9, 9, k); Font.draw(c, l, x + 2, y + 1, '#ffffff'); });
};
CENAS.dentista_sala = (c, t) => {   // a salinha: a cadeira que sobe, a luz e a janela
  paredeDaJessikinha(c); arvoreDaParede(c, 34, 46);
  sinal(c, 176, 14, 48, 30, '#ffffff'); ['#e8404a', '#f8b040', '#48b488', '#4a86d0', '#a86ad0'].forEach((k, i) => { R(c, 181 + i * 8, 22, 3, 16, k); R(c, 181 + i * 8, 18, 3, 4, '#d8f0ff'); });
  const s = place.cadeira ? Math.round((1 - Math.cos(Math.min(1, (t - place.cadeira) / 70) * 6.28)) * 7) : 0;
  R(c, 150, 0, 2, 16, '#9aa2b2'); R(c, 130, 15, 22, 2, '#9aa2b2'); sinal(c, 120, 14, 16, 7, '#f4f6fa'); R(c, 122, 20, 12, 2, '#fff6a0'); for (let i = 0; i < 24; i += 2) R(c, 122 - (i >> 2), 24 + i, 12 + (i >> 1), 1, 'rgba(255,248,170,.35)');
  R(c, 126, 84 - s, 10, 18 + s, '#24243a'); R(c, 127, 84 - s, 8, 18 + s, '#aab4c8'); sinal(c, 112, 102, 38, 4, '#8a94a8'); sinal(c, 106, 76 - s, 46, 8, '#f0602a'); sinal(c, 142, 48 - s, 11, 32, '#f0602a'); sinal(c, 143, 40 - s, 9, 8, '#f8a070'); R(c, 108, 77 - s, 42, 2, '#f8905a');
  sinal(c, 158, 58, 34, 30, '#f4f6fa'); R(c, 158, 68, 34, 1, '#aab4c8'); R(c, 158, 78, 34, 1, '#aab4c8'); [64, 73, 83].forEach(y => R(c, 172, y, 6, 1, '#6a7488')); dente(c, 169, 43);
};
COBERTOS.push('dentista', 'dentista_sala');
PREDIOS.dentista = (c, x, y) => { FRENTE_MAPA.dentista(c, x, y); placa(c, x, y + 1, 'TIA\nJESSIKINHA'); };
PREDIOS.es_alfenense = (c, x, y) => { FRENTE_MAPA.es_alfenense(c, x, y); placa(c, x, y + 3, 'ESTÁDIO DO\nALFENENSE'); };
CENAS.es_alfenense = cenaEstadio('#d8e4d8', '#14683c', { aneis: 2, placa: 'ALFENENSE' });

// ---------- nomes e o caminho de carro ----------
Object.assign(NOMES_CURTOS, { dentista: 'DENTISTA', es_alfenense: 'ALFENENSE' });
Object.assign(PLACE_NAMES, { dentista: 'Consultório da Tia Jessikinha', dentista_sala: 'Consultório da Tia Jessikinha', es_alfenense: 'Estádio do Alfenense' });
Object.assign(CAR_DEST, {
  dentista: [['MAMALECA', 'A Tia Jessikinha é pertinho da prefeitura, descendo a rua do teatro!'], ['PAPALECO', 'Ela é dentista só de criança. Eu até pedi, mas não deixou eu marcar.']],
  es_alfenense: [['PAPALECO', 'Vamos ao estádio do Alfenense, o time antigo da nossa cidade!'], ['MAMALECA', 'Verde e branco, filha. Fica pertinho do Bar do Zé Soldado.']]
});
Object.assign(CAR_VOLTA, {
  dentista: [['MAMALECA', 'Que sorriso mais lindo! A Tia Jessikinha caprichou.'], ['PAPALECO', 'E a escova nova vai no banco da frente, comigo.']],
  es_alfenense: [['PAPALECO', 'Voltando para casa com a garganta rouca. Missão cumprida.'], ['MAMALECA', 'Rouco você já chegou, Papaleco.']]
});
Object.assign(CAR_CHEGADA, { dentista: 'Chegamos na Tia Jessikinha! Olha a árvore colorida na parede.', es_alfenense: 'Chegamos no estádio do Alfenense! Olha o muro verde, filha.' });

// ---------- as brincadeiras do consultório ----------
const bocaDela = (c, L) => { bocaAberta(c); L.forEach((d, i) => denteDaBoca(c, d, i)); };
async function contarDentinhos() {
  const L = dentesDaBoca().map(d => Object.assign(d, { sujo: 0 })), n = L.length, menor = Math.max(1, n - 1 - (Math.random() * 2 | 0)), ops = [menor, menor + 1, menor + 2]; let sel = 1, msg = 'Quantos dentinhos ela tem?', errou = [], certo = false;
  if (!ops.includes(n)) ops[2] = n;
  const onde = i => 58 + i * 62;
  const ok = await rodada(c => {
    bocaDela(c, L); faixa(c, msg, 'B: sair');
    ops.forEach((v, i) => { const x = onde(i) - 20; sinal(c, x, 130, 40, 15, errou.includes(i) ? '#c8c8d0' : certo && v === n ? '#48b848' : i === sel ? '#f8b040' : '#fff6e0'); Font.draw(c, String(v), onde(i) - (Font.width(String(v)) >> 1), 134, '#24243a'); });
  }, async () => {
    for (; ;) {
      const e = await entrada(); if (e.k === 'b') return false;
      if (e.k === 'left') { sel = Math.max(0, sel - 1); continue; } if (e.k === 'right') { sel = Math.min(2, sel + 1); continue; } if (e.k && e.k !== 'a') continue;
      if (e.x !== undefined) { const i = ops.findIndex((_, k) => Math.abs(e.x - onde(k)) < 26); if (i < 0 || e.y < 122) continue; sel = i; }
      if (ops[sel] === n) { certo = true; msg = 'Isso! ' + n + ' dentinhos!'; sfx('good'); await wait(1300); return true; }
      if (!errou.includes(sel)) errou.push(sel); sfx('miss'); msg = 'Conte de novo, um por um!';
    }
  });
  if (!ok) return;
  await say(n + ' dentinhos contados, e nenhum fugiu!', { who: 'TIA JESSIKINHA' }); await depoisDeBrincar({ diversao: 16, carinho: 8 }); await rewardStars('dentinhos', errou.length ? 1 : 3);
}
// os bichinhos do doce aparecem nos dentes: toque neles antes que se escondam (ou setas e A)
async function xoBichinho() {
  const L = dentesDaBoca().map(d => Object.assign(d, { sujo: 0 })), META = 10; let n = 0, sel = 0, setas = false, alvo = -1, desde = 0, fica = 46, msg = '', ate = 0;
  const novo = () => { let k = alvo; while (k === alvo && L.length > 1) k = Math.random() * L.length | 0; alvo = Math.max(0, k); desde = T; }; novo();
  const bicho = (c, x, y) => { const p = (T >> 3) & 1; disc(c, x, y, 7, 6, '#24243a'); disc(c, x, y, 6, 5, '#6ac05a'); [-4, 0, 4].forEach((a, i) => R(c, x + a, y - 9 + ((i + p) & 1), 1, 4, '#24243a')); R(c, x - 3, y - 2, 2, 3, '#ffffff'); R(c, x + 2, y - 2, 2, 3, '#ffffff'); R(c, x - 2, y - 1, 1, 2, '#24243a'); R(c, x + 3, y - 1, 1, 2, '#24243a'); R(c, x - 2, y + 3, 5, 1, '#24243a'); };
  await partida(40, (c, q) => {
    bocaDela(c, L); if (T - desde > fica) novo(); bicho(c, L[alvo].x, L[alvo].y); if (setas) { const d = L[sel]; R(c, d.x - 9, d.y - 11, 18, 2, '#f8e040'); R(c, d.x - 9, d.y + 10, 18, 2, '#f8e040'); }
    if (T < ate) Font.draw(c, msg, 120 - (Font.width(msg) >> 1), 18, '#ffffff', '#24243a'); faixa(c, 'Xô, bichinho! ' + n + ' de ' + META); barraTempo(c, q);
  }, e => {
    let k = -1; if (e.x !== undefined) { setas = false; if (Math.hypot(e.x - L[alvo].x, e.y - L[alvo].y) < 15) k = alvo; } else if (e.k === 'a') { setas = true; k = sel; } else { setas = true; sel = (sel + (e.k === 'left' || e.k === 'up' ? L.length - 1 : 1)) % L.length; return; }
    if (k === alvo) { n++; sfx('heart'); burst('star', 2, L[alvo].x, L[alvo].y); msg = pick(['Xô!', 'Fora daqui!', 'Limpinho!']); fica = Math.max(26, fica - 2); if (n >= META) return true; novo(); } else { sfx('miss'); msg = 'Escapou!'; } ate = T + 26;
  });
  add({ higiene: 10 }); await fimDaFesta('bichinho', n, META, 'Dez bichinhos para fora! Aqui só mora sorriso.', n ? n + (n > 1 ? ' bichinhos expulsos' : ' bichinho expulso') + '. O resto a escova resolve hoje à noite!' : 'Eles se esconderam bem. A escova acha todos hoje à noite!');
}
const ADESIVOS = ['uma estrela', 'um dente de capa de herói', 'um arco-íris', 'uma joaninha', 'um foguete', 'uma baleia', 'um sol de óculos'];
const naSalinha = () => {
  const bebe = ageM() < 6;
  return { t: 'Tia Jessikinha', who: 'TIA JESSIKINHA', semExtras: true, a: [
    bebe ? ['Olhar a gengiva', 'Ainda não tem dente nenhum, só gengivinha rosa. A Tia Jessikinha mostrou como limpar com a gaze, bem de leve.', 'C'] : ['Contar os dentes', contarDentinhos],
    bebe ? ['Massagem na gengiva', 'Com o dedo limpinho, ela fez uma massagem na gengiva. A Lilívia fechou os olhinhos.', 'R'] : ['Escovar', async () => { await escovarComAMao(); marcar('dentes'); add({ higiene: 20, carinho: 6 }); await say('Bolinha em cima, bolinha embaixo, e a língua também. Brilhou!', { who: 'TIA JESSIKINHA' }); await rewardStars('dentista', 2); }],
    ...(bebe ? [] : [['Xô, bichinho!', xoBichinho]]),
    ['Cadeira que sobe', async () => { place.cadeira = T; for (let k = 0; k < 6; k++) { tone(220 + k * 30, .25, 'triangle', .04); await wait(200); } add({ diversao: 16, carinho: 6 }); marcar('brinquedo'); await say(sortear('cadeira', ['A cadeira subiu, zummm, e desceu. Ela pediu de novo com as duas mãos.', 'Subiu, subiu... parecia um foguete bem devagar.', 'A cadeira foi até lá em cima. Deu para ver o topo da árvore!'])); place.cadeira = 0; }],
    ['Espelhinho', 'Ela olhou no espelhinho e viu uma boca enorme. Era a dela! Gargalhada geral.', 'S'],
    ['Escolher adesivo', async () => { add({ diversao: 14, carinho: 8 }); sfx('good'); burst('star', 4, place.lx, 60); await say('A caixa de adesivos! Ela escolheu ' + sortear('adesivo', ADESIVOS) + ' e colou na própria testa.', { who: 'TIA JESSIKINHA' }); }]
  ] };
};
const turmaDaEspera = () => {   // só criança: duas da salinha e, às vezes, alguém conhecido que já nasceu
  const L = ['sala_teo', 'sala_manu', 'sala_caio', 'sala_iris'].sort(() => Math.random() - .5), amigo = ageM() < 144 && Math.random() < .5 ? pick(['perola', 'dudinha', 'livia', 'benicio', 'henry'].filter(nasceu)) : null;
  return (amigo ? [L[0], L[1], amigo] : L.slice(0, 3)).map((id, i) => actor(id, [34, 88, 142][i]));
};
PLACES.dentista = async function () {
  place.cadeira = 0; place.actors = [actor('papaleco', 30), actor('mamaleca', 84), actor('jessikinha', 140)]; place.lx = 196;
  await say(sortear('dentista', ['A Tia Jessikinha é dentista só de criança. Aqui gente grande espera do lado de fora!', 'Vai lá, filha. A salinha de espera é só da criançada!', 'Olha quanta criança lá dentro. Pode entrar, a mamãe espera aqui.']), { who: 'MAMALECA' });
  if (falaPendente) { const nova = proximaFalaDoLugar(falaPendente); falaPendente = null; if (nova) for (const f of nova) await say(f.txt, { who: f.who }); }   // a conversa é na porta: lá dentro só entra criança
  const entrar = async (bg, gente, lx) => { await fadeTo(1); place.naPorta = null; place.bg = bg; place.anim = place.cena = null; place.actors = gente; place.lx = lx; await fadeTo(0); };
  const turma = turmaDaEspera(), espera = () => entrar('dentista', turma.map(a => actor(a.id, a.x)), 190);
  await espera();
  await say(sortear('espera', ['Oi! Você também veio mostrar os dentes?', 'Eu já fui! Ganhei um adesivo.', 'Senta aqui! Tem peixe de verdade no aquário.', 'O peixe laranja se chama Cenoura. Fui eu que escolhi.']), { who: turma[0].nm });
  await noPonto({ curto: 'Dentista', nome: PLACE_NAMES.dentista, acoes: [
    ['Entrar na salinha', async () => {
      await entrar('dentista_sala', [actor('jessikinha', 56)], 196);
      await say(sortear('jess', ageM() < 6 ? ['Lilívia! Vem cá, deixa a tia ver essa gengivinha linda.', 'Que bebê mais fofa! Hoje é só olhadinha e carinho.'] : ['Lilívia! Cadê o sorriso mais lindo da tia?', 'Próxima sorridente, por favor! Ah, é você, Lilívia!', 'Abre o bocão de jacaré, que a tia quer contar os dentinhos!']), { who: 'TIA JESSIKINHA' });
      await comPessoa(naSalinha()); await say(sortear('jesstchau', ['Tchau, princesa! Escova de manhã e antes de dormir, combinado?', 'Foi a paciente mais valente do dia. Um beijo da tia!', 'Volta logo para a tia contar tudo de novo!']), { who: 'TIA JESSIKINHA' }); await espera();
    }],
    ['Ver o aquário', 'O peixinho abriu e fechou a boca. Ela respondeu do mesmo jeito. Conversa longa.', 'S'],
    ['Brincar junto', 'Os blocos viraram torre, a torre virou barulho, e todo mundo bateu palma.', 'B'],
    ['Sorrisos', 'Cada criança mostrou o seu: um com janelinha, um com dente novo. Todos ganharam.', 'C']] });
  place.lx = 190;
};

// ---------- o estádio do Alfenense ----------
PLACES.es_alfenense = async function () {
  place.lx = 196; place.actors = [actor('papaleco', 30), actor('mamaleca', 84)];
  await say('O Alfenense, o time antigo da cidade, desde 1945! Verde e branco, filha.', { who: 'PAPALECO' });
  await noPonto({ curto: 'Alfenense', nome: PLACE_NAMES.es_alfenense, acoes: [
    ['Chutar pro gol', () => jogarBola('gol', 'CHUTE A GOL', 'GOOOL do Alfenense! O muro verde balançou!', 'A bola passou raspando. O goleiro agradeceu à trave.')],
    ['Ir para o gol', () => jogarBola('defesa', 'LILÍVIA NO GOL', 'Que defesa! Camisa verde número um: Lilívia.', 'Entrou uma, mas ela abraçou a bola depois. Valeu.')],
    ['Fazer a ola', () => jogoOla()],
    ['Gritar Alfenense', passo('Gritou "NENSE!" com os dois braços para cima. O papai quase chorou.', 'note')],
    ['Contar histórias', 'O Papaleco contou que o time nasceu em 1945. Ela quis saber se o time já usa bengala.', 'C']] }); place.lx = 190;
};

// ---------- o Teatro Municipal, na praça da prefeitura ----------
PREDIOS.teatro_alf = (c, x, y) => {
  R(c, x - 1, y + 7, 50, 26, '#24243a'); R(c, x, y + 8, 48, 24, '#f0e4cc'); R(c, x - 2, y + 5, 52, 4, '#24243a'); R(c, x - 1, y + 6, 50, 2, '#a83a4a');
  [3, 41].forEach(a => { R(c, x + a, y + 13, 4, 19, '#d8c8a8'); R(c, x + a - 1, y + 12, 6, 2, '#ffffff'); }); [11, 32].forEach(a => { R(c, x + a, y + 13, 6, 9, '#24243a'); R(c, x + a + 1, y + 14, 4, 7, '#c8384a'); });
  R(c, x + 18, y + 18, 13, 15, '#24243a'); R(c, x + 19, y + 19, 5, 13, '#a83a4a'); R(c, x + 25, y + 19, 5, 13, '#a83a4a'); R(c, x + 16, y + 32, 17, 2, '#d8d0c0'); disc(c, x + 24, y + 12, 4, 3, '#f8dc4a'); R(c, x + 22, y + 11, 1, 1, '#24243a'); R(c, x + 25, y + 11, 1, 1, '#24243a'); R(c, x + 23, y + 13, 2, 1, '#24243a'); placa(c, x, y, 'TEATRO\nMUNICIPAL');
};
NOMES_CURTOS.teatro_alf = 'TEATRO'; PLACE_NAMES.teatro_alf = 'Teatro Municipal de Alfenas'; COBERTOS.push('teatro_alf');
CAR_DEST.teatro_alf = [['MAMALECA', 'Hoje tem passeio no Teatro Municipal, pertinho da prefeitura!'], ['PAPALECO', 'No teatro a gente fala baixinho. Vou treinar desde já.']];
CAR_VOLTA.teatro_alf = [['PAPALECO', 'Bravo! Bis! Agora, para casa.'], ['MAMALECA', 'Ela ainda está agradecendo ao público, olha.']];
CAR_CHEGADA.teatro_alf = 'Chegamos no Teatro Municipal! Deu para ver a prefeitura ali pertinho.';
CENAS.teatro_alf = (c, t) => {   // o palco, com a cortina e os refletores
  R(c, 0, 0, 240, 112, '#3a1a2a'); R(c, 20, 12, 200, 68, '#24243a'); R(c, 24, 16, 192, 64, '#f0c878'); disc(c, 120, 40, 20, 18, '#f8dc90'); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + t / 200; R(c, Math.round(120 + Math.cos(a) * 28), Math.round(40 + Math.sin(a) * 22), 3, 3, '#f8dc90'); }
  const f = Math.round(Math.sin(t / 40) * 2); [0, 1].forEach(l => { for (let i = 0; i < 7; i++) { const x = l ? 210 - i * 8 - f : 22 + i * 8 + f; R(c, x, 14, 8, 66, i % 2 ? '#a82a3c' : '#c8384a'); } }); for (let x = 20; x < 220; x += 20) { R(c, x, 12, 20, 9, '#c8384a'); disc(c, x + 10, 21, 9, 4, '#c8384a'); R(c, x, 12, 20, 2, '#f0c030'); }
  R(c, 10, 80, 220, 6, '#a8683c'); R(c, 10, 80, 220, 1, '#d89a60'); R(c, 0, 86, 240, 26, '#5a2434'); for (let x = 20; x < 230; x += 28) { disc(c, x, 84, 4, 3, '#24243a'); disc(c, x, 83, 3, 2, '#fff6a0'); } for (let x = 4; x < 240; x += 22) { R(c, x, 98, 18, 14, '#24243a'); R(c, x + 1, 99, 16, 13, '#8a2a3c'); R(c, x + 2, 100, 14, 2, '#a84a5a'); }
  faixaNome(c, 'TEATRO MUNICIPAL', '#a83a4a');
};
PLACES.teatro_alf = async function () {
  place.lx = 196; place.actors = [actor('papaleco', 30), actor('mamaleca', 84)];
  await say('O Teatro Municipal, pertinho da prefeitura. Psiu, que a cortina vai abrir!', { who: 'MAMALECA' });
  await noPonto({ curto: 'Teatro', nome: PLACE_NAMES.teatro_alf, acoes: [
    ['Subir no palco', passo('Subiu, olhou a plateia e acenou com as duas mãos. Aplausos de pé!', 'star')],
    ['Espiar a cortina', 'Um olhinho de um lado, um olhinho do outro. "Cadê? Achou!", disse a cortina.', 'B'],
    ['Bater palma', passo('Bateu palma tão animada que começou o espetáculo sozinha.', 'note')],
    ['Fazer careta', 'Cara alegre, cara triste, cara de quem quer lanche. Uma grande artista.', 'B']] }); place.lx = 190;
};
