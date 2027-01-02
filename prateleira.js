// ===== A prateleira do supermercado: 50 produtos para escolher e levar no carrinho =====
// [nome, preço, formato, cor, ela pode comer depois dos 6 meses]
const DA_PRATELEIRA = [
  ...['Banana', 'Maçã', 'Melancia', 'Melão', 'Manga', 'Laranja', 'Uva', 'Mamão', 'Abacaxi', 'Morango'].map(n => [n, 1, 'fruta', '', true]),
  ...['Cenoura', 'Tomate', 'Batata', 'Abóbora', 'Beterraba', 'Alface'].map(n => [n, 1, 'fruta', '', true]),
  ['Leite', 1, 'caixa', '#3a7ac8'], ['Suco de uva', 2, 'caixa', '#7a3a9a'], ['Cereal', 2, 'caixa', '#e8802a'], ['Aveia', 1, 'caixa', '#c8a060', true], ['Biscoito maisena', 1, 'caixa', '#d8403a'], ['Macarrão', 1, 'caixa', '#e8b830'], ['Gelatina', 1, 'caixa', '#e8508a'],
  ['Arroz', 2, 'saco', '#f4f0e4', true], ['Feijão', 2, 'saco', '#6a3a28', true], ['Farinha', 1, 'saco', '#e8dcc0'], ['Açúcar', 1, 'saco', '#a8d0f0'], ['Polvilho', 1, 'saco', '#c8e8a8'], ['Café', 2, 'saco', '#8a4a2a'], ['Pão de forma', 2, 'saco', '#e8b060'], ['Fubá', 1, 'saco', '#f8d040'],
  ['Água', 1, 'garrafa', '#88c8f0', true], ['Óleo', 2, 'garrafa', '#f0d030'], ['Água de coco', 2, 'garrafa', '#a8d878', true], ['Suco de laranja', 2, 'garrafa', '#f89028'], ['Detergente', 1, 'garrafa', '#48b868'], ['Xampu de bebê', 2, 'garrafa', '#f8a8c8'],
  ['Mel', 2, 'pote', '#f0a820'], ['Geleia', 2, 'pote', '#c82848'], ['Milho verde', 1, 'pote', '#f8d830', true], ['Ervilha', 1, 'pote', '#68a838', true], ['Papinha', 2, 'pote', '#f09858', true], ['Molho de tomate', 1, 'pote', '#d83828'],
  ['Queijo', 2, 'queijo', '', true], ['Iogurte', 1, 'copo', '#f080a8', true], ['Ovos', 2, 'ovos', '', true], ['Fralda', 3, 'pacote', '#68b8e8'], ['Sabonete', 1, 'barra', '#f8c0d8']
];
function desenharProduto(c, p, x, y) {   // (x, y) = meio, em cima da tábua
  const [n, , tipo, cor] = p, O = '#24243a', caixa = (w, h, k) => { R(c, x - w / 2 - 1, y - h - 1, w + 2, h + 2, O); R(c, x - w / 2, y - h, w, h, k); };
  if (tipo === 'fruta') mercadoria(c, n, x, y - 8);
  else if (tipo === 'queijo') mercadoria(c, 'queijo', x, y - 8);
  else if (tipo === 'caixa') { caixa(12, 16, cor); R(c, x - 6, y - 16, 12, 3, tom(cor, 1.3)); disc(c, x, y - 7, 3, 3, '#fffaf0'); }
  else if (tipo === 'saco') { caixa(13, 13, cor); R(c, x - 4, y - 17, 8, 4, cor); R(c, x - 5, y - 14, 10, 1, O); R(c, x - 4, y - 9, 8, 5, '#fffaf0'); R(c, x - 2, y - 7, 4, 1, O); }
  else if (tipo === 'garrafa') { caixa(8, 12, cor); R(c, x - 2, y - 17, 4, 5, cor); R(c, x - 2, y - 19, 4, 3, '#d8403a'); R(c, x - 4, y - 8, 8, 4, '#fffaf0'); }
  else if (tipo === 'pote') { caixa(12, 11, cor); R(c, x - 6, y - 15, 12, 3, '#b8bcc8'); R(c, x - 5, y - 8, 10, 5, '#fffaf0'); disc(c, x, y - 6, 2, 2, cor); }
  else if (tipo === 'copo') { caixa(10, 10, '#fffaf0'); R(c, x - 5, y - 8, 10, 5, cor); R(c, x - 6, y - 12, 12, 2, '#c8ccd8'); }
  else if (tipo === 'ovos') { caixa(16, 6, '#b89060'); [-5, 0, 5].forEach(a => disc(c, x + a, y - 8, 2, 3, '#fff4e0')); }
  else if (tipo === 'pacote') { caixa(17, 15, cor); disc(c, x, y - 8, 5, 5, '#fffaf0'); disc(c, x - 2, y - 9, 1, 1, O); disc(c, x + 2, y - 9, 1, 1, O); }
  else if (tipo === 'barra') { caixa(13, 7, cor); R(c, x - 3, y - 5, 6, 3, '#fffaf0'); }
  else if (tipo === 'loja') { caixa(12, 14, '#e8507a'); R(c, x - 1, y - 14, 2, 14, '#ffe080'); R(c, x - 6, y - 9, 12, 2, '#ffe080'); disc(c, x, y - 16, 3, 2, '#ffe080'); }
}
async function prateleiraDoSuper(id) {
  const i = CIDADE_LOJA.findIndex(k => 'sup_' + k.s === id), daCasa = VENDE[id][3], item = itemDe(daCasa);
  const L = DA_PRATELEIRA.concat([[ESPECIAL[i][0], 2, 'pote', '#c88840', true], [item.nome, item.preco, 'loja', '']]);
  const no = new Set(), total = () => [...no].reduce((s, k) => s + L[k][1], 0), seu = k => k === L.length - 1 && tem(daCasa);
  let sel = 0;
  const alt = () => Math.min(26, Math.floor((EX + 92) / 5)), topo = () => 112 - 5 * alt() - 2;
  const onde = k => [12 + (k % 10) * 24, topo() + (Math.floor(k / 10) + 1) * alt() - 3];
  overlay = c => {
    const h = alt();
    R(c, 0, -EX, W, EX + 160, '#f8e4b0'); faixaNome(c, 'PRATELEIRA', '#2a8a4a');
    for (let f = 0; f < 5; f++) { const y = topo() + (f + 1) * h - 3; R(c, 0, y - h + 3, W, h - 3, f & 1 ? '#8a6a48' : '#7a5c3c'); R(c, 0, y, W, 3, '#d8b078'); }
    L.forEach((p, k) => {
      const [x, y] = onde(k);
      if (k === sel) { R(c, x - 12, y - h + 4, 24, h - 4, '#fff080'); }
      desenharProduto(c, p, x, y);
      if (no.has(k) || seu(k)) { disc(c, x + 7, y - h + 9, 4, 4, '#24243a'); disc(c, x + 7, y - h + 9, 3, 3, no.has(k) ? '#48c858' : '#a8a8b8'); R(c, x + 5, y - h + 9, 2, 1, '#ffffff'); R(c, x + 6, y - h + 10, 2, 1, '#ffffff'); R(c, x + 7, y - h + 8, 2, 2, '#ffffff'); }
    });
    box(c, 2, 114, 236, 44, { fill: '#fffaf0' });
    const p = L[sel]; Font.draw(c, sel >= L.length ? 'Passar no caixa' : p[0] + ': ' + p[1] + ' ★' + (seu(sel) ? ' (já é seu)' : no.has(sel) ? ' (no carrinho)' : ''), 10, 120, '#303040');
    Font.draw(c, 'Carrinho: ' + no.size + ' = ' + total() + ' ★   Você tem ' + S.stars + ' ★', 10, 132, '#6a4a9a');
    Font.draw(c, 'A: pôr ou tirar   B: sair', 10, 145, '#8a8aa0');
    R(c, 170, 141, 62, 14, '#24243a'); R(c, 171, 142, 60, 12, sel >= L.length ? '#fff080' : '#48b868'); Font.draw(c, 'PAGAR', 188, 144, '#24243a');
  };
  overlay.cheia = true;   // já desenha a tela toda, até o alto
  let pagar = false;
  tapHandler = (x, y) => {
    if (x >= 166 && y >= 138) { sel = L.length; press('a'); return; }
    if (y >= 138) { press(x < 110 ? 'b' : 'a'); return; }
    if (y >= 112) return;
    const f = Math.floor((y - topo()) / alt()), k = f * 10 + Math.floor(x / 24); if (f >= 0 && f < 5 && k < L.length) { sel = k; press('a'); }
  };
  try {
    for (; ;) {
      const k = await nextPress();
      if (k === 'b') { pagar = false; break; }
      if (k === 'a') {
        if (sel >= L.length) { if (!no.size) { sfx('miss'); continue; } if (total() > S.stars) { sfx('miss'); continue; } pagar = true; break; }
        if (seu(sel)) sfx('miss'); else if (no.has(sel)) { no.delete(sel); sfx('back'); } else { no.add(sel); tone(880, .09, 'square', .05); }
        continue;
      }
      if (k === 'left') sel = (sel + L.length) % (L.length + 1);
      if (k === 'right') sel = (sel + 1) % (L.length + 1);
      if (k === 'up') sel = sel >= L.length ? 45 : sel >= 10 ? sel - 10 : L.length;
      if (k === 'down') sel = sel >= L.length ? 5 : sel < 40 ? sel + 10 : L.length;
      sfx('ok');
    }
  } finally { overlay = null; tapHandler = null; }
  if (!pagar || !no.size) return;
  const levou = [...no].map(k => L[k]); S.stars -= total(); sfx('good'); burst('star', 6, 120, 50); marcar('compras');
  if (no.has(L.length - 1)) darItem(daCasa);
  save();
  await say('Bipe, bipe, bipe! ' + levou.length + (levou.length === 1 ? ' item' : ' itens') + ' no caixa: ' + levou.slice(0, 5).map(p => p[0]).join(', ') + (levou.length > 5 ? ' e mais.' : '.'), { who: 'MAMALECA' });
  const dela = levou.filter(p => p[4]);
  if (dela.length && ageM() >= 6) { const p = pick(dela); add({ fome: 14 }); await say('Em casa ela já provou ' + p[0].toLowerCase() + '. Que delícia!', { who: 'PAPALECO' }); }
  else if (dela.length) await say('Por enquanto ela só olha e sente o cheirinho. Comer, só depois dos 6 meses!', { who: 'PAPALECO' });
  add({ diversao: 10, carinho: 4 });
}
