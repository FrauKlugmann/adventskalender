/* Witze-Seite. Vorher setzen: window.ADV_N, window.WITZE_TITEL, window.WITZE = [[frage, antwort], ...] */
(function(){
  if(window.ADV_STOP) return;
  var W=window.WITZE, i=0, offen=false;
  var css=document.createElement('style');
  css.textContent=
  "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{margin:0;height:100%;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#233a86 0%,#0a1233 75%);font-family:'Trebuchet MS',Arial,sans-serif;color:#fff}"+
  "#w{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.2vh;padding:3vh 5vw;text-align:center}"+
  "h2{margin:0;font:italic 700 clamp(20px,3.4vw,44px)/1.1 Georgia,serif;color:#ffe9a8;text-shadow:0 0 14px rgba(255,200,80,.6)}"+
  "#kz{font-size:clamp(13px,1.8vw,22px);color:#c8d6ff;letter-spacing:.12em}"+
  "#zeile{display:flex;align-items:center;justify-content:center;gap:3vw;width:min(1100px,94vw)}"+
  "#fx{width:min(22vw,230px);flex:none;filter:drop-shadow(0 8px 14px rgba(0,0,0,.6));transition:transform .5s}"+
  "#fx.lach{animation:hup .7s ease-in-out 2}@keyframes hup{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-4vh) rotate(-8deg)}65%{transform:translateY(-2vh) rotate(7deg)}}"+
  "#karte{flex:1;background:#fff;color:#1b2a4a;border-radius:1.2em;padding:clamp(16px,3vw,38px);box-shadow:0 12px 34px rgba(0,0,0,.5);min-height:30vh;display:flex;flex-direction:column;justify-content:center;gap:1.2em}"+
  "#frage{font:700 clamp(20px,3.3vw,42px)/1.3 'Trebuchet MS',Arial,sans-serif}"+
  "#antwort{font:700 clamp(20px,3.3vw,42px)/1.3 Georgia,serif;color:#c2410c;opacity:0;transform:translateY(12px);transition:all .5s;min-height:2.6em}"+
  "#antwort.an{opacity:1;transform:none}"+
  "button{font:700 clamp(15px,2.2vw,28px) 'Trebuchet MS',Arial,sans-serif;border:0;border-radius:2em;padding:.6em 1.5em;cursor:pointer;color:#4a3000;background:linear-gradient(#ffe08a,#f2b632);box-shadow:0 5px 14px rgba(0,0,0,.4)}"+
  "button.zweit{background:rgba(255,255,255,.14);color:#fff;border:2px solid rgba(255,255,255,.6);box-shadow:none}"+
  "#tasten{display:flex;gap:1.2em;flex-wrap:wrap;justify-content:center}"+
  "#fuss{position:absolute;right:1.2vmin;bottom:.6vmin;font:italic clamp(8px,1.1vmin,12px) Georgia,serif;color:rgba(255,255,255,.7)}"+
  "@media (max-aspect-ratio:1/1){#zeile{flex-direction:column}#fx{width:28vw}}"+
  ".s{position:fixed;top:-5vh;color:#ffe9a8;pointer-events:none;animation:fall linear infinite}@keyframes fall{to{transform:translateY(110vh) rotate(300deg)}}";
  document.head.appendChild(css);
  document.body.innerHTML=
   '<div id="w"><h2>'+window.WITZE_TITEL+'</h2><div id="kz"></div>'+
   '<div id="zeile"><img id="fx" src="../assets/fuchs_schlitten.png" alt="Fuchs"><div id="karte"><div id="frage"></div><div id="antwort"></div></div></div>'+
   '<div id="tasten"><button id="auf">Auflösung zeigen</button><button id="weiter" class="zweit" style="display:none">Nächster Witz →</button></div></div>'+
   '<div id="fuss">Erstellt von Marion Klugmann (November 2026) mit freundlicher Unterstützung von Claude.</div>';
  for(var k=0;k<18;k++){var s=document.createElement('div');s.className='s';s.textContent=['❄','✦','✧'][k%3];s.style.left=Math.random()*100+'vw';s.style.fontSize=(12+Math.random()*18)+'px';s.style.animationDuration=(7+Math.random()*8)+'s';s.style.animationDelay=(-Math.random()*10)+'s';s.style.opacity=.4+Math.random()*.5;document.body.appendChild(s)}
  var $=function(id){return document.getElementById(id)};
  function zeige(){
    offen=false;$('kz').textContent='WITZ '+(i+1)+' VON '+W.length;
    $('frage').textContent=W[i][0];$('antwort').textContent=W[i][1];$('antwort').className='';
    $('auf').style.display='';$('weiter').style.display='none';$('fx').className='';
  }
  $('auf').onclick=function(){
    $('antwort').className='an';$('auf').style.display='none';
    var f=$('fx');f.className='';void f.offsetWidth;f.className='lach';
    $('weiter').style.display='';$('weiter').textContent=(i===W.length-1)?'Zum Schluss →':'Nächster Witz →';
  };
  $('weiter').onclick=function(){
    if(i<W.length-1){i++;zeige()}
    else{
      $('kz').textContent='GESCHAFFT';$('frage').textContent='Das waren alle Witze für heute!';
      $('antwort').textContent='Erzähl deinen Lieblingswitz weiter. Der Fuchs freut sich.';$('antwort').className='an';
      $('weiter').textContent='Nochmal von vorn';$('weiter').onclick=function(){i=0;$('weiter').onclick=null;location.reload()};
    }
  };
  zeige();
})();
