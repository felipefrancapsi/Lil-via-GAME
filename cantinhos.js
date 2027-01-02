// ===== Quando a brincadeira é em outro canto da casa, a cena vai junto com eles =====
// só nas casas da família, e só nas ações que pedem outro lugar (colo, bater palma, voar alto etc. ficam na sala)
const CANTOS = [
  // [o que a ação diz, cômodo, nome na plaquinha, ao ar livre, sem o nome de quem]
  [/^lavar as mãos/i, 'banheiro', 'BANHEIRO'],
  [/consultar a laika|vacinar o urso|kit de médico|ouvir o coração/i, 'clinica', 'CONSULTÓRIO'],
  [/^costurar/i, 'costura', 'COSTURA'],
  [/^programar/i, 'computador', 'COMPUTADOR'],
  [/cabaninha/i, 'cabana', 'CABANINHA'],
  [/^ver o jogo/i, 'tv', 'SALA DE TV'],
  [/rodopiar|assistir ensaio/i, 'bale', 'SALA DE BALÉ'],
  [/enterrada|ver o drible/i, 'quadra', 'QUADRA', true],
  [/churrasquinho/i, 'churrasco', 'CHURRASQUEIRA', true],
  [/^rede$/i, 'rede', 'REDE', true],
  [/gira-gira|^pique|bola no pé/i, 'quintal', 'QUINTAL', true],
  [/ver as estrelas/i, 'estrelas', 'CÉU DE ESTRELAS', true, true],
  [/bolhas(?! na)|bolinha sabão/i, 'bolhas', 'QUINTAL', true],
  [/boneca|ver brinquedos|carrinho(s)?$|blocos|bloquinhos|pelúcia|robozinho|^casinha/i, 'brinquedos', 'QUARTO'],
  [/desenhar|pintar desenho/i, 'arte', 'MESA DE DESENHO'],
  [/hist[oó]ria|livro|escolinha|estudar/i, 'leitura', 'CANTINHO DE LEITURA', false, true],
  [/pente|espelho|pintar as unhas|maquiagem|coque|cosplay|^fantasia|perfume|laço novo/i, 'espelho', 'PENTEADEIRA'],
  [/lanch|fruta|frutinha|bolo|bolinho|omelete|café da tarde|arrumar a mesa|lamber a colher|festa do chá|massa|provador/i, 'cozinha', 'COZINHA'],
  [/tambor|m[uú]sica|viol[aã]o|piano/i, 'musica', 'CANTINHO DA MÚSICA', false, true],
  [/horta|regar|flores|^flor$/i, 'jardim', 'JARDIM', true]
];
let canto = null;
function cantoDe(acao, p) {
  if (!p || !p.who || !(ANFITRIOES[place.bg] || place.bg === 'nilson')) return null;
  if (typeof acao[1] === 'function' && !acao[1].fala) return null;   // jogos com tela própria ficam como estão
  const id = ID_DE[p.who], quem = QUEM[p.who];
  if (!id || !PEOPLE[id] || !quem) return null;
  const c = CANTOS.find(k => k[0].test(acao[0])); if (!c) return null;
  return { tipo: c[1], nome: c[2] + (c[4] ? '' : (quem[0] === 'a' ? ' DA ' : ' DO ') + quem[1].replace(/^(Tia|Tio|Titia|Vovó|Vovô) /, '$1 ').toUpperCase()), fora: !!c[3], id };
}
async function noCantinho(acao, p, fazerla) {
  const k = cantoDe(acao, p); if (!k) return fazerla();
  const antes = { bg: place.bg, actors: place.actors, lx: place.lx };
  await fadeTo(1); canto = k; Object.assign(place, { bg: k.fora ? 'canto_fora' : 'canto', actors: [actor(k.id, 58)], lx: 150, anim: typeof acao[1] === 'function' ? place.anim && Object.assign(place.anim, { i: 0 }) : null }); await fadeTo(0);
  try { await fazerla(); } finally { await fadeTo(1); canto = null; place.anim = null; Object.assign(place, antes); await fadeTo(0); }
}
const _boneca = (c, x, y, cor, cabelo) => { R(c, x + 1, y, 8, 3, cabelo); R(c, x + 2, y + 3, 6, 5, '#f0c8a8'); R(c, x + 3, y + 5, 1, 1, '#241c24'); R(c, x + 6, y + 5, 1, 1, '#241c24'); R(c, x + 1, y + 8, 8, 8, cor); R(c, x + 2, y + 16, 2, 3, '#f0c8a8'); R(c, x + 6, y + 16, 2, 3, '#f0c8a8'); };
function desenharCanto(c) {
  const k = canto; if (!k) return;
  if (k.fora) {
    R(c, 0, 0, 240, 112, '#a4d8fc'); disc(c, 214, 16, 9, 9, '#ffe060'); R(c, 0, 58, 240, 22, '#d8b078'); for (let x = 2; x < 240; x += 12) { R(c, x, 50, 8, 30, '#e8c890'); disc(c, x + 4, 50, 4, 3, '#e8c890'); }
    R(c, 0, 80, 240, 32, '#6ab868'); R(c, 0, 80, 240, 3, '#88d080');
    if (k.tipo === 'jardim') [['#e8607a', 12], ['#f8c820', 28], ['#9a6ad8', 98], ['#ffffff', 116], ['#f8903a', 190], ['#e8607a', 208], ['#f8c820', 226]].forEach(([cor, x], i) => { R(c, x, 82, 2, 14, '#3a8a48'); disc(c, x + 1, 80 + (i % 2) * 3, 5, 5, cor); disc(c, x + 1, 80 + (i % 2) * 3, 2, 2, '#f8e060'); });
    else if (k.tipo === 'bolhas') for (let i = 0; i < 16; i++) { const x = (i * 47 + 20) % 232, y = 90 - (T / 2 + i * 23) % 88, r = 3 + i % 3; disc(c, x, y, r, r, '#d8f0ff'); R(c, x - 1, y - 1, 2, 2, '#ffffff'); }
    else if (k.tipo === 'quadra') { R(c, 0, 80, 240, 32, '#d8884a'); R(c, 0, 80, 240, 2, '#ffffff'); R(c, 120, 80, 2, 32, '#ffffff'); R(c, 212, 22, 4, 60, '#8a8aa0'); sinal(c, 188, 12, 40, 28, '#ffffff'); R(c, 198, 20, 20, 14, '#f8d0c0'); R(c, 192, 36, 20, 3, '#e8602a'); for (let i = 0; i < 5; i++) R(c, 193 + i * 4, 39, 2, 10 - (i % 2) * 2, '#ffffff'); disc(c, 96, 95, 8, 8, '#e8782a'); R(c, 88, 94, 17, 1, '#5a2a10'); R(c, 96, 87, 1, 17, '#5a2a10'); }
    else if (k.tipo === 'churrasco') { R(c, 180, 44, 44, 40, '#c8785a'); for (let y = 48; y < 84; y += 8) R(c, 180, y, 44, 1, '#f0d0b8'); R(c, 192, 18, 20, 28, '#b0684a'); R(c, 188, 58, 28, 14, '#241c24'); for (let i = 0; i < 5; i++) R(c, 191 + i * 5, 66 + (T >> 3) % 2, 3, 4, i % 2 ? '#f8a030' : '#e8502a'); R(c, 186, 63, 32, 2, '#c8c8d0'); for (let i = 0; i < 4; i++) R(c, 189 + i * 7, 60, 5, 3, '#a8503a'); for (let i = 0; i < 4; i++) disc(c, 202 + Math.sin(T / 20 + i) * 4, 16 - ((T / 3 + i * 9) % 18), 3, 3, 'rgba(255,255,255,.7)'); }
    else if (k.tipo === 'rede') { R(c, 96, 40, 6, 66, '#8a5a38'); R(c, 226, 40, 6, 66, '#8a5a38'); for (let x = 102; x < 226; x += 2) { const y = 62 + Math.round(Math.sin((x - 102) / 124 * 3.1416) * 24); R(c, x, y, 2, 7, (x >> 2) % 3 ? '#e8607a' : '#f8c820'); } }
    else if (k.tipo === 'estrelas') { R(c, 0, 0, 240, 80, '#1d1838'); for (let i = 0; i < 46; i++) if ((T + i * 13) % 90 < 72) R(c, Math.floor(acaso(i + 7) * 236), 20 + Math.floor(acaso(i + 90) * 56), 1 + i % 2, 1 + i % 2, i % 3 ? '#fff8c0' : '#ffd0e8'); disc(c, 204, 30, 13, 13, '#fff2b0'); disc(c, 209, 26, 11, 11, '#1d1838'); R(c, 0, 80, 240, 32, '#2f6a48'); }
    else if (k.tipo === 'quintal') { disc(c, 196, 66, 22, 18, '#4a9a58'); R(c, 193, 70, 7, 20, '#8a5a38'); R(c, 108, 86, 44, 4, '#5ab0e8'); R(c, 128, 70, 4, 22, '#8a8aa0'); disc(c, 130, 69, 4, 3, '#e84a5a'); }
  } else {
    const parede = { brinquedos: '#f8e0ea', arte: '#fff0d8', leitura: '#e4ecd8', espelho: '#ece0f6', cozinha: '#e0f0f4', musica: '#f6e4d4', banheiro: '#d8eef4', clinica: '#e8f4ec', costura: '#f8e8f0', computador: '#e4e8f8', cabana: '#f4ecd8', tv: '#e8e0d4', bale: '#fbe8ee' }[k.tipo];
    R(c, 0, 0, 240, 112, parede); R(c, 0, 76, 240, 36, '#c89a6a'); R(c, 0, 76, 240, 3, '#9a7048'); for (let x = 0; x < 240; x += 26) R(c, x, 79, 1, 33, '#b4865a');
    if (k.tipo === 'brinquedos') {
      [20, 44].forEach(y => { R(c, 150, y + 19, 84, 3, '#9a7048'); }); [['#e8607a', '#4a2a18'], ['#5ab0e8', '#e8b040'], ['#9a6ad8', '#1a1210'], ['#6ab868', '#a8502a'], ['#f8903a', '#2a1c18']].forEach(([r, h], i) => { _boneca(c, 154 + i * 16, 20, r, h); _boneca(c, 154 + i * 16, 44, h === '#e8b040' ? '#e8607a' : '#f6a6c4', r); });
      R(c, 6, 66, 40, 16, '#f6a6c4'); R(c, 6, 60, 12, 10, '#fffaf0'); R(c, 4, 56, 3, 28, '#9a7048');
      disc(c, 120, 101, 72, 9, '#d8a8e0'); [[92, 92, '#e8607a', '#1a1210'], [182, 90, '#5ab0e8', '#e8b040'], [196, 92, '#f8c820', '#4a2a18']].forEach(([x, y, r, h]) => _boneca(c, x, y, r, h));
      [[212, 100, '#e84a5a'], [222, 100, '#5ab0e8'], [217, 91, '#f8c820']].forEach(([x, y, cor]) => R(c, x, y, 9, 9, cor));
    } else if (k.tipo === 'arte') {
      [[150, 14], [180, 24], [208, 12]].forEach(([x, y], i) => { sinal(c, x, y, 24, 20, '#ffffff'); disc(c, x + 12, y + 10, 5, 5, ['#f8c820', '#e8607a', '#5ab0e8'][i]); R(c, x + 4, y + 15, 16, 2, '#6ab868'); });
      R(c, 86, 86, 110, 6, '#a8703c'); R(c, 92, 92, 5, 16, '#8a5a30'); R(c, 185, 92, 5, 16, '#8a5a30'); R(c, 96, 81, 22, 6, '#ffffff'); R(c, 160, 82, 20, 5, '#ffffff'); ['#e8607a', '#f8c820', '#5ab0e8', '#6ab868', '#9a6ad8'].forEach((cor, i) => { R(c, 122 + i * 6, 79, 3, 8, cor); R(c, 123 + i * 6, 77, 1, 2, '#f0c8a8'); });
    } else if (k.tipo === 'leitura') {
      sinal(c, 172, 12, 60, 66, '#a8703c'); for (let s = 0; s < 3; s++) { R(c, 174, 32 + s * 20, 56, 3, '#6a4428'); for (let i = 0; i < 9; i++) R(c, 176 + i * 6, 17 + s * 20 + (i % 3), 4, 15 - (i % 3), ['#e8607a', '#5ab0e8', '#f8c820', '#6ab868', '#9a6ad8'][(i + s) % 5]); }
      disc(c, 110, 101, 70, 9, '#a8c890'); R(c, 4, 60, 26, 36, '#e8903a'); R(c, 2, 74, 34, 22, '#f8a850'); R(c, 118, 96, 22, 7, '#ffffff'); R(c, 128, 96, 2, 7, '#c8bca0');
    } else if (k.tipo === 'espelho') {
      disc(c, 188, 40, 27, 32, '#e8c060'); disc(c, 188, 40, 23, 28, '#cfeaf8'); R(c, 176, 22, 4, 20, '#ffffff'); R(c, 152, 74, 74, 6, '#c8689a'); R(c, 156, 80, 5, 26, '#a84a7a'); R(c, 218, 80, 5, 26, '#a84a7a');
      [[160, '#e84a8a'], [172, '#9a6ad8'], [202, '#5ab0e8'], [212, '#f8903a']].forEach(([x, cor]) => { R(c, x, 66, 5, 8, cor); R(c, x + 1, 63, 3, 3, '#f8f0e0'); }); disc(c, 110, 101, 66, 8, '#c8b0e8');
    } else if (k.tipo === 'cozinha') {
      R(c, 156, 10, 78, 26, '#ffffff'); R(c, 194, 10, 2, 26, '#c8d0d8'); R(c, 156, 54, 78, 30, '#f8c878'); R(c, 154, 50, 82, 5, '#9a7048'); R(c, 164, 40, 16, 10, '#c8ccd8'); disc(c, 206, 46, 10, 5, '#f6a6c4'); R(c, 196, 46, 21, 5, '#e0a060');
      R(c, 86, 86, 74, 6, '#a8703c'); R(c, 92, 92, 5, 16, '#8a5a30'); R(c, 149, 92, 5, 16, '#8a5a30'); disc(c, 110, 84, 10, 3, '#ffffff'); disc(c, 106, 81, 3, 3, '#e84a5a'); disc(c, 113, 81, 3, 3, '#f8c820'); R(c, 130, 77, 8, 9, '#f8903a');
    } else if (k.tipo === 'banheiro') {
      for (let y = 8; y < 76; y += 12) R(c, 0, y, 240, 1, '#b8dce8'); for (let x = 8; x < 240; x += 16) R(c, x, 0, 1, 76, '#b8dce8');
      disc(c, 176, 34, 18, 22, '#c8a060'); disc(c, 176, 34, 15, 19, '#cfeaf8'); R(c, 152, 66, 50, 10, '#ffffff'); R(c, 170, 76, 14, 30, '#e8eef2'); R(c, 174, 56, 3, 10, '#a8b0bc'); R(c, 177, 56, 8, 3, '#a8b0bc'); for (let i = 0; i < 4; i++) R(c, 183, 60 + (T / 4 + i * 5) % 8, 2, 3, '#5ab0e8'); R(c, 156, 60, 10, 6, '#f6a6c4'); R(c, 214, 30, 16, 30, '#f8c820');
    } else if (k.tipo === 'clinica') {
      sinal(c, 190, 10, 30, 30, '#ffffff'); R(c, 201, 14, 8, 22, '#e84a5a'); R(c, 194, 21, 22, 8, '#e84a5a'); R(c, 134, 82, 78, 8, '#ffffff'); R(c, 140, 90, 5, 18, '#9aa8b8'); R(c, 201, 90, 5, 18, '#9aa8b8');
      disc(c, 172, 66, 10, 9, '#c8884a'); disc(c, 164, 58, 4, 4, '#c8884a'); disc(c, 180, 58, 4, 4, '#c8884a'); disc(c, 172, 78, 12, 7, '#c8884a'); R(c, 168, 64, 2, 2, '#241c24'); R(c, 175, 64, 2, 2, '#241c24'); R(c, 178, 72, 6, 4, '#f8e060'); R(c, 118, 76, 14, 30, '#5ab0e8'); R(c, 121, 72, 8, 5, '#3a6a9a'); R(c, 122, 86, 6, 2, '#ffffff'); R(c, 124, 84, 2, 6, '#ffffff');
    } else if (k.tipo === 'costura') {
      [[150, '#e8607a'], [166, '#5ab0e8'], [182, '#f8c820'], [198, '#6ab868'], [214, '#9a6ad8']].forEach(([x, cor]) => { R(c, x, 14, 12, 30, cor); R(c, x, 14, 12, 4, '#ffffff'); }); R(c, 140, 84, 90, 6, '#a8703c'); R(c, 146, 90, 5, 18, '#8a5a30'); R(c, 219, 90, 5, 18, '#8a5a30');
      R(c, 168, 66, 34, 8, '#c85a8a'); R(c, 192, 66, 10, 18, '#c85a8a'); R(c, 166, 66, 8, 14, '#c85a8a'); R(c, 169, 80, 2, 4 - (T >> 2) % 2 * 2, '#8a8aa0'); disc(c, 205, 70, 4, 4, '#f8f0e0'); R(c, 150, 80, 22, 5, '#f8e060'); disc(c, 110, 101, 62, 8, '#f0b8d0');
    } else if (k.tipo === 'computador') {
      R(c, 132, 78, 98, 6, '#a8703c'); R(c, 138, 84, 5, 24, '#8a5a30'); R(c, 219, 84, 5, 24, '#8a5a30'); sinal(c, 156, 32, 56, 38, '#1d2a48'); for (let i = 0; i < 6; i++) R(c, 160 + (i % 2) * 5, 36 + i * 5, 14 + (i * 7 + (T >> 4)) % 24, 2, ['#5ad07a', '#5ab0e8', '#f8c820'][i % 3]); R(c, 181, 70, 6, 8, '#6a6a80'); R(c, 160, 73, 40, 5, '#d8d8e0'); R(c, 216, 70, 8, 8, '#e8607a'); disc(c, 104, 101, 62, 8, '#b8b8e8');
    } else if (k.tipo === 'cabana') {
      for (let i = 0; i < 64; i++) R(c, 172 - i, 36 + i, i * 2 + 2, 1, i % 12 < 6 ? '#f8f0e0' : '#e8a0b8'); for (let i = 0; i < 40; i++) R(c, 172 - (i >> 1), 60 + i, i, 1, '#6a4a5a'); R(c, 171, 28, 2, 10, '#8a5a30'); R(c, 173, 28, 10, 6, '#f8c820'); disc(c, 104, 101, 60, 8, '#d8c0a0'); [[212, 98], [40, 96], [60, 88]].forEach(([x, y]) => { R(c, x, y, 16, 8, '#5ab0e8'); R(c, x + 2, y + 2, 12, 2, '#ffffff'); });
    } else if (k.tipo === 'tv') {
      sinal(c, 150, 22, 76, 46, '#3a8a48'); R(c, 187, 22, 2, 46, '#ffffff'); disc(c, 188, 45, 8, 8, '#ffffff'); disc(c, 188, 45, 6, 6, '#3a8a48'); const bx = 160 + (T / 2 % 56), by = 34 + Math.abs(Math.sin(T / 14)) * 24; disc(c, bx, by, 3, 3, '#f8f8f8'); R(c, 160, 40, 4, 8, '#e84a5a'); R(c, 212, 52, 4, 8, '#5ab0e8'); R(c, 146, 72, 84, 12, '#a8703c'); R(c, 8, 70, 40, 30, '#5a7ab0'); R(c, 4, 82, 48, 20, '#6a8ac0'); disc(c, 104, 101, 60, 8, '#d8a878');
    } else if (k.tipo === 'bale') {
      sinal(c, 132, 10, 98, 62, '#cfeaf8'); R(c, 162, 10, 2, 62, '#ffffff'); R(c, 196, 10, 2, 62, '#ffffff'); R(c, 128, 54, 106, 4, '#a8703c'); [134, 180, 226].forEach(x => R(c, x, 58, 3, 20, '#a8703c')); [[140, 98], [154, 100]].forEach(([x, y]) => { disc(c, x, y, 5, 3, '#f6a6c4'); R(c, x - 1, y - 8, 1, 7, '#f6a6c4'); }); disc(c, 100, 101, 60, 8, '#f6c8d8');
    } else {
      [[150, 18], [176, 34], [206, 16], [228, 40]].forEach(([x, y], i) => { const b = Math.round(Math.sin(T / 12 + i) * 3); disc(c, x, y + b + 10, 4, 3, '#6a4a9a'); R(c, x + 3, y + b - 2, 2, 13, '#6a4a9a'); R(c, x + 3, y + b - 2, 7, 3, '#6a4a9a'); });
      disc(c, 190, 90, 18, 7, '#f8e8d0'); R(c, 172, 90, 37, 18, '#c8503a'); disc(c, 190, 108, 18, 4, '#a83c28'); disc(c, 190, 90, 15, 5, '#fff8e8'); disc(c, 214, 84, 13, 16, '#c8884a'); disc(c, 214, 86, 4, 4, '#5a3418'); R(c, 212, 50, 4, 22, '#8a5a30');
      disc(c, 104, 101, 62, 8, '#e8b898');
    }
  }
  const w = Font.width(k.nome) + 12; sinal(c, 120 - (w >> 1), 3, w, 14, '#fff8fa'); Font.draw(c, k.nome, 126 - (w >> 1), 6, '#5a2a4a');
}
CENAS.canto = CENAS.canto_fora = desenharCanto;
COBERTOS.push('canto');
