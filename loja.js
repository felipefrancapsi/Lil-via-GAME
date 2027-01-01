'use strict';
// ===== Lojinha das Estrelinhas: acessórios, vestidos, quarto e brinquedos comprados com as estrelinhas =====
// [id, nome, preço, festa?]: o que é de festa não se compra, ganha-se na festa
const LOJA = [
  ['cabeca', 'Para a cabeça', [['flores', 'Tiara de flores', 8], ['gato', 'Orelhas de gatinho', 10], ['oculos', 'Óculos de sol', 10], ['praia', 'Chapéu de praia', 12], ['fone', 'Fone de música', 12], ['coroa', 'Coroa dourada', 18], ['gorro', 'Gorro de Natal', 0, 'Natal'], ['cartola', 'Cartola brilhante', 0, 'Ano-Novo'], ['penas', 'Tiara de penas', 0, 'Carnaval'], ['coelho', 'Orelhas de coelho', 0, 'Páscoa'], ['palha', 'Chapéu de palha', 0, 'Festa junina'], ['chef', 'Touca de chef', 0, '!A receita perdida'], ['detetive', 'Boina de detetive', 0, '!Quem comeu a coxinha?'], ['pesca', 'Chapéu de pescadora', 0, '#Peixes'], ['sereia', 'Tiara de sereia', 0, '#Conchinhas']]],
  ['estampa', 'Vestidos', [['bolinhas', 'De bolinhas', 8], ['listras', 'Listrado', 8], ['florido', 'Florido', 12], ['coracoes', 'De corações', 12], ['estrelas', 'De estrelas', 14], ['arcoiris', 'Arco-íris', 20], ['natal', 'De Natal', 0, 'Natal'], ['caipira', 'Caipira', 0, 'Festa junina'], ['xadrez', 'Xadrez de chef', 0, '#Receitas']]],
  ['parede', 'Paredes', [['rosa', 'Cor-de-rosa', 10], ['listrada', 'Listradinha', 10], ['nuvens', 'Céu com nuvens', 14], ['jardim', 'Jardim', 14], ['noite', 'Noite estrelada', 18]]],
  ['tapete', 'Tapetes', [['azul', 'Azul', 8], ['grama', 'Graminha', 8], ['lua', 'Noite lilás', 10], ['iris', 'Arco-íris', 14]]],
  ['enfeite', 'Enfeites', [['baloes', 'Balões', 6], ['planta', 'Plantinha', 6], ['retrato', 'Retrato da família', 10], ['luzinhas', 'Luzinhas', 12], ['aquario', 'Aquário', 16], ['relogio', 'Relógio cuco', 8], ['quadro', 'Quadro de flores', 8], ['girassol', 'Girassol', 8], ['varal', 'Varal de fotos', 10], ['abajur', 'Abajur', 12], ['vitrola', 'Vitrola', 16], ['urso', 'Urso gigante', 20], ['tenda', 'Cabaninha', 24], ['casinha', 'Casa de boneca', 28], ['medalha', 'Medalha da corrida', 0, '!A grande corrida'], ['estrela', 'Estrela do show', 0, '!O show de talentos'], ['album', 'Quadro de figurinhas', 0, '#Figurinhas']]],
  ['brinquedo', 'Brinquedos', [['piano', 'Pianinho', 18], ['foguete', 'Foguete de papelão', 20], ['cavalo', 'Cavalinho de balanço', 22], ['piscina', 'Piscina de bolinhas', 25]]]
];
const itemDe = id => { for (const [k, , l] of LOJA) { const i = l.find(x => x[0] === id); if (i) return { cat: k, id, nome: i[1], preco: i[2], festa: i[3] }; } return null; };
const tem = id => !!(S && S.itens && S.itens[id]);
let _prova = null;   // o que está sendo provado na lojinha
const usando = cat => _prova && cat in _prova ? _prova[cat] : S && S.usa ? S.usa[cat] : null;
const enfeitado = id => (_prova && _prova.enfeite === id) || !!(S && S.usa && S.usa.enfeite && S.usa.enfeite[id]);
function darItem(id, vestir_ = true) {
  const i = itemDe(id); if (!i || tem(id)) return false; S.itens[id] = 1;
  if (i.cat === 'enfeite') S.usa.enfeite = Object.assign({}, S.usa.enfeite, { [id]: 1 }); else if (vestir_ && i.cat !== 'brinquedo') S.usa[i.cat] = id;
  return true;
}
// a Lilívia de agora, para as telas novas
function lili(c, x, y, k, extra) {
  const st = curStage(), o = Object.assign({ stage: st, t: T, mood: 'happy', bow: S.bow, nails: S.nails, hair: S.hair }, extra);
  drawSized(c, x, y, k, cc => { if (st === 0) drawBaby(cc, 0, 0, o); else if (st === 1) drawCrawler(cc, 0, 0, o); else drawGirl(cc, 0, 0, o); });
}

// ---------- desenho: cabeça ----------
function adornoLili(c, cx, top, o) {
  if (!S || o.closed) return; const id = usando('cabeca'), w = o.w, L = cx - (w >> 1), D = L + w;
  if (typeof fazFrio === 'function' && fazFrio()) { R(c, cx - 5, top + o.h - 1, 10, 2, '#e8505a'); R(c, cx - 5, top + o.h, 10, 1, '#b83844'); R(c, cx + 2, top + o.h + 1, 3, 5, '#e8505a'); R(c, cx + 2, top + o.h + 5, 3, 1, '#ffd8a0'); }   // cachecol nos dias frios
  if (!id) return;
  if (o.style === 'tuft' && id !== 'oculos') top += 3;   // no bebê o cabelo é baixinho: o enfeite assenta na cabeça
  if (id === 'flores') for (let i = 0; i < 5; i++) { const x = L + 1 + Math.round(i * (w - 4) / 4), y = top + (i === 0 || i === 4 ? 4 : 1); R(c, x - 1, y, 4, 2, '#5aa85a'); R(c, x, y - 1, 2, 3, ['#ff8ab4', '#ffffff', '#f8c040', '#c8a6ee', '#ff8a7a'][i]); R(c, x - 1, y, 4, 1, ['#ff8ab4', '#ffffff', '#f8c040', '#c8a6ee', '#ff8a7a'][i]); R(c, x, y, 1, 1, '#d8902a'); }
  if (id === 'gato') [[L + 1, 1], [D - 6, 0]].forEach(([x]) => { R(c, x, top - 1, 5, 3, '#38303a'); R(c, x + 1, top - 3, 3, 2, '#38303a'); R(c, x + 2, top - 4, 1, 1, '#38303a'); R(c, x + 2, top - 2, 1, 3, '#f6a6c4'); });
  if (id === 'coelho') [L + 3, D - 7].forEach(x => { R(c, x, top - 9, 4, 11, '#ffffff'); R(c, x + 1, top - 10, 2, 1, '#ffffff'); R(c, x + 1, top - 8, 2, 8, '#f8b0c8'); R(c, x + 3, top - 9, 1, 11, '#e4dce4'); });
  if (id === 'coroa') { R(c, L + 3, top - 1, w - 6, 3, '#f2c230'); R(c, L + 3, top + 1, w - 6, 1, '#c8921c'); for (let x = L + 3; x < D - 3; x += 3) { R(c, x, top - 3, 1, 2, '#f8d95e'); } R(c, cx - 1, top - 4, 2, 3, '#f8d95e'); R(c, cx - 1, top, 2, 1, '#e8405a'); R(c, L + 5, top, 1, 1, '#4a9ae8'); R(c, D - 6, top, 1, 1, '#4a9ae8'); }
  if (id === 'oculos') { const ey = top + (o.eyeY || 9), dx = o.eyeDx || 5; R(c, L, ey - 1, w, 1, '#e8407a'); [cx - dx - 1, cx + dx - 3].forEach(x => { R(c, x, ey - 1, 4, 4, '#2a2030'); R(c, x + 1, ey, 1, 1, '#a8c8f0'); R(c, x, ey - 2, 4, 1, '#e8407a'); }); }
  if (id === 'fone') { R(c, L + 2, top - 2, w - 4, 2, '#4a86d0'); R(c, L, top - 1, 3, 3, '#4a86d0'); R(c, D - 3, top - 1, 3, 3, '#4a86d0'); [L - 2, D - 1].forEach(x => { R(c, x, top + 5, 3, 6, '#2f5f9c'); R(c, x, top + 6, 3, 3, '#7ab4f0'); }); }
  const chapeu = (cor, aba, fita) => { R(c, L + 2, top - 4, w - 4, 6, cor); R(c, L + 4, top - 5, w - 8, 1, cor); R(c, L - 4, top + 2, w + 8, 2, aba); R(c, L - 2, top + 4, w + 4, 1, tom(aba, .82)); R(c, L + 2, top, w - 4, 2, fita); };
  if (id === 'praia') { chapeu('#fbeec0', '#f4dc98', '#f06a9a'); R(c, D - 6, top - 1, 3, 3, '#ffffff'); R(c, D - 5, top, 1, 1, '#f8c030'); }
  if (id === 'palha') { chapeu('#e8c06a', '#d8a848', '#d8403a'); for (let x = L - 3; x < D + 3; x += 3) R(c, x, top + 2, 1, 1, '#f4dc98'); R(c, L - 5, top + 1, 2, 1, '#e8c06a'); R(c, D + 3, top + 4, 2, 1, '#e8c06a'); }
  if (id === 'pesca') { R(c, L + 2, top - 3, w - 4, 5, '#8aa060'); R(c, L + 4, top - 4, w - 8, 1, '#8aa060'); R(c, L + 2, top, w - 4, 2, '#5a6e3a'); R(c, L - 3, top + 2, w + 6, 2, '#a4b87a'); R(c, D - 7, top - 1, 4, 2, '#f08a3a'); R(c, D - 3, top - 2, 2, 4, '#f08a3a'); R(c, D - 6, top - 1, 1, 1, '#22120c'); }
  if (id === 'sereia') { R(c, L + 3, top, w - 6, 2, '#5ac8c0'); [[-7, '#f8a8c0'], [-3, '#ffffff'], [0, '#f0c060'], [4, '#c8a6ee']].forEach(([d, k], i) => { disc(c, cx + d + 1, top - 1, 2, i === 2 ? 3 : 2, k); R(c, cx + d + 1, top - 1, 1, 2, tom(k, .8)); }); R(c, L + 1, top + 2, 2, 2, '#5ac8c0'); R(c, D - 3, top + 2, 2, 2, '#5ac8c0'); }
  if (id === 'chef') { R(c, L + 3, top - 2, w - 6, 4, '#ffffff'); R(c, L + 3, top + 1, w - 6, 1, '#d8dcec'); disc(c, cx - 4, top - 6, 4, 4, '#ffffff'); disc(c, cx + 4, top - 6, 4, 4, '#ffffff'); disc(c, cx, top - 8, 5, 4, '#ffffff'); R(c, cx - 3, top - 6, 7, 5, '#ffffff'); R(c, cx - 3, top - 5, 1, 3, '#d8dcec'); R(c, cx + 2, top - 5, 1, 3, '#d8dcec'); }
  if (id === 'detetive') { R(c, L + 3, top - 3, w - 6, 4, '#9a7a58'); R(c, L + 5, top - 5, w - 10, 2, '#9a7a58'); R(c, cx - 1, top - 6, 2, 1, '#6a4a30'); R(c, L + 3, top, w - 6, 1, '#6a4a30'); R(c, cx - 1, top - 5, 1, 5, '#b89a74'); [L, D - 4].forEach(x => { R(c, x, top - 1, 4, 5, '#7a5a3c'); R(c, x + 1, top, 2, 3, '#b89a74'); }); R(c, L + 2, top + 1, w - 4, 2, '#6a4a30'); R(c, L + 4, top + 3, w - 8, 1, '#5a3a24'); }
  if (id === 'gorro') { R(c, L - 1, top + 1, w + 2, 3, '#ffffff'); R(c, L + 1, top - 2, w - 2, 3, '#d8283a'); R(c, L + 3, top - 4, w - 5, 2, '#d8283a'); R(c, L + 6, top - 6, w - 7, 2, '#d8283a'); R(c, D - 2, top - 5, 3, 4, '#b81c2c'); R(c, D - 1, top - 1, 4, 4, '#ffffff'); }
  if (id === 'cartola') { R(c, L + 3, top - 7, w - 6, 9, '#2a2440'); R(c, L + 3, top - 1, w - 6, 2, '#f2c230'); R(c, L, top + 2, w, 1, '#2a2440'); [[5, -5], [9, -3], [12, -6]].forEach(([a, b], i) => { if (((T >> 4) + i) % 3) R(c, L + a, top + b, 1, 1, '#fff6c0'); }); }
  if (id === 'penas') { ['#e8407a', '#f8c030', '#3ab070', '#3a8ae0', '#a05ad8'].forEach((k, i) => { const x = cx - 1 + (i - 2) * 3, h = 7 - Math.abs(i - 2); R(c, x, top - h, 2, h + 1, k); R(c, x, top - h - 1, 1, 1, k); R(c, x + 1, top - h + 2, 1, h - 3, tom(k, 1.3)); }); R(c, L + 2, top + 1, w - 4, 2, '#f2c230'); [0, 4, 8].forEach(k => R(c, L + 4 + k, top + 1, 1, 1, '#e8407a')); }
}
// ---------- desenho: estampa do vestido (ponto a ponto, só dentro do tecido) ----------
const CORACAO = ['#.#', '###', '.#.'];
function corEstampa(id, x, y, n) {
  const a = x + 60;
  if (id === 'bolinhas') return (y % 4 === 1 && a % 4 === 0) || (y % 4 === 3 && a % 4 === 2) ? '#ffffff' : null;
  if (id === 'listras') return y % 3 === 0 ? 'rgba(255,255,255,.8)' : null;
  if (id === 'florido') { const u = a % 6, v = y % 5; return u === 2 && v === 2 ? '#f8d030' : (u === 1 || u === 3) && v === 2 || u === 2 && (v === 1 || v === 3) ? '#f0609a' : null; }
  if (id === 'coracoes') { const u = a % 6, v = y % 5; return u < 3 && v < 3 && CORACAO[v][u] === '#' ? '#e8406a' : null; }
  if (id === 'estrelas') { const u = a % 6, v = y % 5; return (u === 2 && v < 3) || (v === 1 && u > 0 && u < 4) ? '#ffe45a' : null; }
  if (id === 'arcoiris') return ['#f0606a', '#f8a04a', '#f8e05a', '#6ac86a', '#5aa8e8', '#a87ae0'][(y >> 1) % 6];
  if (id === 'caipira') return x >= 2 && x < 6 && y > n * .55 && y < n * .55 + 4 ? '#4a86d0' : a % 4 === 0 || y % 4 === 0 ? '#ffd8a8' : '#d8443a';
  if (id === 'xadrez') return y > n * .4 && x > -3 && x < 3 ? '#ffffff' : (a >> 1) % 2 === (y >> 1) % 2 ? '#e8505a' : '#fff4f0';
  if (id === 'natal') return y >= n - 2 ? '#ffffff' : x === 0 && y % 4 === 2 ? '#f8d040' : y === (n >> 1) ? '#2a7a3a' : '#c8283a';
  return null;
}
function estampaLili(c, cx, topo, n, larg) {
  if (!S) return; const id = usando('estampa'); if (!id) return;
  for (let y = 0; y < n; y++) { const m = larg(y); let ini = -m, cor = corEstampa(id, -m, y, n); for (let x = -m + 1; x <= m; x++) { const k = x < m ? corEstampa(id, x, y, n) : 0; if (k !== cor) { if (cor) R(c, cx + ini, topo + y, x - ini, 1, cor); ini = x; cor = k; } } }
}
// ---------- desenho: quarto ----------
function paredeLili(c) {
  const id = usando('parede'); if (!id) return;
  const nuvem = (x, y) => { disc(c, x, y, 9, 3, '#ffffff'); disc(c, x - 3, y - 3, 4, 3, '#ffffff'); disc(c, x + 3, y - 2, 4, 3, '#ffffff'); };
  if (id === 'rosa') R(c, 0, 0, 240, 40, '#fbd8e4');
  if (id === 'listrada') for (let x = 0; x < 240; x += 10) R(c, x, 0, 10, 40, (x / 10) & 1 ? '#fdf0c8' : '#f6dc98');
  if (id === 'nuvens') { R(c, 0, 0, 240, 40, '#bfe2f6'); [[24, 14], [62, 30], [108, 12], [150, 12], [182, 32]].forEach(p => nuvem(...p)); }
  if (id === 'jardim') { R(c, 0, 0, 240, 40, '#e6f4d8'); for (let i = 0; i < 16; i++) { const x = 6 + i * 15, y = 22 + (i * 7) % 12, k = ['#f07aa0', '#f8c030', '#8a7ae0'][i % 3]; R(c, x + 1, y + 3, 1, 40 - y - 3, '#5aa85a'); R(c, x, y + 1, 3, 1, k); R(c, x + 1, y, 1, 3, k); } }
  if (id === 'noite') { R(c, 0, 0, 240, 40, '#38387a'); for (let i = 0; i < 34; i++) { const p = (T + i * 17) % 120 < 90; if (p) R(c, (i * 41) % 238, 3 + (i * 23) % 35, i % 4 ? 1 : 2, i % 4 ? 1 : 2, i % 3 ? '#fff6c0' : '#c8d8ff'); } disc(c, 146, 12, 5, 5, '#fff0b0'); disc(c, 149, 10, 4, 4, '#38387a'); }
}
const TAPETES = { azul: ['#6a9ad0', '#94bce8', '#c4defa'], grama: ['#4a9a4a', '#6ab860', '#8ad070'], lua: ['#6a5ab0', '#8a7ad0', '#b0a4ec'] };
function tapeteLili(c) {
  const id = usando('tapete'); if (!id) return false;
  if (id === 'iris') ['#f0707a', '#f8a85a', '#f8e06a', '#78cc78', '#6ab0ec', '#b48ae4'].forEach((k, i) => disc(c, 150, 99, 66 - i * 10, 11 - i * 1.7 | 0, k));
  else { const t = TAPETES[id]; disc(c, 150, 99, 66, 11, t[0]); disc(c, 150, 99, 60, 9, t[1]); disc(c, 150, 99, 44, 6, t[2]); if (id === 'lua') [[100, 98], [116, 104], [190, 97], [178, 105]].forEach(([x, y]) => { R(c, x - 1, y, 3, 1, '#ffe88a'); R(c, x, y - 1, 1, 3, '#ffe88a'); }); if (id === 'grama') [[96, 98], [112, 105], [196, 100], [182, 106]].forEach(([x, y], i) => { R(c, x, y, 2, 2, i % 2 ? '#ffffff' : '#f8d040'); }); }
  return true;
}
const ENFEITE_DES = {
  album: c => { { R(c, 4, 22, 30, 24, '#c8921c'); R(c, 6, 24, 26, 20, '#2a6a4a'); [0, 1, 2, 3, 4, 5].forEach(i => { const x = 8 + (i % 3) * 8, y = 26 + (i / 3 | 0) * 9; R(c, x, y, 6, 7, '#ffffff'); R(c, x + 1, y + 1, 4, 4, ['#f06a8a', '#5ab0f0', '#8ac85a', '#f8c840', '#b88ae0', '#f8a04a'][i]); R(c, x + 2, y + 2, 2, 2, '#f0cdb0'); }); } },
  medalha: c => { { R(c, 158, 4, 3, 9, '#4a86d0'); R(c, 164, 4, 3, 9, '#e8505a'); R(c, 160, 11, 5, 3, '#ffffff'); disc(c, 162, 18, 6, 6, '#c8921c'); disc(c, 162, 18, 5, 5, '#f8d040'); R(c, 161, 15, 2, 6, '#c8921c'); R(c, 160, 16, 1, 1, '#c8921c'); } },
  estrela: c => { { const b = (T >> 4) & 1; R(c, 198, 2, 1, 8, '#8a8aa8'); [[0, 1], [1, 1], [2, 2], [3, 9], [4, 7], [5, 6], [6, 6], [7, 7], [8, 7]].forEach(([y, w]) => R(c, 198 - w, 9 + y, w * 2 + 1, 1, y < 2 && b ? '#fff6c0' : '#f8c830')); R(c, 195, 13, 2, 2, '#fff6c0'); R(c, 197, 17, 3, 2, 'rgba(200,120,20,.35)'); if (b) { R(c, 186, 8, 2, 2, '#fff6c0'); R(c, 208, 18, 2, 2, '#fff6c0'); } } },
  luzinhas: c => { for (let i = 0; i < 24; i++) { const x = i * 10 + 4, y = 4 + Math.round(Math.sin(i / 23 * Math.PI * 4) ** 2 * 5), on = ((T >> 5) + i) % 4 !== 0, k = ['#ff6a7a', '#ffd84a', '#5ad08a', '#5ab0ff', '#d88aff'][i % 5]; R(c, x - 5, y - 1, 10, 1, '#5a6a5a'); if (on) disc(c, x, y + 2, 3, 3, 'rgba(255,240,160,.35)'); R(c, x - 1, y, 2, 3, on ? k : tom(k, .6)); } },
  retrato: c => { { R(c, 116, 3, 34, 15, '#c8923a'); R(c, 118, 5, 30, 11, '#fdf3e0'); [[125, '#1a1210', '#dba784'], [133, '#4a281a', '#e9b894'], [141, '#1a1214', '#f0cdb0']].forEach(([x, h, s], i) => { const y = i === 1 ? 11 : 9; R(c, x - 2, y - 2, 5, 2, h); R(c, x - 2, y, 5, 4, s); R(c, x - 1, y + 1, 1, 1, '#22120c'); R(c, x + 1, y + 1, 1, 1, '#22120c'); }); } },
  baloes: c => { [[180, 30, '#f06a8a'], [186, 24, '#5ab0f0'], [174, 24, '#f8c840']].forEach(([x, y, k], i) => { const yy = y + Math.round(Math.sin(T / 22 + i * 2) * 1.5); for (let j = 0; j < 9; j++) R(c, x + (180 - x) * j / 9, yy + 8 + j * 3, 1, 3, '#a8a0b0'); disc(c, x, yy, 6, 8, k); R(c, x - 3, yy - 4, 2, 3, 'rgba(255,255,255,.65)'); }); },
  planta: c => { { R(c, 73, 88, 10, 9, '#d8784a'); R(c, 72, 86, 12, 3, '#e89060'); [[78, 72, 3, 14], [73, 76, 3, 9], [82, 74, 3, 11]].forEach(([x, y, w, h]) => R(c, x - 1, y, 2, h + 1, '#3a8a4a')); disc(c, 78, 70, 4, 5, '#5ab85a'); disc(c, 72, 76, 4, 4, '#4aa850'); disc(c, 84, 74, 4, 4, '#6ac868'); } },
  aquario: c => { { R(c, 90, 84, 26, 3, '#b07848'); R(c, 92, 87, 3, 12, '#8a5a34'); R(c, 111, 87, 3, 12, '#8a5a34'); R(c, 91, 66, 24, 18, '#e8f6ff'); R(c, 92, 69, 22, 14, '#6ac0ec'); R(c, 92, 81, 22, 2, '#f0d890'); R(c, 109, 75, 2, 6, '#3a9a5a'); const f = Math.sin(T / 50), x = 102 + f * 6, d = Math.cos(T / 50) > 0 ? 1 : -1; R(c, x - 2, 74, 5, 3, '#ff8a3a'); R(c, x - d * 4, 73, 2, 5, '#ff8a3a'); R(c, x + d, 74, 1, 1, '#222'); R(c, 96, 79 - (T >> 3) % 9, 1, 1, '#ffffff'); } },
  urso: c => { { const m = '#b8804a', cl = '#d8a870'; disc(c, 222, 88, 15, 15, m); disc(c, 222, 90, 9, 9, cl); disc(c, 213, 101, 6, 5, m); disc(c, 231, 101, 6, 5, m); disc(c, 213, 101, 3, 3, cl); disc(c, 231, 101, 3, 3, cl); disc(c, 213, 58, 4, 4, m); disc(c, 231, 58, 4, 4, m); disc(c, 222, 67, 12, 11, m); disc(c, 222, 71, 6, 5, cl); R(c, 217, 65, 2, 3, '#22120c'); R(c, 225, 65, 2, 3, '#22120c'); R(c, 220, 69, 4, 2, '#4a2a1a'); R(c, 216, 78, 5, 4, '#e8506a'); R(c, 223, 78, 5, 4, '#e8506a'); R(c, 221, 79, 2, 2, '#b83048'); } }
};
// cada enfeite é desenhado no lugar de fábrica, mais o tanto que foi arrastado (S.deco); quem foi mexido por último fica na frente
function drawEnfeites(c) {
  const L = Object.keys((S && S.usa && S.usa.enfeite) || {}); if (_prova && _prova.enfeite && !L.includes(_prova.enfeite)) L.push(_prova.enfeite);
  L.forEach(id => { const f = ENFEITE_DES[id], d = (S.deco && S.deco[id]) || [0, 0]; if (!f) return; c.save(); c.translate(d[0], d[1]); f(c); c.restore(); });
}
function drawBrinquedo(c, id, x, y, t = T) {   // (x, y) = chão, no meio
  if (id === 'piano') { R(c, x - 26, y - 22, 52, 20, '#e8505a'); R(c, x - 26, y - 22, 52, 3, '#ff8a90'); for (let i = 0; i < 8; i++) R(c, x - 23 + i * 6, y - 14, 5, 10, '#ffffff'); [0, 1, 3, 4, 5].forEach(i => R(c, x - 19 + i * 6, y - 14, 3, 6, '#2a2430')); R(c, x - 22, y - 2, 4, 5, '#a83040'); R(c, x + 18, y - 2, 4, 5, '#a83040'); }
  if (id === 'foguete') { const f = (t >> 2) & 1; R(c, x - 9, y - 38, 18, 30, '#e8c890'); R(c, x + 5, y - 38, 4, 30, '#cfa868'); for (let i = 0; i < 9; i++) R(c, x - 9 + i, y - 39 - i * 1.4, 18 - i * 2, 2, '#e8505a'); disc(c, x, y - 28, 5, 5, '#ffffff'); disc(c, x, y - 28, 4, 4, '#6ab8f0'); R(c, x - 14, y - 18, 5, 12, '#4a86d0'); R(c, x + 9, y - 18, 5, 12, '#4a86d0'); R(c, x - 6, y - 8, 12, 3, '#8a8a98'); R(c, x - 4, y - 5, 8, 4 + f * 2, '#f8a030'); R(c, x - 2, y - 5, 4, 3 + f, '#fff0a0'); }
  if (id === 'cavalo') { const g = Math.round(Math.sin(t / 10) * 2); for (let i = -20; i <= 20; i++) R(c, x + i, y - Math.round(i * i / 90) + 1, 1, 2, '#c8506a'); R(c, x - 13, y - 14 + g, 3, 13, '#a87040'); R(c, x + 9, y - 14 - g, 3, 13, '#a87040'); R(c, x - 14, y - 24, 27, 11, '#c89058'); R(c, x + 8, y - 38 - g, 8, 16, '#c89058'); R(c, x + 8, y - 40 - g, 15, 8, '#c89058'); R(c, x + 9, y - 43 - g, 3, 4, '#a87040'); R(c, x + 16, y - 38 - g, 2, 2, '#22120c'); R(c, x + 5, y - 39 - g, 4, 17, '#6a3a20'); R(c, x - 18, y - 24, 4, 13, '#6a3a20'); R(c, x - 6, y - 27, 12, 5, '#e8506a'); R(c, x + 17, y - 33 - g, 7, 1, '#e8506a'); }
  if (id === 'piscina') { disc(c, x, y - 9, 32, 11, '#4a9ae0'); disc(c, x, y - 11, 28, 8, '#2f6fae'); for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 3 + (i * 7) % 22; disc(c, x + Math.cos(a) * r, y - 12 + Math.sin(a) * r * .25, 3, 3, ['#f0505a', '#f8d040', '#5ac06a', '#5ab0f0', '#f08ac0'][i % 5]); } R(c, x - 32, y - 8, 64, 1, '#8ac8f8'); }
}

// ---------- a lojinha ----------
function drawProva(c, cat, id) {
  drawRoom(c, { stage: Math.max(2, curStage()), night: false, t: T }); drawEnfeites(c);
  if (cat === 'brinquedo' && id) { lili(c, 116, 106, 1.3); drawBrinquedo(c, id, 172, 104); }
  else lili(c, 150, 106, ['cabeca', 'estampa', 'sapato', 'laco'].includes(cat) ? (curStage() >= 5 ? 1.9 : 2) : 1.4);
}
async function lojaCategoria(cat, soMeus) {
  const [, titulo, todos] = LOJA.find(x => x[0] === cat); let sel = 0;
  for (; ;) {
    const lista = todos.filter(x => soMeus ? tem(x[0]) : !x[3] || tem(x[0]) || true).filter(x => !soMeus || tem(x[0]));
    const emUso = id => cat === 'enfeite' ? !!(S.usa.enfeite && S.usa.enfeite[id]) : S.usa[cat] === id;
    const rot = lista.map(x => tem(x[0]) ? x[1] + (cat === 'brinquedo' ? ' (meu)' : emUso(x[0]) ? ' (usando)' : ' (guardado)') : x[3] ? x[1] + ({ '!': ': na missão', '#': ': coleção', '@': ': na Iraídes', '&': ': no álbum', '%': ': nas lojinhas' }[x[3][0]] || ': na festa') : x[1] + ': ' + x[2] + ' ★');
    const extra = cat !== 'enfeite' && cat !== 'brinquedo' && S.usa[cat] ? ['Tirar'] : [];
    const cena = c => {
      const x = menuUI && lista[menuUI.sel]; _prova = x ? { [cat]: x[0] } : extra.length && menuUI && menuUI.sel === lista.length ? { [cat]: null } : null;
      try { drawProva(c, cat, x && x[0]); } finally { _prova = null; }
      box(c, 3, 3, 28 + Font.width(S.stars + (S.stars === 1 ? ' estrela' : ' estrelas')), 16, { inner: '#f8d95e' }); c.drawImage(ICON.star, 9, 7); Font.draw(c, S.stars + (S.stars === 1 ? ' estrela' : ' estrelas'), 21, 8, '#303040');
    };
    overlay = cena;
    const i = await choose(rot.concat(extra, 'Voltar'), { cols: 1, start: sel, prompt: titulo });
    if (i < 0 || i === lista.length + extra.length) { overlay = null; return; }
    if (i === lista.length) { S.usa[cat] = null; sfx('ok'); save(); continue; }
    sel = i; const [id, nome, preco, festa] = lista[i];
    if (tem(id)) {
      if (cat === 'brinquedo') { overlay = null; await brincarCom(id); continue; }
      if (cat === 'enfeite') { S.usa.enfeite = Object.assign({}, S.usa.enfeite); if (emUso(id)) delete S.usa.enfeite[id]; else S.usa.enfeite[id] = 1; } else S.usa[cat] = emUso(id) ? null : id;
      sfx('good'); save(); continue;
    }
    if (festa && festa[0] === '!') { await say(nome + ' é prêmio de missão! Cumpram "' + festa.slice(1) + '" em MAIS > Missões.'); continue; }
    if (festa && festa[0] === '#') { await say(nome + ' é prêmio da coleção ' + festa.slice(1) + '. Veja quantas faltam em MAIS > Coleções.'); continue; }
    if (festa && festa[0] === '&') { await say(nome + ' é a lembrança de ' + festa.slice(1) + '! Complete a página da cidade no Álbum de viagem.'); continue; }
    if (festa === '%') { const k = CIDADE_LOJA.find(q => [ROUPINHAS, SAPATINHOS, LACINHOS].some(o => o[q.s][0] === id)); await say(nome + ' vende nas lojinhas de criança de ' + k.nome + '! Vá de carro, pelo mapa.'); continue; }
    if (festa === '@') { await say(nome + ' só vende na Iraídes Decor! Vá de carro ou a pé, pelo mapa.'); continue; }
    if (festa) { await say(nome + ' é presente de festa! Aparece na data: ' + festa + '. Veja em MAIS > Datas especiais.'); continue; }
    if (S.stars < preco) { sfx('miss'); await say('Faltam ' + (preco - S.stars) + ' ★. Para ganhar mais: desejo do dia, agenda completa, histórias, amizades e festas.'); continue; }
    _prova = null; const r = await choose(['Comprar', 'Agora não'], { cols: 1, boxW: 120, prompt: nome + ' por ' + preco + ' ★?' }); if (r !== 0) continue;
    S.stars -= preco; darItem(id); grant('loja'); marcar('loja'); sfx('grow'); burst('star', 10, 150, 60); save();
    await say(sortear('comprou', ['Comprado! A Lilívia bateu palmas de felicidade.', 'É seu! Embrulha para presente? Que nada, ela já quer usar!', 'Obrigada pela compra! A Lilívia pagou direitinho, uma estrelinha por vez.', 'Que escolha boa! O Papaleco fingiu que não queria um igual.', 'Plim! Mais uma coisa linda para a Lilívia.', 'A Mamaleca adorou. "Tem do meu tamanho?"', 'Levou! E ainda ganhou um beijinho de troco.']));
    if (cat === 'enfeite' && await choose(['Escolher o lugar', 'Deixar ali'], { cols: 1, prompt: 'Onde fica?' }) === 0) { overlay = null; await decorarQuarto(id); A = { nopanel: true }; continue; }
    if (cat === 'brinquedo') await say('O brinquedo novo fica em BRINCAR > Meus brinquedos.');
  }
}
async function lojinha() {
  A = { nopanel: true };
  try {
    if (!S.lojaAberta) { S.lojaAberta = 1; S.stars += 10; save(); overlay = c => drawVitrine(c); await say('Bem-vinda à Lojinha das Estrelinhas! De presente de inauguração, a Lilívia ganhou 10 estrelinhas.', { who: 'LOJINHA' }); }
    for (let s = 0; ;) {
      overlay = c => drawVitrine(c);
      s = await choose(LOJA.map(x => x[1]).concat('Sair da lojinha'), { cols: 2, rows: 5, start: s, prompt: 'O que vamos ver?' });
      if (s < 0 || s >= LOJA.length) break; await lojaCategoria(LOJA[s][0]);
    }
  } finally { overlay = null; A = {}; _prova = null; }
}
function drawVitrine(c) {
  R(c, 0, 0, W, 112, '#ffe9f0'); for (let i = 0; i < 15; i++) R(c, i * 16, 0, 16, 18, i & 1 ? '#ffffff' : '#f0608a'); for (let i = 0; i < 15; i++) disc(c, i * 16 + 8, 18, 8, 5, i & 1 ? '#ffffff' : '#f0608a');
  box(c, 60, 27, 120, 16, { inner: '#f8d95e' }); const t = 'LOJINHA DAS ESTRELINHAS'; box(c, 120 - (Font.width(t) >> 1) - 8, 27, Font.width(t) + 16, 16, { inner: '#f8d95e' }); Font.draw(c, t, 120 - (Font.width(t) >> 1), 32, '#a04a6a');
  R(c, 0, 92, W, 20, '#d8a070'); R(c, 0, 90, W, 3, '#b07848');
  R(c, 14, 66, 66, 3, '#c89060'); disc(c, 30, 58, 5, 8, '#f06a8a'); disc(c, 46, 60, 6, 6, '#c89060'); disc(c, 42, 53, 2, 2, '#c89060'); disc(c, 50, 53, 2, 2, '#c89060'); R(c, 60, 54, 12, 12, '#5ab0f0'); R(c, 60, 54, 12, 3, '#f8d040');
  drawBrinquedo(c, 'cavalo', 206, 92); lili(c, 120, 106, 1.2);
  box(c, 3, 3, 28 + Font.width(S.stars + (S.stars === 1 ? ' estrela' : ' estrelas')), 16, { inner: '#f8d95e' }); c.drawImage(ICON.star, 9, 7); Font.draw(c, S.stars + (S.stars === 1 ? ' estrela' : ' estrelas'), 21, 8, '#303040');
}
const temBrinquedo = () => LOJA[5][2].some(x => tem(x[0]));
async function meusBrinquedos() {
  const m = LOJA[5][2].filter(x => tem(x[0])), i = await choose(m.map(x => x[1]).concat('Voltar'), { cols: 1, prompt: 'Brincar com qual?' });
  if (m[i]) await brincarCom(m[i][0]);
}
async function guardaRoupa() {
  const cs = ['cabeca', 'estampa', 'sapato', 'laco'].filter(k => LOJA.find(x => x[0] === k)[2].some(x => tem(x[0])));
  if (!cs.length) { await say('O guarda-roupa ainda está vazio. Na Lojinha (MAIS) tem tiara, chapéu, óculos e vestido estampado!'); return; }
  A = { nopanel: true };
  try { const i = cs.length === 1 ? 0 : await choose(cs.map(k => LOJA.find(x => x[0] === k)[1]).concat('Voltar'), { cols: 1, prompt: 'Guarda-roupa' }); if (cs[i]) await lojaCategoria(cs[i], true); } finally { overlay = null; A = {}; _prova = null; }
}

// ---------- brincar com os brinquedos comprados ----------
// corre por "seg" segundos; "toque" recebe cada tecla ou toque e pode encerrar devolvendo true
async function partida(seg, desenho, toque) {
  const fim = performance.now() + seg * 1000;
  return rodada(c => desenho(c, Math.max(0, (fim - performance.now()) / (seg * 1000))), async () => {
    for (; ;) { const falta = fim - performance.now(); if (falta <= 0) return; const e = await entrada(falta); if (!e || e.k === 'b') return; if (toque(e) === true) return; }
  });
}
const barraTempo = (c, k) => { R(c, 6, 106, 228, 3, 'rgba(0,0,0,.25)'); R(c, 6, 106, Math.round(228 * k), 3, k < .25 ? '#e8505a' : '#5ac07a'); };
async function brincarCom(id) {
  passar(20); marcar('brinquedo');
  if (id === 'piano') await jogoPiano(); else if (id === 'foguete') await jogoFoguete(); else if (id === 'cavalo') await jogoCavalo(); else await jogoBolinhas();
  grant('b_' + id); save();
}
const NOTAS = [262, 294, 330, 349, 392, 440, 494], CORES7 = ['#f0606a', '#f8a04a', '#f8dc4a', '#6ac86a', '#5ab8e8', '#6a7ae0', '#b06ae0'], DOREMI = ['DÓ', 'RÉ', 'MI', 'FÁ', 'SOL', 'LÁ', 'SI'];
const PARTITURAS = [['Brilha, brilha', [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0]], ['Parabéns', [0, 0, 1, 0, 3, 2, 0, 0, 1, 0, 4, 3]], ['Escadinha', [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, 0]]];
async function jogoPiano() {
  const m = await choose(['Tocar livre'].concat(PARTITURAS.map(x => x[0]), 'Voltar'), { cols: 2, prompt: 'Pianinho' }); if (m < 0 || m > PARTITURAS.length) return;
  const seq = m ? PARTITURAS[m - 1][1] : null; let j = 0, sel = 0, on = -1, ate = 0, n = 0;
  await rodada(c => {
    R(c, 0, 0, W, 112, '#fdeef4'); for (let i = 0; i < 7; i++) { const x = 8 + i * 32, a = on === i && T < ate; R(c, x, 38 + (a ? 3 : 0), 30, 70, '#2a2430'); R(c, x + 1, 39 + (a ? 3 : 0), 28, 66, a ? CORES7[i] : '#ffffff'); R(c, x + 1, 90 + (a ? 3 : 0), 28, 15, CORES7[i]); Font.draw(c, DOREMI[i], x + 15 - (Font.width(DOREMI[i]) >> 1), 94 + (a ? 3 : 0), '#ffffff', '#303040'); if (seq && seq[j] === i && (T >> 3) & 1) { disc(c, x + 15, 62, 7, 7, CORES7[i]); disc(c, x + 15, 62, 4, 4, '#ffffff'); } if (sel === i) R(c, x + 10, 108, 10, 2, '#303040'); }
    lili(c, 30, 37, .75, { pose: 'dance' }); Font.draw(c, seq ? PARTITURAS[m - 1][0] + ': ' + j + '/' + seq.length : 'Toque nas teclas!', 60, 14, '#a04a6a'); faixa(c, seq ? 'Siga a bolinha!' : 'Invente uma música!', 'B: terminar');
  }, async () => {
    while (!seq || j < seq.length) {
      const e = await entrada(); if (e.k === 'b') return; if (e.k === 'left') { sel = Math.max(0, sel - 1); continue; } if (e.k === 'right') { sel = Math.min(6, sel + 1); continue; }
      if (e.k && e.k !== 'a') continue; if (e.x !== undefined) { if (e.y > 112 || e.y < 34) continue; sel = clamp(Math.floor((e.x - 8) / 32), 0, 6); }
      on = sel; ate = T + 14; n++; tone(NOTAS[sel], .5, 'triangle', .09); burst('note', 1, 22 + sel * 32, 40); if (seq && seq[j] === sel) j++;
    }
    sfx('good'); burst('star', 8, 120, 40); await wait(700);
  });
  add({ diversao: Math.min(30, 10 + n), carinho: 6 });
  await say(seq && j >= seq.length ? sortear('piano1', ['Tocou inteirinha! O Papaleco já quer montar uma banda.', 'Bravo! A plateia de ursinhos pediu bis.', 'Que concerto! A Mamaleca enxugou uma lagriminha.']) : sortear('piano2', ['Música nova, que só a Lilívia sabe tocar.', 'Plim, plom, plum! Virou sucesso na sala.', 'O pianinho riu junto com ela.']));
}
// seg = tempo; cada = intervalo entre as estrelas; vel = velocidade; pedras = intervalo dos meteoros (0 = nenhum)
async function voarFoguete(seg = 20, cada = 26, vel = 1, pedras = 0) {
  let x = 120, alvo = 120, n = 0, bate = -99; const es = []; let ult = T, ultP = T;
  await partida(seg, (c, k) => {
    R(c, 0, 0, W, 112, '#1c1c4a'); for (let i = 0; i < 40; i++) R(c, (i * 53) % W, (i * 37 + T * (1 + i % 3) * .5) % 112, 1, 1 + i % 2, '#c8d0ff'); disc(c, 206, 24, 14, 14, '#f8e8b0'); disc(c, 201, 20, 3, 3, '#e0c880'); disc(c, 211, 29, 4, 4, '#e0c880');
    if (held.left) alvo -= 3; if (held.right) alvo += 3; alvo = clamp(alvo, 16, 224); x += (alvo - x) * .18;
    if (T - ult > cada) { ult = T; es.push({ x: 16 + Math.random() * 208, y: -8, v: (.9 + Math.random() * .6) * vel }); } if (pedras && T - ultP > pedras) { ultP = T; es.push({ x: clamp(x + Math.random() * 120 - 60, 14, 226), y: -8, v: (1.1 + Math.random() * .5) * vel, p: 1 }); }
    for (let i = es.length - 1; i >= 0; i--) { const e = es[i]; e.y += e.v; if (Math.abs(e.x - x) < (e.p ? 13 : 17) && e.y > 52 && e.y < 100) { if (e.p) { n = Math.max(0, n - 2); bate = T; es.splice(i, 1); sfx('miss'); continue; } n++; es.splice(i, 1); tone(700 + (n % 8) * 70, .1, 'triangle', .06); burst('star', 1, x, 60); continue; } if (e.y > 112) es.splice(i, 1); else if (e.p) { disc(c, e.x, e.y, 7, 6, '#5a4a5a'); disc(c, e.x - 1, e.y - 1, 6, 5, '#8a7484'); disc(c, e.x - 2, e.y - 2, 2, 1, '#5a4a5a'); disc(c, e.x + 2, e.y + 1, 1, 1, '#5a4a5a'); R(c, e.x - 1, e.y - 11, 2, 5, 'rgba(248,160,48,.6)'); } else c.drawImage(ICON.star, Math.round(e.x - 8), Math.round(e.y - 8), 16, 16); }
    R(c, 0, 0, W, 1, '#1c1c4a'); drawBrinquedo(c, 'foguete', Math.round(x) + (T - bate < 24 ? Math.round(Math.sin(T) * 3) : 0), 104); Font.draw(c, n + ' ★', 8, 6, '#ffffff'); faixa(c, pedras ? 'Pegue as estrelas e fuja das pedras!' : 'Pegue as estrelas! Toque onde quer ir'); barraTempo(c, k);
  }, e => { if (e.x !== undefined) alvo = e.x; if (e.k === 'left') alvo -= 14; if (e.k === 'right') alvo += 14; });
  return n;
}
async function jogoFoguete() {
  const n = await voarFoguete();
  add({ diversao: 14 + Math.min(16, n), carinho: 5 });
  await say(n >= 14 ? 'A comandante Lilívia pegou ' + n + ' estrelas e pousou macio no tapete!' : sortear('fog', ['Missão cumprida: ' + n + ' estrelas a bordo! Terra à vista.', 'O foguete voltou com ' + n + ' estrelas e uma astronauta risonha.', 'Cinco, quatro, três... ' + n + ' estrelas na mala!']));
}
async function jogoCavalo() {
  let lado = 0, d = 0, pulo = 0;
  await partida(16, (c, k) => {
    d += .15; pulo *= .9; const u = Math.min(1, d / 100); R(c, 0, 0, W, 112, '#a8dcf6'); disc(c, 40, 20, 9, 9, '#fff0a0'); for (let i = 0; i < 5; i++) disc(c, ((i * 70 - d * 3) % 350 + 350) % 350 - 50, 92, 46, 20, '#7ac87a'); R(c, 0, 90, W, 22, '#5ab060'); for (let i = 0; i < 9; i++) R(c, ((i * 30 - d * 9) % 270 + 270) % 270 - 15, 98 + i % 3 * 4, 8, 2, '#8ad888');
    drawBrinquedo(c, 'cavalo', 112, 104 - pulo, T * (1 + pulo / 6)); lili(c, 110, 84 - pulo, curStage() < 2 ? .8 : .95, { pose: 'up' }); R(c, 60, 6, 120, 6, '#ffffff'); R(c, 61, 7, Math.round(118 * u), 4, '#f0608a'); c.drawImage(ICON.heart, 176, 4);
    faixa(c, 'Toque de um lado e do outro: pocotó!'); barraTempo(c, k); [[24, 0], [216, 1]].forEach(([x, l]) => { disc(c, x, 62, 14, 14, lado === l && (T >> 3) & 1 ? '#ffffff' : 'rgba(255,255,255,.45)'); Font.draw(c, l ? 'TÓ' : 'POCO', x - (Font.width(l ? 'TÓ' : 'POCO') >> 1), 59, '#a04a6a'); });
  }, e => { const l = e.k === 'left' ? 0 : e.k === 'right' ? 1 : e.x !== undefined ? (e.x < 120 ? 0 : 1) : e.k === 'a' ? lado : -1; if (l === lado) { lado ^= 1; d += 3; pulo = 9; tone(l ? 240 : 190, .07, 'square', .04); if (d >= 100) { sfx('good'); return true; } } });
  add({ diversao: 14 + Math.min(16, d / 6), carinho: 6, sono: -3 });
  await say(d >= 100 ? 'Chegou ao castelo! O cavalinho ganhou um cafuné e uma cenoura de mentirinha.' : sortear('cav', ['Pocotó, pocotó! Deu a volta ao mundo sem sair do quarto.', 'Eia, cavalinho! Descansa, que amanhã tem mais.', 'A Lilívia balançou tanto que o cavalinho até sorriu.']));
}
async function jogoBolinhas() {
  const C = [['VERMELHA', '#f0505a'], ['AMARELA', '#f8d040'], ['VERDE', '#4ab85a'], ['AZUL', '#4a9af0'], ['ROSA', '#f48ac0'], ['ROXA', '#9a5ad8']]; let alvo = 0, bs = [], n = 0, sel = 0, msg = ''; const META = 6;
  const nova = () => { const o = C.map((_, i) => i).sort(() => Math.random() - .5); bs = o.map((k, i) => ({ k, x: 28 + i * 37, y: 58 + (i % 2) * 24, f: Math.random() * 9 })); let a; do a = Math.floor(Math.random() * 6); while (a === alvo); alvo = a; };
  nova();
  await rodada(c => {
    R(c, 0, 0, W, 112, '#e4f4ff'); R(c, 0, 36, W, 76, '#5aa8e8'); R(c, 0, 36, W, 4, '#8acaf8'); for (let i = 0; i < 60; i++) disc(c, (i * 43) % 246, 46 + (i * 29) % 64, 5, 5, tom(C[i % 6][1], .8));
    lili(c, 120, 48, .9, { pose: 'up' }); bs.forEach((b, i) => { const y = b.y + Math.sin(T / 14 + b.f) * 2; disc(c, b.x, y, 15, 15, '#ffffff'); disc(c, b.x, y, 13, 13, C[b.k][1]); disc(c, b.x - 4, y - 5, 3, 3, 'rgba(255,255,255,.7)'); if (i === sel) R(c, b.x - 7, y + 17, 14, 2, '#303040'); });
    for (let i = 0; i < META; i++) { c.drawImage(ICON.star, 226 - i * 12, 5); if (i >= n) R(c, 226 - i * 12, 5, 8, 8, 'rgba(228,244,255,.75)'); } faixa(c, msg || 'Ache a bolinha ' + C[alvo][0] + '!');
  }, async () => {
    while (n < META) {
      const e = await entrada(); if (e.k === 'b') return; if (e.k === 'left') { sel = Math.max(0, sel - 1); continue; } if (e.k === 'right') { sel = Math.min(5, sel + 1); continue; }
      if (e.k && e.k !== 'a') continue; if (e.x !== undefined) { const i = bs.findIndex(b => Math.hypot(b.x - e.x, b.y - e.y) < 19); if (i < 0) continue; sel = i; }
      if (bs[sel].k === alvo) { n++; msg = pick(['Isso! ', 'Achou! ', 'Muito bem! ']) + C[alvo][0] + '!'; sfx('good'); burst('star', 4, bs[sel].x, bs[sel].y - 10); await wait(750); msg = ''; if (n < META) nova(); }
      else { msg = 'Essa é a ' + C[bs[sel].k][0] + '. Tente outra!'; sfx('miss'); await wait(900); msg = ''; }
    }
  });
  add({ diversao: 12 + n * 3, carinho: 5 });
  await say(n >= META ? 'Achou todas! A Lilívia já sabe as cores e mergulhou de barriga.' : 'Tchibum! Tem bolinha até dentro da meia.');
}
