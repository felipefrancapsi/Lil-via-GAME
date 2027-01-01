'use strict';
// todo lugar que tem falas avisa quando a gente chega
Object.keys(FALAS_LUGAR).forEach(id => { const ir = PLACES[id]; if (ir) PLACES[id] = (...a) => { falaPendente = id; return ir(...a); }; });
