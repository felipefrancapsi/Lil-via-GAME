'use strict';
// ===== Falas de cada lugar: uma nova a cada visita, sem repetir até ver todas.
// FALAS_LUGAR[id][etapa] = uma fala por linha, começando por quem fala (P Papaleco, M Mamaleca, L Lilívia).
// Quem já viu todas de uma etapa ganha as da etapa seguinte quando ela crescer; quem não viu, continua nas mesmas.
const FALAS_LUGAR = {};
const falasDe = (id, etapa, texto) => { (FALAS_LUGAR[id] = FALAS_LUGAR[id] || {})[etapa] = texto.trim().split('\n'); };
const QUEM_FALA = { P: 'PAPALECO', M: 'MAMALECA', L: 'LILÍVIA' };
let falaPendente = null;   // o lugar em que acabamos de chegar: a fala sai antes do primeiro menu
// as listas que valem num lugar, na ordem: o que é só dele, o que é do tipo dele; antes dos 2 anos e depois dos 7, as falas da fase dela
function listasDoLugar(id) {
  const e = curStage(), daFase = typeof FALAS_FASE !== 'undefined' && FALAS_FASE[e], r = [];
  if (daFase && !/^cemiterio/.test(id)) return [['fase_' + daFase[0], daFase[1]]];
  if (e < 2 && !daFase) return r;
  const f = FALAS_LUGAR[id], et = f && Object.keys(f).map(Number).filter(k => k <= e).sort((a, b) => b - a)[0]; if (et !== undefined) r.push([id, f[et]]);
  if (FALAS_SO_DAQUI[id]) r.push(['so_' + id, FALAS_SO_DAQUI[id]]);
  const t = tipoDoLugar(id); if (t && FALAS_TIPO[t]) r.push(['tipo_' + t, FALAS_TIPO[t]]);
  return r;
}
const quemFalou = l => { const m = /^([a-z_]+): /.exec(l); return m ? { q: m[1], who: PEOPLE[m[1]] ? PEOPLE[m[1]].nm : 'PAPALECO', txt: l.slice(m[0].length) } : { q: l[0], who: QUEM_FALA[l[0]], txt: l.slice(2) }; };
// uma conversinha de 2 ou 3 falas seguidas: pergunta não fica sem resposta
const PARECE_RESPOSTA = /^(Então|Agora|E |Mas|Eu |Não|Ou |Está|Foi|Ela |Ele |Com |De |Da |Do |Para |Porque|Já|Pode|Tem |Sim|Obrigad|É |Essa? |Uma? |Duas|Mais)/;
function fimDaConversa(l, i) {
  let j = i; const um = quemFalou(l[i]);
  while (j + 1 < l.length && j - i < 2) { const a = quemFalou(l[j]), b = quemFalou(l[j + 1]); if (j > i && !/[?]$/.test(a.txt) && !(b.q !== a.q && (b.txt.length < 16 || PARECE_RESPOSTA.test(b.txt)))) break; if (j === i && b.q === a.q && !/[?:,]$|\.\.\.$/.test(um.txt)) break; j++; }
  return j;
}
function proximaFalaDoLugar(id) {
  const ls = listasDoLugar(id); if (!ls.length) return null;
  S.fl = S.fl || {};
  const mem = k => { const g = S.fl[k] = S.fl[k] || { v: [], n: 0 }; g.v = g.v || []; return g; };
  let par = ls.find(([k, l]) => mem(k).v.length < l.length);
  if (!par) { ls.forEach(([k]) => { mem(k).v = []; mem(k).s = 1; }); par = ls[0]; }   // viu todas daqui: recomeça
  const [k, l] = par, g = mem(k); let i = 0; while (g.v.includes(i)) i++;
  let fim = fimDaConversa(l, i); const sai = [];
  for (; i <= fim && !g.v.includes(i); i++) { g.v.push(i); sai.push(quemFalou(l[i])); }
  g.n = (g.n || 0) + 1; save(); return sai;
}
