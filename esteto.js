// ===== Ouvir o coração: o estetoscópio vai ao peito, o coração bate na tela e a gente conta =====
const _tum = () => { tone(90, .09, 'sine', .14); tone(70, .11, 'sine', .11, .13); };
const _quemEscuta = fala => /Laika/.test(fala) ? ['laika'] : /do papai/.test(fala) ? ['papaleco'] : /mamãe/.test(fala) ? ['lili', 'mamaleca', 'urso'] : /urso/i.test(fala) ? ['urso'] : ['lili'];
const _NOME_PAC = { lili: 'CORAÇÃO DA LILÍVIA', papaleco: 'CORAÇÃO DO PAPALECO', mamaleca: 'CORAÇÃO DA MAMALECA', laika: 'CORAÇÃO DA LAIKA', urso: 'CORAÇÃO DO URSINHO' };
const _bpmDe = p => p === 'lili' ? (ageM() < 12 ? 128 : ageM() < 36 ? 112 : 98) : p === 'laika' ? 90 : p === 'urso' ? 0 : p === 'papaleco' ? 72 : 78;

const _lili = (c, x, y, k) => { const st = curStage(); drawSized(c, x, y, k, cc => (st === 0 ? drawBaby : st === 1 ? drawCrawler : drawGirl)(cc, 0, 0, { stage: st, mood: 'happy', bow: S.bow, hair: S.hair, t: T })); };
const _urso = (c, x, y) => { const m = '#c8884a'; disc(c, x, y - 20, 22, 22, m); disc(c, x, y - 54, 18, 16, m); [-14, 14].forEach(d => { disc(c, x + d, y - 68, 7, 7, m); disc(c, x + d * 1.7, y - 30, 7, 12, m); disc(c, x + d, y - 2, 10, 7, m); }); disc(c, x, y - 49, 8, 6, '#f0d0a0'); R(c, x - 8, y - 59, 3, 4, '#241c24'); R(c, x + 5, y - 59, 3, 4, '#241c24'); R(c, x - 2, y - 52, 4, 3, '#241c24'); };
function desenharEsteto(c, e) {
  R(c, 0, 0, W, 112, '#e4f4f8'); if (EX) paredeAlta(c, [228, 244, 248], [120, 170, 190]); R(c, 0, 92, 240, 20, '#c89a6a'); R(c, 0, 92, 240, 2, '#9a7048');
  const outro = e.p !== 'lili', px = outro ? 116 : 84, py = 106;
  if (e.p === 'urso') _urso(c, px, py); else if (e.p === 'lili') _lili(c, px, py, 2.7); else retrato(c, e.p === 'laika' ? ID_DE.LAIKA : e.p, px, py, e.p === 'laika' ? 2.6 : 2.4, { wave: false, prop: null });
  // quem escuta: a Lilívia, ou um adulto quando é o coração dela
  const ex = outro ? 36 : 28;
  if (outro) _lili(c, ex, py, 2); else retrato(c, e.adulto, ex, py, 1.9, { wave: false, prop: null });
  // o estetoscópio: dos ouvidos até o peito
  const alvo = { lili: [px, 84], papaleco: [px, 62], mamaleca: [px, 62], laika: [px, 80], urso: [px, 80] }[e.p];
  const ouvido = [ex, outro ? 72 : 42], k = Math.min(1, e.chega), dx = ouvido[0] + (alvo[0] - ouvido[0]) * k, dy = ouvido[1] + (alvo[1] - ouvido[1]) * k;
  for (let i = 0; i <= 40; i++) { const u = i / 40; R(c, ouvido[0] + (dx - ouvido[0]) * u - 1, ouvido[1] + (dy - ouvido[1]) * u + Math.sin(u * Math.PI) * 18, 3, 3, '#2a3a5a'); }
  R(c, ouvido[0] - 7, ouvido[1] - 4, 3, 5, '#8a92a4'); R(c, ouvido[0] + 5, ouvido[1] - 4, 3, 5, '#8a92a4');
  const bate = T - e.bateu < 8;
  disc(c, dx, dy, 7, 7, '#c8ccd8'); disc(c, dx, dy, 4, 4, bate ? '#ff7a8a' : '#8a92a4');
  // o monitor com o coração
  sinal(c, 158, 12, 74, 60, '#14302a');
  const r = bate ? 7 : 5; disc(c, 172 - 4, 26, r - 1, r - 1, '#ff5a70'); disc(c, 172 + 4, 26, r - 1, r - 1, '#ff5a70'); for (let i = 0; i < r + 3; i++) R(c, 172 - r - 2 + i, 27 + i, (r + 2 - i) * 2, 1, '#ff5a70');
  Font.draw(c, String(e.n), 192, 24, '#ffffff');
  if (e.bpm) for (let x = 0; x < 66; x++) { const f = (x + (T >> 1)) % 22; R(c, 162 + x, 54 - (f === 6 ? 12 : f === 7 ? -6 : f === 8 ? 5 : 0), 1, 2, '#50e880'); }
  else R(c, 162, 54, 66, 2, '#50e880');
  const nome = _NOME_PAC[e.p], w = Font.width(nome) + 10; sinal(c, 120 - (w >> 1), 1, w, 13, '#ffffff'); Font.draw(c, nome, 125 - (w >> 1), 4, '#3a2440');
}
async function cenaEstetoscopio(fala, who) {
  const id = ID_DE[who], adulto = id && PEOPLE[id] && !PEOPLE[id].kid && !PEOPLE[id].custom ? id : 'mamaleca', antes = overlay;
  await fadeTo(1);
  const e = { p: 'lili', adulto, chega: 0, bateu: -99, n: 0, bpm: 0 };
  overlay = c => desenharEsteto(c, e); overlay.cheia = true;
  try {
    await fadeTo(0);
    for (const p of _quemEscuta(fala)) {
      Object.assign(e, { p, chega: 0, n: 0, bpm: 0, bateu: -99 });
      await say(p === 'lili' ? 'Estetoscópio no peitinho... está geladinho!' : p === 'urso' ? 'Agora no peito do ursinho. Segura firme!' : 'Ela pôs o estetoscópio nos ouvidinhos e encostou no peito.');
      for (let i = 1; i <= 12; i++) { e.chega = i / 12; await wait(40); }
      const alvo = _bpmDe(p);
      if (alvo) {
        e.bpm = alvo;
        for (let i = 1; i <= 8; i++) { e.bateu = T; e.n = Math.round(alvo * i / 8); _tum(); await wait(60000 / alvo > 700 ? 700 : 60000 / alvo); }
        await say('Tum-tum, tum-tum! ' + alvo + ' batidas por minuto. ' + (p === 'lili' ? 'Coraçãozinho ligeiro e forte!' : p === 'laika' ? 'A Laika abanou o rabo bem na hora.' : 'E bateu mais forte quando viu a Lili.'));
      } else { await wait(600); await say('Zero batidas... é de pelúcia! Mas ela jura que ouviu: tum-tum!'); }
    }
    burst('heart', 6, 120, 60); sfx('heart');
    await say(fala);
  } finally { await fadeTo(1); overlay = antes; await fadeTo(0); }
}
{ const _fazerSemEsteto = fazer; fazer = async function (a, who) {
  if (typeof a[1] === 'function' || !/ouvir( o)? cora|consultar a laika/i.test(a[0])) return _fazerSemEsteto(a, who);
  place.anim = null; await cenaEstetoscopio(a[1], who); await amigar(who); add({ diversao: 16, carinho: 12 });
}; }
