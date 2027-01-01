'use strict';
// ===== Cada cidade tem o seu dia de festa: enfeita a rua, muda a cena e abre uma brincadeira que só existe ali =====
// dias da semana do jogo: 0 é domingo, 6 é sábado. k = a cidade (-1 é Alfenas)
const FESTAS_CIDADE = [
  { k: -1, dias: [0], onde: 'campo', nome: 'jogo do América', placa: null },
  { k: -1, dias: [6], onde: 'feira', nome: 'feira livre', placa: null },
  { k: 0, dias: [6, 3], onde: 'pc_0', nome: 'quermesse na praça', placa: 'QUERMESSE', acao: 'Pescaria', jogo: () => jogoPescaria(), oi: ['MAMALECA', 'Hoje tem quermesse! Bandeirinha, pescaria e canjica quentinha.'], extra: [['Canjica', 'Canjica com canela. O bigode dela ficou branco igual ao do Papai Noel.', 'F', 'f']] },
  { k: 1, dias: [0, 4], onde: 'pc_1', nome: 'passeio de charrete', placa: 'CHARRETE', acao: 'Andar de charrete', jogo: () => passeioDeRodas('charrete'), oi: ['PAPALECO', 'A charrete florida chegou! É elétrica: o cavalinho está de folga.'], extra: [['Escolher as flores', 'Enfeitou a charrete inteira e guardou uma flor para o papai.', 'C']] },
  { k: 2, dias: [0, 3], onde: 'jo_manduzao', nome: 'jogo no Manduzão', placa: 'HOJE TEM JOGO', acao: 'Fazer a ola', jogo: () => jogoOla(), oi: ['PAPALECO', 'Arquibancada cheia! Hoje a torcida vai fazer a ola.'], extra: [['Balançar a faixa', brinca('A faixa era maior que ela. Só dava para ver os pezinhos.', 'star')]] },
  { k: 3, dias: [5, 2], onde: 'pc_3', nome: 'basquete de rua', placa: 'BASQUETE DE RUA', acao: 'Passar a bola', jogo: () => jogoPasse(), oi: ['PAPALECO', 'Dia de basquete de rua! Aqui o segredo é passar para quem está livre.'], extra: [['Girar a bola', 'Tentou girar a bola no dedo. Girou ela em volta da bola.', 'B']] },
  { k: 4, dias: [0], onde: 'tur_sp', nome: 'Paulista sem carros', placa: 'RUA ABERTA', acao: 'Patinete na Paulista', jogo: () => passeioDeRodas('patinete'), oi: ['MAMALECA', 'Domingo a Paulista fecha para os carros: a rua é toda nossa!'], extra: [['Ouvir os músicos', brinca('Dançou com a banda, com o saxofone e com um moço que só estava passando.', 'note')]] },
  { k: 5, dias: [6, 1], onde: 'pc_5', nome: 'festival do folclore', placa: 'FESTIVAL DO FOLCLORE', acao: 'Quem é, quem é?', jogo: () => jogoFolclore(), oi: ['MAMALECA', 'É o festival do folclore! Tem dança, fita colorida e história de arrepiar.'], extra: [['Dança das fitas', () => jogoRitmo(4)]] },
  { k: 6, dias: [6, 2], onde: 'fd_praca', nome: 'feira do Fundinho', placa: 'FEIRA DE ANTIGUIDADES', acao: 'Achar na banca', jogo: () => jogoBanca(), oi: ['MAMALECA', 'Feira de antiguidades no Fundinho! Cada coisa aqui tem uma história.'], extra: [['Ouvir o rádio antigo', brinca('O rádio chiou e ela dançou o chiado.', 'note')]] },
  { k: 7, dias: [5, 1], onde: 'praca_et', nome: 'noite de procurar o ET', placa: 'PROCURA-SE ET', acao: 'Procurar o ET', jogo: () => jogoLanterna(), oi: ['PAPALECO', 'Lanterna na mão! Hoje a cidade inteira procura o ET.'], extra: [['Chapéu de antena', 'Colocou o chapéu de antena e falou "bip" até a hora de dormir.', 'C']] }
];
const diaDaSemana = () => S ? (S.dia || 1) % 7 : 1;
const festaDe = k => FESTAS_CIDADE.find(f => f.k === k && f.dias.includes(diaDaSemana()));
const festaNo = id => FESTAS_CIDADE.find(f => f.onde === id && f.placa && f.dias.includes(diaDaSemana()));

// ---------- dentro do lugar: a festa abre a lista do que fazer ----------
const pontoSemFesta = noPonto;
noPonto = async function (l) {
  const f = festaNo(place.bg); if (!f) return pontoSemFesta(l);
  await say(f.oi[1], { who: f.oi[0] }); marcar('festa');
  const jogar = async () => {
    await f.jogo(); S.festasCid = S.festasCid || {}; S.festasCid[f.k] = (S.festasCid[f.k] || 0) + 1; save();
    if (FESTAS_CIDADE.filter(q => q.jogo).every(q => S.festasCid[q.k])) grant('festeira');
  };
  return pontoSemFesta(Object.assign({}, l, { acoes: [[f.acao, jogar]].concat(f.extra, l.acoes) }));
};
function bandeirolas(c, x, y, w, barriga = 7) { for (let i = 0; i <= w; i++) { const b = Math.round(Math.sin(i / w * Math.PI) * barriga); R(c, x + i, y + b, 1, 1, '#6a5a4a'); if (i % 8 === 2 && i < w - 5) { const k = ['#e8404a', '#f8c830', '#4a86d0', '#48a868', '#f078b0'][(i / 8 | 0) % 5]; R(c, x + i, y + b + 1, 5, 4, k); R(c, x + i, y + b + 5, 2, 2, k); R(c, x + i + 3, y + b + 5, 2, 2, k); } } }
FESTAS_CIDADE.filter(f => f.placa).forEach(f => {
  const id = CIDADES[f.onde] ? CIDADES[f.onde].lugares[0].id : f.onde, antes = CENAS[id];
  CENAS[id] = (c, t) => { antes(c, t); if (!S || !festaNo(f.onde)) return; bandeirolas(c, 0, 22, 120); bandeirolas(c, 120, 22, 120); [[18, 0], [222, 2]].forEach(([x, i]) => { const y = 52 + Math.round(Math.sin(t / 30 + i) * 2); disc(c, x, y, 7, 8, ['#e8407a', '#4a86d0', '#f8c830'][i]); R(c, x, y + 8, 1, 26, '#8a8a94'); }); };
});

// ---------- no mapa: bandeirinhas, barracas, balões e a placa do dia ----------
const transitoSemFesta = drawTransito;
drawTransito = function (c, left, top, frente, corte) {
  if (!frente && viagem) FESTAS_CIDADE.forEach(f => {
    if (!f.placa || f.k !== viagem.cidade || !f.dias.includes(diaDaSemana())) return;
    const l = viagem.lugares.find(q => q.id === f.onde); if (!l || l.x < left - 130 || l.x > left + W + 130 || l.y < top - 90 || l.y > top + EX + 190) return;
    bandeirolas(c, l.x - 62, l.y - 12, 62, 5); bandeirolas(c, l.x, l.y - 12, 62, 5); [-62, 62].forEach((d, i) => { R(c, l.x + d, l.y - 14, 2, 36, '#7a5a3a'); const b = l.y - 24 + Math.round(Math.sin(T / 30 + i * 2) * 2); disc(c, l.x + d, b, 6, 7, '#24243a'); disc(c, l.x + d, b, 5, 6, i ? '#4a86d0' : '#e8407a'); R(c, l.x + d - 2, b - 3, 2, 2, '#ffffff'); });
    if (f.k === 4) { const m = avDe(l.y); [-150, 150].forEach(d => { R(c, l.x + d, m - 12, 3, 24, '#e8702a'); R(c, l.x + d, m - 6, 3, 4, '#ffffff'); R(c, l.x + d, m + 4, 3, 4, '#ffffff'); }); [[-96, '#f8c830'], [-40, '#f078b0'], [26, '#8ad8f8'], [88, '#8ae08a']].forEach(([d, k], i) => { const x = l.x + d; if (i % 2) { disc(c, x, m + 1, 7, 5, k); disc(c, x, m + 1, 5, 3, '#6b6f7c'); } else { R(c, x - 6, m + 1, 13, 1, k); R(c, x, m - 4, 1, 11, k); R(c, x - 4, m - 3, 9, 1, k); R(c, x - 4, m + 5, 9, 1, k); } }); }
    const s = f.placa, w = Font.width(s) + 10, x = Math.round(l.x - w / 2), y = topoDaPlaca(l) - 16; R(c, x - 1, y - 1, w + 2, 15, '#24243a'); R(c, x, y, w, 13, (T >> 5) % 2 ? '#e8407a' : '#d8306a'); Font.draw(c, s, x + 5, y + 3, '#ffffff');
  });
  transitoSemFesta(c, left, top, frente, corte);
};
// domingo a avenida do MASP fica sem carros: o trânsito é montado de novo quando o dia muda
let _ruaFechada = false;
const transitoDeSempre = transito;
transito = function () {
  const fechada = !!(S && festaNo('tur_sp')); if (fechada !== _ruaFechada) { _ruaFechada = fechada; _transito = null; }
  if (_transito) return _transito;
  const L = transitoDeSempre(); if (!fechada) return L;
  const d = noMapa('tur_sp'), m = avDe(d.y * 16); _transito = L.filter(q => q.pedaco !== 'SÃO PAULO' || q.vert || Math.abs(q.fixo - m) > 8); return _transito;
};
const botaoFesta = () => { const [x, y, w, h] = botaoLista(); return [x, y + h + 2, w, 15]; };
function drawBotaoFesta(c) {
  if (!festaDe(viagem.cidade)) return; const [x, y, w, h] = botaoFesta(), s = 'FESTA HOJE'; R(c, x, y, w, h, '#24243a'); R(c, x + 1, y + 1, w - 2, h - 2, (T >> 5) % 2 ? '#ffd84a' : '#ffe88a'); Font.draw(c, s, x + (w >> 1) - (Font.width(s) >> 1), y + 4, '#b0206a');
}
// no mapa das cidades: bandeirinhas em quem está em festa
const regiaoSemFesta = drawRegiao;
drawRegiao = function (c) {
  regiaoSemFesta(c); const v = viagem;
  ORDEM_ALBUM.forEach(k => { if (!festaDe(k)) return; const [x, y] = pontoRegiao(k); if (compacto()) { disc(c, x + 9, y - 6, 3, 4, '#e8407a'); return; } bandeirolas(c, x - 20, y - 31, 40, 4); });
  const [x, y] = pontoRegiao(v.cidade); if (v.convite && v.lugares.some(l => l.id === v.convite && areaDe(l) === v.cidade) && !compacto()) aviso(c, x + 22, y - 20);
};
const textoSemFesta = textoRegiao;
textoRegiao = function () { const r = textoSemFesta(), f = festaDe(viagem.cidade); return f ? [r[0], 'Hoje tem ' + f.nome + '!'] : r; };

// ---------- as brincadeiras ----------
async function fimDaFesta(chave, n, meta, boa, media) { passar(20); add({ diversao: 14 + Math.min(10, n * 2), carinho: 6 }); marcar('brinquedo'); sfx('good'); if (n >= meta) burst('star', 8, 120, 50); await say(n >= meta ? boa : media); await rewardStars('festa_' + chave, n >= meta ? 3 : n ? 1 : 0); }
// Paraguaçu: o anzol vai e vem; toque quando estiver em cima do peixe
async function jogoPescaria() {
  const META = 5, CORES = ['#f86a3a', '#f8c830', '#5ab0f0', '#f078b0', '#8ad060'], P = Array.from({ length: 5 }, (_, i) => ({ x: 30 + i * 45, v: (i % 2 ? 1 : -1) * (.25 + i * .05), cor: CORES[i] })); let n = 0, desce = 0, pego = null, ult = T, msg = '', ate = 0, ax = 120;
  await partida(45, (c, q) => {
    const dt = Math.min(4, T - ult); ult = T; if (!desce) ax = 120 + Math.sin(T / 45) * 92; else { desce += dt; if (desce > 46) { desce = 0; pego = null; } }
    P.forEach(p => { if (p === pego) return; p.x += p.v * dt; if (p.x < 20 || p.x > 220) { p.v *= -1; p.x = clamp(p.x, 20, 220); } });
    R(c, 0, 0, W, 112, '#3a2f6a'); bandeirolas(c, 0, 6, 120); bandeirolas(c, 120, 6, 120); for (let i = 0; i < 8; i++) disc(c, 15 + i * 30, 30 + (i % 2) * 4, 3, 3, (T >> 4) % 8 === i ? '#ffffff' : '#f8e080');
    R(c, 6, 76, 228, 34, '#8a5a34'); R(c, 10, 80, 220, 26, '#e8c880'); for (let i = 0; i < 20; i++) R(c, 14 + i * 11, 84 + (i * 7) % 18, 3, 1, '#c8a050');
    const fundo = 92, y = desce ? desce < 20 ? 42 + (fundo - 42) * desce / 20 : 42 + (fundo - 42) * Math.max(0, 1 - (desce - 20) / 20) : 42;
    P.forEach(p => { const px = p === pego ? ax : p.x, py = p === pego ? y + 6 : fundo, d = Math.sign(p.v); disc(c, px, py, 9, 5, '#24243a'); disc(c, px, py, 8, 4, p.cor); for (let i = 0; i < 5; i++) R(c, px - d * (8 + i), py - i, 1, i * 2 + 1, p.cor); R(c, px + d * 4, py - 2, 2, 2, '#24243a'); R(c, px - 1, py - 7, 3, 3, '#c8c8d4'); });
    R(c, Math.round(ax), 0, 1, y, '#ffffff'); R(c, Math.round(ax) - 3, y, 7, 2, '#c8c8d4'); R(c, Math.round(ax) + 2, y - 3, 2, 4, '#c8c8d4'); if (T < ate) Font.draw(c, msg, 120 - (Font.width(msg) >> 1), 48, '#f8e040', '#24243a');
    faixa(c, 'Peixinhos: ' + n + ' de ' + META + '. Toque para pescar!'); barraTempo(c, q);
  }, () => { if (n >= META && !desce) return true; if (desce) return; desce = 1; const p = P.find(p => Math.abs(p.x + p.v * 20 - ax) < 15); setTimeout(() => { if (p) { pego = p; n++; sfx('heart'); msg = pick(['Pescou!', 'Prenda!', 'Esse é grande!']); p.x = pick([24, 216]); } else { sfx('miss'); msg = 'Quase!'; } ate = T + 40; }, 330); });
  await fimDaFesta('pescaria', n, META, 'Cinco peixinhos! A prenda foi uma bola, um apito e a admiração do papai.', n ? n + (n > 1 ? ' peixinhos' : ' peixinho') + '! A barraca deu um pirulito de brinde.' : 'Os peixes riram, ela também. Canjica para todos!');
}
// Pouso Alegre: a ola vem vindo; toque quando chegar nela
async function jogoOla() {
  const META = 5, EU = 7; let onda = -2, n = 0, ult = T, pulei = -99, valeu = false, msg = '', ate = 0, vel = .05;
  const cores = ['#c8303a', '#f8f8f4', '#24243a', '#f8c830'];
  await partida(50, (c, q) => {
    const dt = Math.min(4, T - ult); ult = T; onda += vel * dt; if (onda > 14) { onda = -3; valeu = false; vel = Math.min(.11, vel + .008); }
    R(c, 0, 0, W, 112, ceuDaCena()); R(c, 0, 28, W, 84, '#a8a8b0'); for (let f = 0; f < 3; f++) { R(c, 0, 48 + f * 22, W, 3, '#8a8a94'); for (let i = 0; i < 12; i++) { if (f === 1 && i === EU) continue; const alto = Math.max(0, 1 - Math.abs(onda - i) / 1.3), x = 10 + i * 20, y = 48 + f * 22 - Math.round(alto * 9), k = cores[(i * 3 + f) % 4], pele = PELES[(i * 5 + f * 3) % PELES.length]; R(c, x - 4, y - 10, 9, 10, k); R(c, x - 3, y - 17, 7, 7, pele); R(c, x - 3, y - 18, 7, 3, CABELOS[(i + f * 4) % CABELOS.length]); if (alto > .35) { R(c, x - 6, y - 20, 2, 11, pele); R(c, x + 5, y - 20, 2, 11, pele); } } }
    const p = Math.max(0, 1 - (T - pulei) / 26); { const y = 71 - Math.round(Math.sin(p * Math.PI) * 14); if (bebeDeColo()) { retrato(c, 'mamaleca', 10 + EU * 20, y, .95, { wave: false, prop: null, arms: p > 0 ? 'up' : null }); torcedorLili(c, 30 + EU * 20, 72, .95, p > 0 ? 'maos' : null); } else lili(c, 10 + EU * 20, y, .72, { pose: p > 0 ? 'up' : undefined }); } for (let i = 0; i < 4; i++) R(c, 10 + EU * 20 - 3 + i, 28 + i + Math.round(Math.sin(T / 8) * 2), 7 - i * 2, 1, '#e8407a');
    if (T < ate) Font.draw(c, msg, 120 - (Font.width(msg) >> 1), 12, '#e8407a', '#ffffff'); faixa(c, 'Ola: ' + n + ' de ' + META + '. Toque quando chegar nela!'); barraTempo(c, q);
  }, () => { if (n >= META) return true; if (T - pulei < 20) return; pulei = T; const d = onda - EU; if (Math.abs(d) < 1.3 && !valeu) { valeu = true; n++; msg = pick(['Oooola!', 'Perfeito!', 'Na hora certa!']); sfx('good'); burst('star', 3, 150, 40); } else { msg = d < 0 ? 'Cedo!' : 'Passou!'; sfx('miss'); } ate = T + 34; });
  await fimDaFesta('ola', n, META, 'A ola deu a volta no estádio inteiro por causa dela!', n ? 'A torcida aprendeu a ola com a ' + (bebeDeColo() ? 'Mamaleca' : 'Lilívia') + '. Mais ou menos.' : 'Ela fez a ola dela, no tempo dela. O estádio que se ajeite.');
}
// Franca: três amigos pedem a bola; passe para quem está sem marcação
async function jogoPasse() {
  const META = 8, XS = [50, 120, 190]; let livre = 1, n = 0, sel = 1, bola = null, msg = '', ate = 0, erro = -99; const novo = () => { const a = livre; while (a === livre) livre = Math.floor(Math.random() * 3); };
  const jogador = (c, x, y, k, cor, braco) => { const p = (T >> 4) & 1; R(c, x - 5, y - 8, 4, 8, PELES[k]); R(c, x + 2, y - 8, 4, 8, PELES[k]); R(c, x - 7, y - 24, 14, 17, '#24243a'); R(c, x - 6, y - 23, 12, 15, cor); R(c, x - 5, y - 35, 11, 11, PELES[k]); R(c, x - 5, y - 37, 11, 5, CABELOS[k % CABELOS.length]); R(c, x - 3, y - 30, 2, 2, '#24243a'); R(c, x + 3, y - 30, 2, 2, '#24243a'); if (braco) { R(c, x - 11, y - 37 - p * 2, 4, 15, PELES[k]); R(c, x + 8, y - 37 - p * 2, 4, 15, PELES[k]); } };
  await partida(28, (c, q) => {
    R(c, 0, 0, W, 112, ceuDaCena()); R(c, 0, 34, W, 78, '#d08a58'); R(c, 0, 34, W, 2, '#ffffff'); disc(c, 120, 108, 50, 18, '#ffffff'); disc(c, 120, 108, 48, 16, '#c87c4a');
    XS.forEach((x, i) => { jogador(c, x, 76, (i * 3 + 1) % PELES.length, '#e8702a', i === livre); if (i !== livre) jogador(c, x + Math.round(Math.sin(T / 12 + i) * 4), 84, (i * 2 + 4) % PELES.length, '#4a5ac0'); if (i === sel) for (let j = 0; j < 4; j++) R(c, x - 3 + j, 30 + j, 7 - j * 2, 1, '#e8407a'); });
    if (bebeDeColo()) { retrato(c, 'mamaleca', 118, 111, 1.2, { wave: false, prop: null }); torcedorLili(c, 82, 111, 1.2, null); } else lili(c, 120, 110, .8, {}); if (bola) { const k = Math.min(1, (T - bola.t) / 14); disc(c, 120 + (bola.x - 120) * k, 92 - 32 * k - Math.sin(k * Math.PI) * 14, 6, 6, '#24243a'); disc(c, 120 + (bola.x - 120) * k, 92 - 32 * k - Math.sin(k * Math.PI) * 14, 5, 5, '#f08a3a'); if (k >= 1) bola = null; } else { const b = 100 - Math.abs(Math.round(Math.sin(T / 8) * 8)); disc(c, 138, b, 6, 6, '#24243a'); disc(c, 138, b, 5, 5, '#f08a3a'); }
    if (T < ate) Font.draw(c, msg, 120 - (Font.width(msg) >> 1), 10, '#e8407a', '#ffffff'); faixa(c, 'Passes: ' + n + ' de ' + META + '. Quem está livre?'); barraTempo(c, q);
  }, e => {
    if (n >= META) return true; if (T - erro < 24 || bola) return; if (e.k === 'left') { sel = Math.max(0, sel - 1); return; } if (e.k === 'right') { sel = Math.min(2, sel + 1); return; } if (e.k && e.k !== 'a') return;
    if (e.x !== undefined) sel = e.x < 85 ? 0 : e.x < 155 ? 1 : 2; bola = { x: XS[sel], t: T }; if (sel === livre) { n++; sfx('heart'); msg = pick(['Boa!', 'Que passe!', 'Isso!']); novo(); } else { erro = T; sfx('miss'); msg = 'Marcado!'; } ate = T + 30;
  });
  await fimDaFesta('passe', n, META, 'Oito passes e uma cesta no final! O time já pediu o telefone ' + (bebeDeColo() ? 'da Mamaleca.' : 'dela.'), n > 2 ? n + ' passes certinhos. Basquete se joga junto!' : bebeDeColo() ? 'A Mamaleca preferiu rir com a Lilívia. Também é uma tática.' : 'Ela preferiu abraçar a bola. Também é uma tática.');
}
// Olímpia: a dica fala de um personagem do folclore; toque em quem é
const DO_FOLCLORE = [
  ['SACI', ['Pula numa perna só.', 'Usa um gorrinho vermelho.', 'Anda dentro do redemoinho.'], (c, x, y) => { y -= Math.abs(Math.round(Math.sin(T / 12) * 5)); R(c, x - 2, y - 14, 5, 14, '#57341f'); R(c, x - 6, y - 20, 13, 9, '#d8302c'); R(c, x - 5, y - 32, 11, 12, '#57341f'); R(c, x - 6, y - 37, 13, 6, '#e8303a'); R(c, x + 3, y - 42, 6, 6, '#e8303a'); R(c, x - 3, y - 27, 2, 2, '#fff'); R(c, x + 2, y - 27, 2, 2, '#fff'); R(c, x - 2, y - 23, 5, 1, '#fff'); }],
  ['IARA', ['Mora no rio e canta bonito.', 'Tem cauda de peixe.', 'Penteia o cabelo na beira da água.'], (c, x, y) => { disc(c, x, y - 2, 20, 5, '#4aa8d8'); for (let i = 0; i < 16; i++) R(c, x - 5 + Math.round(i * .5), y - 18 + i, 11 - Math.round(i * .5), 1, i % 3 ? '#2a9a7a' : '#4ac8a0'); R(c, x + 4, y - 7, 9, 3, '#4ac8a0'); R(c, x - 6, y - 26, 12, 9, '#f078b0'); R(c, x - 8, y - 38, 16, 22, '#1a3a2a'); R(c, x - 5, y - 36, 10, 11, '#c8905a'); R(c, x - 5, y - 26, 10, 7, '#2a9a7a'); R(c, x - 3, y - 31, 2, 2, '#24243a'); R(c, x + 2, y - 31, 2, 2, '#24243a'); disc(c, x + 6, y - 37, 2, 2, '#f8e040'); }],
  ['CURUPIRA', ['Tem os pés virados para trás.', 'O cabelo parece fogo.', 'Cuida dos bichos da mata.'], (c, x, y) => { R(c, x - 5, y - 12, 4, 10, '#a8683c'); R(c, x + 2, y - 12, 4, 10, '#a8683c'); R(c, x - 10, y - 3, 8, 3, '#a8683c'); R(c, x - 3, y - 3, 8, 3, '#8a5230'); R(c, x - 6, y - 22, 13, 11, '#3a8a3a'); R(c, x - 5, y - 33, 11, 11, '#a8683c'); const f = (T >> 3) & 1; [-6, -2, 2, 6].forEach((a, i) => { R(c, x + a - 1, y - 40 - ((i + f) % 2) * 3, 4, 10, i % 2 ? '#f8a020' : '#e8502a'); }); R(c, x - 3, y - 28, 2, 2, '#24243a'); R(c, x + 2, y - 28, 2, 2, '#24243a'); }],
  ['BOI-BUMBÁ', ['Dança com fitas coloridas.', 'Tem chifres e uma estrela na testa.', 'Faz "muuu" no meio da festa.'], (c, x, y) => { const d = Math.round(Math.sin(T / 10) * 2); R(c, x - 15, y - 26 + d, 28, 17, '#24243a'); R(c, x - 14, y - 25 + d, 26, 15, '#3a3a52'); for (let i = 0; i < 7; i++) R(c, x - 14 + i * 4, y - 11 + d, 3, 9 - (i % 2) * 2, ['#e8404a', '#f8c830', '#4a86d0', '#48a868'][i % 4]); R(c, x + 8, y - 34 + d, 12, 12, '#24243a'); R(c, x + 5, y - 38 + d, 3, 6, '#f4f0e0'); R(c, x + 19, y - 38 + d, 3, 6, '#f4f0e0'); R(c, x + 13, y - 32 + d, 3, 3, '#f8e040'); R(c, x + 10, y - 29 + d, 2, 2, '#fff'); R(c, x + 17, y - 29 + d, 2, 2, '#fff'); disc(c, x - 2, y - 19 + d, 3, 3, '#e8407a'); }]
];
async function jogoFolclore() {
  const META = 6, XS = [32, 90, 150, 206]; let n = 0, alvo = 0, dica = '', sel = 0, msg = '', ate = 0, feliz = -99, ja = []; const nova = () => { const L = DO_FOLCLORE.flatMap((p, i) => p[1].map(d => [i, d])).filter(([i, d]) => i !== alvo && !ja.includes(d)), q = pick(L.length ? L : DO_FOLCLORE.flatMap((p, i) => p[1].map(d => [i, d]))); [alvo, dica] = q; ja.push(dica); }; nova();
  await partida(60, (c, q) => {
    R(c, 0, 0, W, 112, '#1f4a3a'); disc(c, 196, 22, 11, 11, '#fff6c0'); for (let i = 0; i < 9; i++) { R(c, i * 30 + 2, 10, 5, 74, '#4a3424'); disc(c, i * 30 + 4, 14, 17, 11, i % 2 ? '#2a6a48' : '#348058'); } bandeirolas(c, 0, 24, 240, 6); R(c, 0, 84, W, 28, '#6a8a3a'); R(c, 0, 84, W, 2, '#8aae4a');
    DO_FOLCLORE.forEach((p, i) => { disc(c, XS[i], 99, 18, 4, i === sel ? '#f8e040' : 'rgba(0,0,0,.25)'); p[2](c, XS[i], 98 - (i === alvo && T - feliz < 0 ? 4 : 0)); }); if (T < ate) Font.draw(c, msg, 120 - (Font.width(msg) >> 1), 40, '#f8e040', '#24243a');
    faixa(c, dica, n + ' de ' + META + '   B: pular'); barraTempo(c, q);
  }, e => {
    if (n >= META) return true; if (e.k === 'left') { sel = Math.max(0, sel - 1); return; } if (e.k === 'right') { sel = Math.min(3, sel + 1); return; } if (e.k && e.k !== 'a') return;
    if (e.x !== undefined) sel = XS.reduce((m, x, i) => Math.abs(x - e.x) < Math.abs(XS[m] - e.x) ? i : m, 0);
    if (sel === alvo) { n++; msg = 'É ' + (alvo === 1 ? 'a ' : 'o ') + DO_FOLCLORE[alvo][0] + '!'; sfx('good'); burst('star', 4, XS[sel], 60); if (n < META) nova(); } else { msg = 'Não é não. Olhe a dica!'; sfx('miss'); } ate = T + 46;
  });
  await fimDaFesta('folclore', n, META, 'Acertou todos! O Saci ficou tão contente que pulou com os dois pés. Brincadeira: com um só.', 'Ela deu tchau para cada um pelo nome. Ou quase.');
}
// Uberlândia: o cliente pede um objeto; ache na banca
const DA_BANCA = [
  ['o rádio', (c, x, y) => { R(c, x - 10, y - 14, 20, 14, '#8a4a24'); R(c, x - 8, y - 12, 9, 10, '#e8c890'); disc(c, x + 5, y - 8, 3, 3, '#f8e0a0'); R(c, x + 7, y - 21, 1, 7, '#8a8a94'); }], ['a boneca', (c, x, y) => { R(c, x - 6, y - 10, 12, 10, '#e8507a'); disc(c, x, y - 15, 6, 6, '#f0cdb0'); R(c, x - 6, y - 21, 12, 5, '#6a3a1a'); R(c, x - 3, y - 15, 1, 2, '#24243a'); R(c, x + 2, y - 15, 1, 2, '#24243a'); }],
  ['a xícara', (c, x, y) => { R(c, x - 7, y - 10, 13, 9, '#ffffff'); R(c, x + 6, y - 8, 4, 5, '#ffffff'); R(c, x + 6, y - 7, 2, 3, '#a8784a'); R(c, x - 5, y - 7, 9, 2, '#4a86d0'); R(c, x - 9, y - 1, 17, 1, '#c8d0e0'); }], ['o chapéu', (c, x, y) => { disc(c, x, y - 2, 12, 2, '#c89030'); R(c, x - 6, y - 11, 13, 9, '#d8a850'); R(c, x - 6, y - 5, 13, 2, '#8a3a24'); }],
  ['o livro', (c, x, y) => { R(c, x - 8, y - 17, 15, 17, '#2a7a5a'); R(c, x - 6, y - 17, 2, 17, '#1a5a3a'); R(c, x - 2, y - 13, 7, 2, '#f8e080'); R(c, x - 2, y - 9, 5, 1, '#f8e080'); }], ['o relógio', (c, x, y) => { disc(c, x, y - 9, 9, 9, '#c8921c'); disc(c, x, y - 9, 7, 7, '#ffffff'); R(c, x, y - 14, 1, 6, '#24243a'); R(c, x, y - 9, 4, 1, '#24243a'); R(c, x - 7, y - 20, 4, 3, '#c8921c'); R(c, x + 4, y - 20, 4, 3, '#c8921c'); }],
  ['o vaso', (c, x, y) => { disc(c, x, y - 7, 7, 7, '#4a86d0'); R(c, x - 3, y - 17, 7, 6, '#4a86d0'); R(c, x - 5, y - 18, 11, 2, '#8ac0f8'); R(c, x - 5, y - 8, 11, 2, '#f8e080'); }], ['o carrinho', (c, x, y) => { R(c, x - 11, y - 9, 22, 7, '#e8404a'); R(c, x - 6, y - 14, 12, 5, '#e8404a'); R(c, x - 4, y - 13, 4, 4, '#bfe4f8'); disc(c, x - 6, y - 2, 3, 3, '#24243a'); disc(c, x + 6, y - 2, 3, 3, '#24243a'); }]
];
async function jogoBanca() {
  const META = 7; let L = DA_BANCA.slice().sort(() => Math.random() - .5), alvo = pick(L), n = 0, sel = 0, msg = '', ate = 0; const P2 = i => [36 + (i % 4) * 56, i < 4 ? 60 : 102];
  await partida(45, (c, q) => {
    R(c, 0, 0, W, 112, '#fbe8c8'); for (let i = 0; i < 12; i++) R(c, i * 20, 0, 20, 14, i % 2 ? '#ffffff' : '#c8503a'); for (let i = 0; i < 12; i++) disc(c, i * 20 + 10, 14, 10, 4, i % 2 ? '#ffffff' : '#c8503a'); [60, 102].forEach(y => { R(c, 6, y, 228, 5, '#a8704a'); R(c, 6, y, 228, 1, '#d8a070'); });
    L.forEach((o, i) => { const [x, y] = P2(i); if (i === sel) disc(c, x, y - 9, 18, 15, '#fff6a0'); o[1](c, x, y); }); if (T < ate) Font.draw(c, msg, 120 - (Font.width(msg) >> 1), 20, '#b0206a', '#ffffff');
    faixa(c, 'Você viu ' + alvo[0] + '?', n + ' de ' + META + '   B: pular'); barraTempo(c, q);
  }, e => {
    if (n >= META) return true; const d = { left: -1, right: 1, up: -4, down: 4 }[e.k]; if (d) { sel = (sel + d + 8) % 8; return; } if (e.k && e.k !== 'a') return;
    if (e.x !== undefined) { if (e.y > 110) return; sel = clamp(Math.floor((e.x - 8) / 56), 0, 3) + (e.y < 64 ? 0 : 4); }
    if (L[sel] === alvo) { n++; msg = pick(['Esse mesmo!', 'Achou!', 'Obrigada!']); sfx('good'); const a = alvo; if (n % 2 === 0) L = L.slice().sort(() => Math.random() - .5); while (alvo === a) alvo = pick(L); } else { msg = 'Isso é ' + L[sel][0] + '!'; sfx('miss'); } ate = T + 40;
  });
  await fimDaFesta('banca', n, META, 'Vendeu tudo! A banca vai fechar mais cedo por culpa da Lilívia.', n ? 'Ajudou bastante e ainda fez carinho na boneca antiga.' : 'Ela achou tudo tão bonito que não quis vender nada.');
}
// Varginha: está escuro; a lanterna ilumina onde você tocar. Ache o ET três vezes
async function jogoLanterna() {
  const META = 3, MOITAS = [[28, 62], [78, 92], [122, 58], [170, 90], [214, 64], [34, 104]]; let onde = Math.floor(Math.random() * 6), lx = 120, ly = 74, ax = 120, ay = 74, n = 0, achou = -99, msg = '', ate = 0; const cv2 = document.createElement('canvas'); cv2.width = W; cv2.height = 112; const g = cv2.getContext('2d');
  const noite = c => { R(c, 0, 0, W, 112, '#3a4a8a'); disc(c, 200, 16, 9, 9, '#fff6c0'); for (let i = 0; i < 24; i++) R(c, (i * 53) % 240, (i * 17) % 40, 1, 1, '#ffffff'); R(c, 0, 44, W, 68, '#4a9a5a'); [[60, 46], [150, 44], [196, 48]].forEach(([x, y]) => { R(c, x - 2, y - 4, 4, 10, '#6a4a30'); disc(c, x, y - 10, 13, 9, '#2a7a4a'); }); etzinho(c, MOITAS[onde][0], MOITAS[onde][1] + 2, .75); MOITAS.forEach(([x, y], i) => { const j = i === onde && T % 150 < 24 ? Math.round(Math.sin(T / 2)) : 0; disc(c, x + j, y, 15, 7, '#1f6a3a'); disc(c, x - 5 + j, y - 3, 7, 5, '#3a9a5a'); disc(c, x + 6 + j, y - 2, 6, 4, '#3a9a5a'); }); };
  await partida(60, (c, q) => {
    ax += (lx - ax) * .25; ay += (ly - ay) * .25; noite(g); R(c, 0, 0, W, 112, '#0e1230'); for (let i = 0; i < 24; i++) R(c, (i * 53) % 240, (i * 17) % 40, 1, 1, (T + i * 20) % 120 < 10 ? '#ffffff' : '#6a74b0'); MOITAS.forEach(([x, y], i) => disc(c, x + (i === onde && T % 150 < 24 ? Math.round(Math.sin(T / 2) * 2) : 0), y, 15, 7, '#161c44'));
    for (let j = -24; j <= 24; j++) { const m = Math.round(Math.sqrt(24 * 24 - j * j) * 1.2), y = Math.round(ay) + j, x = Math.max(0, Math.round(ax) - m), w = Math.min(W, Math.round(ax) + m) - x; if (y >= 0 && y < 112 && w > 0) c.drawImage(cv2, x, y, w, 1, x, y, w, 1); }
    if (T < ate) Font.draw(c, msg, 120 - (Font.width(msg) >> 1), 8, '#a8f0a0', '#0e1230'); faixa(c, 'ETs achados: ' + n + ' de ' + META + '. Toque para iluminar!'); barraTempo(c, q);
  }, e => {
    if (T - achou < 50) return; if (n >= META) return true; if (DX[e.k] !== undefined) { lx = clamp(lx + DX[e.k] * 26, 10, 230); ly = clamp(ly + DY[e.k] * 18, 20, 104); } else if (e.x !== undefined) { if (e.y > 112) return; lx = e.x; ly = e.y; } else if (e.k !== 'a') return;
    const [x, y] = MOITAS[onde]; if (Math.hypot(lx - x, ly - y + 8) < 25) { n++; achou = T; msg = pick(['Achou! Bip-bip!', 'Olha ele ali!', 'Ele deu tchau!']); ate = T + 60; sfx('grow'); burst('star', 6, x, y - 10); setTimeout(() => { const a = onde; while (onde === a) onde = Math.floor(Math.random() * 6); }, 900); } else tone(300, .05, 'triangle', .04);
  });
  await fimDaFesta('lanterna', n, META, 'Três vezes! O ET cansou de se esconder e pediu colo.', n ? 'Ela viu, sim. O papai é que piscou na hora.' : 'O ET se escondeu muito bem. Ou está atrás do papai.');
}
