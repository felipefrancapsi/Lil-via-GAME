'use strict';
// ===== Novos interiores, profissões e personagens extras =====

// moto do Miguel (visão de cima, 20x14)
function drawMotoboy(c, x, y, dir, t) {
  const f = dir === 'left' ? -1 : 1, w = (t >> 2) & 1;
  const X = (dx, w2) => f > 0 ? x + dx : x + 20 - dx - w2;
  R(c, X(1, 5), y + 9, 5, 5, '#222'); R(c, X(14, 5), y + 9, 5, 5, '#222'); R(c, X(2 + w, 2), y + 11, 2, 2, '#999'); R(c, X(15 + w, 2), y + 11, 2, 2, '#999');
  R(c, X(3, 14), y + 6, 14, 5, '#e84a2a'); R(c, X(1, 6), y + 8, 6, 2, '#c03a1a');
  R(c, X(0, 8), y + 3, 8, 8, '#f2a030'); R(c, X(1, 6), y + 4, 6, 1, '#fff'); // caixa de coxinha
  R(c, X(9, 6), y - 1, 6, 8, '#2a6ab0'); R(c, X(9, 5), y - 7, 5, 6, '#f2c8a0'); R(c, X(9, 5), y - 9, 5, 4, '#e84a2a');
  R(c, X(13, 3), y - 5, 2, 1, '#222');
}
// Magal, o bebê do canudinho (sentado, 20 de largura)
function drawMagal(c, cx, fy, t) {
  // adulto em pé, do tamanho dos outros: careca, boné vermelho virado para trás, cerveja com canudo
  const skin = '#f2c8a0', sip = ((t >> 4) % 7) === 0 ? 1 : 0;
  drawPerson(c, cx, fy, { skin, hair: skin, style: 'short', top: '#f8d95e', bottom: '#3a4a78', shoe: '#3a2a22', t, ph: 2 });
  const bob = (Math.sin(t / 30 + 2) > 0.6) ? -1 : 0, ht = fy + bob - 40;
  // brilho na careca e boné
  R(c, cx - 3, ht + 1, 3, 1, '#fff5e0');
  R(c, cx - 7, ht - 1, 14, 5, '#c83a3a'); R(c, cx - 6, ht - 2, 12, 1, '#c83a3a'); R(c, cx - 8, ht + 3, 16, 1, '#a02a2a'); R(c, cx - 2, ht + 1, 4, 2, '#8a2020'); R(c, cx - 6, ht - 1, 3, 1, '#e86a6a');
  // copo de cerveja na mão direita, canudo até a boca
  const gy = ht + 8 - sip * 2;
  R(c, cx + 8, gy, 7, 10, '#fdf3d8'); R(c, cx + 9, gy + 3, 5, 6, '#f2b82a'); R(c, cx + 9, gy + 1, 5, 3, '#ffffff'); R(c, cx + 11, gy - 3, 1, 5, '#2a8a4a'); R(c, cx + 3, gy - 3, 9, 1, '#2a8a4a'); R(c, cx + 3, gy - 3, 1, 5, '#2a8a4a');
  R(c, cx + 7, gy + 5, 2, 3, skin);
}
// ---------- profissões: roupa e acessórios sobre a Lilívia adulta ----------
const JOBS = {
  chef: { name: 'Chef de cozinha', col: '#f4f4f4', colD: '#d8d8e0' },
  confeiteira: { name: 'Confeiteira', col: '#f6a6c4', colD: '#d8709a' },
  advogada: { name: 'Advogada', col: '#3a3a58', colD: '#2a2a40' },
  professora: { name: 'Professora', col: '#e8b84a', colD: '#c8942a' },
  medica: { name: 'Médica', col: '#fafafa', colD: '#dcdce6' },
  psicologa: { name: 'Psicóloga', col: '#b89ad8', colD: '#9873cc' },
  comerciante: { name: 'Dona de comércio', col: '#5aa86a', colD: '#3a8a4a' }
};
function paintTorso(c, cx, torsoTop, d, col, colD, from = 0) {
  for (let i = from; i < d.torso; i++) {
    const f = i / d.torso, hw = f < 0.4 ? 5 : f < 0.7 ? 6 : f < 0.9 ? 7 : 8;
    R(c, cx - hw, torsoTop + i, hw * 2, 1, i === d.torso - 1 ? colD : col);
  }
}
function jobDeco(c, cx, torsoTop, htop, d, job, t) {
  const J = JOBS[job]; if (!J) return;
  const ey = htop + (d.eyeY || 9);
  const glasses = () => {
    const k = '#383848';
    R(c, cx - 7, ey - 1, 5, 1, k); R(c, cx - 7, ey + 2, 5, 1, k); R(c, cx - 7, ey, 1, 2, k); R(c, cx - 3, ey, 1, 2, k);
    R(c, cx + 2, ey - 1, 5, 1, k); R(c, cx + 2, ey + 2, 5, 1, k); R(c, cx + 2, ey, 1, 2, k); R(c, cx + 6, ey, 1, 2, k); R(c, cx - 2, ey, 4, 1, k);
  };
  if (job === 'chef') {
    paintTorso(c, cx, torsoTop + 1, d, '#fff', '#d8d8e0'); R(c, cx - 1, torsoTop + 3, 1, 1, '#9a9aa8'); R(c, cx - 1, torsoTop + 6, 1, 1, '#9a9aa8'); R(c, cx - 1, torsoTop + 9, 1, 1, '#9a9aa8');
    R(c, cx - 7, htop - 1, 14, 3, '#f0f0f6'); R(c, cx - 6, htop - 8, 12, 8, '#ffffff'); R(c, cx - 4, htop - 11, 8, 4, '#ffffff'); R(c, cx - 6, htop - 3, 12, 1, '#d8d8e0');
  } else if (job === 'confeiteira') {
    R(c, cx - 5, torsoTop + 4, 10, d.torso - 4, '#f6a6c4'); R(c, cx - 5, torsoTop + 4, 10, 1, '#fff'); R(c, cx - 3, torsoTop + 8, 6, 3, '#d8709a'); R(c, cx - 4, torsoTop + 2, 1, 3, '#f6a6c4'); R(c, cx + 3, torsoTop + 2, 1, 3, '#f6a6c4');
    R(c, cx - 7, htop, 14, 3, '#f6a6c4'); [-5, -1, 3].forEach(x => R(c, cx + x, htop + 1, 1, 1, '#fff'));
  } else if (job === 'advogada') {
    paintTorso(c, cx, torsoTop + 1, d, '#3a3a58', '#2a2a40'); R(c, cx - 2, torsoTop + 1, 4, 6, '#fff'); R(c, cx - 1, torsoTop + 2, 2, 5, '#c0c0d0'); R(c, cx, torsoTop + 3, 1, 4, '#d6283a'); glasses();
  } else if (job === 'professora') {
    paintTorso(c, cx, torsoTop + 1, d, '#e8b84a', '#c8942a'); R(c, cx - 1, torsoTop + 1, 2, d.torso - 2, '#c8942a'); glasses();
    R(c, cx + 8, torsoTop + 5, 1, 12, '#8a5a38');
  } else if (job === 'medica') {
    paintTorso(c, cx, torsoTop + 1, d, '#fafafa', '#dcdce6'); R(c, cx - 2, torsoTop + 1, 4, 5, '#9ad0f0');
    R(c, cx - 4, torsoTop + 3, 1, 8, '#383848'); R(c, cx + 3, torsoTop + 3, 1, 8, '#383848'); R(c, cx - 4, torsoTop + 10, 8, 1, '#383848'); R(c, cx - 1, torsoTop + 11, 3, 2, '#9a9aa8');
    R(c, cx + 3, htop + 2, 3, 3, '#e84a4a'); R(c, cx + 4, htop + 1, 1, 5, '#e84a4a');
  } else if (job === 'psicologa') {
    paintTorso(c, cx, torsoTop + 1, d, '#b89ad8', '#9873cc'); R(c, cx - 1, torsoTop + 1, 2, d.torso - 2, '#9873cc'); glasses();
    R(c, cx + 6, torsoTop + 7, 6, 8, '#fff8e8'); R(c, cx + 6, torsoTop + 7, 6, 1, '#9873cc'); R(c, cx + 7, torsoTop + 10, 4, 1, '#c8c0b0'); R(c, cx + 7, torsoTop + 12, 4, 1, '#c8c0b0');
  } else if (job === 'artista') {
    paintTorso(c, cx, torsoTop + 1, d, '#c05ab0', '#9a4090'); R(c, cx - 5, torsoTop + 5, 10, d.torso - 5, '#fff8ee'); [['#e8505a', -4, 7], ['#4a9ae8', 1, 9], ['#f8c830', -1, 12]].forEach(([k, a, b]) => R(c, cx + a, torsoTop + b, 2, 2, k));
    R(c, cx - 8, htop - 1, 15, 3, '#c83a5a'); R(c, cx - 7, htop - 3, 12, 2, '#e8506a'); R(c, cx - 1, htop - 4, 2, 1, '#8a2a3a'); R(c, cx + 9, torsoTop + 4, 1, 9, '#8a5a38'); R(c, cx + 8, torsoTop + 2, 3, 3, '#4a9ae8');
  } else if (job === 'atleta') {
    paintTorso(c, cx, torsoTop + 1, d, '#f2c230', '#3a8a4a'); R(c, cx - 1, torsoTop + 1, 2, 4, '#3a8a4a'); R(c, cx - 3, torsoTop + 5, 1, 3, '#e8505a'); R(c, cx + 2, torsoTop + 5, 1, 3, '#e8505a'); disc(c, cx, torsoTop + 9, 2, 2, '#fff0a0');
    R(c, cx - 7, htop + 1, 14, 2, '#3a8a4a'); R(c, cx - 1, htop + 1, 2, 2, '#f2c230');
  } else if (job === 'biologa') {
    paintTorso(c, cx, torsoTop + 1, d, '#8a9a5a', '#6a7a40'); R(c, cx - 5, torsoTop + 5, 3, 3, '#6a7a40'); R(c, cx + 2, torsoTop + 5, 3, 3, '#6a7a40'); R(c, cx, torsoTop + 1, 1, d.torso - 2, '#5a6a34');
    R(c, cx - 10, htop + 1, 20, 2, '#c8b078'); R(c, cx - 6, htop - 4, 12, 5, '#dcc890'); R(c, cx - 6, htop - 1, 12, 1, '#6a7a40'); R(c, cx + 3, htop - 6, 3, 3, '#5ab85a');
  } else if (job === 'comerciante') {
    R(c, cx - 5, torsoTop + 4, 10, d.torso - 4, '#5aa86a'); R(c, cx - 5, torsoTop + 4, 10, 1, '#fff'); R(c, cx - 3, torsoTop + 9, 6, 4, '#3a8a4a');
    R(c, cx + 1, torsoTop + 2, 5, 3, '#fffaf0'); R(c, cx + 2, torsoTop + 3, 3, 1, '#383848');
    R(c, cx - 7, htop, 14, 3, '#5aa86a'); R(c, cx - 5, htop - 3, 10, 3, '#5aa86a');
  }
}

// ---------- interiores novos ----------
function drawInterior2(c, kind, t) {
  if (typeof CENAS !== 'undefined' && (CENAS[kind] || CIDADES[kind])) return drawCidadeCena(c, kind, t);
  if (typeof PONTOS !== 'undefined' && PONTOS[kind]) return drawTurismo(c, kind, t);
  if (kind === 'pizzaria') return drawPizzaria(c, t);
  if (kind === 'saopedro' || kind === 'missa' || kind === 'praca') return drawIgreja(c, kind, t);
  if (kind === 'estudio') return drawEstudio(c);
  if (kind === 'casaamalia' || kind === 'agnaldo' || kind === 'dede' || kind === 'pouso' || kind === 'napoliana' || kind === 'casaro') return drawInteriorFamilia(c, kind, t);
  const wave = (Math.sin(t / 20) * 1.5) | 0;
  if (kind === 'serra') {   // as vacas lá na montanha
    R(c, 0, 0, 240, 112, '#a8dcf4'); arcoNoCeu(c); disc(c, 210, 18, 9, 9, '#ffd84a');
    [[30, 16], [130, 22]].forEach(([x, y]) => { const xx = x + wave * 2; disc(c, xx, y, 16, 6, '#fff'); disc(c, xx + 12, y + 2, 14, 5, '#fff'); });
    disc(c, 60, 112, 110, 70, '#5a9a7a'); disc(c, 185, 116, 100, 84, '#4a8a6a'); R(c, 0, 92, 240, 68, '#78c868');
    for (let i = 0; i < 40; i++) R(c, (i * 47) % 238, 96 + (i * 13) % 55, 1, 3, '#5aaa50');
    [[46, 62, 1], [96, 80, -1], [150, 52, 1], [196, 70, -1]].forEach(([x, y, d], i) => {
      const pasta = ((t >> 5) + i) % 4 === 0 ? 4 : 0;
      R(c, x - 10, y - 8, 20, 10, '#ffffff'); R(c, x - 6, y - 8, 6, 5, '#24242c'); R(c, x + 3, y - 4, 5, 5, '#24242c');
      [-9, -5, 4, 8].forEach(dx => R(c, x + dx, y + 2, 2, 5, '#24242c'));
      const hx = x + d * 12; R(c, hx - 4, y - 12 + pasta, 8, 8, '#ffffff'); R(c, hx - 4, y - 6 + pasta, 8, 3, '#f8b0b8'); R(c, hx - 2, y - 10 + pasta, 1, 2, '#201008'); R(c, hx + 1, y - 10 + pasta, 1, 2, '#201008'); R(c, hx - 5, y - 13 + pasta, 2, 2, '#c8a878'); R(c, hx + 3, y - 13 + pasta, 2, 2, '#c8a878');
    });
    if ((t % 150) < 50) Font.draw(c, 'Muuu!', 140, 30, '#ffffff', '#383848');
    return;
  }
  if (kind === 'laranjais') return drawThermas(c, t);
  if (kind === 'clube_piscina') {   // piscina, toboágua, guarda-sol e coqueiro
    R(c, 0, 0, 240, 60, '#bfe6fa'); arcoNoCeu(c); disc(c, 116, 14, 8, 8, '#ffe066'); [[80, 14], [150, 10]].forEach(([x, y]) => { const xx = x + Math.sin(t / 90 + x) * 5; disc(c, xx, y, 11, 5, '#fff'); disc(c, xx + 9, y + 2, 8, 4, '#fff'); });
    R(c, 0, 40, 240, 72, '#86cf62'); R(c, 138, 34, 66, 19, '#c8683a'); R(c, 140, 36, 62, 1, '#fff'); R(c, 140, 50, 62, 1, '#fff'); R(c, 170, 34, 1, 19, '#fff'); for (let x = 140; x < 202; x += 4) R(c, x, 40, 1, 6, '#e8e8f0'); R(c, 138, 40, 66, 1, '#fff'); R(c, 0, 52, 240, 34, '#f4f0e4'); R(c, 6, 56, 190, 26, '#2a9ad8'); R(c, 9, 59, 184, 20, '#52c4ee');
    for (let i = 0; i < 14; i++) R(c, 14 + i * 13 + Math.round(Math.sin(t / 20 + i) * 3), 63 + (i % 3) * 6, 7, 1, '#c8f0ff');
    R(c, 0, 86, 240, 26, '#f0dcae'); for (let i = 0; i < 240; i += 16) R(c, i, 86, 1, 26, '#dcc690');
    // toboágua
    R(c, 222, 10, 4, 76, '#8a96a8'); R(c, 234, 10, 4, 76, '#8a96a8'); for (let y = 18; y < 84; y += 8) R(c, 224, y, 12, 2, '#8a96a8'); R(c, 212, 8, 28, 5, '#e8504a');
    for (let i = 0; i < 72; i++) { const x = 216 - i, y = 12 + i * 0.75; R(c, x, y, 3, 9, '#f8d030'); R(c, x, y, 3, 2, '#e8504a'); R(c, x, y + 8, 3, 2, '#e8504a'); }
    // guarda-sol e coqueiro
    R(c, 30, 30, 2, 26, '#8a5a34'); for (let i = 0; i < 9; i++) R(c, 31 - 4 - i * 2, 22 + i, 8 + i * 4, 1, i % 2 ? '#fff' : '#e8504a');
    R(c, 120, 18, 5, 36, '#8a5a34'); [[-14, 2], [14, 2], [-9, -8], [9, -8], [0, -11]].forEach(([dx, dy]) => disc(c, 122 + dx, 18 + dy, 11, 4, '#3a9a48')); disc(c, 119, 20, 3, 3, '#8a5830'); disc(c, 126, 21, 3, 3, '#8a5830');
    { const n = 'ALFENAS TÊNIS CLUBE', w = Font.width(n) + 8; placaNoAlto(c, 13, () => { R(c, 2, 1, w, 12, '#1f5a8a'); Font.draw(c, n, 6, 3, '#ffffff'); }); }
    return;
  }
  if (kind === 'quintal') {
    const nt = isNight();
    R(c, 0, 0, 240, 68, nt ? '#1a2250' : '#a8dcf4'); arcoNoCeu(c, 130, 72);
    if (nt) { [[20, 8], [62, 20], [104, 9], [150, 28], [214, 12]].forEach(([x, y]) => R(c, x, y, 2, 2, '#fff8c0')); disc(c, 205, 22, 9, 9, '#f4f0c8'); }
    else { disc(c, 205, 20, 10, 10, '#ffd84a'); [[40, 18], [122, 26]].forEach(([x, y]) => { const xx = x + wave * 2; disc(c, xx, y, 16, 6, '#ffffff'); disc(c, xx + 12, y + 2, 14, 5, '#ffffff'); }); }
    for (let x = 0; x < 240; x += 12) { R(c, x + 1, 48, 9, 24, '#f4ead8'); R(c, x + 3, 45, 5, 3, '#f4ead8'); }   // cerca
    R(c, 0, 54, 240, 3, '#d8c8a8');
    R(c, 0, 68, 240, 92, nt ? '#2f6a40' : '#78c868');
    for (let i = 0; i < 60; i++) R(c, (i * 47) % 238, 74 + (i * 13) % 80, 1, 3, nt ? '#3f8050' : '#5aaa50');
    R(c, 14, 30, 9, 50, '#8a5a34'); disc(c, 18 + wave, 26, 24, 18, '#3f8f48'); disc(c, 6 + wave, 36, 14, 11, '#4a9c52'); disc(c, 34 + wave, 36, 15, 11, '#4a9c52');   // árvore
    [[14, 20], [28, 30], [6, 36]].forEach(([x, y]) => disc(c, x + wave, y, 2, 2, '#e8404a'));
    [178, 194, 210, 226].forEach((x, i) => { R(c, x + 2, 76, 1, 12, '#2a7a38'); disc(c, x + 2 + (i & 1 ? wave : -wave), 75, 4, 4, ['#f06a8a', '#ffd23c', '#c070d8', '#ff8a3a'][i]); R(c, x + 1 + (i & 1 ? wave : -wave), 74, 2, 2, '#fff8e0'); });
    for (let i = 0; i < Math.min(8, (S && S.flores) || 0); i++) { const x = 46 + i * 14; R(c, x, 124, 1, 10, '#2a7a38'); disc(c, x, 123, 3, 3, ['#f06a8a', '#ffd23c', '#c070d8', '#ff8a3a'][i % 4]); R(c, x - 1, 122, 2, 2, '#fff8e0'); }   // flores que ela plantou
    for (let i = 0; i < 6; i++) { const x = (t / 4 + i * 7) % 50; R(c, 90 + x, 110, 2, 1, '#38261c'); R(c, 92 + x, 110, 1, 1, '#1a1008'); }   // formigas
    if (!nt) { const px = 150 + Math.round(Math.sin(t / 60) * 6), py = 40 + ((t >> 5) % 4 === 0 ? -2 : 0); disc(c, px, py, 5, 4, '#e8a020'); disc(c, px + 4, py - 3, 3, 3, '#e8a020'); R(c, px + 7, py - 3, 2, 1, '#d05010'); R(c, px + 5, py - 4, 1, 1, '#201008'); R(c, px - 6, py + 2 - ((t >> 3) & 1) * 3, 5, 2, '#b07010'); }   // passarinho
    return;
  }
  if (kind === 'carro') {
    // vista do banco de trás, olhando pelo para-brisa
    const nt = isNight(), tempo = tempoAgora(), fechado = tempo === 'chuva' || tempo === 'nublado';   // céu fechado: sem sol, sem lua
    const ceu = nt ? (fechado ? ['#161a30', '#20253e', '#2c324c'] : ['#10163a', '#1a2250', '#2a3068']) : tempo === 'chuva' ? ['#7c8ca0', '#92a2b4', '#a8b6c4'] : tempo === 'nublado' ? ['#a4b6c6', '#b8c8d4', '#ccd8e0'] : tempo === 'frio' ? ['#c4d8e6', '#d4e4ee', '#e4eef4'] : ['#7cc4ee', '#9ad6f4', '#bfe6f6'];
    for (let y = 0; y < 62; y += 2) R(c, 0, y, 240, 2, ceu[y < 20 ? 0 : y < 40 ? 1 : 2]);
    if (fechado) for (let i = 0; i < 6; i++) { const x = ((i * 56 - t * .4) % 336 + 336) % 336 - 40, cor = nt ? '#343a54' : tempo === 'chuva' ? '#5e6c80' : '#e6edf2'; disc(c, x, 13 + (i % 2) * 7, 26, 7, cor); disc(c, x + 16, 10 + (i % 2) * 7, 18, 7, cor); }
    else if (nt) { [[20, 8], [52, 22], [84, 10], [120, 26], [150, 6], [172, 30], [214, 12], [232, 28], [36, 34], [100, 38]].forEach(([x, y], i) => R(c, x, y, 1 + (i & 1), 1, ((t >> 4) + i) % 6 ? '#fff8c8' : '#8a90b8')); disc(c, 190, 18, 9, 9, '#f6eab0'); disc(c, 194, 16, 8, 8, '#10163a'); }
    else {
      disc(c, 190, 18, 9, 9, '#fff4b8');
      for (let i = 0; i < 4; i++) { const x = ((i * 70 - t * .5) % 300 + 300) % 300 - 40; disc(c, x, 14 + (i % 2) * 12, 18, 5, '#ffffff'); disc(c, x + 12, 11 + (i % 2) * 12, 12, 5, '#fff'); }
      if (tempo === 'arcoiris') drawArcoIris(c, 112, 56, 44);
    }
    disc(c, 50, 50, 70, 14, nt ? '#1c3a3c' : '#7ec47a'); disc(c, 180, 52, 80, 16, nt ? '#16302e' : '#6ab46a');
    for (let i = 0; i < 6; i++) { const x = ((i * 58 - t * 1.6) % 348 + 348) % 348 - 54; const h = 8 + (i % 3) * 3; R(c, x + 5, 44 - h + 6, 3, h, '#7a5a3a'); disc(c, x + 6, 42 - h + 4, 8, 7, i % 2 ? '#3f9a52' : '#4aa85c'); }
    // estrada em perspectiva
    for (let y = 46; y < 62; y++) { const k = (y - 46) / 16, hw = 14 + k * 70; R(c, 120 - hw, y, hw * 2, 1, '#5e5e6c'); R(c, 120 - hw, y, 2, 1, '#f4e8a0'); R(c, 120 + hw - 2, y, 2, 1, '#f4e8a0'); }
    for (let i = 0; i < 4; i++) { const p = ((i * 4 + t * .25) % 16); const y = 46 + p, w = 1 + p / 5; R(c, 120 - w / 2, y, w, 2 + p / 6, '#f4e8a0'); }
    tempoNoVidro(c, t);
    // teto, colunas e retrovisor
    R(c, 0, 0, 240, 7, '#2a2a3a'); R(c, 0, 0, 9, 66, '#2a2a3a'); R(c, 231, 0, 9, 66, '#2a2a3a');
    R(c, 106, 7, 28, 10, '#1c1c28'); R(c, 108, 9, 24, 6, '#9ac0d8'); R(c, 118, 7, 4, 3, '#1c1c28');
    // painel
    R(c, 0, 62, 240, 12, '#34344a'); R(c, 0, 62, 240, 2, '#4a4a64');
    R(c, 104, 66, 32, 5, '#22222f'); for (let i = 0; i < 4; i++) R(c, 108 + i * 7, 67, 4, 2, '#e8a050');
    // banco do motorista (Papaleco) e da carona (Mamaleca)
    R(c, 14, 54, 66, 58, '#3a4a78'); R(c, 14, 54, 66, 3, '#4a5c92'); R(c, 24, 46, 26, 14, '#3a4a78');
    disc(c, 48, 44, 11, 12, '#1a1210'); R(c, 40, 50, 16, 6, '#c8946c'); R(c, 36, 58, 24, 16, '#4a8a6a');
    R(c, 160, 54, 66, 58, '#3a4a78'); R(c, 160, 54, 66, 3, '#4a5c92'); R(c, 190, 46, 26, 14, '#3a4a78');
    disc(c, 190, 44, 12, 13, '#120e12'); R(c, 178, 46, 24, 20, '#120e12'); R(c, 184, 50, 12, 8, '#d8a884'); R(c, 178, 60, 26, 16, '#4a8a6a');
    // volante
    R(c, 44, 64, 24, 3, '#12121a'); R(c, 54, 66, 4, 8, '#12121a');
    // cadeirinha de bebê
    R(c, 88, 62, 64, 50, '#e07a9c'); R(c, 88, 62, 64, 4, '#f09ab8'); R(c, 94, 70, 52, 42, '#f4b8cc'); R(c, 88, 62, 5, 50, '#c8587c'); R(c, 147, 62, 5, 50, '#c8587c');
    return;
  }
  if (kind === 'nany') {
    R(c, 0, 0, 240, 112, '#eadcf6'); R(c, 0, 56, 240, 56, '#d8c0a0'); R(c, 0, 56, 240, 3, '#a88860');
    placaNoAlto(c, 30, () => { R(c, 8, 2, 62, 28, '#fff'); R(c, 10, 4, 58, 24, '#7a4aa8'); Font.draw(c, 'AÇAÍ', 28, 8, '#fff'); Font.draw(c, 'DA NANY', 14, 18, '#f8e060'); });
    for (let i = 0; i < 4; i++) { disc(c, 100 + i * 22, 44, 8, 6, '#6a2a8a'); R(c, 92 + i * 22, 44, 16, 8, '#f4f4f4'); R(c, 96 + i * 22, 36, 8, 3, i % 2 ? '#e84a6a' : '#f6d44a'); }
    R(c, 150, 18, 70, 28, '#cfe8f6'); R(c, 152, 20, 66, 24, '#9acaf0'); R(c, 184, 20, 2, 24, '#fff');
    R(c, 120, 70, 110, 8, '#b88858'); R(c, 124, 78, 6, 28, '#8a6038'); R(c, 220, 78, 6, 28, '#8a6038');
    [['#6a2a8a', 140], ['#8a4ab0', 170], ['#6a2a8a', 200]].forEach(([cl, x]) => { disc(c, x, 66, 9, 5, cl); R(c, x - 9, 64, 18, 4, '#f4f4f4'); });
    quadroDoMarlon(c, 82, 1, t || 0);
    disc(c, 60, 98, 52, 7, '#c8a0e0'); disc(c, 60, 98, 42, 5, '#e0c8f0');
    return;
  }
  if (kind === 'binho') {
    R(c, 0, 0, 240, 112, '#e4e8f0'); R(c, 0, 62, 240, 50, '#9a7a62'); R(c, 0, 62, 240, 3, '#6a4a38');
    for (let y = 72; y < 112; y += 10) R(c, 0, y, 240, 1, '#8a6a54');
    // janela com a cidade de São Paulo
    R(c, 78, 4, 84, 44, '#383848'); R(c, 81, 7, 78, 38, '#9ac8ea');
    [[83, 22], [95, 30], [107, 16], [121, 34], [133, 24], [146, 28]].forEach(([x, h], i) => { R(c, x, 45 - h, 11, h, i % 2 ? '#5a6a8a' : '#77849e'); for (let j = 48 - h; j < 43; j += 5) [2, 7].forEach(k => R(c, x + k, j, 2, 2, '#ffe890')); });
    // cantinho da tecnologia
    R(c, 6, 46, 58, 4, '#6a4a38'); R(c, 10, 50, 3, 14, '#6a4a38'); R(c, 57, 50, 3, 14, '#6a4a38'); R(c, 16, 22, 36, 22, '#24242c'); R(c, 18, 24, 32, 18, '#16324a');
    [['#58e088', 20, 27, 14], ['#48c8e8', 24, 31, 20], ['#f8d048', 24, 35, 12], ['#58e088', 20, 39, 18]].forEach(([k, x, y, w]) => R(c, x, y, w, 2, k)); R(c, 31, 44, 6, 2, '#24242c');
    // mapa do céu da Tia Carla
    disc(c, 204, 28, 24, 24, '#20204a'); disc(c, 204, 28, 20, 20, '#2c2c64');
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; R(c, Math.round(204 + Math.cos(a) * 17), Math.round(28 + Math.sin(a) * 17), 2, 2, '#f8d048'); }
    disc(c, 201, 26, 6, 6, '#f4ecc0'); disc(c, 204, 24, 5, 5, '#2c2c64'); R(c, 212, 34, 1, 5, '#fff'); R(c, 210, 36, 5, 1, '#fff');
    return;
  }
  if (kind === 'simone') {
    R(c, 0, 0, 240, 112, '#efe4f2'); R(c, 0, 62, 240, 50, '#c89c74'); R(c, 0, 62, 240, 3, '#8a5a38');
    for (let y = 72; y < 112; y += 10) R(c, 0, y, 240, 1, '#b88c64');
    // parede de sapos de pelúcia
    const sapo = (x, y, g) => { disc(c, x, y, 7 * g, 6 * g, '#8ccc3c'); disc(c, x - 4 * g, y - 6 * g, 3 * g, 3 * g, '#8ccc3c'); disc(c, x + 4 * g, y - 6 * g, 3 * g, 3 * g, '#8ccc3c'); R(c, x - 4 * g, y - 6 * g, g, g, '#24243a'); R(c, x + 4 * g - g, y - 6 * g, g, g, '#24243a'); R(c, x - 3 * g, y + g, 6 * g, g, '#3f7a2c'); };
    R(c, 8, 24, 96, 3, '#8a5a38'); R(c, 8, 46, 96, 3, '#8a5a38'); [[20, 17], [44, 17], [70, 17], [94, 17], [32, 39], [58, 39], [84, 39]].forEach(([x, y]) => sapo(x, y, 1));
    disc(c, 126, 16, 9, 8, '#e84a6a'); disc(c, 139, 16, 9, 8, '#e84a6a'); R(c, 122, 18, 21, 6, '#e84a6a'); R(c, 127, 24, 11, 4, '#e84a6a'); R(c, 131, 28, 3, 3, '#e84a6a');
    // manequim de cosplay e máquina de costura
    R(c, 176, 10, 3, 6, '#8a5a38'); R(c, 170, 15, 15, 16, '#4a6ac8'); R(c, 167, 31, 21, 16, '#e84a6a'); R(c, 176, 47, 3, 14, '#8a5a38'); R(c, 170, 60, 15, 2, '#8a5a38');
    R(c, 196, 46, 40, 4, '#8a5a38'); R(c, 200, 50, 3, 14, '#8a5a38'); R(c, 229, 50, 3, 14, '#8a5a38'); R(c, 204, 34, 24, 7, '#f4f4f8'); R(c, 222, 41, 6, 5, '#f4f4f8'); R(c, 204, 41, 4, 4, '#f4f4f8'); R(c, 205, 45, 1, 2, '#24243a'); disc(c, 230, 37, 3, 3, '#c8404a');
    return;
  }
  if (kind === 'vovosil') {
    R(c, 0, 0, 240, 112, '#f4ecd8'); R(c, 0, 62, 240, 50, '#d8b890'); R(c, 0, 62, 240, 3, '#a87a50');
    for (let y = 72; y < 112; y += 10) R(c, 0, y, 240, 1, '#c8a478');
    R(c, 92, 6, 56, 34, '#8a5a38'); R(c, 95, 9, 50, 28, '#bfe2f4'); R(c, 119, 9, 2, 28, '#fff'); disc(c, 108, 32, 9, 6, '#5aa86a'); disc(c, 134, 33, 8, 5, '#4a9a5a');
    const planta = (x, y, g) => { R(c, x - 6 * g, y, 12 * g, 9 * g, '#b86a4a'); R(c, x - 7 * g, y, 14 * g, 2 * g, '#d8885a'); disc(c, x, y - 7 * g, 8 * g, 7 * g, '#3f9c5c'); disc(c, x - 4 * g, y - 11 * g, 4 * g, 4 * g, '#58b874'); R(c, x + 2 * g, y - 12 * g, 2 * g, 2 * g, '#f68ab4'); };
    planta(14, 74, 2); planta(226, 74, 2); planta(84, 42, 1); planta(158, 42, 1);
    R(c, 74, 51, 94, 3, '#8a5a38');
    [[30, 14], [210, 14]].forEach(([x, y]) => { R(c, x, 0, 1, y, '#8a8a98'); R(c, x - 6, y, 12, 7, '#d8885a'); disc(c, x, y - 1, 7, 4, '#3f9c5c'); [-7, 6].forEach(a => R(c, x + a, y + 2, 2, 14, '#3f9c5c')); });
    R(c, 44, 10, 34, 3, '#8a5a38'); [46, 55, 64].forEach((x, k) => R(c, x, 1, 7, 9, ['#4a86d0', '#e8b83c', '#c85a6a'][k]));
    R(c, 176, 48, 24, 14, '#c8404a'); R(c, 183, 43, 10, 6, '#24243a'); R(c, 185, 45, 6, 4, '#f4ecd8'); R(c, 176, 53, 24, 2, '#8a2a30');
    return;
  }
  if (kind === 'consultorio') {
    R(c, 0, 0, 240, 112, '#e6dcc8'); R(c, 0, 62, 240, 50, '#b98a5e'); R(c, 0, 62, 240, 3, '#8a5a38');
    for (let y = 72; y < 112; y += 10) R(c, 0, y, 240, 1, '#a87a50');
    // estantes cheias de livros dos dois lados
    const cores = ['#a83a3a', '#3a5a8a', '#4a7a4a', '#c89030', '#6a4a8a', '#2a6a6a', '#8a4a2a', '#d8c8a0'];
    [[2, 70], [168, 70]].forEach(([x, w], e) => {
      R(c, x, 2, w, 62, '#6a4428'); R(c, x + 2, 4, w - 4, 58, '#4a2e1a');
      for (let p = 0; p < 4; p++) { const base = 17 + p * 15; for (let bx = x + 3, i = p + e * 3; bx < x + w - 6; i++) { const lw = 3 + (i % 3), h = 9 + ((i * 7) % 4); R(c, bx, base - h, lw, h, cores[(i * 3 + p) % 8]); R(c, bx, base - h + 2, lw, 1, '#f4e8c0'); bx += lw + 1; } R(c, x + 2, base, w - 4, 2, '#8a5a38'); }
    });
    // diploma, relógio e janela
    R(c, 82, 8, 30, 22, '#8a5a38'); R(c, 84, 10, 26, 18, '#fff8e8'); R(c, 88, 14, 18, 1, '#6a6a88'); R(c, 90, 18, 14, 1, '#6a6a88'); disc(c, 101, 23, 2, 2, '#c89030');
    R(c, 122, 6, 38, 30, '#8a5a38'); R(c, 124, 8, 34, 26, '#bfe2f4'); R(c, 140, 8, 2, 26, '#fff'); disc(c, 132, 28, 7, 5, '#5aa86a'); disc(c, 150, 29, 6, 4, '#4a9a5a');
    // duas poltronas, uma de frente para a outra
    [[92, '#3a6a5a', '#4a8270'], [148, '#8a4a3a', '#a86050']].forEach(([x, escuro, claro]) => {
      R(c, x - 18, 50, 36, 30, escuro); R(c, x - 15, 52, 30, 24, claro); R(c, x - 23, 68, 8, 30, escuro); R(c, x + 15, 68, 8, 30, escuro); R(c, x - 23, 66, 8, 3, claro); R(c, x + 15, 66, 8, 3, claro);
      R(c, x - 15, 80, 30, 14, claro); R(c, x - 15, 92, 30, 4, escuro); R(c, x - 20, 98, 3, 8, '#4a2e1a'); R(c, x + 17, 98, 3, 8, '#4a2e1a');
    });
    // mesinha com lenços e tapete
    disc(c, 120, 104, 66, 6, '#d8b8a0'); R(c, 113, 90, 14, 3, '#8a5a38'); R(c, 118, 93, 4, 11, '#6a4428'); R(c, 116, 84, 8, 6, '#cfe0f0'); R(c, 118, 81, 4, 3, '#ffffff');
    return;
  }
  if (kind === 'rayssa') {   // sala clara, com foto da festa do Benício, espelho e luz de gravar vídeo
    R(c, 0, 0, 240, 112, '#f7ece0'); R(c, 0, 60, 240, 52, '#dcb48c'); R(c, 0, 60, 240, 3, '#b98a60'); for (let x = 0; x < 240; x += 30) R(c, x, 63, 1, 49, '#cfa27a');
    R(c, 20, 8, 46, 34, '#ffffff'); R(c, 23, 11, 40, 28, '#e86a2a'); disc(c, 48, 24, 13, 13, '#eef4ff'); disc(c, 28, 14, 4, 4, '#8ec4f0'); disc(c, 34, 13, 4, 4, '#f6a04a'); disc(c, 58, 14, 4, 4, '#8ec4f0'); R(c, 40, 27, 14, 10, '#ffffff'); R(c, 42, 23, 10, 5, '#ffffff'); R(c, 46, 20, 2, 3, '#f2c230'); c.drawImage(ICON.note, 28, 24);
    R(c, 92, 6, 26, 50, '#c89a5a'); R(c, 94, 8, 22, 46, '#d4ecf6'); R(c, 97, 11, 3, 24, '#f4fcff'); R(c, 102, 11, 1, 18, '#f4fcff');
    R(c, 226, 34, 2, 62, '#3a3a48'); disc(c, 227, 24, 11, 11, '#ffffff'); disc(c, 227, 24, 8, 8, '#fff4d0'); disc(c, 227, 24, 6, 6, '#f7ece0'); R(c, 225, 19, 4, 9, '#202028'); R(c, 220, 96, 14, 2, '#3a3a48');
    R(c, 138, 42, 74, 24, '#8fb0c8'); R(c, 133, 50, 12, 26, '#7494ac'); R(c, 205, 50, 12, 26, '#7494ac'); R(c, 145, 54, 60, 14, '#a8c4d8'); R(c, 150, 36, 11, 10, '#f29a4a'); R(c, 164, 38, 10, 8, '#ffffff');
    disc(c, 110, 100, 74, 8, '#f0c49a'); disc(c, 110, 100, 62, 6, '#fbe2c4'); disc(c, 78, 104, 5, 5, '#ffffff'); R(c, 76, 102, 3, 3, '#2a2a34'); R(c, 81, 105, 2, 2, '#2a2a34');
    return;
  }
  if (kind === 'kadu') {   // cortinas claras, sofá branco e, no Natal, a árvore
    R(c, 0, 0, 240, 112, '#ddd4c4'); for (let x = 0; x < 240; x += 9) { R(c, x, 0, 3, 66, '#ece4d6'); R(c, x + 6, 0, 2, 66, '#c8bca8'); } R(c, 0, 5, 240, 3, '#a89a84');
    R(c, 0, 66, 240, 46, '#d8d4cc'); R(c, 0, 66, 240, 2, '#b4aea2'); for (let i = 0; i < 6; i++) R(c, i * 44 + 10, 68, 1, 44, '#c8c4ba'); R(c, 0, 86, 240, 1, '#c8c4ba');
    R(c, 14, 40, 104, 22, '#ffffff'); R(c, 14, 40, 104, 2, '#e4e0d8'); R(c, 66, 42, 1, 18, '#dcd8ce'); R(c, 12, 60, 108, 12, '#f6f4ee'); R(c, 12, 70, 108, 2, '#d0cabe'); [8, 118].forEach(x => { R(c, x, 46, 6, 34, '#9a5c34'); R(c, x, 46, 6, 2, '#b87a4c'); }); R(c, 26, 48, 13, 11, '#2f8a5c'); R(c, 92, 48, 13, 11, '#e8b8a0');
    disc(c, 120, 102, 86, 8, '#a8d4b8'); disc(c, 120, 102, 76, 6, '#c8e8d2'); [['#e84a50', 146, 94], ['#f8c030', 153, 94], ['#4a86d0', 149, 87]].forEach(([k, x, y]) => { R(c, x, y, 7, 7, k); R(c, x, y, 7, 1, 'rgba(255,255,255,.4)'); });
    if (ehNatal()) { disc(c, 160, 82, 24, 5, '#2f8a5c'); drawPinheiro(c, 160, 82, 1.9); bolasDaArvore(c, 160, 82, 1.9); presenteBox(c, 134, 86, '#c8303a', '#f8d95e'); presenteBox(c, 176, 87, '#ffffff', '#2f8a5c', 9); }
    else { R(c, 153, 64, 16, 17, '#c8875a'); R(c, 151, 62, 20, 4, '#dca070'); [[-9, 48], [9, 47], [0, 38], [-5, 56], [6, 56]].forEach(([a, y]) => { disc(c, 161 + a, y, 6, 8, '#3f8f58'); R(c, 160 + a, y - 4, 1, 9, '#7ac08a'); }); }
    return;
  }
  if (kind === 'decor') {
    drawSalaDecor(c, salaDaLoja()); R(c, 0, 0, 240, 5, '#f4ece0'); const t1 = 'IRAÍDES DECOR', w = Font.width(t1); placaNoAlto(c, 19, () => { R(c, 154, 6, w + 10, 13, '#b8863a'); R(c, 155, 7, w + 8, 11, '#fffaf0'); Font.draw(c, t1, 159, 9, '#2a7040'); });
    return;
  }
  if (kind === 'casaedson') {   // sala grande, com o bom gosto da Tia Iraídes: cortina de folhas, espelho, fotos e a estante de bichos da Isabella
    R(c, 0, 0, 240, 112, '#fbf0dc'); for (let x = 6; x < 240; x += 12) R(c, x, 4, 1, 56, '#f2e2c4'); R(c, 0, 60, 240, 52, '#b87c4c'); R(c, 0, 58, 240, 3, '#ffffff'); for (let i = 0; i < 9; i++) R(c, i * 28 + 6, 62, 1, 50, '#a66c3e');
    R(c, 12, 8, 34, 34, '#8a6038'); R(c, 14, 10, 30, 30, '#a8dcf8'); R(c, 14, 32, 30, 8, '#8acc84'); R(c, 28, 10, 2, 30, '#8a6038'); R(c, 4, 5, 50, 3, '#d8a850'); [4, 42].forEach(x => { R(c, x, 8, 12, 44, '#2a3820'); [[2, 5], [7, 10], [2, 16], [7, 22], [2, 28], [7, 34], [2, 39]].forEach(([a, b]) => { R(c, x + a, 8 + b, 4, 1, '#8ac83a'); R(c, x + a + 1, 7 + b, 1, 3, '#5a9a2c'); }); });
    R(c, 66, 6, 58, 28, '#b8863a'); R(c, 68, 8, 54, 24, '#e4f0f8'); [['#d89a6c', '#4a4650', '#7a1a3a'], ['#dba684', '#4e3426', '#3a5a2a'], ['#e4b08c', '#1a1210', '#24242e'], ['#e4b08c', '#1a1210', '#1f2a44'], ['#ecc3a4', '#3e2a20', '#ffffff']].forEach(([p, h, r], i) => { const x = 71 + i * 10, y = i % 2 ? 15 : 13; R(c, x, y, 8, 5, h); R(c, x + 1, y + 2, 6, 6, p); R(c, x + 2, y + 4, 1, 1, '#22120c'); R(c, x + 5, y + 4, 1, 1, '#22120c'); R(c, x, y + 8, 8, 32 - y - 8, r); });
    disc(c, 146, 20, 11, 13, '#c8921c'); disc(c, 146, 20, 9, 11, '#c4e8f4'); for (let i = 0; i < 6; i++) R(c, 142 + i, 24 - i * 2, 2, 2, '#f4fcff');
    R(c, 170, 24, 62, 3, '#8a6038'); R(c, 170, 42, 62, 3, '#8a6038'); [['#e8505a', 172, 13], ['#4a86d0', 177, 11], ['#3ab070', 182, 14], ['#f8c030', 187, 12]].forEach(([k, x, y]) => R(c, x, y, 4, 24 - y, k)); disc(c, 204, 19, 5, 5, '#c88a50'); disc(c, 200, 14, 2, 2, '#8a5a30'); disc(c, 208, 14, 2, 2, '#8a5a30'); R(c, 202, 18, 1, 1, '#22120c'); R(c, 206, 18, 1, 1, '#22120c'); disc(c, 221, 20, 5, 4, '#ffffff'); R(c, 217, 10, 2, 7, '#ffffff'); R(c, 223, 10, 2, 7, '#ffffff'); R(c, 219, 19, 1, 1, '#22120c'); R(c, 223, 19, 1, 1, '#22120c');
    disc(c, 182, 38, 6, 4, '#4a9a5c'); R(c, 189, 36, 5, 4, '#a8d070'); R(c, 178, 42, 8, 1, '#4a9a5c'); R(c, 206, 32, 16, 10, '#ffffff'); R(c, 212, 33, 4, 8, '#3aa870'); R(c, 210, 35, 8, 4, '#3aa870');
    R(c, 225, 31, 7, 5, '#f8d040'); R(c, 223, 32, 2, 3, '#d8a020'); R(c, 232, 32, 2, 3, '#d8a020'); R(c, 227, 36, 3, 3, '#d8a020'); R(c, 225, 39, 7, 3, '#6a4028'); R(c, 226, 32, 2, 3, '#fff4b0');
    disc(c, 112, 102, 98, 8, '#3f7a50'); disc(c, 112, 102, 90, 6, '#5a9a68');
    return;
  }
  if (kind === 'casapetrous') {   // sala do casal: foto do casamento, medalhas, barra na porta e, com o Pietro a caminho, o berço
    R(c, 0, 0, 240, 112, '#e6eef6'); R(c, 0, 58, 240, 54, '#d4aa7c'); R(c, 0, 58, 240, 3, '#a47c50'); for (let x = 0; x < 240; x += 26) R(c, x, 61, 1, 51, '#c69a6c');
    R(c, 14, 8, 40, 32, '#a8703c'); R(c, 16, 10, 36, 28, '#fdf4e8'); disc(c, 27, 23, 4, 4, '#dda582'); R(c, 23, 28, 9, 10, '#24243a'); R(c, 27, 28, 1, 5, '#ffffff'); disc(c, 40, 20, 5, 5, '#1e1416'); disc(c, 40, 21, 3, 4, '#f0cbb0'); R(c, 35, 26, 11, 12, '#ffffff'); c.drawImage(ICON.heart, 30, 11);
    R(c, 70, 24, 44, 3, '#8a5a34'); [['#f8c030', 73], ['#d8e0ec', 83], ['#d8904a', 93], ['#f8c030', 103]].forEach(([k, x], i) => { if (i % 2) { R(c, x, 16, 7, 5, k); R(c, x + 2, 21, 3, 3, k); } else { R(c, x + 1, 27, 2, 7, '#e8505a'); R(c, x + 3, 27, 2, 7, '#4a86d0'); disc(c, x + 3, 37, 3, 3, k); } });
    R(c, 126, 6, 40, 54, '#a8784c'); R(c, 129, 10, 34, 50, '#b8d8c8'); R(c, 129, 40, 34, 20, '#8abf9a'); R(c, 124, 13, 44, 3, '#5a6070'); R(c, 124, 11, 4, 7, '#24243a'); R(c, 164, 11, 4, 7, '#24243a');
    R(c, 52, 46, 70, 22, '#4a78a8'); R(c, 48, 52, 11, 24, '#3a6490'); R(c, 115, 52, 11, 24, '#3a6490'); R(c, 59, 56, 56, 12, '#6a98c8'); R(c, 62, 46, 12, 11, '#f8c030'); R(c, 100, 47, 11, 10, '#e86a8a');
    if (fasePietro()) { R(c, 196, 44, 40, 3, '#ffffff'); R(c, 196, 62, 40, 8, '#ffffff'); for (let i = 0; i < 9; i++) R(c, 197 + i * 5, 47, 2, 15, '#ffffff'); R(c, 198, 57, 36, 5, '#bcdcf4'); R(c, 196, 70, 3, 8, '#e4e8f0'); R(c, 233, 70, 3, 8, '#e4e8f0'); R(c, 215, 14, 1, 10, '#c8ccd8'); R(c, 204, 24, 24, 1, '#c8ccd8'); ['#e84a50', '#f8c030', '#4a86d0'].forEach((k, i) => { R(c, 206 + i * 9, 25, 1, 5, '#c8ccd8'); disc(c, 206 + i * 9, 32 + Math.round(Math.sin(t / 20 + i)), 3, 3, k); }); }
    else { R(c, 206, 50, 14, 14, '#e8e4dc'); R(c, 204, 48, 18, 3, '#ffffff'); [[-8, 34], [8, 33], [0, 26], [-4, 42], [5, 42]].forEach(([a, y]) => disc(c, 213 + a, y, 5, 7, '#4a9a5c')); }
    disc(c, 116, 102, 78, 8, '#8aa8d0'); disc(c, 116, 102, 68, 6, '#b4c8e4');
    return;
  }
  if (kind === 'academia') {   // espelho, barras, saco de pancada, bola e tatame colorido
    R(c, 0, 0, 240, 112, '#dfe4ea'); R(c, 0, 2, 240, 3, '#3a4a78'); R(c, 0, 5, 240, 1, '#f8c030'); R(c, 0, 64, 240, 48, '#5a6070'); R(c, 0, 64, 240, 3, '#3e4454'); for (let i = 0; i < 90; i++) R(c, (i * 67) % 240, 69 + (i * 29) % 42, 1, 1, i % 3 ? '#6c7284' : '#828898');
    R(c, 8, 12, 78, 46, '#9aa4b4'); R(c, 10, 14, 74, 42, '#cfe6f2'); [[18, 0], [24, 0], [58, 1]].forEach(([x]) => { for (let i = 0; i < 26; i++) R(c, x + 14 - (i >> 1), 18 + i, 2, 1, '#e8f6fc'); }); R(c, 46, 14, 2, 42, '#9aa4b4');
    R(c, 96, 26, 44, 3, '#4a5060'); R(c, 96, 42, 44, 3, '#4a5060'); R(c, 98, 22, 3, 42, '#2e3240'); R(c, 135, 22, 3, 42, '#2e3240'); [['#e84a50', 103], ['#f8c030', 114], ['#4a86d0', 125]].forEach(([k, x], i) => { [22, 38].forEach(y => { R(c, x, y - (i % 2), 3, 6, k); R(c, x + 6, y - (i % 2), 3, 6, k); R(c, x + 3, y + 2, 3, 2, '#c8ccd8'); }); });
    { const w = 'FORÇA!', l = Font.width(w); placaNoAlto(c, 20, () => { R(c, 118 - (l >> 1) - 4, 9, l + 8, 11, '#3a4a78'); Font.draw(c, w, 118 - (l >> 1), 11, '#f8d95e'); }); }
    const g = Math.round(Math.sin(t / 26) * 3); R(c, 150, 7, 22, 3, '#3e4454'); for (let i = 0; i < 12; i++) R(c, 160 + Math.round(g * i / 12), 10 + i, 1, 1, '#4a5060'); R(c, 153 + g, 22, 16, 36, '#a01c28'); R(c, 154 + g, 21, 14, 38, '#c8303a'); R(c, 156 + g, 24, 2, 30, '#e05a60'); R(c, 153 + g, 30, 16, 2, '#f4f4f8'); R(c, 153 + g, 48, 16, 2, '#f4f4f8');
    R(c, 184, 36, 48, 3, '#c8ccd8'); [[186, 9], [192, 6], [220, 6], [226, 9]].forEach(([x, h]) => { R(c, x, 37 - h, 4, h * 2 + 1, '#24242e'); R(c, x, 37 - h, 1, h * 2 + 1, '#4a4a58'); }); R(c, 196, 38, 3, 27, '#3e4454'); R(c, 218, 38, 3, 27, '#3e4454'); R(c, 194, 58, 30, 5, '#2a3658'); R(c, 194, 57, 30, 2, '#4a86d0');
    ['#e86a8a', '#f8c030', '#5ac07a', '#4a9ad8'].forEach((k, i) => { R(c, 20 + i * 50, 92, 50, 20, tom(k, .92)); R(c, 20 + i * 50, 92, 50, 2, tom(k, 1.15)); R(c, 20 + i * 50, 92, 1, 20, tom(k, .75)); });
    disc(c, 224, 84, 13, 13, '#8a5ac8'); disc(c, 224, 84, 12, 12, '#a878e0'); disc(c, 219, 79, 3, 3, '#d8bcf8');
    return;
  }
  if (kind === 'jhow') {
    R(c, 0, 0, 240, 112, '#f8e6d6'); R(c, 0, 58, 240, 54, '#d6b08a'); R(c, 0, 58, 240, 3, '#a88860');
    // quadro do casamento (9 anos) e janela
    R(c, 18, 8, 44, 36, '#fff8e8'); R(c, 21, 11, 38, 30, '#f2c8b8'); disc(c, 34, 26, 6, 6, '#e8a890'); disc(c, 46, 26, 6, 6, '#c88870'); c.drawImage(ICON.heart, 34, 14);
    R(c, 96, 8, 40, 28, '#a8d8f0'); R(c, 98, 10, 36, 24, '#cfeaf8'); R(c, 115, 10, 2, 24, '#fff');
    // sofá
    R(c, 150, 38, 78, 26, '#c8706a'); R(c, 146, 46, 12, 28, '#a85650'); R(c, 220, 46, 12, 28, '#a85650'); R(c, 156, 50, 64, 14, '#de8c84');
    R(c, 158, 28, 10, 10, '#f2c230'); R(c, 172, 30, 10, 8, '#5aa8d8');
    // tapete e brinquedos da Pérola
    disc(c, 120, 100, 72, 8, '#e8c0b0'); disc(c, 120, 100, 60, 6, '#f4d8cc');
    R(c, 70, 94, 6, 6, '#e86a6a'); R(c, 76, 94, 6, 6, '#4a86d0'); R(c, 73, 88, 6, 6, '#f2c230');
    return;
  }
  if (kind === 'nana') {
    R(c, 0, 0, 240, 112, '#dff6ee'); R(c, 0, 58, 240, 54, '#d8b88c'); R(c, 0, 58, 240, 3, '#a88860');
    R(c, 20, 10, 40, 34, '#fff8e0'); R(c, 24, 14, 32, 26, '#f6c8d8'); disc(c, 40, 27, 8, 8, '#f6d070');
    R(c, 100, 8, 36, 26, '#a8d8f0'); R(c, 102, 10, 32, 22, '#cfeaf8'); R(c, 117, 10, 2, 22, '#fff');
    R(c, 160, 40, 70, 24, '#4aa890'); R(c, 156, 48, 12, 24, '#3a8870'); R(c, 222, 48, 12, 24, '#3a8870'); R(c, 166, 50, 56, 12, '#6ac8b0');
    R(c, 150, 20, 8, 16, '#e86a6a'); R(c, 160, 24, 8, 12, '#4a86d0'); R(c, 170, 18, 8, 18, '#f2c230');
    disc(c, 110, 98, 70, 8, '#f6d8a8'); disc(c, 110, 98, 58, 6, '#fceac8');
    R(c, 40, 92, 6, 6, '#e86a6a'); R(c, 46, 92, 6, 6, '#4a86d0'); R(c, 43, 86, 6, 6, '#f2c230');
    return;
  }
  if (kind === 'lago') {
    for (let y = 0; y < 52; y += 2) R(c, 0, y, 240, 2, y < 18 ? '#8fd0f4' : y < 36 ? '#aee0f8' : '#cdeefa'); arcoNoCeu(c, 130, 70);
    disc(c, 30, 20, 11, 11, '#fff4b8');
    for (let i = 0; i < 3; i++) { const x = ((i * 90 - t * .25) % 300 + 300) % 300 - 30; disc(c, x, 14 + (i % 2) * 10, 20, 5, '#fff'); disc(c, x + 14, 11 + (i % 2) * 10, 12, 4, '#fff'); }
    disc(c, 60, 56, 80, 16, '#7ec47a'); disc(c, 200, 54, 90, 18, '#6ab46a');
    [[20, 36], [190, 30], [220, 40]].forEach(([x, y]) => { R(c, x + 5, y + 10, 3, 14, '#7a5a3a'); disc(c, x + 6, y + 8, 11, 10, '#3f9a52'); disc(c, x + 3, y + 5, 5, 4, '#58b062'); });
    R(c, 0, 54, 240, 58, '#4aa8d8');
    for (let y = 58; y < 112; y += 8) for (let x = 0; x < 240; x += 18) R(c, x + (((y / 8 + wave) | 0) & 1) * 9 + wave, y, 9, 2, '#8ad0f0');
    for (let i = 0; i < 4; i++) { const x = 22 + i * 52; R(c, x, 56, 2, 12, '#3a8a40'); R(c, x + 3, 58, 2, 10, '#4aa050'); R(c, x - 1, 54, 4, 5, '#8a5a38'); }
    R(c, 96, 96, 144, 16, '#b88858'); for (let x = 98; x < 240; x += 12) R(c, x, 96, 1, 16, '#8a6038'); R(c, 96, 96, 144, 2, '#d8a870');
    R(c, 100, 92, 4, 20, '#7a5230'); R(c, 150, 92, 4, 20, '#7a5230');
    return;
  }
  if (kind === 'casa') {
    R(c, 0, 0, 240, 112, '#b8844a'); for (let x = 0; x < 240; x += 12) R(c, x, 0, 1, 56, '#a07038');
    R(c, 0, 56, 240, 56, '#e0c9a0'); R(c, 0, 54, 240, 3, '#8a5a2a');
    R(c, 14, 10, 40, 36, '#6a3a22'); R(c, 17, 13, 34, 30, '#2a1a30'); for (let i = 0; i < 9; i++) R(c, 20 + (i * 37) % 28, 16 + (i * 17) % 24, 2, 2, '#f6e08a');
    R(c, 150, 8, 36, 46, '#e8f0e8'); R(c, 152, 10, 32, 42, '#cfe0d8');
    R(c, 156, 20, 4, 30, '#a8b8b0'); R(c, 164, 24, 4, 26, '#a8b8b0'); R(c, 172, 18, 4, 32, '#a8b8b0');
    R(c, 76, 18, 60, 30, '#fffaf0'); R(c, 76, 18, 60, 2, '#8a5a2a'); R(c, 80, 24, 24, 3, '#6aa86a'); R(c, 80, 31, 32, 3, '#a0a0b8'); R(c, 80, 38, 20, 3, '#a0a0b8');
    R(c, 200, 30, 22, 24, '#fff'); R(c, 205, 36, 12, 12, '#e8584a'); R(c, 209, 38, 4, 8, '#fff');
    R(c, 0, 92, 240, 20, '#d0b488');
    return;
  }
  if (kind === 'bar') {
    R(c, 0, 0, 240, 112, '#d8b078'); for (let x = 0; x < 240; x += 14) R(c, x, 0, 1, 56, '#c49a62');
    R(c, 0, 56, 240, 56, '#a0764a'); for (let y = 56; y < 112; y += 8) R(c, 0, y, 240, 1, '#8a6038');
    R(c, 0, 54, 240, 3, '#6a4a2a');
    // prateleira com garrafas (sucos e refrigerantes)
    R(c, 70, 20, 100, 3, '#6a4a2a'); R(c, 70, 38, 100, 3, '#6a4a2a');
    ['#e8a43a', '#e84a4a', '#4aa8e8', '#5aa86a', '#f6d44a', '#c07ad8', '#e8a43a', '#4aa8e8', '#e84a4a', '#5aa86a'].forEach((cl, i) => { R(c, 74 + i * 10, 9, 5, 11, cl); R(c, 75 + i * 10, 6, 3, 3, cl); R(c, 74 + i * 10, 27 + 0, 5, 11, cl); R(c, 75 + i * 10, 24, 3, 3, cl); });
    // placa
    placaNoAlto(c, 26, () => { R(c, 3, 2, 66, 24, '#2a2a40'); R(c, 5, 4, 62, 20, '#e84a4a'); Font.draw(c, 'BAR DO', 20, 6, '#fff8e0'); Font.draw(c, 'ZE SOLDADO', 7, 15, '#f8e060'); });
    // balcão e banquinhos
    R(c, 150, 62, 90, 14, '#7a4a2a'); R(c, 150, 62, 90, 3, '#a8703c'); R(c, 150, 76, 90, 30, '#5a3a22');
    [160, 190, 220].forEach(x => { R(c, x, 92, 12, 3, '#c04a3a'); R(c, x + 5, 95, 2, 14, '#6a6a78'); });
    // coxinhas na vitrine
    R(c, 160, 52, 36, 10, '#cfe8f6'); R(c, 160, 52, 36, 1, '#fff'); [164, 172, 180, 188].forEach(x => { c.drawImage(ICON.coxinha, x, 53, 6, 6); });
    // quadro do Zé Soldado
    R(c, 100, 44, 22, 22, '#5a3a22'); R(c, 102, 46, 18, 18, '#e8dcc0'); disc(c, 111, 55, 5, 6, '#d8b090'); R(c, 106, 47, 10, 4, '#5a6a3a'); R(c, 108, 60, 6, 4, '#5a6a3a');
    R(c, 6, 66, 60, 36, '#7a4a2a'); R(c, 8, 68, 56, 3, '#a8703c');
  } else if (kind === 'distrib') {
    R(c, 0, 0, 240, 112, '#dfe4ea'); for (let x = 0; x < 240; x += 24) R(c, x, 0, 1, 70, '#c4cdd8');
    R(c, 0, 70, 240, 42, '#aab4c0'); R(c, 0, 70, 240, 3, '#8a96a6'); for (let x = 0; x < 240; x += 30) R(c, x, 73, 1, 39, '#98a4b2');
    placaNoAlto(c, 22, () => { R(c, 20, 8, 200, 14, '#2a4a6a'); Font.draw(c, 'DISTRIBUIDORA TIO EDSON', 38, 12, '#ffffff'); });
    const crate = (x, y, col) => { R(c, x, y, 24, 18, col); R(c, x, y, 24, 2, 'rgba(255,255,255,.4)'); R(c, x, y + 8, 24, 1, 'rgba(0,0,0,.25)'); R(c, x + 11, y, 2, 18, 'rgba(0,0,0,.18)'); };
    crate(8, 52, '#e8a43a'); crate(8, 34, '#4aa8e8'); crate(32, 52, '#5aa86a'); crate(190, 52, '#e84a4a'); crate(214, 52, '#e8a43a'); crate(202, 34, '#c07ad8'); crate(166, 52, '#4aa8e8');
    R(c, 70, 98, 100, 8, '#c89050'); R(c, 70, 106, 100, 3, '#8a6038');
    R(c, 180, 84, 50, 14, '#e8b84a'); R(c, 220, 76, 4, 22, '#383848'); R(c, 184, 98, 8, 8, '#222'); R(c, 216, 98, 8, 8, '#222');
  } else if (kind === 'hospital') {
    R(c, 0, 0, 240, 112, '#eaf4fb'); R(c, 0, 58, 240, 54, '#cfe4f0'); for (let x = 0; x < 240; x += 24) R(c, x, 58, 1, 54, '#b8d2e2');
    R(c, 0, 56, 240, 3, '#8ab8d8');
    R(c, 100, 8, 40, 30, '#fff'); R(c, 116, 12, 8, 22, '#e84a4a'); R(c, 106, 20, 28, 8, '#e84a4a');
    R(c, 10, 40, 60, 26, '#fff'); R(c, 10, 40, 60, 3, '#dcdce6'); R(c, 10, 62, 60, 4, '#9a9aa8'); R(c, 12, 44, 20, 8, '#f6a6c4');
    R(c, 160, 14, 60, 34, '#fff'); R(c, 162, 16, 56, 30, '#dff0fa'); R(c, 188, 16, 2, 30, '#fff');
    R(c, 170, 62, 30, 28, '#e8e8f0'); R(c, 172, 64, 26, 6, '#9ad0f0'); R(c, 172, 74, 26, 6, '#9ad0f0');
    disc(c, 120, 98, 70, 8, '#bcd8ea');
  } else if (kind === 'musica') {
    R(c, 0, 0, 240, 112, '#efe2fa'); R(c, 0, 62, 240, 50, '#b898d8'); R(c, 0, 62, 240, 3, '#8a6ab0');
    for (let i = 0; i < 5; i++) R(c, 10, 14 + i * 4, 90, 1, '#8a6ab0'); [[20, 12], [38, 20], [56, 16], [74, 24]].forEach(([x, y]) => c.drawImage(ICON.note, x, y));
    R(c, 150, 30, 70, 30, '#2a2a40'); R(c, 150, 40, 70, 20, '#fff'); for (let x = 154; x < 220; x += 8) R(c, x, 40, 1, 20, '#9a9aa8'); for (let x = 158; x < 216; x += 16) { R(c, x, 40, 5, 12, '#222'); R(c, x + 8, 40, 5, 12, '#222'); }
    R(c, 152, 60, 4, 30, '#6a4a2a'); R(c, 214, 60, 4, 30, '#6a4a2a');
    disc(c, 48, 82, 20, 14, '#e84a4a'); disc(c, 48, 78, 18, 10, '#f6f0e8'); R(c, 34, 82, 28, 3, '#c0c0c8');
    R(c, 90, 56, 4, 36, '#8a5a38'); disc(c, 92, 86, 12, 10, '#c88a4a'); disc(c, 92, 86, 4, 4, '#2a2a40'); R(c, 87, 40, 10, 16, '#8a5a38');
    disc(c, 120, 100, 60, 7, '#8a6ab0');
  } else if (kind === 'ingles') {
    R(c, 0, 0, 240, 112, '#f6efe0'); R(c, 0, 66, 240, 46, '#d8b88a'); R(c, 0, 66, 240, 3, '#8a5a38');
    R(c, 20, 8, 120, 44, '#2a5a48'); R(c, 18, 6, 124, 3, '#8a5a38'); R(c, 18, 52, 124, 3, '#8a5a38');
    Font.draw(c, 'HELLO!', 28, 16, '#ffffff'); Font.draw(c, 'A B C  1 2 3', 28, 30, '#f8e060'); Font.draw(c, 'APPLE = MAÇÃ', 28, 42, '#f6a6c4');
    R(c, 160, 12, 44, 28, '#1a3a8a'); R(c, 160, 24, 44, 4, '#fff'); R(c, 180, 12, 4, 28, '#fff'); R(c, 160, 25, 44, 2, '#d03a4a'); R(c, 181, 12, 2, 28, '#d03a4a');
    R(c, 20, 76, 36, 4, '#a8703c'); R(c, 24, 80, 3, 14, '#6a4a2a'); R(c, 50, 80, 3, 14, '#6a4a2a');
    R(c, 190, 60, 6, 40, '#8a5a38'); disc(c, 193, 54, 10, 10, '#f6f0e0'); c.drawImage(ICON.apple, 189, 50);
    disc(c, 130, 100, 60, 6, '#e8d0a8');
  } else if (kind === 'edilene') {
    R(c, 0, 0, 240, 112, '#fbe8d0'); R(c, 0, 62, 240, 50, '#e8d4b4'); R(c, 0, 62, 240, 3, '#b8946a');
    for (let y = 62; y < 112; y += 10) for (let x = ((y / 10) & 1) * 10; x < 240; x += 20) R(c, x, y, 10, 10, '#dcc8a4');
    R(c, 10, 14, 70, 44, '#9a9aa8'); R(c, 12, 16, 66, 40, '#383848'); R(c, 18, 40, 54, 12, '#e8a43a'); [22, 34, 46, 58].forEach(x => c.drawImage(ICON.coxinha, x, 30, 10, 10));
    R(c, 100, 12, 60, 40, '#fff'); R(c, 102, 14, 56, 36, '#cfe8f6'); R(c, 128, 14, 2, 36, '#fff');
    R(c, 170, 20, 56, 30, '#e8a43a'); Font.draw(c, 'COXINHA', 176, 30, '#ffffff'); R(c, 170, 20, 56, 2, '#c07a20');
    R(c, 150, 70, 80, 10, '#c8a070'); R(c, 154, 80, 4, 24, '#a47c50'); R(c, 222, 80, 4, 24, '#a47c50');
    [160, 176, 192, 208].forEach(x => c.drawImage(ICON.coxinha, x, 62, 12, 8));
  }
}

// peixes do lago (x,y = centro; s = escala; dir = 1 olha para a direita)
const FISH_TYPES = [
  { id: 'lambari', n: 'um lambari', body: '#c8d4e0', belly: '#f4f8fc', fin: '#8aa0b8', len: 9, h: 3, rare: 0 },
  { id: 'tilapia', n: 'uma tilápia', body: '#8a9a88', belly: '#d8e0d0', fin: '#6a7a68', len: 12, h: 5, rare: 0 },
  { id: 'tucunare', n: 'um tucunaré!', body: '#c8a838', belly: '#f0e090', fin: '#8a6a20', len: 16, h: 6, rare: 2, stripe: '#3a2a10', spot: true },
  { id: 'pintado', n: 'um pintado', body: '#8a8a94', belly: '#e0e0e8', fin: '#5a5a68', len: 15, h: 5, rare: 1, dots: true, whisk: true },
  { id: 'traira', n: 'uma traíra', body: '#5a4a38', belly: '#a89878', fin: '#3a2a1a', len: 15, h: 4, rare: 1 },
  { id: 'pacu', n: 'um pacu', body: '#6a6470', belly: '#e0a050', fin: '#4a4450', len: 13, h: 8, rare: 1 },
  { id: 'carpa', n: 'uma carpa', body: '#f08a3a', belly: '#ffe8d0', fin: '#d85a20', len: 13, h: 6, rare: 1, dots: true },
  { id: 'dourado', n: 'um dourado!', body: '#f0b820', belly: '#fff0a0', fin: '#e07a20', len: 17, h: 6, rare: 2, quando: 'dia' },
  { id: 'bagre', n: 'um bagre', body: '#5a5048', belly: '#c8b8a0', fin: '#3a322c', len: 15, h: 5, rare: 1, whisk: true, quando: 'noite' },
  { id: 'piau', n: 'um piau', body: '#b8c0a0', belly: '#f0f0d8', fin: '#c87a3a', len: 13, h: 4, rare: 1, stripe: '#3a3a2a', quando: 'chuva' },
  { id: 'truta', n: 'uma truta', body: '#8ab0a0', belly: '#f8d0c8', fin: '#5a8078', len: 15, h: 5, rare: 1, dots: true, quando: 'frio' },
  { id: 'bota', n: 'uma bota velha...', boot: true, len: 10, h: 8, rare: 0 }
];
function drawFishBig(c, cx, cy, f, dir, t) {
  const d = dir || 1, X = (dx, w) => d > 0 ? cx + dx : cx - dx - w;
  if (f.boot) { R(c, X(-4, 8), cy - 8, 6, 14, '#7a4a28'); R(c, X(-4, 12), cy + 2, 12, 5, '#7a4a28'); R(c, X(-4, 6), cy - 8, 6, 2, '#4a2a14'); R(c, X(-2, 2), cy - 5, 2, 8, '#9a6a3a'); return; }
  const L = f.len, H = f.h, wag = Math.round(Math.sin((t || 0) / 2) * 1.5);
  disc(c, cx, cy, L, H, f.body);
  disc(c, cx, cy + Math.round(H / 2), L - 2, Math.max(1, H >> 1), f.belly);
  // cauda e nadadeiras
  R(c, X(-L - 5, 6), cy - H + wag, 6, H, f.fin); R(c, X(-L - 5, 6), cy + (wag > 0 ? 0 : 1), 6, H, f.fin);
  R(c, X(-3, 8), cy - H - 3, 8, 3, f.fin);
  if (f.stripe) for (let i = -2; i <= 2; i++) R(c, cx + i * 4, cy - H + 1, 1, H * 2 - 2, f.stripe);
  if (f.dots) for (let i = -2; i <= 2; i++) { R(c, cx + i * 4, cy - 1 + (i & 1), 2, 2, '#4a4a56'); }
  if (f.spot) { disc(c, cx - d * (L - 4), cy - 1, 2, 2, '#f0e8a0'); disc(c, cx - d * (L - 4), cy - 1, 1, 1, '#2a2010'); }
  // olho e boca
  R(c, X(L - 6, 3), cy - 2, 3, 3, '#fff'); R(c, X(L - 5, 2), cy - 1, 2, 2, '#111');
  R(c, X(L - 1, 3), cy + 1, 3, 1, '#4a2a1a');
  if (f.whisk) { R(c, X(L, 5), cy + 2, 5, 1, '#5a5a68'); R(c, X(L, 4), cy + 4, 4, 1, '#5a5a68'); }
}
