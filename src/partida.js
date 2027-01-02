'use strict';
/* Lo común a los juegos: entrada, pausa y salir */
const COMO={r:()=>`Resuelve todas las que puedas en ${valor_('r','dur')} segundos. Tres seguidas suben el multiplicador.`,
 o:()=>'Une los números hasta llegar al de la diana. Arrastra uno sobre otro, o tócalos en orden.',
 l:()=>`Escribe el resultado antes de que la gota toque el agua. La gota oscura limpia la pantalla. Tienes ${valor_('l','dur')} vidas.`,
 e:()=>`Mira la secuencia y repítela en el mismo orden. Son ${valor_('e','dur')} secuencias y 3 vidas.`,
 b:()=>`Mira el número, toca entre dos cifras para cortarlo en grupos y escríbelo de memoria. Son ${valor_('b','dur')} números.`};
const JUGAR={r:()=>rafaga(),o:()=>objetivo(),l:()=>lluvia(),e:()=>eco(),b:()=>bloques()};
function entrada(g){parar();EX=null;const kn=g==='e'?'e'+S.modo:g,diag=g==='e'?!S.base.ep&&!S.base.en:!S.base[g];
  pantalla(g,`<div class="hoja entrada"><button class="texto" id="volver" style="align-self:start">Inicio</button>${ICONO[g]}<h1>${NOMBRE[g]}</h1><p>${COMO[g]()}</p>
  <p>${diag?'Primera partida: empieza fácil y sube hasta encontrar tu nivel.':'La dificultad sube cuando aciertas y baja cuando fallas.'}</p>
  <div class="abajo ${g==='e'?'dos':''}">${g==='e'?`<button data-m="p">${ICONO.pos}Posiciones</button><button data-m="n">${ICONO.num}Números</button>`:'<button class="principal" id="ya">Empezar</button>'}</div></div>`);
  marea(alto(S.base[kn]?S.niv[kn]:1));
  $('#volver').onclick=inicio;const ir=()=>{parar();activo=0;tono(440,.01,'sine',.001);JUGAR[g]()};
  if(g==='e')document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{S.modo=b.dataset.m;guardar();ir()});
  else{$('#ya').onclick=ir;tecla=e=>{if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();ir()}}}}
const HUD=dato=>`<div class="hud"><span class="izq"><button class="texto" id="salir">Inicio</button><button class="texto" id="pausa">Pausa</button></span><span class="niv" id="niv"></span>${dato}</div>`;
const VIDAS='<span class="vidas" id="vidas" role="img"></span>';
function vidas(n,max=3){if(EX)return;const v=$('#vidas');v.innerHTML=[...Array(max).keys()].map(i=>`<i class="${i<n?'':'no'}"></i>`).join('');v.setAttribute('aria-label',n+' vidas')}
function sumarTiempo(){dia().seg+=Math.round(activo);activo=0;guardar()}
function salida(){$('#salir').onclick=volverInicio;$('#pausa').onclick=pausar}
function volverInicio(){parar();sumarTiempo();inicio()}
// El velo tapa la partida: en pausa no se ve el problema.
function pausar(){if(pausado||!$('#pausa'))return;pausado=true;const v=document.createElement('div');v.id='velo';v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label','Juego en pausa');
  v.innerHTML=`<h1>En pausa</h1><button class="principal" id="seguir">Continuar</button><button id="dejar">Inicio</button><p class="nota">${EX?'Si vuelves al inicio, esta prueba se repite desde cero. Las anteriores quedan guardadas hoy.':'Si vuelves al inicio, esta partida no cambia tu nivel.'}</p>`;
  app.inert=true;document.body.append(v);$('#seguir').onclick=seguir;$('#dejar').onclick=volverInicio;$('#seguir').focus()}
function seguir(){if(!pausado)return;pausado=false;app.inert=false;$('#velo').remove();if(document.activeElement)document.activeElement.blur()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausar()});
