// ===== A tela inteira: o alto é a própria parede da cena (lugar fechado) ou o céu (ao ar livre) =====
let _alto = { chave: '', parede: [232, 224, 212], topo: [200, 180, 160], faixa: 0, ceu: false, pontas: [] };
const _rgb = (v, k = 1) => 'rgb(' + v.map(x => Math.max(0, Math.min(255, Math.round(x * k)))).join(',') + ')';
const _luz = v => v[0] * .3 + v[1] * .59 + v[2] * .11;
const _perto = (d, i, v, t = 40) => Math.abs(d[i] - v[0]) + Math.abs(d[i + 1] - v[1]) + Math.abs(d[i + 2] - v[2]) < t;
const _maiorCor = (d, passo) => { const m = new Map(); for (let i = 0; i < d.length; i += 4 * passo) { const k = (d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | d[i + 2] >> 4, b = m.get(k) || [0, 0, 0, 0]; b[0]++; b[1] += d[i]; b[2] += d[i + 1]; b[3] += d[i + 2]; m.set(k, b); } const a = [...m.values()].sort((x, y) => y[0] - x[0])[0]; return [1, 2, 3].map(j => a[j] / a[0]); };
const _idDoLugar = () => mode === 'place' ? place.bg + (/^canto/.test(place.bg) && typeof canto !== 'undefined' && canto ? ':' + canto.tipo : '') : mode;

// a cor de base que a própria cena pintou (drawPlace anota); a moldura do alto é o que difere dela de ponta a ponta
let _paredeBase = null;
function corDaParede(c) {
  if (mode !== 'place' || !_paredeBase) return _maiorCor(c.getImageData(0, EX + 3, W, 48).data, 3);
  const base = [1, 3, 5].map(i => parseInt(_paredeBase.slice(i, i + 2), 16)), d = c.getImageData(0, EX, W, 48).data, perto = [];
  for (let i = 0; i < d.length; i += 4) if (_perto(d, i, base, 45)) perto.push(d[i], d[i + 1], d[i + 2], 255);
  return perto.length > 400 ? _maiorCor(perto, 1) : base;   // já com a luz da cena por cima
}
function molduraDoAlto(c, parede) {
  const d = c.getImageData(0, EX, W, 16).data; let fim = 0;
  for (let y = 0; y < 10; y++) { let n = 0; for (let x = 0; x < W; x++) if (!_perto(d, (y * W + x) * 4, parede, 14)) n++; if (n > W * .85) fim = y + 1; else break; }   // só a moldura, colada na beirada
  return fim;
}
function lerOAlto(c) {
  const chave = _idDoLugar() + '|' + (T >> 5);
  if (chave === _alto.chave) return _alto;
  const topo = c.getImageData(0, EX, W, 1).data, parede = corDaParede(c), ceuCor = _maiorCor(topo, 1), faixa = molduraDoAlto(c, parede);
  // o que sobe até a beirada (torre, mastro): vira uma ponta, em vez de um risco até o alto
  const pontas = []; let ini = -1;
  for (let x = 0; x <= W; x++) { const dif = x < W && !_perto(topo, x * 4, ceuCor, 36); if (dif && ini < 0) ini = x; else if (!dif && ini >= 0) { if (x - ini <= 60 && x - ini >= 2) pontas.push([ini, x - ini, [0, 1, 2].map(j => topo[(ini + ((x - ini) >> 1)) * 4 + j])]); ini = -1; } }
  _alto = { chave, parede, topo: ceuCor, faixa, pontas, ceu: ceuCor[2] > 190 && ceuCor[2] - ceuCor[0] > 30 };
  return _alto;
}

function paredeLisa(c, faixa = 0) {
  const cor = _rgb(_maiorCor(c.getImageData(0, EX + faixa, W, 3).data, 1));
  R(c, 0, -EX, W, EX + faixa, cor);
  for (let i = 0; i < 4; i++) { c.globalAlpha = 1 - (i + 1) / 5; R(c, 0, faixa + i, W, 1, cor); } c.globalAlpha = 1;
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
  if (EX < 40 || (mode === 'place' && !overlay)) return;
  const chave = mode + '|' + (overlay ? 'o' : '') + '|' + (T >> 4);
  if (chave !== _liso.chave) {
    const h = Math.max(8, EX - 20), d = c.getImageData(0, 0, W, h).data, cor = _maiorCor(d, 7); let n = 0, tot = 0;
    for (let i = 0; i < d.length; i += 4 * 7) { tot++; if (_perto(d, i, cor, 30)) n++; }
    _liso = { chave, cor: n / tot > .9 ? cor : null };
  }
  const cor = _liso.cor; if (!cor || fadeA > .6) return;
  const a = -EX, s = semente(mode + _idDoLugar()), claro = _luz(cor) > 110;
  if (claro && cor[2] - cor[0] > 30 && cor[2] > 190) { [[30, .3], [110, .55], [190, .2], [70, .75]].forEach(([x, f], i) => { const xx = (x + (T >> 3) * (i % 2 ? 1 : 2)) % 270 - 15, y = a + EX * f; disc(c, xx, y, 14, 6, '#ffffff'); disc(c, xx + 12, y + 2, 11, 5, '#ffffff'); disc(c, xx - 10, y + 3, 9, 4, '#ffffff'); }); return; }
  if (!claro) for (let i = 0; i < 30; i++) if ((T + i * 23) % 110 < 88) R(c, Math.abs(Math.sin(i * 91.7)) * (W - 4) + 2, a + 8 + Math.abs(Math.sin(i * 47.3)) * (EX - 16), 1, 1, '#fff8c0');
}
