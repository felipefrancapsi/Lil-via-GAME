'use strict';
// ===== Bombeiros, ambulância e polícia: um quartel, uma delegacia e um hospital em cada cidade =====

// ---------- a turma de cada cidade (cada uma com a sua gente e o seu jeito de falar) ----------
const bombeiro = (nm, o) => gente(nm, Object.assign({ top: '#c8302a', bottom: '#4a3a2a', hat: '#f2c230' }, o));
const policial = (nm, o) => gente(nm, Object.assign({ top: '#3a4a7a', bottom: '#1c2440', hat: '#1c2440' }, o));
const socorrista = (nm, o) => gente(nm, Object.assign({ top: '#e8803a', bottom: '#1c3a6a' }, o));
// [bombeiros, fala], [polícia, fala], [ambulância, fala], nome do gatinho
const TURMA = {
  ALFENAS: { s: 'alf', gato: 'Mingau', bom: [bombeiro('SARGENTO TIÃO', { beard: 'rala' }), 'Ô de casa! O quartel está de portas abertas para a nossa ajudante.'], pol: [policial('CABO RENATA', { hair: '#3a2418', style: 'long' }), 'Bom dia! Aqui a gente cuida da praça, do trânsito e de quem atravessa.'], soc: [socorrista('ENFERMEIRA JÔ', { skin: '#8a5838', style: 'bob' }), 'A nossa ambulância fica sempre prontinha. Quer conhecer?'] },
  'PARAGUAÇU': { s: 'pg', gato: 'Paçoca', bom: [bombeiro('BOMBEIRA NEIDE', { skin: '#a87048', style: 'bob' }), 'Entra, gente! Aqui o café é coado e a mangueira está enrolada.'], pol: [policial('GUARDA AMARILDO', { hair: '#6a6a70', beard: 'rala' }), 'Cidade pequena, conheço todo mundo. Agora conheço vocês também!'], soc: [socorrista('DOUTORA BELINHA', { hair: '#c89a50', style: 'long' }), 'Que visita boa! A maca está limpinha e o estetoscópio, quentinho.'] },
  'POÇOS DE CALDAS': { s: 'pc', gato: 'Pipoca', bom: [bombeiro('CAPITÃO OLAVO', { hair: '#c8c4c0' }), 'Na serra, o frio é grande e o cuidado com o mato seco é maior ainda.'], pol: [policial('CABO MIRELA', { hair: '#8a4028', style: 'ondas' }), 'Turista atravessa olhando o morro. Eu ensino a olhar a rua primeiro!'], soc: [socorrista('SOCORRISTA DAVI', { skin: '#d8a078' }), 'Subo e desço essas ladeiras o dia todo. Pode espiar a ambulância.'] },
  'POUSO ALEGRE': { s: 'pa', gato: 'Amora', bom: [bombeiro('BOMBEIRO LUCÃO', { skin: '#8a5838', beard: 'rala' }), 'Aqui passa rio, então a gente treina muito com boia e corda.'], pol: [policial('INSPETORA VERA', { hair: '#5a5a60', style: 'bob', glasses: '#24242c' }), 'Regra boa é regra que criança entende. Vamos aprender brincando?'], soc: [socorrista('ENFERMEIRO CAIO', { hair: '#3a2418' }), 'Primeira coisa que eu ensino: calma. Segunda: chamar um adulto.'] },
  FRANCA: { s: 'fr', gato: 'Biscoito', bom: [bombeiro('TENENTE ARLETE', { hair: '#4a2a20', style: 'bob' }), 'Opa! Cuidado com a bota, que aqui em Franca até a nossa é caprichada.'], pol: [policial('GUARDA ZECA', { beard: 'cavanhaque' }), 'Eu apito, o carro para, a família atravessa. Assim é bonito!'], soc: [socorrista('DOUTOR SAMIR', { skin: '#d8a078', glasses: '#24242c', style: 'bald' }), 'Curativo eu tenho de estrelinha e de foguete. Qual ela prefere?'] },
  'SÃO PAULO': { s: 'sp', gato: 'Nuvem', bom: [bombeiro('CABO YOKO', { hair: '#18100c', style: 'long' }), 'Cidade grande, chamado toda hora. Mas para visita a gente sempre arruma um tempinho.'], pol: [policial('POLICIAL JUNINHO', { skin: '#57341f' }), 'Mano, na Paulista é gente para todo lado. De mão dada, sempre!'], soc: [socorrista('MÉDICA PRI', { hair: '#24181a', style: 'bob', glasses: '#8a5a6a' }), 'A moto do socorro passa no corredor. A ambulância agradece quem dá passagem.'] },
  'OLÍMPIA': { s: 'ol', gato: 'Jujuba', bom: [bombeiro('SALVA-VIDAS IARA', { skin: '#a87048', style: 'long' }), 'Perto de tanta piscina, minha regra é uma: criança na água só com adulto junto.'], pol: [policial('GUARDA DOMINGOS', { hair: '#c8c4c0', style: 'bald' }), 'Sol forte, chinelo no pé e olho no sinal. Bem-vindos a Olímpia!'], soc: [socorrista('ENFERMEIRA LURDES', { hair: '#8a8682', style: 'bob' }), 'Protetor solar e água, meu bem. Depois a gente vê a ambulância.'] },
  'UBERLÂNDIA': { s: 'ub', gato: 'Farofa', bom: [bombeiro('MAJOR CLÁUDIO', { beard: 'rala', hair: '#5a5a60' }), 'Trem bão receber vocês! No tempo seco, o cerrado dá trabalho.'], pol: [policial('SARGENTO DIRCE', { skin: '#8a5838', style: 'bob' }), 'Avenida larga engana: parece que dá tempo, mas espera o verde, viu?'], soc: [socorrista('SOCORRISTA TALES', { hair: '#c89a50' }), 'Cê quer ouvir a sirene baixinho? Só um tiquinho, para não assustar.'] },
  VARGINHA: { s: 'vg', gato: 'Tapioca', bom: [bombeiro('BOMBEIRO ASTOLFO', { hair: '#3a2418', beard: 'rala' }), 'Já atendi chamado de luz estranha no céu. Era balão. Desta vez era, né?'], pol: [policial('CABO LUZIA', { hair: '#18100c', style: 'ondas', skin: '#d8a078' }), 'Na terra do ET, até disco voador tem que parar no sinal.'], soc: [socorrista('DOUTOR PLÍNIO', { hair: '#b8b4b0', glasses: '#24242c' }), 'Venham! Aqui a gente cuida de todo mundo, deste planeta ou não.'] }
};
const NOME_DO_SERVICO = { bomb: 'CORPO DE\nBOMBEIROS', deleg: 'DELEGACIA', hosp: 'HOSPITAL' };

// ---------- os prédios no mapa (80 pixels de largura) ----------
const janelinha = (c, x, y) => { R(c, x - 1, y - 1, 9, 9, '#24243a'); R(c, x, y, 7, 7, '#8ab8d8'); R(c, x, y, 7, 1, '#d8f0ff'); R(c, x + 3, y, 1, 7, '#4a5a78'); };
const FACHADA = {
  bomb(c, x, y) {
    R(c, x - 1, y - 7, 66, 40, '#24243a'); R(c, x, y - 6, 64, 38, '#c8382c'); R(c, x - 2, y - 10, 68, 5, '#24243a'); R(c, x - 1, y - 9, 66, 3, '#f4f0e8');
    [4, 24].forEach(a => { R(c, x + a, y + 9, 18, 23, '#24243a'); R(c, x + a + 1, y + 10, 16, 22, '#d8d4cc'); for (let j = 13; j < 30; j += 5) R(c, x + a + 1, y + j, 16, 1, '#a8a49c'); });
    R(c, x + 46, y + 14, 14, 18, '#6a2a22'); janelinha(c, x + 48, y - 1); janelinha(c, x + 8, y - 1); janelinha(c, x + 28, y - 1);
    R(c, x + 67, y - 18, 9, 50, '#24243a'); R(c, x + 68, y - 17, 7, 49, '#b83028'); janelinha(c, x + 68, y - 12); R(c, x + 66, y - 20, 11, 3, '#24243a');
    R(c, x - 14, y + 20, 13, 12, '#24243a'); R(c, x - 13, y + 21, 11, 9, '#d8302a'); R(c, x - 11, y + 22, 5, 4, '#bfe4f8'); disc(c, x - 10, y + 32, 3, 3, '#24243a'); disc(c, x - 3, y + 32, 3, 3, '#24243a'); luzes(c, x - 12, y + 17, 8);
  },
  deleg(c, x, y) {
    R(c, x - 1, y - 5, 66, 38, '#24243a'); R(c, x, y - 4, 64, 36, '#eef2f8'); R(c, x, y + 8, 64, 5, '#2a3a6a'); R(c, x - 2, y - 9, 68, 5, '#24243a'); R(c, x - 1, y - 8, 66, 3, '#2a3a6a');
    [5, 17, 41, 53].forEach(a => { janelinha(c, x + a, y - 1); janelinha(c, x + a, y + 17); });
    R(c, x + 26, y + 15, 12, 17, '#24243a'); R(c, x + 27, y + 16, 10, 16, '#4a6a98'); R(c, x + 32, y + 16, 1, 16, '#24243a');
    disc(c, x + 32, y - 9, 7, 7, '#24243a'); disc(c, x + 32, y - 9, 6, 6, '#f2c230'); Font.draw(c, '★', x + 29, y - 13, '#2a3a6a');
    R(c, x + 68, y - 16, 2, 48, '#8a92a4'); R(c, x + 70, y - 16, 10, 7, '#3f8a48'); disc(c, x + 74, y - 13, 2, 2, '#f8d830');
  },
  hosp(c, x, y) {
    R(c, x - 1, y - 11, 66, 44, '#24243a'); R(c, x, y - 10, 64, 42, '#f6fafc'); R(c, x, y - 10, 64, 3, '#8ac0d8');
    R(c, x + 25, y - 19, 14, 14, '#24243a'); R(c, x + 26, y - 18, 12, 12, '#ffffff'); R(c, x + 31, y - 16, 2, 8, '#e8303a'); R(c, x + 28, y - 13, 8, 2, '#e8303a');
    [5, 16, 42, 53].forEach(a => { janelinha(c, x + a, y - 4); janelinha(c, x + a, y + 11); });
    R(c, x + 25, y + 15, 14, 17, '#24243a'); R(c, x + 26, y + 16, 12, 16, '#bfe4f8'); R(c, x + 31, y + 16, 2, 16, '#8aa0c0');
    R(c, x + 66, y + 14, 22, 16, '#24243a'); R(c, x + 67, y + 15, 20, 13, '#f4f4f8'); R(c, x + 67, y + 23, 20, 2, '#e8803a'); R(c, x + 72, y + 17, 2, 6, '#e8303a'); R(c, x + 70, y + 19, 6, 2, '#e8303a'); R(c, x + 80, y + 17, 6, 5, '#bfe4f8'); disc(c, x + 71, y + 30, 3, 3, '#24243a'); disc(c, x + 83, y + 30, 3, 3, '#24243a'); luzes(c, x + 74, y + 11, 9);
  }
};

// ---------- as cenas ----------
const rua_de_frente = c => { R(c, 0, 96, 240, 16, '#8a8a94'); for (let x = 4; x < 240; x += 24) R(c, x, 103, 12, 2, '#f8d95e'); };
function cenaQuartel(c) {
  fundo(c, '#d8d4cc'); R(c, 8, 26, 172, 62, '#24243a'); R(c, 9, 27, 170, 61, '#c8382c'); R(c, 9, 27, 170, 6, '#f4f0e8');
  [18, 124].forEach(x => { R(c, x, 44, 50, 44, '#24243a'); R(c, x + 2, 46, 46, 42, '#3a2a2a'); });
  c.save(); c.translate(106, 0); R(c, 24, 60, 38, 22, '#d8302a'); R(c, 46, 52, 16, 12, '#d8302a'); R(c, 49, 55, 10, 7, '#bfe4f8'); for (let a = 26; a < 44; a += 5) R(c, a, 55, 2, 5, '#c8ccd8'); R(c, 26, 55, 18, 1, '#c8ccd8'); disc(c, 32, 84, 6, 6, '#14101c'); disc(c, 54, 84, 6, 6, '#14101c'); disc(c, 32, 84, 2, 2, '#c8ccd8'); disc(c, 54, 84, 2, 2, '#c8ccd8'); luzes(c, 47, 49, 14); c.restore();
  [82, 94, 106].forEach(x => { R(c, x, 52, 8, 14, '#c8302a'); disc(c, x + 4, 50, 5, 4, '#f2c230'); }); disc(c, 149, 38, 6, 6, '#f2c230'); disc(c, 149, 38, 3, 3, '#c8382c'); disc(c, 149, 38, 1, 1, '#f2c230');
  faixaNome(c, 'CORPO DE BOMBEIROS', '#a02820'); rua_de_frente(c);
}
// por dentro do caminhão: ela no banco do motorista, a rua no para-brisa com o tempo do jogo
let _sirene = false, _cabine = 'bomb';
const CABINES = { bomb: { cor: '#c8302a', painel: '#3a3a48', chapeu: 'bombeiro', luz: ['#e8303a', '#2a78e8'] }, pol: { cor: '#26388a', painel: '#2a2a3a', chapeu: 'quepe', luz: ['#e8303a', '#2a78e8'] }, amb: { cor: '#eef2f6', painel: '#8a98a8', chapeu: null, luz: ['#e8303a', '#e8303a'] } };
function cabineDoCaminhao(c) {
  const topo = -EX, noite = isNight(), tp = tempoAgora(), cinza = tp === 'chuva' || tp === 'nublado', pisca = _sirene && ((T >> 3) & 1);
  const K = CABINES[_cabine];
  R(c, 0, topo, W, EX + 112, K.cor);
  if (_cabine === 'amb') R(c, 0, topo + 13, W, 3, '#e8803a');
  // para-brisa: ocupa o alto todo
  const y0 = topo + 18, alt = 78 - y0;
  R(c, 8, y0 - 3, 224, alt + 3, '#24243a'); R(c, 11, y0, 218, alt, noite ? '#1d2450' : cinza ? '#a8b8cc' : '#9ed8fc');
  c.save(); c.beginPath(); c.rect(11, y0, 218, alt); c.clip();
  if (noite && !cinza) for (let i = 0; i < 30; i++) if ((T + i * 17) % 90 < 70) R(c, 14 + (i * 53) % 212, y0 + (i * 37) % Math.max(8, alt - 30), 1, 1, '#fff8c0');
  if (!noite && tp === 'sol') disc(c, 200, y0 + 16, 8, 8, '#ffe060');
  [[20, .18], [110, .34], [180, .5]].forEach(([x, f], i) => { const xx = (x + (T >> 3)) % 260 - 20, y = y0 + alt * f, cor = cinza ? '#d8dde6' : noite ? '#3a4270' : '#ffffff'; disc(c, xx, y, 12, 5, cor); disc(c, xx + 10, y + 2, 9, 4, cor); disc(c, xx - 10, y + 2, 8, 3, cor); });
  for (let i = 0; i < 7; i++) { const x = 11 + i * 33, h = 14 + (i * 7) % 12; R(c, x, 66 - h, 28, h, ['#f2c8a0', '#b8d8a8', '#f4a8a0', '#c8b8e8'][i % 4]); R(c, x - 1, 66 - h - 3, 30, 3, '#a85038'); R(c, x + 6, 66 - h + 4, 5, 6, noite ? '#f8e060' : '#5a7a9a'); R(c, x + 18, 66 - h + 4, 5, 6, noite ? '#f8e060' : '#5a7a9a'); }
  R(c, 11, 66, 218, 12, '#8a8a94'); for (let x = 16; x < 225; x += 26) R(c, x, 72, 12, 2, '#f8d95e');
  if (tp === 'chuva') drawChuva(c, 11, y0, 218, alt, Math.round(alt * 1.4));
  c.restore();
  // o giroflex no teto
  [[70, K.luz[0], !pisca], [150, K.luz[1], pisca]].forEach(([x, cor, aceso]) => { R(c, x, topo + 4, 20, 9, '#24243a'); R(c, x + 2, topo + 5, 16, 7, _sirene && aceso ? '#fff2a0' : cor); if (_sirene && aceso) disc(c, x + 10, topo + 9, 18, 9, 'rgba(255,240,140,.4)'); });
  // ela, de capacete
  const st = curStage(), d = DIMS[st], h0 = st < 2 ? [37, 32][st] : d.leg + d.torso + d.hh - 1, k = 82 / h0, x = 96, pe = 98 + ((T >> 4) & 1);
  R(c, x - 30, 26, 60, 60, '#24243a'); R(c, x - 27, 29, 54, 57, '#5a4a4a'); R(c, x - 27, 29, 54, 4, '#7a6666'); R(c, x - 14, 35, 2, 50, '#4a3a3a'); R(c, x + 12, 35, 2, 50, '#4a3a3a');   // o encosto do banco
  _lili(c, x, pe, k); if (K.chapeu) drawChapeu(c, K.chapeu, { x, y: pe }, 0, k);
  // painel, volante e o botão da sirene
  R(c, 0, 78, W, 34, K.painel); R(c, 0, 78, W, 3, '#5a5a6a'); disc(c, 24, 95, 11, 11, '#24243a'); disc(c, 24, 95, 9, 9, '#f4f4f8'); R(c, 24, 89, 1, 7, '#e8303a'); disc(c, 48, 98, 7, 7, '#24243a'); disc(c, 48, 98, 5, 5, '#f4f4f8');
  const giro = Math.round(Math.sin(T / 9) * 3);
  for (let i = 0; i < 70; i++) { const a = i / 70 * 6.283; R(c, Math.round(x + Math.cos(a) * 31) - 2, Math.round(94 + Math.sin(a) * 13) - 2, 4, 4, '#14101c'); }
  R(c, x - 29, 93 + giro, 58, 4, '#14101c'); disc(c, x, 94, 7, 5, '#2a2a3a');
  const pele = (typeof P !== 'undefined' && P.skin) || '#e9b894', aperta = _sirene && ((T >> 3) & 1);
  R(c, 158, 81, 48, 30, '#24243a'); R(c, 160, 83, 44, 26, '#f8d030'); disc(c, 182, aperta ? 92 : 91, 11, aperta ? 5 : 6, '#e8303a'); disc(c, 178, aperta ? 91 : 89, 3, 2, '#ff8a80');
  Font.draw(c, 'SIRENE', 182 - (Font.width('SIRENE') >> 1), 100, '#5a2a10');
  disc(c, x - 25 + giro, 86 - giro, 5, 5, pele);
  if (_sirene) { for (let i = 0; i <= 20; i++) disc(c, x + 18 + (174 - x - 18) * i / 20, 76 + (aperta ? 13 : 10) * i / 20 - Math.sin(i / 20 * 3.14) * 7, 4, 4, i < 7 ? '#b8d8a8' : pele); disc(c, 177, aperta ? 89 : 86, 5, 5, pele); }
  else disc(c, x + 25 + giro, 86 + giro, 5, 5, pele);
}
async function naCabine(sirenando, cena, qual) {
  _sirene = sirenando; _cabine = qual || 'bomb'; const antes = overlay; overlay = telaCheia(cabineDoCaminhao);
  try { await cena(); } finally { overlay = antes; _sirene = false; }
}
function cenaDelegacia(c) {
  fundo(c, '#d8d4cc'); R(c, 20, 30, 150, 58, '#24243a'); R(c, 21, 31, 148, 57, '#eef2f8'); R(c, 21, 52, 148, 7, '#2a3a6a');
  [30, 56, 122, 148].forEach(x => { janelinha(c, x, 39); janelinha(c, x, 66); }); R(c, 84, 62, 22, 26, '#24243a'); R(c, 86, 64, 18, 24, '#4a6a98'); R(c, 95, 64, 1, 24, '#24243a');
  c.save(); c.translate(-48, 0); R(c, 176, 70, 56, 18, '#24243a'); R(c, 177, 71, 54, 15, '#f4f4f8'); R(c, 177, 77, 54, 4, '#2a3a6a'); R(c, 188, 60, 30, 12, '#24243a'); R(c, 189, 61, 28, 11, '#f4f4f8'); R(c, 192, 63, 10, 7, '#bfe4f8'); R(c, 204, 63, 10, 7, '#bfe4f8'); disc(c, 188, 89, 5, 5, '#14101c'); disc(c, 220, 89, 5, 5, '#14101c'); luzes(c, 194, 57, 18); c.restore();
  faixaNome(c, 'DELEGACIA', '#2a3a6a'); rua_de_frente(c);
}
function cenaHospital(c) {
  fundo(c, '#d8d4cc'); R(c, 10, 24, 140, 64, '#24243a'); R(c, 11, 25, 138, 63, '#f6fafc'); R(c, 11, 25, 138, 4, '#8ac0d8');
  R(c, 68, 36, 24, 24, '#24243a'); R(c, 69, 37, 22, 22, '#ffffff'); R(c, 77, 40, 6, 16, '#e8303a'); R(c, 72, 45, 16, 6, '#e8303a');
  [20, 40, 112, 132].forEach(x => { janelinha(c, x, 40); janelinha(c, x, 62); }); R(c, 66, 66, 28, 22, '#24243a'); R(c, 68, 68, 24, 20, '#bfe4f8'); R(c, 79, 68, 2, 20, '#8aa0c0');
  c.save(); c.translate(-34, 0); R(c, 162, 54, 70, 34, '#24243a'); R(c, 163, 55, 68, 31, '#f4f4f8'); R(c, 163, 72, 68, 5, '#e8803a'); R(c, 176, 59, 4, 12, '#e8303a'); R(c, 172, 63, 12, 4, '#e8303a'); R(c, 206, 60, 20, 12, '#bfe4f8'); disc(c, 176, 89, 6, 6, '#14101c'); disc(c, 218, 89, 6, 6, '#14101c'); luzes(c, 186, 50, 20); c.restore();
  faixaNome(c, 'HOSPITAL', '#2a7a9a'); rua_de_frente(c);
}

// ---------- os chamados: gatinho na árvore, fogo no mato, pessoa no rio e tombo de bicicleta ----------
const Ch = { fase: 0, gato: '' };
CENAS.ch_gato = (c, t) => {
  fundo(c, '#7ac860'); R(c, 118, 40, 14, 56, '#24243a'); R(c, 119, 40, 12, 56, '#8a6040'); disc(c, 126, 34, 46, 24, '#3f8a48'); disc(c, 106, 28, 22, 14, '#55a858'); R(c, 126, 46, 40, 4, '#8a6040');
  if (Ch.fase >= 1) { for (let y = 44; y < 96; y += 7) R(c, 160, y, 18, 2, '#c8ccd8'); R(c, 159, 42, 2, 56, '#8a92a4'); R(c, 177, 42, 2, 56, '#8a92a4'); }
  const y = Ch.fase >= 2 ? 92 : 44, x = Ch.fase >= 2 ? 130 : 150, m = (t >> 4) % 2;
  disc(c, x, y - 4, 7, 5, '#e8903a'); disc(c, x + 6, y - 9, 5, 4, '#e8903a'); R(c, x + 2, y - 15, 3, 4, '#e8903a'); R(c, x + 8, y - 15, 3, 4, '#e8903a'); R(c, x + 4, y - 10, 1, 1, '#24243a'); R(c, x + 8, y - 10, 1, 1, '#24243a'); R(c, x - 10, y - 8 - m * 2, 4, 2, '#e8903a');
  if (Ch.fase < 2 && (t >> 5) % 2) placa(c, x - 6, 22, 'MIAU!');
};
CENAS.ch_fogo = (c, t) => {
  fundo(c, '#c8b060'); [20, 58, 200, 226].forEach((x, i) => copa(c, x, 46 + (i % 2) * 8, 16)); for (let x = 4; x < 240; x += 9) R(c, x, 86 - (x % 3) * 2, 2, 10, '#a89040');
  const n = Math.max(0, 4 - Ch.fase);
  for (let i = 0; i < n * 3; i++) { const x = 96 + (i * 17) % 92, h = 10 + ((t >> 2) + i * 5) % 9; disc(c, x, 92 - h / 2, 5, h / 2, '#e85820'); disc(c, x, 94 - h / 3, 3, h / 3, '#f8c830'); }
  for (let i = 0; i < n * 2; i++) disc(c, 104 + (i * 29) % 80, 56 - ((t + i * 23) % 60) / 3, 6, 5, 'rgba(120,120,130,.45)');
  R(c, 2, 70, 38, 20, '#d8302a'); R(c, 28, 62, 12, 10, '#d8302a'); R(c, 30, 64, 8, 6, '#bfe4f8'); disc(c, 10, 92, 5, 5, '#14101c'); disc(c, 30, 92, 5, 5, '#14101c'); luzes(c, 28, 58, 12);
  if (Ch.fase && n) for (let i = 0; i < 16; i++) R(c, 44 + i * 6, 66 + ((i - 8) * (i - 8)) / 4 + ((t >> 1) + i) % 3, 3, 3, '#6ac8f8');
};
CENAS.ch_rio = (c, t) => {
  fundo(c, '#7ac860'); copa(c, 18, 44, 18); copa(c, 224, 48, 16); R(c, 0, 66, 240, 46, '#3a90c8'); for (let i = 0; i < 26; i++) R(c, (i * 41 + (t >> 1)) % 240, 70 + (i * 13) % 38, 8, 1, '#9ad8f8'); R(c, 0, 90, 70, 22, '#7ac860'); R(c, 0, 90, 70, 3, '#a8884a');
  const x = 176 - Math.min(3, Math.max(0, Ch.fase - 1)) * 30, b = (t >> 3) % 2;
  disc(c, x, 76 + b, 7, 7, '#d29a6e'); R(c, x - 6, 68 + b, 13, 5, '#3a2418'); R(c, x - 3, 75 + b, 2, 2, '#24243a'); R(c, x + 2, 75 + b, 2, 2, '#24243a'); R(c, x - 9, 82 + b, 19, 2, '#d8f0ff');
  if (Ch.fase >= 1) { for (let a = 50; a < x - 8; a += 5) R(c, a, 84 + (a % 10 ? 1 : 0), 4, 1, '#f4f0e8'); disc(c, x, 84 + b, 11, 4, '#e8403a'); R(c, x - 3, 81 + b, 6, 2, '#ffffff'); disc(c, x, 83 + b, 4, 1, '#3a90c8'); }
};
CENAS.ch_queda = (c, t) => {
  fundo(c, '#7ac860'); copa(c, 20, 46, 18); R(c, 0, 84, 240, 28, '#d8d4cc');
  disc(c, 150, 94, 8, 3, '#24243a'); disc(c, 176, 96, 8, 3, '#24243a'); R(c, 150, 90, 28, 2, '#d8403a'); R(c, 170, 82, 2, 10, '#d8403a');
  R(c, 112, 82, 16, 10, '#4a86d0'); R(c, 114, 90, 22, 5, '#3a3a52'); disc(c, 108, 78, 7, 7, '#ae7446'); R(c, 102, 70, 13, 5, '#24181a'); R(c, 106, 78, 2, 1, '#24243a'); R(c, 111, 78, 2, 1, '#24243a');
  if (Ch.fase >= 1) { const x = 250 - Math.min(64, (Ch.fase - 1) * 64 + 24); R(c, x, 56, 58, 30, '#f4f4f8'); R(c, x, 72, 58, 4, '#e8803a'); R(c, x + 10, 60, 4, 10, '#e8303a'); R(c, x + 7, 63, 10, 4, '#e8303a'); disc(c, x + 12, 88, 5, 5, '#14101c'); disc(c, x + 46, 88, 5, 5, '#14101c'); luzes(c, x + 22, 52, 16); }
  if ((t >> 5) % 2 && Ch.fase < 1) placa(c, 96, 46, 'AI!');
};

const sirene = () => [0, .25, .5, .75].forEach((s, i) => tone(i % 2 ? 620 : 880, .22, 'square', .025, s));
const apertar = (rotulo, pergunta) => choose([rotulo], { cols: 1, cancel: false, prompt: pergunta });
async function emChamado(cena, quem, fn) {
  const antes = { bg: place.bg, actors: place.actors, lx: place.lx };
  sirene(); await fadeTo(1); Ch.fase = 0; place.bg = cena; place.actors = [actor(ID_DE[quem], 74), actor('mamaleca', 26)]; place.lx = 208; await fadeTo(0);
  await fn();
  add({ diversao: 20, carinho: 12 }); S.stars = (S.stars || 0) + 2; S.chamados = (S.chamados || 0) + 1; burst('star', 6, 120, 50); sfx('good'); save();
  await say('Chamado atendido! +2 estrelinhas. (' + S.chamados + (S.chamados === 1 ? ' chamado' : ' chamados') + ' com a turma)');
  if (S.chamados >= 5) grant('heroina');
  await fadeTo(1); Object.assign(place, antes); await fadeTo(0);
}
const chamadoGato = (quem, gato) => emChamado('ch_gato', quem, async () => {
  await say('Chamado! O gatinho ' + gato + ' subiu na árvore e não sabe descer.', { who: quem });
  await decidir('O que os bombeiros usam?', ['A escada', 'A mangueira de água', 'Um grito bem alto'], ['Água assusta o gatinho! Ele ia subir mais ainda.', 'Grito assusta. Com bichinho a gente fala baixinho.']);
  Ch.fase = 1; await say('A escada subiu devagarinho. A Lilívia ficou de mão dada com a mamãe, olhando de longe.');
  await apertar('Chamar o gatinho baixinho', 'Ajude a turma:');
  Ch.fase = 2; sfx('good'); await say('"Psiu, ' + gato + '..." Ele veio para o colo, desceu a escada e ronronou. A Lilívia fez carinho bem de leve.');
});
const chamadoFogo = quem => emChamado('ch_fogo', quem, async () => {
  await say('Chamado! Fogo no mato, bem longe das casas. A nossa ajudante fica no lugar seguro.', { who: quem });
  for (let i = 0; i < 4; i++) { await apertar('Jogar água!', ['O fogo está grande!', 'Está diminuindo!', 'Falta pouco!', 'Só mais uma!'][i]); Ch.fase = i + 1; sfx('splash'); await wait(350); }
  await say('Apagou! O mato agradeceu, e os passarinhos voltaram.', { who: quem });
  await say('E lembre: fósforo e isqueiro não são brinquedos.', { who: 'MAMALECA' });
});
const chamadoRio = quem => emChamado('ch_rio', quem, async () => {
  await say('Chamado! Uma pessoa escorregou no rio e precisa de ajuda.', { who: quem });
  await decidir('O que ajuda de verdade?', ['Jogar a boia com a corda', 'Pular na água', 'Ficar só olhando'], ['Nunca pule! Quem pula sem treino também precisa de socorro.', 'Olhar não puxa ninguém. Chame os bombeiros: 193!']);
  Ch.fase = 1; sfx('splash'); await say('A boia caiu pertinho. A pessoa segurou firme!');
  for (let i = 0; i < 3; i++) { await apertar('Puxar a corda!', ['Força!', 'Mais um puxão!', 'Está quase na margem!'][i]); Ch.fase = i + 2; sfx('tap'); await wait(250); }
  await say('Na margem, sã e salva! "Obrigada, turma!" A Lilívia bateu palmas.', { who: quem });
});
const chamadoQueda = quem => emChamado('ch_queda', quem, async () => {
  await say('Uma pessoa caiu da bicicleta e está reclamando de dor.', { who: quem });
  await decidir('O que a gente faz?', ['Chamar um adulto e ligar 192', 'Puxar a pessoa para levantar', 'Sair correndo'], ['Não puxe! Se machucou, a gente não mexe. Chame ajuda.', 'Fugir não ajuda. Chame um adulto e o 192.']);
  Ch.fase = 1; sirene(); await say('"Um, nove, dois." O papai ligou, e a ambulância já vem chegando.'); Ch.fase = 2; await wait(500);
  await say('Examinamos com cuidado: só um ralado. Água, curativo e um sorriso de volta.', { who: quem });
});

// ---------- as aulas: uma nova por dia, e depois dá para revisar ----------
const AULAS_SOCORRO = [
  ['Alguém se machucou. O que fazer primeiro?', ['Chamar um adulto', 'Mexer no machucado', 'Sair correndo'], ['Não mexa. Primeiro chame um adulto.', 'Correr para longe não ajuda. Chame um adulto!']],
  ['Que número chama a ambulância?', ['192', '123', '999'], ['Não é esse. A ambulância é 192.', 'Não é esse. A ambulância é 192.']],
  ['Ralou o joelho. Como limpa?', ['Água e sabão', 'Terra do jardim', 'Pasta de dente'], ['Terra suja o machucado.', 'Pasta de dente é só para os dentes!']],
  ['Encostou no quente e ardeu. E agora?', ['Água fria da torneira e chamar um adulto', 'Passar manteiga', 'Passar pasta de dente'], ['Manteiga piora. Só água fria.', 'Pasta não! Só água fria.']],
  ['Achou um remédio em cima da mesa.', ['Não pegar e avisar um adulto', 'Provar o gostinho', 'Guardar no bolso'], ['Nunca! Remédio não é bala.', 'Não guarde: avise um adulto.']],
  ['Que número chama os bombeiros?', ['193', '190', '100'], ['190 é a polícia. Bombeiros: 193.', 'Esse não. Bombeiros: 193.']],
  ['Bateu a cabeça e está deitado, quietinho.', ['Não mexer e chamar um adulto e o 192', 'Sacudir para acordar', 'Dar um suco'], ['Não sacuda! Pode machucar mais.', 'Nada de bebida. Chame ajuda.']],
  ['O nariz está sangrando.', ['Sentar, inclinar um pouco para a frente e chamar um adulto', 'Deitar com a cabeça para trás', 'Colocar algo dentro do nariz'], ['Para trás o sangue vai para a garganta. Um pouco para a frente.', 'Nada dentro do nariz!']]
];
const AULAS_TRANSITO = [
  ['Sinal vermelho. O carro...', ['Para', 'Passa bem rápido', 'Buzina e vai'], ['Vermelho é parar!', 'Buzina não abre sinal.']],
  ['Antes de atravessar a rua...', ['Dar a mão e olhar para os dois lados', 'Correr de olho fechado', 'Ir sozinha na frente'], ['Devagar e de olhos abertos!', 'Sozinha não: de mão dada.']],
  ['Onde a gente atravessa?', ['Na faixa de pedestre', 'No meio dos carros', 'Na curva'], ['Entre os carros ninguém vê você.', 'Na curva o carro aparece de repente.']],
  ['No carro, a Lilívia vai...', ['Na cadeirinha, no banco de trás', 'No colo, na frente', 'Em pé olhando a janela'], ['Colo não segura na freada.', 'Sentada e afivelada!']],
  ['A bola rolou para a rua.', ['Parar e pedir para um adulto', 'Correr atrás', 'Chutar de volta do meio da rua'], ['Nunca corra para a rua.', 'A rua é dos carros. Peça ajuda.']],
  ['Para andar de bicicleta...', ['Capacete na cabeça', 'Chinelo solto', 'Olhos no celular'], ['Primeiro o capacete!', 'Olhos no caminho, e capacete.']],
  ['Que número chama a polícia?', ['190', '193', '123'], ['193 é dos bombeiros. Polícia: 190.', 'Esse não. Polícia: 190.']]
];
async function aula(quem, aulas, chave, selo) {
  const feitas = S[chave] || 0, hoje = S[chave + 'Dia'] === (S.dia || 1), revisao = feitas >= aulas.length || (hoje && feitas > 0);
  const i = revisao ? Math.floor(Math.random() * Math.min(Math.max(1, feitas), aulas.length)) : feitas;
  await say(revisao ? 'Revisão! Vamos ver se a nossa aluna lembra?' : 'Aula ' + (i + 1) + ' de ' + aulas.length + '. Presta atenção, ajudante!', { who: quem });
  await decidir(...aulas[i]);
  if (!revisao) { S[chave] = feitas + 1; S[chave + 'Dia'] = S.dia || 1; S.stars = (S.stars || 0) + 2; }
  add({ diversao: 12, carinho: 8 }); marcar('estudo'); save();
  if (!revisao && S[chave] === aulas.length) { grant(selo); await say('Terminou o curso! A Lilívia ganhou um diploma com estrela dourada.', { who: quem }); }
  else await say(revisao ? 'Lembrou direitinho!' : 'Muito bem! +2 estrelinhas. Amanhã tem aula nova.', { who: quem });
}
// atravessar no sinal verde de pedestre
const Sinal = { verde: false };
async function brincarDeSinal(quem) {
  const antes = { bg: place.bg, actors: place.actors, lx: place.lx };
  await fadeTo(1); place.bg = 'ch_sinal'; place.actors = [actor('mamaleca', 34)]; place.lx = 74; await fadeTo(0);
  await say('Olha o bonequinho: verde atravessa, vermelho espera.', { who: quem });
  for (let r = 0; r < 3; r++) {
    Sinal.verde = false;
    for (let tent = 0; ; tent++) {
      Sinal.verde = tent >= 2 || Math.random() < .5;
      const i = await choose(['Atravessar', 'Esperar'], { cols: 2, cancel: false, prompt: 'E agora?' });
      if (i === 0 && Sinal.verde) { sfx('good'); place.lx = 190; await wait(600); await say('Atravessou na faixa, de mão dada!', { who: quem }); place.lx = 74; break; }
      if (i === 1 && !Sinal.verde) { sfx('good'); await say('Isso: no vermelho a gente espera.', { who: quem }); Sinal.verde = true; }
      else { sfx('miss'); await say(Sinal.verde ? 'Ficou verde! Pode ir, olhando para os lados.' : 'Ainda está vermelho. Esperar!', { who: quem }); }
    }
  }
  add({ diversao: 18, carinho: 8 }); S.stars = (S.stars || 0) + 1; save(); await say('A rainha da faixa de pedestre! +1 estrelinha.', { who: quem });
  await fadeTo(1); Object.assign(place, antes); await fadeTo(0);
}
CENAS.ch_sinal = (c, t) => {
  fundo(c, '#d8d4cc'); R(c, 92, 80, 76, 32, '#6a6a74'); for (let y = 82; y < 112; y += 8) R(c, 104, y, 52, 4, '#f4f4f8');
  R(c, 208, 42, 3, 48, '#4a5060'); R(c, 198, 20, 23, 34, '#24243a'); disc(c, 209, 29, 6, 6, Sinal.verde ? '#4a2028' : '#ff4040'); disc(c, 209, 45, 6, 6, Sinal.verde ? '#40e060' : '#203a28');
  const x = 209, y = Sinal.verde ? 45 : 29; R(c, x - 1, y - 4, 3, 2, '#ffffff'); R(c, x - 1, y - 2, 3, 4, '#ffffff'); R(c, x - 2, y + 2, 1, 2, '#ffffff'); R(c, x + 2, y + 2, 1, 2, '#ffffff');
};
COBERTOS.push('ch_sinal');
// ver a ambulância de verdade: primeiro por fora, na rua, e depois por dentro
async function verAmbulancia(quem) {
  const antes = { bg: place.bg, actors: place.actors, lx: place.lx };
  const enf = ID_DE[quem], outros = antes.actors.filter(a => a.id !== enf);   // quem mostra a ambulância aparece junto
  const gente = (xs, xe) => outros.slice(0, xs.length).map((a, i) => Object.assign({}, a, { x: xs[i], _x: undefined })).concat(enf ? [actor(enf, xe)] : []);
  const ir = async (bg, xs, xe, lx) => { await fadeTo(1); place.bg = bg; place.actors = gente(xs, xe); place.actors._ok = true; place.lx = lx; await fadeTo(0); };
  await ir('amb_fora', [18, 46], 80, 106);
  await say('Olha ela aqui de pertinho! Branca, grandona e com luz piscando.', { who: quem });
  sfx('ui'); [0, .35, .7, 1.05].forEach((s, i) => tone(i % 2 ? 660 : 880, .3, 'square', .025, s));
  await say('A sirene tocou baixinho: uiii, uooo! Uau!');
  await say('Quando ela passar na rua, dá tchau para quem está indo ajudar.', { who: quem });
  await ir('amb_dentro', [22, 52], 212, 98);
  await say('Aqui dentro é a maca. Tem cinto para ninguém escorregar.', { who: quem });
  await say('Nas gavetas ficam os curativos. No gancho, o estetoscópio.', { who: quem });
  await say('Ela pôs a mãozinha na maca e riu. Aprovada!');
  await naCabine(false, async () => { await say('Agora o banco da frente! Ela segurou o volante da ambulância.'); }, 'amb');
  await naCabine(true, async () => { sirene(); burst('note', 5, 190, 60); await say('Apertou o botão da sirene: uiii, uooo! Abre caminho!'); await say('Muito bem! Sirene é só para quem precisa de ajuda.', { who: quem }); }, 'amb');
  await fadeTo(1); Object.assign(place, antes); await fadeTo(0);
  add({ diversao: 20, carinho: 8 }); marcar('brinquedo'); burst('star', 5, 100, 50); sfx('good');
}
const _luzAmb = (c, x, y, t) => { const a = (t >> 3) & 1; R(c, x, y, 12, 6, a ? '#ff4040' : '#8a2028'); R(c, x + 12, y, 12, 6, a ? '#28409a' : '#50a0ff'); };
const _cruz = (c, x, y, k) => { R(c, x + k, y, k, k * 3, '#e0303a'); R(c, x, y + k, k * 3, k, '#e0303a'); };
CENAS.amb_fora = (c, t) => {
  R(c, 0, 0, 240, 84, '#9ad4f6'); disc(c, 30, 20, 9, 9, '#ffe060'); disc(c, 70, 24, 14, 5, '#ffffff'); disc(c, 82, 26, 11, 4, '#ffffff'); R(c, 0, 62, 240, 22, '#d8c8b0'); R(c, 0, 84, 240, 8, '#c8c8d0'); R(c, 0, 92, 240, 20, '#5a5a68'); for (let x = 6; x < 240; x += 30) R(c, x, 103, 16, 3, '#f8d830');
  R(c, 108, 30, 96, 58, '#fbfbfe'); R(c, 204, 46, 28, 42, '#fbfbfe'); R(c, 204, 44, 20, 2, '#d8d8e4'); R(c, 208, 50, 20, 16, '#8ad0f4'); R(c, 211, 52, 5, 3, '#ffffff'); R(c, 108, 68, 124, 7, '#e0303a'); R(c, 108, 84, 124, 4, '#8a8a98');
  _cruz(c, 180, 34, 6); Font.draw(c, 'SOCORRO', 162, 58, '#e0303a'); _luzAmb(c, 140, 24, t); _luzAmb(c, 204, 40, t + 8);
  R(c, 116, 36, 30, 46, '#3a4a6a'); R(c, 118, 38, 26, 42, '#d8ecf8'); R(c, 120, 62, 22, 5, '#5ab0e8'); R(c, 122, 67, 3, 10, '#8a8a98'); R(c, 137, 67, 3, 10, '#8a8a98'); R(c, 120, 58, 7, 4, '#ffffff'); R(c, 147, 36, 10, 46, '#e8e8f0'); R(c, 149, 42, 6, 12, '#8ad0f4');
  [128, 212].forEach(x => { disc(c, x, 90, 9, 9, '#24243a'); disc(c, x, 90, 4, 4, '#b8b8c8'); });
  R(c, 232, 70, 3, 5, '#ffe060');
};
CENAS.amb_dentro = (c, t) => {
  R(c, 0, 0, 240, 112, '#e8f0f6'); R(c, 0, 0, 240, 10, '#c8d4de'); _luzAmb(c, 108, 2, t); R(c, 0, 78, 240, 34, '#8a98a8'); for (let x = 0; x < 240; x += 24) R(c, x, 78, 1, 34, '#78869a');
  R(c, 8, 20, 44, 30, '#3a4a6a'); R(c, 11, 23, 38, 24, '#9ad4f6'); R(c, 11, 38, 38, 9, '#6ab868');
  for (let i = 0; i < 3; i++) { R(c, 62, 18 + i * 14, 40, 12, '#ffffff'); R(c, 76, 23 + i * 14, 12, 3, '#5ab0e8'); } _cruz(c, 112, 16, 6);
  sinal(c, 140, 18, 40, 28, '#14302a'); for (let x = 0; x < 34; x++) { const k = (x + (t >> 1)) % 17; R(c, 143 + x, 32 - (k === 5 ? 9 : k === 6 ? -5 : k === 7 ? 4 : 0), 1, 2, '#50e880'); }
  R(c, 198, 16, 2, 20, '#5a5a6a'); disc(c, 199, 40, 5, 5, '#c8c8d8'); disc(c, 199, 40, 2, 2, '#5a5a6a'); R(c, 190, 16, 18, 2, '#5a5a6a'); R(c, 218, 20, 12, 26, '#50a860'); R(c, 221, 16, 6, 4, '#8a8a98');
  R(c, 118, 72, 90, 12, '#f8f8fc'); R(c, 118, 82, 90, 4, '#e07830'); R(c, 180, 66, 24, 8, '#ffffff'); [138, 160].forEach(x => R(c, x, 72, 5, 12, '#28303a')); R(c, 126, 86, 4, 16, '#9aa0b0'); R(c, 198, 86, 4, 16, '#9aa0b0'); disc(c, 128, 103, 4, 4, '#24243a'); disc(c, 200, 103, 4, 4, '#24243a');
};
COBERTOS.push('amb_dentro');

const AMBULANCIA_ACOES = quem => [
  ['Aula de socorros', () => aula(quem, AULAS_SOCORRO, 'socorro', 'socorrista')],
  ['Atender chamado', () => chamadoQueda(quem)],
  ['Conhecer a ambulância', () => verAmbulancia(quem)],
  ['Ouvir o coração', 'Tum-tum, tum-tum. Ela ouviu o coração da mamãe e depois o do ursinho.', 'S']];

// ---------- cada prédio vira um lugar do mapa ----------
const SERVICO_DE = {};
TOWN.servicos.forEach(([cidade, tipo, x, y]) => {
  const T0 = TURMA[cidade], id = tipo + '_' + T0.s, i = cidade === 'ALFENAS' ? 0 : TOWN.areas.findIndex(a => a[0] === cidade) + 1;
  const [dono, fala] = T0[{ bomb: 'bom', deleg: 'pol', hosp: 'soc' }[tipo]], quem = dono.nm, idDono = 'serv_' + id;
  const cidadeNome = CIDADE_LOJA[i].nome, nome = { bomb: 'Bombeiros', deleg: 'Delegacia', hosp: 'Hospital' }[tipo];
  SERVICO_DE[id] = tipo; PEOPLE[idDono] = dono; ID_DE[quem] = idDono;
  TOWN.marcos.push([id, x + 1, y]); TOWN.pontos.push({ id, x: x + 2, y: y + 1 });
  MINIATURA[id] = (c, px, py) => FACHADA[tipo](c, px - { bomb: 0, deleg: 8, hosp: 10 }[tipo], py); NOMES_MAPA[id] = NOME_DO_SERVICO[tipo];
  PLACE_NAMES[id] = nome + ' (' + cidadeNome + ')'; VIAGEM[id] = i === 0 ? 10 : TOWN.areas[i - 1][8];
  CAR_CHEGADA[id] = { bomb: 'Chegamos no quartel dos bombeiros!', deleg: 'Chegamos na delegacia!', hosp: 'Chegamos no hospital!' }[tipo];
  CAR_DEST[id] = [['PAPALECO', 'Hoje vamos conhecer quem cuida da cidade.'], ['MAMALECA', 'Cinto conferido, que a polícia está de olho!']];
  CAR_VOLTA[id] = [['MAMALECA', 'Qual é o número mesmo? Vamos repetir no caminho.'], ['PAPALECO', 'Ela veio fazendo sirene a viagem inteira. Uiii-uiii.']];
  CENAS[id] = { bomb: cenaQuartel, deleg: cenaDelegacia, hosp: cenaHospital }[tipo];
  const acoes = tipo === 'bomb' ? [
    ['Atender chamado', async () => { const n = S.chamadoN = (S.chamadoN || 0) + 1; await [() => chamadoGato(quem, T0.gato), () => chamadoFogo(quem), () => chamadoRio(quem)][n % 3](); }],
    ['Subir no caminhão', async () => {
      sfx('good'); await naCabine(false, async () => { await say('Sentou no banco do motorista e girou o volante enorme. Vruuum!'); add({ diversao: 14, carinho: 4 }); });
    }],
    ['Usar o capacete', 'O capacete cobriu até o nariz. Ela bateu continência mesmo sem enxergar.', 'C'],
    ['Tocar a sirene', async () => { await naCabine(true, async () => { sirene(); burst('note', 5, 190, 60); await say('Apertou o botão: UIII-UIII! Ela tapou os ouvidos e pediu de novo.'); sirene(); await say('Mais uma! O quartel inteiro olhou e bateu palma.'); add({ diversao: 10 }); }); }]
  ] : tipo === 'deleg' ? [
    ['Aula de trânsito', () => aula(quem, AULAS_TRANSITO, 'transito', 'transito')],
    ['Brincar de sinal', () => brincarDeSinal(quem)],
    ['Usar o quepe', 'O quepe ficou torto na cabeça. "Documento, por favor", disse o papai. Ela entregou uma folha.', 'C'],
    ['Ver a viatura', async () => {
      await naCabine(false, async () => { await say('Sentou no banco da viatura, de quepe, e segurou o volante com as duas mãos.'); await say('Tudo certo na rua, agente Lilívia?', { who: quem }); }, 'pol');
      await naCabine(true, async () => { sirene(); burst('note', 5, 190, 60); await say('Apertou o botão: as luzes piscaram azul e vermelho, e UIII-UIII!'); add({ diversao: 14, carinho: 4 }); }, 'pol');
    }],
    ['Cão policial', 'O cão farejador cheirou o pé dela e abanou o rabo. Amizade aprovada.', 'C']
  ] : AMBULANCIA_ACOES(quem);
  PLACES[id] = async function () {
    place.lx = 214; place.actors = [actor('papaleco', 22), actor('mamaleca', 58), actor(idDono, 112)];
    await say(fala, { who: quem });
    // aula, sinal e chamado são coisa de criança maior: o bebê só conhece o lugar
    await noPonto({ curto: nome, nome: PLACE_NAMES[id], acoes: acoes.filter(a => ageM() >= 36 || !/^(Aula|Brincar de sinal|Atender chamado)/.test(a[0])) });
    place.lx = 190;
  };
});
// a enfermeira da ambulância de Alfenas trabalha no hospital que já existia
// enfermeira com roupa de enfermeira: uniforme claro e a touca com a cruz
Object.values(TURMA).forEach(t => { if (/^ENFERMEIR/.test(t.soc[0].nm)) Object.assign(t.soc[0], { top: '#f6f9ff', bottom: '#dfe8f6', touca: true }); });
PEOPLE.serv_hosp_alf = TURMA.ALFENAS.soc[0]; ID_DE[TURMA.ALFENAS.soc[0].nm] = 'serv_hosp_alf';
ACH.push(['heroina', 'Pequena heroína'], ['socorrista', 'Pequena socorrista'], ['transito', 'Craque do trânsito']);

// ---------- a viatura de ronda: quando passa perto do carro, dá um recado ----------
const RONDAS = ['TUDO CERTO!', 'CINTO? OK!', 'BOA VIAGEM!', 'DEVAGAR!', 'OLHO NA FAIXA'];
let _ronda = { ate: 0, de: 0, frase: 0 };
const transitoSemRonda = drawTransito;
drawTransito = function (c, left, top, frente, corte) {
  transitoSemRonda(c, left, top, frente, corte);
  if (!frente || !viagem || !viagem.car) return;
  const car = viagem.car;
  if (T > _ronda.ate + 600) { const q = transito().find(v => v.tipo === 'viatura' && Math.abs((v.vert ? v.fixo : v.p) - car.x) < 46 && Math.abs((v.vert ? v.p : v.fixo) - car.y) < 30); if (q) _ronda = { ate: T + 150, q, frase: (_ronda.frase + 1) % RONDAS.length }; }
  const q = _ronda.q;
  if (q && T < _ronda.ate) { const x = Math.round(q.vert ? q.fixo : q.p), y = Math.round(q.vert ? q.p : q.fixo); placa(c, x - 24, y - 34, RONDAS[_ronda.frase]); }
};

// ---------- missão: conhecer quem cuida da cidade ----------
MISSOES.unshift({ id: 'herois', nome: 'Quem cuida da gente', de: 'CABO RENATA', oi: 'Alô? Aqui é a Cabo Renata! A turma quer uma ajudante nova. Vem fazer o treinamento?', passos: [
  { em: 'deleg_alf', dica: 'Visitem a delegacia de Alfenas.', faz: async () => { emCenaCom(['PAPALECO', 'MAMALECA', 'CABO RENATA']); await F('CABO RENATA', 'Primeiro treino: atravessar a rua.'); await brincarDeSinal('CABO RENATA'); } },
  { em: 'bomb_alf', dica: 'Sigam para o quartel dos bombeiros.', faz: async () => { emCenaCom(['PAPALECO', 'MAMALECA', 'SARGENTO TIÃO']); await F('SARGENTO TIÃO', 'Chegou bem na hora de um chamado!'); await chamadoGato('SARGENTO TIÃO', 'Mingau'); } },
  { em: 'hospital', dica: 'Por último, o hospital de Alfenas.', faz: async () => { emCenaCom(['PAPALECO', 'MAMALECA', 'ENFERMEIRA JÔ']); await F('ENFERMEIRA JÔ', 'Para fechar, o mais importante dos socorros.'); await decidir(...AULAS_SOCORRO[0]); await F('ENFERMEIRA JÔ', 'Treinamento completo! Agora a turma tem uma ajudante.'); } }] });
