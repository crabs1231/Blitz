'use strict';
/* Escalera de 20 niveles de operaciones (Ráfaga completa; Lluvia usa las cortas) */
const mas=(a,b)=>({q:`${a} + ${b}`,a:a+b,f:'sum'}),menos=(a,b)=>({q:`${a} − ${b}`,a:a-b,f:'res'}),por=(a,b,f='mul')=>({q:`${a} × ${b}`,a:a*b,f}),
 entre=(b,q)=>({q:`${b*q} ÷ ${b}`,a:q,f:'div'}),pct=(p,n)=>({q:`${p} % de ${n}`,a:p*n/100,f:'pct'}),moneda=()=>Math.random()<.5;
const GEN=[null,
 ()=>mas(R(1,5),R(1,5)),
 ()=>mas(R(2,9),R(2,9)),
 ()=>{const a=R(6,18),b=R(2,Math.min(9,a-1));return Math.random()<.6?menos(a,b):mas(R(2,9),R(2,9))},
 ()=>{const u=R(0,7);return mas(R(1,8)*10+u,R(1,9-u))},
 ()=>{const t=R(1,7),u=R(0,8);return mas(t*10+u,R(1,8-t)*10+R(0,9-u))},
 ()=>{const t=R(2,9),u=R(1,9);return menos(t*10+u,R(1,t-1)*10+R(0,u))},
 ()=>{if(moneda())return por(R(2,5),R(2,9));const u=R(3,9);return mas(R(1,8)*10+u,R(10-u,9))},
 ()=>moneda()?mas(R(15,69),R(15,29)):por(R(2,9),R(2,10)),
 ()=>{if(moneda())return por(R(3,10),R(3,10));const a=R(31,99);return menos(a,R(11,a-10))},
 ()=>por(R(3,12),R(3,12)),
 ()=>entre(R(2,10),R(2,10)),
 ()=>moneda()?entre(R(3,12),R(3,12)):por(R(6,12),R(6,12)),
 ()=>{const n=R(6,99)*2;return moneda()?pct(50,n):{q:`mitad de ${n}`,a:n/2,f:'pct'}},
 ()=>moneda()?pct(10,R(2,99)*10):pct(25,R(2,50)*4),
 ()=>{if(moneda())return pct(20,R(2,40)*5);const n=R(2,25)*4,m=pick([1,3]);return{q:`${m}/4 de ${n}`,a:m*n/4,f:'frac'}},
 ()=>por(R(12,49),R(3,9),'mul2'),
 ()=>pct(pick([5,15,30,75]),R(1,20)*20),
 ()=>{const d=R(3,8),m=R(1,d-1),x=d*R(2,12);return{q:`${m}/${d} de ${x}`,a:m*x/d,f:'frac'}},
 ()=>{const a=R(21,59),b=R(11,29);return{q:`≈ ${a} × ${b}`,a:a*b,f:'est',est:1}},
 ()=>{const a=R(21,99),b=R(11,49);return{q:`≈ ${a} × ${b}`,a:a*b,f:'est',est:1}}];
function operacion(n){const l=!EX&&n>1&&Math.random()<.3?R(Math.max(1,n-3),n-1):n,x=GEN[l]();x.l=l;return x}
function operacionCorta(n){const m=n<=12?n:pick([9,10,12,16]);let l=!EX&&n>1&&Math.random()<.3?R(Math.max(1,m-3),m-1):m;if(l>12&&l<16)l=12;const x=GEN[l]();x.l=l;return x}
