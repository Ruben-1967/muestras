(function(){
 // Estadísticas de visitas (23-dic-2026): las ves en tu panel, Más > Visitas a tu sitio.
 // Sin cookies. Para que tus visitas no cuenten, abre una vez https://www.multidigital.cl/#yo
 // en cada navegador que uses.
 if(!/(^|\.)multidigital\.cl$/.test(location.hostname))return;
 var s=document.createElement('script');
 s.src='https://agendabot-backend-bbw5.onrender.com/chat-web/visitas.js';
 s.setAttribute('data-clave','multidigital');s.async=true;
 document.head.appendChild(s);
})();
(function(){
 // Link "Admin" del menú (23-dic-2026): lleva al panel del sitio (visitas, contactos, productos).
 var nav=document.getElementById('nav');
 if(!nav||nav.querySelector('a.md-admin'))return;
 var a=document.createElement('a');
 a.href='https://agendabot-beryl.vercel.app/cliente';a.textContent='Admin';a.className='md-admin';
 a.target='_blank';a.rel='noopener';
 var boton=nav.querySelector('a.btn');
 nav.insertBefore(a,boton||null);
})();
(function(){
 // Link "Apps" en el menú y en el pie de todas las páginas (28-dic-2026): lleva a /apps/.
 var logo=document.querySelector('header .logo');
 var base=logo?logo.getAttribute('href'):'./';
 if(!/\/$/.test(base))base+='/';
 var url=base+'apps/';
 var nav=document.getElementById('nav');
 if(nav&&!nav.querySelector('a.md-apps-link')){
  var a=document.createElement('a');a.href=url;a.textContent='Apps';a.className='md-apps-link';
  if(/\/apps\/?$/.test(location.pathname))a.className+=' on';
  var sitios=null;nav.querySelectorAll('a').forEach(function(x){if(!sitios&&/sitio-web\/?$/.test(x.getAttribute('href')||''))sitios=x});
  if(sitios&&sitios.nextSibling)nav.insertBefore(a,sitios.nextSibling);else nav.insertBefore(a,nav.querySelector('.dd')||null);
 }
 var pie=null;document.querySelectorAll('footer .pcols h4').forEach(function(h){if(!pie&&/servicios/i.test(h.textContent))pie=h.parentNode});
 if(pie&&!pie.querySelector('a.md-apps-pie')){
  var b=document.createElement('a');b.href=url;b.textContent='Apps para negocios';b.className='md-apps-pie';
  var primero=pie.querySelector('a');
  if(primero&&primero.nextSibling)pie.insertBefore(b,primero.nextSibling);else pie.appendChild(b);
 }
})();
(function(){
 // Encabezado: se vuelve sólido al bajar
 var h=document.querySelector('header.top'),nav=document.getElementById('nav'),bu=document.getElementById('burger');
 function onS(){if(h)h.classList.toggle('solid',(window.scrollY||document.documentElement.scrollTop)>40)}
 addEventListener('scroll',onS,{passive:true});onS();
 if(bu&&nav){
  bu.addEventListener('click',function(){var o=nav.classList.toggle('open');bu.setAttribute('aria-expanded',o?'true':'false');h.classList.add('solid')});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bu.setAttribute('aria-expanded','false')})});
 }
 // Submenú Aplicaciones (clic o teclado)
 document.querySelectorAll('.dd>button').forEach(function(b){
  b.addEventListener('click',function(){var d=b.parentNode,o=d.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')});
 });
 document.addEventListener('click',function(e){document.querySelectorAll('.dd.open').forEach(function(d){if(!d.contains(e.target)){d.classList.remove('open');d.querySelector('button').setAttribute('aria-expanded','false')}})});

 // Formulario de contacto: arma el mensaje y lo abre en WhatsApp
 var WA='56966108858';
 document.querySelectorAll('form.cf').forEach(function(cf){
  var av=cf.querySelector('.aviso');
  function mark(){cf.querySelectorAll('select').forEach(function(x){x.classList.toggle('empty',!x.value)})}
  cf.addEventListener('change',mark);mark();
  cf.addEventListener('submit',function(e){
   e.preventDefault();
   var falta=[];
   cf.querySelectorAll('[required]').forEach(function(el){if(!el.value.trim())falta.push(el.dataset.l)});
   if(falta.length){av.textContent='Completa: '+falta.join(', ')+'.';av.classList.add('on');return}
   var out=['Hola Multidigital, les escribo desde el sitio web.'];
   cf.querySelectorAll('[data-l]').forEach(function(el){var v=el.value.trim();if(v)out.push(el.dataset.l+': '+v)});
   var url='https://wa.me/'+WA+'?text='+encodeURIComponent(out.join('\n'));
   av.textContent='Listo, se abrirá WhatsApp con tu mensaje. Solo tienes que enviarlo.';av.classList.add('on');
   window.open(url,'_blank','noopener');
  });
 });
})();
