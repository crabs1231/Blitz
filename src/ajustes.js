'use strict';
/* Velocidad, duración y dificultad de cada juego. Índices 0, 1, 2; el 1 es el normal. */
const VAL={r:{vel:[[500,1800,900],[150,1000,550],[60,600,350]],dur:[45,60,90]}, // pausas en ms: acierto, error, estimación
 o:{vel:[45,30,20],dur:[3,5,8]},        // segundos para 3 estrellas, problemas
 l:{vel:[.7,1,1.4],dur:[2,3,5]},        // factor de caída, vidas
 e:{vel:[1.4,1,.7],dur:[6,10,15]},
 b:{vel:[1.4,1,.7],dur:[5,8,12]}};     // factor de tiempo en pantalla, secuencias
const DIF=[-3,0,3];                     // niveles que se suman al arrancar la partida
const elegido=g=>({vel:1,dur:1,dif:1,...(S.aj&&S.aj[g])});
const valor_=(g,k)=>EX?k==='dur'?EX_DUR[g]:VAL[g][k][1]:VAL[g][k][elegido(g)[k]];
const TRIO=['Lenta','Normal','Rápida'],DIFS=['Más fácil','Normal','Más difícil'];
const FILAS={r:[['vel','Ritmo entre operaciones',['Lento','Normal','Rápido']],['dur','Duración',['45 s','60 s','90 s']]],
 o:[['vel','Tiempo para 3 estrellas',['45 s','30 s','20 s']],['dur','Problemas',['3','5','8']]],
 l:[['vel','Velocidad de caída',TRIO],['dur','Vidas',['2','3','5']]],
 e:[['vel','Velocidad de la secuencia',TRIO],['dur','Secuencias',['6','10','15']]],
 b:[['vel','Tiempo para mirar',['Más','Normal','Menos']],['dur','Números',['5','8','12']]]};
function ajustes(){parar();EX=null;
  pantalla('',`<div class="hoja ajustes"><button class="texto" id="volver" style="align-self:start">Inicio</button><h1>Ajustes</h1>
  <p class="nota">Se guardan en este dispositivo. La dificultad se sigue adaptando mientras juegas.</p>
  ${JUEGOS.map(g=>`<section data-j="${g}"><h2>${NOMBRE[g]}</h2>${[...FILAS[g],['dif','Dificultad de arranque',DIFS]].map(([k,t,op])=>`<div class="fila"><span>${t}</span><div role="group" aria-label="${NOMBRE[g]}: ${t}">${op.map((o,i)=>`<button data-k="${k}" data-i="${i}" aria-pressed="${elegido(g)[k]===i}">${o}</button>`).join('')}</div></div>`).join('')}</section>`).join('')}</div>`);
  marea(0);$('#volver').onclick=inicio;
  document.querySelectorAll('.ajustes [data-k]').forEach(b=>b.onclick=()=>{const g=b.closest('section').dataset.j;
    S.aj={...S.aj,[g]:{...elegido(g),[b.dataset.k]:+b.dataset.i}};guardar();
    b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))})}
