'use strict';
function semana(atras){const m=lunes(new Date());m.setDate(m.getDate()-7*atras);const a={dias:0,seg:0,ok:0,tot:0};JUEGOS.forEach(g=>a[g]={n:0,suma:0,max:0});
  for(let i=0;i<7;i++){const d=new Date(m);d.setDate(m.getDate()+i);const x=S.dias[fecha(d)];if(!x)continue;if(x.listo)a.dias++;a.seg+=x.seg;
    for(const g of JUEGOS){const y=x.j[g];if(!y)continue;a[g].n+=y.n;a[g].suma+=y.suma;a[g].max=Math.max(a[g].max,y.max||0);if(g==='r'||g==='l'){a.ok+=y.ok;a.tot+=y.tot}}}return a}
function tabla(){const a=semana(0),b=semana(1),m=(x,d=0)=>x.n?(x.suma/x.n).toFixed(d).replace('.',','):'–',p=x=>x.tot?Math.round(100*x.ok/x.tot)+' %':'–';
  return`<table><tr><th></th><th>Esta</th><th>Pasada</th></tr>${[['Entrenos completos',a.dias,b.dias],['Minutos',Math.round(a.seg/60),Math.round(b.seg/60)],['Precisión en cálculo',p(a),p(b)],['Ráfaga, puntos por partida',m(a.r),m(b.r)],['Objetivo, estrellas por partida',m(a.o,1),m(b.o,1)],['Lluvia, puntos por partida',m(a.l),m(b.l)],['Eco, secuencia más larga',a.e.max||'–',b.e.max||'–'],['Bloques, número más largo',a.b.max||'–',b.b.max||'–']].map(f=>`<tr>${f.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`}
function inicio(){parar();J=null;EX=null;const h=exHoy(),u=exUltimo(),toca=!u||Date.now()-u.t>EX_SEMANAS*6048e5,exN=h?Object.keys(h.r).length:0;const d=dia(),ra=racha(),sig=pendiente(),min=Math.floor(d.seg/60),lun=lunes(new Date()),nuevo=!Object.keys(S.base).length;
  const sem=['L','M','M','J','V','S','D'].map((l,i)=>{const x=new Date(lun);x.setDate(lun.getDate()+i);const k=fecha(x),ya=S.dias[k]&&S.dias[k].listo;return`<div class="${ya?'ya':ra.com.has(k)?'comodin':''} ${k===fecha()?'es-hoy':''}">${l}<i></i></div>`}).join('');
  const banda=g=>{const ks=g==='e'?['ep','en']:[g],k=ks.filter(k=>S.base[k]).sort((a,b)=>S.niv[b]-S.niv[a])[0],n=k?S.niv[k]:0;
    const txt=!k?'Sin medir':g==='e'?[S.base.ep&&`Posiciones ${Math.floor(S.niv.ep)}`,S.base.en&&`números ${Math.floor(S.niv.en)}`].filter(Boolean).join(', ').replace(/^n/,'N'):`Nivel ${Math.floor(n)}`;
    return`<button class="banda" data-j="${g}"><i class="lleno" style="transform:scaleX(${k?n/MAX:.03})"></i>${k&&S.niv[k]-S.base[k]>=1?`<i class="base" style="left:${100*S.base[k]/MAX}%"></i>`:''}<span><strong>${NOMBRE[g]}</strong><span class="niv">${txt}${d.j[g]?'. Hecho hoy':''}</span></span>${ICONO[g]}</button>`};
  pantalla('',`<div class="inicio"><div class="cab"><h1>Blitz</h1><button class="texto" id="son" aria-pressed="${S.sonido}">Sonido: ${S.sonido?'sí':'no'}</button></div>
  <div class="hoy"><p class="racha"><b>${ra.n}</b>${ra.n===1?'día':'días'} de racha</p><div class="semana" aria-label="Entrenos de esta semana">${sem}</div></div>
  <div class="bandas">${[...orden(),'b'].map(banda).join('')}</div>
  <div class="entrenar"><button id="ex" class="${nuevo?'principal':'suave'}">${h?`Seguir examen: prueba ${exN+1} de ${PRUEBAS.length}`:'Examen de nivel'}</button><p class="nota" style="margin:8px 0 14px">${nuevo?'Empieza aquí: 12 minutos para saber tu nivel en los 5 juegos.':!u?'12 minutos para saber tu nivel en los 5 juegos.':toca?'Pasaron 4 semanas del último: repítelo y compara.':`Último: ${fechaCorta(u.t)}.`}</p>${sig?`<button class="${nuevo?'suave':'principal'}" id="ir">${nuevo?'Jugar sin examen':ENTRENO.some(g=>d.j[g])?'Continuar con '+NOMBRE[sig]:'Empezar entreno'}</button>`:'<h2>Entreno de hoy completo</h2>'}
   <p class="nota">${nuevo?'El color de cada banda mostrará tu nivel.':sig?'El entreno son Ráfaga, Objetivo, Lluvia y Eco. Bloques se juega aparte por ahora.':'Toca cualquier juego para seguir practicando.'}</p>
   <button id="aj" class="suave" style="margin-top:14px">Ajustar velocidad y tiempo</button>
   <div class="barra" style="margin-top:16px"><i style="width:${Math.min(100,d.seg/(META_MIN*.6))}%"></i></div><p class="nota">${min} de ${META_MIN} minutos hoy. Un comodín por semana cuida tu racha.</p></div>
  <div class="progreso"><h2>Tu semana</h2>${tabla()}</div>
  <div class="respaldo"><h2>Respaldo</h2><p class="nota">Tus datos viven solo en este dispositivo.</p><div><button id="exp">Exportar</button><button id="imp">Importar</button></div><input type="file" id="arch" accept="application/json,.json" hidden></div></div>`);
  marea(0);$('#aj').onclick=ajustes;$('#ex').onclick=examen;
  $('#son').onclick=()=>{S.sonido=!S.sonido;guardar();tono(523);inicio()};
  if($('#ir'))$('#ir').onclick=()=>abrir(sig);
  document.querySelectorAll('.banda').forEach(b=>b.onclick=()=>abrir(b.dataset.j));
  $('#exp').onclick=exportar;
  $('#imp').onclick=()=>$('#arch').click();
  $('#arch').onchange=e=>{const f=e.target.files[0];if(f)f.text().then(x=>{let s=null;try{s=leer(JSON.parse(x))}catch(_){}if(!s)return avisar('Ese archivo no es un respaldo de Blitz');S=s;guardar();inicio();avisar('Datos importados')})};
}
// En el iPhone abre la hoja de compartir (guardar en Archivos o AirDrop); en el computador descarga el archivo.
function exportar(){const nombre=`blitz-${fecha()}.json`,f=new File([JSON.stringify(S)],nombre,{type:'application/json'});
  const bajar=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=nombre;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(e=>{if(e.name!=='AbortError')bajar()});else bajar()}
// La banda se abre hasta llenar la pantalla y se convierte en el juego.
function abrir(g){const b=document.querySelector(`.banda[data-j=${g}]`),r=b.getBoundingClientRect(),c=document.createElement('div');
  Object.assign(c.style,{position:'fixed',inset:0,zIndex:5,background:FONDO[g]});document.body.append(c);
  const a=mover(c,[{clipPath:`inset(${Math.max(0,r.top)}px 0 ${Math.max(0,innerHeight-r.bottom)}px ${Math.max(0,r.left)}px)`},{clipPath:'inset(0 0 0 0)'}],240,{easing:'ease-in-out'});
  const listo=()=>{entrada(g);c.remove()};if(a)a.onfinish=listo;else listo()}
inicio();
document.addEventListener('touchstart',()=>{},{passive:true}); // Safari necesita esto para mostrar el botón presionado
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
