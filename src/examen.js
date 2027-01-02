'use strict';
/* Examen de nivel: 6 pruebas cortas con los mismos juegos, sin pistas ni vidas y a velocidad normal.
   El nivel se busca con aproximación estocástica acelerada: pasos grandes al inicio, que se achican
   con cada cambio de acierto a fallo. META es la proporción de aciertos en la que se estabiliza
   cada juego al entrenar, para que el nivel del examen y el del entreno signifiquen lo mismo. */
const PRUEBAS=['r','o','l','en','ep','b'],EX_DUR={r:100,o:6,l:120,e:8,b:6},EX_LIM=45,EX_SEMANAS=4,META={r:.75,o:.6,l:.75,en:.5,ep:.5,b:.6},PASO=12;
const juego=k=>k[0],nombreK=k=>NOMBRE[juego(k)]+(k==='en'?', números':k==='ep'?', posiciones':'');
// Cuánto vale cada respuesta, de 0 a 1, según lo que el juego suma o resta al entrenar.
const puntaje=(k,d)=>k==='r'?d>=.34?1:d>0?.8:0:k==='o'?d>=1?1:d>0?.7:0:k==='l'?d>0?1:d>-.5?.5:0:d>0?1:0;
class NivelEx extends Nivel{
  constructor(k){super(k);this.v=5;this.q=0;this.cambios=0;this.ult=null;this.pinta()}
  get n(){return Math.floor(this.v+1e-6)}
  mover(d){const z=puntaje(this.k,d),bien=z>=META[this.k];this.q++;if(this.ult!==null&&bien!==this.ult)this.cambios++;this.ult=bien;
    const div=this.q===1?1:2+this.cambios;this.v=lim(this.v+PASO*(z-META[this.k])/div,1,MAX);this.pinta();return 0}
  pinta(){if(this.q===undefined)return;marea(.04);const e=$('#niv');if(e)e.textContent=`Prueba ${EX.i+1} de ${PRUEBAS.length}`}
  cerrar(){return Math.round(this.v*10)/10}
}
const nivelDe=(k,c)=>EX?new NivelEx(k):new Nivel(k,c);
const exHoy=()=>S.ex&&S.ex.f===fecha()?S.ex:null,exUltimo=()=>S.exs[S.exs.length-1];
const fechaCorta=t=>new Date(t).toLocaleDateString('es',{day:'numeric',month:'long'});
const QUE={r:`Resuelve todas las que puedas en ${EX_DUR.r} segundos.`,o:`Llega al número de la diana. Son ${EX_DUR.o} problemas, con ${EX_LIM} segundos para cada uno.`,
 l:'Escribe el resultado antes de que la gota toque el agua. Dura 2 minutos y perder gotas no lo termina.',en:`Mira las cifras y repítelas en orden. Son ${EX_DUR.e} secuencias.`,
 ep:`Mira las casillas y tócalas en orden. Son ${EX_DUR.e} secuencias.`,b:`Corta el número en grupos y escríbelo de memoria. Son ${EX_DUR.b} números.`};
function examen(){parar();EX=null;const h=exHoy(),n=h?Object.keys(h.r).length:0,u=exUltimo();
  pantalla('',`<div class="hoja examen"><button class="texto" id="volver" style="align-self:start">Inicio</button><h1>Examen de nivel</h1>
  <p>Mide tu velocidad, tu precisión y en qué fallas, en unos 12 minutos. Al terminar, tu nivel en cada juego pasa a ser el del examen.</p>
  <ol class="pruebas">${PRUEBAS.map((k,i)=>`<li data-j="${juego(k)}" class="${i<n?'ya':''}">${ICONO[juego(k)]}<span>${nombreK(k)}</span><span class="nota">${i<n?'Lista':''}</span></li>`).join('')}</ol>
  <p class="nota">Sin pistas y a velocidad normal, aunque tengas otros ajustes. Puedes parar entre pruebas y seguir hoy mismo.</p>
  <div class="abajo"><button class="principal" id="ya">${n?`Seguir con la prueba ${n+1}`:'Empezar examen'}</button>${u?`<button id="ver">Ver el del ${fechaCorta(u.t)}</button>`:''}</div></div>`);
  marea(0);$('#volver').onclick=inicio;$('#ya').onclick=()=>{if(!exHoy()){S.ex={f:fecha(),r:{}};guardar()}previa(Object.keys(S.ex.r).length)};if(u)$('#ver').onclick=()=>informe(u,S.exs[S.exs.length-2])}
function previa(i){parar();const k=PRUEBAS[i],g=juego(k);EX={i,k};
  pantalla(g,`<div class="hoja entrada"><p class="nota">Prueba ${i+1} de ${PRUEBAS.length}</p>${ICONO[g]}<h1>${nombreK(k)}</h1><p>${QUE[k]}</p>
  <div class="abajo"><button class="principal" id="ya">Empezar</button><button id="luego">Seguir más tarde</button></div></div>`);
  marea(.04);const ir=()=>{parar();activo=0;tono(440,.01,'sine',.001);JUGAR[g]()};$('#ya').onclick=ir;$('#luego').onclick=inicio;
  tecla=e=>{if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();ir()}}}
// Recibe lo mismo que terminar(): guarda la prueba y pasa a la siguiente.
function finPrueba(niv,{valor,ok,tot,seg=0,tipos={},d={}}){const k=EX.k,i=EX.i;parar();
  if(!S.ex)S.ex={f:fecha(),r:{}};S.ex.r[k]={n:niv.cerrar(),v:valor,ok,tot,m:Math.round(seg*10)/10,f:tipos,...(d.idx?{idx:d.idx}:{}),...(k==='l'?{per:d.perdidas,mal:d.malas}:{})};sumarTiempo();
  if(i+1<PRUEBAS.length)return previa(i+1);
  const e={t:Date.now(),r:S.ex.r},antes=exUltimo();for(const q of PRUEBAS){S.niv[q]=e.r[q].n;if(!S.base[q])S.base[q]=e.r[q].n}S.exs.push(e);S.ex=null;guardar();informe(e,antes,true)}
function fallasEx(r){const c=[],t={};for(const k of['r','l'])for(const f in r[k].f){const x=t[f]||(t[f]=[0,0]);x[0]+=r[k].f[f][0];x[1]+=r[k].f[f][1]}
  const p=Object.keys(t).filter(f=>t[f][0]>1).sort((a,b)=>t[b][0]/t[b][1]-t[a][0]/t[a][1])[0];if(p)c.push([t[p][0]/t[p][1],`En ${TIPO[p]} fallaste ${t[p][0]} de ${t[p][1]}.`]);
  if(r.r.m>4)c.push([Math.min(1,r.r.m/10),`Tardas ${coma(r.r.m)} s por operación en Ráfaga.`]);
  const{per,mal}=r.l;if(per+mal>2&&per!==mal)c.push([.6*Math.max(per,mal)/(per+mal),per>mal?`Con presión te gana el tiempo: se cayeron ${per} gotas y escribiste mal ${mal}.`:`Con presión te apuras: escribiste mal ${mal} veces y se cayeron ${per} gotas.`]);
  for(const k of['en','ep']){const n={};r[k].idx.forEach(i=>n[i]=(n[i]||0)+1);const m=Object.keys(n).sort((a,b)=>n[b]-n[a])[0];if(m!==undefined&&n[m]>1)c.push([.6*n[m]/r[k].idx.length,`En ${nombreK(k)}, ${n[m]} de tus ${r[k].idx.length} fallas fueron en la ${k==='en'?'cifra':'casilla'} ${+m+1}.`])}
  const s=r.o.f.solucion;if(s&&s[0]>1)c.push([.7*s[0]/s[1],`En Objetivo dejaste ${s[0]} de ${s[1]} problemas sin resolver.`]);
  return c.sort((a,b)=>b[0]-a[0]).slice(0,2).map(x=>x[1])}
const MIDE={r:x=>`${x.ok} de ${x.tot} bien, ${coma(x.m)} s por respuesta`,o:x=>`${x.ok} de ${x.tot} resueltos, ${Math.round(x.m)} s por problema`,l:x=>`${plural(x.ok,'gota resuelta','gotas resueltas')}, ${plural(x.per,'perdida','perdidas')}`,
 en:x=>x.v?`Hasta ${x.v} cifras seguidas`:'Ninguna secuencia completa',ep:x=>x.v?`Hasta ${x.v} casillas seguidas`:'Ninguna secuencia completa',b:x=>x.v?`Hasta ${x.v} cifras`:'Ningún número completo'};
function informe(e,antes,nuevo){parar();EX=null;const r=e.r,ord=[...PRUEBAS].sort((a,b)=>r[b].n-r[a].n),alta=ord[0],baja=ord[ord.length-1],f=fallasEx(r),ent=k=>Math.floor(r[k].n+1e-6);
  pantalla('',`<div class="informe"><div class="lado"><button class="texto" id="volver" style="align-self:start">Inicio</button><div><h1>${nuevo?'Este es tu nivel':`Examen del ${fechaCorta(e.t)}`}</h1><p class="nota" style="margin-top:8px">Cada juego va del nivel 1 al ${MAX}.${antes?` La marca es tu examen del ${fechaCorta(antes.t)}.`:''}</p></div>
   <section><h2>Tu punto más fuerte</h2><p>${nombreK(alta)}, nivel ${ent(alta)}.</p></section>
   ${f.length?`<section><h2>Lo que más te cuesta</h2>${f.map(x=>`<p>${x}</p>`).join('')}</section>`:''}
   <section><h2>Qué practicar primero</h2><p>${nombreK(baja)}: es tu nivel más bajo, ${ent(baja)}.</p></section>
   <div class="abajo"><button class="principal" id="prac">Practicar ${NOMBRE[juego(baja)]}</button></div></div>
  <div class="perfil">${PRUEBAS.map(k=>`<div class="tira-n" data-j="${juego(k)}"><i class="lleno" style="transform:scaleX(${r[k].n/MAX})"></i>${antes?`<i class="base" style="left:${100*antes.r[k].n/MAX}%"></i>`:''}<span><strong>${nombreK(k)}</strong><span class="niv">${MIDE[k](r[k])}</span></span><b>${ent(k)}</b></div>`).join('')}</div></div>`);
  marea(0);$('#volver').onclick=inicio;$('#prac').onclick=()=>{if(baja==='en'||baja==='ep'){S.modo=baja[1];guardar()}entrada(juego(baja))};
  if(nuevo)document.querySelectorAll('.tira-n .lleno').forEach((x,i)=>mover(x,[{transform:'scaleX(0)'},{transform:x.style.transform}],700,{delay:i*80,fill:'backwards',easing:'ease-in-out'}))}
