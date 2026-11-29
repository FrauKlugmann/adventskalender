/* Optische Täuschungen. Vorher setzen: ADV_N, ILLU_TITEL, ILLU = ['ml','eb'] (Namen aus der Liste unten) */
(function(){
  if(window.ADV_STOP) return;
  var NS='http://www.w3.org/2000/svg';
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
  var T={
   ml:{frage:'Welche Linie ist länger: die obere oder die untere?',opt:['Die obere','Die untere','Beide gleich lang'],ok:2,
     erk:'Beide Linien sind genau gleich lang! Die Enden täuschen dein Gehirn: Mit Flügeln, die nach außen zeigen, wirkt die obere Linie länger.',
     bau:function(s){
       var g=el('g',{},s);
       function arrow(y,aussen){el('line',{x1:200,y1:y,x2:600,y2:y,stroke:'#1b2a4a','stroke-width':8,'stroke-linecap':'round'},g);
        [[200,-1],[600,1]].forEach(function(p){var x=p[0],d=p[1];var dx=aussen?d*34:-d*34;
          el('line',{x1:x,y1:y,x2:x+dx,y2:y-30,stroke:'#1b2a4a','stroke-width':8,'stroke-linecap':'round'},g);
          el('line',{x1:x,y1:y,x2:x+dx,y2:y+30,stroke:'#1b2a4a','stroke-width':8,'stroke-linecap':'round'},g)})}
       arrow(130,true);arrow(300,false);
       var r=el('g',{opacity:0,style:'transition:opacity .6s'},s);
       el('line',{x1:200,y1:60,x2:200,y2:360,stroke:'#d62828','stroke-width':3,'stroke-dasharray':'8 6'},r);
       el('line',{x1:600,y1:60,x2:600,y2:360,stroke:'#d62828','stroke-width':3,'stroke-dasharray':'8 6'},r);
       return function(){r.setAttribute('opacity',1)}}},
   eb:{frage:'Welcher orange Kreis ist größer: der linke oder der rechte?',opt:['Der linke','Der rechte','Beide gleich groß'],ok:2,
     erk:'Beide orangen Kreise sind gleich groß! Die Umgebung täuscht dich: Neben großen Kreisen wirkt ein Kreis kleiner, neben kleinen Kreisen größer.',
     bau:function(s){
       var umg=el('g',{style:'transition:opacity .8s'},s);
       function ring(cx,cy,n,dist,r){for(var i=0;i<n;i++){var a=i*2*Math.PI/n;el('circle',{cx:cx+Math.cos(a)*dist,cy:cy+Math.sin(a)*dist,r:r,fill:'#8aa6d6'},umg)}}
       ring(230,210,6,118,56);ring(570,210,8,72,17);
       el('circle',{cx:230,cy:210,r:40,fill:'#ff8a1f'},s);el('circle',{cx:570,cy:210,r:40,fill:'#ff8a1f'},s);
       var r=el('g',{opacity:0,style:'transition:opacity .6s'},s);
       el('circle',{cx:230,cy:210,r:40,fill:'none',stroke:'#d62828','stroke-width':4,'stroke-dasharray':'6 5'},r);el('circle',{cx:570,cy:210,r:40,fill:'none',stroke:'#d62828','stroke-width':4,'stroke-dasharray':'6 5'},r);
       return function(){umg.setAttribute('opacity',.12);r.setAttribute('opacity',1)}}},
   cw:{frage:'Sind die grauen Linien zwischen den Reihen parallel – oder laufen sie schief?',opt:['Sie laufen schief','Sie sind parallel (waagerecht)','Ich kann es nicht sagen'],ok:1,
     erk:'Alle grauen Linien sind genau waagerecht und parallel! Die versetzten Kacheln lassen sie schief wirken. Das ist die „Café-Wall-Täuschung“, benannt nach einem Café in Bristol.',
     bau:function(s){
       el('rect',{x:0,y:30,width:800,height:360,fill:'#fff'},s);
       for(var r=0;r<9;r++){var off=(r%2)*20;for(var c=-1;c<21;c++){if(c%2===0)el('rect',{x:c*40+off,y:30+r*40,width:40,height:40,fill:'#000'},s)}}
       var L=el('g',{},s);for(var r=0;r<=9;r++)el('line',{x1:0,y1:30+r*40,x2:800,y2:30+r*40,stroke:'#808080','stroke-width':3},L);
       var g=el('g',{opacity:0,style:'transition:opacity .6s'},s);for(var r=0;r<=9;r++)el('line',{x1:0,y1:30+r*40,x2:800,y2:30+r*40,stroke:'#d62828','stroke-width':4},g);
       return function(){g.setAttribute('opacity',1)}}},
   zo:{frage:'Die dicken schwarzen Linien: Laufen sie parallel – oder zeigen sie gegeneinander?',opt:['Sie laufen auseinander und zusammen','Sie sind parallel','Das ist nicht erkennbar'],ok:1,
     erk:'Die dicken Linien sind alle genau parallel! Die kleinen Querstriche täuschen dein Auge. Das ist die „Zöllner-Täuschung“.',
     bau:function(s){
       el('rect',{x:0,y:20,width:800,height:380,fill:'#fff'},s);
       var q=el('g',{style:'transition:opacity .8s'},s);
       for(var i=0;i<5;i++){var x=100+i*150;
         for(var y=40;y<400;y+=36){var d=(i%2?1:-1);el('line',{x1:x-26,y1:y-d*14,x2:x+26,y2:y+d*14,stroke:'#555','stroke-width':3},q)}}
       for(var i=0;i<5;i++){var x=100+i*150;el('line',{x1:x,y1:20,x2:x,y2:400,stroke:'#111','stroke-width':8},s)}
       var r=el('g',{opacity:0,style:'transition:opacity .6s'},s);for(var i=0;i<5;i++){var x=100+i*150;el('line',{x1:x,y1:20,x2:x,y2:400,stroke:'#d62828','stroke-width':3},r)}
       return function(){q.setAttribute('opacity',.1);r.setAttribute('opacity',1)}}}
  };
  var liste=window.ILLU, i=0, aufl=null, beantwortet=false;
  var css=document.createElement('style');
  css.textContent=
  "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{margin:0;height:100%;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#233a86 0%,#0a1233 75%);font-family:'Trebuchet MS',Arial,sans-serif;color:#fff}"+
  "#w{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(260px,1fr);gap:2.5vmin;align-items:center;padding:3vmin}"+
  "#bild{background:#fff;border-radius:16px;box-shadow:0 12px 34px rgba(0,0,0,.5);overflow:hidden;aspect-ratio:800/420;width:100%;align-self:center}"+
  "#bild svg{display:block;width:100%;height:100%}"+
  "#seite{display:flex;flex-direction:column;align-items:center;gap:1.6vmin;text-align:center}"+
  "h2{margin:0;font:italic 700 clamp(18px,3vmin + .8vw,38px)/1.1 Georgia,serif;color:#ffe9a8;text-shadow:0 0 12px rgba(255,200,80,.6)}"+
  "#kz{font-size:clamp(12px,1.7vmin,18px);letter-spacing:.12em;color:#c8d6ff}"+
  "#fx{width:min(14vw,150px);filter:drop-shadow(0 6px 10px rgba(0,0,0,.6));transition:transform .4s}"+
  "#frage{font:700 clamp(15px,2.4vmin + .3vw,26px)/1.3 'Trebuchet MS',Arial,sans-serif}"+
  "#opts{display:flex;flex-direction:column;gap:1vmin;width:100%}"+
  "button{font:700 clamp(14px,2.1vmin + .2vw,24px) 'Trebuchet MS',Arial,sans-serif;border:0;border-radius:.8em;padding:.55em .9em;cursor:pointer;color:#4a3000;background:linear-gradient(#ffe08a,#f2b632);box-shadow:0 4px 12px rgba(0,0,0,.4)}"+
  "button.zw{background:rgba(255,255,255,.14);color:#fff;border:2px solid rgba(255,255,255,.6);box-shadow:none}"+
  "button.gut{background:linear-gradient(#b6f2c2,#59c878);color:#0b3a1a}button.schl{background:linear-gradient(#ffd0cc,#f08a84);color:#5a1010}"+
  "#erk{background:#fff;color:#1b2a4a;border-radius:1em;padding:.7em 1em;font:600 clamp(13px,2vmin + .2vw,21px)/1.35 'Trebuchet MS',Arial,sans-serif;width:100%}"+
  "#fuss{position:absolute;right:1.2vmin;bottom:.6vmin;font:italic clamp(8px,1.1vmin,12px) Georgia,serif;color:rgba(255,255,255,.7)}"+
  "@media (max-aspect-ratio:1/1){#w{grid-template-columns:1fr;align-content:center}#fx{display:none}}";
  document.head.appendChild(css);
  document.body.innerHTML='<div id="w"><div id="bild"></div><div id="seite"><h2>'+window.ILLU_TITEL+'</h2><div id="kz"></div><img id="fx" src="../assets/fuchs_schlitten.png" alt="Fuchs"><div id="frage"></div><div id="opts"></div><div id="erk" style="display:none"></div><div id="tasten"></div></div></div><div id="fuss">Erstellt von Marion Klugmann (November 2026) mit freundlicher Unterstützung von Claude.</div>';
  var $=function(id){return document.getElementById(id)};
  function zeige(){
    var t=T[liste[i]];beantwortet=false;
    $('kz').textContent='TÄUSCHUNG '+(i+1)+' VON '+liste.length;
    $('frage').textContent=t.frage;$('erk').style.display='none';$('tasten').innerHTML='';
    var b=$('bild');b.innerHTML='';var s=el('svg',{viewBox:'0 0 800 420'},b);aufl=t.bau(s);
    var o=$('opts');o.innerHTML='';
    t.opt.forEach(function(txt,k){var bt=document.createElement('button');bt.textContent=txt;bt.onclick=function(){antwort(k,bt)};o.appendChild(bt)});
  }
  function antwort(k,bt){
    if(beantwortet)return;beantwortet=true;var t=T[liste[i]];
    bt.className=(k===t.ok)?'gut':'schl';
    var e=$('erk');e.style.display='';e.textContent=(k===t.ok?'Gut gesehen! ':'Reingefallen, das passiert fast allen! ')+t.erk;
    aufl();
    var f=$('fx');f.style.transform='rotate(-8deg) scale(1.1)';setTimeout(function(){f.style.transform=''},500);
    var tk=$('tasten');var n=document.createElement('button');n.textContent=(i<liste.length-1)?'Nächste Täuschung →':'Nochmal von vorn';n.className='zw';
    n.onclick=function(){if(i<liste.length-1){i++}else{i=0}zeige()};tk.appendChild(n);
  }
  zeige();
})();
