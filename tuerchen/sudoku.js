/* Sudoku-Seite. Vorher setzen: ADV_N, SUDOKU={n:6|9, titel, geben:Anzahl vorgegebener Zahlen}
   Die Kinder können jederzeit zwischen leicht (6x6) und schwer (9x9) wechseln; n legt fest, womit es startet. */
(function(){
  if(window.ADV_STOP) return;
  var C=window.SUDOKU, N, BR, BC=3, GEBEN;
  var STUFEN={6:{geben:20,name:'Leicht'},9:{geben:38,name:'Schwer'}};
  function stufe(n){N=n;BR=n===6?2:3;GEBEN=(n===C.n&&C.geben)?C.geben:STUFEN[n].geben}
  stufe(C.n);
  var sol, puz, cur, given, sel=-1, fertig=false, pruef=false;
  var css=document.createElement('style');
  css.textContent=
  "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none}html,body{margin:0;height:100%;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#233a86 0%,#0a1233 75%);font-family:'Trebuchet MS',Arial,sans-serif;color:#fff}"+
  "#w{position:absolute;inset:0;display:grid;grid-template-columns:auto minmax(220px,300px);gap:3vmin;align-items:center;justify-content:center;padding:2.5vmin}"+
  "#gitter{display:grid;background:#ffe9a8;padding:3px;gap:0;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.55);width:min(88vh,62vw);height:min(88vh,62vw)}"+
  ".z{background:#fff;color:#1b2a4a;border:0;margin:0;padding:0;font:700 clamp(16px,5vmin,52px) 'Trebuchet MS',Arial,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;outline:1px solid #cfd8ee}"+
  ".z.g{background:#eef2ff;color:#0a1233}"+
  ".z.e{color:#b3261e}.z.w{color:#1565C0}"+
  ".z.sel{background:#fff1b8}.z.gl{background:#ffeaa0}.z.sel.gl{background:#ffd966}"+
  ".z.bad{background:#ffd3d0;color:#b3261e}"+
  ".z.rb{border-right:3px solid #0a1233}.z.bb{border-bottom:3px solid #0a1233}"+
  "#seite{display:flex;flex-direction:column;align-items:center;gap:1.6vmin;text-align:center}"+
  "h2{margin:0;font:italic 700 clamp(18px,3.4vmin + .8vw,38px)/1.1 Georgia,serif;color:#ffe9a8;text-shadow:0 0 12px rgba(255,200,80,.6)}"+
  "#fx{width:min(18vw,180px);filter:drop-shadow(0 6px 10px rgba(0,0,0,.6));transition:transform .4s}"+
  "#msg{background:#fff;color:#1b2a4a;border-radius:1em;padding:.55em .9em;font:600 clamp(13px,2vmin + .3vw,20px)/1.3 'Trebuchet MS',Arial,sans-serif;width:100%;min-height:3.4em;display:flex;align-items:center;justify-content:center}"+
  "#pad{display:grid;grid-template-columns:repeat(3,1fr);gap:1vmin;width:100%}#pad button.weg{visibility:hidden}"+"#stufen{display:flex;gap:1vmin;width:100%}#stufen button{flex:1;font:700 clamp(13px,2vmin,20px) 'Trebuchet MS',Arial,sans-serif;border-radius:2em;padding:.45em .5em;cursor:pointer;background:rgba(255,255,255,.14);color:#fff;border:2px solid rgba(255,255,255,.55)}#stufen button.an{background:linear-gradient(#b6f2c2,#59c878);color:#0b3a1a;border-color:#b6f2c2}"+
  "#pad button,.akt{font:700 clamp(16px,3vmin,30px) 'Trebuchet MS',Arial,sans-serif;border:0;border-radius:.6em;padding:.45em 0;cursor:pointer;background:linear-gradient(#ffe08a,#f2b632);color:#4a3000;box-shadow:0 3px 8px rgba(0,0,0,.4)}"+
  "#akts{display:flex;gap:1vmin;flex-wrap:wrap;justify-content:center;width:100%}"+
  ".akt{flex:1 1 40%;font-size:clamp(12px,2vmin,20px);padding:.5em .6em;background:rgba(255,255,255,.14);color:#fff;border:2px solid rgba(255,255,255,.55);box-shadow:none}"+
  "#fuss{position:absolute;right:1.2vmin;bottom:.6vmin;font:italic clamp(8px,1.1vmin,12px) Georgia,serif;color:rgba(255,255,255,.7)}"+
  "@media (max-aspect-ratio:1/1){#w{grid-template-columns:1fr;grid-template-rows:auto auto;align-content:center}#gitter{width:min(92vw,56vh);height:min(92vw,56vh);margin:0 auto}#fx,h2{display:none}}"+
  ".k{position:fixed;pointer-events:none;border-radius:2px;animation:kf 2.6s linear forwards}@keyframes kf{to{transform:translateY(110vh) rotate(700deg)}}";
  document.head.appendChild(css);
  document.body.innerHTML=
   '<div id="w"><div id="gitter"></div><div id="seite"><h2>'+C.titel+'</h2><img id="fx" src="../assets/fuchs_schlitten.png" alt="Fuchs"><div id="stufen"><button data-n="6">Leicht (6×6)</button><button data-n="9">Schwer (9×9)</button></div><div id="msg"></div>'+
   '<div id="pad"></div><div id="akts"><button class="akt" id="del">Löschen</button><button class="akt" id="chk">Prüfen</button><button class="akt" id="tip">Tipp</button><button class="akt" id="neu">Neues Rätsel</button></div></div></div>'+
   '<div id="fuss">Erstellt von Marion Klugmann (November 2026) mit freundlicher Unterstützung von Claude.</div>';
  var $=function(id){return document.getElementById(id)}, cells=[];
  function msg(t){$('msg').textContent=t}
  function ok(g,i,v){var r=Math.floor(i/N),c=i%N;
    for(var k=0;k<N;k++){if(k!==c&&g[r*N+k]===v)return false;if(k!==r&&g[k*N+c]===v)return false}
    var br=Math.floor(r/BR)*BR,bc=Math.floor(c/BC)*BC;
    for(var a=0;a<BR;a++)for(var b=0;b<BC;b++){var j=(br+a)*N+bc+b;if(j!==i&&g[j]===v)return false}
    return true}
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
  function fill(g){var best=-1,bc=99,opts=null;
    for(var i=0;i<g.length;i++)if(!g[i]){var o=[];for(var v=1;v<=N;v++)if(ok(g,i,v))o.push(v);if(o.length<bc){bc=o.length;best=i;opts=o;if(bc===0)return false}}
    if(best<0)return true;shuffle(opts);
    for(var k=0;k<opts.length;k++){g[best]=opts[k];if(fill(g))return true}g[best]=0;return false}
  function count(g,lim){var best=-1,bc=99,opts=null;
    for(var i=0;i<g.length;i++)if(!g[i]){var o=[];for(var v=1;v<=N;v++)if(ok(g,i,v))o.push(v);if(o.length<bc){bc=o.length;best=i;opts=o;if(bc===0)return 0}}
    if(best<0)return 1;var n=0;
    for(var k=0;k<opts.length;k++){g[best]=opts[k];n+=count(g,lim-n);if(n>=lim){g[best]=0;return n}}g[best]=0;return n}
  function erzeuge(){
    sol=new Array(N*N).fill(0);fill(sol);puz=sol.slice();
    var ord=shuffle([].concat(Array.apply(null,Array(N*N)).map(function(_,i){return i})));var left=N*N;
    for(var k=0;k<ord.length&&left>GEBEN;k++){var i=ord[k],old=puz[i];puz[i]=0;if(count(puz.slice(),2)!==1)puz[i]=old;else left--}
    cur=puz.slice();given=puz.map(function(v){return v!==0});sel=-1;fertig=false;pruef=false;
  }
  function bau(){
    var g=$('gitter');g.innerHTML='';g.style.gridTemplateColumns='repeat('+N+',1fr)';cells=[];
    for(var i=0;i<N*N;i++){var b=document.createElement('button');b.className='z';var r=Math.floor(i/N),c=i%N;
      if((c+1)%BC===0&&c<N-1)b.className+=' rb';if((r+1)%BR===0&&r<N-1)b.className+=' bb';
      (function(i){b.onclick=function(){sel=i;male()}})(i);g.appendChild(b);cells.push(b)}
    var p=$('pad');p.innerHTML='';for(var v=1;v<=N;v++){var q=document.createElement('button');q.textContent=v;(function(v){q.onclick=function(){setze(v)}})(v);p.appendChild(q)}
  }
  function male(){
    var sv=sel>=0?cur[sel]:0;
    for(var i=0;i<N*N;i++){var el=cells[i];var cl='z'+el.className.replace(/(^|\s)(z|g|e|w|sel|gl|bad)(?=\s|$)/g,'');
      if(given[i])cl+=' g';else if(cur[i])cl+=' e';
      if(i===sel)cl+=' sel';else if(sv&&cur[i]===sv)cl+=' gl';
      if(pruef&&!given[i]&&cur[i]&&cur[i]!==sol[i])cl+=' bad';
      el.className=cl;el.textContent=cur[i]||''}
    /* Zahlen, die überall richtig stehen, verschwinden vom Zahlenfeld */
    var pb=$('pad').children;for(var v=1;v<=N;v++){var n=0;for(var j=0;j<N*N;j++)if(cur[j]===v&&sol[j]===v)n++;pb[v-1].classList.toggle('weg',n===N)}
    var sb=$('stufen').children;for(var q=0;q<sb.length;q++)sb[q].classList.toggle('an',+sb[q].dataset.n===N)
  }
  function setze(v){if(fertig||sel<0||given[sel])return;cur[sel]=v;pruef=false;male();gewonnen()}
  function gewonnen(){
    for(var i=0;i<N*N;i++)if(cur[i]!==sol[i])return;
    fertig=true;msg('Geschafft! Super gelöst, der Fuchs jubelt!');
    var f=$('fx');if(f)f.style.transform='rotate(-8deg) scale(1.15)';
    for(var k=0;k<90;k++){var d=document.createElement('div');d.className='k';d.style.left=Math.random()*100+'vw';d.style.top=(-Math.random()*20)+'vh';
      d.style.width=(6+Math.random()*8)+'px';d.style.height=(10+Math.random()*10)+'px';d.style.background=['#ffe08a','#ff6b6b','#7bdff2','#b2f7ef','#fff'][k%5];d.style.animationDelay=(Math.random()*1.2)+'s';document.body.appendChild(d);setTimeout(function(e){return function(){e.remove()}}(d),4600)}
  }
  $('del').onclick=function(){if(sel>=0&&!given[sel]&&!fertig){cur[sel]=0;pruef=false;male()}};
  $('chk').onclick=function(){pruef=true;male();var bad=0;for(var i=0;i<N*N;i++)if(!given[i]&&cur[i]&&cur[i]!==sol[i])bad++;
    msg(bad?bad+(bad===1?' Zahl ist falsch (rot).':' Zahlen sind falsch (rot).'):'Bis jetzt ist alles richtig. Weiter so!')};
  $('tip').onclick=function(){if(fertig)return;var i=sel;if(i<0||given[i]||cur[i]===sol[i]){var l=[];for(var k=0;k<N*N;k++)if(cur[k]!==sol[k])l.push(k);if(!l.length)return;i=l[Math.floor(Math.random()*l.length)]}
    sel=i;cur[i]=sol[i];pruef=false;male();msg('Der Fuchs hat dir eine Zahl verraten.');gewonnen()};
  $('neu').onclick=function(){erzeuge();male();msg('Neues Rätsel! In jeder Zeile, Spalte und jedem dicken Kasten steht jede Zahl von 1 bis '+N+' genau einmal.')};
  document.addEventListener('keydown',function(e){var v=parseInt(e.key,10);if(v>=1&&v<=N)setze(v);else if(e.key==='Backspace'||e.key==='Delete')$('del').click();
    else if(sel>=0){var d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-N,ArrowDown:N}[e.key];if(d){var s=sel+d;if(s>=0&&s<N*N&&!(d===-1&&sel%N===0)&&!(d===1&&sel%N===N-1)){sel=s;male()}}}});
  [].forEach.call($('stufen').children,function(b){b.onclick=function(){stufe(+b.dataset.n);bau();erzeuge();male();
    msg((N===6?'Leicht: ':'Schwer: ')+'In jeder Zeile, Spalte und jedem dicken Kasten steht jede Zahl von 1 bis '+N+' genau einmal.')}});
  bau();erzeuge();male();
  msg('In jeder Zeile, Spalte und jedem dicken Kasten steht jede Zahl von 1 bis '+N+' genau einmal. Tippe ein Feld an, dann eine Zahl.');
})();
