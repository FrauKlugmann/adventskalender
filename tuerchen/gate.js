/* Gemeinsame Datumssperre für alle Türchen-Seiten.
   Vor dem Laden der Seite setzen:  window.ADV_N = <Tag>;  window.ADV_G = true (nur Gutscheine) */
(function(){
  var P=new URLSearchParams(location.search);
  var lehrer=false; try{lehrer=localStorage.getItem('adv_teacher')==='1'}catch(e){}
  function heute(){
    var q=P.get('datum');
    if(lehrer&&q){var m=q.match(/^(\d{4})-(\d{2})-(\d{2})$/); if(m) return {y:+m[1],m:+m[2],d:+m[3]}}
    var n=new Date(); return {y:n.getFullYear(),m:n.getMonth()+1,d:n.getDate()};
  }
  var h=heute(), n=window.ADV_N, g=!!window.ADV_G, st;
  if(lehrer) st='alle';
  else if(h.y<2026||(h.y===2026&&h.m<12)) st='zu';
  else if(h.y>2026||h.m>12) st=g?'vorbei':'zurueck';
  else if(h.d===n) st='heute';
  else if(h.d<n) st='zu';
  else st=g?'vorbei':'zurueck';
  window.ADV={lehrer:lehrer,status:st,heute:h,datumText:n+'. Dezember 2026'};
  if(st==='zu'||st==='vorbei'){
    var txt= st==='zu' ? 'Pssst! Dieses Türchen geht erst am '+n+'. Dezember auf.' : 'Dieses Türchen war am '+n+'. Dezember dran. Den Gutschein gab es nur an diesem Tag.';
    document.open();
    document.write('<!DOCTYPE html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:#0a1233;color:#fff;font:600 22px Georgia,serif;text-align:center;padding:24px">'+txt+'</body></html>');
    document.close();
    window.ADV_STOP=true;
  }
})();
