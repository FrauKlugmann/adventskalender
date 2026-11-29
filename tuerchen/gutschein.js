/* Baut eine Gutschein-Seite. Vorher setzen: window.GUTSCHEIN = {titel, text, symbol} */
(function(){
  if(window.ADV_STOP) return;
  var G=window.GUTSCHEIN, tag=window.ADV_N;
  var css=document.createElement('style');
  css.textContent=
  "*{box-sizing:border-box}html,body{margin:0;min-height:100%;background:radial-gradient(ellipse at 50% 20%,#1b2c6b 0%,#0a1233 70%);font-family:Georgia,serif;color:#fff;overflow-x:hidden}"+
  "#w{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:3vh 4vw 5vh;gap:2vh;text-align:center}"+
  "h2{margin:0;font:italic 700 clamp(22px,4vw,48px)/1.1 Georgia,serif;color:#ffe9a8;text-shadow:0 0 14px rgba(255,200,80,.7)}"+
  "#ticket{position:relative;width:min(92vw,820px);background:linear-gradient(135deg,#fffdf4,#fff0c2);color:#4a1010;border-radius:22px;padding:clamp(16px,3vw,34px);box-shadow:0 14px 40px rgba(0,0,0,.55),0 0 34px rgba(255,200,80,.5);animation:pop .9s cubic-bezier(.2,1.4,.4,1) both}"+
  "#ticket::before{content:'';position:absolute;inset:10px;border:3px dashed #b3261e;border-radius:16px;pointer-events:none}"+
  "@keyframes pop{0%{transform:scale(.3) rotate(-8deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}"+
  "#ticket .kopf{font:700 clamp(12px,1.6vw,18px) 'Trebuchet MS',Arial,sans-serif;letter-spacing:.25em;text-transform:uppercase;color:#b3261e}"+
  "#ticket .zeile{display:flex;align-items:center;justify-content:center;gap:clamp(8px,2vw,24px);margin:.5em 0}"+
  "#ticket img{width:clamp(90px,20vw,190px);filter:drop-shadow(0 6px 8px rgba(0,0,0,.3))}"+
  "#ticket h1{margin:0;font:italic 700 clamp(26px,5.2vw,62px)/1.05 Georgia,serif;color:#b3261e}"+
  "#ticket .sym{font-size:clamp(34px,7vw,80px);line-height:1}"+
  "#ticket p{margin:.4em 0;font:600 clamp(14px,2.1vw,25px)/1.35 'Trebuchet MS',Arial,sans-serif}"+
  "#ticket .regel{margin-top:.8em;padding-top:.7em;border-top:2px solid rgba(179,38,30,.3);font:500 clamp(12px,1.6vw,19px)/1.4 'Trebuchet MS',Arial,sans-serif;color:#6b2a2a}"+
  "#ticket .abholen{margin-top:.6em;padding:.45em .8em;border-radius:12px;background:#b3261e;color:#fff;font:700 clamp(12px,1.7vw,20px)/1.35 'Trebuchet MS',Arial,sans-serif}"+
  "#fuss{font:italic clamp(9px,1vw,13px) Georgia,serif;color:rgba(255,255,255,.7);text-align:right;width:min(92vw,820px)}"+
  ".stern{position:fixed;pointer-events:none;color:#ffe9a8;animation:fall linear infinite}@keyframes fall{0%{transform:translateY(-10vh) rotate(0)}100%{transform:translateY(110vh) rotate(360deg)}}";
  document.head.appendChild(css);
  var L=window.ADV.lehrer?'<div style="background:#b3261e;color:#fff;border-radius:8px;padding:.2em .8em;font:700 14px Arial">Lehrer-Ansicht</div>':'';
  document.body.innerHTML=
  '<div id="w">'+L+
  '<h2>'+tag+'. Dezember · Türchen geöffnet!</h2>'+
  '<div id="ticket"><div class="kopf">Gutschein · Frau Klugmanns Klasse</div>'+
  '<div class="zeile"><img src="../assets/fuchs_schlitten.png" alt="Fuchs"><div><div class="sym">'+G.symbol+'</div><h1>'+G.titel+'</h1></div></div>'+
  '<p>'+G.text+'</p>'+
  '<div class="regel">Einlösen nur in der Frühstücks- oder Mittagspause oder im Matheunterricht bei Frau Klugmann.</div>'+
  '<div class="abholen">Das Original könnt ihr euch heute in Mathe oder einer Pause von Frau Klugmann abholen.</div></div>'+
  '<div id="fuss">Erstellt von Marion Klugmann (November 2026) mit freundlicher Unterstützung von Claude.</div></div>';
  for(var i=0;i<22;i++){var s=document.createElement('div');s.className='stern';s.textContent=['✦','❄','✧','★'][i%4];
    s.style.left=Math.random()*100+'vw';s.style.fontSize=(12+Math.random()*20)+'px';s.style.animationDuration=(6+Math.random()*8)+'s';s.style.animationDelay=(-Math.random()*10)+'s';s.style.opacity=.5+Math.random()*.5;document.body.appendChild(s)}
})();
