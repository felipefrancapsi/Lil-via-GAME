'use strict';
// ===== O Papaleco e a banda: na missa da Igreja São Pedro e no ensaio do Estúdio =====
PEOPLE.papaleco_banda = Object.assign({}, PEOPLE.papaleco, { top: '#c8202c', gola: undefined, bottom: '#b89e7c', shoe: '#f4f4f6', wave: false });
// o pessoal da banda, na ordem da foto (o Papaleco é o de vermelho); "som" é o que cada um toca
const BANDA = [
  { id: 'um', som: 'voz', raglan: true, pose: 'joia', p: { skin: '#c48c64', hair: '#161010', style: 'short', beard: 'cavanhaque', glasses: '#2a2a34', top: '#1e1e24', bottom: '#55555e', shoe: '#24242a', ml: false } },
  { id: 'dois', som: 'violao', pose: 'capa', p: { skin: '#c8946c', hair: '#2a1a12', style: 'short', beard: 'cavanhaque', top: '#f8f8f6', bottom: '#e6decc', shoe: '#9a968c' } },
  { id: 'tres', som: 'voz_mao', atras: true, cordao: true, p: { skin: '#8a5a3e', hair: '#140c08', style: 'short', beard: 'rala', glasses: '#2a2a34', top: '#b4d0ee', stripe: '#8aa8cc', bottom: '#c8c8c4', shoe: '#8a5a34', alto: true } },
  { id: 'quatro', som: 'teclado', tam: .9, p: { skin: '#d49c74', hair: '#2c1e16', style: 'short', top: '#1c1c22', bottom: '#c8b494', shoe: '#5a5a62', broad: true } },
  { id: 'papaleco', som: 'violao_voz', colar: true, p: PEOPLE.papaleco_banda },
  { id: 'seis', som: 'pandeiro', tam: 1.05, p: { skin: '#b87c56', hair: '#140e0a', style: 'short', beard: 'cheia', top: '#141418', bottom: '#1c1c22', shoe: '#1a1a20', broad: true } }
];
const ROUPA_DE_ENSAIO = {
  um: { top: '#8a8e9a', bottom: '#3a5688', shoe: '#e8e8ee' }, dois: { top: '#2a4a86', bottom: '#4a5878', shoe: '#3a3a44', hat: '#24243a' },
  tres: { top: '#e8b830', stripe: undefined, bottom: '#3a5688', shoe: '#f4f4f6' }, quatro: { top: '#2f8a5a', bottom: '#55607a', shoe: '#2a2a32' },
  papaleco: { top: '#3c4a5c', bottom: '#4a6a9a', shoe: '#6a4a36' }, seis: { top: '#c86a2a', bottom: '#5a5a66', shoe: '#f0f0f4' }
};
const lugaresBanda = () => EX >= 70
  ? { x: [30, 72, 98, 120, 168, 214], pe: 40, k: 1.45, atras: -13 }
  : { x: [52, 84, 102, 118, 150, 184], pe: 68, k: 1.1, atras: -9 };
const lugaresFoto = () => EX >= 70
  ? { x: [40, 80, 112, 122, 162, 202], pe: 66, k: 1.5, atras: -14 }
  : { x: [56, 88, 112, 120, 152, 184], pe: 92, k: 1.15, atras: -10 };

// ---------- os instrumentos e os detalhes de cada um (coordenadas do boneco: pés em 0, tronco em -30) ----------
function violaoNaMao(c, mexe) {
  for (let i = 0; i < 12; i++) R(c, -5 - i, -21 - Math.round(i * .65), 2, 2, '#6a3a1a'); R(c, -18, -30, 3, 4, '#3a2210');
  disc(c, 3, -17, 7, 6, '#b8743a'); disc(c, -3, -20, 4, 4, '#b8743a'); disc(c, 1, -18, 2, 2, '#3a2210'); R(c, 5, -16, 3, 1, '#3a2210');
  R(c, 2, -20 + (mexe ? 2 : 0), 3, 3, '#e9b894');
}
function microfonePedestal(c) { R(c, 11, -31, 1, 31, '#2a2a32'); R(c, 8, -1, 7, 1, '#2a2a32'); R(c, 4, -32, 8, 1, '#2a2a32'); disc(c, 3, -31, 2, 2, '#4a4a56'); R(c, 2, -32, 1, 1, '#c8c8d4'); }
function detalheDaBanda(c, m, modo, toca, roupa) {
  const mexe = toca && (T >> 3) & 1, alt = m.p.alto ? -6 : 0, pele = m.p.skin;
  if (m.raglan && !roupa) { R(c, -8, -30, 4, 5, '#f6f6f6'); R(c, 4, -30, 4, 5, '#f6f6f6'); R(c, -11, -29, 3, 5, '#f6f6f6'); R(c, 8, -29, 3, 5, '#f6f6f6'); }
  if (m.cordao && !roupa) { for (let i = 0; i < 12; i++) { R(c, -4 + (i > 8 ? i - 8 : 0), -36 + i, 1, 1, '#24242c'); R(c, 3 - (i > 8 ? i - 8 : 0), -36 + i, 1, 1, '#24242c'); } }
  if (m.colar) { R(c, -3, -29, 1, 3, '#eceef4'); R(c, 2, -29, 1, 3, '#eceef4'); R(c, -2, -26, 1, 1, '#eceef4'); R(c, 1, -26, 1, 1, '#eceef4'); R(c, -1, -25, 2, 2, '#eceef4'); R(c, 8, -18, 3, 2, '#1a1a22'); }
  if (modo === 'foto') {
    if (m.pose === 'joia') { R(c, -13, -24, 5, 4, pele); R(c, -12, -28, 2, 4, pele); R(c, -10, -20, 4, 3, roupa ? roupa.top : '#1e1e24'); }
    if (m.pose === 'capa') { disc(c, 0, -7, 9, 7, '#1c1c20'); disc(c, 0, -15, 7, 6, '#1c1c20'); R(c, -3, -28, 6, 12, '#1c1c20'); R(c, -2, -27, 1, 24, '#3a3a42'); R(c, -5, -9, 10, 1, '#3a3a42'); R(c, -4, -29, 4, 3, pele); R(c, 0, -28, 4, 3, pele); }
    return;
  }
  if (m.som === 'violao') violaoNaMao(c, mexe);
  if (m.som === 'violao_voz') { violaoNaMao(c, mexe); microfonePedestal(c); }
  if (m.som === 'voz') microfonePedestal(c);
  if (m.som === 'voz_mao') { disc(c, 2, -31 + alt, 2, 2, '#4a4a56'); R(c, 3, -30 + alt, 2, 6, '#222228'); R(c, 3, -26 + alt, 3, 3, pele); }
  if (m.som === 'teclado') { for (let i = 0; i < 13; i++) { R(c, -10 + Math.round(i * 1.6), -13 + i, 2, 1, '#3a3a44'); R(c, 9 - Math.round(i * 1.6), -13 + i, 2, 1, '#3a3a44'); } R(c, -15, -19, 30, 6, '#24242c'); R(c, -14, -16, 28, 2, '#ffffff'); for (let x = -12; x < 13; x += 4) R(c, x, -16, 1, 1, '#000000'); R(c, -8 + (mexe ? 2 : 0), -20, 3, 2, pele); R(c, 5 - (mexe ? 2 : 0), -20, 3, 2, pele); }
  if (m.som === 'pandeiro') { const y = mexe ? -24 : -22; disc(c, 10, y, 6, 6, '#8a5a30'); disc(c, 10, y, 4, 4, '#f4e8cc'); [[-6, 0], [6, 0], [0, -6], [0, 6]].forEach(([a, b]) => R(c, 9 + a, y + b - 1, 2, 2, '#e8c040')); }
}
function desenhaMusico(c, m, x, y, k, modo, toca, onde) {
  const roupa = onde === 'estudio' ? ROUPA_DE_ENSAIO[m.id] : null;
  const canta = toca && /voz/.test(m.som) && ((T >> 3) + x) & 1;
  drawSized(c, x, y, k * (m.tam || 1), cc => {
    drawPerson(cc, 0, 0, Object.assign({ t: toca ? T : 0, ph: x }, m.p, roupa, canta ? { face: 'uau' } : null));
    detalheDaBanda(cc, m, modo, toca, roupa);
  });
}
function desenhaBanda(c, L, modo, toca, onde) {
  const desenha = m => { const i = BANDA.indexOf(m); desenhaMusico(c, m, L.x[i], L.pe + (m.atras ? L.atras : 0) - (toca && !m.atras && ((T >> 4) + i) % 4 === 0 ? 1 : 0), L.k, modo, toca, onde); };
  BANDA.filter(m => m.atras).forEach(desenha); BANDA.filter(m => !m.atras).forEach(desenha);
}

// ---------- o altar, como na foto ----------
const PEDRAS = ['#ece6da', '#e4ddd0', '#f2eee4', '#d8d4cc', '#e8d8bc', '#dcdad6', '#f0e6d2'];
function santa(c, x, y) {   // Nossa Senhora na peanha de madeira; y = a peanha
  R(c, x - 13, y, 27, 3, '#9a5a32'); R(c, x - 9, y + 3, 19, 3, '#864a28'); R(c, x - 5, y + 6, 11, 3, '#723c20');
  for (let i = 0; i < 24; i++) { const w = 4 + (i >> 2); R(c, x - w, y - 24 + i, w * 2, 1, '#2a8ad8'); }
  R(c, x - 3, y - 22, 6, 21, '#f8f8f8'); R(c, x - 4, y - 12, 8, 11, '#f8f8f8'); R(c, x - 1, y - 17, 2, 2, '#e9b894');
  disc(c, x, y - 27, 4, 4, '#2a8ad8'); disc(c, x, y - 27, 2, 3, '#e9b894'); R(c, x - 10, y - 13, 3, 2, '#e9b894'); R(c, x + 7, y - 13, 3, 2, '#e9b894'); R(c, x - 3, y - 1, 6, 1, '#c8a030');
}
function cruzAzul(c, x, y, h) {   // (x, y) = o alto da cruz
  const br = Math.round(h * .36), by = y + Math.round(h * .24);
  [[7, .12], [5, .2], [3, .35]].forEach(([g, a]) => { R(c, x - 3 - g, y - g, 6 + g * 2, h + g * 2, 'rgba(40,40,255,' + a + ')'); R(c, x - br - g, by - 3 - g, br * 2 + g * 2, 6 + g * 2, 'rgba(40,40,255,' + a + ')'); });
  R(c, x - 3, y, 6, h, '#24160e'); R(c, x - br, by - 3, br * 2, 6, '#24160e'); R(c, x - 2, y + 2, 4, 3, '#f4f0e0');
  const s = '#d8b084'; for (let i = 0; i < br - 3; i++) { const d = Math.round(i * .35); R(c, x - 3 - i, by + 4 - d, 2, 2, s); R(c, x + 1 + i, by + 4 - d, 2, 2, s); }
  disc(c, x + 1, by + 1, 2, 3, s); R(c, x + 1, by - 2, 3, 2, '#4a2a18'); R(c, x - 2, by + 4, 5, Math.round(h * .2), s); R(c, x - 3, by + 4 + Math.round(h * .2), 7, 5, '#f0e8c8'); R(c, x - 1, by + 9 + Math.round(h * .2), 3, Math.round(h * .2), s);
}
function drawAltar(c, chao, em_pe) {   // chao = onde começam os degraus
  const y0 = -EX, alto = EX >= 70 && em_pe;
  for (let y = y0, l = 0; y < chao; y += 9, l++) for (let x = -(l % 3) * 5, i = 0; x < W; x += 14, i++) { R(c, x, y, 14, 9, PEDRAS[(i * 5 + l * 3 + (i * l) % 4) % PEDRAS.length]); R(c, x, y, 1, 9, '#c8c0b0'); R(c, x, y, 14, 1, '#c8c0b0'); }
  R(c, 0, y0, W, 4, '#f8f8fa'); R(c, 0, y0 + 4, W, 2, '#b8b4ac');
  if (alto) { santa(c, 46, chao - 118); cruzAzul(c, 138, chao - 164, 82); } else { santa(c, 22, chao - 30); cruzAzul(c, 135, 2, 30); }
  // a cadeira vermelha e o altar de toalha branca
  R(c, 126, chao - 34, 14, 20, '#8a5230'); R(c, 129, chao - 31, 8, 17, '#c8202c');
  R(c, 36, chao - 22, 176, 12, '#f8f8f6'); R(c, 40, chao - 10, 168, 10, '#d8d0c0'); for (let x = 36; x < 212; x += 4) R(c, x, chao - 10, 2, 2, '#f8f8f6'); R(c, 36, chao - 23, 176, 2, '#ffffff');
  R(c, 196, chao - 31, 7, 4, '#e8b830'); R(c, 198, chao - 27, 3, 3, '#e8b830'); R(c, 196, chao - 24, 7, 2, '#e8b830'); R(c, 197, chao - 34, 5, 3, '#f8f8f6');
  // os degraus pretos e o piso
  for (let i = 0; i < 3; i++) { R(c, 0, chao + i * 6, W, 6, '#24262c'); R(c, 0, chao + i * 6, W, 1, '#6a707c'); }
  const p = chao + 18, fim = 160; R(c, 0, p, W, fim - p, '#dcd4c4');
  for (let i = 0; i < 420; i++) R(c, (i * 97) % W, p + (i * 53) % Math.max(1, fim - p), 1, 1, i % 3 ? '#a89880' : '#f4f0e8');
  for (let x = 0; x < W; x += 40) R(c, x, p, 1, fim - p, '#b4a890'); R(c, 0, p + 22, W, 1, '#b4a890');
  // na missa comum, o alto da tela repete a primeira linha: ela precisa ser lisa
  if (!em_pe) { R(c, 0, 0, W, 4, '#f8f8fa'); R(c, 0, 4, W, 2, '#b8b4ac'); return; }
  // o bico-de-papagaio e a palha do presépio
  R(c, 3, chao + 6, 17, 11, '#e8e0d0'); [[-3, -6], [4, -10], [11, -7], [2, -3], [9, -2], [-1, -12], [13, -12]].forEach(([a, b], i) => { disc(c, 8 + a, chao + 6 + b, 3, 2, i % 3 === 2 ? '#2a7a3a' : '#c8202c'); }); R(c, 10, chao - 2, 2, 2, '#f8d040');
  for (let i = 0; i < 40; i++) R(c, 22 + (i * 7) % 20, chao + 8 + (i * 11) % 9, 4, 1, i % 2 ? '#e8cc80' : '#c8a858');
}

// ---------- o estúdio ----------
function drawEstudio(c, chao = 74) {
  const y0 = -EX;
  R(c, 0, y0, W, chao - y0, '#2a2436');
  for (let y = y0 + 8, l = 0; y < chao - 14; y += 16, l++) for (let x = 6, i = 0; x < W - 10; x += 20, i++) { R(c, x, y, 14, 12, (i + l) % 2 ? '#3a3050' : '#453a60'); for (let j = 2; j < 12; j += 3) R(c, x + 2, y + j, 10, 1, (i + l) % 2 ? '#2e2640' : '#362e4c'); }
  const py = EX >= 70 ? y0 + 26 : 4; const px = EX >= 70 ? 76 : 138; box(c, px, py, 80, 16, { fill: '#24243a', inner: '#f86090' }); Font.draw(c, 'ESTÚDIO', px + 40 - (Font.width('ESTÚDIO') >> 1), py + 5, '#fff0a0');
  const luz = (T >> 4) % 2; disc(c, px + 88, py + 8, 3, 3, luz ? '#ff4a4a' : '#8a2a2a');
  R(c, 0, chao, W, 160 - chao, '#7a5238'); for (let y = chao + 8; y < 160; y += 9) R(c, 0, y, W, 1, '#5a3a26'); R(c, 24, chao + 8, 192, 26, '#8a2a4a'); R(c, 28, chao + 11, 184, 20, '#a83a5a');
  // amplificador e a capa do violão encostada
  R(c, 2, chao - 22, 24, 24, '#1a1a22'); disc(c, 14, chao - 8, 8, 8, '#3a3a48'); disc(c, 14, chao - 8, 3, 3, '#1a1a22'); for (let i = 0; i < 4; i++) R(c, 5 + i * 5, chao - 20, 2, 2, '#e8e8f0');
  disc(c, 226, chao - 8, 9, 9, '#14141a'); disc(c, 226, chao - 18, 7, 7, '#14141a'); R(c, 223, chao - 34, 6, 14, '#14141a');
}
const notasNoAr = (c, L) => { for (let i = 0; i < 5; i++) { const p = ((T * .7 + i * 37) % 100) / 100, x = 24 + i * 46 + Math.round(Math.sin(p * 6 + i) * 6), y = Math.round(L.pe - 50 * L.k - p * 34); c.drawImage(ICON.note, x, y); } };
function publico(c, gesto) {
  const alto = EX >= 70, y = 100, k = alto ? 1.25 : .95, xa = alto ? 46 : 18, xb = alto ? 100 : 222;
  torcedorLili(c, xa, y, k, gesto);
  retrato(c, 'mamaleca', xb, y, k, { wave: gesto === 'palmas', prop: null });
}
// desenha a cena da banda em tela cheia; o: onde ('igreja' ou 'estudio'), modo ('foto' ou 'som'), toca, gesto
function cenaDaBanda(o) {
  overlay = telaCheia(c => {
    const foto = o.modo === 'foto', L = foto ? lugaresFoto() : lugaresBanda(), chao = L.pe - 8;
    if (o.onde === 'igreja') drawAltar(c, chao, true); else drawEstudio(c, chao + 4);
    desenhaBanda(c, L, o.modo, o.toca, o.onde);
    if (o.toca) notasNoAr(c, L);
    if (!foto) publico(c, o.gesto);
    const i = BANDA.findIndex(m => m.id === 'papaleco'), nx = L.x[i], nw = Font.width('PAPALECO') + 8;
    if (!foto) { box(c, nx - (nw >> 1), L.pe + 3, nw, 12, { fill: '#fffaf0', inner: '#f0b0c8' }); Font.draw(c, 'PAPALECO', nx - (nw >> 1) + 4, L.pe + 5, '#303040'); }
  });
}

// ---------- as músicas (originais) ----------
const MUSICAS_DA_MISSA = [
  ['Canto de entrada', [523, 523, 587, 659, 0, 784, 659, 587, 523, 0, 587, 659, 698, 659, 587, 0, 523], .24],
  ['Canto das oferendas', [392, 440, 494, 523, 0, 587, 523, 494, 440, 0, 494, 523, 587, 523, 494, 0, 440], .28],
  ['Canto da comunhão', [659, 0, 587, 523, 0, 587, 659, 0, 659, 698, 659, 587, 0, 523, 494, 523, 0], .34]
];
// cada música da missa dura 10 segundos: a melodia se repete no mesmo ritmo e termina na primeira nota
const DUR_NA_MISSA = 10;
const emDezSegundos = (notas, passo) => { const n = Math.round(DUR_NA_MISSA / passo), L = Array.from({ length: n }, (_, i) => notas[i % notas.length]); L[n - 1] = notas[0]; return L; };
const JEITOS_NA_MISSA = [['Bater palminhas', 'palmas'], ['Cantar junto', 'grito'], ['Mandar beijo', 'maos']];

async function missaComBanda() {
  await fadeTo(1); semRelogio = true; const o = { onde: 'igreja', modo: 'som', toca: false, gesto: null }; cenaDaBanda(o); await fadeTo(0);
  try {
    await say('Na Igreja São Pedro, lá na frente do altar: o Papaleco e a banda!', { who: 'MAMALECA' });
    for (const [nome, notas, passo] of MUSICAS_DA_MISSA) {
      const calma = /comunh/.test(nome);
      const ops = calma ? [['Juntar as mãozinhas', null], ['Ouvir quietinha', null], ['Cantar baixinho', 'grito']] : JEITOS_NA_MISSA;
      const i = await choose(ops.map(x => x[0]), { cols: 1, cancel: false, prompt: nome + ': e a Lilívia?' });
      o.toca = true; o.gesto = (ops[Math.max(0, i)] || ops[0])[1]; A = {};
      const musica = emDezSegundos(notas, passo);
      if (o.gesto === 'palmas') for (let j = 0; j * 2 < musica.length; j++) tone(900, .03, 'square', .025, j * passo * 2);
      await playMelody(musica, passo); o.toca = false; o.gesto = null; sfx('heart'); await wait(300);
    }
    o.gesto = 'palmas';
    await say('No fim, o Papaleco olhou para o banco e sorriu: "Toquei pensando em você, filha."', { who: 'PAPALECO' });
    o.gesto = null;
    if (await choose(['Foto da banda', 'Voltar'], { cols: 2, rows: 1, prompt: 'Vamos guardar esse dia?' }) === 0) await fotoDaBanda('igreja', o);
    marcar('missa'); add({ diversao: 22, carinho: 18 }); grant('banda'); await rewardStars('banda', 3);
  } finally { await fadeTo(1); overlay = tapHandler = null; semRelogio = false; await fadeTo(0); }
}
async function fotoDaBanda(onde, o) {
  o.modo = 'foto'; o.toca = false; o.gesto = null; cenaDaBanda(o);
  await tirarFoto(EX >= 70 ? 112 + Math.min(EX, 118) : 112);
  o.modo = 'som'; cenaDaBanda(o);
}
async function ouvirEnsaio(qual, o) {
  const song = SONGS[qual]; o.toca = true;
  await say('"' + song.n + '"... um, dois, três!', { who: 'PAPALECO' });
  for (const [txt, notes] of song.parts) { lyric(txt); tone(110, .1, 'triangle', .06); await playMelody(notes, 0.3); }
  dlg = null; o.toca = false; sfx('heart');
}

// ---------- o Estúdio ----------
PREDIOS.estudio = (c, x, y) => {
  R(c, x, y + 9, 46, 24, '#24243a'); R(c, x + 1, y + 10, 44, 22, '#4a3a68'); R(c, x + 1, y + 10, 44, 3, '#6a5a90');
  R(c, x + 6, y + 18, 9, 14, '#2a2038'); disc(c, x + 30, y + 22, 8, 7, '#24243a'); c.drawImage(ICON.note, x + 26, y + 18); R(c, x + 40, y + 16, 3, 3, '#ff5a5a');
  placa(c, x, y + 3, 'ESTÚDIO');
};
Object.assign(PLACE_NAMES, { estudio: 'Estúdio do Papaleco' });
Object.assign(CAR_DEST, { estudio: [['PAPALECO', 'Hoje tem ensaio! Vem ouvir a banda, filha.'], ['MAMALECA', 'Leva o protetor de ouvido dela, por favor.']] });
Object.assign(CAR_VOLTA, { estudio: [['PAPALECO', 'O pessoal disse que ela já pode entrar na banda.'], ['MAMALECA', 'Só falta aprender a segurar o pandeiro em vez de morder.']] });
Object.assign(CAR_CHEGADA, { estudio: 'Chegamos no Estúdio! Já dá para ouvir o violão lá de fora.' });
CONVITES.push(['estudio', 'PAPALECO', 'Hoje tem ensaio no Estúdio! Vem ouvir a gente?', 'Ensaio no Estúdio']);
ACH.push(['banda', 'Fã número um do Papaleco']);
PLACES.estudio = async function () {
  semRelogio = true; const o = { onde: 'estudio', modo: 'som', toca: false, gesto: null }; cenaDaBanda(o);
  try {
    await say('Olha quem chegou no ensaio! Senta aí, filha, que essa é para você.', { who: 'PAPALECO' });
    for (let sel = 0; ;) {
      const i = await choose(['Ver o ensaio', 'Pedir música', 'Tocar junto', 'Foto da banda', 'Ir embora'], { cols: 2, start: sel, prompt: 'O que vamos fazer?' });
      if (i < 0 || i > 3) break;
      sel = i;
      if (i === 0) { await ouvirEnsaio(pick(['lilivia', 'nova']), o); add({ diversao: 20, carinho: 14 }); await say(ageM() < 24 ? 'Ela não tirou os olhos do papai, balançando as perninhas.' : 'Ela cantou o final junto com o pessoal da banda!'); }
      else if (i === 1) {
        const k = await choose(['Estrelinha', 'Canção da Lilívia', 'Música nova do Papaleco', 'Voltar'], { cols: 1, rows: 3, prompt: 'Qual música?' });
        if (k < 0 || k > 2) continue;
        await ouvirEnsaio(['estrelinha', 'lilivia', 'nova'][k], o); o.gesto = 'palmas'; add({ diversao: 18, carinho: 12 }); await say(pick(['Palmas! A banda agradeceu fazendo reverência.', 'Ela pediu de novo: "Mais!" A banda obedeceu.'])); o.gesto = null;
      } else if (i === 2) {
        await say(ageM() < 24 ? 'Ela ganhou um chocalho e um lugar de honra na banda!' : 'Ela pegou o pandeiro pequeno. Atenção no ritmo!', { who: 'PAPALECO' });
        overlay = tapHandler = null; await jogoRitmo(); cenaDaBanda(o); add({ diversao: 22, carinho: 10, sono: -5 });
        await say('A banda inteira aplaudiu a musicista mais nova!');
      } else await fotoDaBanda('estudio', o);
      marcar('violao'); grant('violao'); grant('banda'); await flushAch(); await conferirDesejo();
    }
    await rewardStars('estudio', 2);
  } finally { overlay = tapHandler = null; semRelogio = false; }
  place.lx = 190;
};
