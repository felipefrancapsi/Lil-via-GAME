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
  // montanha só onde tem: Poços de Caldas. Em Alfenas e no resto, céu, jardim ou a rua
  if (/po[çc]os|_pc$/i.test(s)) return 'serra';
  return ['ceu', 'jardim', 'ruazinha'][semente(id) % 3];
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
function janelaAlta(c, x, y, w, h, forma, cortina, semCruz) {
  const hr = horaAgora(), noite = hr >= 19 || hr < 6, t = tempoAgora(), ceu = noite ? '#1d2450' : t === 'chuva' ? '#7c8aa2' : t === 'nublado' ? '#a8bccc' : '#9ad4f6';
  if (forma === 'redonda') { const r = Math.min(w, h) / 2, cx = x + w / 2, cy = y + h / 2; disc(c, cx, cy, r + 3, r + 3, MAD); disc(c, cx, cy, r, r, ceu); c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 6.29); c.clip(); vista(); c.restore(); R(c, cx - 1, cy - r, 2, r * 2, MAD); R(c, cx - r, cy - 1, r * 2, 2, MAD); return; }
  if (forma === 'arco') { disc(c, x + w / 2, y + 4, w / 2 + 3, 15, MAD); disc(c, x + w / 2, y + 4, w / 2, 12, ceu); }
  R(c, x - 3, y + (forma === 'arco' ? 4 : -3), w + 6, h - (forma === 'arco' ? 4 : -3) + 3, MAD); R(c, x, y + (forma === 'arco' ? 4 : 0), w, h - (forma === 'arco' ? 4 : 0), ceu);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); vista(); c.restore();
  if (!semCruz) { R(c, x + w / 2 - 1, y, 2, h, MAD); R(c, x, y + h / 2, w, 2, MAD); }
  R(c, x - 5, y + h + 3, w + 10, 4, SOM);
  if (cortina) { [x - 9, x + w + 1].forEach(cx => { R(c, cx, y - 5, 8, h + 10, cortina); R(c, cx + 2, y - 5, 2, h + 10, 'rgba(0,0,0,.18)'); }); R(c, x - 11, y - 8, w + 22, 4, SOM); }
  function vista() {
    const base = y + h, verde = noite ? ['#1e3a34', '#26483c'] : ['#3f8a4a', '#5aa86a'];
    if (noite) { for (let i = 0; i < 9; i++) if ((T + i * 31) % 100 < 80) R(c, x + 4 + (i * 13) % (w - 8), y + 3 + (i * 11) % (h - 6), 1, 1, '#fff8c0'); disc(c, x + w * .7, y + h * .25, 5, 5, '#fff2b0'); disc(c, x + w * .7 + 3, y + h * .25 - 2, 4, 4, '#1d2450'); }
    else { if (t === 'sol') disc(c, x + w * .75, y + h * .2, 5, 5, '#ffe060'); const nx = x + 6 + ((T >> 4) % Math.max(1, w - 14)); const nuvem = t === 'chuva' || t === 'nublado' ? '#e0e4ec' : '#ffffff'; disc(c, nx, y + h * .3, 7, 4, nuvem); disc(c, nx + 7, y + h * .33, 6, 3, nuvem); if (t === 'chuva' || t === 'nublado') { disc(c, x + w * .25, y + h * .14, w * .28, 5, '#c4cad8'); disc(c, x + w * .75, y + h * .18, w * .3, 6, '#c4cad8'); }
      if (t === 'arcoiris') { c.globalAlpha = .85 * estiada(); drawArcoIris(c, x + w / 2, y + h, Math.min(w / 2, h) - 2, 1); c.globalAlpha = 1; } }
    if (_vista === 'ceu') { if (!noite) { const nx = x + ((T >> 3) + 20) % w; disc(c, nx, y + h * .65, 9, 4, '#ffffff'); disc(c, nx - 8, y + h * .68, 6, 3, '#ffffff'); for (let i = 0; i < 3; i++) { const px = x + ((T >> 2) + i * 9) % w, py = y + h * .5 + i * 3; R(c, px - 2, py - ((T >> 4) + i & 1), 2, 1, '#3a4a6a'); R(c, px, py, 1, 1, '#3a4a6a'); R(c, px + 1, py - ((T >> 4) + i & 1), 2, 1, '#3a4a6a'); } } }
    else if (_vista === 'mata') for (let i = 0; i < 10; i++) { const px = x + i * w / 9, r = 7 + (i * 5) % 6; R(c, px - 1, base - r - 2, 2, r + 2, '#6a4a30'); disc(c, px, base - r - 4 - (i % 3) * 3, r, r + 2, verde[i % 2]); }
    else if (_vista === 'serra') { [[.2, .55, noite ? '#28345a' : '#7a9ac0'], [.75, .7, noite ? '#2a3a60' : '#6a8ab0'], [.45, .42, verde[0]]].forEach(([fx, fa, cor]) => { for (let i = 0; i < h * fa; i++) R(c, x + w * fx - i * 1.2, base - h * fa + i, i * 2.4 + 2, 1, cor); }); R(c, x, base - 4, w, 4, verde[1]); }
    else if (_vista === 'cidade') for (let i = 0; i < w / 9; i++) { const al = h * (.3 + ((i * 7) % 5) * .11), px = x + i * 9; R(c, px, base - al, 8, al, noite ? '#222c50' : ['#8a9ab8', '#a8a0b8', '#98b0b8'][i % 3]); for (let j = base - al + 3; j < base - 2; j += 5) for (let k = 1; k < 7; k += 3) R(c, px + k, j, 2, 2, noite && (i + j + k) % 3 ? '#ffe890' : noite ? '#3a466a' : '#d8ecf8'); }
    else if (_vista === 'lago') { R(c, x, base - h * .34, w, h * .34, noite ? '#1a3060' : '#3a98d0'); disc(c, x + w * .2, base - h * .34, w * .3, h * .14, verde[0]); for (let i = 0; i < 6; i++) R(c, x + (i * 17 + (T >> 4)) % w, base - h * .28 + (i % 3) * 5, 6, 1, '#bfe8fa'); const bx = x + ((T >> 4) % (w + 12)) - 6; R(c, bx - 5, base - h * .24, 11, 3, '#c84a3a'); for (let i = 0; i < 7; i++) R(c, bx, base - h * .24 - 9 + i, 1 + i * .8, 1, '#ffffff'); }
    else if (_vista === 'ruazinha') for (let i = 0; i < 3; i++) { const px = x + 2 + i * w / 3, lw = w / 3 - 5, al = h * .28; R(c, px, base - al, lw, al, noite ? '#3a3a58' : ['#f2c878', '#e89aa8', '#a8c8e8'][i]); for (let k = 0; k < lw / 2 + 2; k++) R(c, px + lw / 2 - k, base - al - lw / 2 + k - 2, k * 2, 1, noite ? '#4a2c3c' : '#b85a40'); R(c, px + lw / 2 - 2, base - 7, 4, 7, '#5a3a28'); }
    else { R(c, x, base - 5, w, 5, verde[1]); for (let i = 0; i < 9; i++) { const px = x + 3 + i * w / 9; R(c, px, base - 9 - (i % 2) * 3, 1, 6, verde[0]); disc(c, px, base - 10 - (i % 2) * 3, 2, 2, CORES[i % 6]); } }
    if (t === 'frio') R(c, x, y, w, h, 'rgba(232,241,250,.4)');
    if (t === 'chuva') drawChuva(c, x, y, w, h, 24);
    else if (t === 'arcoiris' && estiada() < 1) drawChuva(c, x, y, w, h, Math.round(24 * (1 - estiada())));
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
  const w = Font.width(nome) + 12, x = Math.round((W - w) / 2), s = semente(id);
  [x + 6, x + w - 8].forEach(px => R(c, px, -EX + 5, 1, y + EX - 5, SOM));
  R(c, x - 2, y - 2, w + 4, 17, SOM); R(c, x, y, w, 13, ['#fff4d8', '#fde4ec', '#e4f2fc', '#e8f6e0'][s % 4]); Font.draw(c, nome, x + 6, y + 3, '#3a2a3a');
  if (x >= 20) desenha(c, desenhoDoLugar(id), x - 12, y + 6, s);
  return true;
}

// ----- janelas: cada casa com o seu jeito -----
const ESTILOS = ['cortina', 'aberta', 'venezianas', 'persiana', 'floreira', 'redonda', 'arco', 'laco'];
let _estilos = null;
function estiloDaJanela(id) {   // na ordem em que as casas aparecem, para não repetir em seguida
  if (!_estilos) { _estilos = {}; let n = 0; Object.keys(PLACES).forEach(k => { if (!aoArLivre(k) && temaDoLugar(k) === 'casa' && semente(k) % 3 === 0) _estilos[k] = ESTILOS[n++ % ESTILOS.length]; }); }
  return _estilos[id] || ESTILOS[semente(id) % ESTILOS.length];
}
function janelaDaCasa(c, id, s, y, estilo = estiloDaJanela(id)) {
  const pano = ['#d87a8a', '#6a9ac8', '#78a870', '#c89a50'][(s >> 3) % 4], x = 92, w = 56, h = 42, j = y - 21;
  if (estilo === 'redonda') return janelaAlta(c, 99, j, 42, 42, 'redonda');
  if (estilo === 'arco') return janelaAlta(c, x, j, w, h + 4, 'arco');
  if (estilo === 'cortina') return janelaAlta(c, x, j, w, h, 'reta', pano);
  janelaAlta(c, x, j, w, h, 'reta', null, estilo === 'aberta');
  if (estilo === 'aberta') {   // as folhas abertas para os lados e a cortininha balançando
    [[x - 3, -1], [x + w + 3, 1]].forEach(([bx, d]) => { for (let i = 0; i < 13; i++) { const px = bx + d * i - (d < 0 ? 1 : 0); R(c, px, j - 2 + (i >> 2), 1, h + 4 - (i >> 1), i < 2 || i > 10 ? MAD : 'rgba(210,236,250,.9)'); } R(c, bx + (d < 0 ? -12 : 0), j + h / 2, 13, 2, MAD); });
    const v = Math.round(Math.sin(T / 18) * 3); for (let i = 0; i < 24; i++) R(c, x + 1 + (i < 12 ? 0 : v * (i - 12) / 12), j + i, 7 - (i >> 3), 1, '#ffffff');
  } else if (estilo === 'venezianas') [x - 19, x + w + 5].forEach(px => { R(c, px, j - 3, 14, h + 6, pano); for (let k = j; k < j + h; k += 4) R(c, px + 2, k, 10, 1, 'rgba(0,0,0,.25)'); });
  else if (estilo === 'persiana') { R(c, x - 2, j - 6, w + 4, 5, '#f8f4ec'); for (let k = 0; k < 18; k += 3) { R(c, x, j + k, w, 2, '#f4ecdc'); R(c, x, j + k + 2, w, 1, '#c8bca8'); } R(c, x + w - 6, j + 18, 1, 14, '#8a7a6a'); disc(c, x + w - 6, j + 33, 2, 2, '#8a7a6a'); }
  else if (estilo === 'floreira') { R(c, x - 4, j + h + 6, w + 8, 7, '#c86a48'); for (let i = 0; i < 8; i++) { const px = x + i * 8; disc(c, px, j + h + 4, 4, 3, '#4a9a58'); disc(c, px, j + h + 1, 2, 2, CORES[(i + s) % 6]); } }
  else if (estilo === 'laco') { for (let i = 0; i < h; i++) { const l = Math.round(16 - Math.sin(Math.min(1, i / (h * .62)) * Math.PI / 2) * 11 + Math.max(0, i - h * .62) / 3); R(c, x - 4, j - 4 + i, l, 1, pano); R(c, x + w + 4 - l, j - 4 + i, l, 1, pano); } [x - 4, x + w - 2].forEach(px => R(c, px, j + h * .6 - 4, 7, 3, '#f8d060')); R(c, x - 8, j - 8, w + 16, 4, SOM); }
}

// ----- no alto, pouca coisa: a parede continua e, no máximo, um detalhe do lugar -----
// y = meio do espaço livre abaixo da placa
function detalheDoAlto(c, tipo, id, s, a, y) {
  const d = desenhoDoLugar(id);
  if (tipo === 'casa') {
    if (s % 3 === 0) janelaDaCasa(c, id, s, y);
    else if (s % 3 === 1) { molduraAlta(c, 82, y - 10, 28, 22, s); molduraAlta(c, 130, y - 14, 24, 30, s + 1); }
    return;   // nas outras, só a parede
  }
  if (tipo === 'cozinha' || tipo === 'loja') { if (s % 4 === 3) return; tabua(c, 76, y + 10, 88); [0, 1, 2].forEach(i => desenha(c, d, 96 + i * 24, y + 1, s + i)); return; }
  if (tipo === 'palco') { const cor = ['#a82c3c', '#5a2c8a', '#1c4a8a'][s % 3]; for (let x = 0; x < W; x += 16) { R(c, x, a + 8, 16, 6, cor); disc(c, x + 8, a + 14, 8, 6, cor); } return; }
  if (tipo === 'fe') { const vy = y - 16; disc(c, 120, vy, 17, 14, SOM); disc(c, 120, vy, 14, 11, CORES[s % 6]); R(c, 103, vy, 34, 34, SOM); for (let k = 0; k < 30; k += 11) [0, 1].forEach(j => R(c, 106 + j * 14, vy + k, 13, 10, CORES[(k / 11 * 2 + j + s) % 6])); return; }
  if (tipo === 'piscina') { [[88, 0], [152, 2]].forEach(([x, i]) => { for (let k = 0; k < 6.283; k += .25) disc(c, x + Math.cos(k) * 11, y + Math.sin(k) * 11, 3, 3, Math.floor((k + .4) / .785) % 2 ? '#f8f8f8' : CORES[i]); }); return; }
  if (tipo === 'onibus') { R(c, 0, y, W, 3, '#c8ccd8'); for (let x = 30; x < W; x += 60) { R(c, x, y + 3, 2, 10, '#5a5a6a'); disc(c, x + 1, y + 17, 5, 5, '#f2c230'); } return; }
  if (tipo === 'festa') { bandeiraAlta(c, y - 8, s); return; }
  if (tipo === 'saude') { relogioParede(c, 120, y); return; }
  if (tipo === 'musica') { [92, 120, 148].forEach((x, i) => notaAlta(c, x, y + 4 + Math.round(Math.sin(T / 24 + i) * 3), CORES[(i + s) % 6])); return; }
  desenha(c, d, 120, y, s);   // oficina, escola, museu, quadra: um desenho só
}
// do teto até onde a cena começa (y de -EX a 0)
function paredeAlta(c, parede, topo, faixa = 0, id = _idDoLugar()) {
  const a = -EX, cor = _rgb(parede), s = semente(id), tipo = temaDoLugar(id);
  _vista = vistaDoLugar(id);
  R(c, 0, a, W, EX, cor);
  for (let x = 6; x < W; x += 16) R(c, x, a, 1, EX, _rgb(parede, .97));
  R(c, 0, a, W, 4, MAD); R(c, 0, a + 4, W, 1, SOM);
  if (EX >= 60) {
    const placa = EX >= 84 && placaDoLugar(c, id, a + 14), livre = a + (placa ? 40 : 18), meio = Math.round((livre - 22) / 2 + 2);
    if (-livre >= 58) detalheDoAlto(c, tipo, id, s, a, meio);
  }
  else if (EX >= 30) bandeiraAlta(c, a + 12, s);
  // a parede desce um pouco por cima da cena e vai sumindo, para não aparecer emenda
  if (faixa) R(c, 0, 0, W, faixa, cor);
  for (let i = 0; i < 10; i++) { c.globalAlpha = 1 - i / 10; R(c, 0, faixa + i, W, 1, cor); } c.globalAlpha = 1;
}
// ao ar livre: o céu na cor da cena, as pontas do que sobe, e um enfeite que muda de lugar para lugar
function ceuDoLugar(c, alto, id = _idDoLugar()) {
  const s = semente(id), noite = isNight();
  R(c, 0, -EX, W, EX, _rgb(alto.topo));
  alto.pontas.forEach(([x, w, cor]) => { const h = Math.min(EX - 8, Math.max(8, w)); for (let i = 0; i < h; i++) { const l = Math.max(1, Math.round(w * (1 - i / h))); R(c, x + (w - l) / 2, -i - 1, l, 1, _rgb(cor)); } R(c, x + w / 2, -h - 7, 1, 7, _rgb(cor, .8)); });
  ceuCheio(c, T);
  if (tempoAgora() === 'arcoiris' && !noite && _temArco !== T && EX >= 50) { c.save(); c.globalAlpha = .75 * estiada(); drawArcoIris(c, 120, 0, Math.min(112, EX - 14), 3); c.restore(); }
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
