// ===== Quando a brincadeira é em outro canto da casa, a cena vai junto com eles =====
// só nas casas da família, e só nas ações que pedem outro lugar (colo, bater palma, voar alto etc. ficam na sala)
const CANTOS = [
  // [o que a ação diz, cômodo, nome na plaquinha, ao ar livre]
  [/boneca|ursinho|ver brinquedos|carrinho(s)?$|blocos/i, 'brinquedos', 'QUARTO'],
  [/desenhar|desenhar juntas|desenhar a sala|desenhar o céu|pintar desenho/i, 'arte', 'MESA DE DESENHO'],
  [/hist[oó]ria|livro/i, 'leitura', 'CANTINHO DE LEITURA'],
  [/pente|espelho|pintar as unhas/i, 'espelho', 'PENTEADEIRA'],
  [/lanch|fruta|bolo/i, 'cozinha', 'COZINHA'],
  [/tambor|m[uú]sica|viol[aã]o|piano/i, 'musica', 'CANTINHO DA MÚSICA'],
  [/horta|regar|flores|^flor$/i, 'jardim', 'JARDIM', true],
  [/bolhas(?! na)|fazer bolhas/i, 'quintal', 'QUINTAL', true]
];
let canto = null;
function cantoDe(acao, p) {
  if (!p || !p.who || !(ANFITRIOES[place.bg] || place.bg === 'nilson')) return null;
  if (typeof acao[1] === 'function' && !acao[1].fala) return null;   // jogos com tela própria ficam como estão
  const id = ID_DE[p.who], quem = QUEM[p.who];
  if (!id || !PEOPLE[id] || !quem) return null;
  const c = CANTOS.find(k => k[0].test(acao[0])); if (!c) return null;
  return { tipo: c[1], nome: c[2] + (c[1] === 'musica' || c[1] === 'leitura' ? '' : (quem[0] === 'a' ? ' DA ' : ' DO ') + quem[1].replace(/^(Tia|Tio|Titia|Vovó|Vovô) /, '$1 ').toUpperCase()), fora: !!c[3], id };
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
    else for (let i = 0; i < 16; i++) { const x = (i * 47 + 20) % 232, y = 90 - (T / 2 + i * 23) % 88, r = 3 + i % 3; disc(c, x, y, r, r, '#d8f0ff'); R(c, x - 1, y - 1, 2, 2, '#ffffff'); }
  } else {
    const parede = { brinquedos: '#f8e0ea', arte: '#fff0d8', leitura: '#e4ecd8', espelho: '#ece0f6', cozinha: '#e0f0f4', musica: '#f6e4d4' }[k.tipo];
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
