'use strict';
// ===== Clima e estações: sol, nuvens, chuva, frio e arco-íris. A estação é a do calendário da Lilívia; o tempo muda de manhã, de tarde e de noite =====
// o calendário do jogo acompanha a idade dela: cada noite de sono é uma semana, contada a partir do dia em que nasceu.
// é o mesmo dia da cena do nascimento (cenas.js)
const NASCEU = new Date(2024, 10, 6, 12);
// idade em meses <-> dias de vida (o mês vira no dia do mês em que ela nasceu)
const mesDela = n => new Date(NASCEU.getFullYear(), NASCEU.getMonth() + n, NASCEU.getDate(), 12);
const diasDe = m => { const i = Math.floor(m), a = mesDela(i); return Math.round((a - NASCEU + (mesDela(i + 1) - a) * (m - i)) / 864e5); };
function mesesDe(dias) {
  const d = new Date(NASCEU.getFullYear(), NASCEU.getMonth(), NASCEU.getDate() + dias, 12);
  let m = (d.getFullYear() - NASCEU.getFullYear()) * 12 + d.getMonth() - NASCEU.getMonth(); if (d < mesDela(m)) m--;
  return m + (d - mesDela(m)) / (mesDela(m + 1) - mesDela(m));
}
// quantos dias ela já viveu (jogos salvos antes da semana por noite só têm os meses)
function diasDela() { if (!S) return 0; const m = ageM(); return S.dias !== undefined && Math.floor(mesesDe(S.dias)) === Math.floor(m) ? S.dias : diasDe(m); }
// quantos dias andar nesta noite: 7, ou menos quando há data especial antes disso (o Ano-Novo se comemora na noite do dia 31)
function passoDaSemana() {
  const h = hojeDela(), hoje = dt(h.getFullYear(), h.getMonth() + 1, h.getDate()), falta = d => Math.round((d - hoje) / 864e5);
  const datas = calendario(mais(hoje, 1)).map(x => falta(x.quando) - (x.id === 'anonovo' ? 1 : 0));
  // o dia dela: todo mês no primeiro ano (mesversário), depois uma vez por ano (aniversário)
  const m = hoje.getMonth() + (hoje.getDate() >= NASCEU.getDate() ? 1 : 0), dela = dt(hoje.getFullYear(), m + 1, NASCEU.getDate());
  if (ageM() < 12 || dela.getMonth() === NASCEU.getMonth()) datas.push(falta(dela));
  return Math.min(7, ...datas.filter(n => n > 0));
}
function semanaPassou() { const d = diasDela() + passoDaSemana(); S.dias = d; S.age0 = mesesDe(d); }
function hojeDela() {
  if (QS.has('data')) return new Date(QS.get('data') + 'T12:00:00');
  return new Date(NASCEU.getFullYear(), NASCEU.getMonth(), NASCEU.getDate() + diasDela(), 12);
}
function estacao(d = hojeDela()) { const k = (d.getMonth() + 1) * 100 + d.getDate(); return k >= 1221 || k < 320 ? 'verao' : k < 621 ? 'outono' : k < 922 ? 'inverno' : 'primavera'; }
const CHANCES = { verao: [['sol', 50], ['nublado', 14], ['chuva', 36]], outono: [['sol', 50], ['nublado', 20], ['chuva', 14], ['frio', 16]], inverno: [['sol', 42], ['nublado', 14], ['chuva', 4], ['frio', 40]], primavera: [['sol', 52], ['nublado', 18], ['chuva', 30]] };
const parteDoDia = () => S.min < 720 ? 0 : S.min < 1080 ? 1 : 2;
let _tempoFixo = null;   // usado nos testes
// a chuva é sorteada por dia, como no Sul de Minas: no verão, 2 em cada 7 dias; na seca, 1 por mês. Nunca em dois dias seguidos.
const CHUVA_POR_DIA = { verao: 2 / 7, primavera: 1.5 / 7, outono: 1 / 7, inverno: 1 / 30 };
function sorteio(n) { let h = ((S.born || 1) % 99991) * 31 + n * 7919; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) % 10000 / 10000; }
function diaDeChuva(d) {
  const p = CHUVA_POR_DIA[estacao()], q = p / (1 - p), cai = i => sorteio(i * 3 + 100003) < q;
  if (!cai(d)) return false;
  let antes = 0; while (antes < 20 && cai(d - 1 - antes)) antes++;   // numa sequência, chove um dia sim e um não
  return antes % 2 === 0;
}
function tempoDe(n) {
  const d = Math.floor(n / 3), parte = n - d * 3;
  if (diaDeChuva(d)) {   // o céu fecha antes e só chove num período: à tarde (na seca, em qualquer hora)
    const hora = estacao() === 'inverno' ? Math.floor(sorteio(d + 200003) * 3) : 1;
    if (parte === hora) return 'chuva';
    return parte < hora ? 'nublado' : 'sol';
  }
  const secos = CHANCES[estacao()].filter(c => c[0] !== 'chuva'); let h = sorteio(n) * secos.reduce((s, c) => s + c[1], 0);
  for (const [t, p] of secos) { if (h < p) return t; h -= p; } return 'sol';
}
function tempoAgora() {
  if (!S) return 'sol'; if (_tempoFixo) return _tempoFixo; const n = S.dia * 3 + parteDoDia(), t = tempoDe(n);
  if (S.secou === n && t === 'chuva') return 'arcoiris';
  return t === 'sol' && !isNight() && parteDoDia() && tempoDe(n - 1) === 'chuva' ? 'arcoiris' : t;
}
const chovendo = () => tempoAgora() === 'chuva', fazFrio = () => tempoAgora() === 'frio' && !(mode === 'place' && ['clube_piscina', 'piscina', 'laranjais'].includes(place.bg));
const NOME_TEMPO = { sol: 'Sol', nublado: 'Nublado', chuva: 'Chuva', frio: 'Friozinho', arcoiris: 'Arco-íris' };

// quando a chuva para, ela vai afinando: 0 = acabou de começar a parar, 1 = já parou
let _estiou = -1e9, _temArco = -1;
const ESTIA = 420, estiada = () => Math.max(0, Math.min(1, (T - _estiou) / ESTIA));

// ---------- desenho ----------
function drawArcoIris(c, x, y, r, g = 2) { ['#f0606a', '#f8a04a', '#f8e05a', '#6ac86a', '#5aa8e8', '#a87ae0'].forEach((k, i) => { const q = r - i * g; for (let a = 0; a <= 180; a += 90 / q) R(c, Math.round(x + Math.cos(a * Math.PI / 180) * q), Math.round(y - Math.sin(a * Math.PI / 180) * q), g, g, k); }); }
function drawChuva(c, x, y, w, h, n = 70, forca = 1) {
  for (let i = 0; i < n; i++) { const v = 3 + i % 3, py = (i * 53 + T * v) % (h + 8) - 8, px = ((i * 37 - T * .8 * (1 + i % 2)) % w + w) % w, a = Math.max(0, py), b = Math.min(h, py + 3 + i % 3); if (b > a) R(c, x + px, y + a, 1, b - a, 'rgba(210,232,255,' + (.75 * forca) + ')'); }
}
// o que se vê pela janela do quarto (vidro em 197,12, 32x32)
function janelaTempo(c, night) {
  const t = tempoAgora(); if (t === 'sol') { if (estacao() === 'inverno' && !night) { R(c, 197, 39, 32, 5, '#7ab86a'); disc(c, 224, 34, 5, 4, '#f8d040'); R(c, 223, 38, 2, 5, '#7a4a30'); } return; }
  if (t === 'arcoiris') { c.save(); c.beginPath(); c.rect(197, 12, 32, 32); c.clip(); drawArcoIris(c, 211, 44, 17, 1); c.restore(); return; }
  if (t === 'frio') { R(c, 197, 12, 32, 32, night ? '#28325e' : '#dce8f0'); disc(c, 204, 18, 6, 3, night ? '#3a4676' : '#f4f8fc'); disc(c, 222, 24, 6, 3, night ? '#3a4676' : '#f4f8fc'); [[198, 41, 7], [221, 41, 8], [198, 38, 3], [226, 37, 3]].forEach(([x, y, w]) => R(c, x, y, w, 3, 'rgba(255,255,255,.75)')); return; }
  R(c, 197, 12, 32, 32, night ? '#1a2044' : t === 'chuva' ? '#8a9cb0' : '#b4c4d2'); [[203, 17], [214, 15], [224, 18]].forEach(([x, y]) => { c.save(); c.beginPath(); c.rect(197, 12, 32, 32); c.clip(); disc(c, x + Math.sin(T / 90) * 2, y, 8, 4, night ? '#343c62' : t === 'chuva' ? '#66788c' : '#e4ecf2'); c.restore(); });
  if (t === 'chuva') drawChuva(c, 197, 20, 32, 24, 16);
}
// por cima da cidade e do mapa
function drawTempoRua(c, x, y, w, h, semTinta) {
  const t = tempoAgora();
  const p = estiada();
  if (t === 'chuva') { if (!semTinta) R(c, x, y, w, h, 'rgba(40,60,100,.26)'); drawChuva(c, x, y, w, h, Math.round(w * h / 420)); }
  else if (t === 'arcoiris' && p < 1) { if (!semTinta) R(c, x, y, w, h, 'rgba(40,60,100,' + (.26 * (1 - p)).toFixed(3) + ')'); drawChuva(c, x, y, w, h, Math.round(w * h / 420 * (1 - p) * (1 - p * .5))); }
  else if (t === 'nublado' && !semTinta) R(c, x, y, w, h, 'rgba(70,84,110,.15)');
  else if (t === 'frio') { R(c, x, y, w, h, 'rgba(226,238,250,.2)'); for (let i = 0; i < 4; i++) { const px = ((i * 97 + T * .25) % (w + 120)) - 60; disc(c, x + px, y + (i * 71) % h, 46, 5, 'rgba(255,255,255,.2)'); } }
}
// no carro: a chuva, as gotas escorrendo e o limpador no para-brisa
function tempoNoVidro(c, t) {
  const q = tempoAgora();
  if (q === 'nublado') R(c, 9, 7, 222, 55, 'rgba(70,84,110,.12)');
  if (q === 'frio') { R(c, 9, 7, 222, 55, 'rgba(236,244,252,.22)'); R(c, 9, 54, 222, 8, 'rgba(255,255,255,.3)'); }   // vidro embaçado embaixo
  if (q !== 'chuva') return;
  R(c, 9, 24, 222, 38, 'rgba(40,60,100,.24)'); drawChuva(c, 9, 7, 222, 55, 60);
  for (let i = 0; i < 16; i++) { const x = 14 + (i * 61) % 210, y = 9 + ((i * 23 + Math.floor(t / (5 + i % 4))) % 48); R(c, x, y, 2, 3, 'rgba(232,244,255,.85)'); R(c, x, y - 3, 1, 3, 'rgba(232,244,255,.35)'); }
  const a = (.5 - .5 * Math.cos(t / 16)) * 1.9 + .2;   // vlap, vlop
  [[78, 62], [172, 62]].forEach(([x, y]) => { for (let k = 6; k < 50; k++) R(c, Math.round(x - Math.cos(a) * k), Math.round(y - Math.sin(a) * k), k > 16 ? 3 : 2, 2, '#1a1a26'); });
}
// nos lugares: por cima do cenário ao ar livre, ou só no vidro da janela
const VIDROS = { consultorio: [124, 8, 34, 26], edilene: [102, 14, 56, 36], jhow: [98, 10, 36, 24], thamirez: [102, 14, 32, 24], nany: [152, 20, 66, 24], nana: [102, 10, 32, 22], vovosil: [95, 9, 50, 28], binho: [81, 7, 78, 38], casaedson: [16, 10, 26, 30], casaamalia: [21, 14, 31, 30], casaro: [17, 45, 28, 16], decor: [28, 16, 20, 40], hospital: [162, 16, 56, 30], casapetrous: [129, 10, 34, 30], iluminar: [16, 26, 56, 36] };
const COBERTOS = ['mercadao', 'pedrocao', 'sapato', 'nilson', 'casa_livia', 'casa_henry', 'iluminar', 'es_sabiazinho', 'es_vtc', 'futsal', 'dentrodoonibus'];   // lugares que são dentro de casa ou de um prédio
const LA_FORA = ['parque', 'clube', 'lago', 'laranjais', 'serra', 'quintal', 'dede', 'saopedro', 'praca', 'furnas', 'zoo', 'cultura', 'unifenas', 'feira', 'campo'];
const aoArLivre = bg => LA_FORA.includes(bg) || !!(CIDADES[bg] || (CENAS[bg] && !COBERTOS.includes(bg)));
function arcoNoCeu(c, x = 72, y = 82, r = 60) { if (tempoAgora() !== 'arcoiris' || isNight()) return; _temArco = T; c.save(); c.globalAlpha = .8 * estiada(); drawArcoIris(c, x, y, r, 3); c.restore(); }
// as outras janelas desenhadas nas cenas: o céu delas também é o céu do jogo
const VIDROS_DE_TIPO = [[/^pad_/, [118, 25, 48, 24]], [/^rou_/, [156, 28, 36, 28]], [/^mus_pc$/, [98, 30, 48, 30]], [/^mus_/, [62, 30, 34, 30]], [/^baraviao$/, [16, 30, 118, 44]], [/^(nut|fit|sor|gel)_/, [168, 22, 48, 22]], [/^(beb|cal)_/, [186, 22, 46, 22]], [/^fd_cafe$/, [52, 24, 60, 34]], [/^bt_truta$/, [132, 18, 72, 40]], [/^casa_(livia|henry)$/, [24, 14, 48, 34]], [/^nilson$/, [92, 12, 56, 40]]];
const vidroDe = bg => VIDROS[bg] || (VIDROS_DE_TIPO.find(k => k[0].test(bg)) || [])[1];
function tempoNoLugar(c, bg) {
  const t = tempoAgora(), noite = isNight(); if (t === 'sol' && !noite) return;
  if (aoArLivre(bg)) {
    if (t === 'arcoiris' && estiada() >= 1) return;   // já vem no céu do cenário, atrás de tudo
    drawTempoRua(c, 0, 0, W, 112); return;
  }
  const j = vidroDe(bg); if (!j) return; const [x, y, w, h] = j;
  if (noite) { R(c, x, y, w, h, 'rgba(22,28,66,.9)'); for (let i = 0; i < w * h / 90; i++) if ((T + i * 31) % 100 < 80 && t !== 'chuva' && t !== 'nublado') R(c, x + 2 + (i * 13) % (w - 4), y + 2 + (i * 11) % (h - 4), 1, 1, '#fff8c0'); if (t !== 'chuva' && t !== 'nublado') { disc(c, x + w - 9, y + 8, 4, 4, '#fff2b0'); disc(c, x + w - 7, y + 7, 3, 3, '#161c42'); } R(c, x + (w >> 1), y, 1, h, 'rgba(255,255,255,.35)'); if (t === 'chuva') drawChuva(c, x, y, w, h, Math.round(w * h / 48)); return; }
  if (t === 'arcoiris') { const p = estiada(); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); if (p < 1) { R(c, x, y, w, h, 'rgba(84,98,120,' + (.62 * (1 - p)).toFixed(3) + ')'); drawChuva(c, x, y, w, h, Math.round(w * h / 48 * (1 - p))); } c.globalAlpha = p; drawArcoIris(c, x + (w >> 1), y + h, Math.min(w >> 1, h) - 2, 1); c.restore(); return; }
  R(c, x, y, w, h, t === 'chuva' ? 'rgba(84,98,120,.62)' : t === 'nublado' ? 'rgba(150,164,178,.5)' : 'rgba(232,241,250,.5)');
  if (t === 'chuva') drawChuva(c, x, y, w, h, Math.round(w * h / 48));
}
function drawGuardaChuva(c, x, y) { R(c, x + 8, y - 6, 1, 14, '#6a4a3a'); for (let i = 0; i < 7; i++) { const w = 6 + i * 2.6; R(c, x + 8 - w / 2, y - 12 + i, w, 1, i === 6 ? '#c8306a' : '#f0609a'); } R(c, x + 4, y - 9, 2, 2, '#ffffff'); R(c, x + 11, y - 8, 2, 2, '#ffffff'); R(c, x + 8, y - 14, 1, 2, '#6a4a3a'); }
const pocas = (c, x, y, n) => { for (let i = 0; i < n; i++) disc(c, x + i * 34, y + (i % 2) * 5, 8, 2, '#8ab4dc'); };

// ---------- som de chuva, bem baixinho ----------
let _chuvaSom = null;
setInterval(() => {
  const quer = AC && S && S.sfx && !document.hidden && mode !== 'title' && mode !== 'nasceu' && !sleeping && (chovendo() || estiada() < 1);
  if (quer && !_chuvaSom) try {
    const b = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), d = b.getChannelData(0); let u = 0; for (let i = 0; i < d.length; i++) { u = u * .86 + (Math.random() * 2 - 1) * .14; d[i] = u; }
    const f = AC.createBufferSource(), g = AC.createGain(); f.buffer = b; f.loop = true; g.gain.value = .018; f.connect(g); g.connect(AC.destination); f.start(); f.vol = g; _chuvaSom = f;
  } catch (e) { } else if (quer && _chuvaSom && _chuvaSom.vol) _chuvaSom.vol.gain.value = .018 * (chovendo() ? 1 : 1 - estiada());
  else if (!quer && _chuvaSom) { try { _chuvaSom.stop(); } catch (e) { } _chuvaSom = null; }
}, 700);

// ---------- frases do tempo ----------
const FALA_TEMPO = {
  chuva: ['Olha a chuva na janela! Ploc, ploc, ploc...', 'Dia de chuva: ótimo para bolinho e cobertor.', 'A chuva veio regar as plantinhas.'],
  frio: ['Que friozinho! Cachecol no pescoço da Lilívia.', 'Friozinho bom para um colo quentinho.', 'Hoje o nariz da Lilívia está geladinho.'],
  arcoiris: ['Olha na janela: um arco-íris!', 'A chuva parou e deixou um arco-íris!'],
  nublado: ['Céu de algodão hoje. Que formas têm as nuvens?'],
  sol: ['Que sol bonito lá fora!']
};
const NO_CARRO = {
  chuva: [['PAPALECO', 'Limpador ligado: vlap, vlop. A chuva quis vir junto!'], ['MAMALECA', 'Olha as gotinhas apostando corrida no vidro. Qual vai ganhar?'], ['PAPALECO', 'Com chuva a gente vai devagarinho. Pressa para quê?'], ['MAMALECA', 'O guarda-chuva cor-de-rosa veio, né? Então está tudo certo.']],
  frio: [['MAMALECA', 'Cachecol, casaquinho e mãozinha quente. Pode ir!'], ['PAPALECO', 'Está tão frio que o vidro embaçou. Lilívia, desenha um coração!']],
  arcoiris: [['PAPALECO', 'Olha lá, Lilívia: o arco-íris está mostrando o caminho!'], ['MAMALECA', 'Vermelho, laranja, amarelo... conta as cores comigo?']],
  nublado: [['MAMALECA', 'Aquela nuvem não parece um coelhinho?'], ['PAPALECO', 'Nem sol, nem chuva: tempo perfeito para passear.']],
  sol: [['PAPALECO', 'Que dia de sol! O carro prata está brilhando.'], ['MAMALECA', 'Protetor passado, chapéu na bolsa: hoje o sol caprichou.']]
};
function falaDoCarro() { const t = tempoAgora(), dia = !isNight(); return t === 'sol' && !dia ? null : t === 'nublado' && !dia ? null : sortear('ct:' + t, NO_CARRO[t]); }
// lugares ao ar livre: a chuva para na hora certa
async function chegouComChuva(id) {
  if (!chovendo()) return;
  if (aoArLivre(id)) { S.secou = S.dia * 3 + parteDoDia(); _estiou = T; if (_tempoFixo) _tempoFixo = 'arcoiris'; return void await say('A chuva parou bem na hora! E ainda deixou um arco-íris de presente.', { who: 'PAPALECO' }); }
  if (id === 'bar') { sfx('splash'); await say('"A CHUVA!", gritou o Magal da porta, de braços abertos. O bar inteiro riu: era a frase do Biso!', { who: 'MAGAL' }); grant('achuva'); }
}

// ---------- BRINCAR > lá fora ----------
function foraItem() { const t = tempoAgora(), m = ageM(); if (isNight()) return t === 'chuva' ? 'Ouvir a chuva' : 'Ver as estrelas'; return t === 'chuva' ? (m < 12 ? 'Ouvir a chuva' : 'Pular na poça') : t === 'frio' ? 'Cobertinha' : t === 'nublado' ? 'Ver as nuvens' : t === 'arcoiris' ? 'Ver o arco-íris' : m < 24 ? 'Banho de sol' : 'Empinar pipa'; }
async function brincarFora() {
  const n = foraItem(); passar(20); marcar('fora');
  if (n === 'Pular na poça') await jogoPoca(); else if (n === 'Empinar pipa') await jogoPipa(); else if (n === 'Ver as nuvens') await jogoNuvens();
  else {
    A = { pose: n === 'Cobertinha' ? 'hug' : 'up' }; const L = {
      'Ouvir a chuva': ['Ploc, ploc... A família ficou quietinha ouvindo a chuva no telhado.', 'A chuva cantou uma canção de ninar só para ela.', 'Uma gotinha escorreu no vidro, e a Lilívia seguiu com o dedinho.'],
      'Ver as estrelas': ['O Papaleco apontou: "Aquela que pisca é a sua."', 'Três estrelinhas, um desejo e um bocejo.', 'A Mamaleca contou uma história de estrela que tinha medo do escuro.'],
      'Cobertinha': [ageM() < 24 ? 'Enroladinha na manta, virou um pãozinho quente.' : 'Cobertor, chocolate quentinho e bigode de espuma!', 'Três embaixo da mesma coberta. Quem roubou o pé gelado?', 'Cabaninha de cobertor montada: só entra quem der beijo.'],
      'Ver o arco-íris': ['Vermelho, laranja, amarelo, verde, azul, lilás! Ela contou todas.', 'Será que tem um pote de brigadeiro no fim do arco-íris?', 'A Lilívia acenou para o arco-íris. Ele demorou para ir embora.'],
      'Banho de sol': ['Solzinho da manhã no rostinho. Que delícia!', 'O sol fez carinho nos pezinhos dela.', 'A sombra da Lilívia veio brincar também!']
    }[n]; burst(n === 'Ver as estrelas' ? 'star' : 'heart', 5, 150, 60); sfx('heart'); await say(sortear('fora:' + n, L)); A = {}; add({ diversao: 14, carinho: 18, sono: 3 });
  }
  grant('t_' + tempoAgora()); save();
}
async function jogoPoca() {
  let n = 0, onde = 1, muda = T, pulo = 0, sel = 1; const XS = [46, 120, 194];
  await partida(16, (c, k) => {
    R(c, 0, 0, W, 112, '#8fa4b8'); for (let i = 0; i < 6; i++) disc(c, 20 + i * 42, 10, 28, 11, '#a8bacb'); R(c, 0, 0, W, 10, '#a8bacb'); R(c, 0, 70, W, 42, '#8a8e9a'); R(c, 0, 68, W, 3, '#d8d8d0'); for (let i = 0; i < 12; i++) R(c, i * 22, 88, 11, 1, '#7a7e8a');
    if (T - muda > 95) { muda = T; onde = (onde + 1 + (T % 2)) % 3; } XS.forEach((x, i) => { const g = i === onde; disc(c, x, 101, g ? 27 : 15, g ? 7 : 4, '#5a86b4'); disc(c, x, 100, g ? 24 : 12, g ? 5 : 3, '#a4cdf0'); if (g && (T >> 3) & 1) R(c, x - 8, 97, 5, 1, '#ffffff'); });
    pulo *= .88; lili(c, XS[sel], 102 - Math.sin(Math.min(1, pulo) * Math.PI) * 26, 1.35, { pose: pulo > .05 ? 'up' : undefined }); drawChuva(c, 0, 0, W, 112, 70); R(c, 0, 0, W, 2, '#a8bacb'); Font.draw(c, 'SPLASH: ' + n, 8, 6, '#ffffff', '#383848'); faixa(c, 'Pule na poça maior!'); barraTempo(c, k);
  }, e => { let i = e.x !== undefined ? XS.reduce((m, x, j) => Math.abs(x - e.x) < Math.abs(XS[m] - e.x) ? j : m, 0) : e.k === 'left' ? Math.max(0, sel - 1) : e.k === 'right' ? Math.min(2, sel + 1) : sel; if (e.k === 'left' || e.k === 'right') { sel = i; if (i !== onde) return; } sel = i; pulo = 1; if (i === onde) { n++; sfx('splash'); burst('bubble', 6, XS[i], 88); muda = T; onde = (onde + 1 + Math.floor(Math.random() * 2)) % 3; } else sfx('step'); });
  add({ diversao: 14 + Math.min(18, n), carinho: 6, higiene: -14 });
  await say(n >= 10 ? n + ' splashes! Molhou até o Papaleco, que estava dentro de casa.' : sortear('poca', ['Splash, splash! Bota cheia de água e barriga cheia de risada.', 'A poça perdeu, a Lilívia ganhou. Agora: toalha e abraço!', 'Quem pulou mais? Empate entre ela e o Papaleco.']));
}
async function jogoPipa() {
  let x = 120, v = .4, bom = 0, tot = 0;
  await partida(16, (c, k) => {
    R(c, 0, 0, W, 112, '#8ed0f6'); disc(c, 212, 18, 9, 9, '#ffe066'); [[30, 20], [150, 30]].forEach(([a, b]) => { const q = (a + T * .3) % 280 - 20; disc(c, q, b, 15, 6, '#fff'); disc(c, q + 11, b + 2, 12, 5, '#fff'); }); R(c, 0, 90, W, 22, '#78c868'); R(c, 74, 12, 92, 46, 'rgba(255,255,255,.22)');
    v += (Math.sin(T / 47) + Math.sin(T / 19)) * .035; v = clamp(v, -1.5, 1.5); if (held.left) v -= .09; if (held.right) v += .09; x += v; if (x < 16 || x > 224) { x = clamp(x, 16, 224); v *= -.6; } tot++; if (x > 74 && x < 166) bom++;
    const y = 34 + Math.sin(T / 16) * 5; for (let i = 0; i < 26; i++) R(c, 126 + (x - 126) * i / 26, 80 + (y + 8 - 80) * i / 26, 1, 1, '#ffffff'); for (let i = 0; i < 10; i++) R(c, x - 10 + i, y - i, 20 - i * 2 + 1, 1, i % 4 < 2 ? '#f0508a' : '#f8d040'); for (let i = 0; i < 10; i++) R(c, x - 10 + i, y + i, 20 - i * 2 + 1, 1, i % 4 < 2 ? '#5a8af0' : '#50c080'); for (let i = 0; i < 5; i++) R(c, x + Math.sin(T / 8 + i) * 3, y + 12 + i * 4, 3, 3, ['#f0508a', '#f8d040'][i % 2]);
    lili(c, 116, 106, 1.3, { pose: 'up' }); faixa(c, 'Toque do lado para onde puxar a pipa!'); barraTempo(c, k);
  }, e => { const l = e.k === 'left' ? -1 : e.k === 'right' ? 1 : e.x !== undefined ? (e.x < 120 ? -1 : 1) : 0; if (l) { v += l * .75; tone(l < 0 ? 440 : 520, .06, 'triangle', .04); } });
  const q = bom / Math.max(1, tot); add({ diversao: 14 + Math.round(q * 18), carinho: 6 }); await say(q > .7 ? 'Que mão firme! A pipa dançou no meio do céu o tempo todo.' : sortear('pipa', ['A pipa deu cambalhota, e a Lilívia também.', 'Lá no alto, ela virou um pontinho colorido.', 'Quase enroscou na árvore. Quase!']));
}
const NUVENS = [['Coração', c => { disc(c, 105, 44, 18, 16, '#fff'); disc(c, 135, 44, 18, 16, '#fff'); for (let i = 0; i < 26; i++) R(c, 90 + i * 1.15, 54 + i, 60 - i * 2.3, 1, '#fff'); }], ['Coelho', c => { disc(c, 120, 62, 24, 17, '#fff'); disc(c, 110, 30, 6, 18, '#fff'); disc(c, 130, 30, 6, 18, '#fff'); }], ['Peixe', c => { disc(c, 112, 50, 30, 16, '#fff'); for (let i = 0; i < 20; i++) R(c, 138 + i, 50 - i * .8, 1, i * 1.6 + 1, '#fff'); }], ['Barco', c => { for (let i = 0; i < 16; i++) R(c, 84 + i, 60 + i, 72 - i * 2, 1, '#fff'); for (let i = 0; i < 34; i++) R(c, 121, 24 + i, i * .8, 1, '#fff'); R(c, 118, 22, 2, 38, '#fff'); }], ['Tartaruga', c => { disc(c, 116, 54, 28, 17, '#fff'); disc(c, 150, 54, 10, 8, '#fff'); disc(c, 100, 72, 6, 5, '#fff'); disc(c, 130, 72, 6, 5, '#fff'); }]];
async function jogoNuvens() {
  let certo = 0; const ordem = NUVENS.slice().sort(() => Math.random() - .5).slice(0, 3);
  try { for (const n of ordem) {
    overlay = c => { R(c, 0, 0, W, 112, '#9ac8ec'); R(c, 0, 96, W, 16, '#78c868'); c.save(); c.translate(Math.sin(T / 40) * 4, 0); n[1](c); c.restore(); lili(c, 34, 108, 1, { pose: 'up' }); };
    const op = [n].concat(NUVENS.filter(x => x !== n).sort(() => Math.random() - .5).slice(0, 2)).sort(() => Math.random() - .5), i = await choose(op.map(x => x[0]), { cols: 1, prompt: 'Que forma tem a nuvem?' }); if (i < 0) break;
    if (op[i] === n) { certo++; sfx('good'); burst('star', 5, 120, 50); await say(n[0] + '! Isso mesmo!'); } else { sfx('miss'); await say('Hum... olhando bem, parece mais ' + (n[0] === 'Tartaruga' ? 'uma ' : 'um ') + n[0].toLowerCase() + '!'); }
  } } finally { overlay = null; }
  add({ diversao: 10 + certo * 5, carinho: 10 }); await say('As nuvens foram embora devagarinho, cada uma com seu nome.');
}
