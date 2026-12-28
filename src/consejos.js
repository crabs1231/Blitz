'use strict';
/* Consejos del final de la partida, elegidos según lo que pasó.
   Fuentes en docs/consejos-fuentes.md */
const CONSEJO={
 sum:'Suma de izquierda a derecha: primero las decenas. 47 + 38 es 40 + 30 = 70, más 7 + 8 = 85.',
 res:'Resta por partes: 64 − 28 es 64 − 20 = 44, menos 8 = 36. O redondea: 64 − 30 + 2.',
 mul:'Parte de una tabla que ya sabes: 7 × 8 es 7 × 4 × 2; 9 × 6 es 10 × 6 − 6.',
 mul2:'Separa las decenas: 48 × 7 = 40 × 7 + 8 × 7. Si está cerca de una decena redonda, 50 × 7 − 2 × 7.',
 div:'Convierte la división en multiplicación: en 56 ÷ 8 pregúntate 8 × ? = 56.',
 pct:'Arma el porcentaje con 10 % y 5 %. El 15 % de 180 es 18 + 9 = 27.',
 frac:'Primero divide entre el de abajo y después multiplica por el de arriba: 3/7 de 77 es 11 × 3.',
 est:'Redondea un número hacia arriba y el otro hacia abajo para compensar: 48 × 23 ≈ 50 × 22.'};
function consejos(g,{errores=[],ok=0,tot=0,seg=0,modo,estrellas=0}){const c=[];
  if(g==='r'||g==='l'){const n={};errores.forEach(e=>n[e.f]=(n[e.f]||0)+1);
    Object.keys(n).sort((a,b)=>n[b]-n[a]).slice(0,2).forEach(f=>c.push(CONSEJO[f]));
    if(tot&&ok/tot<.85)c.push('Primero precisión y luego velocidad: responde solo cuando tengas el resultado completo.');
    else if(g==='r'&&tot&&seg>3)c.push('Aciertas bien. Para ganar velocidad, apunta a recordar las tablas y complementos a 10 sin calcularlos.');
    else if(g==='l')c.push('Resuelve siempre la gota más baja. Guarda la vista en ella hasta escribir el resultado.');
    else c.push('Mira la operación pequeña de arriba cuando ya estés escribiendo la actual.')}
  else if(g==='o'){
    c.push('Empieza por el final: ¿qué número, con una de tus fichas, da la meta? Para 42 con un 6 disponible, busca un 7.');
    if(ok<tot)c.push('Si la meta es grande, busca primero una multiplicación cercana y ajusta con las fichas que sobran.');
    if(estrellas<3*tot)c.push(`Tres estrellas piden resolver sin pista en ${valor_('o','vel')} segundos. Si un camino no sale en 10, deshaz y prueba otra pareja.`)}
  else if(modo==='p'){
    c.push('No memorices casillas sueltas: únelas en tu mente como una figura, por ejemplo una L o una diagonal.');
    c.push('Corta la secuencia en tramos de 2 o 3 casillas y repásalos en orden antes de tocar.');
    c.push('Los recorridos que se cruzan cuestan más. Cuando ocurra, divide justo en el cruce.')}
  else{
    c.push('Agrupa de a 2 o 3 como un teléfono: 4 7 2 9 1 se vuelve "47, 291".');
    c.push('Repite en voz baja el grupo completo cada vez que aparece una cifra nueva.');
    c.push('Dale sentido a los grupos cuando puedas: una fecha, una edad o una medida conocida.')}
  return c.slice(0,3)}
