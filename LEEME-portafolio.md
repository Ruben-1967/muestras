# Portafolio de ejemplos (portafolio.json)

`portafolio.json` es la lista que muestran https://www.multidigital.cl/ejemplos/ y
https://muestras.multidigital.cl/portafolio.html. Ambas páginas la leen con `portafolio-ejemplos.js`,
así que basta con editar este archivo y subirlo a main: se ve en unos minutos, sin subir nada a Bluehosting.

- `opciones.propuestas`: cómo se muestran las demos hechas para prospectos (sección "Propuestas recientes").
  - `rotular` (por defecto): con su nombre y la etiqueta "Propuesta".
  - `solo_rubro`: sin el nombre del negocio, solo el rubro.
  - `ocultar`: la sección no se muestra.
- `opciones.maxRecientes`: cuántas propuestas recientes se muestran (las primeras de la lista).
- `recientes`: propuestas a prospectos, la más nueva primero. Cada una: `nombre`, `rubro`, `url` (archivo de la demo), `imagen` (800x500, en `portafolio/`), `tipo: "propuesta"`.
- `clientes`: sitios publicados de clientes (`nombre`, `rubro`, `url`, `imagen`, `dominio`).
- `rubros`: ejemplos con nombre inventado. `galeria`: portadas sin datos, por grupo.

Al sumar una propuesta: agregarla al inicio de `recientes` con una imagen `portafolio/demo_<slug>.jpg` de 800x500
(un cuadro del video de portada o la foto de portada, JPG ~80%, menos de 120 KB). Revisar que el JSON sea válido.
Si un prospecto contrata y su sitio se publica, moverlo de `recientes` a `clientes` con su dominio.
