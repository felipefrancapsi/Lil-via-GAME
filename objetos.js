'use strict';
// ===== Toda ação mostra algo: um objeto, uma roupa ou as duas coisas =====
// a primeira regra que combinar com o nome da ação vale
const CENA_REGRAS = [
  [/vacina|injeção/, { obj: 'vacina' }],
  [/tênis/, { obj: 'tenis' }],
  [/picolé/, { obj: 'picole' }], [/balancinho/, { obj: 'balanco' }], [/sombra/, { obj: 'guardasol' }], [/espirrar água/, { obj: 'piscina' }],
  [/sopro na|beijo de esquimó|cangote|carinho|cafuné|gargalhada|cosquinha/, { obj: 'coracoes' }],
  [/voz de bicho|adivinha o som|latir|primeiros sons/, { obj: 'bichos' }],
  [/peso|muque|flexão/, { obj: 'halter' }], [/bola gigante/, { obj: 'bolona' }], [/pancada/, { obj: 'luva' }],
  [/dança do|marchar|ginástica|continência|corrida/, { obj: 'ritmo' }],
  [/balcão/, { obj: 'registradora' }], [/tribunal/, { obj: 'martelo' }], [/psicóloga/, { obj: 'livro' }],
  [/ver casas/, { obj: 'casinha' }], [/campanha/, { obj: 'cartaz' }], [/caixa de areia|pedrinhas/, { obj: 'areia' }],
  [/massinha|bater a massa|na massa/, { obj: 'massinha' }], [/aprender novidade/, { obj: 'quadro' }],
  [/fantasia|provar cosplay/, { roupa: 'vagalume' }],
  [/capa de maga/, { roupa: 'capa' }], [/orelhinhas/, { roupa: 'raposa' }], [/imitar raposa/, { roupa: 'raposa' }],
  [/chapéu seletor/, { roupa: 'chapeuMago' }], [/os óculos/, { roupa: 'oculos' }], [/usar o boné/, { roupa: 'bone' }],
  [/laço novo|penteado|cabelo/, { roupa: 'laco', obj: 'pente' }],
  [/sapatinho/, { obj: 'sapatinho' }], [/maquiagem/, { obj: 'batom' }], [/unhas/, { obj: 'esmalte' }],
  [/sapinho/, { obj: 'nada' }], [/robozinho|cavalinho robô/, { obj: 'robo' }],
  [/urs|pelúcia/, { obj: 'urso' }],
  [/coração|médic|consultar/, { obj: 'estetoscopio' }],
  [/curativo/, { obj: 'curativo' }], [/adesivo/, { obj: 'adesivo' }], [/medir/, { obj: 'fita' }],
  [/lavar as mãos/, { obj: 'pia' }],
  [/videochamada/, { obj: 'celular' }], [/foto no relógio/, { obj: 'relogio' }], [/foto/, { obj: 'camera' }],
  [/programar|jogar juntos/, { obj: 'computador' }],
  [/mapa astral|horóscopo|estrelas|desenhar o céu/, { obj: 'astral' }],
  [/sentimentos|emoções/, { obj: 'emocoes' }], [/respirar/, { obj: 'balao' }],
  [/costurar|botão|botões/, { obj: 'costura' }],
  [/desenhar|pintar|cores|colors/, { obj: 'papel' }],
  [/livr|hist|causo|contar do|contar o dia|segredo|conversar|piada/, { obj: 'livro' }],
  [/varinha|poção de|poção/, { obj: 'varinha' }], [/coruja/, { obj: 'coruja' }],
  [/água é|suquinho|brindar|água de coco|tomar água/, { obj: 'copo' }],
  [/chá/, { obj: 'cha' }], [/coxinha/, { obj: 'coxinha' }], [/massa/, { obj: 'massinha' }],
  [/fruta|uva/, { obj: 'fruta' }], [/doce|enfeitar bolo/, { obj: 'doce' }], [/lanch|servir|açaí/, { obj: 'prato' }],
  [/caixa do bar/, { obj: 'registradora' }], [/caixas/, { obj: 'caixas' }],
  [/blocos|torre/, { obj: 'blocos' }], [/boneca|bonecos|ninar/, { obj: 'boneca' }], [/brinquedos|casinha/, { obj: 'casinha' }],
  [/chocalho|batucar|colher/, { obj: 'chocalho' }], [/tambor/, { obj: 'tambor' }], [/piano/, { obj: 'piano' }],
  [/bolh/, { obj: 'bolhas' }], [/pato|patinho/, { obj: 'pato' }], [/barquinho/, { obj: 'barco' }], [/passarinho/, { obj: 'passaro' }],
  [/água|nadar|boiar|chafariz|perninhas/, { obj: 'piscina' }],
  [/flor|regar|horta|quintal/, { obj: 'flores' }],
  [/arrumar a casa/, { obj: 'vassoura' }], [/roup/, { obj: 'roupas' }],
  [/consert/, { obj: 'martelo' }],
  [/moto|buzin/, { obj: 'moto' }], [/carrinho/, { obj: 'carrinho' }],
  [/balanço na rede/, { obj: 'rede' }],
  [/barba/, { obj: 'barba' }], [/petisco/, { obj: 'osso' }],
  [/são paulo|embaixad|chutar|gol|bola no pé/, { obj: 'bandeira' }],
  [/bolinha|jogar bola|bola/, { obj: 'bola' }],
  [/bênção|terço/, { obj: 'brilho' }], [/animals|bichinhos|que fruta|bichos|animais/, { obj: 'bichos' }],
  [/hello|bye|começar aula|contar/, { obj: 'quadro' }]
];
const cenaDe = rotulo => { const r = (rotulo || '').toLowerCase(), a = CENA_REGRAS.find(([re]) => re.test(r)); return a ? a[1] : {}; };

// moto grande, para a cena de ver a moto
function drawMoto(c, x, y) {
  [-26, 26].forEach(d => { disc(c, x + d, y - 12, 12, 12, '#24242c'); disc(c, x + d, y - 12, 6, 6, '#c8ccd6'); disc(c, x + d, y - 12, 2, 2, '#606a7a'); });
  R(c, x - 26, y - 27, 46, 11, '#d83a2a'); R(c, x - 20, y - 33, 24, 6, '#d83a2a'); R(c, x - 26, y - 37, 24, 6, '#24242c'); R(c, x - 14, y - 16, 22, 9, '#606a7a'); R(c, x - 34, y - 13, 16, 3, '#c8ccd6');
  for (let i = 0; i < 26; i++) R(c, x + 26 - i * 0.45, y - 14 - i, 4, 2, '#8a96a8'); R(c, x + 8, y - 43, 14, 4, '#24242c'); disc(c, x + 21, y - 34, 5, 5, '#fff6a0'); R(c, x - 18, y - 31, 18, 2, '#ff8a70');
}
// objetos entre a pessoa e a Lilívia: (x, y) é o pé do objeto
function drawObjeto(c, o, x, t, l, h) {
  x = Math.round(x); const y = 108, b = (t >> 4) & 1;
  const mesa = () => { R(c, x - 14, y - 12, 28, 3, '#b07848'); R(c, x - 11, y - 9, 3, 9, '#8a5a34'); R(c, x + 8, y - 9, 3, 9, '#8a5a34'); };
  switch (o) {
    case 'vacina': { drawObjeto(c, 'urso', x, t, l, h); const k = Math.min(1, (t % 90) / 45), sx = Math.round(x + 24 - k * 14); R(c, sx, y - 19, 11, 4, '#e8f4ff'); R(c, sx + 2, y - 18, 5, 2, '#5ac8e8'); R(c, sx + 11, y - 20, 2, 6, '#9aa4b8'); R(c, sx - 5, y - 18, 5, 1, '#9aa4b8'); if (t % 90 > 50) { R(c, x + 4, y - 19, 6, 4, '#f2c090'); R(c, x + 6, y - 18, 2, 2, '#fff'); } break; }
    case 'urso': disc(c, x, y - 8, 7, 7, '#a8703c'); disc(c, x, y - 19, 6, 6, '#a8703c'); disc(c, x - 5, y - 24, 3, 3, '#8a5830'); disc(c, x + 5, y - 24, 3, 3, '#8a5830'); R(c, x - 3, y - 20, 1, 2, '#201008'); R(c, x + 2, y - 20, 1, 2, '#201008'); disc(c, x, y - 16, 2, 2, '#e0b888'); break;
    case 'estetoscopio': drawObjeto(c, 'urso', x, t, l, h); R(c, x - 6, y - 14, 1, 8, '#383848'); R(c, x + 5, y - 14, 1, 8, '#383848'); R(c, x - 6, y - 7, 12, 1, '#383848'); disc(c, x, y - 9, 3, 3, '#c8d2e0'); if (b) Font.draw(c, 'TUM TUM', x - 18, y - 44, '#ffffff', '#c83a6a'); break;
    case 'curativo': drawObjeto(c, 'urso', x, t, l, h); R(c, x - 5, y - 9, 10, 4, '#f2c090'); R(c, x - 1, y - 9, 3, 4, '#fff'); break;
    case 'adesivo': drawPresente(c, 'adesivo', x, y - 14 - Math.abs(Math.sin(t / 10)) * 10); break;
    case 'fita': for (let i = 0; i < 12; i++) { R(c, x - 2, y - 4 - i * 4, 4, 4, i % 2 ? '#f8d040' : '#fff0a0'); R(c, x - 2, y - 4 - i * 4, 3, 1, '#383848'); } break;
    case 'pia': mesa(); R(c, x - 9, y - 18, 18, 6, '#e8f0f8'); R(c, x - 1, y - 30, 2, 8, '#9aa4b8'); R(c, x - 1, y - 30, 7, 2, '#9aa4b8'); for (let i = 0; i < 4; i++) { R(c, x + 4, y - 27 + ((t + i * 4) % 14), 1, 3, '#6ac0ff'); disc(c, x - 7 + i * 5, y - 19 - ((t >> 2) + i) % 3, 2, 2, '#fff'); } break;
    case 'celular': R(c, x - 7, y - 30, 14, 24, '#24243a'); R(c, x - 5, y - 27, 10, 18, '#8ad0f8'); disc(c, x, y - 21, 3, 3, '#f0c098'); R(c, x - 3, y - 16, 7, 5, '#e86a8a'); if (b) Font.draw(c, 'Oi!', x - 8, y - 42, '#ffffff', '#383848'); break;
    case 'camera': R(c, x - 8, y - 24, 16, 11, '#383848'); R(c, x - 4, y - 27, 7, 3, '#383848'); disc(c, x, y - 19, 4, 4, '#8ac0e8'); disc(c, x, y - 19, 2, 2, '#24243a'); if (t % 70 < 7) { R(c, 0, 0, 240, 112, 'rgba(255,255,255,.7)'); } else if (t % 70 < 30) Font.draw(c, 'CLIC!', x - 12, y - 42, '#ffffff', '#383848'); break;
    case 'relogio': R(c, x - 5, y - 30, 10, 26, '#383848'); R(c, x - 7, y - 23, 14, 12, '#c8d2e0'); R(c, x - 5, y - 21, 10, 8, '#24243a'); R(c, x - 3, y - 18, 6, 1, '#6aff9a'); if (t % 70 < 7) R(c, 0, 0, 240, 112, 'rgba(255,255,255,.6)'); break;
    case 'computador': mesa(); R(c, x - 11, y - 30, 22, 16, '#383848'); R(c, x - 9, y - 28, 18, 12, '#101830'); for (let i = 0; i < 4; i++) R(c, x - 7, y - 26 + i * 3, 4 + ((t >> 3) + i * 5) % 11, 1, '#6aff9a'); R(c, x - 3, y - 14, 6, 2, '#606a7a'); break;
    case 'astral': R(c, x - 17, y - 66, 34, 34, '#1a1a48'); disc(c, x, y - 49, 13, 13, '#2a2a68'); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + t / 120; R(c, Math.round(x + Math.cos(a) * 12), Math.round(y - 49 + Math.sin(a) * 12), 2, 2, i % 3 ? '#fff8c0' : '#ffb0e0'); } Font.draw(c, '★', x - 3, y - 53, '#ffe860'); break;
    case 'emocoes': [['#ffd23c', 0], ['#7ab8f8', 1], ['#f87a7a', 2]].forEach(([cor, i]) => { const px = x - 16 + i * 16, py = y - 38 - Math.abs(Math.sin(t / 16 + i)) * 6; disc(c, px, py, 7, 7, cor); R(c, px - 3, py - 2, 1, 2, '#201008'); R(c, px + 2, py - 2, 1, 2, '#201008'); if (i === 0) R(c, px - 3, py + 3, 7, 1, '#201008'); if (i === 1) R(c, px - 2, py + 3, 5, 1, '#201008'); if (i === 2) R(c, px - 2, py + 2, 5, 3, '#201008'); }); break;
    case 'balao': { const r = 5 + Math.round((Math.sin(t / 30) + 1) * 6); disc(c, x, y - 34, r, r, '#f06a9a'); R(c, x, y - 34 + r, 1, 14, '#888'); Font.draw(c, Math.sin(t / 30 + 1.5) > 0 ? 'Cheira...' : 'Sopra...', x - 20, y - 62, '#ffffff', '#383848'); break; }
    case 'costura': mesa(); R(c, x - 11, y - 24, 20, 6, '#f4f4fa'); R(c, x - 11, y - 24, 5, 12, '#f4f4fa'); R(c, x + 4, y - 24, 5, 10, '#f4f4fa'); R(c, x + 6, y - 14 + b * 2, 1, 3, '#555'); disc(c, x + 11, y - 22, 3, 3, '#c83a4a'); R(c, x - 2, y - 14, 14, 2, '#c070d8'); break;
    case 'papel': R(c, x - 14, y - 8, 28, 9, '#fffdf4'); disc(c, x - 7, y - 4, 3, 3, '#ffc830'); if (t > 40) R(c, x - 1, y - 6, 6, 5, '#e05a5a'); if (t > 80) R(c, x + 7, y - 5, 4, 4, '#4aaa4a'); { const cx2 = x - 8 + (t % 40) / 2.5; R(c, cx2, y - 16 + b * 2, 3, 9, '#4a6ae8'); R(c, cx2, y - 8 + b * 2, 3, 2, '#201008'); } break;
    case 'livro': R(c, x - 15, y - 27, 30, 19, '#4a70c8'); R(c, x - 13, y - 26, 12, 16, '#fff8e8'); R(c, x + 1, y - 26, 12, 16, '#fff8e8'); for (let i = 0; i < 4; i++) { R(c, x - 11, y - 23 + i * 3, 8, 1, '#8a8aa0'); R(c, x + 3, y - 23 + i * 3, 8, 1, '#8a8aa0'); } if (t % 80 < 10) R(c, x + 1, y - 26, 12 - (t % 80), 16, '#fff'); break;
    case 'varinha': drawPresente(c, 'varinha', x, y - 20 + Math.sin(t / 8) * 4); for (let i = 0; i < 6; i++) { const a = t / 15 + i; R(c, Math.round(x + Math.cos(a) * 16), Math.round(y - 34 + Math.sin(a * 1.4) * 12), 2, 2, i % 2 ? '#ffe860' : '#c890ff'); } break;
    case 'coruja': disc(c, x, y - 22, 8, 9, '#8a6a48'); disc(c, x - 3, y - 26, 3, 3, '#fff'); disc(c, x + 3, y - 26, 3, 3, '#fff'); R(c, x - 3, y - 26, 1, 1, '#000'); R(c, x + 3, y - 26, 1, 1, '#000'); R(c, x - 1, y - 23, 2, 3, '#e8a030'); R(c, x - 6, y - 13, 12, 2, '#6a4a2a'); if (b) Font.draw(c, 'Uhu!', x - 10, y - 45, '#ffffff', '#383848'); break;
    case 'copo': mesa(); R(c, x - 5, y - 24, 10, 12, '#e8f4ff'); R(c, x - 4, y - 21 + (t % 120 > 60 ? 4 : 0), 8, 8, '#8ad0ff'); R(c, x + 2, y - 29, 2, 8, '#f06a8a'); break;
    case 'cha': mesa(); R(c, x - 10, y - 19, 9, 7, '#f4a0c0'); R(c, x + 2, y - 19, 9, 7, '#a0c8f4'); for (let i = 0; i < 3; i++) R(c, x - 7 + i * 6, y - 26 - ((t >> 2) + i * 3) % 8, 1, 4, '#fff'); break;
    case 'coxinha': mesa(); [-7, 3].forEach(dx => { disc(c, x + dx + 2, y - 17, 5, 5, '#e09a30'); R(c, x + dx + 1, y - 25, 3, 5, '#e09a30'); }); break;
    case 'massinha': mesa(); disc(c, x - 5, y - 16, 4 + b, 4 - b, '#f4e0b0'); disc(c, x + 6, y - 15, 3, 3, '#f4e0b0'); R(c, x - 12, y - 14, 24, 1, '#fff8e8'); break;
    case 'fruta': mesa(); big(c, 'apple', x - 16, y - 28, 2); big(c, 'grapes', x, y - 28, 2); break;
    case 'doce': mesa(); [-9, -1, 7].forEach((dx, i) => { disc(c, x + dx, y - 16, 4, 4, ['#6a3a20', '#f4a0c0', '#f8e8a0'][i]); R(c, x + dx - 1, y - 18, 2, 1, '#fff'); }); break;
    case 'prato': mesa(); R(c, x - 11, y - 15, 22, 3, '#f4f4fa'); disc(c, x - 3, y - 18, 6, 3, '#e8b860'); disc(c, x + 5, y - 17, 3, 3, '#d8504a'); R(c, x + 12, y - 24 + b * 2, 2, 11, '#c8d2e0'); break;
    case 'registradora': mesa(); R(c, x - 10, y - 24, 20, 12, '#5aa86a'); R(c, x - 6, y - 31, 12, 7, '#383848'); Font.draw(c, b ? '10' : '25', x - 5, y - 31, '#6aff9a'); for (let i = 0; i < 4; i++) R(c, x - 8 + i * 5, y - 21, 3, 3, '#fff'); break;
    case 'caixas': [[-12, 0], [1, 0], [-6, 11]].forEach(([dx, dy], i) => { if (t > i * 30 || i < 2) { R(c, x + dx, y - 11 - dy, 12, 10, '#c89858'); R(c, x + dx + 5, y - 11 - dy, 2, 10, '#e8c890'); } }); break;
    case 'blocos': ['#e86a6a', '#4a86d0', '#f2c230', '#5aa86a', '#c07ad8'].slice(0, 1 + Math.min(4, (t % 200) / 35 | 0)).forEach((cor, i) => R(c, x - 6 + (i % 2), y - 8 - i * 8, 12, 8, cor)); break;
    case 'boneca': { const s2 = Math.sin(t / 20) * 3; R(c, x - 4 + s2, y - 11, 8, 11, '#f06a9a'); disc(c, x + s2, y - 16, 5, 5, '#f0cdb0'); R(c, x - 5 + s2, y - 22, 10, 4, '#4a2a1a'); R(c, x - 2 + s2, y - 17, 1, 1, '#201008'); R(c, x + 2 + s2, y - 17, 1, 1, '#201008'); break; }
    case 'casinha': R(c, x - 11, y - 14, 22, 14, '#f4d8a0'); for (let i = 0; i < 9; i++) R(c, x - 13 + i, y - 15 - i, 26 - i * 2, 1, '#d85a4a'); R(c, x - 3, y - 9, 6, 9, '#8a5a34'); break;
    case 'chocalho': drawPresente(c, 'chocalho', x + ((t >> 2) & 1 ? 3 : -3), y - 18); if (b) c.drawImage(ICON.note, x + 8, y - 44); break;
    case 'tambor': R(c, x - 10, y - 18, 20, 18, '#d83a4a'); R(c, x - 11, y - 20, 22, 4, '#f4ead8'); for (let i = 0; i < 4; i++) R(c, x - 8 + i * 5, y - 15, 2, 13, '#f8d040'); R(c, x - 8, y - 30 + b * 7, 2, 10, '#8a5a34'); R(c, x + 6, y - 23 - b * 7, 2, 10, '#8a5a34'); if (b) Font.draw(c, 'BUM!', x - 12, y - 46, '#ffffff', '#383848'); break;
    case 'piano': R(c, x - 17, y - 18, 34, 18, '#24243a'); R(c, x - 15, y - 16, 30, 8, '#fff'); for (let i = 0; i < 9; i++) R(c, x - 13 + i * 3, y - 16, 1, 5, '#24243a'); R(c, x - 14 + ((t >> 3) % 9) * 3, y - 10, 3, 2, '#ffd23c'); c.drawImage(ICON.note, x - 4, y - 36 - (t % 30) / 2); break;
    case 'bolhas': for (let i = 0; i < 9; i++) { const yy = 98 - ((t * 0.7 + i * 17) % 76); c.drawImage(ICON.bubble, Math.round(x - 36 + i * 9 + Math.sin(t / 12 + i) * 4), Math.round(yy)); } break;
    case 'pato': { const s2 = Math.sin(t / 25) * 8; disc(c, x, y - 3, 17, 4, '#8ad0ff'); disc(c, x + s2, y - 8, 7, 5, '#ffd23c'); disc(c, x + s2 + 5, y - 14, 4, 4, '#ffd23c'); R(c, x + s2 + 9, y - 14, 4, 2, '#f07020'); R(c, x + s2 + 6, y - 16, 1, 1, '#201008'); break; }
    case 'barco': { const s2 = Math.sin(t / 30) * 9; disc(c, x, y - 3, 19, 4, '#8ad0ff'); R(c, x + s2 - 8, y - 9, 16, 5, '#c8704a'); R(c, x + s2, y - 24, 1, 15, '#8a5a34'); for (let i = 0; i < 9; i++) R(c, x + s2 + 1, y - 23 + i, i, 1, '#fff'); break; }
    case 'passaro': { const px = x + Math.sin(t / 30) * 14, py = y - 40 + Math.sin(t / 13) * 5; disc(c, px, py, 5, 4, '#4a9ad8'); disc(c, px + 4, py - 3, 3, 3, '#4a9ad8'); R(c, px + 7, py - 3, 2, 1, '#e8a030'); R(c, px - 6, py - ((t >> 3) & 1) * 4, 5, 2, '#2a6aa8'); break; }
    case 'piscina': disc(c, x, y - 2, 24, 5, '#8ad0ff'); for (let i = 0; i < 6; i++) { const p = (t + i * 9) % 30; R(c, Math.round(x - 18 + i * 7), Math.round(y - 4 - Math.sin(p / 30 * Math.PI) * 14), 2, 3, '#d8f4ff'); } if (b) Font.draw(c, 'Chuá!', x - 12, y - 40, '#ffffff', '#2a6aa8'); break;
    case 'flores': [-12, 0, 12].forEach((dx, i) => { R(c, x + dx, y - 10, 1, 10, '#2a7a38'); disc(c, x + dx, y - 12, 4, 4, ['#f06a8a', '#ffd23c', '#c070d8'][i]); R(c, x + dx - 1, y - 13, 2, 2, '#fff8e0'); }); break;
    case 'vassoura': { const s2 = Math.sin(t / 9) * 6; for (let i = 0; i < 24; i++) R(c, Math.round(x + s2 * (i / 24)), y - 32 + i, 2, 1, '#8a5a34'); R(c, x + s2 - 5, y - 8, 12, 8, '#e8c060'); break; }
    case 'roupas': ['#f06a9a', '#4a9ad8', '#8acc6a', '#f8d040'].slice(0, 1 + Math.min(3, (t % 180) / 40 | 0)).forEach((cor, i) => R(c, x - 10, y - 5 - i * 5, 20, 4, cor)); break;
    case 'martelo': mesa(); { const up = (t >> 3) & 1; R(c, x - 2, y - 26 - up * 6, 3, 12, '#8a5a34'); R(c, x - 6, y - 29 - up * 6, 11, 5, '#9aa4b8'); if (!up) Font.draw(c, 'TOC!', x - 12, y - 44, '#ffffff', '#383848'); } break;
    case 'moto': disc(c, x - 10, y - 4, 4, 4, '#24242c'); disc(c, x + 10, y - 4, 4, 4, '#24242c'); R(c, x - 11, y - 13, 22, 7, '#e84a2a'); R(c, x + 7, y - 21, 2, 9, '#606a7a'); R(c, x + 4, y - 22, 8, 2, '#24242c'); if (b) Font.draw(c, 'Vrum!', x - 14, y - 40, '#ffffff', '#383848'); break;
    case 'carrinho': { const s2 = Math.sin(t / 25) * 12; R(c, x + s2 - 9, y - 9, 18, 6, '#4a86d0'); R(c, x + s2 - 5, y - 14, 10, 5, '#8ac0f0'); disc(c, x + s2 - 6, y - 3, 3, 3, '#24242c'); disc(c, x + s2 + 6, y - 3, 3, 3, '#24242c'); if (b) Font.draw(c, 'Bi bi!', x - 14, y - 36, '#ffffff', '#383848'); break; }
    case 'rede': { const s2 = Math.sin(t / 28) * 7; R(c, x - 24, y - 40, 3, 40, '#8a5a34'); R(c, x + 22, y - 40, 3, 40, '#8a5a34'); for (let i = -22; i <= 22; i++) { const yy = y - 34 + Math.cos(i / 22 * 1.4) * 18; R(c, Math.round(x + i + s2 * Math.cos(i / 22 * 1.4)), Math.round(yy), 1, 5, i % 6 < 3 ? '#e86a4a' : '#f4ead8'); } break; }
    case 'coracoes': for (let i = 0; i < 5; i++) { const p = (t + i * 14) % 70; c.drawImage(ICON.heart, Math.round(l.x - 26 + i * 12 + Math.sin(t / 10 + i) * 3), Math.round(l.y - h - p / 2)); } break;
    case 'ritmo': for (let i = 0; i < 3; i++) c.drawImage(ICON.note, x - 18 + i * 16, Math.round(y - 46 - Math.abs(Math.sin(t / 10 + i)) * 12)); break;
    case 'cartaz': R(c, x - 1, y - 30, 2, 30, '#8a5a34'); R(c, x - 17, y - 54, 34, 24, '#fffdf4'); Font.draw(c, 'VITAL', x - 13, y - 47, '#2a7a38'); break;
    case 'areia': disc(c, x, y - 3, 18, 5, '#e8d098'); R(c, x - 5, y - 13, 10, 9, '#d8b870'); R(c, x + 10, y - 12 + b * 2, 3, 10, '#d83a4a'); break;
    case 'picole': R(c, x - 5, y - 32, 10, 14, '#f0608a'); R(c, x - 3, y - 34, 6, 3, '#f0608a'); R(c, x - 3, y - 30, 2, 9, '#ffb0c8'); R(c, x - 1, y - 18, 3, 9, '#e0c088'); if (t > 30) R(c, x + 5, y - 20 + ((t >> 2) % 8), 2, 3, '#f0608a'); break;
    case 'balanco': { const s2 = Math.sin(t / 20) * 9; R(c, l.x - 24, l.y - 62, 48, 3, '#8a5a34'); [-12, 12].forEach(d => { for (let i = 0; i < 48; i++) R(c, Math.round(l.x + d + s2 * i / 48), l.y - 60 + i, 1, 1, '#606a7a'); }); R(c, l.x - 14 + s2, l.y - 12, 28, 4, '#c8704a'); break; }
    case 'guardasol': R(c, x, y - 48, 2, 48, '#8a5a34'); for (let i = 0; i < 11; i++) R(c, x + 1 - 4 - i * 2, y - 56 + i, 8 + i * 4, 1, i % 4 < 2 ? '#fff' : '#4a86d0'); break;
    case 'tenis': { const up = Math.sin(t / 12) * 6; for (let i = 0; i < 12; i++) R(c, Math.round(x - 14 + i * 0.6), Math.round(y - 14 - i + up), 3, 2, '#383848'); disc(c, x - 3, y - 32 + up, 7, 9, '#d83a4a'); disc(c, x - 3, y - 32 + up, 5, 7, '#f4f4fa'); for (let i = -4; i <= 4; i += 3) { R(c, x - 3 + i, y - 38 + up, 1, 13, '#c8c8d8'); R(c, x - 8, y - 32 + i + up, 11, 1, '#c8c8d8'); } const k = (Math.sin(t / 18) + 1) / 2; disc(c, x + 6 + k * 16, y - 4 - Math.abs(Math.sin(t / 9)) * 12, 3, 3, '#d8f030'); break; }
    case 'barba': if (b) Font.draw(c, 'Puxa!', x - 14, y - 52, '#ffffff', '#383848'); break;
    case 'osso': R(c, x - 8, y - 8, 16, 4, '#f4ead8'); [-9, 7].forEach(dx => { disc(c, x + dx + 1, y - 9, 2, 2, '#f4ead8'); disc(c, x + dx + 1, y - 3, 2, 2, '#f4ead8'); }); break;
    case 'bandeira': { R(c, x - 1, y - 52, 2, 52, '#8a8a98'); const s2 = (t >> 4) & 1; R(c, x + 1, y - 52 + s2, 26, 6, '#d8202a'); R(c, x + 1, y - 46 + s2, 26, 6, '#ffffff'); R(c, x + 1, y - 40 + s2, 26, 6, '#181820'); big(c, 'ball', x - 18, y - 12 - Math.abs(Math.sin(t / 8)) * 14, 2); break; }
    case 'bola': big(c, 'ball', x - 8 + Math.sin(t / 16) * 14, y - 18 - Math.abs(Math.sin(t / 9)) * 24, 2); break;
    case 'brilho': for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + t / 40; R(c, Math.round(l.x + Math.cos(a) * 22), Math.round(l.y - h / 2 + Math.sin(a) * 22), 2, 2, '#ffe860'); } break;
    case 'bichos': { const k = (t >> 6) % 3, py = y - 44; disc(c, x, py, 9, 9, ['#c8904a', '#9a9aa8', '#ffd23c'][k]); R(c, x - 4, py - 2, 2, 2, '#201008'); R(c, x + 2, py - 2, 2, 2, '#201008'); R(c, x - 8, py - 12, 5, 6, ['#8a5830', '#70708a', '#ffd23c'][k]); R(c, x + 3, py - 12, 5, 6, ['#8a5830', '#70708a', '#ffd23c'][k]); Font.draw(c, ['AU AU!', 'MIAU!', 'PIU!'][k], x - 18, y - 66, '#ffffff', '#383848'); break; }
    case 'quadro': R(c, x - 19, y - 60, 38, 24, '#8a5a34'); R(c, x - 17, y - 58, 34, 20, '#2a5a48'); Font.draw(c, ['ABC', '1 2 3', 'Hello!'][(t >> 6) % 3], x - 13, y - 52, '#ffffff'); break;
    case 'pente': R(c, l.x - 12, l.y - h + 4 + Math.round(Math.sin(t / 7) * 4), 4, 14, '#c070d8'); for (let i = 0; i < 5; i++) R(c, l.x - 8, l.y - h + 5 + i * 3 + Math.round(Math.sin(t / 7) * 4), 3, 1, '#c070d8'); break;
    case 'halter': { const s = Math.round(Math.abs(Math.sin(t / 14)) * 16), q = y - 12 - s; R(c, x - 11, q, 22, 3, '#d8dce8'); [[-15, 5, 15], [-10, 3, 11], [7, 3, 11], [10, 5, 15]].forEach(([a, w, k]) => { R(c, x + a, q + 1 - (k >> 1), w, k, k > 11 ? '#e84a50' : '#f8c030'); R(c, x + a, q + 1 - (k >> 1), 1, k, 'rgba(255,255,255,.35)'); }); if (b) Font.draw(c, 'UPA!', x - 10, y - 52, '#ffffff', '#383848'); break; }
    case 'bolona': { const s = Math.round(Math.abs(Math.sin(t / 12)) * 8); disc(c, x, y - 13 - s, 14, 13, '#8a5ac8'); disc(c, x, y - 13 - s, 13, 12, '#a878e0'); disc(c, x - 5, y - 18 - s, 3, 3, '#d8bcf8'); break; }
    case 'luva': { const s = b * 6; disc(c, x - 6 + s, y - 34, 6, 5, '#e84a50'); R(c, x - 14 + s, y - 37, 5, 7, '#ffffff'); disc(c, x + 8 - s, y - 22, 6, 5, '#e84a50'); R(c, x + 12 - s, y - 25, 5, 7, '#ffffff'); if (b) Font.draw(c, 'PUF!', x - 10, y - 54, '#ffffff', '#383848'); break; }
    case 'sapatinho': drawPresente(c, 'sapatinho', l.x, 109); break;
    case 'batom': R(c, l.x + 14, l.y - h * 0.62 + Math.sin(t / 8) * 2, 9, 4, '#383848'); R(c, l.x + 11, l.y - h * 0.62 + Math.sin(t / 8) * 2, 3, 4, '#e8306a'); break;
    case 'esmalte': mesa(); R(c, x - 3, y - 20, 6, 8, '#e8306a'); R(c, x - 1, y - 25, 3, 5, '#383848'); break;
    case 'robo': drawPresente(c, 'robo', x + Math.sin(t / 30) * 12, y - Math.abs(Math.sin(t / 6)) * 3); if (b) Font.draw(c, 'Bip bop!', x - 20, y - 36, '#ffffff', '#383848'); break;
  }
}
// roupas e fantasias sobre a Lilívia (l = posição dela, h = altura)
// capacete e quepe na cabeça dela, com os olhos de fora
function drawChapeu(c, tipo, l, alt, escala) {
  const st = curStage(), d = DIMS[st], k = escala || PSC[st] * (place.actors._k || 1), h = (st < 2 ? [37, 32][st] : d.leg + d.torso + d.hh - 1) * k;
  const x = Math.round(l.x), y = Math.round(l.y - h), w = Math.max(8, Math.round((st < 2 ? 11 : d.hw / 2 + 1) * k));
  if (tipo === 'quepe') { R(c, x - w + 1, y - 3, w * 2 - 2, 6, '#1c2c6a'); R(c, x - w - 1, y - 5, w * 2 + 2, 3, '#26388a'); R(c, x - w, y + 3, w * 2, 2, '#10163a'); disc(c, x, y, 2, 2, '#f2c230'); return; }
  const cor = tipo === 'bombeiro' ? ['#d42a30', '#f05a4a', '#9a1c24'] : ['#2a78c8', '#5aa4e8', '#1a4a88'];
  disc(c, x, y + 2, w, 8, cor[0]); R(c, x - w, y + 2, w * 2, 4, cor[0]); R(c, x - w - 2, y + 5, w * 2 + 4, 2, cor[2]);
  R(c, x - 1, y - 7, 3, 12, cor[1]); disc(c, x - w / 2, y - 2, 2, 1, cor[1]);
  if (tipo === 'bombeiro') { R(c, x - 4, y - 1, 8, 6, '#f8d030'); R(c, x - 2, y + 1, 4, 2, cor[2]); }
}
function drawRoupa(c, roupa, l, h, t) {
  const st = curStage(), d = DIMS[st], k = PSC[st] * (place.actors._k || 1); h = (st < 2 ? [37, 32][st] : d.leg + d.torso + d.hh - 1) * k;
  const olhos = Math.round(l.y - h + (st < 2 ? [12, 11][st] : (d.eyeY || 9) + 1) * k);
  const x = Math.round(l.x), topo = Math.round(l.y - h), peito = Math.round(l.y - h * 0.42), w = Math.round(h * 0.34);
  if (roupa === 'vagalume') {   // fantasia original: vaga-lume de capuz amarelo, anteninhas que acendem e asas
    [-1, 1].forEach(s => { disc(c, x + s * (w + 5), peito + 2 + ((t >> 3) & 1) * 2, 7, 9, 'rgba(190,235,255,.85)'); R(c, x + s * (w + 3) - 1, topo + 3, 3, h * 0.4, '#f8d030'); });
    R(c, x - w, topo + 2, w * 2, 8, '#f8d030');
    R(c, x - w + 2, peito, w * 2 - 4, l.y - peito - 3, '#f8d030'); disc(c, x, peito + 9, 5, 5, (t >> 4) & 1 ? '#fffbe0' : '#b8f060'); disc(c, x, peito + 9, 2, 2, '#ffffff');
    [-1, 1].forEach(s => { R(c, x + s * 6, topo - 8, 1, 11, '#3a3a48'); disc(c, x + s * 7, topo - 10, 3, 3, (t >> 4) & 1 ? '#fffbe0' : '#b8f060'); });
  }
  if (roupa === 'raposa') { [-1, 1].forEach(s => { const bx = x + s * (w - 3); for (let i = 0; i < 9; i++) R(c, bx - (i >> 1), topo - 6 + i, 1 + (i >> 1) * 2, 1, '#e8782a'); R(c, bx - 1, topo - 1, 3, 4, '#fff0e0'); }); disc(c, x + w + 8, l.y - 12 + Math.sin(t / 10) * 3, 8, 6, '#e8782a'); disc(c, x + w + 13, l.y - 14 + Math.sin(t / 10) * 3, 3, 3, '#fff0e0'); }
  if (roupa === 'capa') { [-1, 1].forEach(s => { for (let i = 0; i < l.y - peito - 2; i++) { const e = 4 + (i >> 2); R(c, s < 0 ? x - w - e + 2 : x + w - 2, peito + i, e, 1, '#5a34a0'); } }); R(c, x - w, peito - 1, w * 2, 3, '#5a34a0'); disc(c, x, peito + 1, 2, 2, '#f8d040'); }
  if (roupa === 'chapeuMago') { for (let i = 0; i < 15; i++) R(c, x - (i >> 1), topo - 14 + i, 1 + (i >> 1) * 2, 1, '#7a5a3a'); R(c, x - 7, topo - 4, 15, 2, '#c8a030'); R(c, x - w - 2, topo + 1, w * 2 + 4, 3, '#5a4028'); const s = ['Coragem!', 'Alegria!', 'Carinho!'][(t >> 6) % 3]; Font.draw(c, s, Math.max(2, Math.min(238 - Font.width(s), x - (Font.width(s) >> 1))), 3, '#ffffff', '#383848'); }
  if (roupa === 'oculos') { const oy = olhos; [-1, 1].forEach(s => { R(c, x + s * 7 - 5, oy - 4, 11, 9, '#24243a'); R(c, x + s * 7 - 3, oy - 2, 7, 5, 'rgba(200,235,255,.6)'); }); R(c, x - 2, oy - 1, 4, 2, '#24243a'); }
  if (roupa === 'bone') { R(c, x - w, topo, w * 2, 9, '#c83a3a'); R(c, x - w - 6, topo + 7, w + 8, 3, '#a02a2a'); }
  if (roupa === 'laco') { const y = topo + 1; R(c, x - 12, y - 4, 9, 8, '#f06a9a'); R(c, x + 3, y - 4, 9, 8, '#f06a9a'); R(c, x - 3, y - 2, 6, 5, '#c03a6a'); }
}
