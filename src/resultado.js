'use strict';
/* Final de partida: qué pasó, por qué y qué hacer la próxima vez.
   datos: 3 [número, texto]; filas: [{x, b, y}] con lo correcto y lo que escribiste; d: lo que usan los consejos */
const coma=(x,d=1)=>x.toFixed(d).replace('.',','),plural=(n,a,b)=>`${n} ${n===1?a:b}`;
const TIPO={sum:'las sumas',res:'las restas',mul:'las tablas',mul2:'las multiplicaciones de 2 cifras',div:'las divisiones',pct:'los porcentajes',frac:'las fracciones',est:'las aproximaciones'};
function peorTipo(t){return Object.keys(t).filter(k=>t[k][0]).sort((a,b)=>t[b][0]-t[a][0]||t[b][0]/t[b][1]-t[a][0]/t[a][1])[0]}
function frase(k,f,d){const sig=Math.floor(lim(f-2+DIF[elegido(k[0]).dif],1,MAX)+1e-6);
  if(k==='en'||k==='ep')return`${d.ok===d.tot?'Sin errores. ':''}La próxima partida empieza con secuencias de ${2+Math.floor((sig-1)/2)}.`;
  if(k==='b')return`${d.ok===d.tot?'Sin errores. ':''}La próxima partida empieza con números de ${reglaB(sig).cifras} cifras.`;
  if(k==='o')return d.ok<d.tot?`Viste la solución en ${d.tot-d.ok} de ${d.tot} problemas.`:d.pistas?`Resolviste todos, ${d.conPista} con pista.`:'Resolviste todos sin ayuda.';
  const p=peorTipo(d.tipos);
  if(k==='l')return d.perdidas>d.malas?'Te ganó el tiempo más que el cálculo.':d.malas>d.perdidas?'Te costó más el cálculo que el tiempo.':p?`Lo que más se te escapó: ${TIPO[p]}.`:'';
  return p?`Lo que más fallaste: ${TIPO[p]}.`:d.tot?'Sin errores.':'No alcanzaste a responder.'}
function terminar(g,niv,r){if(EX)return finPrueba(niv,r);const{valor,ok,tot,datos,filas=[],titulo='Dónde fallaste',d:extra={},seg=0,tipos={},pistas=0}=r;
  const k=niv.k,antes=niv.antes,diag=niv.diag;parar();const f=niv.cerrar(),rec=valor>S.rec[k];if(rec)S.rec[k]=valor;
  const hoy=dia(),x=hoy.j[g]||(hoy.j[g]={n:0,suma:0,ok:0,tot:0,max:0});x.n++;x.suma+=valor;x.ok+=ok;x.tot+=tot;x.max=Math.max(x.max||0,valor);
  const completo=!hoy.listo&&ENTRENO.every(j=>hoy.j[j]);if(completo)hoy.listo=true;
  registrar({k,antes:diag?null:antes,f,valor,ok,tot,seg,tipos,pistas});
  const d={errores:[],ok,tot,seg,tipos,pistas,n:Math.floor(f),...extra},tip=consejo(k,d);sumarTiempo();
  const n=Math.floor(f+1e-6),a=Math.floor(antes+1e-6),dif=n-a,sig=pendiente(),pc=v=>100*v/MAX;
  const h1=diag?`Empiezas en el nivel ${n}`:dif>0?`Subiste ${plural(dif,'nivel','niveles')}`:dif<0?`Bajaste ${plural(-dif,'nivel','niveles')}`:`Sigues en el nivel ${n}`;
  const ver=filas.slice(0,3),mas=filas.length-ver.length;
  pantalla(g,`<div class="res"><div class="agua" role="img" aria-label="Nivel ${n} de ${MAX}${diag?'':`, antes ${a}`}"><i class="ll" style="transform:translateY(${100-pc(f)}%)"></i><h2>${NOMBRE[g]}${k==='ep'?', posiciones':k==='en'?', números':''}</h2>
    ${diag||!dif?'':`<div class="marca" style="bottom:${pc(antes)}%"><span>Antes: ${a}</span></div>`}<div class="grande"><small>Nivel</small>${n}</div></div>
  <div class="der"><div><h1>${h1}</h1><p class="frase">${frase(k,f,d)}</p></div>
   <ul class="cif3">${datos.map(([b,t])=>`<li><b>${b}</b>${t}</li>`).join('')}<li><b>${S.rec[k]}</b>${g==='o'?'estrellas':g==='e'?(k==='ep'?'casillas':'cifras'):g==='b'?'cifras':'puntos'}, ${rec?'nuevo récord':'tu récord'}</li></ul>
   ${ver.length?`<section><h2>${titulo}</h2><div class="${ver[0].svg?'dibujos':'ron'}">${ver.map(r=>r.svg||`<span class="n">${r.x}</span><span>${r.b?`<span class="c">${r.b}</span> `:''}<span class="n">${r.y||''}</span></span>`).join('')}</div>${ver[0].svg?'<p class="nota" style="margin-top:8px">Con borde, la casilla que seguía. Con X, la que tocaste.</p>':''}${mas?`<p class="nota" style="margin-top:8px">Y ${mas} más.</p>`:''}</section>`:''}
   <section class="tip"><h2>Para la próxima</h2><p>${tip}</p></section>
   <div class="bot">${sig?`<button class="principal" id="sig">Siguiente: ${NOMBRE[sig]}</button>`:''}<button id="otra" class="${sig?'':'principal'}">Repetir ${NOMBRE[g]}</button><button id="ini">Inicio</button></div></div></div>`);
  marea(0);mover($('.ll'),[{transform:`translateY(${100-pc(diag?0:antes)}%)`},{transform:`translateY(${100-pc(f)}%)`}],900,{easing:'ease-in-out'});
  if($('#sig'))$('#sig').onclick=()=>entrada(sig);$('#otra').onclick=()=>entrada(g);$('#ini').onclick=inicio;
  if(completo)avisar('Entreno de hoy completo');if(rec){tono(523,.15);tono(784,.25,'sine',.14,.12)}}
// Cuadrícula de Eco: el recorrido correcto hasta la falla, la casilla que seguía (blanca) y la que tocaste (X).
function dibujoEco({sec,i,mal,lado}){const p=c=>[(c%lado)*30+15,Math.floor(c/lado)*30+15],T=lado*30;
  const s=Array.from({length:lado*lado},(_,c)=>{const[x,y]=p(c);return`<circle cx="${x}" cy="${y}" r="11" fill="${c===mal?'#14203C':c===sec[i]?'#fff':'#B9A2F8'}"${c===sec[i]?' stroke="#14203C" stroke-width="3"':''}/>`}).join('');
  const[mx,my]=p(mal),via=sec.slice(0,i+1).map(p).join(' ');
  return`<svg viewBox="0 0 ${T} ${T}" role="img" aria-label="Fallaste en la casilla ${i+1} de ${sec.length}"><g>${s}</g>${i?`<polyline points="${via}" fill="none" stroke="#14203C" stroke-width="2" stroke-opacity=".6"/>`:''}<path d="M${mx-4} ${my-4}l8 8m0-8l-8 8" stroke="#fff" stroke-width="2.5"/></svg>`}
function seCruza(sec,lado){const P=sec.map(c=>[c%lado,Math.floor(c/lado)]),o=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]));
  for(let i=0;i+1<P.length;i++)for(let j=i+2;j+1<P.length;j++)if(o(P[i],P[i+1],P[j])*o(P[i],P[i+1],P[j+1])<0&&o(P[j],P[j+1],P[i])*o(P[j],P[j+1],P[i+1])<0)return true;return false}
