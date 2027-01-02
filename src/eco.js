'use strict';
function eco(){const pos=EX?EX.k==='ep':S.modo==='p';
  pantalla('e',`<div class="juego">${HUD(VIDAS)}<div class="marcador"><span id="num"></span></div>
  <div class="centro"><div class="orden" id="orden" role="status"></div>${pos?'<div class="rejilla" id="rej"></div><div class="huecos puntitos" id="hue" style="margin:0"></div>':'<div class="numero" id="cifra" style="margin-top:14px"></div><div class="huecos" id="hue"></div>'}</div>
  ${pos?'':'<div class="teclado" id="tec"></div>'}</div>`);salida();
  const niv=nivelDe(pos?'ep':'en'),TOT=valor_('e','dur'),FT=valor_('e','vel');const fallos=[],tipos={};let v=3,ronda=0,mejor=0,ok=0,sec=[],dado=[],turno=false,N=0,pads=[];vidas(v);
  J={get sec(){return sec},get turno(){return turno},get dado(){return dado},niv};
  const orden=t=>{$('#orden').textContent=t;mover($('#orden'),[{transform:'translateY(-8px)',opacity:0},{transform:'none',opacity:1}],180)};
  const conf=()=>{const n=niv.n;return{largo:2+Math.floor((n-1)/2),ms:640-14*n-(n%2?0:130),lado:n>=11?4:3}}; // niveles pares: igual de largo, más rápido
  function rejilla(l){if(l===N)return;N=l;const r=$('#rej');r.style.gridTemplateColumns=`repeat(${l},1fr)`;r.innerHTML='';pads=Array.from({length:l*l},(_,i)=>{const b=document.createElement('button');b.className='pad';b.setAttribute('aria-label',`Fila ${Math.floor(i/l)+1}, columna ${i%l+1}`);
    b.onpointerdown=e=>{e.preventDefault();responde(i)};b.onclick=e=>{if(e.detail===0)responde(i)};r.append(b);return b})}
  function huecos(ver){$('#hue').innerHTML=(turno||ver)?sec.map((x,i)=>pos?`<i class="${i<dado.length?'f':''}"></i>`:`<i class="${ver&&dado[i]!==x?'x':''}">${ver?x:dado[i]??''}</i>`).join(''):''}
  async function emite(x,ms){if(pos){const p=pads[x];p.classList.add('on');onda(p);tono(nota(x%10),ms/1000);await espera(ms);p.classList.remove('on')}
    else{const c=$('#cifra');c.textContent=x;c.classList.add('on');onda(c);tono(nota(x),ms/1000);await espera(ms);c.textContent='';c.classList.remove('on')}}
  async function jugar(){if(v<=0&&!EX||ronda>=TOT)return terminar('e',niv,{valor:mejor,ok,tot:ronda,tipos,d:{fallos,idx:fallos.map(f=>f.i),lado:N},filas:fallos.map(f=>pos?{svg:dibujoEco(f)}:{x:f.sec.join(''),b:'escribiste',y:f.sec.slice(0,f.i).join('')+`<i>${f.mal}</i>`}),datos:[[`${ok} de ${ronda}`,'secuencias correctas'],fallos.length?[coma(fallos.reduce((a,f)=>a+f.i,0)/fallos.length).replace(',0',''),`${pos?'casillas':'cifras'} bien antes de fallar, en promedio`]:[mejor,`${pos?'casillas':'cifras'}, la más larga de hoy`]]});
    ronda++;const c=conf(),tope=pos?c.lado**2:10;if(pos)rejilla(c.lado);sec=[];dado=[];while(sec.length<c.largo){const x=R(0,tope-1);if(x!==sec[sec.length-1])sec.push(x)}
    turno=false;huecos();$('#num').textContent=`Secuencia ${ronda} de ${TOT}`;orden('Mira');await espera(750);
    for(const x of sec){await emite(x,c.ms*FT);await espera(190*FT)}
    turno=true;huecos();orden('Repite')}
  async function responde(x){if(!turno)return;const i=dado.length,bien=x===sec[i];dado.push(x);
    if(!bien||dado.length===sec.length)contar(tipos,sec.length,!bien);if(!bien)fallos.push({sec:[...sec],i,mal:x,lado:N,cruza:pos&&seCruza(sec,N),vecina:pos&&Math.max(Math.abs(x%N-sec[i]%N),Math.abs(Math.floor(x/N)-Math.floor(sec[i]/N)))===1});
    if(bien){if(pos){const p=pads[x];p.classList.add('on');luego(150,()=>p.classList.remove('on'));onda(p)}tono(nota(x%10));huecos();if(dado.length<sec.length)return;
      turno=false;ok++;mejor=Math.max(mejor,sec.length);niv.mover(1);orden('Bien');brotar($('#hue'));await espera(700);return jugar()}
    turno=false;v--;vidas(v);niv.mover(-1);sonMal();
    if(pos){orden('Era esta');pads[x].classList.add('mal');sacudir($('#rej'));pads[sec[i]].classList.add('on');await espera(1000);pads[x].classList.remove('mal');pads[sec[i]].classList.remove('on')}
    else{orden('Era así');huecos(true);sacudir($('#hue'));await espera(1700)}
    jugar()}
  if(pos)rejilla(conf().lado);else teclado($('#tec'),c=>{if(/^\d$/.test(c))responde(+c)},false);
  bucle(()=>{});jugar();
}
