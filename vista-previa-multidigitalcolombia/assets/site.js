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
 var WA='573182116622';
 document.querySelectorAll('form.cf').forEach(function(cf){
  var av=cf.querySelector('.aviso');
  function mark(){cf.querySelectorAll('select').forEach(function(x){x.classList.toggle('empty',!x.value)})}
  cf.addEventListener('change',mark);mark();
  cf.addEventListener('submit',function(e){
   e.preventDefault();
   var falta=[];
   cf.querySelectorAll('[required]').forEach(function(el){if(!el.value.trim())falta.push(el.dataset.l)});
   if(falta.length){av.textContent='Completa: '+falta.join(', ')+'.';av.classList.add('on');return}
   var out=['Hola, quiero cotizar un sitio web con Multidigital Colombia:'];
   cf.querySelectorAll('[data-l]').forEach(function(el){var v=el.value.trim();if(v)out.push(el.dataset.l+': '+v)});
   var url='https://wa.me/'+WA+'?text='+encodeURIComponent(out.join('\n'));
   av.textContent='Listo, se abrirá WhatsApp con tu mensaje. Solo tienes que enviarlo.';av.classList.add('on');
   window.open(url,'_blank','noopener');
  });
 });
})();
