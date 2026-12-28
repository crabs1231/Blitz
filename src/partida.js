'use strict';
/* Lo común a los 4 juegos: entrada, salir y resultado */
const COMO={r:()=>`Resuelve todas las que puedas en ${valor_('r','dur')} segundos. Tres seguidas suben el multiplicador.`,
 o:()=>'Une los números hasta llegar al de la diana. Arrastra uno sobre otro, o tócalos en orden.',
 l:()=>`Escribe el resultado antes de que la gota toque el agua. La gota oscura limpia la pantalla. Tienes ${valor_('l','dur')} vidas.`,
 e:()=>`Mira la secuencia y repítela en el mismo orden. Son ${valor_('e','dur')} secuencias y 3 vidas.`};
const JUGAR={r:()=>rafaga(),o:()=>objetivo(),l:()=>lluvia(),e:()=>eco()};
function entrada(g){parar();const kn=g==='e'?'e'+S.modo:g,diag=g==='e'?!S.base.ep&&!S.base.en:!S.base[g];
  pantalla(g,`<div class="hoja entrada"><button class="texto" id="volver" style="align-self:start">Inicio</button>${ICONO[g]}<h1>${NOMBRE[g]}</h1><p>${COMO[g]()}</p>
  <p>${diag?'Primera partida: empieza fácil y sube hasta encontrar tu nivel.':'La dificultad sube cuando aciertas y baja cuando fallas.'}</p>
  <div class="abajo ${g==='e'?'dos':''}">${g==='e'?`<button data-m="p">${ICONO.pos}Posiciones</button><button data-m="n">${ICONO.num}Números</button>`:'<button class="principal" id="ya">Empezar</button>'}</div></div>`);
  marea(alto(S.base[kn]?S.niv[kn]:1));
  $('#volver').onclick=inicio;const ir=()=>{parar();activo=0;tono(440,.01,'sine',.001);JUGAR[g]()};
  if(g==='e')document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{S.modo=b.dataset.m;guardar();ir()});
  else{$('#ya').onclick=ir;tecla=e=>{if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();ir()}}}}
const HUD=dato=>`<div class="hud"><span class="izq"><button class="texto" id="salir">Inicio</button><button class="texto" id="pausa">Pausa</button></span><span class="niv" id="niv"></span>${dato}</div>`;
const VIDAS='<span class="vidas" id="vidas" role="img"></span>';
function vidas(n,max=3){const v=$('#vidas');v.innerHTML=[...Array(max).keys()].map(i=>`<i class="${i<n?'':'no'}"></i>`).join('');v.setAttribute('aria-label',n+' vidas')}
function sumarTiempo(){dia().seg+=Math.round(activo);activo=0;guardar()}
function salida(){$('#salir').onclick=volverInicio;$('#pausa').onclick=pausar}
function volverInicio(){parar();sumarTiempo();inicio()}
// El velo tapa la partida: en pausa no se ve el problema.
function pausar(){if(pausado||!$('#pausa'))return;pausado=true;const v=document.createElement('div');v.id='velo';v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label','Juego en pausa');
  v.innerHTML='<h1>En pausa</h1><button class="principal" id="seguir">Continuar</button><button id="dejar">Inicio</button><p class="nota">Si vuelves al inicio, esta partida no cambia tu nivel.</p>';
  app.inert=true;document.body.append(v);$('#seguir').onclick=seguir;$('#dejar').onclick=volverInicio;$('#seguir').focus()}
function seguir(){if(!pausado)return;pausado=false;app.inert=false;$('#velo').remove();if(document.activeElement)document.activeElement.blur()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausar()});
// valor: lo que cuenta para récord y promedio semanal
function terminar(g,niv,{valor,unidad,ok,tot,hechos=[],errores=[],seg=0}){parar();const k=niv.k,antes=niv.antes,diag=niv.diag,f=niv.cerrar(),rec=valor>S.rec[k];if(rec)S.rec[k]=valor;
  const d=dia(),x=d.j[g]||(d.j[g]={n:0,suma:0,ok:0,tot:0,max:0});x.n++;x.suma+=valor;x.ok+=ok;x.tot+=tot;x.max=Math.max(x.max||0,valor);
  const completo=!d.listo&&JUEGOS.every(j=>d.j[j]);if(completo)d.listo=true;sumarTiempo();
  const n=Math.floor(f),dif=n-Math.floor(antes),sig=pendiente(),vistos=new Set();
  const h=niv.hist,pts=h.map((v,i)=>[h.length>1?100*i/(h.length-1):100,100-alto(v)*100]),curva='M0 100L'+pts.map(p=>p.map(c=>c.toFixed(1)).join(' ')).join('L')+'L100 100z';
  const rep=errores.filter(e=>!vistos.has(e.q)&&vistos.add(e.q)).slice(0,6),tips=consejos(g,{errores,ok,tot,seg,modo:k==='ep'?'p':'n',estrellas:valor});
  pantalla(g,`<div class="hoja"><svg class="curva" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${curva}" fill="var(--color)"/></svg>
  <h2>${NOMBRE[g]}${k==='ep'?', posiciones':k==='en'?', números':''}</h2>
  <div class="nivel-final"><small>${diag?'Tu punto de partida: nivel':'Nivel'}</small>${n}</div>
  ${diag?'':`<p>${dif>0?`Subiste desde el ${Math.floor(antes)}.`:dif<0?`Venías del ${Math.floor(antes)}.`:'Te mantienes en el mismo nivel.'}</p>`}
  <ul class="hechos"><li><b>${valor}</b>${unidad}. ${rec?'Nuevo récord':'Récord: '+S.rec[k]}</li>${hechos.map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join('')}</ul>
  ${rep.length?`<div><h2>Para repasar</h2><ul class="repaso">${rep.map(e=>`<li>${e.txt||e.q+' = '+e.a}</li>`).join('')}</ul></div>`:''}
  <div><h2>Cómo mejorar</h2>${tips.map(t=>`<p style="margin-top:8px">${t}</p>`).join('')}</div>
  <div class="abajo">${sig?`<button class="principal" id="sig">Siguiente: ${NOMBRE[sig]}</button>`:''}<div class="abajo dos2" style="grid-template-columns:1fr 1fr;margin:0"><button id="otra" class="${sig?'':'principal'}">Otra partida</button><button id="ini">Inicio</button></div></div></div>`);
  $('#marea').style.transition='none';marea(0);luego(50,()=>$('#marea').style.transition='');
  mover($('.curva'),[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],900,{easing:'ease-in-out'});
  if($('#sig'))$('#sig').onclick=()=>entrada(sig);$('#otra').onclick=()=>entrada(g);$('#ini').onclick=inicio;
  if(completo)avisar('Entreno de hoy completo');if(rec){tono(523,.15);tono(784,.25,'sine',.14,.12)}}
