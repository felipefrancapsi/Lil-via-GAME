'use strict';
// ===== Onde cada ponto fica de verdade: dentro de cada bairro, quem está a oeste aparece à esquerda e quem está ao norte, em cima =====
// rua do endereço real de cada ponto público (conferido no mapa); onde não se sabe, não vai placa
const RUA_DE = {
  alf_matriz: 'AV. SÃO JOSÉ', consultorio: 'R. DR. MARCIAL JÚNIOR', clube: 'AV. MANOEL ALVES TAVEIRA', teatro_alf: 'PÇA. DR. FAUSTO MONTEIRO', cultura: 'AV. LINCOLN W. DA SILVEIRA', hospital: 'R. MARTINS ALFENAS',
  tur_paraguacu: 'PÇA. OSWALDO COSTA', pg_museu: 'R. DA FÁBRICA',
  tur_pocos: 'R. JUNQUEIRAS', vital_mall: 'R. ARGENTINA', pc_macacos: 'PÇA. DOM PEDRO II', es_ronaldao: 'R. HÉLIO DOMINGUETE',
  tur_pouso: 'PÇA. SEN. JOSÉ BENTO', mercadao_pa: 'AV. DUQUE DE CAXIAS', pa_santuario: 'R. BUENO BRANDÃO',
  tur_franca: 'R. SALDANHA MARINHO', es_lanchao: 'AV. LÁZARO DE S. CAMPOS',
  tur_sp: 'AV. PAULISTA', mercadao: 'R. DA CANTAREIRA', sp_ipiranga: 'R. DOS PATRIOTAS',
  ol_matriz: 'R. ANTÔNIO OLÍMPIO',
  tubal: 'PÇA. TUBAL VILELA', teatro: 'AV. RONDON PACHECO', ub_rosario: 'PÇA. DO ROSÁRIO',
  vg_matriz: 'AV. RIO BRANCO', vg_capitolio: 'R. PRES. ANTÔNIO CARLOS', memorial_et: 'R. MARIA PAIVA PINTO',
};
const GEO = {
  tur_paraguacu: [-21.54806, -45.73724],
  aviao: [-21.56224, -45.72854],
  teatro_pg: [-21.5473, -45.73667],
  pg_praca: [-21.54757, -45.73688],
  pg_museu: [-21.54848, -45.73998],
  es_aep: [-21.55282, -45.73338],
  tur_pocos: [-21.78773, -46.56851],
  relogio: [-21.78541, -46.5716],
  pc_macacos: [-21.79018, -46.56481],
  es_ronaldao: [-21.77786, -46.60585],
  pc_recanto: [-21.77573, -46.55658],
  fonte: [-21.78061, -46.57037],
  pc_pedra: [-21.76103, -46.55652],
  bt_represa: [-21.78128, -46.63673],
  bt_veu: [-21.77651, -46.61202],
  tur_pouso: [-22.23039, -45.93649],
  fonte_pa: [-22.23104, -45.93631],
  mercadao_pa: [-22.23023, -45.93746],
  pa_joao: [-22.23427, -45.93954],
  pa_santuario: [-22.23187, -45.93942],
  jo_manduzao: [-22.25194, -45.92191],
  cristo_pa: [-22.22203, -45.9839],
  pa_museu: [-22.22346, -45.93549],
  pa_horto: [-22.21638, -45.96232],
  pedrocao: [-20.56066, -47.40718],
  relogiosol: [-20.53825, -47.4011],
  es_lanchao: [-20.53508, -47.38525],
  fr_estacao: [-20.53486, -47.41106],
  fr_parque: [-20.51519, -47.40748],
  fr_teatro: [-20.53658, -47.39005],
  fr_zoo: [-20.47973, -47.40373],
  tur_sp: [-23.56141, -46.65588],
  ibira: [-23.58596, -46.65843],
  lib_torii: [-23.55518, -46.63577],
  sp_se: [-23.55128, -46.63434],
  luz_estacao: [-23.53511, -46.63531],
  sp_ipiranga: [-23.58558, -46.60968],
  ol_matriz: [-20.7378, -48.91473],
  ol_santuario: [-20.73698, -48.90864],
  ol_folclore: [-20.74259, -48.8958],
  es_terezabreda: [-20.73473, -48.91431],
  ol_dinos: [-20.71735, -48.90699],
  ol_hotbeach: [-20.71994, -48.90681],
  tubal: [-18.92081, -48.27866],
  teatro: [-18.89539, -48.25273],
  ub_rosario: [-18.92381, -48.27907],
  fd_praca: [-18.92369, -48.28119],
  sm_ufu: [-18.91847, -48.25818],
  es_sabia: [-18.91332, -48.23373],
  ub_espirito: [-18.92528, -48.30202],
  ub_siqui: [-18.87548, -48.28727],
  memorial_et: [-21.53951, -45.43693],
  museu_vg: [-21.55644, -45.43311],
  vg_estacao: [-21.55435, -45.4351],
  vg_matriz: [-21.55673, -45.43509],
  vg_capitolio: [-21.55613, -45.43714],
  es_melao: [-21.57013, -45.41413],
  vg_zoo: [-21.56933, -45.44509],
  pc_palace: [-21.7884, -46.566],
  pa_teatro: [-22.23, -45.937],
  tur_franca: [-20.5383, -47.4009],
  fr_museu: [-20.537, -47.4015],
  mercadao: [-23.5417, -46.6295],
  luz_teatro: [-23.5453, -46.6386],
  sp_pacaembu: [-23.548, -46.665],
  mercado: [-18.913, -48.28],
  tur_uber: [-18.916, -48.235],
  rio_pc: [-21.7908, -46.5632],
  roca_pc: [-21.79085, -46.56296],
  vital_urban: [-21.7939, -46.5686],
  vital_mall: [-21.8017, -46.5634],
};
(function arrumarPeloMapa() {
  TOWN.pedacos.forEach(([, x0, x1, r0, r1]) => {
    const dentroDele = q => q[1] >= x0 && q[1] <= x1 && q[2] >= r0 * FILA && q[2] < (r1 + 1) * FILA;
    const aqui = TOWN.marcos.filter(m => GEO[m[0]] && dentroDele(m)).map(m => ({ id: m[0], x: m[1], y: m[2] }))
      .concat(TOWN.blds.filter(b => GEO[b.id] && dentroDele([b.id, b.x, b.y])).map(b => ({ id: b.id, x: b.x, y: b.y })));
    if (aqui.length < 2) return;
    const norma = (v, i) => { const min = Math.min(...v), max = Math.max(...v); return max > min ? (v[i] - min) / (max - min) : .5; };
    const vagas = aqui.map(a => [a.x, a.y]), X = vagas.map(v => v[0]), Y = vagas.map(v => v[1]), L = aqui.map(a => GEO[a.id][1]), N = aqui.map(a => -GEO[a.id][0]);
    const custo = (i, v) => (norma(L, i) - norma(X, v)) ** 2 + (norma(N, i) - norma(Y, v)) ** 2;
    const vaga = aqui.map((_, i) => i);
    for (let mudou = true; mudou;) {   // troca de dois em dois enquanto alguém ficar mais perto do lugar real
      mudou = false;
      for (let i = 0; i < vaga.length; i++) for (let j = i + 1; j < vaga.length; j++)
        if (custo(i, vaga[j]) + custo(j, vaga[i]) < custo(i, vaga[i]) + custo(j, vaga[j]) - 1e-9) { [vaga[i], vaga[j]] = [vaga[j], vaga[i]]; mudou = true; }
    }
    aqui.forEach((a, i) => {
      const [x, y] = vagas[vaga[i]], m = TOWN.marcos.find(q => q[0] === a.id), b = TOWN.blds.find(q => q.id === a.id), porta = noMapa(a.id);
      if (m) { m[1] = x; m[2] = y; } else { b.x = x; b.y = y; }
      porta.x = x + 1; porta.y = y + 1;
    });
  });
})();
