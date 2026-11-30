# Muestrario · Tachi & Zucca — Primavera Verano 2027

Catálogo interno de referencias por galga (12 · 8 · 5 · 3), con fotos frente / espalda / detalle,
selector de colores, subida y descarga de fotos, y notas fechadas por referencia.

## Publicar en Netlify
1. En Netlify: **Add new site → Import from Git** y elige este repositorio.
2. Netlify lee `netlify.toml` solo (no hace falta configurar nada: publish `.`, funciones en `netlify/functions`).
3. Listo. Las notas, colores y fotos se guardan en **Netlify Blobs** y se comparten entre todos los equipos.

La contraseña de acceso la entrega el equipo; no está escrita en el código (sólo su huella SHA-256).

## Archivos
- `index.html`, `styles.css`, `app.js` — la página.
- `netlify/functions/api.mjs` — API que guarda el catálogo y las fotos.
- `img/` — fotos iniciales (27310 crudo).

Si la página se abre sin la API (por ejemplo, abriendo el archivo en local), funciona igual pero
guarda todo sólo en ese navegador; la cabecera lo indica ("Guardado en este dispositivo").
