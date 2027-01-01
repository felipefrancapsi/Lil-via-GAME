const C='lilivia-v199';const F=['./','index.html','font.js','art.js','art2.js','predios.js','vidaderua.js','cidade.js','stories.js','game.js','acoes.js','rotina.js','anim.js','objetos.js','cenas.js','agenda.js','jogos.js','falas.js','conversas.js','tempo.js','loja.js','datas.js','vida.js','colecoes.js','ruas.js','bicho.js','decor.js','familia.js','igreja.js','pizzaria.js','turismo.js','cidades.js','vizinhos.js', 'tionilson.js','geografia.js','pinheirinho.js','alfenense.js', 'unifal.js', 'bebe.js','japones.js','pocos_familia.js','falaslugar.js','falas_pocos.js','falas_paraguacu.js','falas_fases.js','falas_tipos1.js','falas_tipos2.js','falas_lojinhas.js','falas_proprias.js','falas_ativar.js','prefeituras.js','lojas.js', 'comercio.js', 'domingo.js','compras.js','lojinhas.js', 'personalidades.js', 'clube.js', 'rodoviaria.js', 'varginha.js', 'servicos.js','thermas.js','mapa.js', 'bairros.js','pontos.js', 'estadios.js', 'quintais.js', 'pracas.js', 'viagens.js', 'acontece.js', 'estradas.js', 'acesso.js', 'basquete.js', 'banda.js','marcas.js', 'feira.js','saudade.js', 'bisa.js','unifenas.js','convite.js','cofre.js','salvar.js','mao.js','fachadas.js', 'eventos.js','icon.svg','icon-180.png','icon-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
// rede primeiro; sem rede (ou com rede muito lenta) usa a cópia. Só guarda resposta boa do próprio jogo.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const copia=()=>caches.match(e.request,{ignoreSearch:true});
  const rede=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));}return r;});
  const lento=new Promise(ok=>setTimeout(ok,5000)).then(copia).then(r=>r||rede);
  e.respondWith(Promise.race([rede,lento]).then(r=>r.ok?r:copia().then(c=>c||r)).catch(()=>copia().then(c=>c||Response.error())));
});
