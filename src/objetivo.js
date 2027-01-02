'use strict';
const OP={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>b&&a%b===0?a/b:null};
function reglaO(L){if(L<=4)return{n:3,k:1,ops:L<=2?'+':L===3?'+−':'+−×',lo:1,hi:9,max:81};if(L<=8)return{n:3,k:2,ops:'+−',lo:L<=6?1:2,hi:L<=6?9:12,max:40};
  if(L<=12)return{n:4,k:2,ops:'+−×',lo:L<=10?1:2,hi:L<=10?9:12,max:100};if(L<=16)return{n:4,k:3,ops:'+−×÷',lo:L<=14?1:2,hi:L<=14?9:12,max:100};return{n:4,k:3,ops:'+−×÷',lo:1,hi:10,max:L<=18?200:500,grande:1}}
function resolver(a,meta,d,ops='+−×÷'){if(a.includes(meta))return[];if(!d)return null;
  for(let i=0;i<a.length;i++)for(let j=0;j<a.length;j++){if(i===j)continue;for(const o of ops){if((o==='+'||o==='×')&&j<i)continue;const x=OP[o](a[i],a[j]);if(x==null||x<=0)continue;
    const r=a.filter((_,k)=>k!==i&&k!==j);r.push(x);const s=resolver(r,meta,d-1,ops);if(s)return[[a[i],o,a[j],x],...s]}}return null}
function problema(L){const c=reglaO(L);for(let z=0;z<4000;z++){const ns=Array.from({length:c.n},()=>R(c.lo,c.hi));if(c.grande)ns[R(0,c.n-1)]=pick([25,50,75,100]);
  let v=ns.slice(),ok=true;for(let s=0;s<c.k;s++){const i=R(0,v.length-1);let j;do j=R(0,v.length-1);while(j===i);const x=OP[pick([...c.ops])](v[i],v[j]);if(x==null||x<=0){ok=false;break}v=v.filter((_,q)=>q!==i&&q!==j);v.push(x)}
  if(!ok)continue;const m=v[v.length-1];if(m>c.max||m<(L<=4?3:10)||ns.includes(m)||(c.k>1&&resolver(ns,m,c.k-1,c.ops)))continue;return{ns,meta:m,k:c.k,ops:c.ops}}
  return{ns:[2,3,4],meta:9,k:2,ops:'+−'}}
function objetivo(){const C=2*Math.PI*44;
  pantalla('o',`<div class="juego">${HUD('<span class="dato" id="num"></span>')}${EX?'<div class="linea"><i id="tl"></i></div>':''}
  <div class="centro"><div class="diana"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#fff"/><circle cx="50" cy="50" r="44" fill="none" stroke="#14203C" stroke-opacity=".12" stroke-width="7"/><circle class="arco" id="arco" cx="50" cy="50" r="44" fill="none" stroke="#14203C" stroke-width="7" stroke-dasharray="${C}" transform="rotate(-90 50 50)"/></svg><b id="meta"></b></div>
  <div class="pie" id="pie"></div><div class="fichas" id="fichas"></div><div class="signos" id="signos"></div><div class="estrellas" id="est" style="margin-top:14px"></div></div>
  <div id="solucion" class="solucion" hidden></div>
  <div class="acciones"><button id="des">Deshacer</button><button id="pista" ${EX?'hidden':''}>Pista</button><button id="sol">${EX?'Saltar':'Solución'}</button></div></div>`);salida();
  const niv=nivelDe('o',1),N=valor_('o','dur'),LIM=valor_('o','vel');let i=0,est=0,res=0,err=[],pistas=0,conPista=0,sumaT=0,ops='';const tipos={};let P,ns,hist,sel,op,ayuda,bloq,t0;
  J={get P(){return P},get ns(){return ns},niv};
  const estrellas=n=>$('#est').innerHTML=n?[0,1,2].map(k=>`<svg viewBox="0 0 32 32"><path d="${ESTRELLA}" fill="${k<n?'#14203C':'none'}" stroke="#14203C" stroke-width="2" stroke-linejoin="round"/></svg>`).join(''):'';
  function cargar(){P=problema(niv.n);ops=P.ops;ns=P.ns.slice();hist=[];sel=null;op='+';ayuda=bloq=false;t0=activo;$('#num').textContent=`${i+1} de ${N}`;$('#meta').textContent=P.meta;$('#meta').className=P.meta>99?'l3':'';estrellas(0);
    $('#signos').innerHTML='';[...P.ops].forEach(o=>{const b=document.createElement('button');b.textContent=o;b.setAttribute('aria-label',{'+':'Sumar','−':'Restar','×':'Multiplicar','÷':'Dividir'}[o]);b.onclick=()=>{if(bloq)return;op=o;tono(660,.04);pintar();estado()};$('#signos').append(b)});
    pintar();estado();brotar($('.diana'))}
  function estado(m){if(m)return void($('#pie').textContent=m);if(sel!=null)return void($('#pie').textContent=`${ns[sel]} ${op} …`);
    const c=ns.reduce((m,x)=>Math.abs(x-P.meta)<Math.abs(m-P.meta)?x:m),d=c-P.meta;$('#pie').textContent=!hist.length?'Llega a este número':d===0?'Exacto':d<0?`Te faltan ${-d}`:`Te pasas por ${d}`}
  function pintar(nueva){const c=ns.reduce((m,x)=>Math.abs(x-P.meta)<Math.abs(m-P.meta)?x:m);$('#arco').style.strokeDashoffset=C*Math.min(1,Math.abs(c-P.meta)/P.meta);
    $('#fichas').innerHTML='';ns.forEach((x,k)=>{const b=document.createElement('button');b.className='ficha'+(k===sel?' sel':'');b.textContent=x;agarrar(b,k);$('#fichas').append(b);if(k===nueva)brotar(b)});
    [...$('#signos').children].forEach(b=>{b.classList.toggle('sel',b.textContent===op);b.setAttribute('aria-pressed',b.textContent===op)});$('#des').disabled=!hist.length||!!bloq}
  function agarrar(b,k){let x0,y0,lleva=false,sobre=null;
    const debajo=e=>document.elementsFromPoint(e.clientX,e.clientY).find(n=>n!==b&&n.classList.contains('ficha'))||null;
    b.onpointerdown=e=>{if(bloq)return;x0=e.clientX;y0=e.clientY;lleva=false;try{b.setPointerCapture(e.pointerId)}catch(_){}
      b.onpointermove=m=>{const dx=m.clientX-x0,dy=m.clientY-y0;if(!lleva&&Math.hypot(dx,dy)<9)return;lleva=true;b.classList.add('lleva');b.style.transform=`translate(${dx}px,${dy}px)`;
        const s=debajo(m);if(s!==sobre){if(sobre)sobre.classList.remove('sobre');sobre=s;if(s)s.classList.add('sobre')}};
      b.onpointerup=()=>{b.onpointermove=b.onpointerup=null;if(!lleva)return tocar(k);if(sobre&&!bloq){const j=[...$('#fichas').children].indexOf(sobre);sel=null;unir(k,j)}else pintar()};
      b.onpointercancel=()=>{b.onpointermove=b.onpointerup=null;pintar()}};
    b.onclick=e=>{if(e.detail===0)tocar(k)}}
  function tocar(k){if(bloq)return;if(sel==null||sel===k){sel=sel===k?null:k;tono(660,.04);pintar();return estado()}
    const a=sel,f=$('#fichas').children,ra=f[a].getBoundingClientRect(),rb=f[k].getBoundingClientRect(),an=OP[op](ns[a],ns[k])>=0&&OP[op](ns[a],ns[k])!=null&&mover(f[a],[{transform:'none'},{transform:`translateX(${rb.left-ra.left}px)`}],130);
    if(!an)return unir(a,k);bloq='une';const my=RID;an.onfinish=()=>{if(my!==RID)return;bloq=false;unir(a,k)}}
  function unir(a,b){const x=OP[op](ns[a],ns[b]);if(x==null||x<0){sel=null;pintar();sacudir($('#fichas'));return estado(op==='÷'?'Esa división no es exacta':'El resultado sería negativo')}
    hist.push(ns.slice());const pos=a<b?b-1:b;const r=ns.filter((_,k)=>k!==a&&k!==b);r.splice(pos,0,x);ns=r;sel=null;tono(520,.08);pintar(pos);estado();if(x===P.meta)gana()}
  function gana(){bloq='gana';if(ayuda)anotar();const dt=activo-t0,s=ayuda?1:dt<=LIM?3:2;sumaT+=dt;if(ayuda)conPista++;contar(tipos,'pista',ayuda);contar(tipos,'solucion',false);est+=s;res++;estrellas(s);[...$('#est').children].forEach((e,k)=>mover(e,[{transform:'scale(0)'},{transform:'scale(1.25)'},{transform:'none'}],260,{delay:k*90,fill:'backwards'}));
    $('#des').disabled=true;onda($('.diana'),{left:'50%',top:'50%',width:'100%',height:'100%',margin:'0',translate:'-50% -50%'});[523,659,784].forEach((f,k)=>tono(f,.2,'sine',.14,k*.1));niv.mover([0,.2,.6,1][s]);luego(1300,sigue)}
  // Guarda una solución de cada problema que costó, para repasarla al final.
  function anotar(){const s=resolver(P.ns,P.meta,P.k,P.ops);if(s&&!err.some(e=>e.q===P))err.push({q:P,meta:P.meta,ult:s[s.length-1].slice(0,3).join(' '),txt:s.map(([a,o,b,x])=>`${a} ${o} ${b} = ${x}`).join(', ')})}
  // La solución se queda en pantalla, paso a paso, hasta que pulses Continuar.
  function muestra(){anotar();sumaT+=activo-t0;contar(tipos,'pista',ayuda);contar(tipos,'solucion',true);bloq='ver';niv.mover(-1);sel=null;ns=P.ns.slice();const s=resolver(ns,P.meta,P.k,P.ops)||[];hist=[];pintar();$('#pie').textContent='Una forma de llegar';
    $('.acciones').hidden=true;$('.juego').classList.add('viendo');const sol=$('#solucion');sol.hidden=false;sol.innerHTML='<ol id="pasos"></ol><button class="principal" id="cont" hidden>Continuar</button>';let k=0;
    (function paso(){luego(1400,()=>{const[a,o,b,x]=s[k++],ia=ns.indexOf(a),ib=ns.findIndex((v,q)=>v===b&&q!==ia);op=o;ns=ns.filter((_,q)=>q!==ia&&q!==ib);ns.push(x);pintar(ns.length-1);
      const li=document.createElement('li');li.textContent=`${a} ${o} ${b} = ${x}`;$('#pasos').append(li);tono(520,.08);if(k<s.length)return paso();
      const c=$('#cont');c.hidden=false;c.focus();c.onclick=()=>{sol.hidden=true;$('.acciones').hidden=false;$('.juego').classList.remove('viendo');sigue()}})})()}
  function sigue(){if(++i<N)return cargar();terminar('o',niv,{valor:est,ok:res,tot:N,seg:sumaT/N,tipos,pistas,d:{errores:err,ops,conPista},titulo:'Cómo se resolvían',filas:err.map(e=>({x:`Meta ${e.meta}`,b:'',y:e.txt})),datos:[[`${res} de ${N}`,'resueltos'],[Math.round(sumaT/N)+' s','por problema']]})}
  $('#des').onclick=()=>{if(bloq||!hist.length)return;ns=hist.pop();sel=null;pintar();estado()};
  $('#pista').onclick=()=>{if(bloq)return;ayuda=true;pistas++;const s=resolver(ns,P.meta,ns.length-1,P.ops);sel=null;pintar();estado(s&&s.length?`Prueba ${s[0][0]} ${s[0][1]} ${s[0][2]}`:'Desde aquí no se llega. Deshaz un paso.')};
  const salta=()=>{bloq='salta';anotar();sumaT+=activo-t0;contar(tipos,'solucion',true);niv.mover(-1);sonMal();estado('Sigue el próximo');sel=null;luego(700,sigue)};
  $('#sol').onclick=()=>{if(!bloq)EX?salta():muestra()};
  cargar();bucle(()=>{if(!EX)return;const q=1-(activo-t0)/EX_LIM;if(!bloq){$('#tl').style.transform=`scaleX(${Math.max(0,q)})`;if(q<=0)salta()}});
}
