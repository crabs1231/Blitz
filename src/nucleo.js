'use strict';
/* Datos, dificultad adaptativa, sonido y utilidades compartidas */
const $=s=>document.querySelector(s),app=$('#app');
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)],lim=(x,a,b)=>Math.max(a,Math.min(b,x));
const CLAVE='blitz3',META_MIN=15,MAX=20,ENTRENO=['r','o','l','e'],JUEGOS=[...ENTRENO,'b'],NOMBRE={r:'Ráfaga',o:'Objetivo',l:'Lluvia',e:'Eco',b:'Bloques'};
const FONDO={r:'#FFF0C7',o:'#FFE0D8',l:'#D6F1FA',e:'#EBE5FE',b:'#DDF5E8'};
const ICONO={ // un dibujo por mecánica, mismo grosor y sin adornos
 r:'<svg viewBox="0 0 64 64" aria-hidden="true" fill="#14203C"><rect x="22" y="10" width="38" height="10" rx="5"/><rect x="4" y="27" width="56" height="10" rx="5"/><rect x="32" y="44" width="28" height="10" rx="5"/></svg>',
 o:'<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="#14203C" stroke-width="7"><circle cx="32" cy="32" r="25"/><circle cx="32" cy="32" r="9" fill="#14203C" stroke="none"/></svg>',
 l:'<svg viewBox="0 0 64 64" aria-hidden="true" fill="#14203C"><path d="M32 4C40 17 52 27 52 41a20 19 0 0 1-40 0C12 27 24 17 32 4z"/></svg>',
 e:'<svg viewBox="0 0 64 64" aria-hidden="true" fill="#14203C"><circle cx="11" cy="32" r="8"/><path d="M27 14a26 26 0 0 1 0 36M43 6a40 40 0 0 1 0 52" fill="none" stroke="#14203C" stroke-width="7" stroke-linecap="round"/></svg>',
 b:'<svg viewBox="0 0 64 64" aria-hidden="true" fill="#14203C"><rect x="2" y="18" width="22" height="28" rx="5"/><rect x="31" y="18" width="15" height="28" rx="5"/><rect x="53" y="18" width="9" height="28" rx="4"/></svg>',
 pos:'<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="#14203C" stroke-width="5"><circle cx="16" cy="16" r="11"/><circle cx="48" cy="16" r="11" fill="#14203C"/><circle cx="16" cy="48" r="11" fill="#14203C"/><circle cx="48" cy="48" r="11"/></svg>',
 num:'<svg viewBox="0 0 64 64" aria-hidden="true" fill="#14203C" font-family="Barlow Condensed" font-weight="700" font-size="52"><text x="32" y="50" text-anchor="middle">472</text></svg>'};
const ESTRELLA='M16 2l4.3 9 9.7 1.3-7.1 6.8 1.8 9.7L16 24.1l-8.7 4.7 1.8-9.7L2 12.3 11.700 11z';

/* ---- datos ---- */
const vacio=()=>({v:3,niv:{r:1,o:1,l:1,ep:1,en:1,b:1},base:{},rec:{r:0,o:0,l:0,ep:0,en:0,b:0},gr:{},h:[],tv:{},ex:null,exs:[],dias:{},sonido:false,modo:'p',aj:{}});
function leer(s){ // acepta respaldos de v3 y de v2
  if(s&&s.v===3&&s.niv&&s.dias){const b=vacio();return{...b,...s,niv:{...b.niv,...s.niv},rec:{...b.rec,...s.rec}}}
  if(s&&s.v===2&&s.lvl&&s.days){const n=vacio();for(const g of['r','o'])if(s.played&&s.played[g]){n.niv[g]=n.base[g]=s.lvl[g];n.rec[g]=s.best[g]}
    for(const k in s.days){const d=s.days[k];n.dias[k]={seg:d.sec||0,listo:!!d.done,j:{}};
      if(d.r&&d.r.n)n.dias[k].j.r={n:d.r.n,suma:d.r.sum,ok:d.r.ok,tot:d.r.tot};if(d.o&&d.o.n)n.dias[k].j.o={n:d.o.n,suma:d.o.stars,ok:d.o.solved,tot:d.o.tot}}
    n.sonido=!!s.sound;return n}
  return null}
let S=(()=>{for(const k of[CLAVE,'blitz2'])try{const s=leer(JSON.parse(localStorage.getItem(k)));if(s)return s}catch(e){}return vacio()})();
function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(S))}catch(e){avisar('No se pudo guardar en este dispositivo')}}
const fecha=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dia=(k=fecha())=>S.dias[k]||(S.dias[k]={seg:0,listo:false,j:{}});
function lunes(d){const x=new Date(d);x.setHours(12,0,0,0);x.setDate(x.getDate()-(x.getDay()+6)%7);return x}
function racha(){ // un comodín por semana, no cubre dos días seguidos
  let n=0,d=new Date(),pend=null;d.setHours(12,0,0,0);const com=new Set(),usado=new Set();
  if(!(S.dias[fecha(d)]||{}).listo)d.setDate(d.getDate()-1);
  for(let i=0;i<3660;i++){const k=fecha(d),x=S.dias[k];
    if(x&&x.listo){n++;if(pend){com.add(pend.k);usado.add(pend.w);pend=null}}
    else{const w=fecha(lunes(d));if(pend||usado.has(w))break;pend={k,w}}
    d.setDate(d.getDate()-1)}
  return{n,com}}
// El orden de los 4 juegos rota cada día; el entreno se completa al jugar los 4.
function orden(){const d=new Date(),i=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%4;
  const hoy=fecha(),previo=Object.keys(S.dias).some(k=>k!==hoy&&Object.keys(S.dias[k].j).length);
  return previo?[...ENTRENO.slice(i),...ENTRENO.slice(0,i)]:ENTRENO}
const pendiente=()=>orden().find(g=>!dia().j[g]);

/* ---- dificultad adaptativa: la misma regla en todos los juegos ----
   Cada partida arranca por debajo de tu nivel y se mueve con cada respuesta. */
class Nivel{
  constructor(k,calienta=2){this.k=k;this.antes=S.niv[k];this.diag=!S.base[k];this.v=lim((this.diag?1:this.antes-calienta)+DIF[elegido(k[0]).dif],1,MAX);this.hist=[this.v];this.pinta()}
  get n(){return Math.floor(this.v+1e-6)}
  mover(d){if(d>0&&(this.diag||this.v<this.antes))d*=1.6;const a=this.n;this.v=lim(this.v+d,1,MAX);this.hist.push(this.v);this.pinta();
    const e=$('#niv');if(e&&this.n!==a)mover(e,this.n>a?[{transform:'translateY(-8px)'},{transform:'none'}]:[{transform:'translateY(8px)'},{transform:'none'}],250);return this.n-a}
  pinta(){marea(alto(this.v));const e=$('#niv');if(e)e.textContent='Nivel '+this.n}
  cerrar(){const h=this.hist.slice(Math.floor(this.hist.length/2)).sort((a,b)=>a-b),m=h[Math.floor(h.length/2)];
    const f=Math.round((this.diag?m:Math.max(m,this.antes-1.5,1))*10)/10;S.niv[this.k]=f;if(this.diag)S.base[this.k]=f;return f}
}
const alto=v=>.04+.9*v/MAX;
function marea(f){$('#marea').style.transform=`translateY(${(1-f)*100}%)`}

/* ---- sonido ---- */
let ac;
function tono(f,d=.12,tipo='sine',vol=.14,en=0){if(!S.sonido)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();
  const t=ac.currentTime+en,o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
const PENTA=[0,2,4,7,9],nota=i=>262*2**((PENTA[i%5]+12*Math.floor(i/5))/12);
const sonBien=c=>tono(nota(Math.min(c,14))),sonMal=()=>{tono(150,.22,'triangle',.18);if(navigator.vibrate)navigator.vibrate(50)};

/* ---- movimiento, avisos y bucle ---- */
const quieto=matchMedia('(prefers-reduced-motion:reduce)');
function mover(el,cuadros,ms,op={}){if(!el||quieto.matches||!el.animate)return null;return el.animate(cuadros,{duration:ms,easing:'cubic-bezier(.2,.8,.3,1)',...op})}
const sacudir=el=>mover(el,[{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'translateX(-5px)'},{transform:'none'}],240);
const brotar=el=>mover(el,[{transform:'scale(.7)'},{transform:'scale(1.1)'},{transform:'none'}],240);
function efimero(padre,clase,cuadros,ms,texto='',pos){if(quieto.matches)return;const e=document.createElement('span');e.className=clase;e.textContent=texto;if(pos)Object.assign(e.style,pos);padre.append(e);
  const a=mover(e,cuadros,ms,{easing:'ease-out',fill:'forwards'});if(a)a.onfinish=()=>e.remove();else e.remove()}
const onda=(padre,pos,tinta)=>efimero(padre,'onda'+(tinta?' tinta':''),[{transform:'scale(.7)',opacity:.9},{transform:'scale(1.7)',opacity:0}],520,'',pos);
let avT;function avisar(m){const a=$('#aviso');a.textContent=m;a.className='si';clearTimeout(avT);avT=setTimeout(()=>a.className='',2200)}
let EX=null; // examen en curso: {i, k}
let RID=0,activo=0,tecla=null,pausado=false,J=null; // J: estado del juego en curso
function parar(){RID++;tecla=null;pausado=false;app.inert=false;const p=$('#velo');if(p)p.remove()}
// Al salir de la pantalla el bucle se detiene, así que el tiempo queda en pausa.
function bucle(fn){const my=RID;let u=performance.now();(function f(t){if(my!==RID)return;const dt=lim((t-u)/1000,0,.1);u=t;if(!pausado){activo+=dt;fn(dt)}if(my===RID)requestAnimationFrame(f)})(u)}
// Los temporizadores del juego no avanzan mientras está en pausa.
function luego(ms,fn){const my=RID;let resta=ms;(function f(){const paso=Math.min(resta,50);setTimeout(()=>{if(my!==RID)return;if(!pausado)resta-=paso;if(resta>0)f();else if(pausado){resta=1;f()}else fn()},paso)})()}
const espera=ms=>new Promise(r=>luego(ms,r));
document.addEventListener('keydown',e=>{if($('#pausa')&&!e.repeat&&(e.key==='Escape'||e.key.toLowerCase()==='p')){e.preventDefault();return pausado?seguir():pausar()}
  if(!pausado&&tecla&&!e.metaKey&&!e.ctrlKey&&!e.altKey)tecla(e)});
function pantalla(j,html){if(j)document.body.dataset.j=j;else delete document.body.dataset.j;$('meta[name=theme-color]').content=j?FONDO[j]:'#FFFFFF';app.innerHTML=html;scrollTo(0,0)}
function teclado(el,fn,ok){['1','2','3','4','5','6','7','8','9','⌫','0',ok?'OK':''].forEach(c=>{const b=document.createElement('button');
    if(!c){b.style.visibility='hidden';b.disabled=true}
    b.dataset.t=c;b.textContent=c==='⌫'?'':c;if(c==='⌫'){b.setAttribute('aria-label','Borrar');b.innerHTML='<svg width="32" height="24" viewBox="0 0 32 24" fill="none" stroke="#14203C" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M10 2h19v20H10L2 12zM15 8l8 8M23 8l-8 8"/></svg>'}
    if(c==='OK')b.className='ok';b.onpointerdown=e=>{e.preventDefault();fn(c)};b.onclick=e=>{if(e.detail===0)fn(c)};el.append(b)});
  tecla=e=>{const c=/^\d$/.test(e.key)?e.key:e.key==='Backspace'?'⌫':e.key==='Enter'&&ok?'OK':'';if(!c)return;e.preventDefault();
    const b=el.querySelector(`[data-t="${c}"]`);b.classList.add('on');setTimeout(()=>b.classList.remove('on'),90);fn(c)}}
