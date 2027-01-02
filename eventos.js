'use strict';
// ===== Churrasco, almoço, jantar e festa de aniversário na casa de amigos e familiares =====
// quem recebe em cada casa
const ANFITRIOES = {
  voinha: ['voinha', 'wandinho'], bisavo: ['bisavo'], thamirez: ['thamirez', 'bruno'], edilene: ['rafa', 'miguel'], rayssa: ['rayssa', 'phelipe', 'benicio'], jhow: ['jhow', 'marina', 'perola'],
  nany: ['nany', 'maciel'], nana: ['nana', 'silas', 'aninha'], tia_te: ['tia_te', 'fabio'], kadu: ['kadu', 'carol', 'dudinha'], casapetrous: ['petrous', 'estela', 'pietro'], casaedson: ['edson', 'iraides'],
  casaamalia: ['amalia', 'matheus', 'mary'], simone: ['simone', 'maira', 'maiara'], vovosil: ['vovo_sil', 'vovo_ivo'], binho: ['binho', 'carla'], pouso: ['anaalice', 'regiane'], casaro: ['ro', 'ju', 'pedrao'],
  napoliana: ['napoliana', 'marcio', 'leticia'], casa_livia: ['livia'], casa_henry: ['henry']
};
const NOME_EVENTO = { churrasco: 'Churrasco', almoco: 'Almoço', jantar: 'Jantar', niver: 'Aniversário' };
const CHAMADO = { churrasco: 'Hoje tem churrasco aqui! Venham com fome.', almoco: 'O almoço está no fogo. Venham almoçar com a gente!', jantar: 'Hoje o jantar é aqui em casa. Venham!', niver: 'Hoje tem festa de aniversário! Não pode faltar.' };
const PRATO = { churrasco: ['A picanha saiu chiando e o pão de alho acabou primeiro.', 'O Papaleco pegou a viola enquanto a carne assava.', 'Teve farofa, vinagrete e muita risada em volta da churrasqueira.'],
  almoco: ['Arroz, feijão, frango com quiabo e angu, do jeito mineiro.', 'Macarronada de domingo: sujou até a ponta do nariz.', 'Comida de fogão, prato cheio e conversa que não acabava.'],
  jantar: ['Caldo quentinho, pão fresco e conversa baixinha.', 'Saiu uma sopa de mandioquinha cheirosa.', 'Pizza feita em casa: cada um escolheu um pedaço.'] };
// antes dos 6 meses ela só olha e sente o cheiro; depois vai experimentando
const pratoDela = tipo => ageM() < 6 ? 'A Lilívia só olhou, sentiu o cheirinho e mamou no colo.' : ageM() < 12 ? 'Para a Lilívia teve frutinha amassada. Ela pediu mais batendo a mão.' : tipo === 'churrasco' ? 'A Lilívia comeu arroz, banana e um pedacinho bem picadinho.' : 'A Lilívia comeu o pratinho dela quase sozinha, com a colher.';

// a mesa fica na frente do pessoal, como mesa de verdade; a churrasqueira, na ponta dela
function mesaDoEvento(c, tipo) {
  const O = '#24243a', chur = tipo === 'churrasco', x = chur ? 46 : 8, w = chur ? 132 : 172, y = 92;
  R(c, x, y, w, 8, O); R(c, x + 1, y + 1, w - 2, 6, '#f4e8d8'); for (let i = 4; i < w - 6; i += 12) R(c, x + i, y + 1, 6, 6, tipo === 'niver' ? '#f8c0d8' : '#e8707a'); R(c, x + 8, y + 8, 4, 12, '#6a4428'); R(c, x + w - 12, y + 8, 4, 12, '#6a4428');
  const prato = (px, comida) => { disc(c, px, y, 9, 3, O); disc(c, px, y - 1, 8, 2, '#f4f4f8'); disc(c, px, y - 3, 5, 2, comida); };
  const copo = px => { R(c, px, y - 9, 5, 9, O); R(c, px + 1, y - 8, 3, 7, '#f8a838'); };
  if (tipo === 'niver') {   // o bolo com a vela, os docinhos e os balões
    R(c, 78, y - 14, 30, 15, O); R(c, 79, y - 13, 28, 13, '#f090b8'); R(c, 79, y - 8, 28, 3, '#fffaf0'); R(c, 92, y - 22, 2, 8, '#58a8d8'); disc(c, 93, y - 24, 2, 3, (T >> 3) % 2 ? '#f8d048' : '#f8a030');
    [24, 44, 138, 158].forEach((px, i) => prato(px, i % 2 ? '#6a3a24' : '#f8e0a0'));
    [[10, '#e8404a'], [188, '#f8c838'], [206, '#58a8d8'], [228, '#5aa86a']].forEach(([px, k], i) => { const by = 20 + Math.round(Math.sin(T / 20 + i * 2) * 3); disc(c, px, by, 7, 9, k); R(c, px, by + 9, 1, 14, O); });
    return;
  }
  (chur ? [64, 94, 128, 160] : [28, 68, 108, 148]).forEach((px, i) => prato(px, tipo === 'churrasco' ? ['#8a3a2a', '#f4e0a0', '#8a3a2a', '#d84a3a'][i] : ['#f8f0d8', '#8a4a2a', '#5aa052', '#e8a838'][i])); (chur ? [78, 142] : [46, 126]).forEach(copo);
  if (tipo !== 'churrasco') { R(c, 80, y - 10, 18, 10, O); R(c, 81, y - 9, 16, 8, '#8a8a98'); R(c, 78, y - 12, 22, 2, O); return; }   // a panela no meio
  const g = 8; R(c, g, 80, 34, 30, O); R(c, g + 1, 81, 32, 28, '#a8543c'); for (let j = 90; j < 108; j += 6) R(c, g + 1, j, 32, 1, '#d89878');
  R(c, g + 3, 82, 28, 8, '#2a2a34'); for (let i = 0; i < 8; i++) R(c, g + 5 + i * 3, 86 + ((T >> 4) + i) % 2, 2, 2, i % 2 ? '#f8a030' : '#e84a30');
  [6, 18].forEach(a => { R(c, g + a, 81, 9, 4, '#8a3a2a'); R(c, g + a - 2, 83, 13, 1, '#c8ccd8'); });
  for (let i = 0; i < 4; i++) { const q = (T / 70 + i / 4) % 1; disc(c, g + 17 + Math.sin(q * 8 + i) * 5, 76 - q * 40, 3 + q * 5, 3 + q * 3, 'rgba(150,150,160,' + (.65 - q * .55) + ')'); }
}

{ const _lugarSemMesa = drawPlace; drawPlace = function (c) { _lugarSemMesa(c); if (place.mesa) mesaDoEvento(c, place.mesa); }; }

async function viverEvento(id, tipo) {
  const casa = ANFITRIOES[id].filter(nasceu), marcado = festasDeHoje().map(x => x.id.slice(6)).find(p => casa.includes(p)), aniversariante = marcado || casa[(S.nEv || 0) % casa.length];
  // na festa, quem faz anos está sempre à mesa
  const donos = tipo === 'niver' && casa.indexOf(aniversariante) > 1 ? [casa[0], aniversariante] : casa.slice(0, 2), keep = { bg: place.bg, actors: place.actors, lx: place.lx, mood: place.mood };
  const atores = [actor('papaleco', 18), actor('mamaleca', 50)].concat(donos.map((p, i) => PEER_MODEL[p] ? par(p, 82 + i * 32) : actor(p, 82 + i * 32)));
  const quem = PEOPLE[donos[0]].nm;
  S.min = Math.max(S.min, tipo === 'jantar' ? 18 * 60 + 30 : tipo === 'niver' ? 15 * 60 : 12 * 60);
  await cena(tipo === 'churrasco' ? 'quintal' : id, atores, 212, async () => {
    place.mesa = tipo; sfx('good');
    if (tipo === 'niver') {
      const dono = PEOPLE[aniversariante].nm;
      await say('Surpresa! Hoje é aniversário: ' + dono + '!', { who: quem === dono ? 'MAMALECA' : quem });
      place.hop = true; await playMelody(PARABENS, .26); place.hop = false; burst('heart', 8, 110, 60); burst('star', 8, 160, 50);
      await say(ageM() < 12 ? 'Ela bateu as mãozinhas e quis pegar a vela.' : 'Ela cantou junto do jeito dela e ajudou a soprar a vela.', { who: 'MAMALECA' });
      await say(ageM() < 12 ? 'Bolo, só com os olhos. Ela ganhou um balão!' : 'Um pedacinho de bolo e um balão para levar.', { who: 'PAPALECO' });
    } else {
      await say(sortear('prato_' + tipo, PRATO[tipo]), { who: quem });
      burst('note', 6, 100, 45); await say(pratoDela(tipo), { who: 'MAMALECA' });
    }
  });
  place.mesa = null; Object.assign(place, keep);
  if (ageM() >= 6) add({ fome: 18 });
  add({ diversao: 18, carinho: 18 }); marcar('ev_' + tipo); save();
  for (const d of donos) await ganharAmizade(PEOPLE[d].nm, 2);
}
// o que dá para viver nesta casa agora: o convite do dia, um aniversário cadastrado ou a hora da refeição
function eventoAgora(id) {
  if (S.evento && S.evento.id === id && S.evento.dia === S.dia && !S.evento.feito) return S.evento.tipo;
  if (S.mesaDia === S.dia) return null;
  if (festasDeHoje().some(f => f.id.startsWith('niver:') && ANFITRIOES[id].includes(f.id.slice(6)))) return 'niver';
  const h = S.min / 60;
  if (h >= 10 && h < 15 && fimDeSemana()) return 'churrasco';
  if (h >= 11 && h < 14) return 'almoco';
  if (h >= 18 && h < 22) return 'jantar';
  return null;
}
Object.keys(ANFITRIOES).forEach(id => {
  const visita = PLACES[id]; if (!visita) return;
  PLACES[id] = async function () {
    const tipo = eventoAgora(id);
    if (tipo) depoisDasPessoas(async () => {
      const convidada = S.evento && S.evento.id === id && S.evento.dia === S.dia && !S.evento.feito;
      const r = convidada ? 0 : await choose([tipo === 'niver' ? 'Ir à festa' : 'Sentar à mesa', 'Só visitar'], { cols: 1, prompt: NOME_EVENTO[tipo] + '!' });
      if (r === 0) { S.mesaDia = S.dia; if (convidada) S.evento.feito = true; await viverEvento(id, tipo); }
    });
    return visita.apply(this, arguments);
  };
});
// o convite de hoje, dia sim dia não, vira um evento na casa de quem chamou
{ const _conviteSemEvento = novoConvite; novoConvite = function () {
  const v = _conviteSemEvento();
  if (v.tipo === 'visita' && ANFITRIOES[v.id] && S.dia % 2 === 0) {
    const tipo = ['almoco', 'churrasco', 'niver', 'jantar'][(S.nEv = (S.nEv || 0) + 1) % 4];
    S.evento = { id: v.id, tipo, dia: S.dia }; v.texto = CHAMADO[tipo]; v.resumo = NOME_EVENTO[tipo] + ': ' + v.resumo;
  }
  return v;
}; }

// ===== Quando começa a chover, alguém grita a frase do Biso =====
let _choviaAntes = false, _chuvaNova = false, _gritoChuva = null;
const noCarroAgora = () => !!viagem || (mode === 'place' && place.bg === 'carro');
setInterval(() => {
  if (!S || mode === 'title' || mode === 'nasceu' || sleeping) return;
  const chove = chovendo(); if (chove && !_choviaAntes) _chuvaNova = true; _choviaAntes = chove; if (!chove) _chuvaNova = false;
  if (!_chuvaNova || dlg || menuUI || fadeA > 0) return;
  _chuvaNova = false;
  const gente = mode === 'place' ? place.actors.filter(a => a.nm && !['laika', 'lessi', 'luna'].includes(a.custom) && !PEER_MODEL[a.id]) : [];
  _gritoChuva = { t0: T, quem: noCarroAgora() ? 'LEMBREI DO BISO' : gente.length ? pick(gente).nm : pick(['PAPALECO', 'MAMALECA']) };
  sfx('splash');
}, 500);
function drawGritoChuva(c, y) {
  const g = _gritoChuva; if (!g || dlg || T - g.t0 > 260) return;
  const t = g.txt || 'A chuuuuva!', w = Math.max(Font.width(t), Font.width(g.quem)) + 14, x = (W - w) >> 1, O = '#24243a';
  R(c, x - 1, y - 1, w + 2, 30, O); R(c, x, y, w, 12, '#e8407a'); Font.draw(c, g.quem, x + ((w - Font.width(g.quem)) >> 1), y + 3, '#ffffff');
  R(c, x, y + 12, w, 16, '#fffaf0'); Font.draw(c, t, x + ((w - Font.width(t)) >> 1), y + 17, '#2a5a9a');
  for (let i = 0; i < 4; i++) R(c, x + (w >> 1) - 4 + i, y + 29 + i, 8 - i * 2, 1, '#fffaf0');
}
// em casa e nas visitas o balão vem por cima da cena; na rua e no carro, por cima da chuva
{ const _falinhaSemChuva = drawFalinha; drawFalinha = function (c) { _falinhaSemChuva(c); if ((mode === 'home' || mode === 'place') && !viagem) drawGritoChuva(c, 20); }; }
{ const _tempoSemGrito = drawTempoRua; drawTempoRua = function (c, x, y, w, h) { _tempoSemGrito.apply(this, arguments); if (viagem || mode === 'town') drawGritoChuva(c, Math.max(y + 44, -EX + 44)); }; }

// ---------- a festa do chá da Dinda: mesa posta, bule, xícaras, biscoito e brinde ----------
async function festaDoCha() {
  const meninas = place.actors.map(a => a.id).filter(i => i === 'aninha' || i === 'malu');
  const e = { passo: 0, cor: '#c8702a', t0: 0, quem: meninas };
  const antes = overlay;
  overlay = telaCheia(c => {
    R(c, 0, -EX, W, EX + 112, '#fbe4ec'); R(c, 0, 82, W, 30, '#c89868'); for (let x = 0; x < W; x += 30) R(c, x, 82, 1, 30, '#b08050');
    const xs = { aninha: 34, malu: 206 };
    retrato(c, 'nana', 72, 92, 2.3);
    e.quem.forEach(id => retrato(c, id, xs[id], 92, 2));
    const st = curStage(), d = DIMS[st], h = st < 2 ? [37, 32][st] : d.leg + d.torso + d.hh - 1; _lili(c, 160, 94, 58 / h);
    // a mesa com toalha
    R(c, 14, 76, 212, 9, '#24243a'); R(c, 15, 77, 210, 7, '#fffaf0'); R(c, 20, 84, 200, 18, '#f090b0'); for (let x = 24; x < 218; x += 16) R(c, x, 84, 8, 18, '#f8b8cc');
    const lugares = [52, 104, 138, 184], cheias = e.passo < 3 ? 0 : e.passo > 3 ? 4 : Math.min(4, Math.floor((T - e.t0) / 30) + 1);
    if (e.passo >= 1) lugares.forEach((x, i) => {
      const sobe = e.passo === 6 ? -12 : 0;
      disc(c, x, 78 + sobe, 10, 2, '#d8d8e8'); R(c, x - 6, 68 + sobe, 12, 9, '#24243a'); R(c, x - 5, 69 + sobe, 10, 7, '#ffffff'); R(c, x + 6, 70 + sobe, 3, 4, '#24243a'); R(c, x - 5, 73 + sobe, 10, 1, '#5ab0e8');
      if (i < cheias) { R(c, x - 5, 69 + sobe, 10, 2, e.cor); if (e.passo >= 3 && e.passo < 6) for (let j = 0; j < 3; j++) { const q = (T / 40 + j / 3 + i / 4) % 1; disc(c, x + Math.sin(q * 7 + i) * (e.passo === 4 ? 7 : 3), 66 - q * 22, 2, 2, 'rgba(255,255,255,' + (.8 - q * .7) + ')'); } }
    });
    if (e.passo >= 1) {   // o prato de biscoitos e o bule (que anda de xícara em xícara na hora de servir)
      disc(c, 121, 77, 15, 3, '#d8d8e8'); const n = e.passo >= 5 ? 2 : 4; for (let i = 0; i < n; i++) { disc(c, 112 + i * 6, 74 - (i & 1) * 2, 3, 3, '#d8a050'); R(c, 112 + i * 6, 74 - (i & 1) * 2, 1, 1, '#6a3a24'); }
      const serve = e.passo === 3 && cheias <= 4 && T - e.t0 < 130, bx = serve ? lugares[cheias - 1] - 16 : 80, by = serve ? 46 : 68;
      disc(c, bx, by + 2, 9, 8, '#5aa8d8'); R(c, bx - 4, by - 9, 8, 3, '#3a88b8'); disc(c, bx, by - 10, 2, 2, '#f8d048'); R(c, bx + 8, by - 2, 7, 3, '#5aa8d8'); R(c, bx - 13, by - 2, 4, 9, '#3a88b8');
      if (serve) for (let y = by; y < 69; y += 3) R(c, bx + 15, y + ((T >> 1) % 3), 2, 2, e.cor);
    }
    if (e.passo >= 5) { disc(c, 150, 66, 4, 4, '#d8a050'); R(c, 149, 65, 1, 1, '#6a3a24'); }   // o biscoito na mãozinha
  });
  try {
    await say('Festa do chá! Senta aqui, minha querida, que hoje a mesa é nossa.', { who: 'MADRINHA NANÁ' });
    e.passo = 1; sfx('ui'); await say('Primeiro a toalha, as xícaras, o bule e os biscoitinhos.', { who: 'MADRINHA NANÁ' });
    const k = await choose(['Chá de morango', 'Chá de camomila', 'Chá de nuvem'], { cols: 1, rows: 3, cancel: false, prompt: 'Qual chá hoje?' });
    e.cor = ['#e8506a', '#e8b838', '#b8d8f8'][k] || e.cor; e.passo = 2; sfx('good');
    await say(['De morango! Vermelhinho, do jeito que eu gosto.', 'De camomila, para ficar bem calminha.', 'De nuvem! Esse só existe na casa da Dinda.'][k] || 'Ótima escolha!', { who: 'MADRINHA NANÁ' });
    e.passo = 3; e.t0 = T; sfx('splash'); await say('A Dinda serviu xícara por xícara, bem devagar. Glub, glub, glub...');
    await choose(['Soprar: fuuu!'], { cols: 1, rows: 1, cancel: false, prompt: 'Cuidado, está quentinho!' });
    e.passo = 4; tone(300, .5, 'sine', .04); await say(ageM() < 24 ? 'Ela fez biquinho e soprou tão forte que babou na xícara.' : 'Ela soprou bem forte, até o vapor sair dançando.');
    if (e.quem.length) { await say('Eu quero o biscoito de coração!', { who: 'ANINHA' }); await say('Não tem de coração, boba. Eu já comi!', { who: 'MALU' }); }
    e.passo = 5; sfx('eat'); await say(ageM() < 6 ? 'Ela só segurou o biscoito e cheirou, bem séria.' : 'Ela pegou um biscoitinho e ofereceu primeiro para a Dinda.');
    await say('Para mim? Muito obrigada, minha querida!', { who: 'MADRINHA NANÁ' });
    e.passo = 6; sfx('grow'); burst('heart', 8, 120, 50); burst('star', 6, 60, 40); await say('Tim-tim! Um brinde à melhor afilhada do mundo.', { who: 'MADRINHA NANÁ' });
    add({ diversao: 22, carinho: 24, fome: ageM() >= 6 ? 8 : 0 }); await rewardStars('nana', 3);
  } finally { overlay = antes; }
}
