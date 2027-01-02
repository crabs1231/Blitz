'use strict';
function rafaga(){
  pantalla('r',`<div class="juego">${HUD(`<span class="dato" id="t">${valor_('r','dur')}</span>`)}<div class="linea"><i id="tl"></i></div>
  <div class="marcador"><span><span id="pts">0</span> puntos</span><span class="combo" id="combo"></span></div>
  <div class="centro"><div class="sig" id="sig"></div><div class="oper" id="q"></div><div class="casilla" id="a"></div><div class="pie" id="pie"></div></div>
  <div class="teclado" id="tec"></div></div>`);salida();
  const niv=nivelDe('r'),err=[],tipos={};const DUR=valor_('r','dur'),[pOk,pMal,pEst]=valor_('r','vel');let cur,sig=operacion(niv.n),inp='',bloq=false,t=DUR,combo=0,pts=0,ok=0,tot=0,t0=0,sumaT=0;
  J={get cur(){return cur},niv};
  const mult=()=>Math.min(5,1+Math.floor(combo/3));
  function prox(){cur=EX?operacion(niv.n):sig;sig=operacion(niv.n);inp='';bloq=false;t0=activo;const q=$('#q');q.textContent=cur.q;q.classList.toggle('larga',cur.q.length>8);
    $('#a').textContent='';$('#a').className='casilla';$('#sig').textContent=EX?'':sig.q;$('#pie').textContent=cur.est?'Aproxima (±10 %) y pulsa OK':'';
    mover(q,[{transform:'translateY(-44px) scale(.42)',opacity:.5},{transform:'none',opacity:1}],180);mover($('#sig'),[{transform:'translateY(-18px)',opacity:0},{transform:'none',opacity:.55}],180)}
  function ver(){if(bloq||!inp)return;const v=+inp,bien=cur.est?Math.abs(v-cur.a)<=cur.a*.1:v===cur.a,dt=activo-t0;tot++;sumaT+=dt;contar(tipos,cur.f,!bien);bloq=true;const a=$('#a');
    if(bien){ok++;combo++;const g=cur.l*10*mult();pts+=g;a.className='casilla bien';brotar(a);sonBien(combo-1);
      efimero($('.centro'),'puntos',[{transform:'none',opacity:1},{transform:'translateY(-70px)',opacity:0}],650,'+'+g,{left:'76%',top:'56%'});
      if(cur.est)$('#pie').textContent=`Exacto: ${cur.a}`;niv.mover(dt<3?.5:dt<6?.34:.15);luego(cur.est?pEst:pOk,prox)}
    else{combo=0;err.push({...cur,v});a.className='casilla mal';sacudir(a);sonMal();$('#pie').textContent=`${cur.q} = ${cur.a}`;niv.mover(-1.2);luego(pMal,prox)}
    $('#pts').textContent=pts;const c=$('#combo'),m=mult()>1?'×'+mult():'';if(c.textContent!==m){c.textContent=m;if(m)brotar(c)}}
  teclado($('#tec'),c=>{if(bloq)return;if(c==='⌫')inp=inp.slice(0,-1);else if(c==='OK')return ver();else if(inp.length<5)inp+=c;$('#a').textContent=inp;if(!cur.est&&inp.length>=String(cur.a).length)ver()},true);
  prox();
  bucle(dt=>{t-=dt;$('#t').textContent=Math.max(0,Math.ceil(t));$('#tl').style.transform=`scaleX(${Math.max(0,t/DUR)})`;
    if(t<=0)terminar('r',niv,{valor:pts,ok,tot,seg:tot?sumaT/tot:0,tipos,d:{errores:err},filas:err.map(e=>({x:`${e.q} = ${e.a}`,b:'escribiste',y:e.v})),datos:[[`${ok} de ${tot}`,'aciertos'],[tot?coma(sumaT/tot)+' s':'–','por respuesta']]})});
}
