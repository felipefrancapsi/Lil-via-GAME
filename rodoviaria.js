'use strict';
// ===== Ônibus, rodoviárias, pontos, lixo, bichos de rua e a noite com faróis =====
const EMPRESAS = { alf: ['ALFETUR', '#009241', '#ffffff'], sc: ['SANTA CRUZ', '#d8202c', '#ffffff'], gar: ['GARDÊNIA', '#7a1f38', '#f4e8d8'], com: ['COMETA', '#24508c', '#d8dce4'],
  // o ônibus de cada cidade
  floramar: ['FLORAMAR', '#2a62b8', '#ffffff'], planalto: ['PLANALTO', '#e0701c', '#ffffff'], real: ['REAL', '#8a2a8a', '#ffffff'], mov: ['MOV', '#1f8a4a', '#d8dce4'],
  sorriso: ['SORRISO', '#f0b418', '#24243a'], autotrans: ['AUTOTRANS', '#c0303a', '#ffffff'], sptrans: ['SPTRANS', '#c8202c', '#ffffff'], circular: ['CIRCULAR', '#2a9a9a', '#ffffff'] };
const MUNICIPAL = { 'ALFENAS': ['alf'], 'POÇOS DE CALDAS': ['floramar'], 'POUSO ALEGRE': ['planalto'], 'VARGINHA': ['real'], 'FRANCA': ['mov'], 'UBERLÂNDIA': ['sorriso', 'autotrans'], 'SÃO PAULO': ['sptrans'], 'PARAGUAÇU': ['circular'], 'OLÍMPIA': ['circular'] };

// ---------- o ônibus com o nome da empresa (indo para a direita quando s > 0) ----------
function onibusDeLado(c, x, y, s, emp) {   // (x, y) = meio, no chão
  const [nome, cor, faixa] = EMPRESAS[emp], J = '#bfe4f8', O = '#24243a';
  disc(c, x, y + 1, 30, 2, 'rgba(0,0,0,.2)'); R(c, x - 29, y - 23, 58, 21, O); R(c, x - 28, y - 22, 56, 19, cor);
  for (let a = -25; a < 18; a += 8) R(c, x + (s > 0 ? a : -a - 6), y - 20, 6, 6, J);
  R(c, s > 0 ? x + 22 : x - 27, y - 20, 5, 11, J); R(c, x - 28, y - 13, 56, 9, faixa === '#ffffff' ? cor : faixa); if (emp === 'alf') R(c, x - 28, y - 5, 56, 2, '#ffffff');
  Font.draw(c, nome, x - (Font.width(nome) >> 1), y - 12, faixa === '#ffffff' ? faixa : cor);
  [-19, 18].forEach(a => { R(c, x + a - 4, y - 5, 9, 7, O); R(c, x + a - 1, y - 3, 3, 3, '#c8c8d4'); });
  R(c, s > 0 ? x + 27 : x - 29, y - 8, 2, 3, '#fff6a0'); R(c, s > 0 ? x - 29 : x + 27, y - 8, 2, 3, '#e83838');
}
const _veiculoAntesDoOnibus = veiculo;
veiculo = function (c, q) {
  if (q.tipo === 'lixo') return caminhaoDeLixo(c, q);
  if (q.tipo !== 'onibus' || !q.emp) return _veiculoAntesDoOnibus(c, q);
  if (!q.vert) return onibusDeLado(c, Math.round(q.p), q.fixo + 6, q.sentido, q.emp);
  _veiculoAntesDoOnibus(c, Object.assign({}, q, { cor: EMPRESAS[q.emp][1] })); R(c, q.fixo - 2, Math.round(q.p) - 12, 5, 24, EMPRESAS[q.emp][2]);
};
function caminhaoDeLixo(c, q) {
  const O = '#24243a', J = '#bfe4f8', s = q.sentido, len = q.len, x = Math.round(q.p), y = q.fixo + 6;
  if (q.vert) { _veiculoAntesDoOnibus(c, Object.assign({}, q, { tipo: 'caminhao', cor: '#e8862a' })); return; }
  c.save(); c.translate(x, y); if (s < 0) c.scale(-1, 1); const e = -(len >> 1);
  disc(c, 0, 1, len >> 1, 2, 'rgba(0,0,0,.2)'); R(c, e, -21, 26, 18, O); R(c, e + 1, -20, 24, 16, '#3a9a58'); for (let i = 4; i < 24; i += 6) R(c, e + i, -20, 2, 16, '#2a7a44'); R(c, e - 2, -14, 4, 11, '#5a6270');
  R(c, e + 26, -15, 12, 12, O); R(c, e + 27, -14, 10, 10, '#e8862a'); R(c, e + 31, -13, 5, 5, J); R(c, e + 29, -18, 4, 3, (T >> 4) % 2 ? '#ffd840' : '#a87818');
  [6, 16, len - 6].forEach(a => { R(c, e + a - 3, -4, 7, 6, O); R(c, e + a - 1, -2, 3, 2, '#c8c8d4'); }); R(c, e + len - 2, -7, 2, 3, '#fff6a0'); c.restore();
}

// ---------- pontos de ônibus, lixeiras e quem roda por ali ----------
let _mob = null;
function mobiliario() {
  if (_mob) return _mob;
  const L = transito(), pontos = [], lixeiras = [], bichos = [];
  const cidades = ['ALFENAS'].concat(TOWN.areas.map(a => a[0]));
  const livre = (r, x) => TOWN.ruas.every(([t, a, b]) => r < a || r > b || Math.abs(x - (t * 16 + 16)) > 70);
  const achar = (t, quer) => { for (let d = 0; d < (t.ate - t.de) / 2; d += 12) for (const x of [quer + d, quer - d]) if (x > t.de + 40 && x < t.ate - 40 && livre(t.r, x)) return x; return null; };
  const novo = (t, sentido, tipo, dados) => {
    const fixo = meioAv(t.r) + 6 * sentido, q = Object.assign({ cidade: t.cidade, pedaco: t.cidade, vert: false, fixo, de: t.de, ate: t.ate, sentido, tipo, len: TAM[tipo] || 38, v: .45, cor: ONIBUS_DA_CIDADE[t.cidade], cruzos: t.cruzos, entrega: null }, dados);
    for (let p = t.de + 30; p < t.ate - 40; p += 37) { q.p = p; if (temVaga(false, fixo, p, q)) { q.casa = { vert: false, fixo, de: t.de, ate: t.ate, sentido, cruzos: t.cruzos, n: sentido > 0 ? 1 : 0 }; L.push(q); return; } }
  };
  cidades.forEach((nome, n) => {
    const T_ = _trechos.filter(t => t.cidade === nome).sort((a, b) => a.r - b.r); if (!T_.length) return;
    const dois = nome === 'ALFENAS' ? [T_[1] || T_[0], T_[3] || T_[0]] : [T_[0], T_[1] || T_[0]];
    dois.forEach((t, i) => {
      const sentido = i ? -1 : 1, x = achar(t, t.de + (t.ate - t.de) * (i ? .65 : .35)); if (x === null) return;
      const emp = i && nome !== 'ALFENAS' ? ['sc', 'gar', 'com'][n % 3] : (MUNICIPAL[nome] || ['circular'])[0];
      pontos.push({ x, r: t.r, sentido, fixo: meioAv(t.r) + 6 * sentido, y: meioAv(t.r) + (sentido > 0 ? 22 : -15), saiu: -999 });
      novo(t, sentido, 'onibus', { emp });
      if (nome === 'ALFENAS' && !i) novo(t, -sentido, 'onibus', { emp: 'sc' });
      if (nome === 'ALFENAS' && i) novo(t, -sentido, 'onibus', { emp: 'gar' });
      [-150, 130].forEach(d => { const lx = achar(t, x + d); if (lx !== null && Math.abs(lx - x) > 30) lixeiras.push({ x: lx, r: t.r, sentido, fixo: meioAv(t.r) + 6 * sentido, y: meioAv(t.r) + (sentido > 0 ? 23 : -16), cor: ['#3a9a58', '#3a6ad0', '#d8403a', '#f2c230'][lixeiras.length % 4] }); });
    });
    novo(dois[0], 1, 'lixo', {});
    for (let i = 0; i < 5; i++) { const t = T_[i % T_.length], a = t.de + 60 + ((n * 197 + i * 311) % Math.max(80, t.ate - t.de - 180));
      bichos.push({ gato: i > 2, a, larg: 60 + (i * 37) % 70, y: meioAv(t.r) + (i % 2 ? -27 : 31), x0: i * 71, v: (i % 2 ? 1 : -1) * (.18 + i * .02), cor: (i > 2 ? ['#e8a040', '#3a3a46', '#d8d4cc'] : ['#a8743a', '#e8dcc0', '#2e2a2a', '#c87838'])[(n + i) % (i > 2 ? 3 : 4)] }); }
  });
  return _mob = { pontos, lixeiras, bichos };
}
const _transitoAntesDoOnibus = transito; let _comEmpresa = false;
transito = function () {   // em Alfenas, o ônibus da cidade é o da Alfetur
  const L = _transitoAntesDoOnibus(); if (!_comEmpresa && L.length) { _comEmpresa = true; L.forEach(q => { if (q.tipo !== 'onibus' || q.emp) return; const m = MUNICIPAL[q.cidade]; if (m) q.emp = m[(q.sentido > 0 ? 1 : 0) % m.length]; }); } return L;
};
const _andarAntesDoOnibus = andarTransito;
andarTransito = function () {
  const M = mobiliario(), parados = [];
  transito().forEach(q => {
    if (q.vert) return;
    const lista = q.tipo === 'onibus' ? M.pontos : q.tipo === 'lixo' ? M.lixeiras : null; if (!lista) return;
    if (q.espera > 0) { q.espera--; if (!q.espera && q.tipo === 'onibus' && q.parada) q.parada.saiu = T; parados.push([q, q.p]); return; }
    const s = lista.find(s => s.fixo === q.fixo && s !== q.parada && (q.p - s.x) * q.sentido >= 0 && (q.p - s.x) * q.sentido < 3);
    if (s) { q.parada = s; q.espera = q.tipo === 'onibus' ? 210 : 100; parados.push([q, q.p]); }
  });
  _andarAntesDoOnibus(); parados.forEach(([q, p]) => { if (!q.re) q.p = p; });
};
const passageiro = (n, y, extra) => Object.assign({ jeito: ['adulto', 'jovem', 'idoso', 'crianca', 'adulto'][n % 5], pele: PELES[(n * 5) % PELES.length], cab: CABELOS[(n * 3) % CABELOS.length], penteado: PENTEADOS[n % PENTEADOS.length], cam: ['#e8505a', '#4a86d0', '#48a868', '#f8c838', '#a870e0'][n % 5], calca: ['#3a3a52', '#4a6aa8', '#7a5a3a'][n % 3], saia: n % 4 === 1, oculos: false, meia: 3, a: 0, y, larg: 100, v: 1, x0: 0 }, extra);
function desenharPonto(c, s, n) {
  const x = Math.round(s.x), y = s.y;
  R(c, x - 22, y - 22, 2, 22, '#5a6270'); R(c, x + 12, y - 22, 2, 22, '#5a6270'); R(c, x - 25, y - 26, 42, 5, '#24243a'); R(c, x - 24, y - 25, 40, 3, '#2a8a5a'); R(c, x - 20, y - 7, 30, 3, '#a87848');
  R(c, x + 18, y - 24, 2, 24, '#5a6270'); R(c, x + 14, y - 34, 11, 11, '#24243a'); R(c, x + 15, y - 33, 9, 9, '#1c5ab8'); R(c, x + 17, y - 31, 5, 4, '#ffffff'); R(c, x + 17, y - 27, 1, 2, '#ffffff'); R(c, x + 21, y - 27, 1, 2, '#ffffff');
  const onibus = transito().find(q => q.parada === s && q.espera > 0), e = onibus ? 210 - onibus.espera : 0;
  if (onibus) {
    const porta = onibus.p + onibus.sentido * 18;
    [0, 1].forEach(i => { const f = (e - 10 - i * 30) / 80; if (f > 0 && f < 1) pessoinha(c, passageiro(n * 3 + i + 2, y, { v: -onibus.sentido }), Math.round(porta - onibus.sentido * f * f * 60), Math.round(s.fixo + (y - s.fixo) * Math.min(1, f * 2))); });
    [0, 1, 2].forEach(i => { const f = (e - 80 - i * 30) / 50, x0 = x - 14 + i * 11; if (f >= 1) return; const k = Math.max(0, f); pessoinha(c, passageiro(n * 7 + i, y, { v: porta > x0 ? 1 : -1 }), Math.round(x0 + (porta - x0) * k), Math.round(y + (s.fixo - y) * k * k)); });
  } else if (T - s.saiu > 260) [0, 1, 2].forEach(i => pessoinha(c, passageiro(n * 7 + i, y, { v: s.sentido > 0 ? -1 : 1 }), x - 14 + i * 11, y));
}
function desenharLixeira(c, s) {
  const x = Math.round(s.x), y = s.y; R(c, x - 5, y - 11, 10, 11, '#24243a'); R(c, x - 4, y - 10, 8, 9, s.cor); R(c, x - 6, y - 13, 12, 3, '#24243a'); R(c, x - 5, y - 12, 10, 1, s.cor); R(c, x - 2, y - 8, 4, 4, '#ffffff'); R(c, x - 1, y - 7, 2, 2, s.cor);
  const g = genteDaRua().find(g => Math.abs(xDaPessoa(g) - x) < 14 && Math.abs(yDaPessoa(g) - y) < 6);
  if (g) { const f = 1 - Math.abs(xDaPessoa(g) - x) / 14, px = xDaPessoa(g) + (x - xDaPessoa(g)) * f; R(c, px - 1, y - 12 - Math.sin(f * 3.14) * 9, 3, 3, '#f4f4f8'); }
  const q = transito().find(q => q.tipo === 'lixo' && q.parada === s && q.espera > 0);
  if (q) { const f = Math.sin((100 - q.espera) / 100 * Math.PI), gy = Math.round(s.fixo + (y - s.fixo) * f), gx = Math.round(q.p - q.sentido * 20 + (x - q.p + q.sentido * 20) * f);
    pessoinha(c, passageiro(3, gy, { cam: '#f8861a', calca: '#f8861a', cab: '#2a1a14', saia: false }), gx, gy); disc(c, gx - 6, gy - 8, 4, 4, '#24243a'); }
}
function desenharBicho(c, b) {
  const m = ((b.x0 + T * Math.abs(b.v)) % (2 * b.larg)), ida = m < b.larg, senta = b.gato && ((T + b.x0 * 3) % 700) < 260, x = Math.round(b.a + (ida ? m : 2 * b.larg - m)), d = ida === b.v > 0 ? 1 : -1, y = b.y, p = (T >> 3) & 1, O = '#24243a';
  disc(c, x, y, 6, 2, 'rgba(0,0,0,.18)');
  if (b.gato) {
    if (senta) { R(c, x - 2, y - 7, 5, 7, b.cor); R(c, x - 2 + d, y - 11, 5, 5, b.cor); R(c, x - 2 + d, y - 13, 1, 2, b.cor); R(c, x + 2 + d, y - 13, 1, 2, b.cor); R(c, x + d * 2, y - 9, 1, 1, O); R(c, x - d * 4, y - 2, 4, 1, b.cor); return; }
    R(c, x - 4, y - 6, 8, 4, b.cor); R(c, x - 3 + p, y - 2, 1, 2, b.cor); R(c, x + 2 - p, y - 2, 1, 2, b.cor); const h = x + d * 5; R(c, h - 2, y - 9, 5, 5, b.cor); R(c, h - 2, y - 11, 1, 2, b.cor); R(c, h + 2, y - 11, 1, 2, b.cor); R(c, h + d, y - 7, 1, 1, O); R(c, x - d * 6, y - 11, 1, 7, b.cor); return;
  }
  R(c, x - 6, y - 8, 12, 5, b.cor); [-5, -2, 2, 4].forEach((a, i) => R(c, x + a, y - 3, 2, 3 - ((i + p) & 1), b.cor)); const h = x + d * 7; R(c, h - 3, y - 13, 7, 7, b.cor); R(c, h - 3 + (d > 0 ? 0 : 5), y - 12, 2, 5, '#6a4426'); R(c, h + d, y - 11, 1, 1, O); R(c, h + d * 3, y - 9, 2, 2, O); R(c, x - d * 7, y - 11 - p, 1, 4, b.cor);
}
const vale = (x, y, left, top) => x > left - 60 && x < left + 300 && y > top - 60 && y < top + EX + 180;
// de noite: tudo escurece, os carros acendem os faróis e os postes clareiam a calçada
function feixe(c, x, y, dx, dy) {
  c.fillStyle = 'rgba(255,236,150,.20)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx * 34 - dy * 12, y + dy * 34 - dx * 12); c.lineTo(x + dx * 34 + dy * 12, y + dy * 34 + dx * 12); c.closePath(); c.fill();
  disc(c, x, y, 2, 2, '#fffbe0');
}
function noiteNaCidade(c, left, top) {
  R(c, left - 8, top - 8, W + 16, EX + 128, 'rgba(8,12,48,.46)');
  transito().forEach(q => {
    const x = q.vert ? q.fixo : q.p, y = q.vert ? q.p : q.fixo; if (!vale(x, y, left, top)) return; const m = q.sentido * q.len / 2;
    if (q.vert) { [-4, 4].forEach(a => { feixe(c, x + a, y + m, 0, q.sentido); disc(c, x + a, y - m, 2, 1, '#ff4040'); }); }
    else { feixe(c, x + m, y + 1, q.sentido, 0); disc(c, x - m, y + 1, 2, 2, '#ff4040'); }
  });
  const v = viagem.car, px = Math.round(v.x + (viagem.ox || 0)), py = Math.round(v.y + (viagem.oy || 0)), d = { lado: [1, 0], volta: [-1, 0], baixo: [0, 1], cima: [0, -1] }[v.s] || [1, 0];
  feixe(c, px + d[0] * 14, py + d[1] * 14 - 4, d[0], d[1]); disc(c, px - d[0] * 13, py - d[1] * 13 - 4, 2, 2, '#ff4040');
  TOWN.avenidas.forEach(([a, b], r) => { const y = meioAv(r) + 20; if (y < top - 40 || y > top + EX + 180) return; for (let x = a * 16 + 40; x < b * 16; x += 118) if (x > left - 30 && x < left + 270 && !TOWN.ruas.some(([t]) => x > t * 16 - 22 && x < t * 16 + 42)) { disc(c, x, y - 24, 12, 10, 'rgba(255,230,140,.16)'); disc(c, x, y - 24, 3, 3, '#fff2b0'); } });
}
const _ruaVivaAntesDoOnibus = drawRuaViva;
drawRuaViva = function (c, left, top, frente = false) {
  _ruaVivaAntesDoOnibus(c, left, top, frente);
  const M = mobiliario();
  if (!frente) {
    M.lixeiras.forEach(s => { if (vale(s.x, s.y, left, top)) desenharLixeira(c, s); });
    M.pontos.forEach((s, i) => { if (vale(s.x, s.y, left, top)) desenharPonto(c, s, i); });
    M.bichos.forEach(b => { if (vale(b.a + b.larg / 2, b.y, left, top)) desenharBicho(c, b); });
  } else if (isNight() && viagem && viagem.car) noiteNaCidade(c, left, top);
};
// na estrada, os ônibus de viagem passam na outra pista
function onibusDeCima(c, x, y, d, emp) {   // (x, y) = meio; d: 1 descendo, -1 subindo
  const [, cor, faixa] = EMPRESAS[emp], O = '#24243a', J = '#bfe4f8';
  [-18, 12].forEach(a => { R(c, x - 13, y + a, 3, 9, O); R(c, x + 11, y + a, 3, 9, O); }); R(c, x - 11, y - 28, 23, 56, O); R(c, x - 10, y - 27, 21, 54, cor); R(c, x - 5, y - 20, 11, 40, faixa); R(c, x - 2, y - 14, 5, 12, '#9aa2b2');
  R(c, x - 9, d > 0 ? y + 18 : y - 26, 19, 8, J); for (let j = -14; j < 14; j += 8) { R(c, x - 10, y + j, 2, 5, J); R(c, x + 9, y + j, 2, 5, J); }
  [-8, 5].forEach(a => { R(c, x + a, d > 0 ? y + 27 : y - 28, 4, 2, '#fff6a0'); R(c, x + a, d > 0 ? y - 28 : y + 27, 4, 2, '#e83838'); });
}
const onibusNaEstrada = v => [0, 1].map(i => {
  const volta = 620, passo = v.d + T * 1.4 + i * 310, n = Math.floor(passo / volta), off = 260 - (passo - n * volta), w = v.d + off;
  return { w, y: yDoCarro(v) + (v.sobe ? -off : off) - 20, x: xDaRua(w) + (v.sobe ? -15 : 15), d: v.sobe ? 1 : -1, emp: ['sc', 'gar', 'com'][Math.abs(n + i) % 3] };
}).filter(b => b.y > -EX + 55 && b.y < 84 && !v.coisas.some(q => q.tipo === 'caminhao' && Math.abs(q.w - b.w) < 90));
const _estradaAntesDoFarol = drawEstrada;
drawEstrada = function (c) {
  _estradaAntesDoFarol(c);
  const v = viagem, passando = onibusNaEstrada(v); passando.forEach(b => onibusDeCima(c, b.x, Math.round(b.y), b.d, b.emp));
  if (!isNight()) return;
  const base = yDoCarro(v), cx = xDaRua(v.d) + (v.sobe ? 15 : -15), d = v.sobe ? -1 : 1;
  c.save(); c.beginPath(); c.rect(0, -EX + 30, W, EX + 82); c.clip(); passando.forEach(b => [-6, 6].forEach(a => feixe(c, b.x + a, b.y + b.d * 28, 0, b.d))); [-7, 7].forEach(a => { feixe(c, cx + a, base - 16 + d * 16, 0, d); disc(c, cx + a, base - 16 - d * 16, 2, 2, '#ff4040'); }); c.restore();
};

// no mapa da região, os ônibus vão e voltam pelas estradas
const _regiaoAntesDoOnibus = drawRegiao;
drawRegiao = function (c) {
  _regiaoAntesDoOnibus(c);
  Object.keys(ROTAS).forEach((i, n) => { const e = trechoRegiao(ROTAS[i][ROTAS[i].length - 2], +i); if (n % 2 || e.length < 8) return; const m = (Math.floor(T / 3) + n * 23) % (2 * e.length), [x, y] = e[m < e.length ? m : 2 * e.length - 1 - m];
    const X = Math.round(x), Y = Math.round(y); R(c, X - 6, Y - 5, 13, 8, '#24243a'); R(c, X - 5, Y - 4, 11, 5, EMPRESAS[['sc', 'gar', 'com'][n % 3]][1]); for (let a = -4; a < 5; a += 3) R(c, X + a, Y - 3, 2, 2, '#bfe4f8'); R(c, X - 4, Y + 2, 2, 2, '#24243a'); R(c, X + 3, Y + 2, 2, 2, '#24243a'); });
};

// ---------- as rodoviárias, o terminal dos ônibus da cidade e o aterro ----------
const ceuDaqui = c => R(c, 0, 0, 240, 60, isNight() ? '#2a2c5a' : '#bfe6fa');
const letreiroRodo = (c, s, y, cor) => { const w = Font.width(s) + 10; R(c, 119 - (w >> 1), y, w + 2, 13, '#24243a'); R(c, 120 - (w >> 1), y + 1, w, 11, cor); Font.draw(c, s, 120 - (Font.width(s) >> 1), y + 3, '#ffffff'); };
const plataforma = (c, emps, t) => {
  R(c, 0, 60, 240, 52, '#6a6e7a'); for (let x = 10; x < 240; x += 40) R(c, x, 74, 22, 2, '#f8d95e');
  emps.forEach((e, i) => { c.save(); c.translate(i ? 178 : 62, 80); c.scale(1.7, 1.7); onibusDeLado(c, 0, 0, i ? -1 : 1, e); c.restore(); });
  R(c, 0, 84, 240, 28, '#d8d0c0'); R(c, 0, 84, 240, 3, '#f2c230'); for (let x = 0; x < 240; x += 24) R(c, x, 87, 1, 25, '#c4bcac');
  R(c, 226, 92, 9, 13, '#24243a'); R(c, 227, 93, 7, 11, '#3a9a58'); R(c, 225, 90, 11, 3, '#24243a');
};
const cenaRodoviaria = (nome, emps) => (c, t) => {
  ceuDaqui(c); R(c, 10, 22, 220, 40, '#f0e8d8'); for (let x = 18; x < 220; x += 25) { R(c, x, 36, 16, 20, isNight() ? '#f8e08a' : '#7ab0d0'); R(c, x + 7, 36, 2, 20, '#f0e8d8'); }
  R(c, 4, 18, 232, 7, '#b8442e'); R(c, 4, 25, 232, 2, '#8a2e1e'); letreiroRodo(c, 'RODOVIÁRIA DE ' + nome, 3, '#2a5aa8'); plataforma(c, emps, t);
};
const cenaTiete = (c, t) => {   // o telhado comprido de cúpulas do Tietê
  ceuDaqui(c); for (let i = 0; i < 6; i++) { disc(c, 20 + i * 40, 30, 22, 12, '#24243a'); disc(c, 20 + i * 40, 31, 21, 11, i % 2 ? '#d8d8dc' : '#c4c4cc'); }
  R(c, 0, 31, 240, 31, '#a8a4a0'); R(c, 0, 31, 240, 9, '#8a8884'); for (let x = 6; x < 240; x += 18) R(c, x, 44, 11, 18, isNight() ? '#f8e08a' : '#5a7a92'); letreiroRodo(c, 'TERMINAL RODOVIÁRIO TIETÊ', 3, '#2a5aa8'); plataforma(c, ['com', 'sc'], t);
};
const cenaTerminalUrbano = (titulo, emps) => (c, t) => {   // o portal branco com o letreiro verde e a palmeira
  ceuDaqui(c); R(c, 16, 20, 150, 42, '#f4f4f0'); R(c, 16, 20, 150, 3, '#c8c8c4'); for (let x = 24; x < 160; x += 22) { R(c, x, 40, 14, 22, '#5a7a8a'); R(c, x + 6, 40, 2, 22, '#f4f4f0'); }
  ['TERMINAL DE EMBARQUE', 'E DESEMBARQUE URBANO'].forEach((s, i) => Font.draw(c, s, 91 - (Font.width(s) >> 1), 24 + i * 8, '#1a7a3a'));
  coqueiroATC(c, 196, 62, 38); R(c, 170, 46, 66, 4, '#8a94a4'); [174, 230].forEach(x => R(c, x, 50, 2, 12, '#8a94a4')); letreiroRodo(c, titulo, 3, '#009241'); plataforma(c, emps, t);
};
const cenaAterro = (c, t) => {
  ceuDaqui(c); for (let x = -10; x < 250; x += 46) { disc(c, x, 52, 34, 16, '#5a9a5a'); }
  R(c, 0, 58, 240, 54, '#b8845a'); [[60, 78, 52, 18], [150, 72, 40, 14], [206, 84, 34, 12]].forEach(([x, y, w, h]) => { disc(c, x, y, w, h, '#8a6a4a'); disc(c, x, y - 4, w - 8, h - 6, '#9a7a58'); for (let i = 0; i < 16; i++) R(c, x - w + 10 + (i * 23) % (2 * w - 22), y - 8 + (i * 7) % 12, 3, 2, ['#f4f4f8', '#3a6ad0', '#d8403a', '#3a9a58', '#f2c230'][i % 5]); });
  for (let i = 0; i < 4; i++) { const x = (t * (.4 + i * .1) + i * 63) % 260 - 10, y = 16 + i * 8 + Math.sin(t / 20 + i) * 3; R(c, x - 3, y, 3, 1, '#24243a'); R(c, x, y + 1, 1, 1, '#24243a'); R(c, x + 1, y, 3, 1, '#24243a'); }
  c.save(); c.translate(120, 98); c.scale(1.5, 1.5); caminhaoDeLixo(c, { p: 0, fixo: -6, sentido: 1, len: 38, vert: false }); c.restore();
  letreiroRodo(c, 'ATERRO SANITÁRIO', 3, '#5a6a2a');
};
const usados = [];
function tomarLote(ordem) {   // troca uma casa de enfeite por um lugar de verdade
  const v = TOWN.vizinhas.filter(q => !usados.includes(q)).sort(ordem)[0]; if (!v) return null;
  usados.push(v); TOWN.vizinhas.splice(TOWN.vizinhas.indexOf(v), 1); return v;
}
function loteVago(x0, x1, filas, s1, m = 7) {   // onde não há casa de enfeite: um canto sem nada construído
  const feitos = TOWN.doors.concat(TOWN.pontos).map(d => [d.x - 1, d.y - 1]).concat(TOWN.lojinhas.map(l => [l[2], l[3]]), TOWN.vizinhas.map(v => [v[0], v[1]]), TOWN.prefeituras.flatMap(q => [[q[1] - 2, q[2]], [q[1] + 2, q[2]]]));
  const vago = (x, y) => !feitos.some(([a, b]) => Math.abs(b - y) < 5 && x < a + m && x + m > a) && !TOWN.ruas.some(([u, a, b]) => y >= a * FILA - 2 && y <= b * FILA + 6 && x + 3 > u - 1 && x < u + 3);
  const todos = []; for (const r of filas) for (let x = x0 + 1; x + 4 <= x1; x++) if (vago(x, r * FILA + 2)) todos.push([x, r * FILA + 2]);
  const v = todos.sort((a, b) => Math.abs(a[0] - s1 + 6) - Math.abs(b[0] - s1 + 6))[0]; if (!v) return m > 4 ? loteVago(x0, x1, filas, s1, m - 1) : null;
  TOWN.arvores = TOWN.arvores.filter(([x, y]) => !(x >= v[0] - 1 && x <= v[0] + 4 && y >= v[1] - 2 && y <= v[1] + 2));
  return v;
}
const LIXO_NA_LIXEIRA = ['Jogar o lixo na lixeira', 'Ela segurou o papelzinho com as duas mãos, andou até a lixeira e... acertou! Todo mundo bateu palma.', 'S'];
const ACOES_DA_RODOVIARIA = [['Ver os ônibus', 'Passou um, passou outro. Para cada ônibus ela dava tchau, e o motorista respondia com a buzina.', 'B'], ['Comprar passagem', 'A Mamaleca pediu duas passagens e meia. A meia era ela, e não gostou da conta.', 'C'], ['Pão de queijo', 'Pão de queijo de rodoviária, quentinho. Ela cheirou e lambeu os dedinhos.', 'F', 'f'], LIXO_NA_LIXEIRA];
const ACOES_DO_ATERRO = [['Ver o caminhão', 'O caminhão levantou a caçamba devagarinho. Ela abriu a boca e não fechou mais.', 'S'], ['Aprender a separar', 'Papel no azul, vidro no verde, plástico no vermelho, lata no amarelo. Ela pôs o sapato no azul.', 'S'], ['Dar tchau aos garis', 'Os garis deram tchau de volta e buzinaram. Novos melhores amigos.', 'C']];
function criarParada(id, lote, nome, placaDele, cena, mini, acoes, fala) {
  if (!lote) return;
  noMapaComercio(id, lote[0], lote[1], 0, placaDele, mini); NOMES_CURTOS[id] = placaDele.replace('\n', ' '); PLACE_NAMES[id] = nome; CENAS[id] = cena;
  const q = cidadeDe(id); VIAGEM[id] = q ? q[8] || 15 : 15;
  CAR_DEST[id] = [['PAPALECO', 'Vamos lá! Vidro aberto para ver tudo passando.'], ['MAMALECA', 'Olha pela janela, filha.']]; CAR_VOLTA[id] = [['MAMALECA', 'Voltando com a cabeça cheia de buzinas.'], ['PAPALECO', 'Bi-bi! Só o meu.']]; CAR_CHEGADA[id] = 'Chegamos! Olha, filha!';
  PLACES[id] = async function () {
    place.actors = [actor('papaleco', 22), actor('mamaleca', 66)]; place.lx = 200; await say(fala, { who: 'PAPALECO' });
    for (; ;) {
      const L = daIdade(acoes), ajuda = socorro(), n = ajuda.length, r = await choose(ajuda.map(a => a[0]).concat(L.map(a => a[0]), 'Tirar foto', 'Ir embora'), { cols: 2, prompt: avisoSocorro(ajuda) || nome }), k = r - n;
      if (r >= 0 && r < n) { await ajuda[r][1](); continue; }
      if (r >= 0 && k < L.length) await fazerAcao({ who: 'MAMALECA', t: placaDele.replace('\n', ' '), semExtras: true }, L[k]);
      else if (r >= 0 && k === L.length) { await tirarFoto(); await flushAch(); await conferirDesejo(); }
      else break;
    }
    place.lx = 190;
  };
}
const miniRodoviaria = (c, x, y) => { R(c, x - 2, y + 10, 52, 5, '#b8442e'); R(c, x, y + 15, 48, 17, '#f0e8d8'); for (let i = 4; i < 44; i += 10) R(c, x + i, y + 19, 6, 9, '#7ab0d0'); c.save(); c.translate(x + 22, y + 33); c.scale(.6, .6); onibusDeLado(c, 0, 0, 1, 'sc'); c.restore(); };
const miniUrbano = (c, x, y) => { R(c, x - 2, y + 9, 52, 23, '#f4f4f0'); R(c, x + 2, y + 13, 44, 3, '#1a7a3a'); for (let i = 4; i < 44; i += 10) R(c, x + i, y + 20, 6, 12, '#5a7a8a'); c.save(); c.translate(x + 22, y + 34); c.scale(.6, .6); onibusDeLado(c, 0, 0, 1, 'alf'); c.restore(); };
const miniTiete = (c, x, y) => { for (let i = 0; i < 3; i++) disc(c, x + 8 + i * 16, y + 14, 9, 6, i % 2 ? '#d8d8dc' : '#c4c4cc'); R(c, x - 1, y + 14, 50, 18, '#a8a4a0'); for (let i = 3; i < 46; i += 8) R(c, x + i, y + 20, 5, 10, '#5a7a92'); };
const miniAterro = (c, x, y) => { disc(c, x + 16, y + 28, 20, 9, '#8a6a4a'); disc(c, x + 38, y + 30, 13, 7, '#9a7a58'); for (let i = 0; i < 12; i++) R(c, x + 2 + (i * 19) % 44, y + 24 + (i * 5) % 9, 3, 2, ['#f4f4f8', '#3a6ad0', '#d8403a', '#3a9a58'][i % 4]); };
(function abrirParadas() {
  const dist = (v, x, y) => Math.hypot(v[0] - x, (v[1] - y) * 2), deAlfenas = v => v[0] < TOWN.fim && v[1] < FILA * TOWN.filas;
  const perto = (x, y) => (a, b) => (deAlfenas(b) - deAlfenas(a)) || dist(a, x, y) - dist(b, x, y);
  criarParada('terminal_urbano', tomarLote(perto(53, 20)), 'Terminal dos ônibus da cidade (Alfenas)', 'TERMINAL\nURBANO', cenaTerminalUrbano('ALFETUR - CENTRO', ['alf', 'alf']), miniUrbano, ACOES_DA_RODOVIARIA, 'O terminal da Alfetur, pertinho da prefeitura. Daqui sai ônibus para a cidade toda!');
  criarParada('rodo_alfenas', tomarLote(perto(118, 2)), 'Rodoviária de Alfenas', 'RODOVIÁRIA', cenaRodoviaria('ALFENAS', ['sc', 'gar']), miniRodoviaria, ACOES_DA_RODOVIARIA, 'A rodoviária! É aqui que chegam os ônibus de viagem.');
  criarParada('aterro', tomarLote(perto(0, 53)), 'Aterro sanitário de Alfenas', 'ATERRO\nSANITÁRIO', cenaAterro, miniAterro, ACOES_DO_ATERRO, 'Longe da cidade fica o aterro. É para cá que o caminhão traz o lixo de todo mundo.');
  const naCidade = (cidade, canto) => {
    const q = TOWN.pedacos.find(p => p[0] === cidade); if (!q) return null;
    const [, x0, x1, r0, r1, s1] = q, dentro = v => v[0] >= x0 && v[0] < x1 && v[1] >= r0 * FILA && v[1] < (r1 + 1) * FILA;
    const alvo = canto ? x0 + 2 : s1 - 4, linha = (canto ? r1 : r0) * FILA + 2;
    const v = TOWN.vizinhas.some(v => dentro(v) && !usados.includes(v)) ? tomarLote((p, o) => (dentro(o) - dentro(p)) || dist(p, alvo, linha) - dist(o, alvo, linha)) : loteVago(x0, x1, canto ? [r1, r0, r0 + 1, r0 + 2] : [r0, r1, r0 + 1, r0 + 2], alvo + 6);
    return v && dentro(v) ? v : null;
  };
  // [sufixo, cidade, nome curto, empresas de viagem, como chama a rodoviária]
  [['paraguacu', 'PARAGUAÇU', 'PARAGUAÇU', ['gar', 'sc'], 'A rodoviária de Paraguaçu. Olha quanto ônibus chegando!'],
    ['pocos', 'POÇOS DE CALDAS', 'POÇOS', ['sc', 'gar'], 'A rodoviária de Poços. Daqui sai ônibus para todo o Sul de Minas.'],
    ['pouso', 'POUSO ALEGRE', 'POUSO ALEGRE', ['gar', 'com'], 'A rodoviária de Pouso Alegre!'],
    ['varginha', 'VARGINHA', 'VARGINHA', ['sc', 'gar'], 'A rodoviária de Varginha. Será que o ET chegou de ônibus?'],
    ['franca', 'FRANCA', 'FRANCA', ['com', 'sc'], 'A rodoviária de Franca!'],
    ['sp', 'SÃO PAULO', 'TIETÊ', ['com', 'sc'], 'O Tietê! A maior rodoviária do Brasil: ônibus para todo canto.'],
    ['olimpia', 'OLÍMPIA', 'OLÍMPIA', ['com', 'sc'], 'A rodoviária de Olímpia. Muita gente chegando de mala e boia!'],
    ['uber', 'UBERLÂNDIA', 'UBERLÂNDIA', ['com', 'gar'], 'A rodoviária de Uberlândia, a Castelo Branco!']].forEach(([s, cidade, curto, emps, fala]) => {
    const tiete = s === 'sp';
    criarParada('rodo_' + s, naCidade(cidade), tiete ? 'Terminal Rodoviário do Tietê' : 'Rodoviária de ' + curto, tiete ? 'RODOVIÁRIA\nTIETÊ' : 'RODOVIÁRIA', tiete ? cenaTiete : cenaRodoviaria(curto, emps), tiete ? miniTiete : miniRodoviaria, ACOES_DA_RODOVIARIA, fala);
    // o aterro de cada cidade, no canto mais afastado
    criarParada('aterro_' + s, naCidade(cidade, true), 'Aterro sanitário de ' + (tiete ? 'São Paulo' : curto), 'ATERRO\nSANITÁRIO', cenaAterro, miniAterro, ACOES_DO_ATERRO, 'Longe do centro fica o aterro. É para cá que o caminhão traz o lixo.');
  });
  [['pouso', 'POUSO ALEGRE', 'planalto'], ['uber', 'UBERLÂNDIA', 'sorriso']].forEach(([s, cidade, emp]) => criarParada('terminal_' + s, naCidade(cidade), 'Terminal Central dos ônibus', 'TERMINAL\nCENTRAL', cenaTerminalUrbano('TERMINAL CENTRAL', [emp, emp === 'sorriso' ? 'autotrans' : emp]), miniUrbano, ACOES_DA_RODOVIARIA, 'O Terminal Central! Os ônibus da cidade param todos aqui.'));
})();
