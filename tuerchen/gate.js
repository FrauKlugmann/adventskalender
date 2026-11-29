/* Gemeinsame Datumssperre für alle Türchen-Seiten.
   Vor dem Laden der Seite setzen:  window.ADV_N = <Tag>;  window.ADV_G = true (nur Gutscheine)
   Ist das Türchen gesperrt, wird der ganze Seiteninhalt ausgeblendet und nur ein Hinweis gezeigt;
   eigene Skripte der Seite prüfen window.ADV_STOP und laufen dann nicht. */
(function(){
  var P=new URLSearchParams(location.search);
  var lehrer=false; try{lehrer=localStorage.getItem('adv_teacher')==='1'}catch(e){}
  function heute(){
    var q=P.get('datum');
    if(lehrer&&q){var m=q.match(/^(\d{4})-(\d{2})-(\d{2})$/); if(m) return {y:+m[1],m:+m[2],d:+m[3]}}
    var n=new Date(); return {y:n.getFullYear(),m:n.getMonth()+1,d:n.getDate()};
  }
  var h=heute(), n=window.ADV_N, g=!!window.ADV_G, st;
  if(lehrer&&!P.get('datum')) st='alle';
  else if(h.y<2026||(h.y===2026&&h.m<12)) st='zu';
  else if(h.y>2026||h.m>12) st=g?'vorbei':'zurueck';
  else if(h.d===n) st='heute';
  else if(h.d<n) st='zu';
  else st=g?'vorbei':'zurueck';
  window.ADV={lehrer:lehrer,status:st,heute:h,datumText:n+'. Dezember 2026'};
  if(st==='zu'||st==='vorbei'){
    window.ADV_STOP=true;
    var txt= st==='zu' ? 'Pssst! Dieses Türchen geht erst am '+n+'. Dezember auf.' : 'Dieses Türchen war am '+n+'. Dezember dran. Den Gutschein gab es nur an diesem Tag.';
    var css=document.createElement('style');
    css.textContent='html,body{margin:0!important;height:100%!important;overflow:hidden!important;background:#0a1233!important}'+
      'body>*:not(#adv-sperre){display:none!important}'+
      '#adv-sperre{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;text-align:center;background:radial-gradient(ellipse at 50% 20%,#1b2c6b 0%,#0a1233 70%);color:#fff;font:600 clamp(18px,3vw,28px)/1.35 Georgia,serif}'+
      '#adv-sperre img{width:min(40vw,220px);filter:drop-shadow(0 6px 12px rgba(0,0,0,.6));animation:advw 2.4s ease-in-out infinite}'+
      '@keyframes advw{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}';
    (document.head||document.documentElement).appendChild(css);
    var zeige=function(){
      if(document.getElementById('adv-sperre'))return;
      var d=document.createElement('div');d.id='adv-sperre';
      d.innerHTML='<img src="../assets/fuchs_schlitten.png" alt="Fuchs"><div></div>';
      d.lastChild.textContent=txt;
      document.body.appendChild(d);
    };
    if(document.body) zeige(); else document.addEventListener('DOMContentLoaded',zeige);
  }
})();
