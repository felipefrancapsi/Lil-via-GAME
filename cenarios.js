'use strict';
// ===== Acabamento dos cenários: textura, luz, sombra e enfeites, sem cobrir o que já existe =====
const _cen = document.createElement('canvas'); _cen.width = W; _cen.height = 112;
const _cg = _cen.getContext('2d', { willReadFrequently: true });
const sorte = (x, y, s) => { let n = (x * 374761393 + y * 668265263 + s * 69069) | 0; n = (n ^ (n >>> 13)) * 1274126177 | 0; return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
const semente = id => { let h = 7; for (const ch of String(id)) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h) % 100000; };

function acabamento(g, id) {
  const H_ = 112, img = g.getImageData(0, 0, W, H_), d = img.data, o = new Uint32Array(d.buffer.slice(0)), s = semente(id);
  const plano = new Uint8Array(W * H_);   // pixel igual aos quatro vizinhos: dá para texturizar sem sujar desenho nem letra
  for (let y = 1; y < H_ - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x, v = o[i]; plano[i] = o[i - 1] === v && o[i + 1] === v && o[i - W] === v && o[i + W] === v ? 1 : 0; }
  // céu ou parede? e onde o chão começa
  let azul = 0; for (let x = 2; x < W; x += 6) { const k = (2 * W + x) * 4; if (d[k + 2] > 200 && d[k + 2] - d[k] > 30) azul++; }
  const fora = azul > 16 || LA_FORA.includes(id);
  let chao = 82, maior = 0;
  for (let y = 52; y < 100; y++) { let n = 0; for (let x = 0; x < W; x += 2) if (o[y * W + x] !== o[(y - 1) * W + x]) n++; if (n > maior) { maior = n; chao = y; } }
  // cores que dominam a parede e o chão, para a sombra projetada cair só nelas
  const conta = (a, b) => { const m = new Map(); for (let y = a; y < b; y += 2) for (let x = 0; x < W; x += 3) { const v = o[y * W + x]; m.set(v, (m.get(v) || 0) + 1); } return new Set([...m].sort((p, q) => q[1] - p[1]).slice(0, 2).map(p => p[0])); };
  const fundoParede = conta(4, chao), fundoChao = conta(chao, H_);
  const papel = s % 4, piso = (s >> 3) % 3;
  for (let y = 0; y < H_; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, k = i * 4; let r = d[k], gr = d[k + 1], b = d[k + 2];
    // cores um pouco mais vivas
    const m = (r + gr + b) / 3; r = m + (r - m) * 1.14; gr = m + (gr - m) * 1.14; b = m + (b - m) * 1.14;
    let f = 1;
    const ceu = fora && y < chao + 10 && b > 190 && b - r > 30, grama = fora && gr > r + 18 && gr > b + 18 && y > 40, agua = b > 150 && b - r > 60 && y > 45 && !ceu;
    if (plano[i]) {
      if (ceu) { const t = y / Math.max(1, chao); r += 46 * t * t; gr += 26 * t * t; b += 4 * t; }
      else if (grama) { const n = sorte(x >> 1, y, s); if (n < .09) f = .86; else if (n > .93) f = 1.12; if (sorte(x, y, s + 5) > .997) { r = 250; gr = sorte(x, y, s + 6) > .5 ? 230 : 130; b = 150; } }
      else if (agua) { if (sorte((x + ((T >> 4) + y * 3)) >> 2, y, s) > .9 && y % 3 === 0) { r += 70; gr += 60; b += 30; } else f = 1 - (y - 45) * .002; }
      else if (y >= chao) {
        if (piso === 0) { if ((y - chao) % 7 === 0) f = .9; else if ((x + ((y - chao) / 7 | 0) * 23) % 46 === 0) f = .9; else if (sorte(x >> 3, y, s) > .88) f = .95; }   // tábuas
        else if (piso === 1) { const a = (x - 120) * 40 / (y - chao + 40) + 120; if ((Math.floor(a / 15) + Math.floor((y - chao) / 8)) & 1) f = .93; }   // ladrilho em perspectiva
        else { const n = sorte(x, y, s); if (n < .06) f = .9; else if (n > .95) f = 1.08; }   // granilite
        f *= .93 + (y - chao) * .004;
      } else if (!fora && y > 2) {
        if (papel === 0) { if (x % 12 < 2) f = 1.04; }   // listras
        else if (papel === 1) { if ((x + (y >> 3 & 1) * 5) % 10 === 0 && y % 8 === 0) f = .9; }   // bolinhas
        else if (papel === 2) { const a = x % 16, c2 = y % 16; if (Math.abs(a - 8) + Math.abs(c2 - 8) === 3) f = 1.07; }   // losangos
        else if (sorte(x, y, s) > .9) f = .97;
        if (y > chao - 10) f *= 1 - (y - chao + 10) * .012;   // o canto junto ao chão é mais escuro
      }
    }
    f = 1 + (f - 1) * Math.min(1, y / 22);   // some aos poucos no alto, sem emenda com a parede de cima
    // sombra que os móveis e objetos jogam na parede e no chão
    if (y > 4 && x > 3 && !ceu) { const set = y < chao ? fundoParede : fundoChao, v = o[i]; if (set.has(v)) { const u = o[i - 3 * W - 3]; if (u !== v && !set.has(u)) f *= .82; } }
    // luz suave do alto e cantos um pouco mais fechados
    if (!fora && y > 1) { const dx = (x - 120) / 120, luz = Math.max(0, 1 - Math.hypot(dx * 1.6, (y - 30) / 70)) * Math.min(1, y / 30); r += 22 * luz; gr += 17 * luz; b += 6 * luz; if (Math.abs(dx) > .72) f *= 1 - (Math.abs(dx) - .72) * .35 * Math.min(1, y / 30); }
    d[k] = r * f; d[k + 1] = gr * f; d[k + 2] = b * f;
  }
  g.putImageData(img, 0, 0);
  // só enfeita onde o desenho original está liso
  const livre = (x, y, w, h) => { if (x < 1 || y < 1 || x + w >= W || y + h >= H_) return false; let n = 0, t = 0; for (let j = y; j < y + h; j += 2) for (let k = x; k < x + w; k += 2) { t++; n += plano[j * W + k]; } return n >= t * .97; };
  if (fora) enfeitarFora(g, livre, s, chao); else enfeitarDentro(g, livre, s, chao);
}
function enfeitarDentro(g, livre, s, chao) {
  const C = ['#e8407a', '#4a86d0', '#f2c230', '#5aa86a', '#9a6ad8', '#f08040'], cor = n => C[(s + n) % C.length];
  // luminárias penduradas
  let n = 0;
  for (const x of [62, 178, 120, 40, 200]) { if (n >= 2) break; if (!livre(x - 9, 1, 18, 17)) continue; n++; R(g, x, 3, 1, 5, '#4a3a3a'); R(g, x - 4, 8, 9, 2, cor(1)); R(g, x - 6, 10, 13, 3, cor(1)); R(g, x - 2, 13, 5, 2, '#fff6b0'); disc(g, x, 15, 9, 5, 'rgba(255,240,160,.25)'); }
  // vasos com planta nos cantos
  for (const x of [10, 230]) { const y = chao + 10; if (y > 104 || !livre(x - 8, y - 24, 16, 28)) continue;
    disc(g, x, y + 5, 9, 2, 'rgba(20,10,40,.25)'); R(g, x - 5, y - 4, 10, 9, '#c8704a'); R(g, x - 6, y - 5, 12, 2, '#e08a60');
    if ((s + x) % 3 === 0) for (let i = 0; i < 5; i++) R(g, x - 6 + i * 3, y - 18 + Math.abs(i - 2) * 3, 2, 13 - Math.abs(i - 2) * 3, i % 2 ? '#3a8a4a' : '#5ab060');
    else { disc(g, x, y - 11, 7, 7, '#3a8a4a'); disc(g, x - 3, y - 15, 4, 4, '#5ab060'); disc(g, x + 4, y - 9, 3, 3, '#5ab060'); if ((s + x) % 3 === 1) [[-3, -13], [3, -16], [2, -8]].forEach(([a, b]) => R(g, x + a, y + b, 2, 2, cor(2))); } }
}
function enfeitarFora(g, livre, s, chao) {
  // nuvens que passam devagar, só em céu limpo
  for (let i = 0; i < 3; i++) { const x = ((s % 240) + i * 90 + (T >> 4)) % 280 - 20, y = 10 + ((s >> i) % 14); if (!livre(Math.max(1, x - 14), y - 6, 28, 12)) continue; disc(g, x, y + 2, 12, 4, '#e8f4ff'); disc(g, x - 5, y - 1, 5, 4, '#ffffff'); disc(g, x + 3, y - 2, 6, 5, '#ffffff'); disc(g, x, y + 1, 11, 3, '#ffffff'); }
  // passarinhos
  const px = (T >> 1) % 340 - 40, py = 24 + (s % 12); for (const [a, b] of [[0, 0], [-10, 5]]) { const x = px + a, y = py + b, bat = (T >> 3) & 1; if (livre(x - 4, y - 3, 8, 6)) { R(g, x - 3, y - bat, 3, 1, '#3a3a52'); R(g, x + 1, y - bat, 3, 1, '#3a3a52'); R(g, x, y, 1, 1, '#3a3a52'); } }
  // moitas floridas nas beiradas
  for (const x of [9, 231, 46, 196]) { const y = 106; if (!livre(x - 9, y - 12, 18, 15)) continue; disc(g, x, y + 2, 11, 2, 'rgba(20,10,40,.22)'); disc(g, x - 4, y - 3, 6, 5, '#3a8a4a'); disc(g, x + 4, y - 3, 6, 5, '#3a8a4a'); disc(g, x, y - 6, 6, 5, '#5ab060'); [[-5, -5], [2, -8], [5, -2]].forEach(([a, b], i) => R(g, x + a, y + b, 2, 2, ['#ff7aa8', '#ffe060', '#ffffff'][(s + i) % 3])); }
}

// anota a cor de base da parede (a última pintura cheia e opaca do alto), para o céu da tela continuar a mesma parede
function anotandoParede(g, desenhar) {
  const pintar = g.fillRect;
  g.fillRect = function (x, y, w, h) { if (x <= 0 && y <= 0 && w >= W && h >= 40 && /^#[0-9a-f]{6}$/i.test(this.fillStyle)) _paredeBase = this.fillStyle; return pintar.call(this, x, y, w, h); };
  try { return desenhar(); } finally { delete g.fillRect; }
}
{ const _semAcabamento = drawInterior; drawInterior = function (c, bg, t) {
  if (c !== ctx || bg === 'carro' || bg === 'amb_fora' || bg === 'amb_dentro' || (bg === 'canto_fora' && typeof canto !== 'undefined' && canto && canto.tipo === 'estrelas')) return anotandoParede(c, () => _semAcabamento(c, bg, t));
  const subir = _subir; if (subir === c) _subir = _cg;
  _cg.clearRect(0, 0, W, 112); anotandoParede(_cg, () => _semAcabamento(_cg, bg, t)); _subir = subir;
  try { acabamento(_cg, bg); } catch (e) { console.error(e); }
  c.drawImage(_cen, 0, 0);
}; }

// o quarto dela, na tela principal: o alto continua como é e a cena recebe o mesmo acabamento
{ const _quartoSem = drawRoom; drawRoom = function (c, o) {
  _quartoSem(c, o);
  if (c !== ctx) return;
  _cg.clearRect(0, 0, W, 112); _quartoSem(_cg, o);
  try { acabamento(_cg, 'quarto'); } catch (e) { console.error(e); }
  c.drawImage(_cen, 0, 0);
}; }
