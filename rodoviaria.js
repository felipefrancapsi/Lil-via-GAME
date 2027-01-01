'use strict';
// ===== Ônibus, rodoviárias, pontos, lixo, bichos de rua e a noite com faróis =====
const EMPRESAS = { alf: ['ALFETUR', '#009241', '#ffffff'], sc: ['SANTA CRUZ', '#d8202c', '#ffffff'], gar: ['GARDÊNIA', '#7a1f38', '#f4e8d8'], com: ['COMETA', '#24508c', '#d8dce4'],
  // o ônibus de cada cidade
  floramar: ['FLORAMAR', '#2a62b8', '#ffffff'], planalto: ['PLANALTO', '#e0701c', '#ffffff'], real: ['REAL', '#8a2a8a', '#ffffff'], mov: ['MOV', '#1f8a4a', '#d8dce4'],
  sorriso: ['SORRISO', '#f0b418', '#24243a'], autotrans: ['AUTOTRANS', '#c0303a', '#ffffff'], sptrans: ['SPTRANS', '#c8202c', '#ffffff'], circular: ['CIRCULAR', '#2a9a9a', '#ffffff'] };
TAM.onibus = 60;   // o tamanho que ele é desenhado
const MUNICIPAL = { 'ALFENAS': ['alf'], 'POÇOS DE CALDAS': ['floramar'], 'POUSO ALEGRE': ['planalto'], 'VARGINHA': ['real'], 'FRANCA': ['mov'], 'UBERLÂNDIA': ['sorriso', 'autotrans'], 'SÃO PAULO': ['sptrans'], 'PARAGUAÇU': ['circular'], 'OLÍMPIA': ['circular'] };

// letrinhas miúdas (3 x 5) para o nome caber na lateral do ônibus sem tomar conta dele
const MIUDAS = { A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', I: '72227', L: '44447', M: '57555', N: '65555', O: '25552', P: '65644', R: '65655', S: '34216', T: '72222', U: '55557', V: '55552', Z: '71247', 'Ê': '74647', 'Á': '25755' };
const larguraMiuda = s => s.length * 4 - 1;
function miuda(c, s, x, y, cor) {
  [...s].forEach((l, i) => { const g = MIUDAS[l]; if (!g) return; for (let j = 0; j < 5; j++) for (let k = 0; k < 3; k++) if (+g[j] & (4 >> k)) R(c, x + i * 4 + k, y + j, 1, 1, cor); if (l === 'Ê') R(c, x + i * 4 + 1, y - 2, 1, 1, cor); });
}
// ---------- o ônibus com o nome da empresa (indo para a direita quando s > 0) ----------
function onibusDeLado(c, x, y, s, emp) {   // (x, y) = meio, no chão
  const [nome, cor, faixa] = EMPRESAS[emp], J = '#bfe4f8', O = '#24243a';
  disc(c, x, y + 1, 30, 2, 'rgba(0,0,0,.2)'); R(c, x - 29, y - 23, 58, 21, O); R(c, x - 28, y - 22, 56, 19, cor);
  for (let a = -25; a < 18; a += 8) R(c, x + (s > 0 ? a : -a - 6), y - 20, 6, 6, J);
  R(c, s > 0 ? x + 22 : x - 27, y - 20, 5, 11, J); R(c, x - 28, y - 13, 56, 9, faixa === '#ffffff' ? cor : faixa); if (emp === 'alf') R(c, x - 28, y - 5, 56, 2, '#ffffff');
  miuda(c, nome, x - (larguraMiuda(nome) >> 1), y - 11, faixa === '#ffffff' ? faixa : cor);
  [-19, 18].forEach(a => { R(c, x + a - 4, y - 5, 9, 7, O); R(c, x + a - 1, y - 3, 3, 3, '#c8c8d4'); });
  R(c, s > 0 ? x + 27 : x - 29, y - 8, 2, 3, '#fff6a0'); R(c, s > 0 ? x - 29 : x + 27, y - 8, 2, 3, '#e83838');
}
// na rua de cima para baixo o ônibus é visto um pouco de cima: teto curtinho e a frente (descendo) ou a traseira (subindo)
function onibusEmPe(c, x, y, s, cor, faixa) {
  const O = '#24243a', J = '#bfe4f8', topo = y - 16;
  disc(c, x, y + 16, 8, 2, 'rgba(0,0,0,.2)');
  R(c, x - 6, topo, 13, 31, O); R(c, x - 5, topo + 1, 11, 14, cor); R(c, x - 3, topo + 4, 7, 8, faixa); R(c, x - 2, topo + 6, 5, 4, '#c8ccd8');   // teto
  R(c, x - 5, topo + 16, 11, 14, cor); R(c, x - 4, topo + 17, 9, 7, J); R(c, x, topo + 17, 1, 7, O); R(c, x - 5, topo + 25, 11, 2, faixa);   // a face, com o vidro
  const luz = s > 0 ? '#fff6a0' : '#e83838'; R(c, x - 4, topo + 28, 3, 2, luz); R(c, x + 2, topo + 28, 3, 2, luz);
  R(c, x - 5, topo + 31, 3, 2, O); R(c, x + 3, topo + 31, 3, 2, O);
  R(c, x - 7, topo + 18, 1, 4, O); R(c, x + 7, topo + 18, 1, 4, O);   // retrovisores
}
function caminhaoEmPe(c, x, y, s, cor, bau) {
  const O = '#24243a', J = '#bfe4f8', topo = y - 15;
  disc(c, x, y + 15, 8, 2, 'rgba(0,0,0,.2)');
  R(c, x - 6, topo, 13, 29, O); R(c, x - 5, topo + 1, 11, 13, bau); R(c, x - 3, topo + 3, 7, 9, tom(bau, .85));   // a carroceria
  R(c, x - 5, topo + 15, 11, 13, cor); R(c, x - 4, topo + 16, 9, 6, s > 0 ? J : tom(cor, .75));
  const luz = s > 0 ? '#fff6a0' : '#e83838'; R(c, x - 4, topo + 25, 3, 2, luz); R(c, x + 2, topo + 25, 3, 2, luz);
  R(c, x - 5, topo + 29, 3, 2, O); R(c, x + 3, topo + 29, 3, 2, O);
}
const _veiculoAntesDoOnibus = veiculo;
veiculo = function (c, q) {
  if (q.vert && (q.tipo === 'lixo' || q.tipo === 'caminhao')) return caminhaoEmPe(c, q.fixo, Math.round(q.p), q.sentido, q.tipo === 'lixo' ? '#e8862a' : q.cor, q.tipo === 'lixo' ? '#3a9a58' : '#e8e4d8');
  if (q.tipo === 'lixo') return caminhaoDeLixo(c, q);
  if (q.tipo === 'onibus' && q.vert) return onibusEmPe(c, q.fixo, Math.round(q.p), q.sentido, q.emp ? EMPRESAS[q.emp][1] : q.cor, q.emp ? EMPRESAS[q.emp][2] : '#f4f4f8');
  if (q.tipo !== 'onibus' || !q.emp) return _veiculoAntesDoOnibus(c, q);
  onibusDeLado(c, Math.round(q.p), q.fixo + 4, q.sentido, q.emp);
};
function caminhaoDeLixo(c, q) {
  const O = '#24243a', J = '#bfe4f8', s = q.sentido, len = q.len, x = Math.round(q.p), y = q.fixo + 4;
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
  const portas = TOWN.doors.concat(TOWN.pontos).map(d => [d.x * 16 + 8, d.y * 16]).concat(TOWN.lojinhas.map(l => [l[2] * 16 + 24, l[3] * 16]));
  const naPorta = (r, x) => portas.some(([a, b]) => Math.abs(a - x) < 72 && Math.abs(b - meioAv(r)) < 96);   // ponto e lixeira não ficam na frente dos lugares
  const achar = (t, quer) => { for (let d = 0; d < t.ate - t.de; d += 12) for (const x of [quer + d, quer - d]) if (x > t.de + 40 && x < t.ate - 40 && livre(t.r, x) && !naPorta(t.r, x)) return x; return null; };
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
  // sem fila: em cada faixa, os veículos começam bem afastados
  const vez = q => q.emp ? 0 : ['lixo', 'viatura', 'ambulancia', 'bombeiro'].includes(q.tipo) ? 1 : 2, fica = [];
  L.slice().sort((a, b) => vez(a) - vez(b)).forEach(q => { if (!fica.some(o => o.vert === q.vert && o.fixo === q.fixo && Math.abs(o.p - q.p) < (o.len + q.len) / 2 + (vez(q) === 1 ? 40 : 330))) fica.push(q); });   // polícia, ambulância, bombeiro e lixo quase sempre ficam
  for (let i = L.length - 1; i >= 0; i--) if (!fica.includes(L[i])) L.splice(i, 1);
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
    const atras = d => transito().some(o => o !== q && !o.vert && o.fixo === q.fixo && (q.p - o.p) * q.sentido > 0 && (q.p - o.p) * q.sentido < (o.len + q.len) / 2 + d);
    if (q.espera > 30 && atras(14)) q.espera = 30;   // vem gente atrás: embarca depressa e sai
    if (q.espera > 0) { q.espera--; if (!q.espera && q.tipo === 'onibus' && q.parada) q.parada.saiu = T; parados.push([q, q.p]); return; }
    const s = lista.find(s => s.fixo === q.fixo && s !== q.parada && (q.p - s.x) * q.sentido >= 0 && (q.p - s.x) * q.sentido < 3);
    if (s && !atras(130)) { q.parada = s; q.espera = q.tipo === 'onibus' ? 210 : 100; parados.push([q, q.p]); }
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
// em cada viagem vem, no máximo, um ônibus e um carro na outra pista, cada um uma vez só; tem viagem em que não vem nada
function sortearTrafego(v) {
  const onibus = Math.random() < .4, carro = Math.random() < .45, de = 90 + Math.round(Math.random() * Math.max(120, v.total * .5));
  v.trafego = [].concat(onibus ? [{ tipo: 'onibus', de, emp: pick(['sc', 'gar', 'com']) }] : [], carro ? [{ tipo: 'carro', de: de + (onibus ? 260 : 0), cor: pick(['#d8403a', '#3a6ad0', '#f2c230', '#3aa86a', '#f4f4f8']) }] : []);
}
const onibusNaEstrada = v => {
  if (!v.trafego) sortearTrafego(v);
  if (v.t0Estrada === undefined) v.t0Estrada = T;
  const andou = v.d + (T - v.t0Estrada) * 1.4;
  return v.trafego.map(q => { const off = 260 + q.de - andou, w = v.d + off; return Object.assign({}, q, { w, y: yDoCarro(v) + (v.sobe ? -off : off) - 20, x: xDaRua(w) + (v.sobe ? -15 : 15), d: v.sobe ? 1 : -1 }); })
    .filter(b => b.y > -EX + 55 && b.y < 84 && !v.coisas.some(q => q.tipo === 'caminhao' && Math.abs(q.w - b.w) < 90));
};
function carroDeCima(c, x, y, d, cor) {
  const O = '#24243a', J = '#bfe4f8';
  [-9, 6].forEach(a => { R(c, x - 8, y + a, 2, 6, O); R(c, x + 7, y + a, 2, 6, O); }); R(c, x - 6, y - 13, 13, 27, O); R(c, x - 5, y - 12, 11, 25, cor); R(c, x - 4, y + (d > 0 ? 2 : -7), 9, 5, J); R(c, x - 4, y + (d > 0 ? -8 : 5), 9, 3, J);
  [-4, 3].forEach(a => { R(c, x + a, d > 0 ? y + 12 : y - 13, 3, 2, '#fff6a0'); R(c, x + a, d > 0 ? y - 13 : y + 12, 3, 2, '#e83838'); });
}
const _estradaAntesDoFarol = drawEstrada;
drawEstrada = function (c) {
  _estradaAntesDoFarol(c);
  const v = viagem, passando = onibusNaEstrada(v); passando.forEach(b => b.tipo === 'carro' ? carroDeCima(c, b.x, Math.round(b.y), b.d, b.cor) : onibusDeCima(c, b.x, Math.round(b.y), b.d, b.emp));
  if (!isNight()) return;
  const base = yDoCarro(v), cx = xDaRua(v.d) + (v.sobe ? 15 : -15), d = v.sobe ? -1 : 1;
  c.save(); c.beginPath(); c.rect(0, -EX + 30, W, EX + 82); c.clip(); passando.forEach(b => [-6, 6].forEach(a => feixe(c, b.x + a, b.y + b.d * (b.tipo === 'carro' ? 13 : 28), 0, b.d))); [-7, 7].forEach(a => { feixe(c, cx + a, base - 16 + d * 16, 0, d); disc(c, cx + a, base - 16 - d * 16, 2, 2, '#ff4040'); }); c.restore();
};

// ---------- as rodoviárias, o terminal dos ônibus da cidade e o aterro ----------
const ceuDaqui = c => R(c, 0, 0, 240, 60, isNight() ? '#2a2c5a' : '#bfe6fa');
const letreiroRodo = (c, s, y, cor) => { const w = Font.width(s) + 10; placaNoAlto(c, y + 13, () => { R(c, 119 - (w >> 1), y, w + 2, 13, '#24243a'); R(c, 120 - (w >> 1), y + 1, w, 11, cor); Font.draw(c, s, 120 - (Font.width(s) >> 1), y + 3, '#ffffff'); }); };
const plataforma = (c, emps, t) => {
  R(c, 0, 60, 240, 52, '#6a6e7a'); for (let x = 10; x < 240; x += 40) R(c, x, 74, 22, 2, '#f8d95e');
  emps.forEach((e, i) => { c.save(); c.translate(i ? 178 : 62, 80); c.scale(1.7, 1.7); onibusDeLado(c, 0, 0, i ? -1 : 1, e); c.restore(); });
  R(c, 0, 84, 240, 28, '#d8d0c0'); R(c, 0, 84, 240, 3, '#f2c230'); for (let x = 0; x < 240; x += 24) R(c, x, 87, 1, 25, '#c4bcac');
  for (let i = 0; i < 5; i++) { const k = (t * .02 + i * 58) % 280; viajante(c, k - 20, 100, i); }   // chegando de viagem
  R(c, 226, 92, 9, 13, '#24243a'); R(c, 227, 93, 7, 11, '#3a9a58'); R(c, 225, 90, 11, 3, '#24243a');
};
// cada rodoviária com a cara da sua região: cor da fachada, do telhado, um painel e o que se vê atrás
const REGIOES_DA_RODO = {
  'ALFENAS': ['#f0e8d8', '#b8442e', '#8a2e1e', 'cafe'], 'PARAGUAÇU': ['#f6ecd0', '#3f7a4a', '#2a5a34', 'igreja'], 'POÇOS': ['#f4e4e0', '#6a4a8a', '#4a2e6a', 'serra'],
  'POUSO ALEGRE': ['#e8eef6', '#2a5aa8', '#1a3a78', 'catedral'], 'VARGINHA': ['#dde8e0', '#5a6a82', '#3a4458', 'et'], 'FRANCA': ['#f6e0c0', '#a85a24', '#7a3a10', 'basquete'],
  'OLÍMPIA': ['#d8f2fa', '#f0782a', '#c0500e', 'parque'], 'UBERLÂNDIA': ['#e4e6ea', '#1a8a7a', '#0e5a50', 'cidade']
};
function emblemaDaRegiao(c, cx, cy, qual) {   // um quadrinho de 40 x 26, centrado em (cx, cy)
  const O = '#24243a'; R(c, cx - 21, cy - 14, 42, 28, O); R(c, cx - 20, cy - 13, 40, 26, '#bfe6fa'); R(c, cx - 20, cy + 7, 40, 6, '#6aaa5a');
  if (qual === 'cafe') [-12, 0, 12].forEach(a => { disc(c, cx + a, cy + 3, 6, 6, '#2a5a3a'); disc(c, cx + a - 1, cy + 1, 4, 4, '#3a7a4a'); R(c, cx + a - 2, cy + 3, 2, 2, '#d8303a'); R(c, cx + a + 2, cy, 2, 2, '#d8303a'); });
  else if (qual === 'igreja') { R(c, cx - 9, cy - 3, 18, 13, '#f4f4f0'); R(c, cx - 4, cy - 10, 8, 8, '#f4f4f0'); for (let i = 0; i < 4; i++) R(c, cx - i, cy - 13 + i, i * 2 + 1, 1, '#b8503a'); R(c, cx - 2, cy + 3, 5, 7, '#6a4428'); disc(c, cx, cy - 6, 2, 2, '#4a90c8'); }
  else if (qual === 'serra') { for (let y = 0; y < 18; y++) { R(c, cx - 9 - (y >> 1), cy - 8 + y, y + 2, 1, '#3f7a52'); R(c, cx + 7 - (y >> 1), cy - 5 + Math.min(y, 14), y + 1, 1, '#528a5a'); } for (let x = -20; x < 20; x++) R(c, cx + x, cy - 5 - (x >> 2), 1, 1, O); const bx = Math.round(Math.sin(T / 30) * 12); R(c, cx + bx - 3, cy - 3 - (bx >> 2), 7, 6, '#d8303a'); R(c, cx + bx - 2, cy - 2 - (bx >> 2), 5, 2, '#ffffff'); }
  else if (qual === 'catedral') { [-11, 6].forEach(a => { R(c, cx + a, cy - 7, 6, 17, '#f0d8a8'); for (let i = 0; i < 3; i++) R(c, cx + a + 2 - i, cy - 10 + i, i * 2 + 2, 1, '#8a4a2a'); R(c, cx + a + 2, cy - 13, 1, 3, O); }); R(c, cx - 5, cy - 2, 11, 12, '#e8c890'); disc(c, cx, cy + 1, 2, 2, '#4a90c8'); R(c, cx - 2, cy + 5, 5, 5, '#6a4428'); }
  else if (qual === 'et') { R(c, cx - 20, cy - 13, 40, 20, '#2a2c5a'); [[-14, -9], [12, -10], [16, 0], [-16, 1]].forEach(([a, b]) => R(c, cx + a, cy + b, 1, 1, '#ffffff')); const f = Math.round(Math.sin(T / 20) * 2); disc(c, cx, cy - 6 + f, 6, 5, '#8ad8f8'); disc(c, cx, cy - 2 + f, 14, 4, '#c8ccd8'); [-9, -3, 3, 9].forEach((a, i) => R(c, cx + a, cy - 2 + f, 2, 2, ((T >> 3) + i) & 1 ? '#f8e040' : '#f04a6a')); disc(c, cx, cy + 5, 4, 3, '#8ac860'); R(c, cx - 2, cy + 4, 1, 2, O); R(c, cx + 2, cy + 4, 1, 2, O); R(c, cx - 2, cy + 8, 5, 4, '#8ac860'); }
  else if (qual === 'basquete') { disc(c, cx - 7, cy, 10, 10, O); disc(c, cx - 7, cy, 9, 9, '#f08028'); R(c, cx - 16, cy, 19, 1, O); R(c, cx - 7, cy - 9, 1, 19, O); R(c, cx + 6, cy + 1, 8, 8, '#6a3a18'); R(c, cx + 6, cy + 5, 13, 5, '#6a3a18'); R(c, cx + 6, cy + 10, 14, 2, O); }
  else if (qual === 'parque') { R(c, cx - 20, cy + 6, 40, 7, '#3aa8e8'); R(c, cx + 9, cy - 10, 3, 18, '#c8ccd8'); for (let i = 0; i < 20; i++) R(c, cx + 9 - i, cy - 10 + i - Math.round(Math.sin(i / 3) * 2), 3, 3, '#e8404a'); for (let i = 0; i < 14; i++) R(c, cx + 11 + Math.round(Math.sin(i / 2) * 3), cy - 8 + i, 3, 1, '#f8c820'); disc(c, cx - 12, cy + 7, 4, 2, '#f07ab0'); }
  else { [[-16, 10], [-7, 20], [3, 15], [11, 8]].forEach(([a, h]) => { R(c, cx + a, cy + 10 - h, 7, h, '#7a8aa8'); for (let y = cy + 12 - h; y < cy + 8; y += 4) { R(c, cx + a + 1, y, 2, 2, '#f8e08a'); R(c, cx + a + 4, y, 2, 2, '#f8e08a'); } }); disc(c, cx + 18, cy + 5, 4, 5, '#3a8a4a'); }
}
const cenaRodoviaria = (nome, emps) => (c, t) => {
  const [parede, telha, beira, qual] = REGIOES_DA_RODO[nome] || REGIOES_DA_RODO.ALFENAS;
  ceuDaqui(c); R(c, 10, 22, 220, 40, parede); for (let x = 18; x < 220; x += 25) { R(c, x, 36, 16, 20, isNight() ? '#f8e08a' : '#7ab0d0'); R(c, x + 7, 36, 2, 20, parede); }
  R(c, 4, 18, 232, 7, telha); R(c, 4, 25, 232, 2, beira); letreiroRodo(c, 'RODOVIÁRIA DE ' + nome, 3, '#2a5aa8'); plataforma(c, emps, t); taxi(c, 120, 82); emblemaDaRegiao(c, 120, 31, qual);
};
const cenaTiete = (c, t) => {   // o telhado comprido de cúpulas do Tietê
  ceuDaqui(c); for (let i = 0; i < 6; i++) { disc(c, 20 + i * 40, 30, 22, 12, '#24243a'); disc(c, 20 + i * 40, 31, 21, 11, i % 2 ? '#d8d8dc' : '#c4c4cc'); }
  R(c, 0, 31, 240, 31, '#a8a4a0'); R(c, 0, 31, 240, 9, '#8a8884'); for (let x = 6; x < 240; x += 18) R(c, x, 44, 11, 18, isNight() ? '#f8e08a' : '#5a7a92'); letreiroRodo(c, 'TERMINAL RODOVIÁRIO TIETÊ', 3, '#2a5aa8'); plataforma(c, ['com', 'sc'], t); taxi(c, 120, 82);
};
const cenaTerminalUrbano = (titulo, emps) => (c, t) => {   // o portal branco com o letreiro verde e a palmeira
  ceuDaqui(c); R(c, 16, 20, 150, 42, '#f4f4f0'); R(c, 16, 20, 150, 3, '#c8c8c4'); for (let x = 24; x < 160; x += 22) { R(c, x, 40, 14, 22, '#5a7a8a'); R(c, x + 6, 40, 2, 22, '#f4f4f0'); }
  ['TERMINAL DE EMBARQUE', 'E DESEMBARQUE URBANO'].forEach((s, i) => Font.draw(c, s, 91 - (Font.width(s) >> 1), 24 + i * 8, '#1a7a3a'));
  coqueiroATC(c, 196, 62, 38); R(c, 170, 46, 66, 4, '#8a94a4'); [174, 230].forEach(x => R(c, x, 50, 2, 12, '#8a94a4')); letreiroRodo(c, titulo, 3, '#009241'); plataforma(c, emps, t);
};
const usados = [];
function tomarLote(ordem) {   // troca uma casa de enfeite por um lugar de verdade
  const v = TOWN.vizinhas.filter(q => !usados.includes(q)).sort(ordem)[0]; if (!v) return null;
  usados.push(v); TOWN.vizinhas.splice(TOWN.vizinhas.indexOf(v), 1); return v;
}
const folgado = v => !TOWN.doors.concat(TOWN.pontos).some(d => Math.abs(d.y - 1 - v[1]) < 5 && d.x - v[0] > -5 && d.x - v[0] < 9);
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
function criarParada(id, lote, nome, placaDele, cena, mini, acoes, fala) {
  if (!lote) return;
  if (id.startsWith('rodo_')) {   // o terreno em volta é da rodoviária
    const meu = (x, y) => x >= lote[0] - 4 && x <= lote[0] + 6 && y >= lote[1] - 2 && y <= lote[1] + 2;
    TOWN.arvores = TOWN.arvores.filter(([x, y]) => !meu(x, y));
    for (let i = TOWN.vizinhas.length - 1; i >= 0; i--) if (meu(TOWN.vizinhas[i][0], TOWN.vizinhas[i][1])) { usados.push(TOWN.vizinhas[i]); TOWN.vizinhas.splice(i, 1); }
  }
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
// quem chega de viagem, puxando a mala (x, y = os pés)
const ROUPAS_DE_VIAGEM = ['#3a6ad0', '#d8403a', '#3aa86a', '#a05ac0', '#f2a030', '#2a9a9a'], PELES_DE_VIAGEM = ['#f2c8a0', '#c89068', '#8a5a3a'];
function viajante(c, x, y, i, dir = 1) {
  const O = '#24243a', p = ((T >> 3) + i) & 1; x = Math.round(x);
  R(c, x - 3 + p, y - 4, 2, 4, '#2a3050'); R(c, x + 1 - p, y - 4, 2, 4, '#2a3050'); R(c, x - 4, y - 11, 8, 8, O); R(c, x - 3, y - 10, 6, 6, ROUPAS_DE_VIAGEM[i % 6]);
  disc(c, x, y - 15, 4, 4, O); disc(c, x, y - 15, 3, 3, PELES_DE_VIAGEM[i % 3]); R(c, x - 3, y - 19, 7, 3, ['#2a1a14', '#6a4428', '#c8a050'][i % 3]);
  const mx = x - dir * 9; R(c, mx - 3, y - 8, 7, 8, O); R(c, mx - 2, y - 7, 5, 5, ROUPAS_DE_VIAGEM[(i + 2) % 6]); R(c, mx + dir * 2, y - 11, 1, 3, O); R(c, mx + dir * 2, y - 11, dir * 4, 1, O); R(c, mx - 2, y - 1, 1, 1, '#c8ccd8'); R(c, mx + 2, y - 1, 1, 1, '#c8ccd8');
}
function taxi(c, x, y) {   // (x, y) = meio, no chão
  const O = '#24243a', J = '#bfe4f8'; x = Math.round(x);
  disc(c, x, y + 1, 14, 2, 'rgba(0,0,0,.2)'); R(c, x - 14, y - 10, 28, 9, O); R(c, x - 13, y - 9, 26, 7, '#ffffff'); R(c, x - 13, y - 6, 26, 2, '#f2c230');
  R(c, x - 8, y - 16, 16, 7, O); R(c, x - 7, y - 15, 14, 6, '#ffffff'); R(c, x - 6, y - 14, 5, 5, J); R(c, x + 1, y - 14, 5, 5, J); R(c, x - 5, y - 20, 11, 5, O); R(c, x - 4, y - 19, 9, 3, '#f2c230');
  [-9, 8].forEach(a => { R(c, x + a - 3, y - 3, 7, 5, O); R(c, x + a - 1, y - 1, 3, 2, '#c8c8d4'); });
}
// o táxi encosta na baia, espera o passageiro entrar e vai embora
function vaiEVemDoTaxi(c, x0, xp, x1, y, atraso = 0) {
  const k = (T + atraso) % 560;
  if (k < 150) taxi(c, x0 + (xp - x0) * (1 - (1 - k / 150) ** 2), y);
  else if (k < 390) { taxi(c, xp, y); if (k > 170 && k < 330) viajante(c, xp - 34 + (k - 170) / 160 * 24, y - 7, 3 + (atraso % 3)); }
  else if (k < 500) taxi(c, xp + (x1 - xp) * ((k - 390) / 110) ** 2, y);
}
const predioDaRodoviaria = (c, x, y, emps, regiao = 'ALFENAS') => {   // grandona: saguão, plataforma com dois ônibus, gente chegando e a baia dos táxis
  const O = '#24243a';
  R(c, x - 40, y - 12, 128, 52, '#b8b4ac'); R(c, x - 36, y - 2, 120, 20, O); const [parede, telha, beira, qual] = REGIOES_DA_RODO[regiao] || REGIOES_DA_RODO.ALFENAS;
  R(c, x - 35, y - 1, 118, 18, parede);
  for (let i = -31; i < 76; i += 13) R(c, x + i, y + 3, 9, 11, isNight() ? '#f8e08a' : '#7ab0d0');
  R(c, x + 17, y + 2, 14, 15, '#5a4a3a'); R(c, x + 18, y + 3, 12, 14, '#bfe4f8'); R(c, x + 24, y + 3, 1, 14, '#5a4a3a');
  R(c, x - 40, y - 10, 128, 9, O); R(c, x - 39, y - 9, 126, 7, telha); R(c, x - 39, y - 3, 126, 1, beira);
  if (regiao !== 'TIETÊ') emblemaDaRegiao(c, x + 24, y - 20, qual);
  emps.forEach((e, i) => onibusDeLado(c, x - 7 + i * 62, y + 34, 1, e));
  R(c, x - 40, y + 35, 128, 6, '#d8d0c0'); R(c, x - 40, y + 35, 128, 1, '#f2c230');
  R(c, x - 40, y + 41, 128, 12, '#6a6e7a'); for (let i = -36; i < 84; i += 16) R(c, x + i, y + 41, 8, 1, '#f8d95e');   // a baia dos táxis, junto da rua
  for (let i = 0; i < 4; i++) { const k = (T * .35 + i * 37) % 120; viajante(c, x - 30 + k, y + 40, i); }
  taxi(c, x + 72, y + 50); vaiEVemDoTaxi(c, x - 24, x + 22, x + 50, y + 50);
};
const miniDaRegiao = regiao => (c, x, y) => predioDaRodoviaria(c, x, y, ['sc', 'gar'], regiao);
const miniRodoviaria = miniDaRegiao('ALFENAS');
const miniUrbano = (c, x, y) => { R(c, x - 2, y + 9, 52, 23, '#f4f4f0'); R(c, x + 2, y + 13, 44, 3, '#1a7a3a'); for (let i = 4; i < 44; i += 10) R(c, x + i, y + 20, 6, 12, '#5a7a8a'); c.save(); c.translate(x + 22, y + 34); c.scale(.6, .6); onibusDeLado(c, 0, 0, 1, 'alf'); c.restore(); };
const miniTiete = (c, x, y) => { predioDaRodoviaria(c, x, y, ['com', 'sc'], 'TIETÊ'); for (let i = 0; i < 6; i++) { disc(c, x - 29 + i * 21, y - 8, 11, 7, '#24243a'); disc(c, x - 29 + i * 21, y - 7, 10, 6, i % 2 ? '#d8d8dc' : '#c4c4cc'); } };
const miniIluminar = (c, x, y) => { R(c, x - 2, y + 9, 52, 23, '#24243a'); R(c, x - 1, y + 10, 50, 21, '#fff6e0'); R(c, x - 1, y + 10, 50, 4, '#f8a81a'); [2, 13, 24, 35].forEach(a => painelSolar(c, x + a, y + 2)); R(c, x + 5, y + 18, 14, 9, '#7ab0d0'); R(c, x + 30, y + 18, 9, 13, '#8a5a3a'); disc(c, x + 45, y + 3, 4, 4, '#ffd830'); };
const cenaIluminar = (c, t) => {
  R(c, 0, 0, 240, 112, '#fff4dc'); R(c, 0, 76, 240, 36, '#c8c4bc'); R(c, 0, 76, 240, 3, '#9a968e'); sinal(c, 14, 24, 60, 40, isNight() ? '#2a2c5a' : '#bfe4f8'); disc(c, 56, 34, 7, 7, '#ffd830');
  [150, 176, 202].forEach(x => [22, 44].forEach(y => { c.save(); c.translate(x, y); c.scale(2.4, 2.2); painelSolar(c, 0, 0); c.restore(); })); letreiroRodo(c, 'ILUMINAR - ENERGIA SOLAR', 3, '#d8860a');
};
(function abrirParadas() {
  const dist = (v, x, y) => Math.hypot(v[0] - x, (v[1] - y) * 2), deAlfenas = v => v[0] < TOWN.fim && v[1] < FILA * TOWN.filas;
  const perto = (x, y) => (a, b) => (deAlfenas(b) - deAlfenas(a)) || (folgado(b) - folgado(a)) || dist(a, x, y) - dist(b, x, y);
  const obra = OBRAS_SOL.findIndex(o => o.cidade === 'ALFENAS'), casaDaObra = obra < 0 ? null : TOWN.vizinhas.find(v => v[0] * 16 === OBRAS_SOL[obra].x && v[1] * 16 === OBRAS_SOL[obra].y);
  if (casaDaObra) { usados.push(casaDaObra); TOWN.vizinhas.splice(TOWN.vizinhas.indexOf(casaDaObra), 1); OBRAS_SOL.splice(obra, 1); }
  criarParada('iluminar', casaDaObra || tomarLote(perto(53, 20)), 'Iluminar, onde o Tio Nilson trabalha', 'ILUMINAR', cenaIluminar, miniIluminar, [], '');
  PLACES.iluminar = async function () {
    place.lx = 200; place.actors = [actor('papaleco', 22), actor('mamaleca', 60), actor('nilson', 128)];
    await say('Bora lá! Chegou a visita mais iluminada da Iluminar!', { who: 'TIO NILSON' });
    await comQuem([{ t: 'Tio Nilson', who: 'TIO NILSON', a: [['Ver as placas', 'O Tio Nilson mostrou a placa que guarda o sol. Ela encostou o dedinho e olhou para cima, procurando o dono da luz.', 'S'],
      ['Ajudar o tio', 'Ela entregou a chave de brinquedo na hora certa. "Essa ajudante eu contrato!", disse o tio.', 'C'], ['Acender a luz', 'Ela apertou o botão e a lâmpada acendeu. Apagou, acendeu, apagou... dez vezes.', 'A']] }]);
    place.lx = 190;
  };
  criarParada('terminal_urbano', tomarLote(perto(53, 20)), 'Terminal dos ônibus da cidade (Alfenas)', 'TERMINAL\nURBANO', cenaTerminalUrbano('ALFETUR - CENTRO', ['alf', 'alf']), miniUrbano, ACOES_DA_RODOVIARIA, 'O terminal da Alfetur, pertinho da prefeitura. Daqui sai ônibus para a cidade toda!');
  criarParada('rodo_alfenas', tomarLote(perto(118, 2)), 'Rodoviária de Alfenas', 'RODOVIÁRIA', cenaRodoviaria('ALFENAS', ['sc', 'gar']), miniRodoviaria, ACOES_DA_RODOVIARIA, 'A rodoviária! É aqui que chegam os ônibus de viagem.');
  // primeiro o centro; se lá não houver casa com folga dos dois lados, vale um bairro da mesma cidade
  const naCidade = cidade => {
    const pedacos = TOWN.pedacos.filter(p => cidadeDoPedaco(p[0]) === cidade);
    for (const exige of [true, false]) for (const [, x0, x1, r0, r1, s1] of pedacos) {
      const dentro = v => v[0] >= x0 && v[0] < x1 && v[1] >= r0 * FILA && v[1] < (r1 + 1) * FILA, alvo = s1 - 4, linha = r0 * FILA + 2;
      if (!TOWN.vizinhas.some(v => dentro(v) && !usados.includes(v) && (!exige || folgado(v)))) continue;
      return tomarLote((p, o) => (dentro(o) - dentro(p)) || (folgado(o) - folgado(p)) || dist(p, alvo, linha) - dist(o, alvo, linha));
    }
    const q = pedacos[0]; return q ? loteVago(q[1], q[2], [q[3], q[4], q[3] + 1, q[3] + 2], q[5] + 2) : null;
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
    criarParada('rodo_' + s, naCidade(cidade), tiete ? 'Terminal Rodoviário do Tietê' : 'Rodoviária de ' + curto, tiete ? 'RODOVIÁRIA\nTIETÊ' : 'RODOVIÁRIA', tiete ? cenaTiete : cenaRodoviaria(curto, emps), tiete ? miniTiete : miniDaRegiao(curto), ACOES_DA_RODOVIARIA, fala);
  });
  [['pouso', 'POUSO ALEGRE', 'planalto'], ['uber', 'UBERLÂNDIA', 'sorriso']].forEach(([s, cidade, emp]) => criarParada('terminal_' + s, naCidade(cidade), 'Terminal Central dos ônibus', 'TERMINAL\nCENTRAL', cenaTerminalUrbano('TERMINAL CENTRAL', [emp, emp === 'sorriso' ? 'autotrans' : emp]), miniUrbano, ACOES_DA_RODOVIARIA, 'O Terminal Central! Os ônibus da cidade param todos aqui.'));
  // uma oficina mecânica em cada cidade
  PEOPLE.mecanico = { nm: 'MECÂNICO', skin: '#c89070', hair: '#2a1a16', style: 'short', top: '#3a5a8a', bottom: '#2a3a5a', hat: '#c83040', beard: 'rala' }; ID_DE['MECÂNICO'] = 'mecanico';
  ['ALFENAS'].concat(TOWN.areas.map(a => a[0])).forEach((cidade, i) => {
    const id = 'mec_' + i, curto = cidade.split(' ')[0] === 'SÃO' ? cidade : cidade.replace(' DE CALDAS', ''), nome = 'Oficina Mecânica de ' + curto[0] + curto.slice(1).toLowerCase().replace(/ (.)/, (m, l) => ' ' + l.toUpperCase());
    const lote = i ? naCidade(cidade) : tomarLote(perto(70, 11));
    if (!lote) return;
    criarParada(id, lote, nome, 'OFICINA', cenaOficina, miniOficina, [], '');
    COBERTOS.push(id);
    PLACES[id] = async function () {
      place.lx = 210; place.actors = [actor('papaleco', 20), actor('mamaleca', 56), actor('mecanico', 196)];
      await say(S.quebrado ? 'Ih, esse motor está tossindo. Deixa comigo que eu resolvo.' : 'Opa! Carro novinho assim? Só se for para uma revisão.', { who: 'MECÂNICO' });
      for (; ;) {
        const r = await choose([S.quebrado ? 'Consertar o carro' : 'Fazer revisão', 'Olhar as ferramentas', 'Ir embora'], { cols: 1, prompt: nome });
        if (r === 0) await consertoDoCarro();
        else if (r === 1) { add({ diversao: 8 }); await say('Chave de boca, macaco, calibrador... Ela quis levar tudo para casa.', { who: 'MAMALECA' }); }
        else break;
      }
      place.lx = 190;
    };
  });
  [PLACAS_SOL, OBRAS_SOL].forEach(L => { for (let i = L.length - 1; i >= 0; i--) if (usados.some(v => Math.abs(v[0] * 16 - L[i].x) < 70 && Math.abs(v[1] * 16 - L[i].y) < 50)) L.splice(i, 1); });
})();

// ---------- a oficina mecânica ----------
const oficinaDaqui = () => lugaresDaCidade().find(q => q.id.startsWith('mec_'));
function miniOficina(c, x, y) {
  const O = '#24243a'; R(c, x - 2, y + 7, 52, 25, O); R(c, x - 1, y + 8, 50, 23, '#d8d4c8'); R(c, x - 2, y + 7, 52, 5, '#c83040');
  R(c, x + 5, y + 15, 24, 17, O); R(c, x + 6, y + 16, 22, 16, '#4a5060'); R(c, x + 9, y + 26, 16, 4, '#c8ccd8'); disc(c, x + 11, y + 30, 2, 2, O); disc(c, x + 22, y + 30, 2, 2, O);   // o portão aberto, com um carro
  disc(c, x + 39, y + 22, 7, 7, O); disc(c, x + 39, y + 22, 3, 3, '#c8ccd8');   // o pneu na parede
}
function cenaOficina(c, t) {
  const O = '#24243a'; R(c, 0, 0, 240, 112, '#d8d4c8'); R(c, 0, 84, 240, 28, '#8a8a92'); R(c, 0, 84, 240, 2, '#6a6a72'); R(c, 0, 0, 240, 6, '#c83040');
  R(c, 14, 20, 60, 34, '#a8784a'); [[22, 26], [36, 30], [50, 26], [62, 32]].forEach(([x, y]) => { R(c, x, y, 3, 18, '#c8ccd8'); disc(c, x + 1, y, 4, 3, '#c8ccd8'); });   // as ferramentas
  [0, 1, 2].forEach(i => { disc(c, 216, 80 - i * 13, 14, 7, O); disc(c, 216, 80 - i * 13, 5, 2, '#5a6070'); });   // pilha de pneus
  R(c, 92, 14, 78, 15, O); R(c, 93, 15, 76, 13, '#fffaf0'); Font.draw(c, 'OFICINA', 131 - (Font.width('OFICINA') >> 1), 18, '#c83040');
}
// conserto: cada A é um aperto de chave; no sexto o motor pega
async function consertoDoCarro() {
  const revisao = !S.quebrado, total = revisao ? 3 : 6, O = '#24243a'; let n = 0, bateu = -99;
  await rodada(c => {
    cenaOficina(c, T);
    c.save(); c.translate(96, 96); c.scale(3, 3); drawCarrinho(c, 0, 0, 'lado'); c.restore();
    R(c, 134, 40, 4, 26, O); R(c, 112, 38, 26, 4, '#c8ccd8');   // o capô levantado
    if (n < total && !revisao) for (let i = 0; i < 4; i++) { const q = ((T / 60) + i / 4) % 1; disc(c, 128 + Math.sin(q * 8 + i) * 5, 58 - q * 34, 3 + q * 5, 3 + q * 4, 'rgba(90,90,100,' + (.8 - q * .7) + ')'); }
    const sobe = T - bateu < 8 ? 4 : 0; R(c, 150, 46 + sobe, 4, 18, '#c8ccd8'); disc(c, 152, 44 + sobe, 6, 5, '#c8ccd8'); R(c, 150, 38 + sobe, 4, 5, '#d8d4c8');   // a chave
    drawPerson(c, 170, 100, Object.assign({}, PEOPLE.mecanico, { t: T }));
    R(c, 56, 96, 128, 14, O); R(c, 57, 97, 126, 12, '#fffaf0'); const txt = n < total ? 'A: apertar ' + n + '/' + total : 'Vrum! Pronto!'; Font.draw(c, txt, 120 - (Font.width(txt) >> 1), 100, O);
  }, async () => {
    while (n < total) { const k = await nextPress(); if (k === 'b') return; if (k === 'a') { n++; bateu = T; tone(160 + n * 60, .1, 'square', .05); } }
    sfx('good'); burst('star', 5, 120, 40); await wait(900);
  });
  if (n < total) return;
  S.quebrado = false; S.rodou = 0; add({ diversao: 8, carinho: 6 }); save();
  await say(revisao ? 'Revisão feita: óleo de cotovelo e tudo no lugar. Boa viagem!' : 'Prontinho! O motor voltou a cantar. Ela bateu palma!', { who: 'MECÂNICO' });
}
// o carro quebrado solta fumaça no mapa
const _ruaVivaSemFumaca = drawRuaViva;
drawRuaViva = function (c, left, top, frente = false) {
  _ruaVivaSemFumaca(c, left, top, frente);
  if (frente && S && S.quebrado && viagem && viagem.car) for (let i = 0; i < 4; i++) { const q = ((T / 50) + i / 4) % 1; disc(c, Math.round(viagem.car.x + Math.sin(q * 7 + i) * 4), Math.round(viagem.car.y - 16 - q * 26), 2 + q * 5, 2 + q * 4, 'rgba(80,80,92,' + (.75 - q * .65) + ')'); }
};

// ---------- os zoológicos de Varginha e de Franca ficam na ponta da cidade, perto da saída ----------
(function zoologicosNaSaida() {
  [['vg_zoo', 'VARGINHA'], ['fr_zoo', 'FRANCA']].forEach(([id, cidade]) => {
    const marco = TOWN.marcos.find(m => m[0] === id), ponto = TOWN.pontos.find(p => p.id === id); if (!marco || !ponto) return;
    const pedacos = TOWN.pedacos.filter(p => cidadeDoPedaco(p[0]) === cidade).sort((a, b) => b[2] - a[2]); if (!pedacos.length) return;
    const [, x0, x1, r0, r1] = pedacos[0], longe = (x, y) => !TOWN.pontos.some(d => d.id !== id && Math.abs(d.y - 1 - y) < 5 && d.x - x > -5 && d.x - x < 9) && !TOWN.ruas.some(([u, a, b]) => y >= a * FILA - 2 && y <= b * FILA + 6 && x + 5 > u && x - 1 < u + 2);
    for (let x = x1 - 6; x > x0; x--) for (const r of [r0 + 1, r1, r0]) {
      const y = r * FILA + 2; if (!longe(x, y)) continue;
      marco[1] = x; marco[2] = y; ponto.x = x + 1; ponto.y = y + 1;
      for (let i = TOWN.vizinhas.length - 1; i >= 0; i--) if (TOWN.vizinhas[i][0] > x - 5 && TOWN.vizinhas[i][0] < x + 6 && Math.abs(TOWN.vizinhas[i][1] - y) < 4) TOWN.vizinhas.splice(i, 1);
      TOWN.arvores = TOWN.arvores.filter(([a, b]) => !(a >= x - 1 && a <= x + 4 && b >= y - 2 && b <= y + 2));
      [PLACAS_SOL, OBRAS_SOL].forEach(L => { for (let i = L.length - 1; i >= 0; i--) if (Math.abs(x * 16 - L[i].x) < 96 && Math.abs(y * 16 - L[i].y) < 50) L.splice(i, 1); });
      TOWN.livres.push([x - 1, y - 3, x + 4, y + 3]);
      return;
    }
  });
})();

// ---------- acidentes sem ninguém ferido: polícia, ambulância e bombeiro atendendo, num canto vago de cada cidade ----------
const ACIDENTES = [];
(function marcarAcidentes() {
  const cantos = [['ALFENAS', 8, TOWN.rio - 6, [1, 2, 3, 0], 60]].concat(TOWN.pedacos.filter((q, i, L) => L.findIndex(o => cidadeDoPedaco(o[0]) === cidadeDoPedaco(q[0])) === i).map(([n, x0, x1, r0, r1, s1]) => [n, x0, x1, [r1, r0, r0 + 1, r0 + 2], s1 + 10]));
  cantos.forEach(([nome, x0, x1, filas, perto], i) => {
    const jardins = TOWN.quintais, vazio = v => !TOWN.livres.some(([a, b, z, w]) => v[0] - 2 < z && v[0] + 9 > a && v[1] - 2 < w && v[1] + 3 > b) && !TOWN.doors.concat(TOWN.pontos).some(d => Math.abs(d.y - 1 - v[1]) < 5 && d.x - v[0] > -6 && d.x - v[0] < 13), livre = v => vazio(v) && !TOWN.ruas.some(([t, a, b]) => t * 16 + 30 > v[0] * 16 - 16 && t * 16 + 2 < v[0] * 16 + 144 && meioAv(b) > v[1] * 16 - 40 && meioAv(a) < v[1] * 16 + 72) && !jardins.some(q => v[0] * 16 < q.x + q.w && v[0] * 16 + 128 > q.x && v[1] * 16 - 8 < q.y + q.h && v[1] * 16 + 40 > q.y);
    // o canto livre mais perto; onde as casas ocupam tudo, vale uma quadra logo acima ou abaixo
    procura: for (const linhas of [filas, [filas[1] - 1, filas[0] + 1], [0, 1, 2, 3, 4, 5, 6]]) for (const s of Array.from({ length: x1 - x0 }, (_, k) => x0 + k + 1).sort((p, q) => Math.abs(p - perto) - Math.abs(q - perto))) { const v = loteVago(x0, x1, linhas, s, 8); if (v && livre(v)) { ACIDENTES.push({ x: v[0] * 16, y: v[1] * 16, n: i }); TOWN.livres.push([v[0] - 1, v[1] - 1, v[0] + 8, v[1] + 3]); break procura; } }
  });
})();
function drawAcidente(c, a) {
  const O = '#24243a', { x, y } = a, tipo = ((typeof S !== 'undefined' && S && S.dia || 1) + a.n) % 3, pisca = (T >> 3) & 1;
  R(c, x - 2, y + 2, 132, 36, '#8a8e98'); R(c, x - 2, y + 2, 132, 2, '#d8d8d0');
  const carro = (cx, cor, dir) => { c.save(); c.translate(cx, y + 22); c.scale(dir, 1); R(c, -13, -10, 26, 9, O); R(c, -12, -9, 24, 7, cor); R(c, -7, -16, 13, 7, O); R(c, -6, -15, 11, 6, cor); R(c, -4, -14, 7, 4, '#bfe4f8'); R(c, 11, -11, 3, 5, O); [-8, 7].forEach(w => { R(c, w - 3, -3, 7, 5, O); R(c, w - 1, -1, 3, 2, '#c8c8d4'); }); c.restore(); };
  const fumaca = cx => { for (let i = 0; i < 4; i++) { const h = (T * .3 + i * 7) % 26; disc(c, cx + Math.round(Math.sin((T + i * 30) / 12) * 3), y + 8 - h, 2 + (h >> 3), 2 + (h >> 3), 'rgba(110,110,120,.55)'); } };
  if (tipo === 0) { carro(x + 48, '#d8403a', 1); carro(x + 76, '#3a6ad0', -1); fumaca(x + 62); }   // batidinha
  else if (tipo === 1) { R(c, x + 74, y - 14, 4, 36, '#4a5060'); carro(x + 62, '#f2c230', 1); fumaca(x + 70); }   // carro no poste
  else { carro(x + 60, '#3aa86a', 1); for (let i = 0; i < 3; i++) { const h = 5 + ((T >> 2) + i * 3) % 6; disc(c, x + 66 + i * 5, y + 11 - h / 2, 3, h / 2 + 1, '#f2701a'); disc(c, x + 66 + i * 5, y + 11 - h / 3, 1, h / 3, '#ffd830'); } fumaca(x + 72); }   // fumaça no motor
  // bombeiro (com a mangueira), viatura e ambulância, de luz piscando
  const luz = (lx, ly) => { R(c, lx, ly, 3, 3, pisca ? '#e8303a' : '#3a6ad0'); R(c, lx + 4, ly, 3, 3, pisca ? '#3a6ad0' : '#e8303a'); };
  veiculoDeServico(c, { tipo: 'bombeiro', len: 40, vert: false, fixo: y + 18, p: x + 106, sentido: -1 }); luz(x + 92, y);
  veiculoDeServico(c, { tipo: 'viatura', len: 26, vert: false, fixo: y + 30, p: x + 16, sentido: 1 });
  veiculoDeServico(c, { tipo: 'ambulancia', len: 30, vert: false, fixo: y + 8, p: x + 16, sentido: 1 });
  if (tipo === 2) for (let i = 0; i < 9; i++) { const q = ((T * .04 + i / 9) % 1); R(c, x + 90 - q * 18, y + 14 - Math.sin(q * 3.14) * 12, 2, 2, '#8ad0f8'); }
  [36, 50, 66, 82].forEach(d => { R(c, x + d, y + 31, 6, 2, O); for (let j = 0; j < 7; j++) R(c, x + d + 3 - (j >> 1), y + 24 + j, 1 + 2 * (j >> 1), 1, j === 3 ? '#fff' : '#f2701a'); });
  viajante(c, x + 36, y + 44, 1); viajante(c, x + 100, y + 44, 4, -1);   // quem passava e parou
  const s = 'FOI SÓ SUSTO!', w = Font.width(s) + 6; R(c, x + 63 - (w >> 1), y - 26, w, 12, O); R(c, x + 64 - (w >> 1), y - 25, w - 2, 10, '#fffaf0'); Font.draw(c, s, x + 64 - (Font.width(s) >> 1), y - 24, '#a8302a');
}
const _ruaVivaSemAcidente = drawRuaViva;
drawRuaViva = function (c, left, top, frente = false) {
  if (!frente) ACIDENTES.forEach(a => { if (a.x > left - 140 && a.x < left + 260 && a.y > top - 60 && a.y < top + EX + 160) drawAcidente(c, a); });
  _ruaVivaSemAcidente(c, left, top, frente);
};

// ---------- na saída da cidade, o carro passa por uma paisagem (o aterro de vez em quando) e só então abre o mapa ----------
let _saindo = 0;
const PAISAGENS = { cafezal: ['CAFEZAL', 'O cafezal vai até o morro!'], fazenda: ['FAZENDA', 'Olha as vaquinhas: muuu!'], lago: ['FURNAS', 'Quanta água! É o lago.'], girassol: ['GIRASSÓIS', 'Um mar de girassóis!'], aterro: ['ATERRO', 'Olha o aterro: é grandão!'],
  ipes: ['IPÊS', 'Ipê amarelo, rosa e branco!'], serra: ['SERRA', 'Olha a cachoeira lá na serra!'], milharal: ['MILHARAL', 'Tem pamonha nesse milharal.'], laranjal: ['LARANJAL', 'Quanta laranja no pé!'], capela: ['CAPELINHA', 'Uma capelinha branca no morro.'], cavalos: ['HARAS', 'Pocotó, pocotó!'], patos: ['LAGOA', 'Os patinhos em fila: quá, quá!'] };
const ORDEM_DA_SAIDA = ['cafezal', 'fazenda', 'ipes', 'lago', 'serra', 'girassol', 'cavalos', 'milharal', 'capela', 'aterro', 'laranjal', 'patos'];
function paisagemDaSaida(c, qual) {
  disc(c, 30, 40, 90, 34, '#6aaa6a'); disc(c, 220, 44, 100, 38, '#5a9a5a'); R(c, 0, 40, W, 72, '#8ac870');
  if (qual === 'cafezal') for (let l = 0; l < 4; l++) { const y = 36 + l * 11; R(c, 0, y + 6, W, 4, '#a87a52'); for (let x = -4 + (l % 2) * 7; x < W; x += 15) { disc(c, x, y + 3, 7, 6, '#24563a'); disc(c, x - 1, y + 1, 5, 4, '#337a4a'); R(c, x - 3, y + 2, 2, 2, '#d8303a'); R(c, x + 2, y + 5, 2, 2, '#d8303a'); } }
  else if (qual === 'fazenda') {
    R(c, 160, 22, 44, 28, '#c8503a'); R(c, 156, 16, 52, 8, '#8a3428'); R(c, 176, 32, 13, 18, '#5a2a20');
    [[34, 52], [86, 62], [128, 48]].forEach(([x, y], i) => { const m = Math.round(Math.sin(T / 30 + i) * 2); R(c, x - 11, y - 8, 22, 13, '#24243a'); R(c, x - 10, y - 7, 20, 11, '#f4f4f0'); R(c, x - 6, y - 6, 6, 6, '#3a3a48'); R(c, x + 5, y - 1, 4, 5, '#3a3a48'); R(c, x + 9, y - 13 + m, 10, 10, '#24243a'); R(c, x + 10, y - 12 + m, 8, 8, '#f4f4f0'); R(c, x + 12, y - 7 + m, 6, 3, '#f0a8b0'); [-8, -4, 4, 8].forEach(a => R(c, x + a, y + 5, 2, 6, '#24243a')); });
  } else if (qual === 'lago') {
    R(c, 0, 36, W, 38, '#4aa8e0'); for (let i = 0; i < 20; i++) R(c, (i * 47 + (T >> 2)) % 250 - 6, 40 + (i * 11) % 30, 9, 1, '#bfe8fa');
    const bx = (T * .35) % 300 - 30; R(c, bx, 52, 30, 6, '#8a4a2a'); R(c, bx + 14, 32, 2, 20, '#5a3a20'); for (let i = 0; i < 17; i++) R(c, bx + 16, 34 + i, 2 + (i >> 1) + (i >> 2), 1, '#ffffff');
  } else if (qual === 'girassol') for (let l = 0; l < 3; l++) for (let x = 4 + (l % 2) * 8; x < W; x += 17) { const y = 42 + l * 13 + ((x * 7) % 5); R(c, x, y, 2, 12, '#3a7a3a'); disc(c, x + 1, y - 1, 6, 6, '#f8c820'); disc(c, x + 1, y - 1, 3, 3, '#6a3a18'); }
  else if (qual === 'ipes') [['#f8c820', '#fae070'], ['#f07ab0', '#fab0d0'], ['#f4f4f8', '#ffffff'], ['#f8c820', '#fae070'], ['#f07ab0', '#fab0d0'], ['#f8c820', '#fae070']].forEach(([a, b], i) => { const x = 18 + i * 42, y = 34 + (i % 2) * 14; R(c, x - 2, y + 6, 4, 22, '#6a4428'); disc(c, x, y, 17, 13, a); disc(c, x - 5, y - 4, 8, 6, b); for (let k = 0; k < 4; k++) R(c, x - 14 + (k * 11 + (T >> 3)) % 30, y + 14 + (k * 7 + (T >> 2)) % 20, 2, 2, a); });
  else if (qual === 'serra') {
    [[50, 70], [140, 60], [215, 74]].forEach(([x, w], i) => { for (let y = 0; y < 52; y++) { const m = Math.round(w * (y + 6) / 58); R(c, x - (m >> 1), 12 + i * 4 + y, m, 1, i === 1 ? '#3f7a52' : '#528a5a'); } });
    R(c, 136, 30, 8, 40, '#8ad0f8'); for (let k = 0; k < 10; k++) R(c, 137 + (k * 3) % 6, 30 + (k * 9 + (T >> 1)) % 40, 2, 3, '#ffffff'); disc(c, 140, 71, 18, 5, '#4aa8e0'); disc(c, 140, 69, 8, 2, '#ffffff');
  } else if (qual === 'milharal') for (let l = 0; l < 3; l++) for (let x = 3 + (l % 2) * 5; x < W; x += 11) { const y = 36 + l * 13 + ((x * 3) % 4); R(c, x, y, 2, 18, '#5a9a3a'); R(c, x - 3, y + 4, 3, 2, '#7ac050'); R(c, x + 2, y + 8, 4, 2, '#7ac050'); R(c, x + 2, y + 2, 3, 7, '#f8d040'); R(c, x - 1, y - 3, 3, 4, '#e8c888'); }
  else if (qual === 'laranjal') for (let l = 0; l < 2; l++) for (let x = 14 + (l % 2) * 16; x < W; x += 34) { const y = 40 + l * 20; R(c, x - 2, y + 6, 4, 10, '#6a4428'); disc(c, x, y, 13, 11, '#24563a'); disc(c, x - 2, y - 2, 10, 8, '#337a4a'); [[-7, -1], [3, -5], [6, 4], [-3, 5]].forEach(([a, b]) => disc(c, x + a, y + b, 2, 2, '#f89020')); }
  else if (qual === 'capela') {
    disc(c, 150, 70, 80, 40, '#7abc62'); R(c, 130, 22, 40, 28, '#f4f4f0'); for (let i = 0; i < 12; i++) R(c, 150 - i * 2, 10 + i, i * 4 + 1, 1, '#b8503a'); R(c, 149, -2, 3, 13, '#6a4428'); R(c, 145, 2, 11, 3, '#6a4428'); R(c, 143, 34, 14, 16, '#6a4428'); disc(c, 150, 28, 4, 4, '#4a90c8');
    [[34, 52], [70, 60], [214, 56]].forEach(([x, y]) => { R(c, x - 1, y, 3, 12, '#6a4428'); disc(c, x, y - 3, 9, 8, '#3a8a4a'); });
  } else if (qual === 'cavalos') [[40, 54, '#8a4a2a'], [108, 62, '#f4f4f0'], [178, 50, '#3a2a22']].forEach(([x, y, cor], i) => { const p = Math.round(Math.sin(T / 8 + i * 2) * 2), O = '#24243a'; R(c, x - 13, y - 9, 24, 13, O); R(c, x - 12, y - 8, 22, 11, cor); R(c, x + 6, y - 20, 8, 14, O); R(c, x + 7, y - 19, 6, 12, cor); R(c, x + 10, y - 21, 10, 7, O); R(c, x + 11, y - 20, 8, 5, cor); R(c, x + 8, y - 22, 3, 4, '#c89858'); R(c, x + 5, y - 18, 3, 11, '#c89858'); R(c, x - 17, y - 7 + p, 5, 10, '#c89858'); [-10, -5, 3, 7].forEach((a, k) => R(c, x + a, y + 4, 2, 9 + (k % 2 ? p : -p), O)); R(c, x + 15, y - 19, 1, 1, O); });
  else if (qual === 'patos') {
    disc(c, 120, 58, 130, 20, '#4aa8e0'); for (let i = 0; i < 9; i++) R(c, (i * 53 + (T >> 2)) % 220 + 10, 48 + (i * 7) % 20, 8, 1, '#bfe8fa');
    for (let i = 0; i < 5; i++) { const x = (T * .25 + 150 - i * (i ? 20 : 0)) % 260 - 10, y = 58 + (((T >> 4) + i) & 1), k = i ? 1 : 1.5; disc(c, x, y, 6 * k, 4 * k, i ? '#f8d830' : '#ffffff'); disc(c, x + 5 * k, y - 5 * k, 3 * k, 3 * k, i ? '#f8d830' : '#ffffff'); R(c, x + 7 * k, y - 5 * k, 4, 2, '#f08020'); R(c, x + 5 * k, y - 6 * k, 1, 1, '#24243a'); }
  } else {
  // o aterro grande: os degraus gramados, os drenos e a célula do dia
  [[236, 52], [204, 40], [170, 28], [134, 16], [96, 4]].forEach(([w, y], n) => { R(c, 118 - w / 2 - 5, y + 8, w + 10, 6, '#3f7a42'); R(c, 118 - w / 2, y - 4, w, 13, n % 2 ? '#6ab85a' : '#7ac862'); });
  [70, 104, 140, 170].forEach(x => { R(c, x, -14, 2, 18, '#c8ccd8'); R(c, x - 2, -15, 6, 2, '#5a6270'); });
  R(c, 118, 50, 122, 26, '#a87a52'); disc(c, 180, 66, 52, 10, '#8a6444'); for (let i = 0; i < 30; i++) R(c, 136 + (i * 23) % 92, 59 + (i * 7) % 12, 3, 2, ['#f4f4f8', '#3a6ad0', '#d8403a', '#3a9a58'][i % 4]);
  const m = Math.sin(T / 20) * 10; R(c, 196 + m, 52, 16, 9, '#f2c230'); R(c, 200 + m, 45, 8, 8, '#24243a'); R(c, 201 + m, 46, 6, 6, '#bfe4f8'); R(c, 192 + m, 55, 3, 10, '#5a6270'); R(c, 196 + m, 61, 18, 4, '#24243a');
  caminhaoDeLixo(c, { p: 150 - m, fixo: 66, sentido: 1, len: 38, vert: false });
  for (let i = 0; i < 5; i++) { const x = (T * (.4 + i * .1) + i * 53) % 260 - 10, y = -24 + i * 7 + Math.sin(T / 20 + i) * 3; R(c, x - 3, y, 3, 1, '#24243a'); R(c, x, y + 1, 1, 1, '#24243a'); R(c, x + 1, y, 3, 1, '#24243a'); }
  }
}
function cenaDaSaida(c) {
  const f = Math.min(1, (performance.now() - _saindo) / 3600), noite = isNight();
  R(c, 0, -EX, W, EX + 112, noite ? '#2a2c5a' : '#bfe6fa'); nuvens(c, -EX + 8, .1, .7);
  const qual = ORDEM_DA_SAIDA[(S.saidas || 0) % ORDEM_DA_SAIDA.length], P5 = PAISAGENS[qual];
  paisagemDaSaida(c, qual);
  for (let x = 4; x < W; x += 12) R(c, x, 70, 2, 12, '#5a6270'); R(c, 0, 72, W, 1, '#5a6270'); R(c, 0, 77, W, 1, '#5a6270');
  R(c, 0, 82, W, 30, '#6a6e7a'); R(c, 0, 82, W, 2, '#d8d0c0'); for (let x = 0; x < W; x += 30) R(c, x, 97, 16, 2, '#f8d95e');
  placaEstrada(c, 44, 66, P5[0]);
  const volta = viagem.car && viagem.car.s === 'volta';   // saiu pela esquerda: atravessa da direita para a esquerda, na pista de cima
  c.save(); c.translate(Math.round(volta ? W + 40 - f * (W + 80) : -40 + f * (W + 80)), volta ? 95 : 100); c.scale(1.5, 1.5); drawCarrinho(c, 0, 0, volta ? 'volta' : 'lado'); c.restore();
  if (noite) R(c, 0, -EX, W, EX + 112, 'rgba(8,12,48,.4)');
  R(c, 0, 112, W, 48, '#24243a'); R(c, 2, 114, W - 4, 44, '#fffaf0'); Font.draw(c, 'Saindo da cidade...', 10, 121, '#303040'); Font.draw(c, P5[1], 10, 134, '#6a6a88');
}
const _mapaSemSaida = drawMapaEscolha;
drawMapaEscolha = function (c) { if (viagem.tela === 'saida') cenaDaSaida(c); else _mapaSemSaida(c); };
async function passarPeloAterro() {
  const v = viagem, toque = tapHandler; if (v.viuAterro) return; v.viuAterro = true;   // uma vez por passeio: repetir a cada saída parecia defeito
  v.tela = 'saida'; v.rota = null; tapHandler = null; _saindo = performance.now(); sfx('ok');
  await wait(3600); S.saidas = (S.saidas || 0) + 1; save(); tapHandler = toque;
}

// ---------- Fama, a cidade vizinha, na beira do lago de Furnas ----------
const LONGE = { fama: { k: 9, nome: 'FAMA', min: 35 } };
const longeDe = k => Object.keys(LONGE).find(id => LONGE[id].k === k);
REGIAO[9] = [[.77, .24], [.79, .16]]; ROTAS[9] = [-1, 9]; _regiaoCv = null;

// o lago largo, o outro lado com árvores
const lagoDeFama = (c, t, ate = 112) => {
  ceuDaqui(c); disc(c, 40, 46, 70, 9, '#5a9a5a'); disc(c, 130, 47, 80, 7, '#6aaa6a'); disc(c, 215, 45, 60, 10, '#4a8a52');
  R(c, 0, 46, 240, ate - 46, isNight() ? '#2a5a8a' : '#6ab4d8'); for (let i = 0; i < 22; i++) R(c, (i * 47 + (t >> 3)) % 232, 50 + (i * 13) % Math.max(10, ate - 54), 7, 1, '#c8ecff');
};
const deque = (c, y, cor = '#b88a58') => { R(c, 0, y, 240, 112 - y, cor); R(c, 0, y, 240, 3, '#8a6238'); for (let x = 0; x < 240; x += 20) R(c, x, y + 3, 1, 112 - y, '#8a6238'); };
const arvoreDeFama = (c, x, y) => { R(c, x - 2, y - 14, 4, 15, '#7a4a30'); disc(c, x, y - 20, 11, 10, '#2f7a48'); disc(c, x - 4, y - 23, 6, 5, '#5aaa62'); };
// a matriz azul-clara, de torre única com relógio e ponta branca, na praça de pedra
function igrejaDeFama(c, x, y, s = 1) {   // (x, y) = pé da porta
  c.save(); c.translate(x, y); c.scale(s, s);
  const az = '#bcd8ee', br = '#f8f8f4', O = '#24243a', vd = '#7a3a34';
  R(c, -41, -31, 82, 32, O); R(c, -40, -30, 80, 30, az); R(c, -40, -30, 80, 3, br); R(c, -40, -3, 80, 3, '#9a968e');
  [-33, -23, 19, 29].forEach(a => { R(c, a - 1, -21, 7, 15, br); R(c, a, -20, 5, 13, '#5a6a92'); R(c, a + 1, -23, 3, 3, br); });
  R(c, -15, -55, 30, 56, O); R(c, -14, -54, 28, 54, az); [-14, 12].forEach(a => R(c, a, -54, 2, 54, br)); R(c, -14, -32, 28, 2, br);
  R(c, -5, -16, 10, 16, br); R(c, -4, -15, 8, 15, vd); R(c, -3, -19, 6, 4, br); R(c, -2, -18, 4, 3, vd); [-11, 7].forEach(a => { R(c, a, -14, 4, 14, br); R(c, a + 1, -13, 2, 13, vd); });
  R(c, -4, -45, 8, 11, br); R(c, -3, -44, 6, 10, '#5a6a92'); disc(c, 0, -50, 3, 3, O); disc(c, 0, -50, 2, 2, br); R(c, 0, -51, 1, 2, O);
  for (let i = 0; i < 22; i++) { const w = Math.max(1, Math.round(13 * (1 - i / 22))); R(c, -w, -56 - i, w * 2, 1, i % 7 === 0 ? '#c8ccd4' : br); }
  R(c, 0, -83, 1, 6, O); R(c, -2, -81, 5, 1, O); [-14, 12].forEach(a => { R(c, a, -60, 2, 6, br); });
  for (let i = 0; i < 4; i++) { R(c, -16 - i * 3, i * 2, 32 + i * 6, 2, i % 2 ? '#c8bca8' : '#ded4c0'); }
  c.restore();
}
const casaraoDeFama = (c, x, y) => { R(c, x - 1, y - 27, 36, 28, '#24243a'); R(c, x, y - 26, 34, 26, '#e0ccac'); R(c, x - 3, y - 32, 40, 6, '#b85a3e'); R(c, x, y - 35, 34, 3, '#a84a32'); [4, 14, 24].forEach(a => { R(c, x + a, y - 22, 6, 7, '#6a8aa0'); R(c, x + a, y - 10, 6, 10, '#7a5a3a'); }); };
const barDaRita = (c, x, y) => { R(c, x - 31, y - 25, 62, 5, '#a8482e'); for (let i = 0; i < 62; i += 8) R(c, x - 31 + i, y - 20, 4, 3, '#f4e8d8'); [-29, 27].forEach(a => R(c, x + a, y - 20, 2, 20, '#7a5230')); R(c, x - 22, y - 10, 44, 10, '#c89a64'); R(c, x - 22, y - 10, 44, 2, '#7a5230'); const n = 'BAR DA RITA'; R(c, x - (Font.width(n) >> 1) - 3, y - 36, Font.width(n) + 6, 11, '#24243a'); Font.draw(c, n, x - (Font.width(n) >> 1), y - 34, '#fff6c0'); };
const flutuante = (c, x, y) => { R(c, x - 24, y, 48, 5, '#8a8e9a'); R(c, x - 22, y + 5, 10, 3, '#3a6ad0'); R(c, x + 12, y + 5, 10, 3, '#3a6ad0'); [-20, 18].forEach(a => R(c, x + a, y - 14, 2, 14, '#5a6270')); R(c, x - 23, y - 19, 46, 5, '#f2c230'); for (let a = -20; a < 20; a += 5) R(c, x + a, y - 6, 1, 6, '#c8ccd8'); R(c, x - 22, y - 6, 44, 1, '#c8ccd8'); };
const jetski = (c, x, y, s, t) => { R(c, x - s * 20, y + 2, 14, 2, '#ffffff'); R(c, x - 11, y - 3, 23, 6, '#24243a'); R(c, x - 10, y - 2, 21, 4, '#e83838'); R(c, x + s * 5, y - 7, 5, 5, '#24243a'); R(c, x - 5, y - 6, 9, 4, '#24243a'); disc(c, x - s * 2, y - 14, 3, 3, '#e8b896'); R(c, x - s * 2 - 3, y - 11, 6, 7, '#f8861a'); };
Object.assign(CENAS, {
  fama: (c, t) => { lagoDeFama(c, t, 80); flutuante(c, 152 + Math.round(Math.sin(t / 90) * 12), 66); jetski(c, (t >> 1) % 280 - 20, 54, 1, t);
    R(c, 0, 72, 240, 40, '#d8c8a8'); for (let y = 76; y < 112; y += 7) for (let x = (y % 14) ? 0 : 6; x < 240; x += 13) R(c, x, y, 11, 1, '#b8a684'); R(c, 0, 72, 240, 2, '#6aaa8a');
    arvoreDeFama(c, 66, 80); igrejaDeFama(c, 106, 84, .9); barDaRita(c, 170, 86); },
  fama_igreja: (c, t) => { lagoDeFama(c, t, 86); R(c, 0, 80, 240, 32, '#d8c8a8'); for (let y = 84; y < 112; y += 7) for (let x = (y % 14) ? 0 : 6; x < 240; x += 13) R(c, x, y, 11, 1, '#b8a684'); casaraoDeFama(c, 178, 80); arvoreDeFama(c, 78, 84); igrejaDeFama(c, 128, 84, 1.05); },
  fama_rita: (c, t) => { lagoDeFama(c, t, 74); jetski(c, 40, 62, 1, t); deque(c, 72); c.save(); c.translate(128, 80); c.scale(1.4, 1.4); barDaRita(c, 0, 0); c.restore(); [[78, 96], [180, 96]].forEach(([x, y]) => { R(c, x - 9, y, 19, 3, '#f4f4f8'); R(c, x, y + 3, 2, 9, '#8a8e9a'); disc(c, x - 3, y - 2, 2, 2, '#f8c030'); R(c, x + 2, y - 4, 3, 4, '#e8505a'); }); },
  fama_flutuante: (c, t) => { lagoDeFama(c, t, 78); igrejaDeFama(c, 34 - (t >> 4) % 20, 48, .4); jetski(c, 250 - (t % 300), 58, -1, t); deque(c, 76, '#a8a49c'); [6, 60, 176, 232].forEach(x => R(c, x, 30, 3, 46, '#5a6270')); R(c, 0, 24, 240, 8, '#f2c230'); R(c, 0, 62, 240, 2, '#c8ccd8'); for (let x = 4; x < 240; x += 14) R(c, x, 62, 1, 14, '#c8ccd8'); disc(c, 206, 66, 7, 7, '#f8861a'); disc(c, 206, 66, 3, 3, '#6ab4d8'); },
  fama_jetski: (c, t) => { lagoDeFama(c, t, 88); jetski(c, (t * 1.4) % 300 - 30, 58, 1, t); jetski(c, 270 - (t % 330), 72, -1, t); deque(c, 86); c.save(); c.translate(132, 90); c.scale(2.2, 2.2); jetski(c, 0, 0, -1, t); c.restore(); },
  fama_pesca: (c, t) => { lagoDeFama(c, t, 82); arvoreDeFama(c, 14, 62); const b = Math.sin(t / 12) > 0 ? 1 : 0; [[126, 64], [160, 72]].forEach(([x, y], i) => { c.fillStyle = '#3a3a46'; c.beginPath(); c.moveTo(x - 46, 84); c.lineTo(x, 40 + i * 8); c.lineTo(x + 1, 41 + i * 8); c.lineTo(x - 44, 84); c.fill(); R(c, x, 40 + i * 8, 1, y - 40 - i * 8, '#f4f4f8'); disc(c, x, y + b, 2, 2, '#e83838'); }); const p = (t % 260); if (p < 40) { const y = 72 - Math.sin(p / 40 * Math.PI) * 18; R(c, 176 + p / 3, y, 9, 4, '#a8b8c8'); R(c, 184 + p / 3, y - 1, 3, 6, '#8a9ab0'); } deque(c, 80); }
});
const LUGARES_DE_FAMA = [
  ['fama_igreja', 'A igreja do lago', 'A Matriz do Sagrado Coração de Jesus, azulzinha, olhando para a água.', [['Ver a torre', 'Ela olhou lá para cima até quase cair para trás. "Alto!", diz o dedinho.', 'C'], ['Subir a escadaria', 'Um degrau, mais um, mais um... no último ela bateu palma para ela mesma.', 'A', 'h'], ['Rezar um pouquinho', 'Juntou as mãozinhas no banco da igreja. Depois disse "amém" bem alto, e a igreja toda sorriu.', 'C']]],
  ['fama_rita', 'Bar da Rita', 'O Bar da Rita, na beira do lago. Mesa com vista para a água!', [['Comer peixinho', 'A Mamaleca separou um pedacinho sem espinha. Aprovadíssimo.', 'C'], ['Suco geladinho', 'Suco na mão, pé balançando, olho no lago. Vida boa.', 'B'], ['Ver os barcos chegarem', 'Um barco encostou para o almoço. Ela recebeu todo mundo com tchau.', 'S']]],
  ['fama_flutuante', 'Passeio de flutuante', 'Todo mundo de colete! O flutuante vai passear pelo lago de Furnas.', [['Colocar o colete', 'Colete afivelado. Ela virou uma bolinha laranja muito séria.', 'C'], ['Olhar a água', 'No colo e bem segura, ela viu a espuma do barco e não piscou.', 'S'], ['Apitar com o capitão', 'FOOOM! Ela levou um susto, pensou... e pediu de novo.', 'A']]],
  ['fama_jetski', 'Jet-ski', 'Os jet-skis no píer. O de vocês está desligado e amarrado: aqui é só para brincar de piloto.', [['Brincar de piloto', 'No colo do Papaleco, com o jet desligado, ela segurou o guidão e fez "vrummm" com a boca.', 'C'], ['Ver passar', 'Passou um jet levantando água. Ela apontou e gritou: "Uaaau!"', 'S'], ['Tchau para o piloto', 'Deu tchau e o piloto respondeu com uma buzinada.', 'B']]],
  ['fama_pesca', 'Pescaria', 'Silêncio que o peixe escuta! Pescaria na beira do lago.', [['Segurar a varinha', 'A varinha de brinquedo puxou! Era uma folha. Comemoraram igual.', 'C'], ['Ver o peixe pular', 'Um peixe pulou bem na frente. Ela olhou para o Papaleco como quem diz "viu aquilo?"', 'S'], ['Soltar o peixinho', 'Peixinho na água de volta. "Tchau, peixe. Vai pra casa."', 'C']]]];
PLACE_NAMES.fama = 'Fama, na beira do lago de Furnas'; NOMES_CURTOS.fama = 'FAMA'; VIAGEM.fama = LONGE.fama.min;
LUGARES_DE_FAMA.forEach(([id, nome]) => { PLACE_NAMES[id] = nome; });
CAR_DEST.fama = [['PAPALECO', 'Fama é aqui do lado! Vidro aberto para sentir o vento do lago.'], ['MAMALECA', 'Olha pela janela, filha.']];
CAR_VOLTA.fama = [['MAMALECA', 'Voltando para Alfenas, com cheirinho de lago no cabelo.'], ['PAPALECO', 'Bi-bi! Tchau, Fama.']]; CAR_CHEGADA.fama = 'Chegamos em Fama! Olha o tamanho desse lago!';
PLACES.fama = async function () {
  place.actors = [actor('papaleco', 18), actor('mamaleca', 48)]; place.lx = 216;
  await say('Chegamos em Fama, vizinha de Alfenas, na beira do lago de Furnas!', { who: 'PAPALECO' });
  const menu = async (titulo, acoes) => {
    const ajuda = socorro(), n = ajuda.length, r = await choose(ajuda.map(a => a[0]).concat(acoes, 'Tirar foto'), { cols: 2, prompt: avisoSocorro(ajuda) || titulo });
    if (r >= 0 && r < n) { await ajuda[r][1](); return -2; }
    if (r >= 0 && r - n === acoes.length) { await tirarFoto(); await flushAch(); await conferirDesejo(); return -2; }
    return r - n;
  };
  for (; ;) {
    const k = await menu('Onde vamos em Fama?', LUGARES_DE_FAMA.map(l => l[1]).concat('Ir embora'));
    if (k === -2) continue; if (k < 0 || k >= LUGARES_DE_FAMA.length) break;
    const [id, nome, fala, lista] = LUGARES_DE_FAMA[k];
    await fadeTo(1); place.bg = id; place.lx = 216; await fadeTo(0); await say(fala, { who: 'MAMALECA' });
    for (; ;) {
      const L = daIdade(lista), i = await menu(nome, L.map(a => a[0]).concat('Voltar'));
      if (i === -2) continue; if (i < 0 || i >= L.length) break;
      await fazerAcao({ who: 'MAMALECA', t: nome, semExtras: true }, L[i]);
    }
    await fadeTo(1); place.bg = 'fama'; place.lx = 216; await fadeTo(0);
  }
  place.lx = 190;
};
ICONE_CIDADE[9] = (c, x, y) => { disc(c, x + 2, y - 1, 19, 5, '#24243a'); disc(c, x + 2, y - 1, 18, 4, '#58b8e8'); igrejaDeFama(c, x - 6, y - 3, .34); R(c, x + 7, y - 3, 12, 3, '#a8582e'); R(c, x + 12, y - 15, 1, 12, '#4a3020'); for (let i = 0; i < 8; i++) R(c, x + 13, y - 14 + i, i, 1, '#ffffff'); };
const _regiaoSemLonge = drawRegiao;
drawRegiao = function (c) {
  _regiaoSemLonge(c);
  const v = viagem;
  Object.values(LONGE).forEach(({ k, nome }) => {
    const [x, y] = pontoRegiao(k), sel = v.cidade === k;
    if (sel) { c.globalAlpha = .55 + .25 * Math.sin(T / 10); disc(c, x, y - (compacto() ? 0 : 6), compacto() ? 14 : 24, compacto() ? 9 : 15, '#fff6a0'); c.globalAlpha = 1; }
    if (compacto()) { disc(c, x, y, 5, 5, '#24243a'); disc(c, x, y, 4, 4, '#ffffff'); disc(c, x, y, 2, 2, '#e8407a'); } else ICONE_CIDADE[k](c, x, y);
    placaNome(c, nome, x, y + 4, sel ? '#e8407a' : '#2a6aa8', '#ffffff');
  });
};
const _textoSemLonge = textoRegiao;
textoRegiao = function () { const id = longeDe(viagem.cidade); return id ? [LONGE[id].nome, 'Pertinho de Alfenas, no lago.'] : _textoSemLonge(); };
const _montarSemLonge = montarViagem;
montarViagem = function (id, volta, trecho) {
  const v = _montarSemLonge(id, volta, trecho), L = !trecho && LONGE[id]; if (!L) return v;
  v.total = 420; v.titulo = 'Indo para ' + (volta ? 'ALFENAS' : L.nome); v.coisas = v.coisas.filter(q => q.w < v.total - 90);
  v.placas = [[60, volta ? L.nome : 'ALFENAS', -1], [250, volta ? 'ALFENAS' : L.nome, 1]];
  return v;
};

// o aviso do sinal vermelho, no meio do alto da tela
const _viagemSemSinal = drawViagem;
drawViagem = function (c) {
  _viagemSemSinal(c);
  const v = viagem; if (!v || v.tela !== 'cidade' || v.estrada || !v.vermelho || T - v.vermelho > 5) return;
  const s = 'SINAL VERMELHO', w = Font.width(s) + 22, x = 120 - (w >> 1), y = 30;
  R(c, x - 1, y - 1, w + 2, 16, '#24243a'); R(c, x, y, w, 14, '#d8202c'); disc(c, x + 8, y + 7, 5, 5, '#24243a'); disc(c, x + 8, y + 7, 4, 4, '#ff6a70'); Font.draw(c, s, x + 16, y + 3, '#ffffff');
};
