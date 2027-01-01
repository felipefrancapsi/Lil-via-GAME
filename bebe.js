'use strict';
// ===== Antes dos primeiros passinhos ela não corre, não chuta e não fala: a Mamaleca brinca no lugar dela =====
const DE_GENTE_GRANDE = new RegExp('(^|[^a-zãõáéíóúâêôç])(corr(eu|endo|er)|chut(ou|ar)|pulou|gritou|disse|falou|subiu|desceu|andou|andando|dançou|escalou|escorregou|declarou|atravessou|contou|cantou|imitou|marchou|rodou|girou|entrou|apitou|assobiou|desfilou|jogou|discurso|ida e volta|trilha|puxou|soltou a voz|bateu o pé|deu a volta|fez voz|fez uma reverência)(?![a-zãõáéíóúâêôç])', 'i');
const JA_E_DE_BEBE = /lil[íi]via|mama(?!o)|mãe|neném|colo|cangote|pescoço|cavalinho|bebê|o papaleco contou|de longe/i;
const mamaNoLugar = t => !!t && bebeDeColo() && DE_GENTE_GRANDE.test(t) && !JA_E_DE_BEBE.test(t);
fazer = (antes => async function (a, who) {
  const t = typeof a[1] === 'string' ? a[1] : a[1].fala, i = place.actors.findIndex(q => (q.nm || '') === 'MAMALECA');
  if (who || i < 0 || !mamaNoLugar(t)) return antes(a, who);
  place.anim = null; place.cena = null;
  await say(sortear('mama_no_lugar', ['A Lilívia ainda é bebezinha, então a Mamaleca foi no lugar dela.', '"Deixa que a mamãe mostra como faz!", disse a Mamaleca.', 'A Lilívia só olhou. Quem não resistiu foi a Mamaleca.', '"Quando você crescer é a sua vez. Hoje sou eu!", avisou a Mamaleca.', 'A Lilívia ficou de plateia, e a Mamaleca entrou em cena.']));
  place.anim = { tipo: 'mamafaz', i, t0: T };
  try {
    if (typeof a[1] === 'function') await a[1]();
    else { passar(10); add(FX[a[2]] || FX.B); burst('star', 3, place.lx, 70); sfx('good'); await say(t); }
  } finally { place.anim = null; }
})(fazer);
