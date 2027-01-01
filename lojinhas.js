'use strict';
// ===== Lojinhas de criança em todas as cidades: uma de roupinhas de bebê e outra de calçados e laços =====
// cada cidade vende uma roupinha, um calçado e um laço que só existem lá; o que ela compra, ela usa no jogo inteiro
const ROUPINHAS = { alf: ['be_cafe', 'Grãozinho de café', 10], pg: ['be_aviao', 'Aviãozinho', 10], pc: ['be_nuvem', 'Nuvenzinha', 10], pa: ['be_morango', 'Moranguinho', 12], fr: ['be_abelha', 'Abelhinha', 12], sp: ['be_marinheiro', 'Marinheiro', 14], ol: ['be_laranja', 'Laranjinha', 10], ub: ['be_ursinho', 'Ursinho', 12], vg: ['be_et', 'Etezinho', 14] };
const SAPATINHOS = { alf: ['sa_croche', 'Sapatinho de crochê', 6], pg: ['sa_boneca', 'Sapatinho boneca', 8], pc: ['sa_pantufa', 'Pantufa de coelho', 8], pa: ['sa_flor', 'Sandália de flor', 8], fr: ['sa_botinha', 'Botinha de couro', 12], sp: ['sa_tenis', 'Tênis de luzinha', 12], ol: ['sa_agua', 'Sandália de água', 6], ub: ['sa_onca', 'Sapato de oncinha', 10], vg: ['sa_prata', 'Tênis prateado', 12] };
const LACINHOS = { alf: ['la_xadrez', 'Laço xadrez', 6], pg: ['la_bolinha', 'Laço de bolinhas', 6], pc: ['la_renda', 'Laço de renda', 8], pa: ['la_grande', 'Laço gigante', 10], fr: ['la_perola', 'Laço com pérola', 8], sp: ['la_listra', 'Laço listrado', 6], ol: ['la_flor', 'Flor no cabelo', 8], ub: ['la_fita', 'Laço com fitinhas', 8], vg: ['la_brilho', 'Laço que brilha', 12] };
const daLojinha = o => Object.values(o).map(([id, nome, preco]) => [id, nome, preco, '%']);
LOJA.find(x => x[0] === 'estampa')[2].push(...daLojinha(ROUPINHAS));
LOJA.push(['sapato', 'Calçados', daLojinha(SAPATINHOS)], ['laco', 'Laços', daLojinha(LACINHOS)]);

// ---------- as roupinhas, ponto a ponto ----------
const DESENHO_ROUPA = {
  be_aviao: ['#a8dcf8', ['...w...', '..www..', 'wwwwwww', '...w...', '..www..'], { w: '#ffffff' }],
  be_nuvem: ['#b8d0f8', ['..ww...', '.wwwww.', 'wwwwwww', '.......', '.y...y.'], { w: '#ffffff', y: '#fff0a0' }],
  be_et: ['#4a4a8a', ['.ggggg.', 'gkgggkg', 'gkkgkkg', '.ggggg.', '..ggg..'], { g: '#78d878', k: '#1c1c2a' }]
};
function corRoupinha(id, x, y, n) {
  const a = x + 60, d = DESENHO_ROUPA[id];
  if (d) { const l = y - Math.max(2, Math.round((n - 5) / 2) + 1), k = d[1][l] && d[1][l][x + 3]; return (k && d[2][k]) || (id === 'be_et' && (a * 7 + y * 5) % 13 === 0 ? '#fff6c0' : d[0]); }
  if (id === 'be_cafe') { const u = (a + (y >> 2) * 2) % 5, v = y % 4; return v > 0 && v < 3 && (u === 1 || u === 2) ? (u === 1 ? '#7a4a2a' : '#a06a40') : '#f8ead0'; }
  if (id === 'be_morango') return y < 2 ? '#48a848' : y === 2 && a % 3 === 0 ? '#48a848' : y % 3 === 1 && (a + y) % 4 === 0 ? '#f8e060' : '#e83a50';
  if (id === 'be_abelha') return y % 4 < 2 ? '#f8c830' : '#3a2a1a';
  if (id === 'be_marinheiro') { const g = Math.abs(x + .5); return y < 4 && g > y + 1 ? '#2a4a98' : y === 4 && g < 2 ? '#e8404a' : y > 4 && y % 3 === 0 ? '#2a4a98' : '#ffffff'; }
  if (id === 'be_laranja') return y < 2 ? '#48a848' : (a * 3 + y * 5) % 11 === 0 ? '#ffd080' : '#f89a30';
  if (id === 'be_ursinho') { const g = Math.abs(x + .5); return y > 2 && g < 4 && y < n - 1 ? '#f0d8a8' : '#b8804a'; }
  return null;
}
corEstampa = (antes => (id, x, y, n) => id.startsWith('be_') ? corRoupinha(id, x, y, n) : antes(id, x, y, n))(corEstampa);

// ---------- os calçados: [cor, sola, detalhe] ----------
const COR_SAPATO = { sa_croche: ['#f8a8c0', '#d8789a', '#ffffff'], sa_boneca: ['#d8303a', '#8a1c28', '#f8d848'], sa_pantufa: ['#ffffff', '#d8d8e8', '#f8a0b8'], sa_flor: ['#f8c840', '#c8922a', '#f0609a'], sa_botinha: ['#a8683a', '#5a3018', '#e8c890'], sa_tenis: ['#4a7ae0', '#ffffff', '#f8e060'], sa_agua: ['#68d8e0', '#2a9ab8', '#ffffff'], sa_onca: ['#e8b048', '#8a5a20', '#4a2a10'], sa_prata: ['#c8d0e0', '#7a84a0', '#78f0b0'] };
function sapatoLili(c, tipo, cx, fy, st) {   // no pé dela: sentada, engatinhando ou em pé
  if (!S) return; const id = usando('sapato'), k = COR_SAPATO[id]; if (!k) return;
  const pisca = id === 'sa_tenis' && (T >> 4) & 1 ? k[2] : k[1];
  const pe = (x, y, w, h) => {   // um pezinho: (x, y) = canto de cima
    R(c, x, y, w, h, k[0]); R(c, x, y + h - 1, w, 1, pisca);
    if (id === 'sa_croche' || id === 'sa_flor') R(c, x + (w >> 1) - 1, y, 2, 1, k[2]);
    if (id === 'sa_boneca' || id === 'sa_prata') R(c, x + w - 2, y, 1, 1, k[2]);
    if (id === 'sa_pantufa') { R(c, x + 1, y - 1, 1, 1, k[2]); R(c, x + w - 2, y - 1, 1, 1, k[2]); if (w > 4) { R(c, x + 1, y + 2, 1, 1, '#5a4a6a'); R(c, x + w - 2, y + 2, 1, 1, '#5a4a6a'); } }
    if (id === 'sa_botinha') { R(c, x, y - 2, w, 2, k[0]); R(c, x, y - 2, w, 1, k[2]); }
    if (id === 'sa_onca') { R(c, x, y, 1, 1, k[2]); R(c, x + 2, y + (h > 3 ? 1 : 0), 1, 1, k[2]); }
    if (id === 'sa_agua') R(c, x + 1, y, 1, 1, k[2]);
  };
  if (tipo === 'bebe') { pe(cx - 14, fy - 6, 6, 6); pe(cx + 8, fy - 6, 6, 6); }
  else if (tipo === 'engatinha') { pe(cx - 16, fy - 13 - st, 5, 5); pe(cx + 11, fy - 13 - (1 - st), 5, 5); }
  else { pe(cx - 5, fy - 2 - st, 4, 3); pe(cx + 1, fy - 3 + st, 4, 3); }
}
function sapatoNaLoja(c, id, x, y) {   // de lado, 15 por 9; (x, y) = canto de cima
  const k = COR_SAPATO[id]; R(c, x, y + 1, 7, 8, '#24243a'); R(c, x + 5, y + 4, 10, 5, '#24243a'); R(c, x + 1, y + 2, 5, 5, k[0]); R(c, x + 5, y + 5, 9, 2, k[0]); R(c, x + 1, y + 7, 13, 1, k[1]); R(c, x + 2, y + 2, 3, 1, 'rgba(0,0,0,.25)');
  if (id === 'sa_botinha') { R(c, x, y - 2, 7, 4, '#24243a'); R(c, x + 1, y - 1, 5, 4, k[0]); R(c, x + 1, y - 1, 5, 1, k[2]); }
  else if (id === 'sa_pantufa') { R(c, x + 8, y, 4, 5, '#24243a'); R(c, x + 9, y + 1, 2, 5, k[0]); R(c, x + 10, y + 2, 1, 2, k[2]); R(c, x + 12, y + 5, 1, 1, '#24243a'); }
  else if (id === 'sa_onca') [[2, 4], [4, 5], [7, 5], [10, 6], [12, 5]].forEach(([a, b]) => R(c, x + a, y + b, 1, 1, k[2]));
  else if (id === 'sa_boneca') { R(c, x + 6, y + 3, 4, 1, k[0]); R(c, x + 8, y + 3, 1, 1, k[2]); }
  else if (id === 'sa_tenis' || id === 'sa_prata') { R(c, x + 6, y + 5, 1, 1, k[2]); R(c, x + 8, y + 5, 1, 1, k[2]); R(c, x + 2, y + 7, 3, 1, k[2]); }
  else { R(c, x + 9, y + 3, 3, 3, k[2]); R(c, x + 10, y + 4, 1, 1, id === 'sa_flor' ? '#f8e860' : k[1]); }
}

// ---------- os laços: (x, y) = o nó, como no laço de sempre ----------
function desenhaLaco(c, id, x, y, bw) {
  const [cor, esc] = bw, asas = (w, h, f) => [-1, 1].forEach(s => { for (let i = 0; i < w; i++) { const a = i === 0 ? 1 : 0; for (let j = a; j < h - a; j++) R(c, s < 0 ? x - 1 - i : x + 1 + i, y - h + j, 1, 1, f(i, j)); } }), no = (h, k = esc) => R(c, x, y - h + 1, 1, h - 2, k);
  if (id === 'la_flor') { [[-3, -3], [2, -3], [0, -6], [0, -1], [-2, -5], [2, -5], [-2, -1], [2, -1]].forEach(([a, b]) => R(c, x + a - (a < 0 ? 0 : 1), y + b, 2, 2, cor)); R(c, x - 1, y - 4, 2, 3, '#f8d030'); return; }
  if (id === 'la_grande') { asas(6, 7, (i, j) => i === 5 || j === 6 ? esc : cor); no(7); R(c, x - 3, y, 2, 2, esc); R(c, x + 2, y, 2, 2, esc); return; }
  if (id === 'la_xadrez') asas(4, 5, (i, j) => ((i >> 1) + (j >> 1)) % 2 ? '#ffffff' : '#d8303a');
  else if (id === 'la_bolinha') asas(4, 5, (i, j) => (i === 1 && j === 1) || (i === 2 && j === 3) ? '#ffffff' : cor);
  else if (id === 'la_renda') asas(4, 5, (i, j) => i === 3 ? (j % 2 ? '#ffffff' : cor) : j === 0 || j === 4 ? '#ffffff' : '#fff0f4');
  else if (id === 'la_listra') asas(4, 5, (i, j) => j % 2 ? '#ffffff' : '#2a4a98');
  else if (id === 'la_brilho') asas(4, 5, (i, j) => (i * 3 + j * 5 + (T >> 3)) % 7 === 0 ? '#ffffff' : ['#f8a0d0', '#c8a0f8', '#90d0f8'][((T >> 5) + i) % 3]);
  else asas(4, 5, (i, j) => i === 3 ? esc : cor);
  no(5, id === 'la_xadrez' ? '#8a1c28' : id === 'la_listra' ? '#e8404a' : esc);
  if (id === 'la_perola') { R(c, x - 1, y - 4, 3, 3, '#fff8f0'); R(c, x + 1, y - 2, 1, 1, '#d8c8c0'); }
  if (id === 'la_fita') { R(c, x - 2, y, 1, 4, cor); R(c, x - 3, y + 3, 1, 2, esc); R(c, x + 2, y, 1, 4, cor); R(c, x + 3, y + 3, 1, 2, esc); }
}

// ---------- as lojas ----------
const LOJINHAS = {
  alf: {
    beb: ['Cafuné Baby', 'CAFUNÉ\nBABY', gente('DONA ROSINHA', { hair: '#8a8682', style: 'bob', top: '#f0a8c0', apron: '#fff8f0' }), 'Entra, minha gente! Aqui tudo é macio, até a etiqueta eu corto antes.', ['Tocar no algodão', 'O paninho passou na bochecha dela bem devagar. Veio um sorrisinho.']],
    cal: ['Pezinho e Lacinho', 'PEZINHO E\nLACINHO', gente('DONA MIRTES', { hair: '#5a3a2a', style: 'ondas', top: '#8ac8a8', glasses: '#8a5a6a' }), 'Sapatinho de crochê eu faço aqui mesmo, entre um freguês e outro.', ['Ver o crochê', 'A Dona Mirtes fez três pontinhos e o sapatinho ganhou um pompom.']]
  },
  pg: {
    beb: ['Algodão Doce', 'ALGODÃO\nDOCE', gente('DONA OLÍVIA', { hair: '#3a2418', style: 'long', top: '#a8d0f0' }), 'Bom dia! Chegou roupinha com desenho de avião, igual ao da nossa praça.', ['Ver o enxoval', 'A Mamaleca abriu uma manta e cheirou. Cheiro de roupa de bebê não tem igual.']],
    cal: ['Passinho Miúdo', 'PASSINHO\nMIÚDO', gente('SEU DIRCEU', { hair: '#6a6a70', top: '#e8b860', apron: '#8a5a30', glasses: '#24242c' }), 'Pode sentar na banqueta que eu meço o pezinho sem pressa.', ['Medir o pezinho', 'A régua fez cócegas. O pé cabia inteiro na palma do Papaleco.']]
  },
  pc: {
    beb: ['Serra Baby', 'SERRA\nBABY', gente('DONA CATARINA', { hair: '#c8c4c0', style: 'bob', top: '#8a9ad8', scarf: '#f8d0dc' }), 'Aqui na serra esfria de tarde. Levem uma roupinha bem quentinha!', ['Sentir a mantinha', 'Enrolada na manta, ela ficou igual a um pacotinho de presente.']],
    cal: ['Pé Quentinho', 'PÉ\nQUENTINHO', gente('DONA IOLANDA', { hair: '#7a3a20', style: 'ondas', top: '#c86a8a' }), 'Pezinho frio, não! Tem pantufa com orelha e tudo.', ['Conhecer a pantufa', 'A orelha da pantufa balançou e ela acompanhou com os olhos.']]
  },
  pa: {
    beb: ['Moranguinho Kids', 'MORANGUINHO\nKIDS', gente('DONA JUREMA', { hair: '#18100c', style: 'bob', top: '#e85a6a', skin: '#ae7446' }), 'Oi, gente linda! A roupinha de morango é a que mais sai daqui.', ['Ver a vitrine', 'Tinha um berço na vitrine com um urso dormindo. O Papaleco falou baixinho com ele.']],
    cal: ['Lacinho Alegre', 'LACINHO\nALEGRE', gente('PRISCILA DO LAÇO', { hair: '#c89a50', style: 'long', top: '#f068a0', bow: '#f8d048' }), 'Laço pequeno, médio e do tamanho do mundo. Qual vai ser?', ['Testar o laço gigante', 'O laço era tão grande que a Mamaleca quase não achou a Lilívia embaixo.']]
  },
  fr: {
    beb: ['Colinho da Mogiana', 'COLINHO DA\nMOGIANA', gente('DONA BERENICE', { hair: '#a84a24', style: 'ondas', top: '#f8d070' }), 'Que bochecha! Tenho uma roupinha de abelha que é a cara dela.', ['Ouvir o chocalho', 'Chic, chic! O chocalho do balcão ganhou um par de olhos bem abertos.']],
    cal: ['Calçadinhos de Franca', 'CALÇADINHOS\nDE FRANCA', gente('SEU ARNALDO', { hair: '#5a5a60', style: 'bald', top: '#8a5a30', apron: '#e8d0a8', beard: 'rala' }), 'Franca é terra de calçado bom, e a gente faz até do tamanho de um dedão.', ['Cheirar o couro', 'O Papaleco cheirou a botinha de couro e achou que já dava para andar de moto. Não dava.']]
  },
  sp: {
    beb: ['Bebê na Avenida', 'BEBÊ NA\nAVENIDA', gente('YUMI', { hair: '#18100c', style: 'long', top: '#f4f4f8' }), 'Oi! A coleção de marinheiro acabou de chegar. Fiquem à vontade.', ['Ver o móbile', 'O móbile de barquinhos girou no teto. Ela ficou hipnotizada, e o pai também.']],
    cal: ['Mini Passos', 'MINI\nPASSOS', gente('DONA VALQUÍRIA', { hair: '#7a2a6a', style: 'bob', top: '#24243a', glasses: '#e8407a' }), 'Esse tênis acende a luz quando pisa. Até eu queria um!', ['Acender o tênis', 'A Mamaleca bateu o tênis no balcão e piscou tudo. Os olhinhos dela piscaram junto.']]
  },
  ol: {
    beb: ['Solzinho Baby', 'SOLZINHO\nBABY', gente('DONA MARISOL', { hair: '#3a2418', style: 'rabo', top: '#f8a040', skin: '#ae7446' }), 'Nesse calor, só roupinha fresca. Sintam como é levinha!', ['Sentir o ventinho', 'O ventilador balançou as roupinhas no varal. Parecia uma festa de bebês.']],
    cal: ['Pé na Água', 'PÉ NA\nÁGUA', gente('DONA GRAÇA', { hair: '#5a3a2a', style: 'curto', top: '#38b8d8', glasses: '#24242c' }), 'Sandalinha que pode molhar! Aqui em Olímpia é a campeã.', ['Molhar a sandália', 'Pingou uma gotinha no dedão. Ela encolheu o pé e fez cara de surpresa.']]
  },
  ub: {
    beb: ['Ursinho do Cerrado', 'URSINHO DO\nCERRADO', gente('DONA NOÊMIA', { hair: '#8a5a3a', style: 'bob', top: '#b8d078', apron: '#fff8e8' }), 'Trem mais fofo que entrou aqui hoje! Vem ver a roupinha de urso.', ['Abraçar o urso', 'O urso da loja era maior que ela. Os dois ficaram se olhando um tempão.']],
    cal: ['Trem de Laço', 'TREM DE\nLAÇO', gente('SEU ONOFRE', { hair: '#b8b4b0', style: 'short', top: '#5a8ad0', beard: 'rala' }), 'Quem corta a fita sou eu, quem dá o laço é a patroa. Sociedade boa, uai!', ['Ver a fita correr', 'A fita desceu do rolo fazendo um caracol. Ela seguiu a ponta até o chão.']]
  },
  vg: {
    beb: ['Planeta Bebê', 'PLANETA\nBEBÊ', gente('DONA SELENE', { hair: '#24181a', style: 'bob', top: '#9a78d8' }), 'Aqui vestimos bebês da Terra e de outros lugares também.', ['Ver a roupa de ET', 'A roupinha do manequim brilhou no escuro. O Papaleco perguntou se tinha no tamanho dele.']],
    cal: ['Disco no Pé', 'DISCO\nNO PÉ', gente('SEU HÉLIO', { hair: '#3a2a22', top: '#48a868', hat: '#c8d0e0' }), 'Tênis prateado: leve que nem nave. Só não prometo que voa.', ['Procurar a nave', 'Tinha um disco voador na prateleira, dentro de uma caixa de sapato. Era só a tampa.']]
  }
};
Object.assign(TIPOS_LOJA, {
  beb: ['#e87aa8', ['Roupinha de bebê é pequena. A conta é que não é.', 'Olha o tamanho dessa manguinha, amor!']],
  cal: ['#7a68c8', ['Ela vai ter mais sapato do que eu?', 'Já tem, Papaleco. Já tem.']]
});
const LOJINHA_VENDE = {}, TEM_DA_LOJINHA = () => [ROUPINHAS, SAPATINHOS, LACINHOS].reduce((n, o) => n + Object.values(o).filter(x => tem(x[0])).length, 0);
CIDADE_LOJA.forEach((k, i) => {
  const volta = o => o[CIDADE_LOJA[(i + 4) % CIDADE_LOJA.length].s][0];
  LOJINHA_VENDE['beb_' + k.s] = [ROUPINHAS[k.s][0], ['bolinhas', 'listras', 'florido', 'coracoes', 'estrelas', 'arcoiris'][i % 6], ['coracoes', 'florido', 'bolinhas'][i % 3] ];
  LOJINHA_VENDE['cal_' + k.s] = [SAPATINHOS[k.s][0], LACINHOS[k.s][0], volta(SAPATINHOS), volta(LACINHOS)];
});
async function escolherNaLojinha(id) {   // ela prova enquanto a seta passa; o que já é dela dá para pôr e tirar
  const ids = LOJINHA_VENDE[id].filter((x, i, l) => l.indexOf(x) === i); let sel = 0;
  const cena = c => {
    const v = menuUI && ids[menuUI.sel], item = v && itemDe(v); _prova = item ? { [item.cat]: v } : null;
    try { cenaLojinha(c, LOJAS[id], T); lili(c, 120, 107, 1.9); } finally { _prova = null; }
    const s = S.stars + (S.stars === 1 ? ' estrela' : ' estrelas'); box(c, 3, 3, 28 + Font.width(s), 16, { inner: '#f8d95e' }); c.drawImage(ICON.star, 9, 7); Font.draw(c, s, 21, 8, '#303040');
  };
  try {
    for (; ;) {
      overlay = cena;
      const it = ids.map(itemDe), i = await choose(it.map(x => tem(x.id) ? x.nome + (S.usa[x.cat] === x.id ? ' (usando)' : ' (guardado)') : x.nome + ': ' + x.preco + ' ★').concat('Voltar'), { cols: 1, start: sel, prompt: 'O que vamos provar?' });
      if (i < 0 || i >= ids.length) return; sel = i; const x = it[i];
      if (tem(x.id)) { S.usa[x.cat] = S.usa[x.cat] === x.id ? null : x.id; sfx('good'); save(); continue; }
      if (S.stars < x.preco) { sfx('miss'); await say('Faltam ' + (x.preco - S.stars) + ' ★. Brinquem mais um pouco e voltem!', { who: 'MAMALECA' }); continue; }
      if (await choose(['Levar', 'Agora não'], { cols: 1, boxW: 120, prompt: x.nome + ' por ' + x.preco + ' ★?' }) !== 0) continue;
      S.stars -= x.preco; darItem(x.id); marcar('compras'); marcar('loja'); grant('loja'); sfx('grow'); burst('star', 8, 150, 60); save();
      const n = TEM_DA_LOJINHA(); await say(x.nome + ' já vai no corpo! Também fica no guarda-roupa, em casa.');
      if (/^(be|sa|la)_/.test(x.id)) await say(n < 27 ? 'Pecinhas das lojinhas: ' + n + ' de 27. Cada cidade tem as suas!' : 'As 27 pecinhas das nove cidades! O guarda-roupa dela virou atração turística.', { who: 'MAMALECA' });
      if (n === 27 && !S.lojinhas27) { S.lojinhas27 = 1; S.stars += 20; save(); burst('star', 12, 120, 50); await say('De presente pela coleção completa: 20 estrelinhas!'); }
    }
  } finally { overlay = null; _prova = null; }
}
async function trocarCor(laco) {
  const k = Object.keys(laco ? BOWS : VESTIDOS), c = await choose(k.map(x => laco ? x[0].toUpperCase() + x.slice(1) : VESTIDOS[x][0]), { cols: 2, prompt: laco ? 'Cor do laço' : 'Cor da roupinha' }); if (c < 0) return;
  if (laco) S.bow = k[c]; else { S.dress = k[c]; vestir(); }
  add({ diversao: 6, carinho: 4 }); burst('star', 4, place.lx, 70); sfx('good'); save();
  await say(sortear('cor_lojinha', ['Ficou uma lindeza!', 'Combinou com a bochecha dela.', 'A Mamaleca tirou foto na mesma hora.', 'O espelho da loja aprovou.']));
}
async function ajudarNaLojinha(dono) {
  const r = await lembrarPedido(dono, ['Macacão', 'Touquinha', 'Luvinha', 'Meinha', 'Babador', 'Mantinha'], 'O que ela pediu?');
  await say(r.certos === r.n ? 'Pedido certinho! A cliente saiu feliz e a loja ganhou uma ajudante.' : 'Foi quase! A cliente levou uma surpresa junto e adorou.', { who: dono });
  await depoisDeBrincar({ diversao: 14, carinho: 8 }); await rewardStars('lojinha', r.certos === r.n ? 3 : 1);
}
async function acharOPar() {   // um pé está no alto; o outro está misturado na prateleira
  const todos = Object.keys(COR_SAPATO), TOTAL = 4; let vez = 0, alvo = '', ops = [], sel = 0, msg = '', errou = [], achou = false, erros = 0;
  const sortear_ = () => { const b = todos.slice().sort(() => Math.random() - .5).slice(0, 4); ops = b; alvo = b[Math.random() * 4 | 0]; sel = 0; errou = []; achou = false; msg = 'Cadê o outro pé? (' + (vez + 1) + ' de ' + TOTAL + ')'; };
  const onde = i => 15 + i * 54, grande = (c, id, x, y, k) => { c.save(); c.translate(x, y); c.scale(k, k); sapatoNaLoja(c, id, 0, 0); c.restore(); };
  sortear_();
  const ok = await rodada(c => {
    R(c, 0, 0, 240, 112, '#f4e4f4'); for (let x = 0; x < 240; x += 24) R(c, x, 0, 12, 112, '#f8ecf8'); R(c, 0, 96, 240, 16, '#d8a070'); R(c, 0, 94, 240, 3, '#b07848');
    sinal(c, 86, 8, 68, 40, '#ffffff'); grande(c, alvo, 97, 14, 3); if (achou) { Font.draw(c, '★', 78, 24, '#e8a020'); Font.draw(c, '★', 158, 24, '#e8a020'); }
    ops.forEach((id, i) => { const x = onde(i) - 6; sinal(c, x, 62, 48, 32, errou.includes(i) ? '#c8c8d0' : achou && id === alvo ? '#a8e8a8' : i === sel ? '#f8d890' : '#fffaf0'); grande(c, id, x + 9, 68, 2); });
    faixa(c, msg, 'B: sair');
  }, async () => {
    for (; ;) {
      const e = await entrada(); if (e.k === 'b') return false;
      if (e.k === 'left') { sel = Math.max(0, sel - 1); continue; } if (e.k === 'right') { sel = Math.min(3, sel + 1); continue; } if (e.k && e.k !== 'a') continue;
      if (e.x !== undefined) { const i = ops.findIndex((_, n) => e.x >= onde(n) - 8 && e.x < onde(n) + 44); if (i < 0 || e.y < 58 || e.y > 98) continue; sel = i; }
      if (ops[sel] !== alvo) { if (!errou.includes(sel)) { errou.push(sel); erros++; } sfx('miss'); msg = 'Esse é de outro pezinho!'; continue; }
      achou = true; msg = 'Achou o par!'; sfx('good'); await wait(900); if (++vez >= TOTAL) return true; sortear_();
    }
  });
  if (!ok) return;
  await say(erros ? 'Todos os pares arrumados na prateleira!' : 'Quatro pares, nenhum erro! Nenhum pezinho ficou sozinho.', { who: 'PAPALECO' });
  await depoisDeBrincar({ diversao: 16, carinho: 6 }); await rewardStars('achar_par', erros < 2 ? 3 : 1);
}

// ---------- por fora ----------
const bodyzinho = (c, x, y, cor, det) => { R(c, x - 2, y, 14, 5, '#24243a'); R(c, x, y, 10, 12, '#24243a'); R(c, x - 1, y + 1, 12, 3, cor); R(c, x + 1, y + 1, 8, 9, cor); R(c, x + 3, y + 9, 4, 2, cor); R(c, x + 3, y, 4, 2, '#fffaf0'); R(c, x + 4, y + 5, 2, 2, det); };   // 14 por 12
function fachadaLojinha(c, x, y, l) {
  const k = l.cidade, beb = l.tipo === 'beb', cl = beb ? '#fff0f6' : '#f4f0ff';
  R(c, x + 1, y + 2, 46, 31, '#24243a'); R(c, x + 2, y + 3, 44, 29, beb ? '#fbd0e0' : '#d8d0f8'); R(c, x + 2, y + 30, 44, 2, 'rgba(0,0,0,.14)'); R(c, x, y, 48, 4, '#24243a'); R(c, x + 1, y + 1, 46, 2, k.telha);
  for (let i = 0; i < 8; i++) { R(c, x + i * 6, y + 9, 6, 4, i % 2 ? cl : l.cor); disc(c, x + i * 6 + 3, y + 13, 3, 2, i % 2 ? cl : l.cor); } R(c, x, y + 8, 48, 1, '#24243a');
  R(c, x + 4, y + 16, 27, 14, '#24243a'); R(c, x + 5, y + 17, 25, 12, '#e0f4ff'); R(c, x + 34, y + 16, 11, 17, '#24243a'); R(c, x + 35, y + 17, 9, 16, '#ffffff'); R(c, x + 37, y + 19, 5, 6, '#bfe4f8'); R(c, x + 42, y + 26, 1, 2, l.cor);
  if (beb) { bodyzinho(c, x + 7, y + 17, '#a8d8f8', '#ffffff'); bodyzinho(c, x + 20, y + 17, '#f8e080', '#e8587a'); }
  else { sapatoNaLoja(c, SAPATINHOS[k.s][0], x + 6, y + 20); desenhaLaco(c, 'la_bolinha', x + 25, y + 25, BOWS.rosa); }
}

// ---------- por dentro ----------
const COR_CABIDE = ['#f8a8c0', '#a8d8f8', '#f8e080', '#b8e0a8', '#d8b8f0', '#f8c090'];
function cenaLojinha(c, l, t) {
  const k = l.cidade, beb = l.tipo === 'beb';
  R(c, 0, 0, 240, 82, beb ? '#fde8f0' : '#ece6fc'); for (let y = 6, j = 0; y < 80; y += 11, j++) for (let x = (j % 2) * 11 + 5; x < 240; x += 22) { R(c, x, y, 2, 2, beb ? '#f8c8d8' : '#d0c4f4'); R(c, x + 1, y + 2, 1, 1, beb ? '#f8c8d8' : '#d0c4f4'); }
  R(c, 0, 80, 240, 32, '#ecd0a8'); for (let x = 0; x < 240; x += 20) R(c, x, 82, 1, 30, '#d8b888'); R(c, 0, 80, 240, 3, '#ffffff'); disc(c, 120, 101, 92, 8, beb ? '#f8b8cc' : '#c0b0f0'); disc(c, 120, 101, 78, 5, beb ? '#fcd4e0' : '#d8ccfa');
  quadro(c, k, 186, 22, 46, 22);
  if (beb) {
    R(c, 8, 27, 120, 3, '#b07848'); [10, 124].forEach(x => R(c, x, 27, 2, 8, '#b07848'));
    for (let i = 0; i < 6; i++) { const x = 17 + i * 19, b = Math.round(Math.sin(t / 40 + i)); R(c, x + 4, 30, 2, 5, '#8a8a94'); bodyzinho(c, x + b, 34, COR_CABIDE[i], i % 2 ? '#ffffff' : '#e8587a'); }
    R(c, 8, 62, 74, 3, '#b07848'); [0, 1, 2, 3].forEach(i => [0, 1, 2].forEach(j => R(c, 11 + i * 18, 58 - j * 4, 14, 3, COR_CABIDE[(i + j * 2) % 6])));
    sinal(c, 140, 54, 40, 5, '#ffffff'); sinal(c, 140, 74, 40, 4, '#ffffff'); for (let i = 0; i < 8; i++) R(c, 142 + i * 5, 58, 2, 17, '#ffffff'); R(c, 143, 66, 34, 8, '#a8d8f8'); disc(c, 152, 64, 5, 4, '#b8804a'); disc(c, 148, 60, 2, 2, '#b8804a'); disc(c, 156, 60, 2, 2, '#b8804a'); R(c, 150, 63, 1, 1, '#24243a'); R(c, 153, 63, 1, 1, '#24243a');
    R(c, 159, 20, 1, 12, '#8a8a94'); [[-12, 0], [0, 1], [12, 2]].forEach(([a, i]) => { const x = 159 + Math.round(a * Math.cos(t / 50)), y = 38 + (i % 2) * 3; R(c, x, 31, 1, y - 31, '#8a8a94'); disc(c, x, y, 3, 3, ['#f8d040', '#f8a8c0', '#8ac8f0'][i]); }); R(c, 147, 31, 25, 1, '#8a8a94');
  } else {
    const ss = Object.keys(COR_SAPATO), la = Object.values(LACINHOS).map(q => q[0]), cs = Object.values(BOWS);
    [0, 1, 2].forEach(j => { const y = 36 + j * 17; R(c, 6, y, 84, 3, '#b07848'); for (let i = 0; i < 4; i++) sapatoNaLoja(c, ss[(i + j * 4 + CIDADE_LOJA.indexOf(k)) % 9], 10 + i * 20, y - 9); });
    sinal(c, 144, 23, 38, 44, '#fff0d8'); for (let i = 0; i < 9; i++) desenhaLaco(c, la[i], 151 + (i % 3) * 12, 34 + (i / 3 | 0) * 14, cs[(i * 3 + 1) % cs.length]);
    sinal(c, 112, 72, 48, 6, '#e87aa8'); R(c, 116, 79, 3, 9, '#8a5a30'); R(c, 153, 79, 3, 9, '#8a5a30');
  }
  faixaNome(c, l.nome.toUpperCase(), l.cor);
}
drawInterior = (antes => (c, kind, t) => LOJAS[kind] && /^(beb|cal)$/.test(LOJAS[kind].tipo) ? cenaLojinha(c, LOJAS[kind], t) : antes(c, kind, t))(drawInterior);

// ---------- cada loja vira um lugar do mapa ----------
TOWN.lojinhas.forEach(([s, tipo, x, y]) => {
  const ci = CIDADE_LOJA.findIndex(q => q.s === s), k = CIDADE_LOJA[ci], [nome, placa_, dono, fala, especial] = LOJINHAS[s][tipo], id = tipo + '_' + s;
  const acoes = tipo === 'beb' ? [['Escolher roupinha', () => escolherNaLojinha(id)], ['Trocar a cor', () => trocarCor(false)], ['Ajudar a vendedora', () => ajudarNaLojinha(dono.nm)]] : [['Calçados e laços', () => escolherNaLojinha(id)], ['Trocar a cor do laço', () => trocarCor(true)], ['Achar o par', acharOPar]];
  LOJAS[id] = { tipo, ci: ci - 1, cidade: k, cor: TIPOS_LOJA[tipo][0], nome, placa: placa_, dono, fala, acoes: acoes.concat([[especial[0], especial[1], 'C']]) };
  registrarLoja(id, LOJAS[id]); noMapaComercio(id, x, y, 0, placa_, (c, px, py) => fachadaLojinha(c, px, py, LOJAS[id]));
});
