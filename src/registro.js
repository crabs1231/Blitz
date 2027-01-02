'use strict';
/* Una línea por partida: alimenta el historial. g: juego (ep/en en Eco), n0/n: nivel antes y después,
   s: segundos jugados, m: segundos por respuesta, f: {tipo:[fallos,intentos]}, p: pistas */
const MAX_PARTIDAS=3000;
function registrar({k,antes,f,valor,ok,tot,seg,tipos,pistas}){const x={t:Date.now(),g:k,n0:antes,n:f,v:valor,ok,tot,s:Math.round(activo)};
  if(seg)x.m=Math.round(seg*10)/10;if(tipos&&Object.keys(tipos).length)x.f=tipos;if(pistas)x.p=pistas;
  S.h.push(x);if(S.h.length>MAX_PARTIDAS)S.h=S.h.slice(-MAX_PARTIDAS)}
// Cuenta un intento de un tipo; mal = 1 si falló.
const contar=(o,tipo,mal)=>{const x=o[tipo]||(o[tipo]=[0,0]);x[1]++;if(mal)x[0]++};
