'use strict';
// ===== Viagens: a lista de lugares da cidade, o álbum com carimbos e lembranças, e a gente da rua que conversa =====

// ---------- que tipo de lugar é este ----------
const DA_FAMILIA = ['casa', 'casa_livia', 'casa_henry', 'voinha', 'bisavo', 'bar', 'thamirez', 'consultorio', 'dentista', 'kadu', 'edilene', 'academia', 'tia_te', 'distrib', 'estudio', 'rayssa', 'jhow', 'casaedson', 'nany', 'napoliana', 'casaamalia', 'decor', 'casapetrous', 'dede', 'cemiterio', 'agnaldo', 'nana', 'simone', 'pouso', 'binho', 'vovosil', 'casaro', 'cemiterio_fr'];
const DE_COMER = ['pizzaria', 'feira', 'baraviao', 'lib_lamen', 'luz_cantina', 'fd_cafe', 'sm_espeto', 'sm_pamonha', 'bt_truta', 'bt_doce', 'jo_pastel', 'rio_pc', 'tet_vg', 'roca_pc'];
const DE_COMPRAR = ['hospital', 'shopping', 'lib_loja', 'luz_bazar', 'fd_atelie', 'sm_sebo', 'bt_cristal', 'jo_loja'];
const grupoDe = id => DA_FAMILIA.includes(id) ? 'familia' : DE_COMER.includes(id) || /^(pad|ham)_/.test(id) ? 'comida' : DE_COMPRAR.includes(id) || /^(beb|cal|rou|mus|pos|sup|gal|hosp|bomb|deleg)_/.test(id) ? 'lojas' : 'passeio';
const semCidade = id => (PLACE_NAMES[id] || nomeCurto(id)).replace(/ \([^)]*\)$/, '');
const GRUPOS_LUGAR = [['familia', 'Família'], ['passeio', 'Passeios'], ['comida', 'Comidinhas'], ['lojas', 'Lojas e serviços']];

// ---------- a lista: toca no nome e o carro vai ----------
const botaoLista = () => [W - 66, -EX + (bairrosDe(viagem.cidade).length ? 37 : 21), 63, 16];
function drawBotaoLista(c) {
  const [x, y, w, h] = botaoLista(); R(c, x, y, w, h, '#24243a'); R(c, x + 1, y + 1, w - 2, h - 2, '#fffaf0');
  for (let i = 0; i < 3; i++) { R(c, x + 5, y + 4 + i * 3, 2, 2, '#e8407a'); R(c, x + 9, y + 4 + i * 3, 5, 1, '#8a8aa0'); } Font.draw(c, 'LUGARES', x + 18, y + 4, '#303040');
}
function irParaLugar(l) {
  const v = viagem, p = pedacoDe(l); if (Math.abs(p - v.pedaco) > 1) { estacionar(v.cidade, p); v.troca = T; }
  v.livre = false; irAte(l);
}
async function listaDeLugares() {
  const v = viagem, todos = v.lugares.filter(l => areaDe(l) === v.cidade), festa = festaDe(v.cidade), lf = festa && todos.find(l => l.id === festa.onde); v.rota = null; v.chegarEm = null;
  const grupos = GRUPOS_LUGAR.map(([k, nome]) => [nome, todos.filter(l => grupoDe(l.id) === k)]).filter(g => g[1].length);
  try {
    for (let g = 0; ;) {
      const op = (lf ? ['HOJE: ' + festa.nome] : []).concat(grupos.map(q => q[0] + ' (' + q[1].length + ')'), 'Fechar');
      g = await choose(op, { cols: 1, rows: Math.min(6, op.length), start: g, prompt: 'Aonde vamos em ' + NOME_CIDADE_TODAS(v.cidade) + '?' });
      if (g < 0 || g === op.length - 1) return;
      if (lf && g === 0) { irParaLugar(lf); return; }
      const L = grupos[g - (lf ? 1 : 0)][1].slice().sort((a, b) => pedacoDe(a) - pedacoDe(b) || semCidade(a.id).localeCompare(semCidade(b.id), 'pt'));
      const i = await choose(L.map(l => semCidade(l.id) + (S.visited && S.visited[l.id] ? ' ★' : '')).concat('Voltar'), { cols: 1, rows: 8, prompt: op[g] });
      if (i >= 0 && i < L.length) { irParaLugar(L[i]); return; }
    }
  } finally { tapHandler = toqueNoMapa; }
}
const NOME_CIDADE_TODAS = k => k < 0 ? 'Alfenas' : NOME_CIDADE[k];

// ---------- o álbum de viagem: um carimbo por passeio, uma lembrança por cidade completa ----------
const LEMBRANCAS = {   // a cidade e a lembrança que vai para o quarto
  '-1': ['lem_barco', 'Barquinho de Furnas'], 0: ['lem_aviao', 'Aviãozinho'], 1: ['lem_bondinho', 'Bondinho'], 2: ['lem_pastel', 'Pastel de pelúcia'], 3: ['lem_bola', 'Bola de basquete'],
  4: ['lem_globo', 'Globo da cidade grande'], 5: ['lem_boia', 'Boia de flamingo'], 6: ['lem_ipe', 'Ipê no vasinho'], 7: ['lem_et', 'ET de pelúcia']
};
const ORDEM_ALBUM = [-1, 0, 7, 1, 2, 3, 4, 5, 6];
let _paginas = null;
function paginasDoAlbum() {   // todo lugar de passear vira um carimbo, sem repetir
  if (_paginas) return _paginas;
  _paginas = {}; ORDEM_ALBUM.forEach(k => { _paginas[k] = []; });
  TOWN.doors.concat(TOWN.pontos).forEach(d => {
    if (grupoDe(d.id) !== 'passeio' || /^cin_/.test(d.id) || ['piscina', 'musica', 'ingles'].includes(d.id) || !PLACES[d.id]) return;
    const l = { id: d.id, x: d.x * 16 + 8, y: d.y * 16 }, P = _paginas[areaDe(l)]; if (P && !P.some(q => q.id === l.id)) P.push(l);
  });
  return _paginas;
}
const carimbados = k => paginasDoAlbum()[k].filter(l => S.album && S.album[l.id]).length;
const cidadeCompleta = k => carimbados(k) === paginasDoAlbum()[k].length;
const cidadeDoCarimbo = id => ORDEM_ALBUM.find(k => paginasDoAlbum()[k].some(l => l.id === id));
function abrirAlbumAntigo() {   // quem já viajou antes do álbum existir: os carimbos já vêm no lugar
  if (!S.album || typeof S.album !== 'object') S.album = {};
  ORDEM_ALBUM.forEach(k => paginasDoAlbum()[k].forEach(l => { if (S.visited && S.visited[l.id] && !S.album[l.id]) S.album[l.id] = 1; }));
}
function drawCarimbo(c, l, x, y, tem) {   // selo de 54 por 38, com o próprio desenho do mapa
  R(c, x, y, 54, 38, tem ? '#ffffff' : '#efe4cc'); for (let i = 1; i < 54; i += 4) { R(c, x + i, y - 1, 2, 1, tem ? '#ffffff' : '#efe4cc'); R(c, x + i, y + 38, 2, 1, tem ? '#ffffff' : '#efe4cc'); }
  c.save(); c.globalAlpha = tem ? 1 : .22; c.drawImage(townBackground(), l.x - 25, l.y - 17, 50, 34, x + 2, y + 2, 50, 34); c.restore();
  if (!tem) Font.draw(c, '?', x + 25, y + 15, '#a08a60');
}
async function ganharLembranca(k) {
  const [id, nome] = LEMBRANCAS[k]; if (!cidadeCompleta(k) || tem(id)) return;
  darItem(id); sfx('grow'); burst('star', 12, 120, 50); save(); grant('lembranca');
  const o = overlay; overlay = c => { drawProva(c, 'enfeite', id); placaFesta(c, 'LEMBRANÇA DE ' + NOME_CIDADE_TODAS(k).toUpperCase()); };
  try { await say('Álbum completo de ' + NOME_CIDADE_TODAS(k) + '! A lembrança ' + nome + ' já está no quarto da Lilívia. Dá para mudar de lugar em Decorar o quarto.'); } finally { overlay = o; }
  if (ORDEM_ALBUM.every(cidadeCompleta)) grant('mundo');
}
const placaFesta = (c, s) => { const w = Font.width(s) + 12, x = (W - w) >> 1; placaNoAlto(c, 22, () => { R(c, x - 1, 7, w + 2, 15, '#24243a'); R(c, x, 8, w, 13, '#e8407a'); Font.draw(c, s, x + 6, 11, '#ffffff'); }); };
async function carimboDeViagem(id) {
  if (!S.album) abrirAlbumAntigo(); const k = cidadeDoCarimbo(id); if (k === undefined || (S.album[id] && S.album[id] !== 1)) return;
  S.album[id] = Math.max(2, S.dia || 2); const l = paginasDoAlbum()[k].find(q => q.id === id), t0 = T, o = overlay; sfx('good');
  overlay = c => {
    if (o) o(c); const z = Math.min(1, (T - t0) / 12), y = 34 - Math.round((1 - z) * 30); R(c, 72, 12, 96, 76, '#24243a'); R(c, 74, 14, 92, 72, '#fff6dc'); Font.draw(c, 'ÁLBUM DE VIAGEM', 120 - (Font.width('ÁLBUM DE VIAGEM') >> 1), 19, '#b0306a');
    drawCarimbo(c, l, 93, y, true); const s = carimbados(k) + ' de ' + paginasDoAlbum()[k].length; Font.draw(c, s, 120 - (Font.width(s) >> 1), 76, '#6a5a3a');
  };
  try { await say('Carimbo novo no álbum: ' + semCidade(id) + '!'); } finally { overlay = o; }
  await ganharLembranca(k); save();
}
async function albumDeViagem() {
  abrirAlbumAntigo(); for (const k of ORDEM_ALBUM) await ganharLembranca(k);
  let cid = null, sel = 0, pg = 0; const COLS = 3, CARTAO = i => [5 + (i % 3) * 77, 22 + (i / 3 | 0) * 41, 74, 38]; A = { nopanel: true };
  await rodada(c => {
    R(c, 0, -EX, W, EX + 160, '#3a6a8a'); for (let i = 0; i < 22; i++) R(c, (i * 53) % W, -EX + (i * 37) % (EX + 150), 2, 2, '#5a8aaa');
    if (cid === null) {
      Font.draw(c, 'ÁLBUM DE VIAGEM', 8, 8, '#ffffff'); const s = ORDEM_ALBUM.reduce((m, k) => m + carimbados(k), 0) + ' carimbos'; Font.draw(c, s, 232 - Font.width(s), 8, '#f8d95e');
      ORDEM_ALBUM.forEach((k, i) => {
        const [x, y, w, h] = CARTAO(i), n = carimbados(k), t = paginasDoAlbum()[k].length; R(c, x - 1, y - 1, w + 2, h + 2, i === sel ? '#f8d040' : '#24243a'); R(c, x, y, w, h, n === t ? '#fff0b0' : '#fffaf0');
        const nm = nomeDaCidade(k).replace(' DE CALDAS', ''); Font.draw(c, nm, x + (w >> 1) - (Font.width(nm) >> 1), y + 4, '#303040'); R(c, x + 7, y + 16, 60, 6, '#24243a'); R(c, x + 8, y + 17, 58, 4, '#e4dcc8'); R(c, x + 8, y + 17, Math.round(58 * n / t), 4, n === t ? '#f0a020' : '#4aa868');
        const q = n + ' de ' + t; Font.draw(c, q, x + 7, y + 26, '#6a5a3a'); if (S.festasCid && S.festasCid[k]) { R(c, x + 52, y + 25, 1, 9, '#8a5a34'); for (let j = 0; j < 4; j++) R(c, x + 53, y + 25 + j, 8 - j * 2, 1, '#e8407a'); R(c, x + 53, y + 29, 4, 1, '#e8407a'); } if (n === t) c.drawImage(ICON.star, x + 62, y + 25);
      });
      Font.draw(c, 'Toque na cidade. B: voltar', 8, 148, '#d8ecf8'); return;
    }
    const L = paginasDoAlbum()[cid], n = Math.ceil(L.length / 6), festa = S.festasCid && S.festasCid[cid]; Font.draw(c, nomeDaCidade(cid), 8, 8, '#ffffff'); const s = carimbados(cid) + ' de ' + L.length + (n > 1 ? '   página ' + (pg + 1) + '/' + n : ''); Font.draw(c, s, 232 - Font.width(s), 8, '#f8d95e');
    R(c, 4, 20, 232, 112, '#24243a'); R(c, 5, 21, 230, 110, '#fff6dc');
    L.slice(pg * 6, pg * 6 + 6).forEach((l, i) => { const x = 16 + (i % COLS) * 77, y = 26 + (i / COLS | 0) * 53, on = !!S.album[l.id]; drawCarimbo(c, l, x, y, on); let nm = nomeCurto(l.id); while (Font.width(nm) > 76 && nm.includes(' ')) nm = nm.replace(/( D[OAE]S?)? \S+$/, ''); Font.draw(c, nm, x + 27 - (Font.width(nm) >> 1), y + 41, on ? '#303040' : '#a89a78'); });
    const r = cidadeCompleta(cid) ? 'Lembrança no quarto: ' + LEMBRANCAS[cid][1] : 'Complete e ganhe: ' + LEMBRANCAS[cid][1]; Font.draw(c, r, 8, 136, '#ffe8a0');
    Font.draw(c, n > 1 ? 'Toque: virar a página. B: voltar' : 'B: voltar', 8, 148, '#d8ecf8'); if (festa) { const t = 'Fomos à festa!'; Font.draw(c, t, 232 - Font.width(t), 148, '#ffb0d0'); }
  }, async () => {
    for (; ;) {
      const e = await entrada(); const d = { left: -1, right: 1, up: -3, down: 3 }[e.k];
      if (e.k === 'b' || (cid !== null && e.y > 134)) { if (cid === null) return; cid = null; sfx('back'); continue; }
      if (cid !== null) { const n = Math.ceil(paginasDoAlbum()[cid].length / 6); pg = (pg + (e.k === 'left' || e.k === 'up' || e.x < 80 ? n - 1 : 1)) % n; sfx('ok'); continue; }
      if (d) { sel = (sel + d + 9) % 9; sfx('ok'); continue; }
      if (e.x !== undefined) { if (e.y > 145) return; const i = ORDEM_ALBUM.findIndex((_, j) => { const [x, y, w, h] = CARTAO(j); return e.x >= x && e.x < x + w && e.y >= y && e.y < y + h; }); if (i < 0) continue; sel = i; }
      cid = ORDEM_ALBUM[sel]; pg = 0; sfx('ok');
    }
  });
  A = {};
}
GRUPOS.find(g => g.t === 'Lembranças').itens = (antes => () => [['Álbum de viagem', albumDeViagem]].concat(antes()))(GRUPOS.find(g => g.t === 'Lembranças').itens);
ACH.push(['lembranca', 'Primeira lembrança de viagem'], ['mundo', 'Álbum de viagem completo'], ['ajudante', 'Ajudou alguém na rua'], ['festeira', 'Festa em todas as cidades']);

// as lembranças, no quarto
LOJA.find(x => x[0] === 'enfeite')[2].push(...ORDEM_ALBUM.map(k => [LEMBRANCAS[k][0], LEMBRANCAS[k][1], 0, '&' + NOME_CIDADE_TODAS(k)]));
Object.assign(ENFEITE_DES, {
  lem_barco: c => { R(c, 8, 62, 30, 3, '#b07848'); R(c, 11, 56, 24, 2, '#4aa8d8'); R(c, 13, 51, 20, 5, '#e8404a'); R(c, 15, 56, 16, 1, '#a82430'); R(c, 22, 34, 2, 17, '#6a4028'); for (let i = 0; i < 14; i++) R(c, 24, 36 + i, i, 1, '#ffffff'); for (let i = 0; i < 9; i++) R(c, 21 - i, 41 + i, i, 1, '#f8d95e'); },
  lem_aviao: c => { const y = Math.round(Math.sin(T / 40) * 2); R(c, 160, 0, 1, 26 + y, '#c8c8d4'); R(c, 148, 28 + y, 26, 6, '#ffffff'); R(c, 148, 32 + y, 26, 2, '#c8ccd8'); R(c, 156, 24 + y, 8, 14, '#e8404a'); R(c, 146, 23 + y, 5, 7, '#e8404a'); R(c, 168, 28 + y, 4, 3, '#5ab0f0'); R(c, 175, (T >> 2) % 2 ? 25 + y : 28 + y, 1, (T >> 2) % 2 ? 12 : 6, '#4a5060'); },
  lem_bondinho: c => { for (let i = 0; i < 60; i++) R(c, 86 + i, 10 + Math.round(i * .12), 1, 1, '#4a5060'); const x = 92 + Math.round((Math.sin(T / 90) + 1) * 20), y = 10 + Math.round((x - 80) * .12); R(c, x + 6, y, 1, 7, '#4a5060'); R(c, x, y + 7, 14, 12, '#24243a'); R(c, x + 1, y + 8, 12, 10, '#e8302c'); R(c, x + 2, y + 10, 4, 4, '#bfe4f8'); R(c, x + 8, y + 10, 4, 4, '#bfe4f8'); },
  lem_pastel: c => { for (let i = 0; i < 15; i++) R(c, 30 + Math.max(0, 7 - i), 82 + i, 32 - Math.max(0, 7 - i) * 2, 1, i % 5 === 4 ? '#e0a030' : '#f4c050'); for (let i = 0; i < 9; i++) R(c, 29 + i * 4, 96, 2, 2, '#d08a20'); R(c, 40, 87, 2, 3, '#3a2418'); R(c, 50, 87, 2, 3, '#3a2418'); R(c, 44, 92, 4, 1, '#c85a3a'); R(c, 36, 91, 3, 2, '#f8a080'); R(c, 53, 91, 3, 2, '#f8a080'); },
  lem_bola: c => { disc(c, 172, 103, 10, 2, 'rgba(0,0,0,.16)'); disc(c, 172, 94, 9, 9, '#24243a'); disc(c, 172, 94, 8, 8, '#e8702a'); R(c, 172, 86, 1, 17, '#7a3410'); R(c, 164, 94, 17, 1, '#7a3410'); [-5, 5].forEach(a => R(c, 172 + a, 89, 1, 11, '#7a3410')); R(c, 167, 89, 3, 2, '#ffb080'); },
  lem_globo: c => { R(c, 128, 88, 24, 7, '#8a4a34'); R(c, 130, 86, 20, 3, '#b0643f'); disc(c, 140, 76, 12, 12, '#a8d0e8'); disc(c, 140, 76, 11, 11, '#dff2fc'); [[132, 10, '#8a90a8'], [137, 15, '#c8605a'], [142, 12, '#788a9a'], [146, 7, '#a89aa8']].forEach(([x, h, k]) => { R(c, x, 85 - h, 4, h, k); for (let j = 2; j < h - 1; j += 3) R(c, x + 1, 85 - h + j, 1, 1, '#ffe890'); }); for (let i = 0; i < 7; i++) R(c, 132 + (i * 5) % 17, 67 + ((T >> 4) + i * 5) % 17, 1, 1, '#ffffff'); },
  lem_boia: c => { disc(c, 92, 95, 18, 7, '#e8508a'); disc(c, 92, 94, 17, 6, '#f88ab0'); disc(c, 92, 93, 8, 2, '#c8406a'); R(c, 104, 72, 5, 20, '#f88ab0'); R(c, 104, 72, 2, 20, '#ffb0cc'); disc(c, 108, 72, 5, 4, '#f88ab0'); R(c, 112, 72, 5, 3, '#ffffff'); R(c, 115, 74, 3, 3, '#24243a'); R(c, 109, 70, 1, 2, '#24243a'); },
  lem_ipe: c => { R(c, 62, 91, 14, 9, '#c8643a'); R(c, 60, 89, 18, 3, '#e07a4a'); R(c, 68, 74, 3, 15, '#7a4a30'); [[62, 72, 7], [76, 72, 7], [69, 66, 8]].forEach(([x, y, r]) => { disc(c, x, y, r, r - 2, '#c8921c'); disc(c, x, y - 1, r - 1, r - 3, '#f8d040'); disc(c, x - 1, y - 2, r - 4, r - 5, '#fff0a0'); }); },
  lem_et: c => { disc(c, 196, 101, 10, 2, 'rgba(0,0,0,.16)'); etzinho(c, 196, 100, .85); R(c, 192, 84, 9, 2, '#e8407a'); R(c, 195, 84, 3, 5, '#e8407a'); }
});
Object.assign(ENFEITE_CX, { lem_barco: [8, 34, 30, 31], lem_aviao: [145, 3, 32, 38], lem_bondinho: [86, 10, 62, 28], lem_pastel: [28, 81, 36, 18], lem_bola: [162, 84, 20, 21], lem_globo: [127, 63, 26, 33], lem_boia: [73, 67, 46, 36], lem_ipe: [54, 57, 30, 44], lem_et: [185, 72, 22, 32] });

// ---------- a gente da rua: um toque e a pessoa para e conversa, no jeito da cidade ----------
const PROSA = {
  'ALFENAS': ['Bom dia, uai! Já tomou café? Então toma outro.', 'O Lago de Furnas está lindo hoje. Ontem também estava.', 'Essa menina cresceu, hein? Parece que foi ontem!', 'Vou ali na praça rapidinho. Volto de tarde.', 'Trem bom é banco de praça com sombra.', 'Cuidado com o cachorro ali. Ele lambe.'],
  'PARAGUAÇU': ['Aqui todo mundo se conhece. Você eu conheço de agora!', 'Já viu o avião da praça? Ele nunca atrasa. Também nunca sai.', 'Passou a banda e eu esqueci o que ia comprar.', 'Café daqui é tão bom que o galo toma antes de cantar.', 'Estou indo à Matriz. Cheguei cedo para pegar o meu banco.'],
  'POÇOS DE CALDAS': ['Essa fumacinha é água quente, não é fogão não!', 'Trouxe casaco? Aqui o tempo muda antes da gente.', 'Subi de bondinho e desci com o cabelo arrepiado.', 'O relógio é de flor, mas chega na hora.', 'Vim passar um fim de semana. Faz doze anos.'],
  'POUSO ALEGRE': ['Aqui o pouso é alegre até segunda-feira.', 'Já comeu pastel de milho? Então pode começar o passeio.', 'Domingo no Manduzão eu grito tanto que segunda falo fino.', 'Estou procurando o meu óculos. Está na minha cabeça, né?', 'Siga a catedral: aqui ninguém se perde.'],
  'FRANCA': ['Aqui até gato joga basquete.', 'Bonito sapatinho! Foi feito aqui?', 'Meu filho tem dois metros. De sombra, às quatro da tarde.', 'O Relógio do Sol hoje está certinho. De noite ele folga.', 'Bom é sapato novo. Melhor é tirar o sapato novo.'],
  'SÃO PAULO': ['Oi! Desculpa a pressa, estou atrasado para sair mais cedo.', 'Meu, hoje fez as quatro estações antes do almoço.', 'Só uma coxinha e já vou. Talvez duas.', 'O trânsito está ótimo! Brincadeira.', 'Peguei o metrô errado e gostei do lugar.', 'Guarda-chuva na bolsa, óculos de sol na cara. É São Paulo.'],
  'OLÍMPIA': ['Estou de chinelo desde 2010.', 'Passa protetor! Depois passa de novo.', 'Desci o toboágua e esqueci meu nome. Lembrei agora.', 'Aqui o Saci tem carteirinha de sócio.', 'Água quentinha o ano inteiro. Até meu dedo enrugou de férias.'],
  'UBERLÂNDIA': ['Aqui é plano: dá para ver o amanhã chegando.', 'Pão de queijo? Sempre. Qual era a pergunta?', 'O sabiá do parque cantou meu nome. Ou "bem-te-vi".', 'Fui dar uma volta no Fundinho e voltei com um abajur.', 'O pôr do sol aqui é de graça e não repete.'],
  'VARGINHA': ['Viu alguma luz no céu? Era poste. Mas vai que...', 'Moro aqui há anos. Neste planeta, digo.', 'Meu vizinho é meio verde. Diz que é a luz.', 'O ponto de ônibus é um disco. O ônibus, infelizmente, não voa.', 'Café de Varginha acorda até quem veio de longe. Muito longe.']
};
const PROSA_DE = { crianca: ['Quer ver eu pular num pé só? Ó! Quase.', 'Meu dente caiu e eu fiquei rico!', 'Vou ser astronauta. Ou cachorro.'], idoso: ['No meu tempo isso aqui era tudo mato. Sinto falta do mato.', 'Devagar eu chego antes: saí ontem.', 'Que menina linda! Deus abençoe. Quer uma bala? Pergunta para a mamãe.'], ciclista: ['Trim, trim! Bom dia!', 'Duas rodas, zero pressa.'], cadeirante: ['Quer apostar corrida? Aviso que eu tenho rodas.', 'Essa rampa ficou boa! Já testei três vezes.'] };
let _pedido = null;   // o favor do momento: achar um cachorro, pegar um balão ou levar uma carta
const pedidoAqui = () => _pedido && viagem && _pedido.dia === S.dia && _pedido.k === viagem.cidade ? _pedido : null;
function pessoaNoToque(x, y) {
  const [wx, wy] = pontoDaCidade(x, y), d = g => Math.abs(xDaPessoa(g) - wx);
  return genteDaRua().filter(g => d(g) <= g.meia + 5 && wy > yDaPessoa(g) - 23 && wy < yDaPessoa(g) + 4).sort((a, b) => d(a) - d(b))[0];
}
function pedidoNoToque(x, y) { const q = pedidoAqui(); if (!q || q.tipo === 'carta') return false; const [wx, wy] = pontoDaCidade(x, y), [a, b] = ondeEstaOPedido(q); return Math.abs(wx - a) < 14 && Math.abs(wy - b) < 14; }
const ondeEstaOPedido = q => q.tipo === 'balao' ? [q.x + Math.sin(T / 50) * 10, q.y - 34 + Math.sin(T / 33) * 4] : q.tipo === 'cao' ? [q.x + Math.sin(T / 40) * 6, q.y - 5] : [q.x, q.y];
async function conversarNaRua(g) {
  const v = viagem; v.rota = null; v.chegarEm = null; v.falando = g; tapHandler = null; sfx('ok');
  try {
    const quem = { who: g.jeito === 'crianca' ? 'CRIANÇA' : 'GENTE DA CIDADE' }, f = S.favores && S.favores[0] === S.dia ? S.favores[1] : 0;
    if (!pedidoAqui() && f < 2 && v.pessoas >= 1 && Math.random() < .45) { await pedirFavor(g, quem); return; }
    v.pessoas = (v.pessoas || 0) + 1; const proprias = PROSA_DE[g.jeito], L = proprias && Math.random() < .5 ? proprias : PROSA[g.cidade] || PROSA.ALFENAS;
    await say(sortear(L === proprias ? 'prosa_' + g.jeito : 'prosa_' + g.cidade, L), quem); add({ carinho: 2, diversao: 2 });
  } finally { if (viagem === v) { v.falando = null; tapHandler = toqueNoMapa; } }
}
async function pedirFavor(g, quem) {
  const v = viagem, [x0, y0, x1, y1] = limitesDoBairro(), longe = (x, y) => Math.hypot(x - v.car.x, y - v.car.y);
  const tipo = sortear('favor', ['cao', 'carta', 'balao']);
  await say({ cao: 'Meu cachorrinho escapou! É marrom e atende por Bolota. Me ajuda a achar?', carta: 'Essa carta veio parar na minha casa por engano. Leva até o lugar certo para mim?', balao: 'Meu balão voou! Está por aí, no alto. Consegue pegar?' }[tipo], quem);
  tapHandler = null; const i = await choose(['Ajudar!', 'Agora não'], { cols: 1, rows: 2, prompt: 'Vamos ajudar?' }); if (i !== 0) { await say('Tudo bem! Bom passeio para vocês.', quem); return; }
  const q = { tipo, k: v.cidade, p: v.pedaco, dia: S.dia };
  if (tipo === 'carta') { const L = lugaresDoBairro().filter(l => l.id !== 'casa' && longe(l.x, l.y) > 150), l = pick(L.length ? L : lugaresDoBairro()); Object.assign(q, { alvo: l.id, x: l.x, y: l.y + 24 }); v.marcar(l); }
  else {
    const L = genteDaRua().map(h => [h.a + 30 + (h.x0 * 7 % Math.max(1, h.larg - 60) + h.larg) % Math.max(1, h.larg - 60), h.y]).filter(([x, y]) => x > x0 + 30 && x < x1 - 30 && y > y0 && y < y1), bons = L.filter(([x, y]) => longe(x, y) > 170 && longe(x, y) < 520);
    const [x, y] = pick(bons.length ? bons : L); Object.assign(q, { x, y });
  }
  S.favores = [S.dia, (S.favores && S.favores[0] === S.dia ? S.favores[1] : 0) + 1]; _pedido = q; save();
}
async function cumprirFavor() {
  const q = _pedido, v = viagem; _pedido = null; v.rota = null; v.chegarEm = null; tapHandler = null; sfx('grow'); burst('heart', 8, 120, 50);
  try {
    await say({ cao: 'Achou a Bolota! Ela lambeu a Lilívia inteira e voltou correndo para casa.', carta: 'Carta entregue em ' + (q.alvo ? semCidade(q.alvo) : 'casa') + '! Carteira de verdade, só faltou o boné.', balao: 'Pegou o balão pela cordinha! Agora ele volta para o dono.' }[q.tipo]);
    add({ carinho: 10, diversao: 10 }); S.stars += 2; grant('ajudante'); marcar('favor'); save(); await say('Lilívia ganhou 2 estrelinhas por ajudar! ★', { who: 'MAMALECA' }); await flushAch();
  } finally { if (viagem === v) tapHandler = toqueNoMapa; }
}
function cachorrinho(c, x, y) { const r = (T >> 3) & 1; disc(c, x, y + 5, 8, 2, 'rgba(0,0,0,.2)'); R(c, x - 7, y - 3, 13, 7, '#24243a'); R(c, x - 6, y - 2, 11, 5, '#a8683c'); R(c, x + 3, y - 8, 8, 8, '#24243a'); R(c, x + 4, y - 7, 6, 6, '#c8885a'); R(c, x + 3, y - 7, 2, 5, '#7a4424'); R(c, x + 8, y - 5, 1, 1, '#24243a'); R(c, x + 10, y - 4, 1, 1, '#24243a'); R(c, x - 9, y - 6 + r, 2, 4, '#7a4424'); [-5, -2, 2, 4].forEach((a, i) => R(c, x + a, y + 3, 1, 2 + ((i + r) % 2), '#7a4424')); }
function balaoSolto(c, x, y) { disc(c, x, y, 7, 8, '#24243a'); disc(c, x, y, 6, 7, '#e8407a'); R(c, x - 3, y - 4, 2, 3, '#ffc0d8'); for (let i = 0; i < 12; i++) R(c, x + Math.round(Math.sin((T + i * 9) / 14)), y + 8 + i, 1, 1, '#6a6a80'); }
const TEXTO_FAVOR = { cao: 'CADÊ A BOLOTA?', carta: 'LEVAR A CARTA', balao: 'PEGAR O BALÃO' };
const placaDoPedido = () => [3, 93, 24 + Font.width(TEXTO_FAVOR[_pedido.tipo]), 16];
function drawPedido(c) {
  const q = pedidoAqui(); if (!q) return; const [left, top] = cantoDaCidade(viagem.c.x, viagem.c.y).map(Math.round), [wx, wy] = ondeEstaOPedido(q), sx = wx - left, sy = wy - top - EX;
  if (q.tipo !== 'carta' && sx > -14 && sx < W + 14 && sy > -EX - 20 && sy < 124) { const y = sy - 20 - Math.round(Math.abs(Math.sin(T / 12)) * 4); for (let i = 0; i < 5; i++) R(c, sx - 4 + i, y + i, 9 - i * 2, 1, '#2a6ad8'); (q.tipo === 'cao' ? cachorrinho : balaoSolto)(c, Math.round(sx), Math.round(sy)); }
  const [x, y, w, h] = placaDoPedido(), t = TEXTO_FAVOR[q.tipo], ang = Math.atan2(sy - 50, sx - 120); R(c, x, y, w, h, '#24243a'); R(c, x + 1, y + 1, w - 2, h - 2, '#dcecff'); disc(c, x + 9, y + 8, 6, 6, '#2a6ad8');
  for (let i = -3; i <= 4; i++) { const m = Math.round((4 - i) * .55); for (let j = -m; j <= m; j++) R(c, Math.round(x + 9 + Math.cos(ang) * i - Math.sin(ang) * j), Math.round(y + 8 + Math.sin(ang) * i + Math.cos(ang) * j), 1, 1, '#ffffff'); } Font.draw(c, t, x + 18, y + 5, '#1a3a7a');
}
function drawBalaoDeFala(c) {
  const g = viagem.falando; if (!g) return; const [left, top] = cantoDaCidade(viagem.c.x, viagem.c.y).map(Math.round), x = Math.round(xDaPessoa(g) - left), y = Math.round(yDaPessoa(g) - top - EX) - 30;
  R(c, x - 9, y - 6, 19, 12, '#24243a'); R(c, x - 8, y - 5, 17, 10, '#ffffff'); R(c, x - 1, y + 5, 3, 3, '#24243a'); for (let i = 0; i < 3; i++) R(c, x - 5 + i * 5, y - 1 - (((T >> 3) + i) % 3 === 0 ? 1 : 0), 2, 2, '#e8407a');
}
// por cima do mapa da cidade
const cidadeSemExtras = drawCidadeTela;
drawCidadeTela = function (c) { cidadeSemExtras(c); drawPedido(c); drawBalaoDeFala(c); drawBotaoLista(c); drawBotaoFesta(c); };
// um toque: primeiro os botões e o favor; depois as pessoas; o resto é do mapa
const toqueSemExtras = toqueNoMapa;
toqueNoMapa = function (x, y) {
  const v = viagem;
  if (v && v.tela === 'cidade' && y < 112 && !dentro(x, y, botaoMapa()) && !dentro(x, y, botaoTanque())) {
    if (dentro(x, y, botaoLista())) { press('lista'); return; }
    if (festaDe(v.cidade) && dentro(x, y, botaoFesta())) { const l = v.lugares.find(q => q.id === festaDe(v.cidade).onde); if (l) { irParaLugar(l); return; } }
    if (pedidoNoToque(x, y)) { press('favor'); return; }
    const q = pedidoAqui(); if (q && dentro(x, y, placaDoPedido())) { if (q.tipo === 'carta') irAte(v.lugares.find(l => l.id === q.alvo)); else irParaOPonto(q.x, avDe(q.y)); return; }
    const noBairro = bairrosDe(v.cidade).length && dentro(x, y, botaoBairro()), g = !noBairro && !(v.ponteiro && dentro(x, y, v.ponteiro)) && pessoaNoToque(x, y); if (g) { v.falarCom = g; press('conversa'); return; }
  }
  toqueSemExtras(x, y);
};
// o que o mapa faz com essas teclas; devolve true se cuidou do assunto
async function teclaDoMapa(k) {
  const v = viagem, q = pedidoAqui();
  if (k === 'lista') { await listaDeLugares(); return true; }
  if (k === 'conversa') { if (v.falarCom) await conversarNaRua(v.falarCom); return true; }
  if (k === 'favor') { if (q) await cumprirFavor(); return true; }
  if (q && q.tipo === 'carta' && ((k === 'chegou' && v.chegarEm && v.chegarEm.id === q.alvo) || (k === 'a' && v.perto && v.perto.id === q.alvo))) { const l = v.lugares.find(z => z.id === q.alvo); await cumprirFavor(); v.perto = l; v.parado = false; return true; }
  return false;
}
// depois de cada visita, o carimbo
const eAgoraSemAlbum = eAgora;
eAgora = async function (id) { await carimboDeViagem(id); return eAgoraSemAlbum(id); };
