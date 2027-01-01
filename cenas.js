'use strict';
// ===== Cenas: o nascimento da Lilívia (abertura) e o carrinho andando pela cidade =====
let nasc = null, viagem = null;

// carro pequeno de lado; dir = 1 (para a direita) ou -1
function drawCarro(c, x, y, dir, k = 1) {   // o carro da família: prata
  c.save(); c.translate(Math.round(x), Math.round(y)); c.scale(dir * k, k);
  R(c, -15, -10, 30, 10, '#4a4e5a'); R(c, -8, -16, 16, 7, '#4a4e5a');
  R(c, -13, -9, 26, 7, '#c6ccd6'); R(c, -14, -7, 28, 4, '#c6ccd6'); R(c, -7, -15, 14, 6, '#c6ccd6'); R(c, -13, -9, 26, 2, '#eef2f8'); R(c, -7, -15, 14, 1, '#eef2f8'); R(c, -14, -3, 28, 1, '#9098a8');
  R(c, -5, -14, 5, 5, '#5a86b0'); R(c, 2, -14, 4, 5, '#5a86b0'); R(c, -4, -13, 1, 2, '#cfe8f6'); R(c, 3, -13, 1, 2, '#cfe8f6');
  R(c, 12, -7, 2, 2, '#fff6a0'); R(c, -14, -7, 2, 2, '#e8404a');
  [-8, 8].forEach(w => { disc(c, w, -2, 3, 3, '#24242c'); R(c, w - 1, -3, 2, 2, '#e8e8f0'); });
  c.restore();
}

// ---------- nascimento ----------
function drawNascimento(c) {
  const n = nasc; if (!n) return;
  R(c, 0, 0, 240, 112, '#bfe6fa');
  [[24, 34], [208, 26]].forEach(([x, y], i) => { const xx = x + Math.sin(T / 90 + i * 3) * 6; disc(c, xx, y, 11, 5, '#ffffff'); disc(c, xx + 8, y + 2, 8, 4, '#ffffff'); });
  R(c, 0, 90, 240, 22, '#86cf62'); R(c, 0, 98, 240, 14, '#8a8a96'); for (let x = 4; x < 240; x += 24) R(c, x, 105, 12, 1, '#f8f8f4');
  const arvore = (x, y, r) => { R(c, x - 3, y - 14, 6, 14, '#8a5a38'); disc(c, x, y - 24, r, r, '#3f8f48'); disc(c, x - 4, y - 28, r >> 1, r >> 1, '#58a85c'); };
  arvore(20, 95, 13); arvore(42, 92, 10); arvore(198, 92, 11); arvore(222, 95, 14);
  // o hospital, só o lado de fora
  R(c, 56, 40, 128, 55, '#f6fafc'); R(c, 52, 36, 136, 6, '#c8d4e0'); R(c, 56, 93, 128, 2, '#a8b4c4');
  R(c, 112, 43, 16, 16, '#ffffff'); R(c, 117, 44, 6, 14, '#e84a4a'); R(c, 113, 48, 14, 6, '#e84a4a');
  [61, 76, 153, 168].forEach(x => [46, 72].forEach(y => { R(c, x, y, 11, 12, '#7aa8d8'); R(c, x + 1, y + 1, 9, 10, '#cfe8f6'); R(c, x + 5, y + 1, 1, 10, '#7aa8d8'); }));
  const hw = Font.width('HOSPITAL') + 10; R(c, 120 - (hw >> 1), 60, hw, 12, '#3a5a8a'); Font.draw(c, 'HOSPITAL', 120 - (Font.width('HOSPITAL') >> 1), 62, '#ffffff');
  R(c, 107, 74, 26, 21, '#8a9ab0'); R(c, 109, 76, 22, 19, n.porta ? '#2a3444' : '#cfe8f6'); if (!n.porta) R(c, 119, 76, 2, 19, '#8a9ab0');
  if (n.freada) [104, 108].forEach(y => R(c, 128, y, 40, 1, '#4a4a56'));   // marcas da freada
  if (n.carro !== null) {
    if (n.corre) for (let i = 0; i < 4; i++) R(c, n.carro - 34 - (i % 2) * 10 - i * 3, 90 + i * 5, 16, 1, '#ffffff');   // vento
    drawCarro(c, n.carro, 109, 1, 1.3);
    if (n.fumaca) [[-20, 106, 4], [-27, 103, 3], [22, 106, 3]].forEach(([dx, y, r], i) => disc(c, n.carro + dx, y - ((T >> 2) + i) % 4, r, r, '#e4e8ee'));
  }
  if (n.papa !== null) drawSized(c, n.papa.x, n.papa.y, 0.65, cc => drawPerson(cc, 0, 0, Object.assign({ t: T, ph: 1 }, PEOPLE.papaleco, { wave: false })));
  // data e cronômetro
  const data = NASCEU.getDate() + ' de ' + MESES[NASCEU.getMonth()].toLowerCase() + ' de ' + NASCEU.getFullYear(), hora = n.seg >= 60 ? '12:00:00' : '11:59:' + n.seg;
  box(c, 50, 2, 140, 31);
  Font.draw(c, data, 120 - (Font.width(data) >> 1), 7, '#6a6a88');
  c.save(); c.translate(120, 17); c.scale(1.5, 1.5); Font.draw(c, hora, -(Font.width(hora) >> 1), 0, n.seg >= 60 ? '#d0306a' : '#303040'); c.restore();
  // balões subindo
  if (n.baloes) {
    const cores = ['#e86a8a', '#f2c230', '#4a86d0', '#5aa86a', '#c07ad8'];
    for (let i = 0; i < 14; i++) {
      const t = T - n.baloes, x = 8 + (i * 37) % 226 + Math.sin((t + i * 20) / 18) * 4, y = 130 - ((t * (0.5 + (i % 3) * 0.15) + i * 23) % 150);
      if (y > 100 || y < 10 || (x > 44 && x < 196 && y < 42)) continue;
      R(c, x, y + 7, 1, 10, '#6a6a88'); disc(c, x, y, 5, 7, cores[i % 5]); R(c, x - 2, y - 4, 2, 2, 'rgba(255,255,255,.7)');
    }
  }
  box(c, 0, 112, W, 48);
}
async function cenaNascimento() {
  let pular = false;
  const ouvir = () => { const f = k => { if (k === 'b') pular = true; else if (nasc) waiters.push(f); }; waiters.push(f); };
  const passos = async (ms, fn) => { const t0 = performance.now(); while (!pular) { const k = Math.min(1, (performance.now() - t0) / ms); if (fn) fn(k); if (k >= 1) break; await wait(30); } };
  nasc = { seg: 50, carro: null, papa: null, porta: false, baloes: 0 };
  await fadeTo(1); mode = 'nasceu'; A = {}; await fadeTo(0);
  ouvir();
  await passos(1200);
  // chega voando, passa do hospital, freia e volta de ré até a porta
  if (!pular) { nasc.corre = true; tone(180, 0.6, 'sawtooth', 0.04); }
  await passos(750, k => { nasc.carro = -30 + k * 176; });
  nasc.corre = false; nasc.fumaca = nasc.freada = true; if (!pular) tone(1400, 0.35, 'sawtooth', 0.04);
  await passos(350, k => { nasc.carro = 146 + (1 - (1 - k) * (1 - k)) * 14; });
  await passos(500); nasc.fumaca = false;
  await passos(900, k => { if (!pular && Math.floor(k * 6) % 2 === 0) tone(880, 0.05, 'square', 0.02); nasc.carro = 160 - k * 62; });
  nasc.carro = 98; if (!pular) sfx('back');
  await passos(300);
  if (!pular) { nasc.papa = { x: 118, y: 108 }; sfx('ok'); }
  await passos(650, k => { nasc.papa = { x: 118 + k * 2, y: 108 - k * 13 }; });
  nasc.porta = true; await passos(400); nasc.papa = null; await passos(500); nasc.porta = false;
  for (let s = 51; s <= 60 && !pular; s++) { await passos(900); nasc.seg = s; tone(s === 60 ? 1047 : 660, 0.09, 'square', 0.05); }
  nasc.seg = 60; nasc.baloes = T; sfx('grow');
  playMelody(PARABENS.slice(0, 13), 0.24);
  await wait(900);
  await say('Lilívia nasceu!', { who: 'DRA. JORDANA' });
  await say('Parabéns, Papaleco e Mamaleca. É uma menina linda e cheia de saúde!', { who: 'DRA. JORDANA' });
  await fadeTo(1); nasc = null;
}

// ---------- carrinho pela cidade ----------
// carrinho visto de cima, com contorno, no estilo dos jogos de aventura
function drawCarrinho(c, x, y, sentido) {
  x = Math.round(x); y = Math.round(y);
  const O = '#24243a', V = '#c6ccd6', E = '#9098a8', L = '#eef2f8', J = '#5a86b0';   // prata, como o carro da abertura
  disc(c, x, y + 3, 13, 4, 'rgba(0,0,0,.22)');
  if (sentido === 'lado' || sentido === 'volta') {
    c.save(); c.translate(x, y); if (sentido === 'volta') c.scale(-1, 1);
    [-9, 7].forEach(w => { R(c, w - 3, -1, 7, 6, O); R(c, w - 1, 1, 3, 2, '#c8c8d4'); });
    R(c, -14, -10, 28, 13, O); R(c, -13, -9, 26, 11, V); R(c, -13, -1, 26, 3, E); R(c, -13, -9, 26, 2, L);
    R(c, -9, -19, 17, 11, O); R(c, -8, -18, 15, 9, V); R(c, -8, -18, 15, 2, L);
    R(c, -6, -15, 5, 6, J); R(c, 1, -15, 5, 6, J); R(c, 2, -14, 1, 3, '#fff');
    disc(c, -3, -12, 2, 2, '#e8b896'); R(c, -5, -15, 4, 2, '#4a281a');
    R(c, 11, -6, 3, 3, '#fff6a0'); R(c, -14, -6, 2, 3, '#f2a020'); c.restore();
  } else {
    const frente = sentido === 'baixo';
    [-6, 6].forEach(w => [-12, -1].forEach(h => { R(c, x + w, y + h, 1, 7, O); }));   // 11 de largura, como os outros: cabe na faixa
    R(c, x - 5, y - 18, 11, 23, O); R(c, x - 4, y - 17, 9, 21, V); R(c, x - 4, y - 17, 9, 2, L); R(c, x + 3, y - 15, 2, 19, E);
    R(c, x - 4, y - 12, 9, 11, O); R(c, x - 3, y - 11, 7, 9, L); R(c, x - 3, frente ? y - 5 : y - 11, 7, 4, J);
    if (frente) { R(c, x - 4, y + 1, 2, 3, '#fff6a0'); R(c, x + 3, y + 1, 2, 3, '#fff6a0'); disc(c, x - 1, y - 3, 2, 2, '#e8b896'); }
    else { R(c, x - 4, y + 1, 2, 2, '#f2a020'); R(c, x + 3, y + 1, 2, 2, '#f2a020'); }
  }
}
// PASSEAR > IR PARA O MAPA: o carro sai de casa e anda livre por Alfenas; na saída, escolhe a cidade. Devolve o lugar onde parou, ou null
async function escolherNoMapa(origem) {
  const lugares = destinosDeCarro().concat(TOWN.pontos.map(p => p.id), ['casa']).map(id => { const d = noMapa(id); return d && { id, x: d.x * 16 + 8, y: d.y * 16 }; }).filter(Boolean);
  const p0 = passoAtual(), pm = p0 && !p0.espera ? p0 : null, cv0 = S.convite && S.convite.dia === S.dia && !S.convite.feito ? S.convite : null;
  const convite = (pm && (origem || pm.em !== 'casa') && pm.em) || (cv0 && cv0.id) || null;
  const marcar = l => { viagem.sel = l; viagem.titulo = PLACE_NAMES[l.id]; };
  viagem = { escolhe: true, lugares, marcar, convite, motivo: pm ? 'Missão' : 'Convite', t0: T };
  const aqui = lugares.find(l => l.id === origem); const deOnde = aqui ? areaDe(aqui) : -1; estacionar(deOnde, aqui ? pedacoDe(aqui) : 0);
  if (aqui) { const [px, py] = portaDe(aqui); Object.assign(viagem.car, { x: px, y: py }); viagem.c = { x: px, y: py - 20 }; }
  await fadeTo(1); mode = 'mapa'; await fadeTo(0);
  tapHandler = toqueNoMapa;
  let res = null;
  for (; ;) {
    const k = await nextPress(), v = viagem;
    if (v.tela === 'regiao') {
      if (k === 'a') { const id = longeDe(v.cidade); if (id) { sfx('ok'); res = id; break; } await trocarDeCidade(v.cidade); }
      else if (k === 'b') voltarParaACidade();
      else if (k === 'left' || k === 'right' || k === 'up' || k === 'down') { const n = cidadeNaDirecao(v.cidade, k); if (n !== null) { v.cidade = n; v.t0 = T; sfx('ok'); } }
      continue;
    }
    if (k === 'b') { if (v.rota) { v.rota = null; v.chegarEm = null; continue; } sfx('back');
      if (v.de === deOnde) break;   // não mudou de cidade: volta para onde estava
      if (v.de < 0) { res = 'casa'; break; }
      const c = await choose(['Continuar em ' + NOME_CIDADE[v.de], 'Voltar para casa'], { cols: 1, rows: 2, prompt: 'E agora, para onde?' }); tapHandler = toqueNoMapa;
      if (c === 1) { await trocarDeCidade(-1); res = 'casa'; break; }
      continue; }
    if (k === 'bairros') { await escolherBairro(); continue; }
    if (k === 'fimdarua' || (k === 'chegou' && v.chegarEm === 'fimdarua')) { await escolherBairro(true); continue; }
    if (await teclaDoMapa(k)) continue;
    if (k === 'a') { if (v.perto) { sfx('ok'); res = v.perto.id; break; } irAte(v.sel); continue; }
    if (k === 'sair' || (k === 'chegou' && v.chegarEm === 'saida')) { await passarPeloAterro(); tapHandler = toqueNoMapa; abrirCidades(); }
    else if (k === 'chegou') { if (v.chegarEm) { res = v.chegarEm.id; break; } v.parado = false; }
  }
  tapHandler = null;
  await fadeTo(1); viagem = null; mode = 'home';
  if (!origem && (!res || res === 'casa')) { await fadeTo(0); return null; }
  return res;
}
// seta grande, com contorno, pulando sobre o lugar escolhido (a ponta fica em x, y)
function setaDestino(c, x, y) {
  const forma = (cor, g) => { R(c, x - 5 - g, y - 24 - g, 11 + g * 2, 12 + g * 2, cor); for (let i = 0; i < 12; i++) R(c, x - 11 + i - g, y - 13 + i, 23 - i * 2 + g * 2, 1 + g, cor); };
  forma('#24243a', 2); forma('#ffffff', 1); forma('#ff2a5a', 0); R(c, x - 3, y - 22, 3, 9, '#ff9ab0');
}
function drawViagem(c) {
  const v = viagem; if (!v) return;
  if (v.estrada) { drawEstrada(c); return; }
  drawMapaEscolha(c);
  if (v.tela === 'saida') return;   // a cena do aterro tem a própria legenda
  box(c, 0, 112, W, 48);
  if (S.letra) { legendaGrande(c, v.tela === 'regiao' ? textoRegiao()[0] : v.perto ? PLACE_NAMES[v.perto.id] : v.titulo, v.tela === 'regiao' ? 'B: voltar' : 'A: ir  B: sair'); return; }
  if (v.tela === 'regiao') { const [t, l] = textoRegiao(); Font.draw(c, t, 10, 121, '#303040'); Font.wrap(l, 222).slice(0, 1).forEach(q => Font.draw(c, q, 10, 134, '#6a6a88')); Font.draw(c, 'Toque na cidade. B: voltar', 10, 146, '#b0306a'); return; }
  Font.draw(c, (v.perto ? 'Chegamos: ' : 'A: ir para ') + nomeCurto((v.perto || v.sel).id) + (!v.perto && v.sel.id === v.convite ? ' (' + v.motivo.toLowerCase() + ')' : ''), 10, 122, '#303040');
  Font.draw(c, v.perto ? 'Aperte A para entrar.' : 'Setas ou toque: dirigir o carro.', 10, 136, '#6a6a88');
  Font.draw(c, v.perto ? (v.convite && v.convite !== v.perto.id ? v.motivo + ' em: ' + nomeCurto(v.convite) : 'Setas: continuar dirigindo.') : 'Toque na casa para ir. B: sair', 10, 147, '#b0306a');
}
async function mapaViagem(id, volta) { await viagemNaEstrada(id, volta); }   // toda ida de carro é pela estrada
