'use strict';
/* Bloques: mira un número largo, córtalo en grupos y escríbelo de memoria. */
const ETIQUETAS=['','Año','Precio','Hora','Edad'];
const reglaB=n=>{const c=4+Math.round((n-1)*12/19);return{cifras:c,seg:c*(2-.05*n),distrae:n>=11}};
function bloques(){
  pantalla('b',`<div class="juego bloques">${HUD('<span class="dato" id="num"></span>')}<div class="linea"><i id="tiempo"></i></div>
  <div class="centro"><div class="orden" id="orden" role="status"></div><div class="tira" id="tira"></div><div class="estrellas" id="est"></div></div>
  <div class="mando"><button class="principal" id="listo">Listo</button><button id="pista" hidden>Pista</button></div><div class="teclado" id="tec"></div></div>`);salida();
  const niv=nivelDe('b'),N=valor_('b','dur'),FT=valor_('b','vel'),err=[],tipos={},donde=[],tira=$('#tira'),tec=$('#tec');
  let i=0,bien=0,pistasT=0,tope=0,grupoMal='',mejor=0,num='',cortes=new Set(),etq={},fase='',resta=0,total=1,gs=[],g=0,inp='',pistas=0,op=null,c=null;
  J={get num(){return num},get fase(){return fase},get op(){return op},get grupos(){return grupos()},niv};
  const orden=t=>{$('#orden').textContent=t};
  const grupos=()=>{const r=[];let a=0;for(let k=1;k<=num.length;k++)if(k===num.length||cortes.has(k)){r.push({ini:a,t:num.slice(a,k)});a=k}return r};
  const estrellas=n=>$('#est').innerHTML=n?[0,1,2].map(k=>`<svg viewBox="0 0 32 32"><path d="${ESTRELLA}" fill="${k<n?'#14203C':'none'}" stroke="#14203C" stroke-width="2" stroke-linejoin="round"/></svg>`).join(''):'';
  function mando(f){fase=f;const ver=f==='ver';$('.juego').classList.toggle('mirando',ver);$('#listo').hidden=!ver;$('#pista').hidden=ver||!!EX;$('#pista').style.visibility=f==='escribe'?'':'hidden';tec.style.visibility=f==='escribe'||f==='op'?'':'hidden'}

  /* Mirar: cada corte separa el bloque y las cifras se deslizan a su nuevo lugar. */
  function pintaVer(){const antes=[...tira.querySelectorAll('.cif')].map(e=>e.getBoundingClientRect());tira.innerHTML='';
    grupos().forEach((x,q)=>{if(q)tira.append(corte(x.ini,true));const b=document.createElement('div'),f=document.createElement('div');b.className='grupo';f.className='fila-cif';
      [...x.t].forEach((d,k)=>{if(k)f.append(corte(x.ini+k,false));const s=document.createElement('span');s.className='cif';s.textContent=d;f.append(s)});
      const e=document.createElement('button'),t=ETIQUETAS[etq[x.ini]||0];e.className='etq'+(t?' si':'');e.textContent=t||'Etiqueta';e.setAttribute('aria-label',`Etiqueta del grupo ${x.t}: ${t||'ninguna'}`);
      e.onclick=()=>{etq[x.ini]=((etq[x.ini]||0)+1)%ETIQUETAS.length;tono(660,.04);pintaVer()};b.append(f,e);tira.append(b)});
    if(antes.length===num.length)[...tira.querySelectorAll('.cif')].forEach((e,k)=>{const r=e.getBoundingClientRect(),dx=antes[k].left-r.left,dy=antes[k].top-r.top;if(dx||dy)mover(e,[{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],180)})}
  function corte(k,si){const b=document.createElement('button');b.className='corte'+(si?' si':'');b.setAttribute('aria-label',si?`Unir en la posición ${k}`:`Cortar después de la cifra ${k}`);
    b.onclick=()=>{if(fase!=='ver')return;if(si){cortes.delete(k);delete etq[k]}else cortes.add(k);tono(si?440:587,.06);pintaVer()};return b}

  function nuevo(){if(i>=N)return fin();i++;c=reglaB(niv.n);num=String(R(1,9));while(num.length<c.cifras){const d=String(R(0,9));if(d!==num[num.length-1])num+=d}
    cortes=new Set();etq={};pistas=0;g=0;inp='';total=resta=c.seg*FT;tope=Math.max(tope,num.length);$('#num').textContent=`${i} de ${N}`;estrellas(0);orden('Córtalo en grupos');tira.innerHTML='';mando('ver');pintaVer()}
  function oculta(){if(fase!=='ver')return;gs=grupos().map(x=>({...x,et:ETIQUETAS[etq[x.ini]||0],est:'',fija:0}));$('#tiempo').style.transform='scaleX(0)';
    if(!c.distrae)return escribir();op=operacionCorta(6);inp='';orden('Primero resuelve');mando('op');pintaOp()}
  function pintaOp(cl=''){tira.innerHTML=`<div class="oper-b">${op.q}</div><div class="casilla ${cl}">${inp}</div>`}

  /* Escribir: cada grupo se revisa al completarse. */
  function escribir(){op=null;inp='';orden('Escríbelo');mando('escribe');pintaEsc()}
  function pintaEsc(){tira.innerHTML=gs.map((x,q)=>{const act=q===g&&fase==='escribe',t=x.est?x.t:act?inp:'';
      return`<div class="grupo ${x.est} ${act?'act':''}"><div class="fila-cif">${[...x.t].map((_,k)=>`<span class="cif ${t[k]?'':'vacia'}">${t[k]||''}</span>`).join('')}</div><span class="etq fijo">${x.et}</span></div>`}).join('');
    $('#pista').disabled=!gs[g]||gs[g].fija>0||gs[g].t.length<2}
  function cifra(k){if(fase==='op'){if(k==='⌫')inp=inp.slice(0,-1);else inp+=k;if(inp.length<String(op.a).length)return pintaOp();
      const ok=+inp===op.a;fase='espera';if(ok){sonBien(0);pintaOp('bien')}else{sonMal();inp=String(op.a);pintaOp('mal');sacudir(tira)}return luego(ok?250:900,escribir)}
    if(fase!=='escribe')return;const x=gs[g];if(k==='⌫'){if(inp.length>x.fija)inp=inp.slice(0,-1);return pintaEsc()}
    inp+=k;if(inp.length<x.t.length){tono(nota(+k),.08);return pintaEsc()}
    const ok=inp===x.t,m=S.gr[x.t.length]||(S.gr[x.t.length]=[0,0]);m[1]++;if(ok&&!x.fija)m[0]++;contar(tipos,x.t.length,!ok);x.fue=inp;if(!ok){grupoMal=x.t;donde.push(g===0?'ini':g===gs.length-1?'fin':'medio')}
    x.est=ok?'ok':'mal';inp='';g++;const n=g;if(ok)sonBien(g);else sonMal();if(g===gs.length)fase='espera';pintaEsc();const e=tira.children[n-1];ok?brotar(e):sacudir(e);if(g===gs.length)cierra()}
  function cierra(){mando('espera');const ok=gs.every(x=>x.est==='ok'),s=ok?Math.max(1,3-pistas):0;
    if(ok){bien++;mejor=Math.max(mejor,num.length);orden('Bien');estrellas(s)}else{err.push(gs.map(x=>({t:x.t,fue:x.fue})));orden('Era así')}
    niv.mover([-1,.2,.5,1][s]);luego(ok?1100:2200,nuevo)}
  function fin(){const t=Object.keys(S.gr).filter(k=>k>1&&S.gr[k][1]>=4).sort((a,b)=>S.gr[b][0]/S.gr[b][1]-S.gr[a][0]/S.gr[a][1]||b-a)[0];
    terminar('b',niv,{valor:mejor,ok:bien,tot:N,tipos,pistas:pistasT,d:{grupoMal,donde,cifras:tope},filas:err.map(e=>({x:e.map(x=>x.t).join(' '),b:'escribiste',y:e.map(x=>x.t===x.fue?x.fue:`<i>${x.fue}</i>`).join(' ')})),
      datos:[[`${bien} de ${N}`,'números completos'],t?[`De a ${t}`,`recuerdas mejor: ${Math.round(100*S.gr[t][0]/S.gr[t][1])} % sin pista`]:[pistasT,pistasT===1?'pista':'pistas']]})}
  $('#listo').onclick=oculta;
  $('#pista').onclick=()=>{if(fase!=='escribe'||gs[g].fija)return;pistas++;pistasT++;gs[g].fija=1;inp=gs[g].t[0];tono(523,.08);pintaEsc()};
  teclado(tec,cifra,false);const numeros=tecla;tecla=e=>{if(fase==='ver'&&e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();oculta()}else numeros(e)};
  nuevo();bucle(dt=>{if(fase!=='ver')return;resta-=dt;$('#tiempo').style.transform=`scaleX(${Math.max(0,resta/total)})`;if(resta<=0)oculta()});
}
