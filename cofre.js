'use strict';
// ===== Cofre: o progresso fica guardado em mais de um lugar do celular, com cópias dos últimos dias e arquivo de backup =====
let _bd = null, _cofreEm = 0, convite = null;
function abrirCofre() {
  return _bd || (_bd = new Promise(res => {
    try {
      const r = indexedDB.open('lilivia', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('save');
      r.onsuccess = () => res(r.result); r.onerror = r.onblocked = () => res(null);
    } catch (e) { res(null); }
  }));
}
async function cofre(modo, fn) {
  const bd = await abrirCofre(); if (!bd) return null;
  return new Promise(res => {
    try {
      const tx = bd.transaction('save', modo), r = fn(tx.objectStore('save'));
      if (modo === 'readonly') { r.onsuccess = () => res(r.result); r.onerror = () => res(null); }
      else { tx.oncomplete = () => res(true); tx.onerror = tx.onabort = () => res(null); }
    } catch (e) { res(null); }
  });
}
const cofrePor = (k, v) => cofre('readwrite', s => s.put(v, k));
const cofreTirar = k => cofre('readwrite', s => s.delete(k));
const cofreLer = k => cofre('readonly', s => s.get(k));
const cofreChaves = async () => (await cofre('readonly', s => s.getAllKeys())) || [];
const lerSave = txt => { try { const o = JSON.parse(txt); return o && o.needs && o.born ? arrumarSave(o) : null; } catch (e) { return null; } };
const diaReal = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

// chamado a cada save: grava a segunda cópia e, uma vez por dia, uma cópia que fica guardada por uma semana
let _diaCopiado = '';
function salvarCofre(json, ja) {
  const agora = Date.now(); if (!ja && agora - _cofreEm < 15000) return;
  _cofreEm = agora; cofrePor('atual', json);
  const k = 'd:' + diaReal(); if (_diaCopiado === k) return; _diaCopiado = k;
  cofreChaves().then(async ks => {
    if (!ks.includes(k)) await cofrePor(k, json);
    const dias = ks.filter(x => x.startsWith('d:') && x !== k).sort(); while (dias.length > 6) await cofreTirar(dias.shift());
  });
}
addEventListener('pagehide', () => { if (S) { save(); salvarCofre(JSON.stringify(S), true); } });
// ao abrir: se o save principal sumiu ou ficou para trás, usa a segunda cópia
async function doCofre(atual) {
  const txt = await Promise.race([cofreLer('atual'), wait(1500)]), o = txt && lerSave(txt);
  return o && (!atual || (o.last || 0) > (atual.last || 0) + 5000) ? o : null;
}
// pede ao navegador para não apagar o jogo quando faltar espaço
function pedirPersistencia() { try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { }); } catch (e) { } }
// Lilívia nova: a anterior vai para o cofre, nada se perde
let _niver = null;
async function arquivarLili() {
  if (!S) return; _niver = S.niver || null;
  await cofrePor('antes:' + Date.now(), JSON.stringify(S));
  const v = (await cofreChaves()).filter(k => k.startsWith('antes:')).sort(); while (v.length > 3) await cofreTirar(v.shift());
}
function voltarPara(o) {
  S = o; if (S.migrar) { delete S.migrar; vacinasEmDia(mesAtual()); S.seenMonth = mesAtual(); }
  S.last = Date.now(); meuSave = S.last; save(); salvarCofre(JSON.stringify(S), true); guardarCopia(); applyContrast(); vestir();
}

// ---------- arquivo de backup ----------
addEventListener('beforeinstallprompt', e => { e.preventDefault(); convite = e; });
const instalado = () => { try { return matchMedia('(display-mode: standalone)').matches; } catch (e) { return false; } };
// o celular só abre janelas logo depois de um toque: espera o dedo sair da tela
async function esperarToque() { for (let i = 0; i < 20 && navigator.userActivation && !navigator.userActivation.isActive; i++) await wait(80); }
async function guardarArquivo() {
  const nome = 'lilivia-' + diaReal() + '.txt', txt = 'Backup da Lilívia, ' + ageLong() + ', salvo em ' + new Date().toLocaleDateString('pt-BR') + '.\n' + exportCode() + '\n';
  const arq = new File([txt], nome, { type: 'text/plain' });
  await esperarToque(); let foi = false;
  if (navigator.canShare && navigator.canShare({ files: [arq] })) {
    try { await navigator.share({ files: [arq], title: 'Backup da Lilívia' }); foi = true; } catch (e) { if (e.name === 'AbortError') { await say('Tudo bem, fica para depois.'); return false; } }
  }
  if (!foi) { const a = document.createElement('a'); a.href = URL.createObjectURL(arq); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); }
  S.bkp = Date.now(); save(); grant('backup');
  await say(foi ? 'Backup enviado! Com esse arquivo, a Lilívia volta igualzinha, até em outro celular.' : 'Backup salvo nos downloads do celular! Com esse arquivo, a Lilívia volta igualzinha.');
  return true;
}
async function abrirArquivo() {
  await esperarToque();
  return new Promise(res => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.txt,text/plain';
    i.onchange = () => { const f = i.files[0]; f ? f.text().then(res, () => res(null)) : res(null); }; i.oncancel = () => res(null);
    i.click();
  });
}
// aceita o arquivo inteiro ou só o código
function lerCodigo(txt) {
  const linha = (txt || '').trim().split(/\s*\n\s*/).pop().replace(/\s/g, '');
  try { return lerSave(decodeURIComponent(escape(atob(linha)))); } catch (e) { return null; }
}
async function restaurar(txt) {
  if (!txt) return; const o = lerCodigo(txt);
  if (!o) { await say('Esse backup não parece certo. Escolha o arquivo que começa com "lilivia" e tente outra vez.'); return; }
  const r = await choose(['SIM', 'NÃO'], { cols: 2, boxW: 120, prompt: 'Trocar pela Lilívia do backup? A de agora fica guardada.' }); if (r !== 0) return;
  await arquivarLili(); voltarPara(o); sfx('good'); await say('Backup restaurado! A Lilívia voltou.'); return 'restore';
}
async function voltarNoTempo() {
  const ks = (await cofreChaves()).filter(k => /^(d|antes):/.test(k)), ops = [];
  for (const k of ks.sort().reverse()) {
    const o = lerSave(await cofreLer(k)); if (!o) continue;
    const m = Math.floor(o.age0 || 0), id = m < 24 ? m + (m === 1 ? ' mês' : ' meses') : Math.floor(m / 12) + ' anos';
    ops.push([k.startsWith('d:') ? k.slice(10) + '/' + k.slice(7, 9) + ', no começo do dia: ' + id : 'Lilívia anterior: ' + id, o]);
  }
  if (!ops.length) { await say('Ainda não há cópias antigas. O jogo guarda uma por dia, dos últimos 7 dias.'); return; }
  const i = await choose(ops.map(x => x[0]).concat('Voltar'), { cols: 1, prompt: 'Voltar para qual?' }); if (i < 0 || !ops[i]) return;
  const r = await choose(['SIM', 'NÃO'], { cols: 2, boxW: 120, prompt: 'Voltar para essa? A de agora fica guardada também.' }); if (r !== 0) return;
  await arquivarLili(); voltarPara(ops[i][1]); sfx('good'); await say('Pronto! A Lilívia voltou para aquele momento.'); return 'restore';
}
async function backupMenu() {
  for (; ;) {
    save(); salvarCofre(JSON.stringify(S), true); const h = new Date(), op = [['Guardar arquivo', guardarArquivo], ['Abrir arquivo', async () => restaurar(await abrirArquivo())], ['Voltar no tempo', voltarNoTempo],
      ['Copiar código', async () => { const code = exportCode(); try { await navigator.clipboard.writeText(code); S.bkp = Date.now(); await say('Código copiado! Guarde numa conversa ou nota. Para recuperar, use COLAR CÓDIGO.'); } catch (e) { try { prompt('Copie este código e guarde:', code); } catch (e2) { } } }],
      ['Colar código', async () => { let t = null; try { t = prompt('Cole aqui o código do backup:'); } catch (e) { } return restaurar(t); }]];
    if (!instalado()) op.push(['Instalar o jogo', async () => {
      if (convite) { await esperarToque(); try { convite.prompt(); await convite.userChoice; } catch (e) { } convite = null; }
      else await say('No Chrome, toque nos três pontinhos e em "Adicionar à tela inicial". O jogo abre como um aplicativo, e o celular protege melhor o progresso.');
    }]);
    op.push(['Recomeçar', async () => {
      const r = await choose(['NÃO', 'SIM'], { cols: 2, boxW: 120, prompt: 'Começar outra Lilívia? A de agora fica em VOLTAR NO TEMPO.' });
      if (r !== 1) return;
      await arquivarLili(); S = null; await newGame(); return 'restart';
    }], ['Voltar']);
    const i = await choose(op.map(x => x[0]), { cols: 2, rows: 4, prompt: 'Tudo salvo às ' + String(h.getHours()).padStart(2, '0') + ':' + String(h.getMinutes()).padStart(2, '0') });
    if (i < 0 || !op[i][1]) return;
    const r = await op[i][1](); if (r === 'restore' || r === 'restart') return r;
  }
}
// uma vez por semana, lembra de guardar o arquivo
let _lembrou = false;
async function lembrarBackup() {
  if (_lembrou || QS.has('meses') || S.dia < 3) return; const desde = Date.now() - (S.bkp || 0), adiou = Date.now() - (S.bkpDepois || 0);
  if (desde < 7 * 864e5 || adiou < 864e5) return; _lembrou = true;
  const i = await choose(['Guardar agora', 'Outro dia'], { cols: 1, boxW: 120, prompt: 'Vamos guardar a Lilívia num arquivo? Assim ela nunca se perde.' });
  if (i === 0) { if (!await guardarArquivo()) S.bkpDepois = Date.now(); } else S.bkpDepois = Date.now(); save();
}
