/* Portafolio de ejemplos de Multidigital.
 * Dibuja las tarjetas a partir de portafolio.json, en cualquier página que tenga
 *   <div id="md-portafolio"></div>
 *   <script src="https://muestras.multidigital.cl/portafolio-ejemplos.js" defer></script>
 * Lo usan https://www.multidigital.cl/ejemplos/ y muestras.multidigital.cl/portafolio.html.
 * Para sumar o quitar ejemplos se edita solo portafolio.json (ver LEEME-portafolio.md).
 * Opción "propuestas" en portafolio.json:
 *   "rotular"    muestra las propuestas a prospectos con su nombre, rotuladas "Propuesta para ...".
 *   "solo_rubro" las muestra sin el nombre del negocio, solo el rubro.
 *   "ocultar"    no muestra la sección de propuestas.
 */
(function () {
  var caja = document.getElementById('md-portafolio');
  if (!caja) return;
  var yo = document.currentScript && document.currentScript.src;
  var base = caja.getAttribute('data-base') || (yo ? yo.replace(/[^\/]*$/, '') : 'https://muestras.multidigital.cl/');
  var wa = 'https://wa.me/56966108858?text=' + encodeURIComponent('Hola Multidigital, vi los ejemplos y quiero uno para mi negocio');

  var css = '' +
    '.mdp{--acc:#E9B35F;--ink:#14141a;--muted:#6b6b76;--line:#e7e3dc;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink)}' +
    '.mdp *{box-sizing:border-box}.mdp a{color:inherit;text-decoration:none}' +
    '.mdp-s{margin:0 0 56px}.mdp-k{display:inline-block;font:600 .74rem Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#a8742c;margin:0 0 10px}' +
    '.mdp h2{font-family:Fraunces,Georgia,serif;font-weight:500;font-size:clamp(1.6rem,3.2vw,2.3rem);line-height:1.15;letter-spacing:-.01em;margin:0 0 10px}' +
    '.mdp h2 em{font-style:italic;color:#a8742c}.mdp-p{color:var(--muted);margin:0 0 24px;max-width:680px;line-height:1.6}' +
    '.mdp-g{display:grid;gap:22px;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr))}' +
    '.mdp-c{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden;transition:transform .2s,box-shadow .2s}' +
    '.mdp-c:hover,.mdp-c:focus-visible{transform:translateY(-3px);box-shadow:0 18px 40px -18px rgba(20,20,26,.35)}' +
    '.mdp-bb{display:flex;align-items:center;gap:6px;padding:9px 12px;background:#1c1c24}.mdp-bb i{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.25)}' +
    '.mdp-bb em{margin-left:8px;font:500 .74rem Inter,sans-serif;font-style:normal;color:rgba(255,255,255,.65);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.mdp-im{display:block;width:100%;height:auto;aspect-ratio:8/5;object-fit:cover;object-position:top center;background:#eee;margin:0}' +
    '.mdp-t{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;padding:14px 16px 16px}' +
    '.mdp-t b{display:block;font-weight:600}.mdp-t small{display:block;color:var(--muted);font-size:.86rem;margin-top:2px}' +
    '.mdp-t u{text-decoration:none;white-space:nowrap;font-weight:600;font-size:.88rem;color:#a8742c}' +
    '.mdp-tag{display:inline-block;margin:0 0 4px;padding:2px 9px;border-radius:999px;background:#fbf1e1;color:#8a5a1c;font-size:.72rem;font-weight:600}' +
    '.mdp h3{font:600 1rem Inter,sans-serif;margin:26px 0 12px}' +
    '.mdp-m{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(46%,200px),1fr))}' +
    '.mdp-m figure{margin:0;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden}' +
    '.mdp-m img{display:block;width:100%;height:auto;aspect-ratio:8/5;object-fit:cover;object-position:top center}.mdp-m figcaption{padding:8px 10px;font-size:.82rem;color:var(--muted)}' +
    '.mdp-cta{text-align:center;margin:8px 0 0}.mdp-btn{display:inline-flex;border-radius:999px;padding:13px 24px;font:600 .95rem Inter,sans-serif;background:var(--acc);color:#14141a!important;box-shadow:0 8px 24px -8px var(--acc)}' +
    '.mdp-err{color:var(--muted)}';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function abs(u) { return /^https?:\/\//.test(u) ? u : base + String(u).replace(/^\.?\//, ''); }
  function dom(u) { return abs(u).replace(/^https?:\/\//, '').split('/')[0]; }

  function tarjeta(o) {
    return '<a class="mdp-c" href="' + esc(abs(o.url)) + '" target="_blank" rel="noopener">' +
      '<div class="mdp-bb"><i></i><i></i><i></i><em>' + esc(o.dominio || dom(o.url)) + '</em></div>' +
      '<img class="mdp-im" src="' + esc(abs(o.imagen)) + '" alt="' + esc(o.alt || ('Sitio web: ' + o.titulo)) + '" loading="lazy" width="800" height="500">' +
      '<span class="mdp-t"><span>' + (o.tag ? '<span class="mdp-tag">' + esc(o.tag) + '</span>' : '') +
      '<b>' + esc(o.titulo) + '</b><small>' + esc(o.sub) + '</small></span><u>' + esc(o.accion) + '</u></span></a>';
  }
  function seccion(k, h, p, cuerpo) {
    return '<section class="mdp-s"><span class="mdp-k">' + k + '</span><h2>' + h + '</h2><p class="mdp-p">' + p + '</p>' + cuerpo + '</section>';
  }

  function dibujar(d) {
    var op = d.opciones || {}, modo = op.propuestas || 'rotular', html = '';
    var cli = (d.clientes || []).map(function (c) { return tarjeta({ url: c.url, imagen: c.imagen, dominio: c.dominio, titulo: c.nombre, sub: c.rubro, accion: 'Ver sitio →' }); });
    if (cli.length) html += seccion('Clientes', 'Sitios <em>publicados y funcionando</em>', 'Sitios que hicimos para pymes chilenas. Toca cualquiera para visitarlo.', '<div class="mdp-g">' + cli.join('') + '</div>');

    var rec = (d.recientes || []).slice(0, op.maxRecientes || 6);
    if (rec.length && modo !== 'ocultar') {
      var t = rec.map(function (r) {
        var con = modo === 'rotular';
        return tarjeta({ url: r.url, imagen: r.imagen, titulo: con ? r.nombre : r.rubro, sub: con ? r.rubro : 'Propuesta para un negocio de este rubro', tag: con ? 'Propuesta' : '', alt: 'Propuesta de sitio web: ' + (con ? r.nombre : r.rubro), accion: 'Recorrer →' });
      });
      html += seccion('Propuestas recientes', 'Ejemplos que preparamos <em>esta semana</em>', 'Sitios de ejemplo que armamos para negocios que nos pidieron uno, con video, formulario a la medida y asistente 24/7. Todavía no son sus sitios publicados.', '<div class="mdp-g">' + t.join('') + '</div>');
    }

    var rub = (d.rubros || []).map(function (r) { return tarjeta({ url: r.url, imagen: r.imagen, titulo: r.nombre, sub: 'Ejemplo con nombre inventado', accion: 'Recorrer →' }); });
    if (rub.length) html += seccion('Por rubro', 'Así podría verse <em>el tuyo</em>', 'Nombres inventados e imágenes referenciales.', '<div class="mdp-g">' + rub.join('') + '</div>');

    var gal = d.galeria || [], n = 0, g = '';
    gal.forEach(function (gr) {
      n += (gr.items || []).length;
      g += '<h3>' + esc(gr.grupo) + '</h3><div class="mdp-m">' + (gr.items || []).map(function (it) {
        return '<figure><img src="' + esc(abs(it.imagen)) + '" alt="Ejemplo de sitio web: ' + esc(it.texto) + '" loading="lazy" width="480" height="300"><figcaption>' + esc(it.texto) + '</figcaption></figure>';
      }).join('') + '</div>';
    });
    if (n) html += seccion('Y más', 'Otros <em>' + n + ' ejemplos</em> que hemos preparado', 'Propuestas hechas para distintos negocios. Mostramos la portada, sin sus datos.', g);

    html += '<div class="mdp-cta"><a class="mdp-btn" href="' + wa + '" target="_blank" rel="noopener">Quiero un ejemplo gratis para mi negocio</a></div>';
    caja.innerHTML = '<div class="mdp">' + html + '</div>';
  }

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  fetch(base + 'portafolio.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(dibujar)
    .catch(function () {
      caja.innerHTML = '<p class="mdp mdp-err">No pudimos cargar los ejemplos. <a href="' + base + 'portafolio.html" style="text-decoration:underline">Ábrelos aquí</a>.</p>';
    });
})();
