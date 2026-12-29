/* Guía para instalar las apps de Multidigital en iPhone y iPad.
   iOS no muestra el aviso automático de instalar: la app se agrega desde Safari
   con Compartir > «Agregar a inicio», y el navegador interno de WhatsApp,
   Instagram o Facebook no puede hacerlo. Este archivo lo usan todas las apps
   (<slug>_app.html) y solo actúa en iPhone/iPad: al tocar «Instalar» muestra los
   pasos en vez del texto corto de cada app. */
(function(){
  var ua=navigator.userAgent||'';
  var ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(!ios)return;
  var instalada=navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
  if(instalada)return;
  /* Navegadores que no son Safari o que viven dentro de otra app */
  var noSafari=/FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|GSA\/|CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|Snapchat|TikTok|musical_ly|Twitter/i.test(ua);
  function meta(n){var m=document.querySelector('meta[name="'+n+'"]');return m?m.getAttribute('content'):''}
  function nombre(){return meta('apple-mobile-web-app-title')||(document.title||'la app').split(/[·|–-]/)[0].trim()}
  function enlace(){return location.href.split('#')[0]}
  var caja=null;
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function estilo(){
    if(document.getElementById('ios-inst-css'))return;
    var c=meta('theme-color')||'#1f6f5c';
    var s=document.createElement('style');s.id='ios-inst-css';
    s.textContent='#ios-inst{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;font:16px/1.45 -apple-system,system-ui,sans-serif;color:#222}'+
    '#ios-inst .h{background:#fff;width:100%;max-width:520px;border-radius:20px 20px 0 0;padding:20px 18px calc(18px + env(safe-area-inset-bottom));max-height:90vh;overflow:auto}'+
    '#ios-inst h2{font:600 20px/1.25 -apple-system,system-ui,sans-serif;margin:0 0 12px;color:#111}'+
    '#ios-inst .av{background:#fff6dd;border:1px solid #f0d98c;border-radius:12px;padding:10px 12px;margin:0 0 14px;font-size:15px}'+
    '#ios-inst ol{margin:0;padding:0;list-style:none;counter-reset:p}'+
    '#ios-inst li{counter-increment:p;position:relative;padding:8px 0 8px 40px;font-size:15.5px}'+
    '#ios-inst li:before{content:counter(p);position:absolute;left:0;top:7px;width:28px;height:28px;border-radius:50%;background:'+c+';color:#fff;font-weight:600;display:flex;align-items:center;justify-content:center;font-size:14px}'+
    '#ios-inst .ic{display:inline-block;vertical-align:-4px;margin:0 2px}'+
    '#ios-inst button{display:block;width:100%;border:0;border-radius:12px;padding:13px;font:600 16px -apple-system,system-ui,sans-serif;margin-top:10px;cursor:pointer}'+
    '#ios-inst .ok{background:'+c+';color:#fff}#ios-inst .cp{background:#f1f1f1;color:#222}'+
    '#ios-inst .msg{font-size:13.5px;color:#555;margin-top:6px;text-align:center;word-break:break-all}';
    document.head.appendChild(s);
  }
  var COMPARTIR='<svg class="ic" width="18" height="20" viewBox="0 0 18 22" fill="none" stroke="#0a84ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14V2M5 6l4-4 4 4"/><path d="M6 9H3v11h12V9h-3"/></svg>';
  function guia(){
    estilo();
    if(caja){caja.style.display='flex';return}
    caja=el('div');caja.id='ios-inst';caja.setAttribute('role','dialog');caja.setAttribute('aria-label','Cómo instalar la app');
    var h=el('div','h');caja.appendChild(h);
    h.appendChild(el('h2',null,'Instalar '+nombre()+' en tu iPhone'));
    var av=el('p','av');
    av.textContent=noSafari
      ?'Primero ábrela en Safari: esta ventana no permite instalar. Toca ••• (o el botón de compartir de esta ventana) y elige «Abrir en Safari». Si no aparece, copia el link y pégalo en Safari.'
      :'¿La abriste desde WhatsApp u otra app? Primero toca ••• y elige «Abrir en Safari», porque desde ahí no se puede instalar.';
    h.appendChild(av);
    var ol=el('ol');
    var p1=el('li');p1.innerHTML='En Safari, toca el botón Compartir '+COMPARTIR+' (si no lo ves, toca ••• primero).';ol.appendChild(p1);
    ol.appendChild(el('li',null,'Desliza y toca «Agregar a inicio».'));
    ol.appendChild(el('li',null,'Toca «Agregar». La app queda en tu pantalla de inicio con su ícono.'));
    h.appendChild(ol);
    var msg=el('p','msg');
    var cp=el('button','cp','Copiar el link');cp.type='button';
    cp.onclick=function(){var u=enlace();
      try{navigator.clipboard.writeText(u).then(function(){msg.textContent='Link copiado. Pégalo en Safari.'},function(){msg.textContent=u})}catch(e){msg.textContent=u}};
    var ok=el('button','ok','Entendido');ok.type='button';ok.onclick=function(){caja.style.display='none'};
    h.appendChild(cp);h.appendChild(msg);h.appendChild(ok);
    caja.addEventListener('click',function(e){if(e.target===caja)caja.style.display='none'});
    document.body.appendChild(caja);
  }
  /* Antes que el código de cada app: al tocar su botón «Instalar» en iPhone se muestra la guía */
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest&&e.target.closest('#instalar,#ibtn,[data-instalar]');
    if(!b)return;
    e.preventDefault();e.stopImmediatePropagation();guia();
  },true);
  window.multidigitalGuiaIOS=guia;
})();
