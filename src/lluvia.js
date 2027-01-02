'use strict';
// Gota de agua: cuerpo translúcido, luz refractada abajo y brillo arriba a la izquierda.
const FORMA='M36 2C40 20 68 40 68 58a32 30 0 0 1-64 0C4 40 32 20 36 2z';
const GOTA=`<svg viewBox="0 0 72 90" aria-hidden="true"><path class="cuerpo" d="${FORMA}"/><path class="luz" d="M12 66c6 16 28 22 44 11 6-4 9-10 9-15-7 13-33 21-53 4z"/><path class="brillo" d="M19 40c3-8 9-13 14-20-2 9-10 15-11 23-1 5-5 2-3-3z"/></svg>`;
const DEGRADADOS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="agua" cx=".42" cy=".48" r=".68"><stop offset="0" stop-color="#F4FCFF"/><stop offset=".62" stop-color="#BDE9F8"/><stop offset="1" stop-color="#63BFE0"/></radialGradient>
<radialGradient id="honda" cx=".42" cy=".48" r=".68"><stop offset="0" stop-color="#34508F"/><stop offset="1" stop-color="#14203C"/></radialGradient></defs></svg>`;
function lluvia(){
  pantalla('l',`<div class="juego lluvia">${HUD(EX?'<span class="dato" id="reloj"></span>':VIDAS)}<div class="marcador"><span><span id="pts">0</span> puntos</span><span class="combo" id="combo"></span></div>
  ${DEGRADADOS}<div class="cielo" id="cielo"></div><div class="casilla" id="a"></div><div class="teclado" id="tec"></div></div>`);salida();
  const cielo=$('#cielo'),err=[],tipos={};let malas=0;const VID=valor_('l','dur'),RAP=valor_('l','vel');let gotas=[],v=VID,pts=0,combo=0,ok=0,tot=0,inp='',cae=.4,cuenta=0,carriles=[],niv=null,piso=0;
  // La marea es el agua: empieza abajo y sube poco (2% a 15% del cielo) para dejar margen de error.
  function nivelAgua(){const r=cielo.getBoundingClientRect(),n=niv?niv.v:1;piso=r.height*(1-.02-.13*n/MAX);marea(1-(r.top+piso)/innerHeight)}
  niv=nivelDe('l');const pintaBase=niv.pinta.bind(niv);niv.pinta=()=>{pintaBase();nivelAgua()};vidas(v,VID);
  J={get gotas(){return gotas},niv};
  const mult=()=>Math.min(5,1+Math.floor(combo/5));
  function nueva(){const o=operacionCorta(niv.n);if(gotas.some(g=>g.q===o.q))return;const limpia=++cuenta%12===0,el=document.createElement('div'),w=cielo.clientWidth,N=Math.max(3,Math.floor(w/90));
    let libres=[...Array(N).keys()].filter(c=>!carriles.includes(c));const c=pick(libres);carriles=[c,...carriles].slice(0,Math.min(2,N-1));
    el.className='gota'+(limpia?' limpia':'')+(o.q.length>7?' larga':'');el.innerHTML=GOTA+`<span>${o.q}</span>`;cielo.append(el);
    const g={...o,el,x:(c+.5)*w/N-40,y:-100,limpia};el.style.transform=`translate(${g.x}px,${g.y}px)`;gotas.push(g)}
  function quitar(g){gotas=gotas.filter(x=>x!==g);g.el.remove()}
  function salpica(x,y){for(let i=0;i<7;i++){const a=-Math.PI*(i+.5)/7,d=30+R(0,22),dx=Math.cos(a)*d,dy=Math.sin(a)*d;
    efimero(cielo,'chispa',[{transform:'none',opacity:1},{transform:`translate(${dx}px,${dy}px)`,opacity:1,offset:.6},{transform:`translate(${dx*1.3}px,${dy+26}px) scale(.4)`,opacity:0}],480,'',{left:x+'px',top:y+'px'})}}
  function revienta(g){onda(cielo,{left:g.x+40+'px',top:g.y+61+'px'});salpica(g.x+40,g.y+61);quitar(g)}
  function acierto(g){contar(tipos,g.f,false);ok++;tot++;combo++;const alta=g.y+100<piso*.55;let s=g.l*10*mult();if(g.limpia){for(const o of gotas.filter(o=>o!==g)){s+=o.l*5;revienta(o)}}
    pts+=s;efimero(cielo,'puntos',[{transform:'none',opacity:1},{transform:'translateY(-60px)',opacity:0}],650,'+'+s,{left:g.x+20+'px',top:g.y+38+'px'});revienta(g);sonBien(combo-1);niv.mover(alta?.4:.25);marcador()}
  function marcador(){$('#pts').textContent=pts;const c=$('#combo'),m=mult()>1?'×'+mult():'';if(c.textContent!==m){c.textContent=m;if(m)brotar(c)}}
  teclado($('#tec'),c=>{const a=$('#a');if(c==='⌫')inp=inp.slice(0,-1);else if(c&&inp.length<4)inp+=c;a.className='casilla';
    if(inp&&c!=='⌫'){const g=gotas.filter(g=>g.a===+inp).sort((p,q)=>q.y-p.y)[0];if(g){inp='';a.className='casilla bien';brotar(a);acierto(g)}
      else if(!gotas.some(g=>String(g.a).startsWith(inp))){a.textContent=inp;inp='';a.className='casilla mal';sacudir(a);sonMal();combo=0;tot++;malas++;niv.mover(-.3);marcador();luego(300,()=>{if(!inp){a.textContent='';a.className='casilla'}});return}}
    a.textContent=inp},false);
  nivelAgua();
  const fin=()=>terminar('l',niv,{valor:pts,ok,tot,seg:ok?activo/ok:0,tipos,d:{errores:err,perdidas:err.length,malas},titulo:'Las gotas que cayeron',filas:err.map(e=>({x:`${e.q} = ${e.a}`})),datos:[[ok,ok===1?'gota resuelta':'gotas resueltas'],[malas,malas===1?'respuesta equivocada':'respuestas equivocadas']]});
  bucle(dt=>{if(EX){$('#reloj').textContent=Math.max(0,Math.ceil(EX_DUR.l-activo));if(activo>=EX_DUR.l)return fin()}cae-=dt;const n=niv.v;if((cae<=0||!gotas.length&&cae<3)&&gotas.length<1+Math.ceil(n/4)){nueva();cae=Math.max(1.4,4.2-.15*n)/RAP}
    const vel=Math.min(cielo.clientHeight,480)/(15-.35*n)*RAP; // un cielo más alto da más tiempo
    for(const g of[...gotas]){g.y+=vel*dt;g.el.style.transform=`translate(${g.x}px,${g.y}px)`;
      if(g.y+100>=piso){tot++;err.push(g);contar(tipos,g.f,true);combo=0;inp='';$('#a').textContent=`${g.q} = ${g.a}`;$('#a').className='casilla mal';luego(900,()=>{if($('#a').classList.contains('mal')&&!inp){$('#a').textContent='';$('#a').className='casilla'}});
        onda(cielo,{left:g.x+40+'px',top:piso+'px'},true);salpica(g.x+40,piso);quitar(g);v--;vidas(v,VID);sacudir(cielo);sonMal();niv.mover(-1);marcador();
        if(v<=0&&!EX)return fin()}}});
  const my=RID;addEventListener('resize',function r(){if(my!==RID)return removeEventListener('resize',r);nivelAgua()});
}
