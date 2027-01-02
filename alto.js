// ===== A tela inteira: o alto é sempre desenhado, cada tipo de lugar do seu jeito, e nenhuma tela fica com bloco liso =====
let _alto = { chave: '', parede: [232, 224, 212], topo: [200, 180, 160], faixa: 0, ceu: false, pontas: [] };
const _rgb = (v, k = 1) => 'rgb(' + v.map(x => Math.max(0, Math.min(255, Math.round(x * k)))).join(',') + ')';
const _luz = v => v[0] * .3 + v[1] * .59 + v[2] * .11;
const _perto = (d, i, v, t = 40) => Math.abs(d[i] - v[0]) + Math.abs(d[i + 1] - v[1]) + Math.abs(d[i + 2] - v[2]) < t;
const _maiorCor = (d, passo) => { const m = new Map(); for (let i = 0; i < d.length; i += 4 * passo) { const k = (d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | d[i + 2] >> 4, b = m.get(k) || [0, 0, 0, 0]; b[0]++; b[1] += d[i]; b[2] += d[i + 1]; b[3] += d[i + 2]; m.set(k, b); } const a = [...m.values()].sort((x, y) => y[0] - x[0])[0]; return [1, 2, 3].map(j => a[j] / a[0]); };
const _idDoLugar = () => mode === 'place' ? place.bg + (/^canto/.test(place.bg) && typeof canto !== 'undefined' && canto ? ':' + canto.tipo : '') : mode;

function lerOAlto(c) {
  const chave = _idDoLugar() + '|' + (T >> 5);
  if (chave === _alto.chave) return _alto;
  const topo = c.getImageData(0, EX, W, 1).data, parede = _maiorCor(c.getImageData(0, EX + 3, W, 48).data, 3), col = c.getImageData(2, EX, 1, 16).data, ceuCor = _maiorCor(topo, 1);
  let faixa = 0; while (faixa < 14 && !_perto(col, faixa * 4, parede, 60)) faixa++;
  if (faixa >= 14) faixa = 0;
  // o que sobe até a beirada (torre, mastro): vira uma ponta, em vez de um risco até o alto
  const pontas = []; let ini = -1;
  for (let x = 0; x <= W; x++) { const dif = x < W && !_perto(topo, x * 4, ceuCor, 36); if (dif && ini < 0) ini = x; else if (!dif && ini >= 0) { if (x - ini <= 60 && x - ini >= 2) pontas.push([ini, x - ini, [0, 1, 2].map(j => topo[(ini + ((x - ini) >> 1)) * 4 + j])]); ini = -1; } }
  _alto = { chave, parede, topo: ceuCor, faixa, pontas, ceu: ceuCor[2] > 190 && ceuCor[2] - ceuCor[0] > 30 };
  return _alto;
}

// ----- qual é o tipo do lugar -----
const TEMAS_DO_ALTO = [
  ['piscina', /^piscina|nata[çc]|^laranjais|sauna/i], ['onibus', /onibus/i], ['festa', /clube_festas/i], ['cozinha', /clube_bar/i],
  ['palco', /^cin|teatr|theatr|estudio|dan[çc]|bale|palco/i],
  ['cultura', /museu|pinacoteca|memorial|casa da cultura|biblio|_bib|unifal|sebo|livraria|ingl[eê]s|escola|leitura|^arte/i],
  ['fe', /igreja|matriz|catedral|santu|missa|sacra|capel|saopedro/i], ['saude', /hosp|consult|dentista|amb_|clinica|farm|posto de sa/i],
  ['loja', /brech|cristais|disco no|^sup_|^beb_|^cal_|^rou_|^gal_|^nut_|^fit_|shopping|mercad|decor|bazar|loja|sapato|venda|barraca|distrib/i],
  ['oficina', /^mec_|oficina|^pos_|posto|iluminar|^tec_/i], ['musica', /^mus_|m[uú]sica|viola/i],
  ['esporte', /academia|^es_|clube|futsal|pedrocao|quadra|piscina|gin[aá]sio/i],
  ['cozinha', /sushi|bar de gelo|cozinha|voinha|pad_|sor_|gel_|ham_|pizz|lamen|pastel|caf[eé]|cantina|^bar |^bar\b|baraviao|edilene|pamonha|espeto|doce|truta|_ru$|lanch|a[çc]a[ií]|coxinha|padaria/i]
];
const temaDoLugar = id => { const s = id + ' ' + ((typeof PLACE_NAMES !== 'undefined' && PLACE_NAMES[id]) || ''); const t = TEMAS_DO_ALTO.find(k => k[1].test(s)); return t ? t[0] : 'casa'; };

// o que se vê pela janela, conforme o lugar
function vistaDoLugar(id) {
  const s = id + ' ' + ((typeof PLACE_NAMES !== 'undefined' && PLACE_NAMES[id]) || '');
  if (/fama|represa|lago|furnas/i.test(s)) return 'lago';
  if (/s[aã]o paulo|uberl[aâ]ndia|franca|_sp\b|_ub\b/i.test(s)) return 'cidade';
  if (/roca|ro[çc]a|rancho|truta|recanto|fazenda|horto|bt_/i.test(s)) return 'mata';
  if (/po[çc]os|pouso|serra/i.test(s)) return 'serra';
  return ['ceu', 'jardim', 'mata', 'ruazinha', 'serra'][semente(id) % 5];
}
let _vista = 'ceu', _idAlto = '';

// ----- peças -----
const MAD = '#a8784c', SOM = '#7a5234';
const CORES = ['#e8607a', '#4a86d0', '#f2c230', '#5aa86a', '#9a6ad8', '#f8903a'];
const tabua = (c, x, y, w) => { R(c, x, y, w, 4, MAD); R(c, x, y + 4, w, 1, SOM); R(c, x + 6, y + 4, 4, 6, SOM); R(c, x + w - 10, y + 4, 4, 6, SOM); };
const livros = (c, x, y, n, s = 0) => { for (let i = 0; i < n; i++) { const h = 10 + (i * 7 + s) % 6; R(c, x + i * 5, y - h, 4, h, CORES[(i + s) % 6]); R(c, x + i * 5, y - h + 2, 4, 1, '#ffffff'); } };
const vaso = (c, x, y) => { R(c, x, y - 7, 10, 7, '#c86a48'); R(c, x - 1, y - 8, 12, 2, '#a85236'); disc(c, x + 5, y - 13, 7, 6, '#5aa86a'); disc(c, x + 1, y - 11, 4, 3, '#6ac078'); disc(c, x + 9, y - 12, 4, 3, '#4a9a58'); };
const pote = (c, x, y, cor) => { R(c, x, y - 11, 9, 11, '#dceef8'); R(c, x + 1, y - 7, 7, 6, cor); R(c, x, y - 13, 9, 2, SOM); };
const ursoP = (c, x, y) => { disc(c, x, y - 7, 7, 7, '#c8884a'); disc(c, x, y - 17, 6, 6, '#c8884a'); disc(c, x - 5, y - 22, 2, 2, '#c8884a'); disc(c, x + 5, y - 22, 2, 2, '#c8884a'); R(c, x - 3, y - 18, 1, 2, '#241c24'); R(c, x + 2, y - 18, 1, 2, '#241c24'); };
const molduraAlta = (c, x, y, w, h, s) => { R(c, x - 2, y - 2, w + 4, h + 4, SOM); R(c, x, y, w, h, '#f8f0e4'); R(c, x + 2, y + 2, w - 4, h - 4, '#bfe0f8'); const k = s % 3; if (k === 0) { disc(c, x + w * .3, y + h - 5, w * .3, 5, '#5aa86a'); disc(c, x + w * .7, y + h * .35, 3, 3, '#f8c820'); } else if (k === 1) { disc(c, x + w / 2 - 3, y + h / 2 - 2, 3, 3, '#e8607a'); disc(c, x + w / 2 + 3, y + h / 2 - 2, 3, 3, '#e8607a'); for (let i = 0; i < 6; i++) R(c, x + w / 2 - 5 + i, y + h / 2 + i, 11 - i * 2, 1, '#e8607a'); } else { R(c, x + w / 2 - 6, y + h / 2, 12, h / 2 - 3, '#f2a050'); for (let i = 0; i < 6; i++) R(c, x + w / 2 - 2 - i, y + h / 2 - 6 + i, 4 + i * 2, 1, '#c84a3a'); } };
const relogioParede = (c, x, y) => { disc(c, x, y, 11, 11, SOM); disc(c, x, y, 9, 9, '#fffaf0'); const h = horaAgora(); R(c, x, y - 6, 1, 7, '#241c24'); R(c, x, y, h % 12 < 6 ? 5 : 1, 1, '#241c24'); R(c, x - (h % 12 < 6 ? 0 : 5), y, 5, 1, '#241c24'); };
const bandeiraAlta = (c, y, s = 0) => { for (let x = 0; x < W; x += 2) R(c, x, y + Math.round(Math.sin(x / 240 * 9.42) * 4), 2, 1, SOM); for (let i = 0; i < 14; i++) { const x = 6 + i * 17, yy = y + Math.round(Math.sin(x / 240 * 9.42) * 4); for (let k = 0; k < 7; k++) R(c, x + k / 2, yy + 1 + k, 9 - k, 1, CORES[(i + s) % 6]); } };
const piscaAlto = (c, y) => { for (let x = 0; x < W; x += 2) R(c, x, y + Math.round(Math.abs(Math.sin(x / 30)) * 6), 2, 1, '#5a4a4a'); for (let i = 0; i < 20; i++) { const x = 6 + i * 12; R(c, x, y + Math.round(Math.abs(Math.sin(x / 30)) * 6) + 1, 3, 4, ((T >> 4) + i) % 3 ? CORES[i % 6] : '#fffbe0'); } };
const luminaria = (c, x, y, cor) => { R(c, x, -EX + 9, 1, y + EX - 9, '#5a4a4a'); R(c, x - 6, y + 2, 13, 3, cor); R(c, x - 4, y, 9, 2, cor); R(c, x - 3, y + 5, 7, 2, '#fff2a0'); };
const notaAlta = (c, x, y, cor) => { disc(c, x, y, 4, 3, cor); R(c, x + 3, y - 12, 2, 12, cor); R(c, x + 5, y - 12, 5, 3, cor); };
function janelaAlta(c, x, y, w, h, forma, cortina) {
  const hr = horaAgora(), noite = hr >= 19 || hr < 6, t = tempoAgora(), ceu = noite ? '#1d2450' : t === 'chuva' ? '#7c8aa2' : t === 'nublado' ? '#a8bccc' : '#9ad4f6';
  if (forma === 'redonda') { const r = Math.min(w, h) / 2, cx = x + w / 2, cy = y + h / 2; disc(c, cx, cy, r + 3, r + 3, MAD); disc(c, cx, cy, r, r, ceu); c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 6.29); c.clip(); vista(); c.restore(); R(c, cx - 1, cy - r, 2, r * 2, MAD); R(c, cx - r, cy - 1, r * 2, 2, MAD); return; }
  if (forma === 'arco') { disc(c, x + w / 2, y + 4, w / 2 + 3, 15, MAD); disc(c, x + w / 2, y + 4, w / 2, 12, ceu); }
  R(c, x - 3, y + (forma === 'arco' ? 4 : -3), w + 6, h - (forma === 'arco' ? 4 : -3) + 3, MAD); R(c, x, y + (forma === 'arco' ? 4 : 0), w, h - (forma === 'arco' ? 4 : 0), ceu);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); vista(); c.restore();
  R(c, x + w / 2 - 1, y, 2, h, MAD); R(c, x, y + h / 2, w, 2, MAD); R(c, x - 5, y + h + 3, w + 10, 4, SOM);
  if (cortina) { [x - 9, x + w + 1].forEach(cx => { R(c, cx, y - 5, 8, h + 10, cortina); R(c, cx + 2, y - 5, 2, h + 10, 'rgba(0,0,0,.18)'); }); R(c, x - 11, y - 8, w + 22, 4, SOM); }
  function vista() {
    const base = y + h, verde = noite ? ['#1e3a34', '#26483c'] : ['#3f8a4a', '#5aa86a'];
    if (noite) { for (let i = 0; i < 9; i++) if ((T + i * 31) % 100 < 80) R(c, x + 4 + (i * 13) % (w - 8), y + 3 + (i * 11) % (h - 6), 1, 1, '#fff8c0'); disc(c, x + w * .7, y + h * .25, 5, 5, '#fff2b0'); disc(c, x + w * .7 + 3, y + h * .25 - 2, 4, 4, '#1d2450'); }
    else { if (t === 'sol') disc(c, x + w * .75, y + h * .2, 5, 5, '#ffe060'); const nx = x + 6 + ((T >> 4) % Math.max(1, w - 14)); disc(c, nx, y + h * .3, 7, 4, '#ffffff'); disc(c, nx + 7, y + h * .33, 6, 3, '#ffffff'); }
    if (_vista === 'ceu') { if (!noite) { const nx = x + ((T >> 3) + 20) % w; disc(c, nx, y + h * .65, 9, 4, '#ffffff'); disc(c, nx - 8, y + h * .68, 6, 3, '#ffffff'); for (let i = 0; i < 3; i++) { const px = x + ((T >> 2) + i * 9) % w, py = y + h * .5 + i * 3; R(c, px - 2, py - ((T >> 4) + i & 1), 2, 1, '#3a4a6a'); R(c, px, py, 1, 1, '#3a4a6a'); R(c, px + 1, py - ((T >> 4) + i & 1), 2, 1, '#3a4a6a'); } } }
    else if (_vista === 'mata') for (let i = 0; i < 10; i++) { const px = x + i * w / 9, r = 7 + (i * 5) % 6; R(c, px - 1, base - r - 2, 2, r + 2, '#6a4a30'); disc(c, px, base - r - 4 - (i % 3) * 3, r, r + 2, verde[i % 2]); }
    else if (_vista === 'serra') { [[.2, .55, noite ? '#28345a' : '#7a9ac0'], [.75, .7, noite ? '#2a3a60' : '#6a8ab0'], [.45, .42, verde[0]]].forEach(([fx, fa, cor]) => { for (let i = 0; i < h * fa; i++) R(c, x + w * fx - i * 1.2, base - h * fa + i, i * 2.4 + 2, 1, cor); }); R(c, x, base - 4, w, 4, verde[1]); }
    else if (_vista === 'cidade') for (let i = 0; i < w / 9; i++) { const al = h * (.3 + ((i * 7) % 5) * .11), px = x + i * 9; R(c, px, base - al, 8, al, noite ? '#222c50' : ['#8a9ab8', '#a8a0b8', '#98b0b8'][i % 3]); for (let j = base - al + 3; j < base - 2; j += 5) for (let k = 1; k < 7; k += 3) R(c, px + k, j, 2, 2, noite && (i + j + k) % 3 ? '#ffe890' : noite ? '#3a466a' : '#d8ecf8'); }
    else if (_vista === 'lago') { R(c, x, base - h * .34, w, h * .34, noite ? '#1a3060' : '#3a98d0'); disc(c, x + w * .2, base - h * .34, w * .3, h * .14, verde[0]); for (let i = 0; i < 6; i++) R(c, x + (i * 17 + (T >> 4)) % w, base - h * .28 + (i % 3) * 5, 6, 1, '#bfe8fa'); const bx = x + ((T >> 4) % (w + 12)) - 6; R(c, bx - 5, base - h * .24, 11, 3, '#c84a3a'); for (let i = 0; i < 7; i++) R(c, bx, base - h * .24 - 9 + i, 1 + i * .8, 1, '#ffffff'); }
    else if (_vista === 'ruazinha') for (let i = 0; i < 3; i++) { const px = x + 2 + i * w / 3, lw = w / 3 - 5, al = h * .28; R(c, px, base - al, lw, al, noite ? '#3a3a58' : ['#f2c878', '#e89aa8', '#a8c8e8'][i]); for (let k = 0; k < lw / 2 + 2; k++) R(c, px + lw / 2 - k, base - al - lw / 2 + k - 2, k * 2, 1, noite ? '#4a2c3c' : '#b85a40'); R(c, px + lw / 2 - 2, base - 7, 4, 7, '#5a3a28'); }
    else { disc(c, x + w * .25, base, w * .35, h * .2, verde[0]); disc(c, x + w * .8, base + 2, w * .4, h * .24, verde[1]); R(c, x, base - 5, w, 5, verde[1]); for (let i = 0; i < 9; i++) { const px = x + 3 + i * w / 9; R(c, px, base - 9 - (i % 2) * 3, 1, 6, verde[0]); disc(c, px, base - 10 - (i % 2) * 3, 2, 2, CORES[i % 6]); } }
    if (t === 'chuva') drawChuva(c, x, y, w, h, 24);
  }
}
// ----- a peculiaridade de cada lugar: um desenho e a placa com o nome dele -----
const DESENHO = {
  pizza: (c, x, y) => { for (let i = 0; i < 12; i++) R(c, x - 6 + i / 2, y - 5 + i, 13 - i, 1, '#f2c230'); R(c, x - 7, y - 7, 15, 3, '#c8843a'); disc(c, x - 2, y - 2, 2, 2, '#d8404a'); disc(c, x + 2, y + 1, 2, 2, '#d8404a'); },
  sorvete: (c, x, y) => { for (let i = 0; i < 8; i++) R(c, x - 4 + i / 2, y + i, 9 - i, 1, '#c8843a'); disc(c, x, y - 2, 5, 4, '#f888b0'); disc(c, x, y - 6, 4, 3, '#fff0d0'); },
  pao: (c, x, y) => { disc(c, x, y, 8, 5, '#c8843a'); disc(c, x, y - 1, 7, 3, '#e8a850'); [-4, 0, 4].forEach(d => R(c, x + d, y - 4, 1, 4, '#fff0c0')); },
  cafe: (c, x, y) => { R(c, x - 6, y - 2, 11, 8, '#ffffff'); R(c, x + 5, y, 3, 4, '#ffffff'); R(c, x - 5, y - 2, 9, 2, '#6a3a20'); [-3, 2].forEach(d => { R(c, x + d, y - 7, 1, 2, '#b0a0a0'); R(c, x + d + 1, y - 5, 1, 2, '#b0a0a0'); }); },
  tigela: (c, x, y) => { disc(c, x, y + 1, 8, 5, '#d8404a'); R(c, x - 8, y - 4, 16, 4, '#ffd868'); R(c, x - 8, y - 4, 16, 1, '#fff0b0'); R(c, x + 2, y - 9, 1, 7, '#8a5a30'); R(c, x + 5, y - 9, 1, 7, '#8a5a30'); },
  sushi: (c, x, y) => { R(c, x - 8, y - 1, 16, 6, '#fffaf0'); R(c, x - 8, y - 5, 16, 4, '#f8906a'); R(c, x - 2, y - 5, 4, 10, '#243a2a'); },
  milho: (c, x, y) => { disc(c, x, y - 1, 4, 7, '#f2c230'); for (let i = -4; i < 4; i += 3) R(c, x - 3, y + i, 6, 1, '#c89820'); R(c, x - 6, y + 1, 3, 7, '#5aa86a'); R(c, x + 3, y + 1, 3, 7, '#5aa86a'); },
  peixe: (c, x, y) => { disc(c, x - 1, y, 7, 4, '#5a9ac8'); for (let i = 0; i < 5; i++) R(c, x + 5 + i, y - i, 1, 1 + i * 2, '#5a9ac8'); R(c, x - 5, y - 1, 2, 2, '#14202e'); },
  doce: (c, x, y) => { R(c, x - 5, y + 1, 10, 6, '#c86a48'); disc(c, x, y - 1, 6, 4, '#f888b0'); disc(c, x, y - 5, 2, 2, '#d8303a'); },
  acai: (c, x, y) => { R(c, x - 5, y - 2, 10, 9, '#e8e0f0'); R(c, x - 5, y - 4, 10, 4, '#5a2a6a'); disc(c, x - 2, y - 5, 2, 2, '#f2c230'); disc(c, x + 2, y - 5, 2, 2, '#d8404a'); },
  coxinha: (c, x, y) => { for (let i = 0; i < 7; i++) R(c, x - i / 2, y - 7 + i, i + 1, 1, '#d89040'); disc(c, x, y + 2, 5, 4, '#d89040'); R(c, x - 2, y, 2, 2, '#f8c878'); },
  espeto: (c, x, y) => { R(c, x - 9, y, 19, 1, '#8a6238'); [-5, 0, 5].forEach((d, i) => R(c, x + d - 2, y - 3, 4, 7, i % 2 ? '#c84a3a' : '#8a4a2a')); },
  garrafa: (c, x, y) => { R(c, x - 6, y - 2, 6, 9, '#3a8a5a'); R(c, x - 4, y - 7, 2, 5, '#3a8a5a'); R(c, x - 6, y + 1, 6, 3, '#f8f0e0'); R(c, x + 2, y - 1, 6, 8, '#f2c230'); R(c, x + 2, y - 3, 6, 2, '#ffffff'); },
  camisa: (c, x, y, k) => { R(c, x - 4, y - 5, 9, 12, k); R(c, x - 8, y - 5, 4, 5, k); R(c, x + 5, y - 5, 4, 5, k); R(c, x - 1, y - 5, 3, 2, '#fffaf0'); },
  sapato: (c, x, y, k) => { R(c, x - 7, y - 3, 7, 7, k); R(c, x - 7, y + 1, 14, 4, k); R(c, x - 7, y + 5, 14, 2, '#fffaf0'); },
  mamadeira: (c, x, y) => { R(c, x - 4, y - 2, 8, 10, '#e8f4fc'); R(c, x - 4, y + 2, 8, 5, '#fff4d8'); R(c, x - 4, y - 4, 8, 2, '#5aa8e8'); R(c, x - 2, y - 8, 4, 4, '#f8b0a0'); },
  maca: (c, x, y) => { disc(c, x, y + 1, 6, 6, '#d8404a'); R(c, x, y - 8, 1, 4, '#6a4a30'); disc(c, x + 3, y - 6, 2, 1, '#5aa86a'); R(c, x - 3, y - 2, 2, 2, '#f8a0a0'); },
  carrinho: (c, x, y) => { R(c, x - 5, y - 4, 12, 7, '#8a96b0'); R(c, x - 8, y - 6, 4, 2, '#5a6478'); R(c, x - 3, y - 7, 3, 3, '#d8404a'); R(c, x + 2, y - 6, 3, 2, '#5aa86a'); disc(c, x - 3, y + 6, 2, 2, '#241c24'); disc(c, x + 5, y + 6, 2, 2, '#241c24'); },
  presente: (c, x, y, k) => { R(c, x - 6, y - 3, 13, 10, k); R(c, x - 1, y - 3, 3, 10, '#ffffff'); disc(c, x - 2, y - 5, 2, 2, '#ffffff'); disc(c, x + 3, y - 5, 2, 2, '#ffffff'); },
  chave: (c, x, y) => { R(c, x - 2, y - 3, 4, 11, '#a8b0c0'); disc(c, x, y - 4, 5, 5, '#a8b0c0'); R(c, x - 2, y - 10, 4, 5, '#6a4a30'); },
  solar: (c, x, y) => { disc(c, x - 5, y - 4, 4, 4, '#f8c820'); R(c, x - 2, y - 1, 10, 8, '#2a4a8a'); R(c, x - 2, y + 2, 10, 1, '#a8c8f0'); R(c, x + 2, y - 1, 1, 8, '#a8c8f0'); },
  dente: (c, x, y) => { disc(c, x, y - 2, 6, 5, '#ffffff'); R(c, x - 5, y, 4, 7, '#ffffff'); R(c, x + 1, y, 4, 7, '#ffffff'); R(c, x - 3, y - 4, 2, 2, '#d8ecf8'); },
  cruz: (c, x, y) => { R(c, x - 2, y - 7, 5, 14, '#e0303a'); R(c, x - 6, y - 3, 13, 5, '#e0303a'); },
  claquete: (c, x, y) => { R(c, x - 7, y - 2, 15, 9, '#241c24'); R(c, x - 7, y - 6, 15, 3, '#f8f8f8'); for (let i = 0; i < 4; i++) R(c, x - 6 + i * 4, y - 6, 2, 3, '#241c24'); },
  mascara: (c, x, y) => { disc(c, x, y, 7, 7, '#f8f0e0'); R(c, x - 4, y - 3, 3, 2, '#241c24'); R(c, x + 2, y - 3, 3, 2, '#241c24'); R(c, x - 3, y + 3, 7, 1, '#c8306a'); R(c, x - 2, y + 4, 5, 1, '#c8306a'); },
  nota: (c, x, y) => { disc(c, x - 3, y + 4, 4, 3, '#5a4a8a'); R(c, x, y - 7, 2, 11, '#5a4a8a'); R(c, x + 2, y - 7, 5, 3, '#5a4a8a'); },
  violao: (c, x, y) => { R(c, x - 1, y - 9, 3, 9, '#8a5a30'); disc(c, x, y, 4, 3, '#c8843a'); disc(c, x, y + 4, 5, 4, '#c8843a'); disc(c, x, y + 2, 1, 1, '#3a2418'); },
  livro: (c, x, y, k) => { R(c, x - 7, y - 5, 14, 11, k); R(c, x - 6, y - 4, 12, 9, '#fffaf0'); R(c, x, y - 4, 1, 9, k); [-2, 1].forEach(d => { R(c, x - 5, y + d, 4, 1, '#8a8aa0'); R(c, x + 2, y + d, 3, 1, '#8a8aa0'); }); },
  bola: (c, x, y) => { disc(c, x, y, 7, 7, '#e8782a'); R(c, x - 7, y, 14, 1, '#5a2a10'); R(c, x, y - 7, 1, 14, '#5a2a10'); },
  haltere: (c, x, y) => { R(c, x - 5, y - 1, 10, 2, '#a8b0c0'); R(c, x - 8, y - 5, 3, 10, '#3a3a4a'); R(c, x + 5, y - 5, 3, 10, '#3a3a4a'); },
  vela: (c, x, y) => { R(c, x - 2, y - 2, 4, 9, '#fff8e0'); disc(c, x, y - 5, 2, 3, '#f8a030'); R(c, x - 4, y + 6, 8, 2, '#c89a40'); },
  gota: (c, x, y) => { disc(c, x, y + 2, 5, 5, '#3a98e0'); for (let i = 0; i < 6; i++) R(c, x - i / 2, y - 8 + i, i + 1, 1, '#3a98e0'); R(c, x - 2, y, 1, 3, '#bfe8fa'); },
  flor: (c, x, y, k) => { [[0, -4], [-4, 0], [4, 0], [0, 4]].forEach(([a, b]) => disc(c, x + a, y + b, 3, 3, k)); disc(c, x, y, 3, 3, '#f8d040'); },
  pata: (c, x, y) => { disc(c, x, y + 3, 4, 3, '#8a5a38'); [[-5, -2], [-2, -5], [2, -5], [5, -2]].forEach(([a, b]) => disc(c, x + a, y + b, 2, 2, '#8a5a38')); },
  balanca: (c, x, y) => { R(c, x, y - 7, 1, 14, '#c89a40'); R(c, x - 7, y - 5, 15, 1, '#c89a40'); R(c, x - 3, y + 7, 7, 1, '#c89a40'); [-7, 7].forEach(d => { R(c, x + d, y - 4, 1, 5, '#c89a40'); R(c, x + d - 3, y + 1, 7, 2, '#c89a40'); }); },
  agulha: (c, x, y) => { disc(c, x - 2, y + 1, 6, 6, '#e8607a'); R(c, x - 7, y - 1, 10, 1, '#f8b0c0'); R(c, x - 6, y + 3, 10, 1, '#f8b0c0'); R(c, x + 5, y - 8, 1, 12, '#a8b0c0'); },
  coracao: (c, x, y, k) => { disc(c, x - 3, y - 2, 3, 3, k); disc(c, x + 3, y - 2, 3, 3, k); for (let i = 0; i < 7; i++) R(c, x - 6 + i, y - 1 + i, 13 - i * 2, 1, k); },
  estrela: (c, x, y, k) => { for (let i = 0; i < 8; i++) R(c, x - i / 2, y - 7 + i, i + 1, 1, k); R(c, x - 7, y - 2, 15, 3, k); R(c, x - 4, y + 1, 9, 2, k); R(c, x - 6, y + 3, 4, 3, k); R(c, x + 3, y + 3, 4, 3, k); },
  monte: (c, x, y) => { for (let i = 0; i < 10; i++) R(c, x - i, y - 4 + i, i * 2 + 1, 1, '#5a8a6a'); R(c, x - 2, y - 4, 5, 2, '#ffffff'); },
  predio: (c, x, y) => { R(c, x - 7, y - 3, 6, 10, '#8a9ab8'); R(c, x, y - 8, 7, 15, '#a8a0b8'); for (let i = 0; i < 3; i++) { R(c, x + 2, y - 6 + i * 4, 3, 2, '#fff0a0'); R(c, x - 5, y - 1 + i * 3, 2, 1, '#fff0a0'); } },
  disco: (c, x, y) => { disc(c, x, y + 1, 9, 3, '#8a96b0'); disc(c, x, y - 2, 4, 4, '#9ae0c0'); for (let i = -6; i <= 6; i += 4) R(c, x + i, y + 1, 1, 1, '#fff0a0'); },
  passaro: (c, x, y) => { disc(c, x, y, 5, 4, '#e89030'); disc(c, x - 4, y - 3, 3, 3, '#6a4a30'); R(c, x - 9, y - 3, 3, 1, '#f8c820'); R(c, x + 4, y - 2, 5, 2, '#6a4a30'); R(c, x - 5, y - 4, 1, 1, '#14202e'); },
  aquario: (c, x, y) => { disc(c, x, y, 8, 7, '#bfe4f8'); R(c, x - 5, y - 8, 11, 2, '#8ac0d8'); disc(c, x - 1, y + 1, 3, 2, '#f8903a'); R(c, x + 2, y, 2, 3, '#f8903a'); },
  globo: (c, x, y) => { disc(c, x, y - 1, 7, 7, '#4a98d8'); disc(c, x - 2, y - 3, 3, 2, '#6ac86a'); disc(c, x + 3, y + 1, 2, 3, '#6ac86a'); R(c, x - 4, y + 7, 9, 2, '#8a5a38'); },
  pipa: (c, x, y, k) => { for (let i = -6; i <= 6; i++) R(c, x - (6 - Math.abs(i)), y + i - 2, (6 - Math.abs(i)) * 2 + 1, 1, k); R(c, x, y - 8, 1, 13, '#ffffff'); R(c, x + 2, y + 6, 2, 2, k); R(c, x - 1, y + 9, 2, 2, k); },
  bicicleta: (c, x, y) => { [-6, 6].forEach(d => { disc(c, x + d, y + 2, 5, 5, '#3a3a4a'); disc(c, x + d, y + 2, 3, 3, '#f8f0e0'); }); R(c, x - 6, y - 1, 12, 1, '#d8404a'); R(c, x - 2, y - 4, 1, 6, '#d8404a'); R(c, x + 4, y - 5, 1, 7, '#d8404a'); R(c, x - 4, y - 5, 5, 1, '#241c24'); },
  girassol: (c, x, y) => { disc(c, x, y - 2, 7, 7, '#f8c820'); disc(c, x, y - 2, 3, 3, '#6a4a30'); R(c, x, y + 5, 1, 4, '#3f8a4a'); },
  sombrinha: (c, x, y, k) => { for (let i = 0; i < 6; i++) R(c, x - 3 - i, y - 7 + i, 7 + i * 2, 1, i % 2 ? k : '#ffffff'); R(c, x, y - 1, 1, 8, '#6a4a30'); R(c, x + 1, y + 6, 3, 1, '#6a4a30'); },
  ventilador: (c, x, y) => { disc(c, x, y, 8, 8, '#a8b0c0'); disc(c, x, y, 6, 6, '#e8f0f8'); const a = T / 3; for (let i = 0; i < 3; i++) for (let r = 1; r < 6; r++) R(c, x + Math.cos(a + i * 2.1) * r, y + Math.sin(a + i * 2.1) * r, 2, 2, '#5aa8e8'); },
  prancha: (c, x, y, k) => { disc(c, x, y, 3, 9, k); R(c, x, y - 8, 1, 16, '#ffffff'); }
};
// o que é de cada um (só o que já faz parte das histórias do jogo)
const DE_CADA = { bisavo: 'agulha', vovosil: 'pata', simone: 'pata', tia_te: 'balanca', nany: 'acai', thamirez: 'doce', casapetrous: 'haltere', nilson: 'solar', estudio: 'violao', consultorio: 'livro', voinha: 'tigela', edilene: 'coxinha', bar: 'garrafa', iluminar: 'solar', casaro: 'bola', nana: 'flor', kadu: 'coracao', binho: 'predio', pouso: 'estrela' };
const REGRAS = [['pizza', /pizz|roca/], ['sorvete', /^sor_|^gel_|gelo/], ['pao', /^pad_|padaria/], ['cafe', /caf[eé]|cantina/], ['tigela', /lamen|lámen|_ru$/], ['sushi', /sushi/], ['milho', /pamonha|pastel|^ham_/], ['peixe', /truta|pesca/], ['doce', /doce/], ['espeto', /espeto/], ['garrafa', /bar|distrib/],
  ['camisa', /^rou_|^fit_|malha|brech|agnaldo|fd_atelie/], ['sapato', /^cal_|sapato/], ['mamadeira', /^beb_/], ['maca', /^nut_/], ['carrinho', /^sup_|mercad/], ['chave', /^mec_/], ['gota', /^pos_|posto/], ['dente', /dentista/], ['cruz', /hosp|amb_/], ['mascara', /teatr|capitolio/], ['claquete', /^cin_/], ['nota', /^mus|m[uú]sica/],
  ['livro', /museu|biblio|_bib|unifal|sebo|livr|ingl|pinacoteca|memorial|casa da cultura/], ['bola', /^es_|futsal|pedrocao|quadra|basquete/], ['haltere', /academia/], ['vela', /santu|sacra|igreja/], ['presente', /shopping|^gal_|decor|bazar|loja|cristais/]];
const SOLTOS = ['aquario', 'globo', 'pipa', 'bicicleta', 'girassol', 'sombrinha', 'ventilador', 'prancha', 'flor', 'estrela', 'coracao', 'violao', 'nota', 'livro', 'passaro', 'bola'];
const DA_CIDADE = [['monte', /_alf$|alfenas/i], ['cafe', /_pg$|paragua/i], ['flor', /_pc$|po[çc]os/i], ['estrela', /_pa$|pouso/i], ['sapato', /_fr$|franca/i], ['predio', /_sp$|s[aã]o paulo/i], ['gota', /_ol$|ol[ií]mpia/i], ['passaro', /_ub$|uberl/i], ['disco', /_vg$|varginha/i]];
let _soltos = null;
function desenhoDoLugar(id) {
  if (DE_CADA[id]) return DE_CADA[id];
  const nome = (typeof PLACE_NAMES !== 'undefined' && PLACE_NAMES[id]) || '', s = id + ' ' + nome.toLowerCase(), r = REGRAS.find(k => k[1].test(id) || k[1].test(s));
  if (r) return r[0];
  // casas e lugares sem ofício: cada um fica com um enfeite diferente, na ordem em que aparecem
  if (!_soltos) { _soltos = {}; let n = 0; Object.keys(PLACES).forEach(k => { if (!DE_CADA[k] && !aoArLivre(k) && !REGRAS.some(q => q[1].test(k))) _soltos[k] = SOLTOS[n++ % SOLTOS.length]; }); }
  return _soltos[id] || 'coracao';
}
const desenha = (c, nome, x, y, i = 0) => DESENHO[nome](c, Math.round(x), Math.round(y), CORES[i % 6]);
// placa com o nome do lugar, com o desenho dele de um lado e o da cidade (ou um coração) do outro
function placaDoLugar(c, id, y) {
  const inteiro = ((typeof PLACE_NAMES !== 'undefined' && PLACE_NAMES[id]) || '').replace(/\s*\(.*\)\s*$/, '').split(',')[0].trim(); if (!inteiro || /^canto/.test(id)) return false;
  let nome = inteiro; while (Font.width(nome) > 150 && nome.includes(' ')) nome = nome.slice(0, nome.lastIndexOf(' ')).replace(/( (de|da|do|dos|das|e|o))+$/i, '');
  const w = Font.width(nome) + 12, x = Math.round((W - w) / 2), s = semente(id), cid = DA_CIDADE.find(k => k[1].test(id + ' ' + ((PLACE_NAMES[id]) || '')));
  [x + 6, x + w - 8].forEach(px => R(c, px, -EX + 9, 2, y + EX - 9, SOM));
  R(c, x - 2, y - 2, w + 4, 17, SOM); R(c, x, y, w, 13, ['#fff4d8', '#fde4ec', '#e4f2fc', '#e8f6e0'][s % 4]); Font.draw(c, nome, x + 6, y + 3, '#3a2a3a');
  if (x >= 20) { desenha(c, desenhoDoLugar(id), x - 12, y + 6, s); desenha(c, cid ? cid[0] : 'coracao', x + w + 12, y + 6, s + 2); }
  return true;
}

// ----- o alto de cada tipo -----
const ALTO = {
  casa(c, s, a, p, h, parede) {
    const pano = ['#d87a8a', '#6a9ac8', '#78a870', '#c89a50'][s % 4], v = s % 4;
    if (v === 0) {   // a janela muda de formato de uma casa para outra
      const f = (s >> 2) % 3;
      if (f === 0) { janelaAlta(c, 62, a + 24, 56, h + 4, 'arco', pano); molduraAlta(c, 16, a + 32, 28, 22, s); molduraAlta(c, 140, a + 38, 24, 28, s + 1); }
      else if (f === 1) { janelaAlta(c, 26, a + 28, 40, 40, 'redonda'); janelaAlta(c, 110, a + 28, 40, 40, 'redonda'); molduraAlta(c, 78, a + 36, 20, 24, s); }
      else janelaAlta(c, 30, a + 28, 118, h - 4, 'reta', pano);
    }
    else if (v === 1) { [[16, 28, 28, 22], [58, 22, 22, 30], [94, 34, 34, 22], [142, 24, 24, 24], [40, 62, 30, 18], [128, 60, 40, 20]].forEach(([x, dy, w, al], i) => molduraAlta(c, x, a + dy, w, al, i + s)); }
    else if (v === 2) {   // móbile de estrelas e relógio
      piscaAlto(c, a + 14); relogioParede(c, 34, a + 52); R(c, 76, a + 26, 64, 2, MAD); R(c, 107, a + 10, 1, 16, SOM);
      [78, 94, 110, 126, 138].forEach((x, i) => { const al = 14 + (i * 11 + s) % 22, y2 = a + 28 + al + Math.round(Math.sin(T / 20 + i) * 2), cor = CORES[(i + s) % 6]; R(c, x, a + 28, 1, al, SOM); disc(c, x, y2 + 4, 5, 5, cor); disc(c, x, y2 + 3, 2, 2, '#fffaf0'); });
    }
    else {   // cabideiro com chapéu, bolsa e casaquinho
      R(c, 14, a + 30, 150, 5, MAD); [28, 66, 104, 142].forEach((x, i) => { R(c, x - 2, a + 35, 4, 6, SOM); const k = (i + s) % 3, cor = CORES[(i * 2 + s) % 6];
        if (k === 0) { disc(c, x, a + 48, 14, 5, '#e8b860'); disc(c, x, a + 44, 8, 6, '#f2c878'); R(c, x - 8, a + 45, 16, 2, cor); }
        else if (k === 1) { R(c, x - 5, a + 40, 10, 8, SOM); R(c, x - 3, a + 42, 6, 6, _rgb(parede)); R(c, x - 11, a + 47, 22, 20, cor); R(c, x - 11, a + 47, 22, 6, 'rgba(0,0,0,.18)'); }
        else { R(c, x - 9, a + 40, 18, 28, cor); R(c, x - 15, a + 42, 6, 18, cor); R(c, x + 9, a + 42, 6, 18, cor); R(c, x - 1, a + 44, 2, 22, '#ffffff'); } });
    }
    const y = p - 14; tabua(c, 8, y, 224);
    const pecas = [x => livros(c, x, y, 6, s), x => vaso(c, x + 8, y), x => { pote(c, x + 4, y, '#f2a050'); pote(c, x + 17, y, '#e8607a'); }, x => ursoP(c, x + 14, y), x => livros(c, x, y, 5, s + 2), x => molduraAlta(c, x + 6, y - 15, 18, 13, s)];
    for (let i = 0; i < 6; i++) pecas[(i + s) % 6](16 + i * 36);
    if (h > 40) [12, 168].forEach((x, i) => luminaria(c, x, a + 20 + i * 4, ['#e8903a', '#9a6ad8', '#4a9a8a'][s % 3]));
  },
  cozinha(c, s, a, p, h) {
    R(c, 10, a + 18, 160, 3, '#8a8a98'); for (let i = 0; i < 5; i++) { const x = 22 + i * 32, k = (i + s) % 4; R(c, x, a + 21, 1, 8, SOM); if (k === 0) { disc(c, x, a + 38, 10, 10, '#5a5a6a'); disc(c, x, a + 38, 7, 7, '#7a7a8a'); } else if (k === 1) { R(c, x - 9, a + 29, 18, 13, '#b86a3a'); R(c, x - 11, a + 29, 22, 3, '#d8884a'); } else if (k === 2) { R(c, x - 1, a + 29, 3, 18, '#a8a8b8'); disc(c, x, a + 50, 6, 5, '#a8a8b8'); } else for (let j = 0; j < 4; j++) disc(c, x + (j & 1) * 4 - 2, a + 32 + j * 5, 4, 3, j % 2 ? '#f8f0e0' : '#e8d8c0'); }
    relogioParede(c, 28, a + 70); if (h > 34) { tabua(c, 52, a + 84, 112); for (let i = 0; i < 5; i++) { const x = 62 + i * 20; if ((i + s) % 2) pote(c, x, a + 84, CORES[(i + s) % 6]); else { disc(c, x + 5, a + 78, 8, 6, '#ffffff'); disc(c, x + 5, a + 77, 5, 3, CORES[(i + s) % 6]); } } }
    const y = p - 12; tabua(c, 8, y, 224); for (let i = 0; i < 9; i++) desenha(c, desenhoDoLugar(_idAlto), 22 + i * 25, y - 9, i + s);
  },
  loja(c, s, a, p, h) {
    [p - 14, p - 14 - Math.max(28, h * .6)].forEach((y, n) => { if (y < a + 22) return; tabua(c, 8, y, n ? 164 : 224); for (let i = 0; i < (n ? 6 : 8); i++) desenha(c, desenhoDoLugar(_idAlto), 24 + i * 27, y - 9, i + s + n * 3); });
  },
  saude(c, s, a, p, h) {
    R(c, 18, a + 22, 34, 46, '#ffffff'); [9, 7, 5, 3, 2].forEach((t, i) => { for (let j = 0; j <= i; j++) R(c, 35 - (i + 1) * 4 + j * 8 - t / 2 + 4, a + 27 + i * 8, t, Math.min(t, 6), '#241c24'); });
    R(c, 70, a + 24, 40, 36, '#ffffff'); R(c, 86, a + 30, 8, 24, '#e0303a'); R(c, 78, a + 38, 24, 8, '#e0303a'); molduraAlta(c, 128, a + 26, 34, 30, 1); relogioParede(c, 128, a + 74);
    const y = p - 14; tabua(c, 8, y, 224); for (let i = 0; i < 9; i++) { const x = 18 + i * 23; if ((i + s) % 3) pote(c, x, y, ['#5ab0e8', '#6ac078', '#e8607a'][i % 3]); else { R(c, x - 2, y - 11, 15, 11, '#ffffff'); R(c, x + 4, y - 9, 3, 7, '#e0303a'); R(c, x + 2, y - 7, 7, 3, '#e0303a'); } }
  },
  musica(c, s, a, p, h) {
    [30, 70, 110].forEach((x, i) => { R(c, x - 17, a + 20, 34, 34, SOM); disc(c, x, a + 37, 14, 14, '#241c24'); disc(c, x, a + 37, 5, 5, CORES[(i + s) % 6]); });
    const gx = 148; R(c, gx - 2, a + 18, 5, 34, '#8a5a30'); disc(c, gx, a + 58, 10, 9, '#c8843a'); disc(c, gx, a + 74, 14, 12, '#c8843a'); disc(c, gx, a + 66, 4, 4, '#3a2418');
    for (let i = 0; i < 7; i++) notaAlta(c, 14 + i * 22, a + 78 + Math.round(Math.sin(T / 20 + i) * 6) + (i % 2) * 8, CORES[(i + s) % 6]);
    const y = p - 12; tabua(c, 8, y, 224); [16, 180].forEach(x => { R(c, x, y - 22, 20, 22, '#3a3a4a'); disc(c, x + 10, y - 14, 6, 6, '#8a8a98'); disc(c, x + 10, y - 5, 3, 3, '#8a8a98'); }); livros(c, 60, y, 18, s);
  },
  cultura(c, s, a, p, h) {
    [[14, 24, 30, 24], [56, 18, 24, 34], [92, 26, 40, 26], [144, 20, 24, 24], [22, 62, 40, 20], [76, 66, 26, 18], [118, 64, 46, 22]].forEach(([x, y, w, al], i) => { if (y + al < EX - 34) molduraAlta(c, x, a + y, w, al, i + s); });
    const y = p - 14; tabua(c, 8, y, 224); livros(c, 14, y, 13, s); vaso(c, 86, y); livros(c, 104, y, 24, s + 3);
  },
  palco(c, s, a, p, h) {
    const cor = ['#a82c3c', '#5a2c8a', '#1c4a8a'][s % 3]; for (let x = 0; x < W; x += 16) { R(c, x, a + 8, 16, 16, cor); disc(c, x + 8, a + 24, 8, 7, cor); R(c, x + 12, a + 8, 3, 20, 'rgba(0,0,0,.2)'); } R(c, 0, a + 8, W, 3, '#f2c230');
    [30, 100, 165].forEach((x, i) => { R(c, x - 6, a + 34, 12, 9, '#3a3a4a'); for (let k = 0; k < h + 10; k += 2) R(c, x - 4 - k / 4, a + 43 + k, 8 + k / 2, 2, 'rgba(255,240,170,' + (.22 * (1 - k / (h + 12))).toFixed(3) + ')'); disc(c, x, a + 43, 4, 3, CORES[(i + s) % 6]); });
    piscaAlto(c, p - 24);
  },
  esporte(c, s, a, p, h) {
    [22, 62, 102, 142].forEach((x, i) => { const cor = CORES[(i + s) % 6]; R(c, x, a + 30, 26, 22, cor); for (let k = 0; k < 13; k++) { R(c, x + k, a + 52 + k, 13 - k, 1, cor); R(c, x + 13, a + 52 + k, 13 - k, 1, cor); } disc(c, x + 13, a + 42, 6, 6, '#ffffff'); });
    relogioParede(c, 40, a + 82);
    const y = p - 14; tabua(c, 8, y, 224); for (let i = 0; i < 6; i++) { const x = 22 + i * 36; if ((i + s) % 2) { R(c, x - 6, y - 16, 12, 9, '#f2c230'); R(c, x - 2, y - 7, 4, 4, '#d8a820'); R(c, x - 5, y - 3, 10, 3, SOM); R(c, x - 9, y - 14, 3, 4, '#f2c230'); R(c, x + 6, y - 14, 3, 4, '#f2c230'); } else { disc(c, x, y - 8, 8, 8, '#e8782a'); R(c, x - 8, y - 9, 17, 1, '#5a2a10'); R(c, x, y - 16, 1, 17, '#5a2a10'); } }
  },
  oficina(c, s, a, p, h) {
    R(c, 10, a + 18, 160, Math.min(56, h + 6), '#b8884c'); for (let x = 16; x < 166; x += 10) for (let y = a + 22; y < a + 16 + Math.min(56, h + 6); y += 10) R(c, x, y, 2, 2, '#8a6030');
    for (let i = 0; i < 5; i++) { const x = 28 + i * 31, k = (i + s) % 3, y = a + 26; if (k === 0) { R(c, x - 2, y + 6, 5, 24, '#c8ccd8'); disc(c, x, y + 5, 7, 7, '#c8ccd8'); disc(c, x, y + 2, 3, 3, '#b8884c'); } else if (k === 1) { R(c, x - 2, y + 8, 4, 24, '#a85236'); R(c, x - 9, y + 2, 18, 8, '#6a6a7a'); } else { R(c, x - 1, y + 2, 3, 16, '#c8ccd8'); R(c, x - 3, y + 18, 7, 13, CORES[(i + s) % 6]); } }
    const y = p - 12; tabua(c, 8, y, 224); for (let i = 0; i < 5; i++) { disc(c, 30 + i * 22, y - 11, 11, 11, '#24243a'); disc(c, 30 + i * 22, y - 11, 4, 4, '#b8b8c8'); } for (let i = 0; i < 4; i++) { R(c, 146 + i * 18, y - 15, 13, 15, CORES[(i + s) % 6]); R(c, 149 + i * 18, y - 18, 7, 3, SOM); }
  },
  // piscina coberta: vidraças altas com o tempo de verdade, bandeirinhas, relógio e boias na parede
  piscina(c, s, a, p, h) {
    R(c, 12, a + 36, 150, 3, '#8a9aa8'); [22, 58, 94, 130].forEach((x, i) => { const cor = CORES[(i + s) % 6]; R(c, x, a + 39, 22, Math.max(24, h - 8), cor); R(c, x, a + 45, 22, 3, '#ffffff'); R(c, x, a + 52, 22, 2, '#ffffff'); R(c, x + 2, a + 39, 3, Math.max(24, h - 8), 'rgba(255,255,255,.35)'); });
    [[28, 0], [100, 2], [172, 1], [212, 3]].forEach(([x, i]) => { const y = p - 20; R(c, x - 1, y - 16, 2, 4, SOM); for (let k = 0; k < 6.283; k += .25) disc(c, x + Math.cos(k) * 10, y + Math.sin(k) * 10, 3, 3, Math.floor((k + .4) / .785) % 2 ? '#f8f8f8' : CORES[i]); });
    relogioParede(c, 178, a + 62);
  },
  onibus(c, s, a, p, h) {   // barra de segurar com as argolas e o bagageiro
    R(c, 0, a + 26, W, 4, '#c8ccd8'); for (let x = 18; x < W; x += 30) { const b = Math.round(Math.sin(T / 12 + x) * 2); R(c, x + b / 2, a + 30, 2, 14, '#5a5a6a'); disc(c, x + 1 + b, a + 49, 6, 6, '#f2c230'); disc(c, x + 1 + b, a + 49, 3, 3, _rgb([232, 228, 220])); }
    const y = p - 14; R(c, 0, y, W, 4, '#8a8a9a'); for (let i = 0; i < 7; i++) { const x = 8 + i * 33, al = 14 + (i * 7 + s) % 10, cor = CORES[(i + s) % 6]; R(c, x, y - al, 24, al, cor); R(c, x + 8, y - al - 3, 8, 3, SOM); R(c, x, y - al / 2, 24, 2, 'rgba(0,0,0,.2)'); }
  },
  festa(c, s, a, p, h) {
    bandeiraAlta(c, a + 14, s); bandeiraAlta(c, a + 32, s + 3); piscaAlto(c, p - 26);
    [[26, 60], [44, 74], [148, 56], [166, 72]].forEach(([x, y], i) => { const yy = a + y + Math.round(Math.sin(T / 24 + i) * 3), cor = CORES[(i + s) % 6]; disc(c, x, yy, 10, 12, cor); disc(c, x - 3, yy - 4, 3, 3, 'rgba(255,255,255,.6)'); R(c, x, yy + 12, 1, 22, '#8a7a8a'); });
  },
  // roupa em arara e sapato em degraus, para cada loja ter a sua cara
  arara(c, s, a, p, h) {
    [a + 34, p - 38].forEach((y, n) => { if (n && h < 40) return; R(c, 10, y, 156 + n * 60, 3, '#8a8a98'); for (let i = 0; i < (n ? 7 : 5); i++) { const x = 28 + i * 30, cor = CORES[(i * 2 + s + n) % 6]; R(c, x, y + 3, 1, 4, SOM); R(c, x - 7, y + 7, 15, 3, cor); R(c, x - 10, y + 9, 4, 8, cor); R(c, x + 7, y + 9, 4, 8, cor); R(c, x - 6, y + 10, 13, 18 + ((i + s) % 2) * 6, cor); R(c, x - 2, y + 8, 5, 3, '#fffaf0'); } });
  },
  calcado(c, s, a, p, h) {
    [p - 14, p - 40, p - 66].forEach((y, n) => { if (y < a + 36) return; tabua(c, 8, y, n === 2 ? 156 : 224); for (let i = 0; i < (n === 2 ? 5 : 7); i++) { const x = 20 + i * 30, cor = CORES[(i + s + n * 2) % 6]; [0, 11].forEach(d => { R(c, x + d, y - 7, 6, 5, cor); R(c, x + d, y - 3, 10, 3, cor); R(c, x + d, y - 1, 10, 1, '#fffaf0'); }); } });
  },
  fe(c, s, a, p, h) {
    [28, 90, 152].forEach((x, i) => { const y = a + 30, al = h + (i === 1 ? 14 : 2); disc(c, x, y, 17, 14, SOM); disc(c, x, y, 14, 11, CORES[(i + s) % 6]); R(c, x - 17, y, 34, al, SOM); for (let k = 0; k < al - 3; k += 12) [0, 1].forEach(j => R(c, x - 14 + j * 14, y + k, 13, 11, CORES[(i * 2 + k / 12 + j + s) % 6])); R(c, x - 1, y - 11, 2, al + 8, SOM); });
    const y = p - 10; tabua(c, 8, y, 224); for (let i = 0; i < 7; i++) { const x = 20 + i * 32; R(c, x, y - 12, 4, 12, '#fff8e0'); R(c, x + 1, y - 17 - ((T >> 3) + i) % 2, 2, 5, '#f8a030'); }
  }
};
// do teto até onde a cena começa (y de -EX a 0)
function paredeAlta(c, parede, topo, faixa = 0, id = _idDoLugar()) {
  const a = -EX, cor = _rgb(parede), s = semente(id), tipo = temaDoLugar(id);
  _vista = vistaDoLugar(id);
  R(c, 0, a, W, EX, cor);
  if (s % 3 === 0) for (let x = 0; x < W; x += 12) R(c, x, a, 2, EX, _rgb(parede, 1.04));
  else if (s % 3 === 1) for (let y = a + 14; y < -8; y += 12) for (let x = 6 + ((y - a) / 12 & 1) * 8; x < W; x += 16) R(c, x, y, 2, 2, _rgb(parede, .93));
  else for (let y = a + 12; y < -6; y += 10) { R(c, 0, y, W, 1, _rgb(parede, .94)); for (let x = (((y - a) / 10) & 1) * 14; x < W; x += 28) R(c, x, y, 1, 10, _rgb(parede, .94)); }
  R(c, 0, a, W, 7, SOM); R(c, 0, a + 7, W, 3, MAD); for (let x = 8; x < W; x += 40) R(c, x, a, 8, 10, MAD);
  _idAlto = id;
  if (EX >= 60) { const placa = EX >= 84 && placaDoLugar(c, id, a + 14), d = placa ? 20 : 0, q = tipo === 'loja' ? (/^(rou_|fit_|agnaldo|fd_atelie)/.test(id) ? 'arara' : /^(cal_|sapato)/.test(id) ? 'calcado' : 'loja') : tipo;
    ALTO[q](c, s, a + d, 0, Math.max(24, Math.min(58, EX - 72 - d)), parede); }
  else if (EX >= 30) bandeiraAlta(c, a + 12, s);
  // a parede desce um pouco por cima da cena e vai sumindo, para não aparecer emenda
  if (faixa) R(c, 0, 0, W, faixa, cor);
  for (let i = 0; i < 10; i++) { c.globalAlpha = 1 - i / 10; R(c, 0, faixa + i, W, 1, cor); } c.globalAlpha = 1;
}
// o que passa no céu só de alguns lugares (o avião é do clube, em game.js)
function doCeuDe(c, id, s) {
  const n = id + ' ' + ((typeof PLACE_NAMES !== 'undefined' && PLACE_NAMES[id]) || ''), tem = r => r.test(n);
  const voa = (x0, v) => ((x0 + T * v) % (W + 80) + W + 80) % (W + 80) - 40;
  const ave = (x, y, cor, asa) => { R(c, x - 4, y - asa, 3, 1, cor); R(c, x - 1, y, 3, 2, cor); R(c, x + 2, y - asa, 3, 1, cor); };
  if (/^clube/.test(id)) return;
  if (/^hosp/.test(id)) { const x = voa(40, .35), y = -58; disc(c, x, y, 9, 5, '#f4f6fa'); R(c, x - 20, y - 2, 12, 3, '#f4f6fa'); R(c, x - 22, y - 6, 3, 6, '#e0303a'); R(c, x - 1, y - 3, 3, 7, '#e0303a'); R(c, x - 3, y - 1, 7, 3, '#e0303a'); R(c, x - ((T >> 1) & 1 ? 16 : 8), y - 8, ((T >> 1) & 1 ? 32 : 16), 1, '#5a6478'); R(c, x, y - 7, 1, 2, '#5a6478'); }
  else if (tem(/teleferico|telef[eé]rico/i)) { for (let x = 0; x < W; x++) R(c, x, -62 + x / 12, 1, 1, '#5a5a6a'); const x = voa(0, .15), y = -62 + x / 12; R(c, x, y, 1, 8, '#5a5a6a'); R(c, x - 9, y + 8, 19, 13, '#d8404a'); R(c, x - 6, y + 11, 5, 5, '#bfe4f8'); R(c, x + 2, y + 11, 5, 5, '#bfe4f8'); }
  else if (tem(/igreja|matriz|catedral|santu|saopedro|saofrancisco|capel|sp_se|rosario/i)) for (let i = 0; i < 4; i++) ave(voa(i * 24, .18), -44 - (i % 2) * 12, '#ffffff', ((T >> 4) + i) & 1);
  else if (tem(/zoo/i)) [0, 1].forEach(i => { const x = voa(i * 90, .22), y = -50 - i * 14; disc(c, x, y, 5, 3, '#241c24'); R(c, x + 4, y - 2, 7, 3, '#f8a030'); R(c, x + 3, y - 1, 2, 2, '#ffffff'); R(c, x - 2, y - 3 - ((T >> 4) & 1) * 2, 4, 2, '#241c24'); });
  else if (tem(/fama|represa|lago|furnas/i)) for (let i = 0; i < 3; i++) ave(voa(i * 60, .12 + i * .03), -36 - i * 10, '#f4f6fa', ((T >> 5) + i) & 1);
  else if (tem(/parque|jardim|horto|ibira/i)) for (let i = 0; i < 5; i++) { const x = 20 + i * 48 + Math.sin(T / 30 + i) * 14, y = -30 - (i % 3) * 12 + Math.cos(T / 22 + i) * 6, a = (T >> 3) & 1; R(c, x - 3 + a, y, 3 - a, 4, CORES[i]); R(c, x + 1, y, 3 - a, 4, CORES[i]); R(c, x, y, 1, 4, '#241c24'); }
  else if (tem(/pra[çc]a/i)) desenha(c, 'pipa', 60 + Math.sin(T / 50 + s) * 20, -52 + Math.cos(T / 40) * 5, s);
  else if (tem(/vital/i)) { R(c, 24, -70, 4, 70, '#f2c230'); R(c, 10, -70, 90, 3, '#f2c230'); R(c, 88, -67, 1, 22 + Math.sin(T / 40) * 6, '#5a5a6a'); R(c, 82, -45 + Math.sin(T / 40) * 6, 13, 9, '#c86a48'); }
  else if (tem(/^bomb_/i)) { R(c, 30, -46, 2, 46, '#8a8a98'); R(c, 32, -46, 22, 12 + ((T >> 4) & 1), '#e0404a'); }
  else if (tem(/^deleg_/i)) { R(c, 30, -46, 2, 46, '#8a8a98'); R(c, 32, -46, 24, 15, '#2a8a4a'); disc(c, 44, -39, 7, 5, '#f8d040'); disc(c, 44, -39, 3, 3, '#2a4a9a'); }
  else if (tem(/feira|mercado/i)) bandeiraAlta(c, -34, s);
}
// ao ar livre: o céu na cor da cena, as pontas do que sobe, e um enfeite que muda de lugar para lugar
function ceuDoLugar(c, alto, id = _idDoLugar()) {
  const s = semente(id), noite = isNight();
  R(c, 0, -EX, W, EX, _rgb(alto.topo));
  alto.pontas.forEach(([x, w, cor]) => { const h = Math.min(EX - 8, Math.max(8, w)); for (let i = 0; i < h; i++) { const l = Math.max(1, Math.round(w * (1 - i / h))); R(c, x + (w - l) / 2, -i - 1, l, 1, _rgb(cor)); } R(c, x + w / 2, -h - 7, 1, 7, _rgb(cor, .8)); });
  ceuCheio(c, T);
  if (tempoAgora() === 'arcoiris' && !noite && _temArco !== T && EX >= 50) { c.save(); c.globalAlpha = .75 * estiada(); drawArcoIris(c, 120, 0, Math.min(112, EX - 14), 3); c.restore(); }
  if (EX >= 60) doCeuDe(c, id, s);
  if (noite) for (let i = 0; i < 26; i++) if ((T + i * 17) % 90 < 70) R(c, (i * 53) % W, -EX + (i * 37) % (EX - 20), 1, 1, '#fff8c0');
}
// ----- rede de segurança: qualquer outra tela (minijogo, ligação, agenda...) que deixe o alto liso ganha enfeite -----
let _liso = { chave: '', cor: null };
function semBlocoLiso(c) {
  if (EX < 40) return;
  const chave = mode + '|' + (overlay ? 'o' : '') + '|' + (T >> 4);
  if (chave !== _liso.chave) {
    const h = Math.max(8, EX - 20), d = c.getImageData(0, 0, W, h).data, cor = _maiorCor(d, 7); let n = 0, tot = 0;
    for (let i = 0; i < d.length; i += 4 * 7) { tot++; if (_perto(d, i, cor, 30)) n++; }
    _liso = { chave, cor: n / tot > .9 ? cor : null };
  }
  const cor = _liso.cor; if (!cor || fadeA > .6) return;
  const a = -EX, s = semente(mode + _idDoLugar()), claro = _luz(cor) > 110;
  if (claro && cor[2] - cor[0] > 30 && cor[2] > 190) { [[30, .3], [110, .55], [190, .2], [70, .75]].forEach(([x, f], i) => { const xx = (x + (T >> 3) * (i % 2 ? 1 : 2)) % 270 - 15, y = a + EX * f; disc(c, xx, y, 14, 6, '#ffffff'); disc(c, xx + 12, y + 2, 11, 5, '#ffffff'); disc(c, xx - 10, y + 3, 9, 4, '#ffffff'); }); return; }
  if (claro) { bandeiraAlta(c, a + 8, s); if (EX >= 70) { [34, 120, 206].forEach((x, i) => luminaria(c, x, a + 30 + (i % 2) * 10, CORES[(s + i) % 6])); if (EX >= 100) [[60, 62], [140, 58]].forEach(([x, y], i) => molduraAlta(c, x, a + y, 32, 24, s + i)); } }
  else { piscaAlto(c, a + 8); for (let i = 0; i < 40; i++) if ((T + i * 23) % 110 < 88) R(c, Math.abs(Math.sin(i * 91.7)) * (W - 4) + 2, a + 22 + Math.abs(Math.sin(i * 47.3)) * (EX - 28), i % 7 ? 1 : 2, i % 7 ? 1 : 2, i % 3 ? '#fff8c0' : '#ffd0e8'); }
}
