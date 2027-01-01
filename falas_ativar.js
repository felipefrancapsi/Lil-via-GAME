'use strict';
// todo lugar que tem falas avisa quando a gente chega
Object.keys(PLACES).filter(id => FALAS_LUGAR[id] || FALAS_SO_DAQUI[id] || tipoDoLugar(id)).forEach(id => { const ir = PLACES[id]; if (ir) PLACES[id] = (...a) => { falaPendente = id; return ir(...a); }; });
