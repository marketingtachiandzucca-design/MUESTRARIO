# Muestrario · Tachi & Zucca — Primavera Verano 2027

Guía para continuar el proyecto en una conversación nueva. Responder siempre en **español**:
la usuaria (equipo de marketing de Tachi & Zucca) escribe en español y en mayúsculas,
con prisa, y quiere cambios publicados de inmediato.

## Qué es
Página web interna para gestionar el catálogo (muestrario) de prendas de punto de las marcas
**TACHI** y **ZUCCA**, temporada **Primavera Verano 2027**.
- Repositorio: https://github.com/marketingtachiandzucca-design/MUESTRARIO (público, rama `main`).
- Se publica en **Netlify** automáticamente con cada push a `main` (sin configuración extra; `netlify.toml`).
- Contraseña de entrada: la tiene la usuaria (pídesela si necesitas probar). En el código sólo está su SHA-256
  en `app.js` y en `netlify/functions/api.mjs`. **Nunca escribir la contraseña en texto plano en el repo** (el repo es público).

## Archivos
- `index.html` — estructura: pantalla de bienvenida animada + login, app, diálogos (`refDialog`, `colorDialog`, `muestraDialog`, `printDialog`, `trashDialog`, `confirmDialog`, `lightbox`).
- `styles.css` — diseño (Cormorant Garamond + Jost, crema/negro/dorado). Bloques al final para cada función añadida.
- `app.js` — toda la lógica (un IIFE, sin framework, render con template strings y delegación de eventos en `#catalog`).
- `netlify/functions/api.mjs` — API con **Netlify Blobs**:
  - `GET/PUT /api/data` → estado completo (JSON) en store `muestrario`, clave `estado`. Cada PUT guarda la versión anterior en `hist/<fecha>` (máx. 60).
  - `GET /api/historial` (lista) y `?k=hist/...` (una versión).
  - `POST /api/foto` (sube imagen, devuelve `/api/foto?k=uuid`), `GET /api/foto?k=` (sirve la imagen). Store `fotos`.
  - Autorización: cabecera `x-clave` (se compara su SHA-256).
- `vendor/jspdf.umd.min.js` — jsPDF 2.5.1 local (para "Descargar PDF").
- `img/` — fotos iniciales (27310 crudo frente/espalda/detalle) y `img/muestras/` (tejidos carta C-14).

## Modelo de datos (`state`)
```
{ version, lotes: ['g3','g5','g12','g8','mc14'],
  refs: [{ id, ref, nombre, marca:'TACHI'|'ZUCCA', galga:'12'|'8'|'5'|'3'|…, carta:'C-1', composicion, complemento,
           colores:[{ id, nombre, hex, fotos:{ frente, espalda, detalle } }], notas:[{ id, texto, fecha }] }],
  cartas: { 'C-14': { muestras:[{ id, nombre, numero, foto }] } },
  papelera: [{ id, fecha, tipo:'ref'|'color'|'nota'|'foto'|'muestra', … }] }
```
- Modo **nube** (Netlify) o **local** (IndexedDB `muestrario-tz` si no hay API); la cabecera lo indica.
- `mutate(fn, msg)` vuelve a leer el estado más reciente, aplica el cambio y guarda. Usarlo para todo cambio.
- `normalizar(s)` deja cada referencia mostrable aunque esté incompleta.
- **Lotes**: las referencias cargadas desde las hojas de la usuaria están en funciones `LOTE_G5`, `LOTE_G12`, `LOTE_G8` (y las de galga 3 dentro de `SEED`). Al entrar, `aplicarLotes` añade sólo los lotes nuevos una vez (no duplica ni revive referencias borradas). **Para cargar referencias nuevas: crear un `LOTE_X`, añadirlo a `LOTES`, a `SEED().refs` y a `SEED().lotes`.** Muestras de carta: `LOTES_MUESTRAS`.

## Funciones ya hechas
- Bienvenida animada "BIENVENIDO" + TACHI & ZUCCA, login.
- Pestañas por galga (12, 8, 5, 3 + cualquier otra que exista / "Sin galga"), filtro marca, buscador.
- Ficha por referencia: fotos frente/espalda/detalle (subir, arrastrar, **pegar Ctrl+V** o botón Pegar, descargar, ampliar, quitar), selector de colores + "Ver todos", muestras de color de la carta, notas fechadas, editar/eliminar.
- Referencias se guardan aunque estén incompletas (etiqueta "Incompleta · falta …").
- Tono automático según el nombre del color (diccionario `TONOS`/`SINONIMOS`, modificadores claro/oscuro/pastel).
- Deshacer (toast 9 s), Papelera con recuperar, "Faltan referencias iniciales → Recuperar", versiones anteriores (nube).
- **Imprimir A4** con vista previa: tamaño de la prenda (% de la hoja o hoja completa), posición 3×3, color; texto centrado MARCA arriba y número de modelo abajo (sin nombre), complemento opcional "+ CINTURÓN"; recorte automático del fondo de la foto; muestras de color (elegir cuáles, cuadrícula/columna/fila, derecha/izquierda/abajo/arriba, tamaño, nombre on/off que se ajusta en 1 o 2 líneas). Descarga PDF y JPG 300 ppp con la misma composición (`prLayout()` es la fuente única de la composición).

## Referencias cargadas
- Galga 3: 27310–27350. Galga 5: 27510–27570. Galga 12: 27000–27220 (sin 27190). Galga 8: 27810–27870.
- Dudas pendientes de confirmar con la usuaria: composición de algunas filas (fotos de hojas inclinadas), "M/RANGLA" → escrito M/RANGLAN, colores TINTA y CORAL/CRUDO, a qué carta pertenecen las muestras KAKI 23 / ROJO 05 / MARINO 33 / BEIGE 07 (se asignaron a la carta C-14 → refs 27000, 27010, 27020).

## Cómo trabajar
- Probar con Playwright contra `python3 -m http.server` (modo local) antes de subir; login con la contraseña que da la usuaria.
- Commits en español; push directo a `main` (Netlify publica solo).
- Tras cada cambio, explicar a la usuaria en español, breve, qué cambió y cómo usarlo.
