'use strict';
/* Banco de consejos. Cada uno: [id, cuándo aplica (o 0 si es general), texto con ejemplo de la partida].
   d: {errores, ok, tot, seg, tipos, pistas, n, ...} según el juego. Fuentes en docs/consejos-fuentes.md */
const nums=e=>(e.q.match(/\d+/g)||[]).map(Number),con=(d,f,si=()=>true)=>d.errores.find(e=>e.f===f&&si(...nums(e)));
const DEMO={sum:{q:'47 + 38',a:85},res:{q:'64 − 28',a:36},mul:{q:'7 × 8',a:56},mul2:{q:'48 × 7',a:336},div:{q:'56 ÷ 8',a:7}};
function pasoSuma([a,b]){const x=a-a%10,y=b-b%10;return`${a} + ${b} es ${x} + ${y} = ${x+y}, más ${a%10} + ${b%10} = ${a+b}`}
function pasoTabla([a,b]){if(b>a)[a,b]=[b,a]; // a es el mayor
  if(a===9||b===9){const o=a===9?b:a;return`${o} × 9 es ${o} × 10 menos ${o}: ${o*10} − ${o} = ${o*9}`}
  if(a>10)return`${a} × ${b} es 10 × ${b} más ${a-10} × ${b}: ${10*b} + ${(a-10)*b} = ${a*b}`;
  const p=b%2===0&&b>2?b:a%2===0&&a>2?a:0;if(p){const o=p===b?a:b;return`${o} × ${p} es el doble de ${o} × ${p/2}: ${o*p/2} + ${o*p/2} = ${o*p}`}
  return b>5?`${a} × ${b} es 5 × ${b} más ${a-5} × ${b}: ${5*b} + ${(a-5)*b} = ${a*b}`:`${a} × ${b} es ${a} × ${b-1} más ${a}: ${a*(b-1)} + ${a} = ${a*b}`}
const CALCULO=[
 ['sum1',d=>con(d,'sum',(a,b)=>a>9&&b>9),(d,e)=>`Suma primero las decenas. ${pasoSuma(nums(e))}.`],
 ['sum2',d=>con(d,'sum',(a,b)=>b%10>6&&b>9),(d,e)=>{const[a,b]=nums(e),r=Math.ceil(b/10)*10;return`Redondea y corrige. ${a} + ${b} es ${a} + ${r} = ${a+r}, menos ${r-b} = ${a+b}.`}],
 ['sum3',d=>con(d,'sum',(a,b)=>a<10||b<10),(d,e)=>{let[a,b]=nums(e);if(a%10+b%10<=10)return'Aprende las parejas que suman 10 (6 y 4, 7 y 3): con ellas cualquier suma pasa por la decena.';if(b>9)[a,b]=[b,a];const c=10-a%10;return`Completa la decena. ${a} + ${b} es ${a} + ${c} = ${a+c}, más ${b-c} = ${a+b}.`}],
 ['res1',d=>con(d,'res',(a,b)=>b>9&&b%10>0),(d,e)=>{const[a,b]=nums(e),t=b-b%10;return`Resta por partes. ${a} − ${b} es ${a} − ${t} = ${a-t}, menos ${b%10} = ${a-b}.`}],
 ['res2',d=>con(d,'res',(a,b)=>b%10>0&&Math.ceil(b/10)*10<=a),(d,e)=>{const[a,b]=nums(e),r=Math.ceil(b/10)*10;return`Cuenta hacia arriba. De ${b} a ${r} van ${r-b} y de ${r} a ${a} van ${a-r}: ${a-b}.`}],
 ['mul1',d=>con(d,'mul'),(d,e)=>`Parte de una tabla que ya sabes. ${pasoTabla(nums(e))}.`],
 ['mul2',d=>con(d,'mul2'),(d,e)=>{const[a,b]=nums(e),t=a-a%10;return`Separa las decenas. ${a} × ${b} es ${t} × ${b} = ${t*b}, más ${a%10} × ${b} = ${a*b}.`}],
 ['div1',d=>con(d,'div'),(d,e)=>{const[a,b]=nums(e);return`Vuelve la división una multiplicación. Para ${a} ÷ ${b}, pregunta: ¿${b} por cuánto da ${a}? Por ${a/b}.`}],
 ['pct1',d=>con(d,'pct'),(d,e)=>{const x=nums(e);if(x.length<2)return'Para sacar la mitad, parte las decenas y las unidades por separado: la mitad de 138 es 65 + 4.';const[p,n]=x;
   if(p===50)return`El 50 % es la mitad: la de ${n} es ${n/2}.`;if(p===25||p===75)return`El 25 % es la mitad de la mitad: de ${n} es ${n/4}.${p===75?` El 75 % es tres veces eso: ${n*.75}.`:''}`;
   if(p===10)return`El 10 % se saca corriendo una cifra: de ${n} es ${n/10}.`;if(p===5)return`Saca el 10 % y pártelo a la mitad: ${n/10} y luego ${n/20}.`;if(p===15)return`Arma el 15 % con 10 % y 5 %: ${n/10} + ${n/20} = ${n*.15}.`;return`Saca el 10 % y multiplícalo: ${n/10} × ${p/10} = ${n*p/100}.`}],
 ['frac1',d=>con(d,'frac'),(d,e)=>{const[a,b,n]=nums(e);return`Divide primero entre el de abajo y luego multiplica. ${a}/${b} de ${n}: ${n} ÷ ${b} = ${n/b}, por ${a} = ${n/b*a}.`}],
 ['est1',d=>con(d,'est'),(d,e)=>{const[a,b]=nums(e),x=Math.round(a/10)*10,y=Math.round(b/10)*10;return`Para aproximar, lleva los dos a la decena más cercana: ${a} × ${b} ≈ ${x} × ${y} = ${x*y}. El exacto era ${a*b}.`}]];
const BANCO={
 r:[...CALCULO,
  ['r-prec',d=>d.tot&&d.ok/d.tot<.85,d=>`Fallaste ${d.tot-d.ok} de ${d.tot}. Baja un poco el ritmo: cada error corta el multiplicador y cuesta más que un segundo de espera.`],
  ['r-lento',d=>d.tot&&d.ok/d.tot>=.85&&d.seg>3,()=>'Aciertas bien. Para ganar velocidad, juega Ráfaga todos los días o día de por medio: con tiempo límite, eso funcionó mejor que practicar cada semana.'],
  ['r-sig',0,()=>'Mira la operación pequeña de arriba mientras terminas de escribir la actual. Llegas a ella con parte del trabajo hecho.'],
  ['r-diez',0,()=>'Memoriza las parejas que suman 10: 1 y 9, 2 y 8, 3 y 7, 4 y 6. Aceleran casi todas las sumas y restas.'],
  ['r-orden',0,()=>'Calcula de izquierda a derecha, como lees. Así la primera cifra que obtienes ya es casi la respuesta.'],
  ['r-ult',0,()=>'Comprueba con la última cifra: 48 × 7 debe terminar en 6, porque 8 × 7 = 56.']],
 o:[
  ['o-cerca',0,()=>'Acércate primero. Haz la operación que te deje más cerca de la meta y ajusta con lo que sobra.'],
  ['o-atras',d=>d.errores.length,d=>{const e=d.errores[0];return`Empieza por el final. Para ${e.meta}, busca qué último paso lo da: ${e.ult}. Luego arma lo que te falta.`}],
  ['o-fact',d=>d.ops.includes('×'),()=>'Si la meta se puede dividir entre una de tus fichas, busca el otro factor. Para 42 con un 6, arma un 7.'],
  ['o-pareja',d=>d.seg>20,d=>`Tardaste ${Math.round(d.seg)} s por problema. Si una pareja no avanza en 10 s, deshaz y prueba otra.`],
  ['o-pista',d=>d.pistas>0,d=>`Usaste ${d.pistas} ${d.pistas===1?'pista':'pistas'}. Antes de pedirla, prueba la ficha más grande con cada una de las otras.`],
  ['o-todas',d=>d.n>=1&&d.n<5,()=>'No tienes que usar todas las fichas. Mira primero si dos de ellas ya dan la meta.'],
  ['o-falta',0,()=>'Lee la diferencia que aparece bajo la diana. Si te faltan 5, busca cómo armar un 5 con las fichas que quedan.'],
  ['o-grande',d=>d.n>=17,()=>'Con una ficha de 25, 50, 75 o 100, calcula cuántas veces cabe en la meta y arma ese número con las otras.'],
  ['o-div',d=>d.ops.includes('÷'),()=>'La división también sirve para achicar: si tienes 12 y 4, puedes usarlos como un 3.'],
  ['o-uno',d=>d.ops.includes('×'),()=>'Dos fichas seguidas, como 7 y 6, valen también 1 o 13. Cuando te falte o sobre poco, búscalas.'],
  ['o-par',d=>d.ops==='+−'||d.ops==='+',()=>'Con solo sumas y restas, cuenta los impares: si la meta es impar, necesitas usar una cantidad impar de fichas impares.']],
 l:[
  ['l-baja',d=>d.perdidas>0,d=>`Perdiste ${d.perdidas} ${d.perdidas===1?'gota':'gotas'} por tiempo. Atiende siempre la más baja, aunque otra parezca más fácil.`],
  ['l-facil',d=>d.perdidas>1,()=>'Cuando haya varias gotas a la misma altura, resuelve primero la más fácil: te libera la cabeza para la difícil.'],
  ['l-medias',d=>d.malas>0,d=>`Escribiste mal ${d.malas} ${d.malas===1?'vez':'veces'}. Ten el resultado completo antes de teclear la primera cifra.`],
  ['l-calma',d=>d.malas>d.perdidas,()=>'Tus errores son de cálculo, no de tiempo. Usa los segundos que te da la caída para revisar antes de escribir.'],
  ...CALCULO,
  ['l-oscura',0,()=>'Guarda la gota oscura para cuando haya tres o más en pantalla: al resolverla, las limpia todas.'],
  ['l-alta',0,()=>'Resuelve la gota apenas aparezca. Las que caen poco te suben más rápido de nivel.'],
  ['l-teclas',0,()=>'Usa el teclado numérico o la fila de números sin mirar las teclas. La vista se queda en las gotas.'],
  ['l-leer',0,()=>'Mientras escribes una respuesta, lee ya la siguiente gota más baja.'],
  ['l-combo',0,()=>'Cada 5 aciertos seguidos sube el multiplicador. Una respuesta segura vale más que una rápida.']],
 en:[
  ['en-tres',d=>d.idx.some(i=>i>=3),d=>{const s=d.fallos[d.idx.findIndex(i=>i>=3)].sec.join('');return`Agrupa de a 3 con una pausa. ${s} se vuelve "${s.match(/.{1,3}/g).join(', ')}".`}],
  ['en-ini',d=>d.idx.some(i=>i<2),()=>'Se te va el comienzo. Cada vez que aparezca una cifra, repite en voz baja la secuencia desde la primera.'],
  ['en-fin',d=>d.fallos.some(f=>f.i===f.sec.length-1&&f.i>1),()=>'Fallas en la última cifra. No la repases: escribe rápido los primeros grupos mientras la última sigue sonando.'],
  ['en-orden',d=>d.fallos.some(f=>f.sec[f.i+1]===f.mal),()=>'Recuerdas las cifras, pero cambias el orden. Léelas en grupos como un número: "cuatrocientos setenta y dos" no se puede desordenar.'],
  ['en-vel',d=>!d.ok&&elegido('e').vel>0,()=>'No salió ninguna secuencia. En Ajustes, pon la velocidad en Lenta hasta acertar 8 de 10 y luego súbela.'],
  ['en-pares',0,()=>'Prueba de a pares: 4 7 2 9 se vuelve "cuarenta y siete, veintinueve". Son dos cosas para recordar y no cuatro.'],
  ['en-ritmo',0,()=>'Dales ritmo, como al dictar un teléfono: tres cifras, pausa, tres cifras. La pausa marca dónde empieza cada grupo.'],
  ['en-sent',0,()=>'Busca un sentido a cada grupo: 90 es la velocidad de una carretera, 365 los días del año.'],
  ['en-voz',0,()=>'Di las cifras en voz baja a medida que salen. Las oyes y las ves, y son más fáciles de retener.'],
  ['en-ya',0,()=>'Empieza a escribir apenas termine la secuencia. Cada segundo de espera borra cifras.']],
 ep:[
  ['ep-cruce',d=>d.fallos.some(f=>f.cruza),()=>'Esta vez el recorrido se cruzaba, y esos cuestan más. Divide la secuencia justo en el cruce.'],
  ['ep-tres',d=>d.idx.some(i=>i>=3),()=>'Fallas después de la tercera casilla. Recuerda las tres primeras como una figura y empieza otra con las siguientes.'],
  ['ep-ini',d=>d.idx.some(i=>i<2),()=>'Se te va el comienzo. Fija la primera casilla con un nombre, como "esquina de arriba", antes de seguir las demás.'],
  ['ep-vec',d=>d.fallos.some(f=>f.vecina),()=>'Tocas la casilla de al lado. Ubica cada una por su borde: esquina, lado o centro.'],
  ['ep-orden',d=>d.fallos.some(f=>f.sec[f.i+1]===f.mal),()=>'Recuerdas las casillas, pero cambias el orden. Traza la línea con los ojos de una a otra, como si la dibujaras.'],
  ['ep-vel',d=>!d.ok&&elegido('e').vel>0,()=>'No salió ninguna secuencia. En Ajustes, pon la velocidad en Lenta hasta acertar 8 de 10 y luego súbela.'],
  ['ep-filas',0,()=>'Busca casillas seguidas en la misma fila, columna o diagonal: cada línea cuenta como una sola cosa para recordar.'],
  ['ep-zonas',0,()=>'Divide la cuadrícula en zonas y recuerda en qué orden las visitas: arriba, arriba, abajo.'],
  ['ep-num',d=>d.lado===3,()=>'Numera las casillas del 1 al 9 como un teclado y recuerda el número en lugar del recorrido.'],
  ['ep-letra',0,()=>'Busca letras en el recorrido: una L, una V, una Z. Una letra se recuerda mejor que cuatro casillas.']],
 b:[
  ['b-corta',d=>Object.keys(d.tipos).some(k=>k>=5),()=>'Hiciste grupos de 5 cifras o más. Córtalos en 3 o 4: caben enteros en la memoria inmediata.'],
  ['b-junta',d=>Object.keys(d.tipos).some(k=>k<=2)&&d.cifras>=6,()=>'Los grupos de 1 o 2 cifras multiplican lo que debes recordar. Une hasta tener 3 o 4.'],
  ['b-sent',d=>d.grupoMal,d=>`Dale sentido al grupo que fallaste: ${sentido(d.grupoMal)}.`],
  ['b-ult',d=>d.donde.includes('fin'),()=>'Fallas el último grupo. Léelo dos veces y pulsa Listo de inmediato.'],
  ['b-prim',d=>d.donde.includes('ini'),()=>'Se te va el primer grupo. Antes de pulsar Listo, vuelve al principio y repásalo.'],
  ['b-jer',d=>d.cifras>=9,()=>'Con 9 cifras o más, junta los grupos en parejas: primero dos grupos, pausa, luego los otros dos.'],
  ['b-oper',d=>d.n>=11,()=>'Mientras resuelves la operación, sigue repitiendo en voz baja el primer grupo. Es el que primero se pierde.'],
  ['b-pista',d=>d.pistas>0,()=>'Cuando pidas una pista, di el grupo completo antes de escribir la segunda cifra. Así practicas recordarlo entero.'],
  ['b-leer',0,()=>'Lee cada grupo como un solo número: 482 es "cuatrocientos ochenta y dos", no "cuatro, ocho, dos".'],
  ['b-patron',0,()=>'Corta siempre igual, por ejemplo de a 3. Si el patrón es fijo, no gastas memoria en recordar dónde cortaste.'],
  ['b-hist',0,()=>'Une los grupos en una historia corta: "en 1987, una persona de 45 pagó 730".'],
  ['b-cuatro',d=>d.ok===d.tot,()=>'Acertaste todo. Prueba grupos de 4 cifras: son menos grupos para recordar.']]};
function sentido(g){const n=+g;if(/^(19|20)\d\d$/.test(g))return`${g} puede ser un año`;if(g.length===3&&g[0]!=='0'&&n%100<60)return`${g} puede ser una hora, las ${g[0]}:${g.slice(1)}`;
  if(g.length===2&&n>9)return`${g} puede ser la edad de alguien que conoces`;if(g.length===4&&+g.slice(0,2)<24&&+g.slice(2)<60)return`${g} puede ser una hora, las ${g.slice(0,2)}:${g.slice(2)}`;return`${g} puede ser un precio o la placa de un carro`}
// Primero los que responden a una falla de la partida; ninguno se repite hasta ver los demás que aplican.
function consejo(k,d){const apl=BANCO[k].map(([id,si,t])=>({id,e:si?si(d):null,gen:!si,t})).filter(x=>x.gen||x.e),vistos=S.tv[k]||(S.tv[k]=[]);
  let libres=apl.filter(x=>!vistos.includes(x.id));if(!libres.length){const ult=vistos[vistos.length-1],ids=apl.map(x=>x.id);S.tv[k]=vistos.filter(v=>!ids.includes(v));libres=apl.filter(x=>x.id!==ult||apl.length===1)}
  const fallas=libres.filter(x=>!x.gen),x=pick(fallas.length?fallas:libres);S.tv[k].push(x.id);return x.t(d,x.e)}
