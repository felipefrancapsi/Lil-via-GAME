'use strict';
// ===== A vida das cidades: casas com o jeito de cada lugar, sobrados, prédios, supermercados, gente, placas e semáforos =====

// por cidade: cores das paredes e dos telhados, tipo de telhado e a mistura (c casa, s sobrado, p prédio)
const ESTILO = {
  'VARGINHA': { p: ['#f4e8c8', '#d8ecc0', '#f0d0a8', '#cfe0ea', '#ffffff'], t: ['#7a3a24', '#3f6a4a', '#8a5a30'], teto: 'platibanda', mix: 'ccscp' },
  'PARAGUAÇU': { p: ['#fce8a0', '#f8d8a8', '#ffffff', '#d8ecc0', '#f4c8b0'], t: ['#c86a3a', '#a8543c', '#b8743a'], teto: 'colonial', mix: 'ccccscc' },
  'POÇOS DE CALDAS': { p: ['#f4d8c0', '#e8c8e0', '#c8e0f0', '#fff0d0', '#d8e8d8'], t: ['#6a4a5a', '#5a5a7a', '#8a4a4a'], teto: 'chale', mix: 'cscsc' },
  'POUSO ALEGRE': { p: ['#d8ecd0', '#e0ecf8', '#f8f0d0', '#f0d8d0', '#ffffff'], t: ['#4a7a5a', '#3a6a8a', '#8a6a4a'], teto: 'platibanda', mix: 'ccspc' },
  'FRANCA': { p: ['#e8c8a0', '#f0b890', '#f4e4c8', '#d8a888', '#f8d8d0'], t: ['#7a4428', '#8a5a3a', '#6a3a2a'], teto: 'colonial', mix: 'cscsp' },
  'LIBERDADE': { p: ['#f4f0e8', '#e8d8c0', '#d8b8a8', '#f0e0c8'], t: ['#b8302c', '#3a3a48', '#8a2a2a'], teto: 'colonial', mix: 'spscsp' },
  'LUZ': { p: ['#e8d0a8', '#d8c8b0', '#c8b8a0', '#f0e4cc', '#d0a890'], t: ['#6a4a3a', '#4a4a5a', '#7a3a2a'], teto: 'platibanda', mix: 'spsscp' },
  'FUNDINHO': { p: ['#f8e0a0', '#b8d8e8', '#f0b8a8', '#ffffff', '#c8e0b8'], t: ['#b8603c', '#a8543c', '#8a3a24'], teto: 'colonial', mix: 'cccsc' },
  'SANTA MÔNICA': { p: ['#d8e0ec', '#f0e0c0', '#c8d8c8', '#f4f4f4'], t: ['#3a6a8a', '#5a5a66', '#8a6a4a'], teto: 'platibanda', mix: 'pcsps' },
  'BORTOLAN': { p: ['#f4e8d0', '#d8ecd0', '#e8d0b0', '#ffffff'], t: ['#7a4428', '#4a7a4a', '#8a4a4a'], teto: 'chale', mix: 'ccccs' },
  'JARDIM OLÍMPICO': { p: ['#f8e8c0', '#d0e8f8', '#e0f0d0', '#f8d8d0'], t: ['#b8603c', '#2a6a9a', '#4a7a5a'], teto: 'platibanda', mix: 'cccsc' },
  'SÃO PAULO': { p: ['#c8ccd8', '#f0d0a8', '#d8a8a8', '#a8c0d8', '#e8e0c8', '#b8d0b0', '#f4f4f4', '#d0b8e0'], t: ['#4a4a5a', '#6a5a52', '#8a4a3a', '#3a5a6a'], teto: 'moderno', mix: 'spscspp' },
  'ZONA RURAL': { p: ['#fce8a0', '#f8d8a8', '#ffffff', '#d8ecc0', '#f4c8b0'], t: ['#c86a3a', '#a8543c', '#b8743a'], teto: 'colonial', mix: 'ccccs' },
  'JARDIM PETRÓPOLIS': { p: ['#f4e8c8', '#d8ecc0', '#f0d0a8', '#ffffff'], t: ['#7a3a24', '#3f6a4a', '#8a5a30'], teto: 'platibanda', mix: 'ccscc' },
  'SERRA': { p: ['#f4d8c0', '#c8e0f0', '#fff0d0', '#d8e8d8'], t: ['#6a4a5a', '#5a5a7a', '#8a4a4a'], teto: 'chale', mix: 'ccccs' },
  'SÃO JOÃO': { p: ['#d8ecd0', '#e0ecf8', '#f8f0d0', '#f0d8d0'], t: ['#4a7a5a', '#3a6a8a', '#8a6a4a'], teto: 'platibanda', mix: 'ccscc' },
  'PRIMAVERA': { p: ['#d8ecd0', '#e0ecf8', '#f8f0d0', '#f0d8d0'], t: ['#4a7a5a', '#3a6a8a', '#8a6a4a'], teto: 'platibanda', mix: 'ccscc' },
  'SANTA EDWIGES': { p: ['#d8ecd0', '#e0ecf8', '#f8f0d0', '#f0d8d0'], t: ['#4a7a5a', '#3a6a8a', '#8a6a4a'], teto: 'platibanda', mix: 'ccscc' },
  'ESTAÇÃO': { p: ['#e8c8a0', '#f0b890', '#f4e4c8', '#f8d8d0'], t: ['#7a4428', '#8a5a3a', '#6a3a2a'], teto: 'colonial', mix: 'cscsc' },
  'CITY PETRÓPOLIS': { p: ['#e8c8a0', '#f0b890', '#f4e4c8', '#f8d8d0'], t: ['#7a4428', '#8a5a3a', '#6a3a2a'], teto: 'colonial', mix: 'cscsc' },
  'PATRIMÔNIO': { p: ['#fce8a0', '#f8d8a8', '#ffffff', '#d8ecc0', '#f4c8b0'], t: ['#c86a3a', '#a8543c', '#b8743a'], teto: 'colonial', mix: 'ccccs' },
  'AURORA': { p: ['#b8e4e8', '#fcd8a0', '#f8c0c8', '#d0f0a8', '#fff4b0'], t: ['#e8703a', '#d84a5a', '#e89830'], teto: 'platibanda', mix: 'ccccs' },
  'IPIRANGA': { p: ['#c8ccd8', '#f0d0a8', '#d8a8a8', '#e8e0c8', '#f4f4f4'], t: ['#4a4a5a', '#6a5a52', '#8a4a3a'], teto: 'moderno', mix: 'spscsp' },
  'MORUMBI': { p: ['#f4f4f4', '#f0d8c0', '#d8e0ec', '#e8e0c8', '#e8c8c8'], t: ['#8a4a3a', '#5a5a66', '#a8543c'], teto: 'moderno', mix: 'spscsp' },
  'JARAGUÁ': { p: ['#e8b888', '#e4e0d8', '#f0d8b0', '#d8c0a8'], t: ['#8a3a24', '#5a5a66', '#7a5a3a'], teto: 'platibanda', mix: 'cpscc' },
  'JARDIM AMÉRICA': { p: ['#e8b888', '#e4e0d8', '#f0d8b0', '#d8c0a8'], t: ['#8a3a24', '#5a5a66', '#7a5a3a'], teto: 'platibanda', mix: 'cpscc' },
  'OLÍMPIA': { p: ['#b8e4e8', '#fcd8a0', '#f8c0c8', '#d0f0a8', '#fff4b0'], t: ['#e8703a', '#d84a5a', '#e89830'], teto: 'platibanda', mix: 'ccccs' },
  'UBERLÂNDIA': { p: ['#e8b888', '#e4e0d8', '#c8d8e8', '#f0d8b0', '#d8c0a8'], t: ['#8a3a24', '#5a5a66', '#7a5a3a'], teto: 'moderno', mix: 'cpspc' }
};
const SUPERS = { 'ALFENAS': ['SUPERMERCADO\nCENTRAL', '#2a8a4a'], 'PARAGUAÇU': ['MERCADINHO\nDA ESQUINA', '#c8502a'], 'POÇOS DE CALDAS': ['SUPERMERCADO\nDAS ÁGUAS', '#2a7ab0'], 'POUSO ALEGRE': ['SUPERMERCADO\nMORANGÃO', '#c8303a'], 'FRANCA': ['SUPERMERCADO\nSOLADO', '#8a4a20'], 'SÃO PAULO': ['HIPER\nPAULICEIA', '#5a3a9a'], 'OLÍMPIA': ['SUPERMERCADO\nLARANJAL', '#e8801a'], 'UBERLÂNDIA': ['HIPER\nCERRADO', '#3a6a2a'], 'VARGINHA': ['SUPERMERCADO\nCAFEZAL', '#6a3a22'] };

function casaDaRua(c, x, y, parede, telhado, teto) {
  if (teto === 'colonial' || !teto) { casaBase(c, x, y, parede, telhado); return; }
  R(c, x, y + 9, 48, 24, '#24243a'); R(c, x + 1, y + 10, 46, 22, parede); R(c, x + 1, y + 30, 46, 2, 'rgba(0,0,0,.12)');
  if (teto === 'chale') { for (let i = 0; i < 18; i++) R(c, x + 24 - i * 1.5, y - 8 + i, i * 3 + 1, 1, i % 4 === 3 ? '#f4f0e8' : telhado); disc(c, x + 24, y + 3, 3, 3, '#bfe4f8'); }
  else if (teto === 'platibanda') { R(c, x - 1, y + 3, 50, 7, '#24243a'); R(c, x, y + 4, 48, 5, telhado); R(c, x + 14, y, 20, 4, telhado); }
  else { R(c, x + 2, y + 1, 46, 9, '#24243a'); R(c, x + 3, y + 2, 44, 7, telhado); R(c, x + 3, y + 2, 44, 2, 'rgba(255,255,255,.25)'); }
  porta(c, x, y); janela(c, x + 5, y + 18); janela(c, x + 34, y + 18);
}
function sobrado(c, x, y, parede, telhado, teto) {
  R(c, x + 2, y - 13, 44, 46, '#24243a'); R(c, x + 3, y - 12, 42, 44, parede); R(c, x + 3, y + 9, 42, 2, 'rgba(0,0,0,.2)');
  if (teto === 'colonial' || teto === 'chale') for (let i = 0; i < (teto === 'chale' ? 14 : 8); i++) { const w = teto === 'chale' ? i * 3.6 + 2 : 34 + i * 2; R(c, x + 24 - w / 2, y - 12 - (teto === 'chale' ? 14 : 8) + i, w, 1, i % 3 === 2 ? 'rgba(0,0,0,.25)' : telhado); }
  else { R(c, x, y - 18, 48, 6, '#24243a'); R(c, x + 1, y - 17, 46, 4, telhado); }
  [7, 20, 33].forEach(a => janela(c, x + a, y - 4)); R(c, x + 5, y + 6, 38, 2, telhado); porta(c, x, y); janela(c, x + 5, y + 18); janela(c, x + 34, y + 18);
}
function predio(c, x, y, parede, telhado, n) {
  const alto = 58 + (n % 3) * 9, topo = y + 32 - alto;
  R(c, x + 3, topo, 42, alto + 1, '#24243a'); R(c, x + 4, topo + 1, 40, alto - 1, parede); R(c, x + 33, topo + 1, 11, alto - 1, 'rgba(0,0,0,.1)'); R(c, x + 3, topo, 42, 3, telhado);
  for (let j = topo + 7, f = 0; j < y + 14; j += 9, f++) [8, 18, 28, 37].forEach((a, i) => R(c, x + a, j, 5, 5, (f * 3 + i + n) % 7 === 0 ? '#ffe890' : '#5a86b0'));
  R(c, x + 17, y + 19, 14, 13, '#24243a'); R(c, x + 18, y + 20, 12, 12, '#8ab8d8'); R(c, x + 24, y + 20, 1, 12, '#24243a'); R(c, x + 15, y + 17, 18, 3, telhado);
  if (n % 2) { R(c, x + 12, topo - 5, 9, 5, '#8a8a94'); R(c, x + 30, topo - 9, 1, 9, '#24243a'); }
}
function supermercado(c, x, y, nome, cor) {
  R(c, x, y - 2, 80, 35, '#24243a'); R(c, x + 1, y - 1, 78, 33, '#f4f0e8'); R(c, x - 2, y - 6, 84, 9, '#24243a'); R(c, x - 1, y - 5, 82, 7, cor);
  for (let i = 0; i < 16; i++) R(c, x + i * 5, y + 7, 5, 5, i % 2 ? '#ffffff' : cor);
  R(c, x + 4, y + 15, 72, 17, '#24243a'); R(c, x + 5, y + 16, 70, 16, '#bfe4f8'); for (let a = 16; a < 72; a += 14) R(c, x + a, y + 16, 1, 16, '#5a86b0');
  for (let i = 0; i < 6; i++) disc(c, x + 10 + i * 5, y + 28, 2, 2, ['#e8404a', '#f8a020', '#48a848'][i % 3]);
  [66, 72].forEach(a => { R(c, x + a, y + 29, 6, 4, '#8a8a94'); R(c, x + a + 1, y + 33, 1, 1, '#24243a'); R(c, x + a + 4, y + 33, 1, 1, '#24243a'); });
}
function desenharVizinha(c, [x, y, parede, telhado, tipo = 'c', teto]) {
  const px = x * 16, py = y * 16;
  if (tipo === 's') sobrado(c, px, py, parede, telhado, teto);
  else if (tipo === 'p') predio(c, px, py, parede, telhado, x + y);
  else { casaDaRua(c, px, py, parede, telhado, teto); florzinhas(c, px + 34, py + 28); }
}

// São Paulo: prédios colados atrás das casas, pouco verde e dois parques
const cidadeDoPedaco = nome => (TOWN.bairros.find(b => b[1] === nome) || [nome])[0];   // 'LUZ' é um bairro de São Paulo
const DE_SAMPA = ['SÃO PAULO', 'LIBERDADE', 'LUZ', 'IPIRANGA', 'MORUMBI'];   // os pedaços de São Paulo: chão de concreto e prédios
const PARQUES_SP = [[272, 36, 283, 39], [311, 54, 323, 57]];
const emParqueSP = (a, b, fila) => PARQUES_SP.some(([u, v, p]) => Math.floor(v / 9) === fila && b > u * 16 && a < (p + 1) * 16);
// São Paulo é de concreto: verde só nos parques
// a serra é verde escuro, com morros; a zona rural tem terra arada
function chaoDaSerraEDaRoca(c) {
  TOWN.pedacos.forEach(([nome, x0, x1, r0, r1]) => {
    const X = x0 * 16, Y = r0 * 144, W_ = (x1 - x0) * 16, H_ = (r1 - r0 + 1) * 144;
    if (nome === 'SERRA') {
      R(c, X, Y, W_, H_, '#5e9a68');
      for (let r = r0; r <= r1; r++) for (let i = 0; i < 7; i++) {   // um morro atrás do outro
        const cx = X + 60 + i * 125 + (r % 2) * 50, b = r * 144 + 50, w = 150 + (i * 37) % 60, h = 38 + (i * 13) % 14;
        for (let k = 0; k < h; k++) { const l = Math.round(w * (k + 3) / (h + 3)), e = Math.max(X, cx - (l >> 1)); R(c, e, b - h + k, Math.min(X + W_, cx + (l >> 1)) - e, 1, k < 4 ? '#a8d0b0' : i % 2 ? '#3f7a50' : '#4a8a5a'); }
      }
      for (let i = 0; i < 260; i++) R(c, X + (i * 97) % (W_ - 6), Y + (i * 61) % (H_ - 4), 5, 3, i % 2 ? '#7ab878' : '#3f7a48');
    } else if (nome === 'ZONA RURAL') for (let r = r0; r <= r1; r++) { const y = r * 144; R(c, X, y, W_, 58, '#c89a62'); for (let k = 4; k < 58; k += 8) for (let x = X + 2; x < X + W_ - 8; x += 10) R(c, x, y + k, 6, 3, '#5a9a3a'); }
  });
}
function chaoDeSaoPaulo(c) {
  TOWN.pedacos.filter(q => DE_SAMPA.includes(q[0])).forEach(([nome, x0, x1, r0, r1]) => {
    if (nome !== 'SÃO PAULO') x0 -= ENTRE_BAIRROS;
    R(c, x0 * 16, r0 * 144, (x1 - x0) * 16, (r1 - r0 + 1) * 144, '#b4b0ac');
    for (let y = r0 * 144; y < (r1 + 1) * 144; y += 12) for (let x = x0 * 16 + ((y / 12) % 2) * 8; x < x1 * 16; x += 16) R(c, x, y, 1, 12, '#a6a29e');
    for (let y = r0 * 144; y < (r1 + 1) * 144; y += 12) R(c, x0 * 16, y, (x1 - x0) * 16, 1, '#a6a29e');
  });
}
function fundoDeSaoPaulo(c) {
  TOWN.pedacos.filter(q => DE_SAMPA.includes(q[0])).forEach(([, x0, x1, r0, r1, s1, s2]) => { for (let r = r0; r <= r1; r++) [[x0, s1 - 1], [s1 + 3, s2 - 1], [s2 + 3, x1]].forEach(([a, b], col) => {
    if (col === 1 && r === r0 + 1) return;   // ali é a praça do bairro
    for (let px = a * 16 + 2, i = 0; px + 20 < b * 16; i++) {
      const w = 22 + (px * 7 + r) % 19, alto = 34 + (px * 13 + r * 5) % 38, base = (r * 9 + 2) * 16 + 20;
      if (!emParqueSP(px, px + w, r)) {
        const cor = ['#6a7498', '#8a90a8', '#a89aa8', '#788a9a', '#b8a890'][(i + r) % 5], W2 = Math.min(w, b * 16 - px);
        R(c, px, base - alto, W2, alto, '#24243a'); R(c, px + 1, base - alto + 1, W2 - 2, alto - 1, cor);
        for (let j = base - alto + 4; j < base - 6; j += 7) for (let k = px + 4; k < px + W2 - 5; k += 7) R(c, k, j, 3, 4, (k * 3 + j) % 11 < 3 ? '#ffe890' : '#c8e0f0');
      }
      px += w + 1;
    }
  }); });
  PARQUES_SP.forEach(([u, v, p, z]) => {
    R(c, u * 16, v * 16, (p - u + 1) * 16, (z - v + 1) * 16, '#5ab878'); R(c, u * 16, v * 16 + 30, (p - u + 1) * 16, 5, '#d8c8a0');
    for (let i = 0; i < 7; i++) arvoreGBA(c, u * 16 + 10 + i * (p - u) * 16 / 6, v * 16 + 18 + (i % 2) * 34, i * 5 + 1);
  });
}

// ---------- gente, placas e semáforos ----------
const cruzamentos = () => TOWN.ruas.flatMap(([t, a, b]) => { const l = []; for (let r = a; r <= b; r++) l.push([t * 16 + 16, meioAv(r), t + r]); return l; });
// só um terço dos cruzamentos tem semáforo, para o passeio não parar toda hora (os outros têm faixa e placa)
const temSinal = n => n % 3 === 0;
const comSinal = () => cruzamentos().filter(q => temSinal(q[2]));
const SETAS = { 'VARGINHA': 'NAVE DO ET >', 'ALFENAS': 'CENTRO', 'PINHEIRINHO': 'PINHEIRINHO', 'PARAGUAÇU': 'MATRIZ >', 'POÇOS DE CALDAS': 'THERMAS >', 'POUSO ALEGRE': 'CATEDRAL >', 'FRANCA': '< CENTRO', 'SÃO PAULO': 'PAULISTA >', 'OLÍMPIA': 'PARQUES >', 'UBERLÂNDIA': '< SABIÁ' };
function drawPlacasDeRua(c) {
  cruzamentos().forEach(([x, y, n]) => {
    if (temSinal(n)) { R(c, x + 17, y - 30, 2, 16, '#4a5060'); R(c, x + 14, y - 44, 8, 16, '#24243a'); R(c, x + 15, y - 43, 6, 14, '#3a3a48'); }   // o poste do semáforo
    if (n % 2) { R(c, x - 19, y - 26, 2, 12, '#8a8a94'); disc(c, x - 18, y - 30, 6, 6, '#ffffff'); disc(c, x - 18, y - 30, 5, 5, '#d8303a'); R(c, x - 21, y - 31, 7, 2, '#ffffff'); }
    else { R(c, x - 19, y + 14, 2, 12, '#8a8a94'); disc(c, x - 18, y + 12, 6, 6, '#d8303a'); disc(c, x - 18, y + 12, 4, 4, '#ffffff'); Font.draw(c, '4', x - 21, y + 9, '#24243a'); R(c, x - 16, y + 10, 2, 5, '#24243a'); }
  });
  [['ALFENAS', 46, 1], ['PINHEIRINHO', -2, 4], ...TOWN.areas.map(([n, , , r0, , s1]) => [n, s1, r0 + 1])].forEach(([nome, t, r]) => {
    const s = SETAS[nome], w = Font.width(s) + 8, x = t * 16 + 44, y = meioAv(r) + 26;   // na grama, abaixo do passeio
    guardarPlaca(c, x - 1, y - 1, w + 2, 15); R(c, x + (w >> 1), y + 12, 2, 12, '#4a5060'); R(c, x - 1, y - 1, w + 2, 15, '#f4f4f8'); R(c, x, y, w, 13, '#1a6a3a'); Font.draw(c, s, x + 4, y + 3, '#ffffff');
  });
}
// o vermelho dura 5 segundos (300 quadros) para cada lado: 0 = vermelho na avenida, 1 = verde, 2 = amarelo
const faseDoSinal = n => { const t = (T + n * 200) % 600; return t < 300 ? 0 : t < 510 ? 1 : 2; };
function semaforo(c, x, y, n) {
  const fase = faseDoSinal(n);
  [['#ff4050', '#5a2a30'], ['#ffd840', '#5a5030'], ['#48e878', '#2a5038']].forEach(([aceso, apagado], i) => R(c, x + 16, y - 42 + i * 4, 4, 3, i === (fase === 0 ? 0 : fase === 1 ? 2 : 1) ? aceso : apagado));
  R(c, x + 13, y - 51, 11, 8, '#fffaf0'); R(c, x + 15, y - 47, 7, 1, '#24243a'); [1, 2].forEach(d => { R(c, x + 15 + d, y - 47 - d, 1, 1, '#24243a'); R(c, x + 15 + d, y - 47 + d, 1, 1, '#24243a'); R(c, x + 21 - d, y - 47 - d, 1, 1, '#24243a'); R(c, x + 21 - d, y - 47 + d, 1, 1, '#24243a'); });   // seta ↔
}
// a rua de cima para baixo tem o sinal dela, num braço por cima da pista: sempre o contrário do da avenida
function semaforoDaRua(c, x, y, n) {
  const t = (T + n * 200) % 600, aceso = t < 210 ? 2 : t < 300 ? 1 : 0, O = '#24243a';   // 0 vermelho, 1 amarelo, 2 verde
  R(c, x + 10, y - 27, 8, 2, '#4a5060'); R(c, x - 9, y - 31, 20, 9, O);
  [['#ff4050', '#5a2a30'], ['#ffd840', '#5a5030'], ['#48e878', '#2a5038']].forEach(([a, b], i) => R(c, x - 7 + i * 6, y - 29, 4, 5, i === aceso ? a : b));
  R(c, x - 5, y - 40, 11, 9, '#fffaf0'); R(c, x, y - 39, 1, 7, O); [1, 2].forEach(d => { R(c, x - d, y - 39 + d, 1, 1, O); R(c, x + d, y - 39 + d, 1, 1, O); R(c, x - d, y - 33 - d, 1, 1, O); R(c, x + d, y - 33 - d, 1, 1, O); });   // seta ↕
}
// quem anda pelas calçadas: gente de todas as idades, cores e jeitos, sorteada sempre do mesmo jeito
const PELES = ['#f8d8c0', '#eabf9c', '#d29a6e', '#ae7446', '#85522f', '#57341f'];
const CABELOS = ['#18100c', '#3a2418', '#6a4028', '#c89a50', '#a84a24', '#24181a'];
const PENTEADOS = ['curto', 'longo', 'black', 'careca', 'coque', 'trancas', 'curto', 'black', 'longo'];
const JEITOS_DA_RUA = ['adulto', 'jovem', 'crianca', 'idoso', 'adulto', 'ciclista', 'adulto', 'crianca', 'cadeirante', 'idoso', 'jovem', 'cachorro'];
const PASSO_DO_JEITO = { adulto: 1, jovem: 1.15, crianca: 1.2, idoso: .55, ciclista: 2.6, cadeirante: .9, cachorro: .85 };
let _gente = null;
function genteDaRua() {
  if (_gente) return _gente;
  const camisas = ['#e8505a', '#4a86d0', '#48a868', '#f8c838', '#a870e0', '#f090b8', '#f4f4f8', '#e8803a', '#2a9a9a', '#8a3a5a'], calcas = ['#3a3a52', '#4a6aa8', '#7a5a3a', '#24243a', '#8a8a98'];
  _gente = [];
  const bairros = [['ALFENAS', [[2, 18], [24, 44], [49, 70], [76, 96], [101, 118]], 0, 5, 3]].concat(TOWN.pedacos.map(([n, x0, x1, r0, r1, s1, s2]) => [n, [[x0, s1 - 1], [s1 + 3, s2 - 1], [s2 + 3, x1]], r0, r1, n === 'SÃO PAULO' ? 6 : DE_SAMPA.includes(n) ? 4 : 3]));
  let n = 0;
  bairros.forEach(([nome, trechos, r0, r1, quantos], b) => {
    let k = b * 100;
    for (let r = r0; r <= r1; r++) trechos.forEach(([a, z]) => { for (let i = 0; i < (nome === 'ALFENAS' ? 2 : quantos); i++, k++, n++) {
      const jeito = JEITOS_DA_RUA[(n * 5 + Math.floor(n / 12)) % JEITOS_DA_RUA.length], velho = jeito === 'idoso';
      _gente.push({ cidade: cidadeDoPedaco(nome), a: a * 16, larg: (z - a) * 16, y: meioAv(r) + (k % 2 ? -15 : 21), x0: (k * 97) % ((z - a) * 16), v: (k % 3 ? 1 : -1) * (.12 + (k % 5) * .035) * PASSO_DO_JEITO[jeito],
        jeito, pele: PELES[(n * 5 + Math.floor(n / 7)) % PELES.length], cab: velho ? (k % 2 ? '#e8e4dc' : '#a8a4a0') : CABELOS[(n * 7) % CABELOS.length], penteado: PENTEADOS[(n * 4 + Math.floor(n / 9)) % PENTEADOS.length],
        cam: camisas[(k * 3) % camisas.length], calca: calcas[(n * 3) % calcas.length], saia: n % 4 === 1, oculos: n % 6 === 2, meia: jeito === 'ciclista' ? 7 : jeito === 'cadeirante' ? 5 : 3, atras: !!(k % 2) });
    } });
  });
  return _gente;
}
function cabecaDaPessoa(c, g, x, y, d) {   // y = alto da cabeça
  const cab = g.cab;
  if (g.penteado === 'black') disc(c, x, y + 2, 5, 4, cab);
  R(c, x - 3, y, 7, 8, '#24243a'); R(c, x - 2, y + 2, 5, 5, g.pele);
  if (g.penteado !== 'careca') { R(c, x - 2, y + 1, 5, 2, cab); R(c, x - 2 + (d > 0 ? 0 : 3), y + 3, 2, 2, cab); }
  else { R(c, x - 2, y + 1, 5, 1, g.pele); }
  if (g.penteado === 'black') { R(c, x - 4, y, 9, 3, cab); R(c, x - 2, y - 2, 5, 2, cab); }
  if (g.penteado === 'longo') R(c, x + (d > 0 ? -3 : 2), y + 2, 2, 8, cab);
  if (g.penteado === 'coque') disc(c, x - d * 2, y - 1, 2, 2, cab);
  if (g.penteado === 'trancas') { R(c, x + (d > 0 ? -3 : 3), y + 3, 1, 8, cab); R(c, x + (d > 0 ? -1 : 1), y + 7, 1, 4, cab); }
  R(c, x + d, y + 4, 1, 1, '#24243a');
  if (g.oculos) { R(c, x + (d > 0 ? 0 : -2), y + 3, 3, 1, '#24243a'); R(c, x + (d > 0 ? 0 : -2), y + 4, 1, 1, '#24243a'); }
}
function pessoinha(c, g, x, y) {
  const d = ladoDaPessoa(g), passo = (Math.floor(T / (g.jeito === 'idoso' ? 14 : 8) + g.x0) % 2), O = '#24243a';
  disc(c, x, y, g.meia + 1, 2, 'rgba(0,0,0,.18)');
  if (g.jeito === 'cadeirante') {
    R(c, x - d * 5, y - 14, 2, 10, O); R(c, x - 4, y - 6, 8, 2, O); R(c, x + d * 3, y - 6, 2, 5, g.calca); R(c, x - 3, y - 13, 7, 8, O); R(c, x - 2, y - 12, 5, 6, g.cam);
    cabecaDaPessoa(c, g, x, y - 20, d); disc(c, x - d, y - 4, 4, 4, O); disc(c, x - d, y - 4, 2, 2, '#c8ccd8'); R(c, x + d * 4, y - 2, 2, 2, O); return;
  }
  if (g.jeito === 'ciclista') {
    [-6, 6].forEach(a => { disc(c, x + a, y - 3, 3, 3, O); disc(c, x + a, y - 3, 1, 1, '#c8ccd8'); });
    R(c, x - 6, y - 4, 12, 1, '#d8403a'); R(c, x + d * 4, y - 9, 1, 6, '#d8403a'); R(c, x + d * 3, y - 10, 3, 1, O); R(c, x - d * 2, y - 7, 2, 4, g.calca); R(c, x + passo, y - 6, 2, 3, g.calca);
    R(c, x - 3, y - 14, 6, 7, O); R(c, x - 2, y - 13, 4, 5, g.cam); R(c, x + (d > 0 ? 1 : -4), y - 11, 3, 1, g.pele); cabecaDaPessoa(c, g, x, y - 21, d); R(c, x - 3, y - 21, 7, 2, '#3a9ad0'); return;
  }
  const h = g.jeito === 'crianca' ? 0 : g.jeito === 'idoso' ? 2 : 3, curva = g.jeito === 'idoso' ? d : 0;
  R(c, x - 3 + passo, y - 4, 2, 4, g.saia ? g.pele : g.calca); R(c, x + 1 - passo, y - 4, 2, 4, g.saia ? g.pele : g.calca);
  R(c, x - 4, y - 10 - h, 8, 7 + h, O); R(c, x - 3, y - 9 - h, 6, 5 + h, g.cam);
  if (g.saia) { R(c, x - 4, y - 6, 8, 3, g.cam); R(c, x - 5, y - 4, 10, 1, g.cam); }
  R(c, x + (d > 0 ? 2 : -3), y - 8 - h, 1, 3, g.pele);
  cabecaDaPessoa(c, g, x + curva, y - 17 - h, d);
  if (g.jeito === 'idoso') { R(c, x + d * 5, y - 7, 1, 7, '#7a4a28'); R(c, x + d * 4, y - 8, 2, 1, '#7a4a28'); }
  if (g.jeito === 'jovem') R(c, x + (d > 0 ? -5 : 3), y - 9 - h, 3, 5, ['#d8403a', '#3a6ad0', '#3aa86a'][Math.abs(Math.round(g.a + g.y)) % 3]);   // mochila
  if (g.jeito === 'cachorro') { const cx = x + d * 9; R(c, x + d * 3, y - 6, 1, 1, O); R(c, x + d * 4, y - 5, 4, 1, O); R(c, cx - 3, y - 4, 6, 3, '#a8743a'); R(c, cx + d * 3 - 1, y - 6, 3, 3, '#a8743a'); R(c, cx - 2 + passo, y - 1, 1, 1, O); R(c, cx + 2 - passo, y - 1, 1, 1, O); }
  if (g.cidade === 'POÇOS DE CALDAS') R(c, x - 3, y - 10 - h, 6, 2, '#c8486a');
  if (g.cidade === 'UBERLÂNDIA') { R(c, x - 5, y - 16 - h, 11, 2, '#8a5a30'); R(c, x - 2, y - 19 - h, 5, 3, '#8a5a30'); }
  if (g.cidade === 'OLÍMPIA') { R(c, x - 3, y - 17 - h, 7, 2, '#f8d830'); R(c, x + d * 4 - 1, y - 16 - h, 3, 1, '#f8d830'); }
}
// por cima do mapa, a cada quadro: primeiro o que fica atrás do carro; depois de desenhar o carro, o que fica na frente
function drawRuaViva(c, left, top, frente = false) {
  if (!frente) { andarGente(); andarTransito(); }
  const vis = (x, y) => x > left - 30 && x < left + 270 && y > top - 50 && y < top + EX + 160;
  const car = viagem.car, corte = posDoCarro(car.x, car.y, car.s).y + 3;
  const andando = atras => genteDaRua().forEach(g => { const y = Math.round(yDaPessoa(g)); if (g.atras !== atras || (y > corte) !== frente) return; const x = Math.round(xDaPessoa(g)); if (vis(x, y)) pessoinha(c, g, x, y); });
  andando(true); drawTransito(c, left, top, frente, corte); andando(false);
  if (!frente) comSinal().forEach(([x, y, n]) => { if (vis(x, y)) semaforo(c, x, y, n); });
  else comSinal().forEach(([x, y, n]) => { if (vis(x, y)) semaforoDaRua(c, x, y, n); });
}

// ---------- o trânsito: carros, ônibus, motos e caminhões, parando no sinal vermelho ----------
const TAM = { carro: 24, moto: 14, onibus: 40, caminhao: 38, viatura: 26, ambulancia: 30, bombeiro: 40 };
const ONIBUS_DA_CIDADE = { 'VARGINHA': '#4aa860', 'ALFENAS': '#2a8a5a', 'PARAGUAÇU': '#e8a020', 'POÇOS DE CALDAS': '#f4d040', 'POUSO ALEGRE': '#3a9ad0', 'FRANCA': '#c85a30', 'SÃO PAULO': '#d83838', 'OLÍMPIA': '#e870a0', 'UBERLÂNDIA': '#4a5ac0' };
let _transito = null, _trechos = [];
function transito() {
  if (_transito) return _transito;
  _transito = []; _trechos = [];
  const tipos = ['carro', 'moto', 'carro', 'onibus', 'carro', 'caminhao', 'carro', 'moto'], cores = ['#d8403a', '#3a6ad0', '#f4f4f8', '#3a3a48', '#f2c230', '#3aa86a', '#9aa0b0', '#a05ac0'];
  let k = 0;
  const faixa = (cidade, vert, fixo, de, ate, sentido, cada, n) => {
    for (let p = de + ((k * 53) % 90); p < ate - 30; p += cada + ((k * 37) % 60)) { const tipo = tipos[k % tipos.length]; _transito.push({ entrega: tipo === 'moto' && k % 3 !== 0 ? ['#d8303a', '#f8a020', '#2aa04a'][k % 3 === 1 ? k % 2 : 2] : null, cidade: cidadeDoPedaco(cidade), pedaco: cidade, vert, fixo, de, ate, sentido, p, tipo, len: TAM[tipo], cor: tipo === 'onibus' ? ONIBUS_DA_CIDADE[cidade] : cores[(k * 3) % cores.length], v: tipo === 'moto' ? .9 : tipo === 'carro' ? .65 : .45, cruzos: n, casa: { vert, fixo, de, ate, sentido, cruzos: n, n: k } }); k++; }
  };
  const lugares = [{ nome: 'ALFENAS', trechos: Array.from({ length: TOWN.filas }, (_, r) => [r, TOWN.avenidas[r][0], Math.min(TOWN.avenidas[r][1], TOWN.fim)]), ruas: TOWN.ruas.slice(0, 4) }]
    .concat(TOWN.pedacos.map(([nome, x0, x1, r0, r1, s1, s2]) => ({ nome, trechos: [r0, r0 + 1, r1].map(r => [r, x0, x1]), ruas: [[s1, r0, r1], [s2, r0, r1]] })));
  lugares.forEach(l => {
    const cada = DE_SAMPA.includes(l.nome) ? 110 : l.nome === 'ALFENAS' ? 330 : 260;
    l.trechos.forEach(([r, a, z]) => {
      const daCidade = lugares.filter(q => q.nome === l.nome || (l.nome !== 'ALFENAS' && q.nome !== 'ALFENAS' && cidadeDoPedaco(q.nome) === cidadeDoPedaco(l.nome))).flatMap(q => q.ruas);   // a avenida passa por todos os bairros: o carro vê todos os sinais dela
      const cruzos = daCidade.filter(([, i, j]) => r >= i && r <= j).map(([t]) => [t * 16 + 16, t + r]);
      _trechos.push({ cidade: l.nome, r, de: a * 16, ate: z * 16, cruzos });
      faixa(l.nome, false, meioAv(r) - 6, a * 16, z * 16, -1, cada, cruzos); faixa(l.nome, false, meioAv(r) + 6, a * 16, z * 16, 1, cada, cruzos);
    });
    l.ruas.forEach(([t, a, b]) => {
      const x = t * 16 + 16, cruzos = []; for (let r = a; r <= b; r++) cruzos.push([meioAv(r), t + r]);
      faixa(l.nome, true, x - 6, meioAv(a), meioAv(b), 1, cada + 60, cruzos); faixa(l.nome, true, x + 6, meioAv(a), meioAv(b), -1, cada + 60, cruzos);
    });
  });
  // em cada cidade, uma viatura de ronda, uma ambulância e um caminhão dos bombeiros
  lugares.forEach(l => [['carro', 'viatura'], ['carro', 'ambulancia'], ['caminhao', 'bombeiro']].forEach(([de, para]) => {
    // cada um num canto da cidade, senão os três andam em comboio
    const todos = _transito.filter(v => v.pedaco === l.nome && v.tipo === de && !v.vert).sort((a, b) => a.fixo - b.fixo || a.p - b.p);
    const q = todos[Math.floor((todos.length - 1) * { viatura: .08, ambulancia: .5, bombeiro: .92 }[para])] || _transito.find(v => v.pedaco === l.nome && v.tipo === de);
    if (q) Object.assign(q, { tipo: para, len: TAM[para], entrega: null });
  }));
  return _transito;
}
// ---------- o carro da família no trânsito: anda na faixa da direita e nunca passa por cima de ninguém ----------
// onde ele é desenhado: na rua, encostado na mão direita; fora dela, onde está
function posDoCarro(x, y, s) {
  if (s === 'lado' || s === 'volta') { const m = avDe(y); if (Math.abs(y - m) <= 6) return { x, y: m + (s === 'lado' ? 6 : -6) }; }
  else { const r = TOWN.ruas.find(([t]) => Math.abs(x - (t * 16 + 16)) <= 6); if (r) return { x: r[0] * 16 + 16 + (s === 'baixo' ? -6 : 6), y }; }
  return { x, y };
}
// caixas: [meio x, meio y, meia largura, meia altura]
function caixaDoCarro(x, y, s) { const p = posDoCarro(x, y, s); return s === 'lado' || s === 'volta' ? [p.x, p.y - 2, 14, 5] : [p.x, p.y - 3, 5, 13]; }
const bate = (a, b) => Math.abs(a[0] - b[0]) < a[2] + b[2] && Math.abs(a[1] - b[1]) < a[3] + b[3];
const caixaDoVeiculo = q => q.vert ? [q.fixo, q.p, 6, q.len / 2] : [q.p, q.fixo, q.len / 2, 5];
const indoNoTrecho = (g, x0 = g.x0) => ((x0 % (2 * g.larg)) + 2 * g.larg) % (2 * g.larg);   // a pessoa vai até o fim do trecho e volta
const xDaPessoa = (g, x0 = g.x0) => { const m = indoNoTrecho(g, x0); return g.a + (m < g.larg ? m : 2 * g.larg - m) + (g.ox || 0); };
const yDaPessoa = g => g.y + (g.oy || 0);
const ladoDaPessoa = g => (g.v > 0) === (indoNoTrecho(g) < g.larg) ? 1 : -1;
const caixaDaPessoa = (g, x = xDaPessoa(g)) => [x, yDaPessoa(g) - 2, g.meia, 3];
function picapesParadas() {
  const sab = ehSabado();
  return [['voinha', -46, -41, 44], ['thamirez', 46, -77, 44]].map(([id, dx, feira, dy]) => { const b = TOWN.blds.find(q => q.id === (sab ? 'feira' : id)); return [b.x * 16 + 24 + (sab ? feira : dx), b.y * 16 + dy - 6, 17, 6]; });
}
// ao estacionar, a vaga fica livre: ninguém aparece embaixo do carro
function limparVaga(car) {
  const eu = caixaDoCarro(car.x, car.y, car.s); eu[2] += 6; eu[3] += 3;
  transito().forEach(q => { for (let k = 0; k < 6 && bate(eu, caixaDoVeiculo(q)); k++) q.p -= q.sentido * (q.len + 24); });
  genteDaRua().forEach(g => { for (let k = 0; k < 6 && bate(eu, caixaDaPessoa(g)); k++) g.x0 += 24; });
}
// há alguém no caminho? (só impede chegar mais perto: sair de perto sempre pode)
function noCaminho(x, y, car) {
  const nova = caixaDoCarro(x, y, car.s), velha = caixaDoCarro(car.x, car.y, car.s);
  const chega = o => bate(nova, o) && Math.hypot(nova[0] - o[0], nova[1] - o[1]) < Math.hypot(velha[0] - o[0], velha[1] - o[1]) - .01;
  const q = transito().find(q => chega(caixaDoVeiculo(q))); if (q) return { veiculo: q };
  const g = genteDaRua().find(g => chega(caixaDaPessoa(g))); if (g) return { pessoa: g };
  return picapesParadas().some(chega) ? { parada: true } : null;
}
// esperando: buzina baixinha; a pessoa dá um passo para o lado e o veículo atravessado dá ré devagar. Ninguém some.
function esperarPassar(v, quem) {
  v.travado = (v.travado || 0) + 1;
  if (v.travado === 1) { tone(392, .09, 'square', .025); tone(392, .12, 'square', .025, .12); }
  if (quem.pessoa) quem.pessoa.desvio = 14;
  const q = quem.veiculo, car = v.car; if (!q || v.travado < 150) return;
  const atravessado = q.vert !== (car.s === 'cima' || car.s === 'baixo'), familiaNaFrente = ((q.vert ? car.y : car.x) - q.p) * q.sentido > 0;
  // quem está logo à frente da família só espera o sinal abrir; os outros se afastam devagar, para o lado que desimpede
  if (atravessado || familiaNaFrente) { q.re = 50; q.reD = Math.sign(q.p - (q.vert ? car.y : car.x)) || -q.sentido; }
}
const andandoOCarro = () => !!(viagem && !viagem.parado && (viagem.rota || held.up || held.down || held.left || held.right));
// o carro nunca dá meia-volta nem some à vista: segue até sair da tela e só então volta ao começo; no fim de uma rua, dobra a esquina
function naTelaDaCidade(x, y) { const v = viagem; if (!v || v.tela !== 'cidade' || !v.c) return false; const [l, t] = cantoDaCidade(v.c.x, v.c.y); return x > l - 48 && x < l + W + 48 && y > t - 56 && y < t + EX + 172; }
const temVaga = (vert, fixo, p, q) => transito().every(o => o === q || o.vert !== vert || o.fixo !== fixo || Math.abs(o.p - p) > (o.len + q.len) / 2 + 6);
function fimDaRua(q) {
  const c = q.casa, sentido = c.n % 2 ? 1 : -1;
  const t = q.vert && _trechos.find(t => t.cidade === q.pedaco && Math.abs(meioAv(t.r) - (q.sentido > 0 ? q.ate : q.de)) < 3);
  const fim = t ? meioAv(t.r) + sentido * 6 : q.sentido > 0 ? q.ate : q.de;   // a curva é bem onde a faixa da rua cruza a da avenida, sem pulinho
  if (q.sentido > 0 ? q.p < fim : q.p > fim) return;
  const p0 = c.sentido > 0 ? c.de + q.len / 2 : c.ate - q.len / 2;
  if (!naTelaDaCidade(q.vert ? q.fixo : q.p, q.vert ? q.p : q.fixo) && !naTelaDaCidade(c.vert ? c.fixo : p0, c.vert ? p0 : c.fixo) && temVaga(c.vert, c.fixo, p0, q)) { Object.assign(q, c, { p: p0 }); return; }
  if (!q.vert) return;   // a avenida continua: segue em frente até sair da tela
  if (t && temVaga(false, fim, q.fixo, q)) Object.assign(q, { vert: false, p: q.fixo, fixo: fim, sentido, de: t.de, ate: t.ate, cruzos: t.cruzos });
  else q.p = fim;   // esquina ocupada: espera a vez
}
function andarTransito() {
  const L = transito(), filas = new Map();
  L.forEach(q => { const id = (q.vert ? 'v' : 'h') + q.fixo; (filas.get(id) || filas.set(id, []).get(id)).push(q); });
  const eu = typeof viagem === 'object' && viagem && viagem.car && viagem.tela === 'cidade' ? caixaDoCarro(viagem.car.x, viagem.car.y, viagem.car.s) : null;
  filas.forEach(fila => fila.forEach(q => {
    if (q.re > 0) {   // dando espaço: se há outro encostado, ele vai junto
      const colado = fila.find(o => o !== q && (o.p - q.p) * q.reD > 0 && (o.p - q.p) * q.reD < (o.len + q.len) / 2 + 3);
      if (colado) { colado.re = Math.max(colado.re || 0, q.re); colado.reD = q.reD; } else { q.re--; q.p += q.reD * .7; }
      return;
    }
    // encostou no carro da família (numa esquina, por exemplo): afasta-se devagar, na hora
    if (eu && bate(caixaDoVeiculo(q), eu)) { q.re = 8; q.reD = Math.sign(q.p - eu[q.vert ? 1 : 0]) || -q.sentido; return; }
    const frente = q.p + q.sentido * q.len / 2;
    let vel = q.v;
    // o carro da família na mesma faixa: quem vem atrás espera sem encostar; quem está por baixo dele sai
    if (eu && Math.abs((q.vert ? eu[0] : eu[1]) - q.fixo) < (q.vert ? 11 : 10)) {
      const d = ((q.vert ? eu[1] : eu[0]) - q.p) * q.sentido, junto = q.len / 2 + (q.vert ? eu[3] : eu[2]) + 1;
      if (d > 0 && d < junto + 2) return;   // vem atrás: espera onde está
      if (d <= 0 && d > -junto - 40 && andandoOCarro()) vel = Math.max(vel, 1.4);   // logo à frente: aperta um pouco o passo, sem sumir
    }
    // sinal: a avenida para no vermelho (fase 0); a rua só anda nessa hora
    const parado = q.cruzos.some(([c, n]) => { if (!temSinal(n)) return false; const d = (c - frente) * q.sentido, fase = faseDoSinal(n); return d >= 22 && d < 24 + vel && (q.vert ? fase !== 0 : fase === 0); });
    const naFrente = fila.some(o => o !== q && (o.p - q.p) * q.sentido > 0 && (o.p - q.p) * q.sentido < (o.len + q.len) / 2 + 22);
    if (parado || naFrente) return;
    // não entra no cruzamento com alguém atravessado na frente
    const aFrente = q.vert ? [q.fixo, q.p + vel * q.sentido, 6, q.len / 2] : [q.p + vel * q.sentido, q.fixo, q.len / 2, 5], aqui = caixaDoVeiculo(q);
    if (transito().some(o => o.vert !== q.vert && bate(aFrente, caixaDoVeiculo(o)) && !bate(aqui, caixaDoVeiculo(o)))) { q.preso = (q.preso || 0) + 1; if (q.preso < 240) return; } else q.preso = 0;
    if (eu) { const n = q.vert ? [q.fixo, q.p + vel * q.sentido, 6, q.len / 2] : [q.p + vel * q.sentido, q.fixo, q.len / 2, 5]; if (bate(n, eu) && Math.hypot(n[0] - eu[0], n[1] - eu[1]) < Math.hypot((q.vert ? q.fixo : q.p) - eu[0], (q.vert ? q.p : q.fixo) - eu[1])) return; }
    q.p += vel * q.sentido;
    fimDaRua(q);
  }));
}
// as pessoas andam, param antes de esbarrar no carro e, se ele insiste, dão um passo para o lado
function andarGente() {
  const car = typeof viagem === 'object' && viagem && viagem.car && viagem.tela === 'cidade' ? viagem.car : null, eu = car && caixaDoCarro(car.x, car.y, car.s);
  genteDaRua().forEach(g => {
    if (viagem && g === viagem.falando) return;   // parou para conversar
    if (g.desvio > 0 && eu) {
      g.desvio--;
      if (car.s === 'lado' || car.s === 'volta') g.oy = clamp((g.oy || 0) + .7 * (Math.sign(yDaPessoa(g) - 2 - eu[1]) || 1), -22, 22);
      else g.ox = clamp((g.ox || 0) + .7 * (Math.sign(xDaPessoa(g) - eu[0]) || 1), -24, 24);
      return;
    }
    if ((g.ox || g.oy) && (!eu || Math.hypot(xDaPessoa(g) - eu[0], yDaPessoa(g) - eu[1]) > 40)) {   // o carro foi embora: volta devagar
      g.ox = Math.abs(g.ox || 0) < .3 ? 0 : g.ox - Math.sign(g.ox) * .3; g.oy = Math.abs(g.oy || 0) < .3 ? 0 : g.oy - Math.sign(g.oy) * .3;
    }
    const prox = caixaDaPessoa(g, xDaPessoa(g, g.x0 + g.v));
    if (eu && bate(eu, prox) && Math.abs(prox[0] - eu[0]) < Math.abs(xDaPessoa(g) - eu[0])) return;
    g.x0 += g.v;
  });
}
function luzes(c, x, y, w) { const a = (T >> 3) % 2; R(c, x, y, w, 3, '#24243a'); R(c, x + 1, y, (w >> 1) - 1, 2, a ? '#ff4040' : '#a02028'); R(c, x + (w >> 1), y, (w >> 1) - 1, 2, a ? '#2850a0' : '#50a0ff'); }
const DE_SERVICO = { viatura: ['#f4f4f8', '#2a3a6a'], ambulancia: ['#f4f4f8', '#e8803a'], bombeiro: ['#d8302a', '#f2c230'] };
function veiculoDeServico(c, q) {
  const [cor, faixa] = DE_SERVICO[q.tipo], O = '#24243a', J = '#bfe4f8', s = q.sentido, len = q.len;
  if (q.vert) {
    const x = q.fixo, topo = Math.round(q.p) - (len >> 1), frente = s > 0 ? topo + len - 9 : topo + 3;
    [3, len - 9].forEach(d => { R(c, x - 6, topo + d, 1, 6, O); R(c, x + 6, topo + d, 1, 6, O); });
    R(c, x - 5, topo, 11, len, O); R(c, x - 4, topo + 1, 9, len - 2, cor); R(c, x - 3, frente, 7, 5, J);
    R(c, x - 4, topo + (len >> 1) - 5, 1, 10, faixa); R(c, x + 4, topo + (len >> 1) - 5, 1, 10, faixa); luzes(c, x - 4, s > 0 ? frente - 4 : frente + 6, 9);
    if (q.tipo === 'ambulancia') { R(c, x - 1, topo + (len >> 1) - 4, 3, 9, '#e8303a'); R(c, x - 3, topo + (len >> 1) - 1, 7, 3, '#e8303a'); }
    if (q.tipo === 'bombeiro') for (let j = topo + 5; j < topo + len - 12; j += 4) R(c, x - 2, j, 5, 2, '#c8ccd8');
    return;
  }
  const y = q.fixo + 4, x = Math.round(q.p), e = -(len >> 1), roda = a => { R(c, a - 3, -4, 7, 6, O); R(c, a - 1, -2, 3, 2, '#c8c8d4'); };
  c.save(); c.translate(x, y); if (s < 0) c.scale(-1, 1);
  disc(c, 0, 1, len >> 1, 2, 'rgba(0,0,0,.2)');
  if (q.tipo === 'viatura') { R(c, e, -10, len, 8, O); R(c, e + 1, -9, len - 2, 6, cor); R(c, e + 1, -7, len - 2, 2, faixa); R(c, e + 5, -16, 13, 7, O); R(c, e + 6, -15, 11, 6, cor); R(c, e + 7, -14, 4, 4, J); R(c, e + 12, -14, 4, 4, J); luzes(c, e + 8, -19, 8); }
  else if (q.tipo === 'ambulancia') { R(c, e, -19, len, 17, O); R(c, e + 1, -18, len - 2, 15, cor); R(c, e + 1, -8, len - 2, 2, faixa); R(c, e + 7, -16, 3, 9, '#e8303a'); R(c, e + 4, -13, 9, 3, '#e8303a'); R(c, e + len - 9, -16, 7, 6, J); luzes(c, e + len - 14, -22, 10); }
  else { R(c, e, -18, len, 16, O); R(c, e + 1, -17, len - 2, 14, cor); R(c, e + 1, -8, len - 2, 2, faixa); R(c, e + len - 9, -15, 7, 6, J); for (let a = e + 3; a < e + len - 14; a += 5) R(c, a, -22, 2, 4, '#c8ccd8'); R(c, e + 3, -22, len - 18, 1, '#c8ccd8'); R(c, e + 3, -19, len - 18, 1, '#c8ccd8'); luzes(c, e + len - 11, -21, 8); }
  roda(e + 6); roda(e + len - 7); R(c, e + len - 2, -7, 2, 3, '#fff6a0');
  c.restore();
}
function veiculo(c, q) {
  if (DE_SERVICO[q.tipo]) { veiculoDeServico(c, q); return; }
  const O = '#24243a', J = '#bfe4f8', s = q.sentido, len = q.len;
  if (q.vert) {   // visto de cima, na rua
    const x = q.fixo, y = Math.round(q.p), topo = y - (len >> 1);
    if (q.tipo === 'moto') { R(c, x - 2, topo, 5, len, O); R(c, x - 3, y - 2, 7, 6, q.cor); disc(c, x, y - 1, 3, 3, '#f4f4f8'); if (q.entrega) { const b = s > 0 ? topo : topo + len - 8; R(c, x - 5, b, 11, 9, O); R(c, x - 4, b + 1, 9, 7, q.entrega); R(c, x - 4, b + 4, 9, 1, '#ffffff'); } return; }
    // 11 de largura: cabe na faixa (a rua tem 24, duas faixas)
    R(c, x - 6, topo + 3, 1, 6, O); R(c, x + 6, topo + 3, 1, 6, O); R(c, x - 6, topo + len - 9, 1, 6, O); R(c, x + 6, topo + len - 9, 1, 6, O);
    R(c, x - 5, topo, 11, len, O); R(c, x - 4, topo + 1, 9, len - 2, q.cor);
    const bico = s > 0 ? topo + len - 9 : topo + 3;
    R(c, x - 3, bico, 7, 5, J);
    if (q.tipo === 'carro') R(c, x - 3, s > 0 ? topo + 4 : topo + len - 8, 7, 4, J);
    if (q.tipo === 'onibus') for (let j = topo + 4; j < topo + len - 4; j += 6) { R(c, x - 4, j, 2, 4, J); R(c, x + 3, j, 2, 4, J); }
    if (q.tipo === 'caminhao') { const bau = s > 0 ? topo + 1 : topo + 12; R(c, x - 4, bau, 9, len - 13, '#e8e4d8'); R(c, x - 4, bau, 9, 1, O); R(c, x - 4, bau + len - 14, 9, 1, O); }
    R(c, x - 3, s > 0 ? topo + len - 2 : topo + 1, 2, 1, '#fff6a0'); R(c, x + 2, s > 0 ? topo + len - 2 : topo + 1, 2, 1, '#fff6a0');
    return;
  }
  const y = q.fixo + 4, x = Math.round(q.p);
  c.save(); c.translate(x, y); if (s < 0) c.scale(-1, 1);   // desenhado indo para a direita
  const e = -(len >> 1);
  disc(c, 0, 1, len >> 1, 2, 'rgba(0,0,0,.2)');
  const roda = a => { R(c, a - 3, -4, 7, 6, O); R(c, a - 1, -2, 3, 2, '#c8c8d4'); };
  if (q.tipo === 'moto') { roda(e + 2); roda(e + len - 3); R(c, -4, -7, 9, 4, q.cor); R(c, 3, -10, 2, 4, O); R(c, -3, -13, 5, 7, '#3a3a52'); disc(c, -1, -15, 3, 3, q.cor); R(c, 0, -16, 3, 2, J); if (q.entrega) { R(c, -13, -19, 10, 11, O); R(c, -12, -18, 8, 9, q.entrega); R(c, -12, -15, 8, 2, '#ffffff'); } }
  else if (q.tipo === 'onibus') { R(c, e, -19, len, 17, O); R(c, e + 1, -18, len - 2, 15, q.cor); for (let a = e + 4; a < e + len - 8; a += 8) R(c, a, -15, 6, 6, J); R(c, e + len - 7, -16, 5, 11, J); R(c, e + 1, -6, len - 2, 2, '#f4f4f8'); roda(e + 8); roda(e + len - 9); R(c, e + len - 2, -7, 2, 3, '#fff6a0'); }
  else if (q.tipo === 'caminhao') { R(c, e, -20, 26, 17, O); R(c, e + 1, -19, 24, 15, '#e8e4d8'); R(c, e + 3, -13, 20, 3, q.cor); R(c, e + 26, -15, 12, 12, O); R(c, e + 27, -14, 10, 10, q.cor); R(c, e + 31, -13, 5, 5, J); roda(e + 6); roda(e + 16); roda(e + len - 6); R(c, e + len - 2, -7, 2, 3, '#fff6a0'); }
  else { R(c, e, -10, len, 8, O); R(c, e + 1, -9, len - 2, 6, q.cor); R(c, e + 5, -16, 13, 7, O); R(c, e + 6, -15, 11, 6, q.cor); R(c, e + 7, -14, 4, 4, J); R(c, e + 12, -14, 4, 4, J); roda(e + 5); roda(e + len - 6); R(c, e + len - 2, -8, 2, 2, '#fff6a0'); R(c, e, -8, 2, 2, '#e83838'); }
  c.restore();
}
// frente: undefined desenha tudo; false só o que fica atrás do carro da família; true só o que fica na frente
function drawTransito(c, left, top, frente, corte) {
  transito().forEach(q => { const x = q.vert ? q.fixo : q.p, y = q.vert ? q.p : q.fixo; if (frente !== undefined && (y > corte) !== frente) return; if (x > left - 40 && x < left + 280 && y > top - 50 && y < top + EX + 170) veiculo(c, q); });
}
