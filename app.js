/* =========================================================
   MUESTRARIO · TACHI & ZUCCA · PRIMAVERA VERANO 2027
   ========================================================= */
(() => {
'use strict';

// SHA-256 de la contraseña de acceso. La contraseña no se guarda en texto plano.
const CLAVE_HASH = '541f9438bf8df592c18245d8e35d1ad24e88cca6ed287c35ee3e08ffe713f83c';
const GALGAS = ['12', '8', '5', '3'];
const VISTAS = [['frente', 'Frente'], ['espalda', 'Espalda'], ['detalle', 'Detalle']];

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

const SEED = () => ({
  version: 1,
  lotes: ['g3', 'g5', 'g12', 'g8', 'mc14'],
  cartas: { 'C-14': { muestras: MUESTRAS_C14() } },
  refs: [
    { id: 'r27310', ref: '27310', nombre: 'BOBA POMPÓN LISA', marca: 'ZUCCA', galga: '3', carta: 'C-1', composicion: '100% ACRÍLICO',
      colores: [{ id: 'c-crudo', nombre: 'CRUDO', hex: '#efe6d2',
        fotos: { frente: 'img/27310-crudo-frente.webp', espalda: 'img/27310-crudo-espalda.webp', detalle: 'img/27310-crudo-detalle.webp' } }], notas: [] },
    { id: 'r27320', ref: '27320', nombre: 'BOBA POMPÓN MULTICOLOR', marca: 'ZUCCA', galga: '3', carta: 'C-1', composicion: '85% ACRÍLICO · 15% POLIAMIDA',
      colores: [{ id: 'c-marino', nombre: 'MARINO', hex: '#1f2a44', fotos: {} }], notas: [] },
    { id: 'r27330', ref: '27330', nombre: 'BOBA ONDAS + CALADOS', marca: 'TACHI', galga: '3', carta: 'C-1', composicion: '100% ACRÍLICO',
      colores: [{ id: 'c-pistacho', nombre: 'PISTACHO', hex: '#b9c98a', fotos: {} }], notas: [] },
    { id: 'r27340', ref: '27340', nombre: 'CHAQ. ONDAS LENTEJUELAS', marca: 'ZUCCA', galga: '3', carta: 'C-7', composicion: '60% ACRÍLICO · 30% ALGODÓN · 10% POLIAMIDA',
      colores: [{ id: 'c-rosa', nombre: 'ROSA', hex: '#e8b4bc', fotos: {} }], notas: [] },
    { id: 'r27350', ref: '27350', nombre: 'BOBA M/RANGLAN ONDAS + CALADOS', marca: 'TACHI', galga: '3', carta: 'C-1', composicion: '100% ACRÍLICO',
      colores: [{ id: 'c-celeste', nombre: 'CELESTE', hex: '#a9cbe3', fotos: {} }], notas: [] },
    ...LOTE_G12(),
    ...LOTE_G8(),
    ...LOTE_G5(),
  ],
});

// Lotes de referencias que se añaden automáticamente al muestrario existente (una sola vez cada lote).
const r = (ref, nombre, marca, galga, carta, composicion, color, hex) => ({
  id: 'r' + ref, ref, nombre, marca, galga, carta, composicion,
  colores: [{ id: 'c-' + ref + '-' + color.toLowerCase().replace(/[^a-z0-9]+/g, '-'), nombre: color, hex, fotos: {} }], notas: [],
});
function LOTE_G5() {
  return [
    r('27510', 'BOBA LARGA BOLSILLOS', 'TACHI', '5', 'C-1', '100% ACRÍLICO', 'BEIGE', '#d9c7a7'),
    r('27520', 'CHAQ. C/POLO CALADA', 'ZUCCA', '5', 'C-1', '100% ACRÍLICO', 'CORAL', '#f08070'),
    r('27530', 'CÁRDIGAN M/CUADRADA BOLSILLOS', 'ZUCCA', '5', 'C-4', '72% ACRÍLICO · 28% POLIAMIDA', 'CAMEL', '#c19a6b'),
    r('27540', 'CHAQ. C/POLO RAYAS', 'ZUCCA', '5', 'C-10', '100% ACRÍLICO', 'MR/CRUDO', '#8a6a52'),
    r('27550', 'BOBA LISA FLECOS + BOLSILLOS', 'TACHI', '5', 'C-1', '100% ACRÍLICO', 'AMARILLO', '#f2cf3a'),
    r('27560', 'BOBA ONDAS 3 COLORES + LUREX', 'TACHI', '5', 'C-11', '100% ACRÍLICO', 'MARRÓN', '#6b4a35'),
    r('27570', 'BOBA CHANEL CUADROS + BOLSILLOS', 'TACHI', '5', 'C-18', '', 'CAMEL', '#c19a6b'),
  ];
}
const V67 = '67% VISCOSA · 29% ACRÍLICO · 4% POLIAMIDA';
const V50 = '50% VISCOSA · 50% ACRÍLICO';
const LUREX = '80% VISCOSA · 11% POLIÉSTER METAL · 9% POLIAMIDA';
function LOTE_G12() {
  const g = '12';
  return [
    r('27000', 'CHALECO BAJOS PUNTADAS', 'TACHI', g, 'C-14', V67, 'KAKI', '#a89f6a'),
    r('27010', 'SUÉTER M/C BAJOS PUNTADAS', 'TACHI', g, 'C-14', V67, 'KAKI', '#a89f6a'),
    r('27020', 'PANTALÓN BAJOS PUNTADAS', 'TACHI', g, 'C-14', V67, 'KAKI', '#a89f6a'),
    r('27030', 'SUÉTER M/CORTA AGUJEROS PEPLUM', 'ZUCCA', g, 'C-3', V67, 'CRUDO', '#efe6d2'),
    r('27040', 'FALDA AGUJEROS', 'ZUCCA', g, 'C-3', V67, 'CRUDO', '#efe6d2'),
    r('27050', 'BOBA AGUJEROS PEPLUM', 'ZUCCA', g, 'C-3', V67, 'ROSA', '#e8b4bc'),
    r('27060', 'SUÉTER M/RANGLAN RAYAS 2 COLORES', 'ZUCCA', g, 'C-15', V67, 'TURQUESA', '#3fbfbf'),
    r('27070', 'CÁRDIGAN LARGA PLISADA', 'ZUCCA', g, 'C-2', V50, 'MARRÓN', '#6b4a35'),
    r('27080', 'VESTIDO TIRANTES PLISADO', 'ZUCCA', g, 'C-3', V67, 'MARRÓN', '#6b4a35'),
    r('27090', 'CHALECO CORTO PLISADO', 'ZUCCA', g, 'C-3', V67, 'MARRÓN', '#6b4a35'),
    r('27100', 'PANTALÓN PLISADO', 'ZUCCA', g, 'C-3', V67, 'MARRÓN', '#6b4a35'),
    r('27110', 'SUÉTER ONDAS RAYAS + CALADOS', 'TACHI', g, 'C-16', V67, 'FUCSIA', '#d12a84'),
    r('27120', 'SUÉTER C/POLO RAYAS FINAS', 'ZUCCA', g, 'C-17', V67, 'MARRÓN', '#6b4a35'),
    r('27130', 'SUÉTER PICO + POLO ABERTURAS', 'ZUCCA', g, 'C-3', V67, 'ROJO', '#c62828'),
    r('27140', 'SAHARIANA CALADA + CINTURÓN', 'ZUCCA', g, 'C-2', V50, 'CAMEL', '#c19a6b'),
    r('27150', 'BOBA CALADA LUREX', 'TACHI', g, 'TIPO', LUREX, 'BEIGE', '#d9c7a7'),
    r('27160', 'TOP LUREX', 'TACHI', g, 'TIPO', LUREX, 'BEIGE', '#d9c7a7'),
    r('27170', 'FALDA LUREX', 'TACHI', g, 'TIPO', LUREX, 'BEIGE', '#d9c7a7'),
    r('27180', 'TOP VOLANTE CALADO', 'TACHI', g, 'C-3', V67, 'CRUDO', '#efe6d2'),
    r('27200', 'TOP CALADO EVASÉ', 'ZUCCA', g, 'C-3', V67, 'MARRÓN', '#6b4a35'),
    r('27210', 'CHALECO CORTO', 'ZUCCA', g, 'C-3', V67, 'CAMEL', '#c19a6b'),
    r('27220', 'SUÉTER M/MANGA ONDA + VOLANTES', 'ZUCCA', g, 'C-19', V67, 'CORAL/CRUDO', '#f08070'),
  ];
}
function LOTE_G8() {
  const g = '8';
  return [
    r('27810', 'BOBA FLECOS', 'ZUCCA', g, 'C-3', '', 'KAKI', '#a89f6a'),
    r('27820', 'CHAQ. M/RANGLAN', 'ZUCCA', g, 'C-4', '', 'CORAL', '#f08070'),
    r('27830', 'BOBA RAYAS TUBULAR', 'ZUCCA', g, 'C-12', '', 'PISTACHO', '#b9c98a'),
    r('27840', 'CÁRDIGAN CALADA + BOLSILLOS', 'TACHI', g, 'C-4', '72% ACRÍLICO · 28% POLIAMIDA', 'BEIGE', '#d9c7a7'),
    r('27850', 'CHAQ. M/RANGLAN CALADA', 'TACHI', g, 'C-4', '', 'BEIGE', '#d9c7a7'),
    r('27860', 'BOBA M/PEGADA CALADA', 'TACHI', g, 'C-4', '', 'TINTA', '#2b2f45'),
    r('27870', 'BOBA 3 COLORES RIBETES', 'TACHI', g, 'C-13', '', 'NEGRO', '#1a1a1a'),
  ];
}
// Muestras de color (tejido) por carta. Se comparten entre todas las referencias de esa carta.
const mu = (carta, nombre, numero) => ({ id: `m-${carta}-${numero}`.toLowerCase(), nombre, numero, foto: `img/muestras/${carta.toLowerCase()}-${nombre.toLowerCase()}-${numero}.jpg` });
function MUESTRAS_C14() { return [mu('C-14', 'KAKI', '23'), mu('C-14', 'ROJO', '05'), mu('C-14', 'MARINO', '33'), mu('C-14', 'BEIGE', '07')]; }
const LOTES_MUESTRAS = { mc14: { carta: 'C-14', muestras: MUESTRAS_C14 } };
const LOTES = { g3: () => SEED().refs.filter((x) => x.galga === '3'), g5: LOTE_G5, g12: LOTE_G12, g8: LOTE_G8, mc14: () => [] };
// Añade los lotes nuevos que aún no se aplicaron. No duplica ni recupera referencias borradas a propósito.
function aplicarLotes(s) {
  if (!Array.isArray(s.lotes)) s.lotes = ['g3'];
  let n = 0;
  for (const [id, fn] of Object.entries(LOTES)) {
    if (s.lotes.includes(id)) continue;
    fn().forEach((ref) => { if (!s.refs.some((x) => x.ref === ref.ref)) { s.refs.push(ref); n++; } });
    const lm = LOTES_MUESTRAS[id];
    if (lm) {
      s.cartas = s.cartas || {};
      const c = (s.cartas[lm.carta] = s.cartas[lm.carta] || { muestras: [] });
      lm.muestras().forEach((m) => { if (!c.muestras.some((x) => x.numero === m.numero)) c.muestras.push(m); });
    }
    s.lotes.push(id);
  }
  return n;
}

/* ---------------- Utilidades ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtFecha = (iso) => new Date(iso).toLocaleString('es-ES', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const ss = { get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} }, del: (k) => { try { sessionStorage.removeItem(k); } catch {} } };

async function sha256(txt) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

let toastT;
function toast(msg, err = false, accion = null) {
  const t = $('#toast');
  t.textContent = msg; t.classList.toggle('err', err); t.classList.toggle('con-accion', !!accion);
  if (accion) {
    const b = document.createElement('button'); b.className = 'toast-btn'; b.textContent = accion.texto;
    b.onclick = () => { t.classList.remove('show'); accion.fn(); };
    t.appendChild(b);
  }
  t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), accion ? 9000 : 2600);
}

const ICON = {
  tono: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 5.5 4 4M4 20l1-4 9.5-9.5a2.1 2.1 0 0 1 3 3L8 19l-4 1z"/><path d="M16 4l4 4"/></svg>',
  fondo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z" stroke-dasharray="2.5 2.5"/><path d="M9 20v-6l3-3 3 3v6M12 11V8"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>',
  zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-8 8"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="1.5"/><path d="M7 14h10v7H7z"/></svg>',
  paste: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16v4Z"/></svg>',
};

/* ---------------- Almacenamiento ----------------
   Modo "nube": funciones de Netlify + Netlify Blobs (compartido entre todos los equipos).
   Modo "local": IndexedDB del navegador (si la nube no está disponible). */
let MODE = 'local';
let clave = '';
let state = null;

const idb = {
  db: null,
  open() {
    if (this.db) return Promise.resolve(this.db);
    return new Promise((res, rej) => {
      const r = indexedDB.open('muestrario-tz', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res((this.db = r.result));
      r.onerror = () => rej(r.error);
    });
  },
  async get(k) { const db = await this.open(); return new Promise((res, rej) => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); },
  async set(k, v) { const db = await this.open(); return new Promise((res, rej) => { const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); }); },
};

const Store = {
  async load() {
    try {
      const r = await fetch('/api/data', { headers: { 'x-clave': clave }, cache: 'no-store' });
      if (r.ok && (r.headers.get('content-type') || '').includes('json')) { MODE = 'nube'; return await r.json(); }
    } catch {}
    MODE = 'local';
    try { return await idb.get('estado'); } catch { return null; }
  },
  async save(s) {
    if (MODE === 'nube') {
      const r = await fetch('/api/data', { method: 'PUT', headers: { 'content-type': 'application/json', 'x-clave': clave }, body: JSON.stringify(s) });
      if (!r.ok) throw new Error('No se pudo guardar en la nube (' + r.status + ')');
    } else {
      await idb.set('estado', s);
    }
  },
  async latest() {
    if (MODE !== 'nube') return state;
    const r = await fetch('/api/data', { headers: { 'x-clave': clave }, cache: 'no-store' });
    return r.ok ? (await r.json()) || state : state;
  },
  async uploadFoto(blob) {
    if (MODE === 'nube') {
      const r = await fetch('/api/foto', { method: 'POST', headers: { 'content-type': blob.type || 'image/jpeg', 'x-clave': clave }, body: blob });
      if (!r.ok) throw new Error('No se pudo subir la foto (' + r.status + ')');
      return (await r.json()).url;
    }
    return await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(blob); });
  },
};

// Aplica un cambio sobre la versión más reciente y guarda.
let saving = Promise.resolve();
function mutate(fn, okMsg) {
  saving = saving.then(async () => {
    try {
      const latest = await Store.latest();
      if (latest && latest.refs) state = normalizar(latest);
      fn(state);
      await Store.save(state);
      render();
      if (okMsg) toast(okMsg);
    } catch (e) {
      console.error(e); toast(e.message || 'Error al guardar', true);
    }
  });
  return saving;
}

/* ---------------- Papelera: todo lo borrado se puede recuperar ---------------- */
const MAX_PAPELERA = 200;
function aPapelera(s, item) {
  s.papelera = s.papelera || [];
  s.papelera.unshift({ id: 'p' + uid(), fecha: new Date().toISOString(), ...JSON.parse(JSON.stringify(item)) });
  s.papelera.length = Math.min(s.papelera.length, MAX_PAPELERA);
}
function restaurarEn(s, pid) {
  const i = (s.papelera || []).findIndex((p) => p.id === pid); if (i < 0) return 'No encontrado en la papelera';
  const p = s.papelera[i]; const ref = p.refId && s.refs.find((r) => r.id === p.refId);
  if (p.tipo === 'ref') {
    const r = p.data; if (s.refs.some((x) => x.id === r.id)) r.id = 'r' + uid();
    s.refs.push(r);
  } else if (p.tipo === 'muestra' && p.propia) {
    if (!ref) return 'La referencia de esta muestra ya no existe. Restaura primero la referencia.';
    ref.muestras = ref.muestras || []; if (ref.muestras.some((m) => m.id === p.data.id)) p.data.id = 'm' + uid(); ref.muestras.push(p.data);
  } else if (p.tipo === 'muestra') {
    s.cartas = s.cartas || {};
    const c = (s.cartas[p.carta] = s.cartas[p.carta] || { muestras: [] });
    if (c.muestras.some((m) => m.id === p.data.id)) p.data.id = 'm' + uid();
    c.muestras.push(p.data);
  } else if (!ref) return 'La referencia de este elemento ya no existe. Restaura primero la referencia.';
  else if (p.tipo === 'color') { if (ref.colores.some((c) => c.id === p.data.id)) p.data.id = 'c' + uid(); ref.colores.push(p.data); }
  else if (p.tipo === 'complemento') { ref.complementos = ref.complementos || []; if (ref.complementos.some((c) => c.id === p.data.id)) p.data.id = 'k' + uid(); ref.complementos.push(p.data); }
  else if (p.tipo === 'nota') (ref.notas = ref.notas || []).push(p.data);
  else if (p.tipo === 'foto') {
    const c = ref.colores.find((x) => x.id === p.colorId); if (!c) return 'El color de esta foto ya no existe. Restaura primero el color.';
    c.fotos = c.fotos || {}; c.fotos[p.vista] = p.url;
  }
  s.papelera.splice(i, 1);
  return null;
}
function restaurar(pid, msg = 'Recuperado') {
  let error = null;
  return mutate((s) => { error = restaurarEn(s, pid); if (error) throw new Error(error); }, msg);
}
const ofrecerDeshacer = (pid, msg) => toast(msg, false, { texto: 'Deshacer', fn: () => restaurar(pid, 'Deshecho') });
// Borra y guarda en papelera; muestra "Deshacer".
function borrar(item, quitar, msg) {
  let pid = null;
  return mutate((s) => { quitar(s); aPapelera(s, item); pid = s.papelera[0].id; }).then(() => { if (pid) ofrecerDeshacer(pid, msg); });
}

const cartaKey = (c) => String(c || '').toUpperCase().replace(/\s+/g, '').replace(/^C(\d)/, 'C-$1');
// Muestras de una referencia: las de su carta (compartidas) menos las que ocultó, más las propias de la referencia.
const muestrasDe = (ref) => {
  const ocultas = new Set(ref.muestrasOcultas || []);
  return [...((state.cartas?.[cartaKey(ref.carta)]?.muestras) || []).filter((m) => !ocultas.has(m.id)), ...(ref.muestras || [])];
};
// proporción alto/ancho de una muestra (las antiguas eran verticales 1,5; las cuadradas 1)
const muRatio = (m) => Math.min(2.5, Math.max(0.4, +m.ratio || (m.forma === 'cuadrado' ? 1 : m.forma === 'horizontal' ? 2 / 3 : 1.5)));
const etiquetaMuestra = (m) => [m.nombre, m.numero].filter(Boolean).join(' ').toUpperCase();

const findRef = (id) => state.refs.find((r) => r.id === id);
// El número de un color es siempre el mismo para el mismo nombre (en todas las referencias y cartas).
const normNom = (n) => String(n || '').trim().toUpperCase().replace(/\s+/g, ' ');
function numeroDeColor(nombre, st = state) {
  const k = normNom(nombre); if (!k) return '';
  for (const it of itemsColor(st)) if (normNom(it.nombre) === k && it.numero) return String(it.numero);
  return '';
}
// Todos los lugares donde vive un color con nombre: colores de las prendas, muestras de carta y muestras propias.
function* itemsColor(st) {
  for (const ca of Object.values(st.cartas || {})) for (const m of ca.muestras || []) yield m;
  for (const r of st.refs || []) { for (const m of r.muestras || []) yield m; for (const c of r.colores || []) yield c; }
}
// Pone ese número a TODO lo que se llame igual (prendas y muestras).
function enlazarNumero(st, nombre, numero) {
  const k = normNom(nombre), n = String(numero || '').trim(); if (!k || !n) return;
  for (const it of itemsColor(st)) if (normNom(it.nombre) === k) it.numero = n;
}
// Al cargar: completa los números que faltan usando el que ya tiene ese nombre en otro lugar (no pisa los que existen).
function reconciliarNumeros(st) {
  const mapa = new Map();
  for (const it of itemsColor(st)) { const k = normNom(it.nombre); if (k && it.numero && !mapa.has(k)) mapa.set(k, String(it.numero).trim()); }
  for (const it of itemsColor(st)) { const k = normNom(it.nombre); if (k && !it.numero && mapa.has(k)) it.numero = mapa.get(k); }
}
// «Nombre y número»: la etiqueta de un color en pantalla.
const nomNum = (c) => [c.nombre, c.numero].filter(Boolean).join(' ');
// Une dos campos: escribir el nombre completa el número, y escribir el número completa el nombre. Con sugerencias.
function enlazarNombreNumero(nom, num) {
  nom.setAttribute('list', 'listaNombres'); num.setAttribute('list', 'listaNumeros');
  nom.addEventListener('keydown', (e) => { if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Delete') nom.dataset.auto = ''; });
  nom.addEventListener('input', () => {
    if (num.value && num.dataset.auto !== '1') return;
    const n = numeroDeColor(nom.value); num.value = n; num.dataset.auto = n ? '1' : '';
  });
  num.addEventListener('input', () => {
    num.dataset.auto = '';
    if (nom.value && nom.dataset.auto !== '1') return;
    const n = nombreDeNumero(num.value); nom.value = n; nom.dataset.auto = n ? '1' : '';
    if (n) nom.dispatchEvent(new Event('input'));
  });
}
function refrescarListasColor() {
  const k = coloresConocidos();
  $('#listaNombres').innerHTML = k.nom.map((n) => `<option value="${esc(n)}">`).join('');
  $('#listaNumeros').innerHTML = k.num.map((n) => `<option value="${esc(n)}">`).join('');
}
function nombreDeNumero(num, st = state) {
  const k = String(num || '').trim(); if (!k) return '';
  for (const it of itemsColor(st)) if (String(it.numero || '').trim() === k && it.nombre) return it.nombre;
  return '';
}
function coloresConocidos(st = state) {
  const nom = new Set(), num = new Set();
  for (const it of itemsColor(st)) { if (it.nombre && it.nombre !== 'SIN COLOR') nom.add(normNom(it.nombre)); if (it.numero) num.add(String(it.numero).trim()); }
  return { nom: [...nom].sort(), num: [...num].sort((a, b) => a.localeCompare(b, 'es', { numeric: true })) };
}
const findColor = (ref, cid) => ref.colores.find((c) => c.id === cid);

/* ---------------- Estado de la interfaz ---------------- */
const ui = { galga: 'todas', marca: 'todas', q: '', color: {}, vista: {}, drafts: {} };
const curColor = (ref) => {
  const sel = ui.color[ref.id];
  if (sel === 'all' && ref.colores.length) return 'all';
  return findColor(ref, sel) ? sel : ref.colores[0]?.id;
};
const curVista = (ref) => ui.vista[ref.id] || 'frente';

/* ---------------- Render ---------------- */
function refMatches(r) {
  if (ui.marca !== 'todas' && r.marca !== ui.marca) return false;
  if (!ui.q) return true;
  const hay = [r.ref, r.nombre, r.marca, r.carta, r.composicion, r.complemento, ...(r.complementos || []).map((c) => c.nombre), ...(r.colores || []).map((c) => nomNum(c))].join(' ').toLowerCase();
  return ui.q.split(/\s+/).every((w) => hay.includes(w));
}

// Galgas fijas + cualquier otra galga que tenga alguna referencia (nada se queda sin mostrar).
const galgaDe = (r) => String(r.galga ?? '').trim() || 'S/G';
function galgasVisibles() {
  const extra = [...new Set(state.refs.map(galgaDe))].filter((g) => !GALGAS.includes(g))
    .sort((a, b) => (parseFloat(b) || -1) - (parseFloat(a) || -1));
  return [...GALGAS, ...extra];
}
const nombreGalga = (g) => (g === 'S/G' ? 'Sin galga' : 'Galga ' + g);
const ordenRef = (a, b) => String(a.ref ?? '').localeCompare(String(b.ref ?? ''), 'es', { numeric: true });
function faltantes(r) {
  const f = [];
  if (!String(r.ref ?? '').trim()) f.push('referencia');
  if (!String(r.nombre ?? '').trim()) f.push('nombre');
  if (!String(r.carta ?? '').trim()) f.push('carta');
  if (!String(r.composicion ?? '').trim()) f.push('composición');
  if (!(r.colores || []).length || (r.colores || []).every((c) => c.nombre === 'SIN COLOR')) f.push('color');
  return f;
}
function renderTabs() {
  const visibles = state.refs.filter(refMatches);
  const count = (g) => visibles.filter((r) => galgaDe(r) === g).length;
  const tabs = [['todas', 'Todas', visibles.length], ...galgasVisibles().map((g) => [g, nombreGalga(g), count(g)])];
  $('#galgaTabs').innerHTML = tabs.map(([k, l, n]) =>
    `<button role="tab" data-galga="${k}" class="${ui.galga === k ? 'on' : ''}" aria-selected="${ui.galga === k}">${l}<span class="n">${n}</span></button>`).join('');
}

function stageHTML(ref) {
  const cid = curColor(ref);
  if (cid === 'all') {
    const v = curVista(ref);
    return `<div class="allgrid">${ref.colores.map((c) => {
      const src = c.fotos?.[v];
      return `<figure data-act="pick-color" data-color="${c.id}">
        <div class="ph">${src ? `<img src="${esc(src)}" alt="${esc(ref.ref + ' ' + c.nombre)}" loading="lazy">` : 'Sin foto'}</div>
        <figcaption><span class="sw" style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${esc(c.hex)};box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)"></span>${esc(nomNum(c))}</figcaption>
      </figure>`;
    }).join('')}</div>`;
  }
  const color = findColor(ref, cid);
  const v = curVista(ref);
  const vistaLabel = VISTAS.find((x) => x[0] === v)[1];
  const src = color?.fotos?.[v];
  const stage = src
    ? `<div class="stage" data-drop data-color="${cid}" data-vista="${v}">
        <img src="${esc(src)}" alt="${esc(`${ref.ref} ${ref.nombre} · ${color.nombre} · ${vistaLabel}`)}" data-act="zoom">
        <span class="stage-label">${vistaLabel} · ${esc(nomNum(color))}</span>
        <div class="stage-tools">
          <button class="icon-btn" data-act="upload" data-color="${cid}" data-vista="${v}" title="Reemplazar foto">${ICON.up}</button>
          <button class="icon-btn" data-act="paste" data-color="${cid}" data-vista="${v}" title="Pegar imagen copiada (Ctrl+V)">${ICON.paste}</button>
          <button class="icon-btn" data-act="tono" data-color="${cid}" data-vista="${v}" title="Elegir el tono exacto del color (con zoom)">${ICON.tono}</button>
          <button class="icon-btn" data-act="fondo" data-color="${cid}" data-vista="${v}" title="Quitar o cambiar el fondo de la foto">${ICON.fondo}</button>
          <button class="icon-btn" data-act="download" data-color="${cid}" data-vista="${v}" title="Descargar foto">${ICON.down}</button>
          <button class="icon-btn" data-act="zoom" title="Ampliar">${ICON.zoom}</button>
          <button class="icon-btn" data-act="del-foto" data-color="${cid}" data-vista="${v}" title="Quitar foto">${ICON.trash}</button>
        </div>
      </div>`
    : `<div class="stage" data-drop data-color="${cid}" data-vista="${v}">
        <div class="placeholder" data-act="upload" data-color="${cid}" data-vista="${v}">
          ${ICON.up}<strong>Subir foto · ${vistaLabel}</strong><small>Haz clic, arrastra una imagen o pégala con Ctrl+V</small>
          <button type="button" class="btn ghost small paste-btn" data-act="paste" data-color="${cid}" data-vista="${v}">${ICON.paste} Pegar imagen</button>
        </div>
      </div>`;
  const views = `<div class="views">${VISTAS.map(([k, l]) => {
    const s = color?.fotos?.[k];
    return `<button class="view ${k === v ? 'on' : ''}" data-act="vista" data-vista="${k}">
      <div class="thumb">${s ? `<img src="${esc(s)}" alt="" loading="lazy">` : ICON.img}</div><span>${l}</span></button>`;
  }).join('')}</div>`;
  return stage + views;
}

function refHTML(ref) {
  const falta = faltantes(ref);
  const cid = curColor(ref);
  const color = cid !== 'all' ? findColor(ref, cid) : null;
  const chips = ref.colores.map((c) =>
    `<button class="chip ${c.id === cid ? 'on' : ''}" data-act="pick-color" data-color="${c.id}" title="Ver en ${esc(c.nombre)}">
       <span class="sw" style="background:${esc(c.hex)}"></span>${esc(c.nombre)}${c.numero ? ` <small class="cnum">${esc(c.numero)}</small>` : ''}${c.id === cid ? `<span class="edit" data-act="edit-color" data-color="${c.id}" title="Editar color">✎</span>` : ''}
     </button>`).join('');
  const notas = [...(ref.notas || [])].sort((a, b) => b.fecha.localeCompare(a.fecha));
  return `<article class="ref" data-id="${ref.id}">
    <div class="ref-media">${stageHTML(ref)}</div>
    <div class="ref-info">
      <div class="ref-top">
        <div class="ref-num">Referencia<b>${esc(ref.ref) || '—'}</b>${falta.length ? `<span class="incompleta" data-act="edit-ref" title="Completar con Editar">Incompleta · falta ${falta.join(', ')}</span>` : ''}</div>
        <span class="brand-tag ${esc(ref.marca)}">${esc(ref.marca)}</span>
      </div>
      <h3 class="ref-name">${esc(ref.nombre)}</h3>
      <dl class="specs">
        <dt>Galga</dt><dd>${esc(ref.galga)}</dd>
        <dt>Carta</dt><dd>${esc(ref.carta || '—')}</dd>
        <dt>Composición</dt><dd>${esc(ref.composicion || '—')}</dd>
        ${ref.complemento ? `<dt>Complemento</dt><dd class="comp">${esc(ref.complemento)}</dd>` : ''}
        <dt>Color</dt><dd>${cid === 'all' ? `Todos (${ref.colores.length})` : esc(color ? nomNum(color) : '—')}</dd>
      </dl>
      <div>
        <div class="label">Colores disponibles</div>
        <div class="colors">
          ${chips}
          ${ref.colores.length > 1 ? `<button class="chip all ${cid === 'all' ? 'on' : ''}" data-act="pick-color" data-color="all">Ver todos</button>` : ''}
          <button class="chip add" data-act="add-color">+ Color</button>
        </div>
      </div>
      <div class="muestras-box">
        <div class="label">Muestras de color${ref.carta ? ` · carta ${esc(cartaKey(ref.carta))}` : ''}</div>
        <div class="muestras">
          ${muestrasDe(ref).map((m) => `<button class="muestra" data-act="edit-muestra" data-m="${m.id}" title="${esc(etiquetaMuestra(m))}">
            <span class="mu-img" style="height:${Math.round(58 * muRatio(m))}px">${m.foto ? `<img src="${esc(m.foto)}" alt="" loading="lazy">` : ''}</span><span class="mu-lbl">${esc(m.nombre)}<b>${esc(m.numero)}</b></span></button>`).join('')}
          <button class="muestra add" data-act="add-muestra" title="Añadir muestra de color a la carta"><span class="mu-img">+</span><span class="mu-lbl">Muestra</span></button>
        </div>
      </div>
      <div class="muestras-box">
        <div class="label">Complementos</div>
        <div class="muestras">
          ${(ref.complementos || []).map((c) => `<button class="muestra comp-item" data-act="edit-comp" data-m="${c.id}" title="${esc(c.nombre || 'Complemento')}">
            <span class="mu-img">${c.foto ? `<img src="${esc(c.foto)}" alt="" loading="lazy">` : ''}</span><span class="mu-lbl">${esc(c.nombre)}</span></button>`).join('')}
          <button class="muestra comp-item add" data-act="add-comp" title="Añadir complemento a esta referencia"><span class="mu-img">+</span><span class="mu-lbl">Complemento</span></button>
        </div>
      </div>
      <div class="ref-actions">
        ${cid !== 'all' ? `<button class="btn ghost small" data-act="download-all">${ICON.down} Descargar fotos</button>` : ''}
        <button class="btn ghost small" data-act="print">${ICON.print} Imprimir A4</button>
        <button class="btn ghost small" data-act="edit-ref">${ICON.edit} Editar</button>
        <button class="btn danger ghost small" data-act="del-ref">${ICON.trash} Eliminar</button>
      </div>
    </div>
    <aside class="ref-notes">
      <div class="notes-head"><h4>Notas</h4><span>${notas.length} ${notas.length === 1 ? 'nota' : 'notas'}</span></div>
      <div class="note-input">
        <textarea data-note-input placeholder="Escribe una nota para la ref. ${esc(ref.ref)}…">${esc(ui.drafts[ref.id] || '')}</textarea>
        <div class="row"><button class="btn primary small" data-act="add-note">Guardar nota</button></div>
      </div>
      ${notas.length ? `<ul class="notes-list">${notas.map((n) => `
        <li class="note"><p>${esc(n.texto)}</p><time datetime="${esc(n.fecha)}">${fmtFecha(n.fecha)}</time>
          <button class="del" data-act="del-note" data-note="${n.id}" title="Borrar nota" aria-label="Borrar nota">×</button></li>`).join('')}</ul>`
        : '<p class="notes-empty">Aún no hay notas.</p>'}
    </aside>
  </article>`;
}

function render() {
  if (!state) return;
  renderTabs();
  if (ui.galga !== 'todas' && !galgasVisibles().includes(ui.galga)) ui.galga = 'todas';
  const galgas = ui.galga === 'todas' ? galgasVisibles() : [ui.galga];
  const html = galgas.map((g) => {
    const refs = state.refs.filter((r) => galgaDe(r) === g && refMatches(r)).sort(ordenRef);
    const body = refs.length ? refs.map(refHTML).join('')
      : `<div class="empty">${ui.q || ui.marca !== 'todas' ? 'Sin resultados en esta galga.' : 'Todavía no hay referencias en galga ' + g + '.'}
         ${ui.q ? '' : `<br><button class="btn ghost small" data-act="add-ref" data-galga="${g}">+ Agregar referencia</button>`}</div>`;
    return `<section class="galga-section${refs.length ? "" : " vacia"}" id="galga-${g}">
      <div class="galga-head"><h3>${g === 'S/G' ? 'Sin galga' : `Galga <em>${esc(g)}</em>`}</h3><span>${refs.length} ${refs.length === 1 ? 'referencia' : 'referencias'}</span></div>
      ${body}</section>`;
  }).join('');
  // conservar foco/cursor de un textarea de notas al re-renderizar
  const act = document.activeElement;
  const focusId = act?.matches?.('[data-note-input]') ? act.closest('.ref')?.dataset.id : null;
  const caret = focusId ? act.selectionStart : 0;
  $('#catalog').innerHTML = html;
  if (focusId) { const ta = $(`.ref[data-id="${focusId}"] [data-note-input]`); if (ta) { ta.focus(); ta.setSelectionRange(caret, caret); } }
  renderPapelera();
  const b = $('#syncBadge');
  b.className = 'sync-badge ' + MODE;
  b.innerHTML = MODE === 'nube' ? '<span>Guardado en la nube</span>' : '<span>Guardado en este dispositivo</span>';
  b.title = MODE === 'nube' ? 'Los cambios se comparten con todos los que entran al muestrario.' : 'Los cambios se guardan sólo en este navegador.';
}

/* ---------------- Fotos ---------------- */
async function prepararImagen(file) {
  try {
    const bmp = await createImageBitmap(file);
    const max = 2000;
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise((res) => c.toBlob(res, 'image/jpeg', 0.88));
  } catch {
    if (file.size > 5.5 * 1024 * 1024) throw new Error('Formato no compatible o imagen demasiado grande');
    return file;
  }
}

async function subirFoto(file, refId, colorId, vista) {
  if (!file || !file.type.startsWith('image/')) { toast('Selecciona un archivo de imagen', true); return; }
  const stage = $(`.ref[data-id="${refId}"] .stage`);
  stage?.classList.add('uploading');
  try {
    const blob = await prepararImagen(file);
    const url = await Store.uploadFoto(blob);
    await mutate((s) => {
      const r = s.refs.find((x) => x.id === refId); const c = r && findColor(r, colorId);
      if (c) {
        c.fotos = c.fotos || {};
        if (c.fotos[vista]) aPapelera(s, { tipo: 'foto', refId: r.id, ref: r.ref, colorId: c.id, color: c.nombre, vista, url: c.fotos[vista] });
        c.fotos[vista] = url;
      }
    }, 'Foto guardada');
  } catch (e) {
    console.error(e); toast(e.message || 'No se pudo subir la foto', true);
  } finally { stage?.classList.remove('uploading'); }
}

const slug = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
async function descargar(url, nombre) {
  try {
    const r = await fetch(url); const b = await r.blob();
    const ext = ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' })[b.type] || 'jpg';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = `${nombre}.${ext}`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  } catch { toast('No se pudo descargar', true); }
}
const nombreArchivo = (ref, color, vista) => `${ref.ref}_${slug(ref.nombre)}_${slug(color.nombre)}_${vista}`;

let uploadTarget = null;
$('#fileInput').addEventListener('change', (e) => {
  const f = e.target.files[0]; e.target.value = '';
  if (f && uploadTarget) subirFoto(f, ...uploadTarget);
});

/* ---------------- Impresión A4 con previsualización ---------------- */
// Medidas en mm. A4 = 210 × 297. Márgenes de 12 mm.
const A4 = { w: 210, h: 297, m: 12 };
const TAMANOS = [[10, '10 %'], [25, '25 %'], [50, '50 %'], [75, '75 %'], [100, 'Hoja completa']];
const POS_V = [['flex-start', 'Arriba'], ['center', 'Centro'], ['flex-end', 'Abajo']];
const POS_H = [['flex-start', 'Izquierda'], ['center', 'Centro'], ['flex-end', 'Derecha']];
const prDefault = { prenda: true, tam: 10, v: 'flex-start', h: 'flex-start', comp: true, mu: { on: true, pos: 'derecha', tam: 24, disp: 'cuadricula', lbl: true }, cp: { on: false, modo: 'junto', pos: 'abajo', h: 'flex-end', v: 'flex-end', disp: 'columna', tam: 40, alto: 0, lbl: true }, co: { on: false, modo: 'trozo', forma: 'cuadrado', tam: 20, crops: {} }, tit: { on: false, tam: 7, txt: {} } };
let pr = (() => { try { const g = JSON.parse(localStorage.getItem('tz-print') || '{}'); return { ...prDefault, ...g, mu: { ...prDefault.mu, ...(g.mu || {}) }, cp: { ...prDefault.cp, ...(g.cp || {}) }, co: { ...prDefault.co, ...(g.co || {}), crops: { ...(g.co?.crops || {}) } }, tit: { ...prDefault.tit, ...(g.tit || {}), txt: { ...(g.tit?.txt || {}) } } }; } catch { return { ...prDefault, mu: { ...prDefault.mu }, cp: { ...prDefault.cp }, co: { ...prDefault.co, crops: {} }, tit: { ...prDefault.tit, txt: {} } }; } })();
const MU_POS = [['derecha', 'Derecha'], ['izquierda', 'Izquierda'], ['abajo', 'Abajo'], ['arriba', 'Arriba']];
const MU_TAM = [[16, 'Pequeña'], [24, 'Mediana'], [34, 'Grande'], [48, 'Muy grande'], ['fill', 'Toda la hoja']];
const CO_TAM = [[12, 'Pequeño'], [20, 'Mediano'], [30, 'Grande'], [42, 'Muy grande']];
const CO_FORMA = [['cuadrado', 'Cuadrado'], ['rectangulo', 'Rectángulo']];
const CP_TAM = [[25, 'Pequeño'], [40, 'Mediano'], [60, 'Grande'], [85, 'Muy grande']];
const cpRatio = {}; // alto/ancho de cada foto de complemento (se mide al cargar)
const MU_DISP = [['cuadricula', 'Cuadrícula'], ['columna', 'Columna'], ['fila', 'Fila']];
// Mide texto en mm (misma fuente que la hoja) para que los nombres no se amontonen.
const medidor = document.createElement('canvas').getContext('2d');
function anchoTexto(txt, fs, peso = 500, espaciado = 0.08) {
  medidor.font = `${peso} ${fs * 10}px Jost, ${getComputedStyle(document.body).getPropertyValue('--sans') || 'sans-serif'}`;
  return medidor.measureText(txt).width / 10 + fs * espaciado * Math.max(0, [...txt].length - 1);
}
const TIT_TAM = [[5, 'Pequeño'], [7, 'Mediano'], [10, 'Grande'], [14, 'Muy grande']];
// Texto que se pone sobre los colores: por defecto la carta de la referencia; se puede editar (queda guardado por referencia).
function prTitulo() {
  const ref = findRef(prCtx.ref); if (!ref) return '';
  const c = cartaKey(ref.carta), d = c ? `CARTA ${c}` : '';
  const t = pr.tit.txt?.[ref.id]; return String(t == null ? d : t).trim().toUpperCase();
}
const MU_TXT = [['todo', 'Nombre y número'], ['numero', 'Solo número'], ['no', 'Sin texto']];
const muTexto = () => pr.mu.txt || (pr.mu.lbl === false ? 'no' : 'todo');
// Decide tamaño de letra y si el nombre va en una o dos líneas (nombre / número) según el ancho de la muestra.
function etiquetasMuestras(ms, sw, gs) {
  const modo = muTexto();
  if (modo === 'no' || !ms.length) return { fs: 0, lh: 0, alto: 0, lineas: ms.map(() => []) };
  const maxW = sw + gs * 0.75;
  const g = pr.mu.fill ? 1.8 : 1;
  let fs = Math.min((modo === 'numero' ? 8 : 6.5) * g, Math.max(2.6, sw * (modo === 'numero' ? 0.2 : 0.15)));
  const una = ms.map((m) => [modo === 'numero' ? String(m.numero || '') : etiquetaMuestra(m)].filter(Boolean));
  const dos = ms.map((m) => [String(m.nombre || '').toUpperCase(), String(m.numero || '')].filter(Boolean));
  const ancho = (ls) => Math.max(...ls.flat().map((t) => anchoTexto(t, fs)));
  let lineas = ancho(una) <= maxW ? una : dos;
  const w = ancho(lineas);
  if (w > maxW) fs = Math.max(2, fs * maxW / w);
  const nl = Math.max(...lineas.map((l) => l.length));
  const lh = fs * 1.2;
  return { fs, lh, alto: fs * 0.45 + nl * lh, lineas };
}
const prCtx = { ref: null, colorId: null, ratio: 0.75, src: null, excl: new Set(), exclC: new Set(), exclCo: new Set(), ids: new Set() };

// Tipografía proporcional al ancho de la foto (mm): legible en pequeño, sin exagerar en grande.
function prComplemento() {
  const ref = prCtx.ref && findRef(prCtx.ref);
  return pr.comp !== false && ref?.complemento ? ref.complemento : '';
}
function prTipo(w) {
  const fs = Math.min(11, Math.max(4.6, w * 0.075)); // 4,6 mm ≈ 13 pt · 11 mm ≈ 31 pt
  const lh = fs * 1.2, gap = fs * 0.45;
  const fsC = fs * 0.72, lhC = fsC * 1.25, comp = prComplemento();
  return { fs, lh, gap, fsC, lhC, comp, texto: 2 * lh + 2 * gap + (comp ? lhC + gap * 0.3 : 0) };
}

// Recorta el fondo sobrante alrededor de la prenda para que el texto quede pegado a ella.
async function recortarFondo(src) {
  const im = await cargarImg(src);
  const W = im.naturalWidth, H = im.naturalHeight;
  try {
    const k = Math.min(1, 600 / Math.max(W, H));
    const cw = Math.max(1, Math.round(W * k)), ch = Math.max(1, Math.round(H * k));
    const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(im, 0, 0, cw, ch);
    const d = ctx.getImageData(0, 0, cw, ch).data;
    const px = (x, y) => { const i = (y * cw + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
    const esq = [px(0, 0), px(cw - 1, 0), px(0, ch - 1), px(cw - 1, ch - 1)];
    const transp = [[0, 0], [cw - 1, 0], [0, ch - 1], [cw - 1, ch - 1]].every(([x, y]) => d[(y * cw + x) * 4 + 3] < 10);
    const bg = [0, 1, 2].map((j) => esq.reduce((a, e) => a + e[j], 0) / 4);
    const tol = 22;
    let x0 = cw, y0 = ch, x1 = -1, y1 = -1;
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      const i = (y * cw + x) * 4;
      if (transp ? d[i + 3] > 10 : Math.abs(d[i] - bg[0]) > tol || Math.abs(d[i + 1] - bg[1]) > tol || Math.abs(d[i + 2] - bg[2]) > tol) {
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    }
    if (x1 < 0) return { url: src, ratio: W / H };
    const pad = Math.round(Math.max(x1 - x0, y1 - y0) * 0.015);
    x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(cw - 1, x1 + pad); y1 = Math.min(ch - 1, y1 + pad);
    const sx = Math.floor(x0 / k), sy = Math.floor(y0 / k);
    const sw = Math.min(W - sx, Math.ceil((x1 - x0 + 1) / k)), sh = Math.min(H - sy, Math.ceil((y1 - y0 + 1) / k));
    if (sw > W * 0.97 && sh > H * 0.97) return { url: src, ratio: W / H };
    const out = document.createElement('canvas'); out.width = sw; out.height = sh;
    const o = out.getContext('2d'); o.fillStyle = '#fff'; o.fillRect(0, 0, sw, sh);
    o.drawImage(im, sx, sy, sw, sh, 0, 0, sw, sh);
    // Lleva el fondo gris claro de la foto a blanco puro (ajuste de niveles suave) para que no se vea un recuadro.
    if (bg.every((v) => v > 200 && v < 255)) {
      const f = bg.map((v) => 255 / v);
      const img = o.getImageData(0, 0, sw, sh); const p = img.data;
      for (let i = 0; i < p.length; i += 4) { p[i] = Math.min(255, p[i] * f[0]); p[i + 1] = Math.min(255, p[i + 1] * f[1]); p[i + 2] = Math.min(255, p[i + 2] * f[2]); }
      o.putImageData(img, 0, 0);
    }
    const blob = await new Promise((r) => out.toBlob(r, 'image/png'));
    return { url: URL.createObjectURL(blob), ratio: sw / sh };
  } catch { return { url: src, ratio: W / H }; }
}

function prColores(ref) { return ref.colores.filter((c) => c.fotos?.frente); }

// Calcula el tamaño de la foto (mm) para ocupar "tam" % de la hoja, sin salirse del área útil.
function prMedidas() {
  const r = prCtx.ratio || 0.75;
  const maxW = A4.w - 2 * A4.m;
  let w, h, texto = prTipo(70).texto;
  for (let i = 0; i < 3; i++) {             // el texto depende del ancho: se ajusta en 3 pasadas
    const maxH = A4.h - 2 * A4.m - texto;
    if (pr.tam >= 100) { w = maxW; h = w / r; if (h > maxH) { h = maxH; w = h * r; } }
    else {
      const area = (pr.tam / 100) * A4.w * A4.h;
      w = Math.sqrt(area * r); h = w / r;
      const k = Math.min(1, maxW / w, maxH / h); w *= k; h *= k;
    }
    texto = prTipo(w).texto;
  }
  return { w: +w.toFixed(1), h: +h.toFixed(1) };
}

function prComps() {
  const ref = findRef(prCtx.ref);
  if (!ref || !pr.cp.on) return [];
  return (ref.complementos || []).filter((c) => c.foto && !prCtx.exclC.has(c.id));
}
/* Trozo de la foto de la prenda para usarlo como muestra de color */
const coCache = new Map(), coProm = new Map();
const coFoto = (c) => c.fotos?.frente || c.fotos?.espalda || c.fotos?.detalle || null;
const coCrop = (c) => ({ x: 0.5, y: 0.45, s: 0.25, ...(pr.co.crops?.[c.id] || {}) });
const coAsp = () => (pr.co.forma === 'rectangulo' ? 1.5 : 1);
function coRect(cr, W, H) {
  const asp = coAsp(); const w = Math.min(cr.s * W, H / asp), h = w * asp;
  return { x: Math.min(W - w, Math.max(0, cr.x * W - w / 2)), y: Math.min(H - h, Math.max(0, cr.y * H - h / 2)), w, h };
}
const coKey = (c) => { const cr = coCrop(c); return [coFoto(c), cr.x.toFixed(3), cr.y.toFixed(3), cr.s.toFixed(3), pr.co.forma].join('|'); };
function coGen(c) {
  const k = coKey(c), foto = coFoto(c);
  if (!foto) return Promise.resolve(null);
  if (coCache.has(k)) return Promise.resolve(coCache.get(k));
  if (!coProm.has(k)) coProm.set(k, (async () => {
    const im = await cargarImg(foto); const r = coRect(coCrop(c), im.naturalWidth, im.naturalHeight);
    const ow = Math.min(420, Math.round(r.w)), oh = Math.round(ow * coAsp());
    const cv = document.createElement('canvas'); cv.width = ow; cv.height = oh;
    const x = cv.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, r.x, r.y, r.w, r.h, 0, 0, ow, oh);
    const url = cv.toDataURL('image/jpeg', 0.93); coCache.set(k, url); return url;
  })().catch(() => null).finally(() => { coProm.delete(k); if ($('#printDialog').open) prRender(); }));
  return coProm.get(k);
}
const coUrl = (c) => { const u = coCache.get(coKey(c)); if (!u) coGen(c); return u || null; };
async function prAsegurarRecortes() {
  const ref = findRef(prCtx.ref); if (!ref || !pr.co.on || pr.co.modo !== 'trozo') return;
  await Promise.all(ref.colores.filter((c) => !prCtx.exclCo.has(c.id)).map(coGen));
}
function prMuestras() {
  const ref = findRef(prCtx.ref);
  if (!ref) return [];
  const mu = pr.mu.on ? muestrasDe(ref).filter((m) => m.foto && !prCtx.excl.has(m.id)) : [];
  // Colores ya creados en la prenda, sumados como cuadro de color liso.
  const co = pr.co.on ? ref.colores.filter((c) => !prCtx.exclCo.has(c.id)).map((c) => ({ id: c.id, nombre: c.nombre, hex: c.hex, numero: c.numero || '', src: pr.co.modo === 'trozo' && coFoto(c) ? coUrl(c) : null })) : [];
  return [...mu, ...co];
}

// Composición completa de la hoja en mm: prenda (marca, foto, modelo) + muestras de color.
// La usan por igual la vista previa, la impresión y la descarga.
function prLayout() {
  const area0 = { x: A4.m, y: A4.m, w: A4.w - 2 * A4.m, h: A4.h - 2 * A4.m };
  const area = { ...area0 };
  // Bloque de complementos (fotos): se coloca a un lado de todo el conjunto (prenda + muestras).
  const cps = prComps(), cpos = pr.cp.pos, CG = 7;
  const cJunto = pr.cp.modo !== 'hoja';                       // junto a la prenda, o libre en la hoja
  const cLado = cJunto ? (cpos === 'derecha' || cpos === 'izquierda') : pr.cp.disp !== 'fila'; // true = apilados en columna
  let cpw = Math.max(10, +pr.cp.tam || 40), cw = 0, ch = 0, cfs = 0, cgap = 4, cItems = [];
  const cpw0 = cpw, cph0 = +pr.cp.alto || 0;
  const calcC = () => {
    cfs = Math.min(5, Math.max(2.6, cpw * 0.09));
    const lb = (c) => (pr.cp.lbl && c.nombre ? cfs * 1.8 : 0);
    cItems = cps.map((c) => ({ c, h: cph0 ? cph0 * cpw / cpw0 : cpw * Math.min(2.5, Math.max(0.3, cpRatio[c.foto] || 1)), lb: lb(c) }));
    if (!cItems.length) { cw = ch = 0; return; }
    if (cLado) { cw = cpw; ch = cItems.reduce((a, i) => a + i.h + i.lb, 0) + cgap * (cItems.length - 1); }
    else { cw = cpw * cItems.length + cgap * (cItems.length - 1); ch = Math.max(...cItems.map((i) => i.h + i.lb)); }
  };
  calcC();
  const limW = !cJunto ? area0.w : cLado ? area0.w * 0.45 : area0.w, limH = !cJunto ? area0.h : cLado ? area0.h : area0.h * 0.45;
  for (let i = 0; i < 5 && cps.length && (cw > limW || ch > limH); i++) { cpw *= Math.min(limW / cw, limH / ch) * 0.97; calcC(); }
  if (cps.length && cJunto) { if (cLado) area.w -= CG + cw; else area.h -= CG + ch; }
  const ms = prMuestras();
  const solo = pr.prenda === false;                 // hoja solo con colores/muestras, sin la prenda
  let { w, h } = prMedidas();
  const ratio = w / h;
  if (solo) { w = 0; h = 0; }
  const pos = pr.mu.pos, lado = pos === 'derecha' || pos === 'izquierda';
  const GAP = solo ? 0 : 7;
  let sw = Math.max(8, +pr.mu.tam || 24), sh, gs, cellH, et, gw = 0, gh = 0, filas = 1, cols = 1;
  const n = ms.length;
  const hayMu = ms.some((m) => !m.hex), hayCo = ms.some((m) => m.hex), sw0 = sw;
  let cwd = 0, chd = 0, cellW = sw, forceCols = 0;
  const lim = { w: area.w, h: area.h };
  // Título centrado arriba de los colores (p. ej. la carta)
  const titTxt = pr.tit.on && n ? prTitulo() : '';
  let tfs = Math.max(2.5, +pr.tit.tam || 7), tw = 0, tH = 0;
  if (titTxt) { tw = anchoTexto(titTxt, tfs, 600, 0.2); if (tw > area.w) { tfs *= area.w / tw; tw = area.w; } tH = tfs * 1.3 + tfs * 0.7; }
  let cx0 = 0;
  const calc = () => {
    sh = sw * 1.5;
    cwd = pr.mu.fill ? sw : (+pr.co.tam || 20) * sw / sw0; chd = pr.co.forma === 'rectangulo' ? cwd * 1.5 : cwd;
    cellW = Math.max(hayMu ? sw : 0, hayCo ? cwd : 0) || sw;
    const muH = Math.max(0, ...ms.filter((m) => !m.hex).map((m) => sw * muRatio(m)));
    const imgH = Math.max(hayMu ? muH : 0, hayCo ? chd : 0) || sh;
    gs = Math.max(3, cellW * 0.18);
    et = etiquetasMuestras(ms, cellW, gs);
    cellH = imgH + et.alto;
    if (!n) { gw = gh = 0; return; }
    const maxCols = Math.max(1, Math.floor((lim.w + gs) / (cellW + gs)));
    const maxFilas = Math.max(1, Math.floor((lim.h + gs) / (cellH + gs)));
    const disp = pr.mu.disp || 'cuadricula';
    if (disp === 'columna') { filas = Math.min(n, maxFilas); cols = Math.ceil(n / filas); }
    else if (disp === 'fila') { cols = Math.min(n, maxCols); filas = Math.ceil(n / cols); }
    else { cols = forceCols ? Math.min(forceCols, maxCols) : Math.min(maxCols, Math.ceil(Math.sqrt(n))); filas = Math.ceil(n / cols); }
    const gwc = cols * cellW + (cols - 1) * gs; gw = Math.max(gwc, tw); cx0 = (gw - gwc) / 2; gh = filas * cellH + (filas - 1) * gs + tH;
  };
  calc();
  // «Toda la hoja»: se busca el tamaño más grande con el que las muestras caben en el espacio libre.
  if (pr.mu.fill && n) {
    const t0 = solo ? { texto: 0 } : prTipo(w);
    lim.w = lado ? area.w - w - GAP : area.w; lim.h = lado ? area.h : area.h - (t0.texto + h) - GAP;
    lim.w = Math.max(20, lim.w); lim.h = Math.max(20, lim.h);
    const buscar = () => { let lo = 6, hi = 260; for (let i = 0; i < 26; i++) { sw = (lo + hi) / 2; calc(); (gw <= lim.w + 0.01 && gh <= lim.h + 0.01) ? (lo = sw) : (hi = sw); } sw = lo; calc(); return lo; };
    if ((pr.mu.disp || 'cuadricula') === 'cuadricula') {
      let mejor = 0, mc = 1;
      for (let c = 1; c <= n; c++) { forceCols = c; const v = buscar(); if (v > mejor + 0.01) { mejor = v; mc = c; } }
      forceCols = mc;
    }
    buscar();
  }
  for (let i = 0; i < 5 && ms.length && (gw > area.w || gh > area.h); i++) { sw *= Math.min(area.w / gw, area.h / gh) * 0.97; calc(); }
  const extraW = ms.length && lado ? GAP + gw : 0, extraH = ms.length && !lado ? GAP + gh : 0;
  let t = solo ? { ...prTipo(60), texto: 0, comp: '' } : prTipo(w);
  for (let i = 0; i < 4 && !solo; i++) {           // si no cabe todo, se reduce la prenda (las muestras mantienen su tamaño)
    const k = Math.min(1, (area.w - extraW) / w, (area.h - extraH - t.texto) / h);
    if (k >= 0.999) break;
    w *= k; h = w / ratio; t = prTipo(w);
  }
  const Hg = t.texto + h;
  const W = lado ? w + extraW : Math.max(w, gw);
  const H = lado ? Math.max(Hg, gh) : Hg + extraH;
  const off = (v, libre) => (v === 'center' ? libre / 2 : v === 'flex-end' ? libre : 0);
  const cj = cps.length && cJunto;
  const TW = !cj ? W : cLado ? W + CG + cw : Math.max(W, cw);
  const TH = !cj ? H : cLado ? Math.max(H, ch) : H + CG + ch;
  const X0 = area0.x + off(pr.h, area0.w - TW), Y0 = area0.y + off(pr.v, area0.h - TH);
  let X = X0, Y = Y0, kx = 0, ky = 0;
  if (cps.length && !cJunto) { kx = area0.x + off(pr.cp.h, area0.w - cw); ky = area0.y + off(pr.cp.v, area0.h - ch); }
  if (cj) {
    if (cLado) {
      Y = Y0 + (TH - H) / 2; ky = Y0 + (TH - ch) / 2;
      if (cpos === 'derecha') { X = X0; kx = X0 + W + CG; } else { kx = X0; X = X0 + cw + CG; }
    } else {
      X = X0 + (TW - W) / 2; kx = X0 + (TW - cw) / 2;
      if (cpos === 'abajo') { Y = Y0; ky = Y0 + H + CG; } else { ky = Y0; Y = Y0 + ch + CG; }
    }
  }
  let gx, gy, mx, my;
  if (lado) {
    gy = Y + (H - Hg) / 2; my = Y + (H - gh) / 2;
    if (pos === 'derecha') { gx = X; mx = X + w + GAP; } else { mx = X; gx = X + gw + GAP; }
  } else {
    gx = X + (W - w) / 2; mx = X + (W - gw) / 2;
    if (pos === 'abajo') { gy = Y; my = Y + Hg + GAP; } else { my = Y; gy = Y + gh + GAP; }
  }
  // En orden: de izquierda a derecha y de arriba abajo (en «Columna», de arriba abajo).
  const porColumna = (pr.mu.disp || 'cuadricula') === 'columna';
  const celdas = ms.map((m, i) => {
    const c = porColumna ? Math.floor(i / filas) : i % cols;
    const f = porColumna ? i % filas : Math.floor(i / cols);
    const iw = m.hex ? cwd : sw, ih = m.hex ? chd : sw * muRatio(m);
    const x = mx + cx0 + c * (cellW + gs) + (cellW - iw) / 2;
    const y = my + tH + f * (cellH + gs);
    return { x, y, w: iw, h: ih, fs: et.fs, lh: et.lh, lblY: y + ih + et.fs * 0.45, lineas: et.lineas[i], src: m.hex ? m.src : m.foto, hex: m.hex };
  });
  let acc = 0;
  const comps = cItems.map((it, i) => {
    const x = cLado ? kx : kx + i * (cpw + cgap), y = cLado ? ky + acc : ky;
    acc += it.h + it.lb + cgap;
    return { x, y, w: cpw, h: it.h, fs: cfs, lblY: y + it.h + cfs * 0.45, lh: cfs * 1.2, nombre: it.lb ? String(it.c.nombre).toUpperCase() : '', src: it.c.foto };
  });
  return { g: { x: gx, y: gy, w, h, t }, celdas, comps, sw, cpw, cwd, cph: comps[0]?.h || 0, solo, tit: titTxt ? { txt: titTxt, x: mx, y: my, w: gw, fs: tfs } : null };
}

function hojaHTML() {
  const ref = findRef(prCtx.ref); const c = ref && findColor(ref, prCtx.colorId); if (!c) return '';
  const { g, celdas, comps, solo, tit } = prLayout(); const t = g.t;
  const mm = (v) => v.toFixed(2) + 'mm';
  const txt = (x, y, w, fs, lh) => `left:${mm(x)};top:${mm(y)};width:${mm(w)};font-size:${mm(fs)};line-height:${mm(lh)}`;
 const prenda = solo ? '' : `
    <div class="ps-txt ps-marca" style="${txt(g.x - 30, g.y, g.w + 60, t.fs, t.lh)}">${esc(ref.marca)}</div>
    <img class="ps-img" style="left:${mm(g.x)};top:${mm(g.y + t.lh + t.gap)};width:${mm(g.w)};height:${mm(g.h)}" src="${esc(prCtx.src || c.fotos.frente)}" alt="${esc(ref.ref)}">
    <div class="ps-txt ps-modelo" style="${txt(g.x - 30, g.y + t.lh + t.gap + g.h + t.gap, g.w + 60, t.fs, t.lh)}">${esc(ref.ref)}</div>
    ${t.comp ? `<div class="ps-txt ps-comp" style="${txt(g.x - 30, g.y + 2 * t.lh + 2 * t.gap + g.h + t.gap * 0.3, g.w + 60, t.fsC, t.lhC)}">+ ${esc(t.comp)}</div>` : ''}`;
  return `<div class="ps-page ps-abs">${prenda}
    ${tit ? `<div class="ps-txt ps-tit" style="${txt(tit.x - 20, tit.y, tit.w + 40, tit.fs, tit.fs * 1.3)}">${esc(tit.txt)}</div>` : ''}
    ${celdas.map((m) => `${m.hex && !m.src ? `<div class="ps-mu ps-co" style="left:${mm(m.x)};top:${mm(m.y)};width:${mm(m.w)};height:${mm(m.h)};background:${esc(m.hex)}"></div>` : `<img class="ps-mu" style="left:${mm(m.x)};top:${mm(m.y)};width:${mm(m.w)};height:${mm(m.h)}" src="${esc(m.src)}" alt="">`}
      ${m.lineas.length ? `<div class="ps-txt ps-mu-lbl" style="${txt(m.x - 15, m.lblY, m.w + 30, m.fs, m.lh)}">${m.lineas.map(esc).join('<br>')}</div>` : ''}`).join('')}
    ${comps.map((m) => `<img class="ps-mu ps-cp" style="left:${mm(m.x)};top:${mm(m.y)};width:${mm(m.w)};height:${mm(m.h)}" src="${esc(m.src)}" alt="">
      ${m.nombre ? `<div class="ps-txt ps-mu-lbl" style="${txt(m.x - 15, m.lblY, m.w + 30, m.fs, m.lh)}">${esc(m.nombre)}</div>` : ''}`).join('')}
  </div>`;
}

async function prCargarRatiosC() {
  const ref = findRef(prCtx.ref); if (!ref) return;
  const faltan = (ref.complementos || []).filter((c) => c.foto && !cpRatio[c.foto]);
  if (!faltan.length) return;
  await Promise.all(faltan.map(async (c) => { try { const im = await cargarImg(c.foto); cpRatio[c.foto] = im.naturalHeight / im.naturalWidth; } catch { cpRatio[c.foto] = 1; } }));
  if ($('#printDialog').open) prRender();
}
function prRender() {
  prCargarRatiosC();
  const ref = findRef(prCtx.ref);
  const prev = $('#printPreview');
  prev.innerHTML = hojaHTML();
  // escala la hoja (en mm) para que quepa en el recuadro de previsualización
  const pxPorMm = 96 / 25.4;
  const caja = $('#printPreviewBox');
  const k = Math.min((caja.clientWidth - 48) / (A4.w * pxPorMm), (caja.clientHeight - 48) / (A4.h * pxPorMm));
  prev.style.transform = `scale(${k})`;
  prev.style.width = A4.w + 'mm'; prev.style.height = A4.h + 'mm';
  caja.style.setProperty('--pw', A4.w * pxPorMm * k + 'px');
  caja.style.setProperty('--ph', A4.h * pxPorMm * k + 'px');
  const L = prLayout();
  $('#prTitWrap').hidden = !(L.celdas.length || pr.tit.on);
  $('#prTitOn').checked = !!pr.tit.on; $('#prTitOpts').hidden = !pr.tit.on;
  $('#prTitTam').innerHTML = TIT_TAM.map(([v, l]) => `<button type="button" data-tt="${v}" class="${+pr.tit.tam === v ? 'on' : ''}">${l}</button>`).join('');
  if (document.activeElement !== $('#prTitTxt')) $('#prTitTxt').value = prTitulo();
  $('#prTitTxt').placeholder = ref.carta ? `CARTA ${cartaKey(ref.carta)}` : 'Escribe el título';
  $('#prPrenda').checked = pr.prenda !== false;
  $('#prInfo').textContent = L.solo ? (L.celdas.length || L.comps.length ? 'Solo colores: la prenda no se imprime.' : 'Activa «Incluir muestras» o «Sumar colores de la prenda» para que haya algo en la hoja.') : `Foto: ${Math.round(L.g.w)} × ${Math.round(L.g.h)} mm`;
  $('#prCompWrap').hidden = !ref.complemento;
  $('#prComp').checked = pr.comp !== false;
  $('#prCompTxt').textContent = ref.complemento || '';
  const todas = muestrasDe(ref).filter((m) => m.foto);
  $('#prMuHead').hidden = !todas.length;
  $('#prMuList').hidden = !todas.length;
  $('#prCoOpts').hidden = !pr.co.on;
  $('#prCoOn').checked = !!pr.co.on;
  $('#prCoList').innerHTML = ref.colores.map((c) => `<button type="button" data-co="${c.id}" class="${prCtx.exclCo.has(c.id) ? '' : 'on'}"><span class="sw" style="background:${esc(c.hex)}"></span>${esc(c.nombre)}${c.numero ? ' ' + esc(c.numero) : ''}</button>`).join('');
  $('#prCoModo').innerHTML = [['trozo', 'Trozo de la prenda'], ['liso', 'Color liso']].map(([v, l]) => `<button type="button" data-comodo="${v}" class="${pr.co.modo === v ? 'on' : ''}">${l}</button>`).join('');
  prPickSync(ref);
  $('#prCoForma').innerHTML = CO_FORMA.map(([v, l]) => `<button type="button" data-coforma="${v}" class="${pr.co.forma === v ? 'on' : ''}">${l}</button>`).join('');
  $('#prCoTam').innerHTML = CO_TAM.map(([v, l]) => `<button type="button" data-cotam="${v}" class="${+pr.co.tam === v ? 'on' : ''}">${l}</button>`).join('');
  $('#prCoRange').value = pr.co.tam;
  $('#prCoVal').textContent = `${Math.round(L.cwd)} × ${Math.round(L.cwd * (pr.co.forma === 'rectangulo' ? 1.5 : 1))} mm`;
  $('#prMuOpts').hidden = !((todas.length && pr.mu.on) || pr.co.on);
  if (todas.length || pr.co.on) {
    $('#prMuOn').checked = !!pr.mu.on;
    $('#prMuCarta').textContent = `carta ${cartaKey(ref.carta)}`;
    $('#prMuList').innerHTML = todas.map((m) => `<button type="button" data-mu="${m.id}" class="${prCtx.excl.has(m.id) ? '' : 'on'}"><img src="${esc(m.foto)}" alt="">${esc(etiquetaMuestra(m))}</button>`).join('');
    $('#prMuPos').innerHTML = MU_POS.map(([v, l]) => `<button type="button" data-mupos="${v}" class="${pr.mu.pos === v ? 'on' : ''}">${l}</button>`).join('');
    $('#prMuTam').innerHTML = MU_TAM.map(([v, l]) => `<button type="button" data-mutam="${v}" class="${v === 'fill' ? (pr.mu.fill ? 'on' : '') : (!pr.mu.fill && +pr.mu.tam === v ? 'on' : '')}">${l}</button>`).join('');
    $('#prMuDisp').innerHTML = MU_DISP.map(([v, l]) => `<button type="button" data-mudisp="${v}" class="${(pr.mu.disp || 'cuadricula') === v ? 'on' : ''}">${l}</button>`).join('');
    $('#prMuTxt').innerHTML = MU_TXT.map(([v, l]) => `<button type="button" data-mutxt="${v}" class="${muTexto() === v ? 'on' : ''}">${l}</button>`).join('');
    $('#prMuRange').value = pr.mu.tam;
    $('#prMuVal').textContent = `${Math.round(L.sw)} × ${Math.round(L.sw * 1.5)} mm`;
  }
  const cpAll = (ref.complementos || []).filter((c) => c.foto);
  $('#prCpWrap').hidden = !cpAll.length;
  if (cpAll.length) {
    $('#prCpOn').checked = !!pr.cp.on;
    $('#prCpOpts').hidden = !pr.cp.on;
    $('#prCpList').innerHTML = cpAll.map((c) => `<button type="button" data-cp="${c.id}" class="${prCtx.exclC.has(c.id) ? '' : 'on'}"><img src="${esc(c.foto)}" alt="">${esc(c.nombre || 'Complemento')}</button>`).join('');
    $('#prCpModo').innerHTML = [['junto', 'Junto a la prenda'], ['hoja', 'En un lugar de la hoja']].map(([v, l]) => `<button type="button" data-cpmodo="${v}" class="${pr.cp.modo === v ? 'on' : ''}">${l}</button>`).join('');
    $('#prCpJunto').hidden = pr.cp.modo === 'hoja'; $('#prCpHoja').hidden = pr.cp.modo !== 'hoja';
    $('#prCpGrid').innerHTML = POS_V.map(([v, lv]) => POS_H.map(([hh, lh]) =>
      `<button type="button" data-cpv="${v}" data-cph="${hh}" class="${pr.cp.v === v && pr.cp.h === hh ? 'on' : ''}" title="${lv} · ${lh}" aria-label="${lv} ${lh}"><i></i></button>`).join('')).join('');
    $('#prCpDisp').innerHTML = [['columna', 'En columna'], ['fila', 'En fila']].map(([v, l]) => `<button type="button" data-cpdisp="${v}" class="${pr.cp.disp === v ? 'on' : ''}">${l}</button>`).join('');
    if (document.activeElement !== $('#prCpW')) $('#prCpW').value = Math.round(L.cpw);
    if (document.activeElement !== $('#prCpH')) { $('#prCpH').value = pr.cp.alto ? Math.round(L.cph) : ''; $('#prCpH').placeholder = 'auto · ' + Math.round(L.cph); }
    $('#prCpPos').innerHTML = MU_POS.map(([v, l]) => `<button type="button" data-cppos="${v}" class="${pr.cp.pos === v ? 'on' : ''}">${l}</button>`).join('');
    $('#prCpTam').innerHTML = CP_TAM.map(([v, l]) => `<button type="button" data-cptam="${v}" class="${+pr.cp.tam === v ? 'on' : ''}">${l}</button>`).join('');
    $('#prCpLbl').checked = pr.cp.lbl !== false;
    $('#prCpRange').value = pr.cp.tam;
    $('#prCpVal').textContent = `${Math.round(L.cpw)} × ${Math.round(L.cph)} mm`;
  }
  $('#prTam').innerHTML = TAMANOS.map(([v, l]) => `<button type="button" data-tam="${v}" class="${pr.tam === v ? 'on' : ''}">${l}</button>`).join('');
  $('#prRange').value = pr.tam; $('#prRangeVal').textContent = pr.tam >= 100 ? 'Hoja completa' : pr.tam + ' %';
  $('#prPos').innerHTML = POS_V.map(([v, lv]) => POS_H.map(([hh, lh]) =>
    `<button type="button" data-v="${v}" data-h="${hh}" class="${pr.v === v && pr.h === hh ? 'on' : ''}" title="${lv} · ${lh}" aria-label="${lv} ${lh}"><i></i></button>`).join('')).join('');
  const cols = prColores(ref);
  $('#prColorWrap').hidden = cols.length < 2;
  prCtx.ids = new Set([...prCtx.ids].filter((id) => cols.some((c) => c.id === id)));
  if (!prCtx.ids.size) prCtx.ids.add(prCtx.colorId);
  $('#prColorList').innerHTML = cols.map((c) => `<button type="button" data-pc="${c.id}" class="${prCtx.ids.has(c.id) ? 'on' : ''}${c.id === prCtx.colorId ? ' ver' : ''}"><span class="sw" style="background:${esc(c.hex)}"></span>${esc(c.nombre)}${c.numero ? ' ' + esc(c.numero) : ''}</button>`).join('');
  const nHojas = prCtx.ids.size;
  $('#prPaginas').textContent = nHojas > 1 ? `Se imprimirán ${nHojas} hojas (una por color). La vista previa muestra ${findColor(ref, prCtx.colorId)?.nombre || ''}.` : '';
  try { localStorage.setItem('tz-print', JSON.stringify(pr)); } catch {}
}

// Foto frontal recortada de cada color (se guarda para no repetir el trabajo).
const prCache = new Map();
function prDatosColor(id) {
  const ref = findRef(prCtx.ref); const c = ref && findColor(ref, id); const key = c?.fotos?.frente;
  const ex = prCache.get(id);
  if (ex && ex.key === key) return ex.p;
  const p = recortarFondo(key);
  prCache.set(id, { key, p }); return p;
}
// Ejecuta fn con el color indicado como color de la hoja (para imprimir/descargar varios colores).
async function prParaColor(id, fn) {
  const d = await prDatosColor(id);
  const old = { colorId: prCtx.colorId, src: prCtx.src, ratio: prCtx.ratio };
  Object.assign(prCtx, { colorId: id, src: d.url, ratio: d.ratio || 0.75 });
  try { return await fn(); } finally { Object.assign(prCtx, old); }
}
const prIds = () => { const ref = findRef(prCtx.ref); if (pr.prenda === false) return [prCtx.colorId]; return prColores(ref).filter((c) => prCtx.ids.has(c.id)).map((c) => c.id); };
function prCargarRatio() {
  const pedido = (prCtx.pedido = Symbol());
  prCtx.src = null;
  prDatosColor(prCtx.colorId).then(({ url, ratio }) => {
    if (prCtx.pedido !== pedido) return;
    prCtx.src = url; prCtx.ratio = ratio || 0.75; prRender();
  }).catch(() => {});
}

function imprimir(ref) {
  const cols = prColores(ref);
  if (!cols.length) { toast('Esta referencia no tiene foto frontal', true); return; }
  const sel = curColor(ref);
  if (prCtx.ref !== ref.id) { prCtx.excl = new Set(); prCtx.exclC = new Set(); prCtx.exclCo = new Set(); }
  prCtx.ref = ref.id;
  prCtx.colorId = cols.find((c) => c.id === sel)?.id || cols[0].id;
  prCtx.ids = new Set([prCtx.colorId]);
  $('#printTitle').textContent = `Imprimir · Ref. ${ref.ref}`;
  $('#printDialog').showModal();
  prRender(); prCargarRatio();
}

$('#prTitOn').addEventListener('change', (e) => { pr.tit.on = e.target.checked; prRender(); });
$('#prTitTxt').addEventListener('input', (e) => { pr.tit.txt[prCtx.ref] = e.target.value; prRender(); });
$('#prTitTam').addEventListener('click', (e) => { const b = e.target.closest('[data-tt]'); if (b) { pr.tit.tam = +b.dataset.tt; prRender(); } });
$('#prPrenda').addEventListener('change', (e) => { pr.prenda = e.target.checked; if (!pr.prenda && !pr.mu.on && !pr.co.on) pr.co.on = true; prRender(); });
$('#prTam').addEventListener('click', (e) => { const b = e.target.closest('[data-tam]'); if (b) { pr.tam = +b.dataset.tam; prRender(); } });
$('#prRange').addEventListener('input', (e) => { pr.tam = +e.target.value; prRender(); });
$('#prPos').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) { pr.v = b.dataset.v; pr.h = b.dataset.h; prRender(); } });
$('#prCpOn').addEventListener('change', (e) => { pr.cp.on = e.target.checked; prRender(); });
$('#prCpList').addEventListener('click', (e) => { const b = e.target.closest('[data-cp]'); if (!b) return; const id = b.dataset.cp; prCtx.exclC.has(id) ? prCtx.exclC.delete(id) : prCtx.exclC.add(id); prRender(); });
$('#prCpLbl').addEventListener('change', (e) => { pr.cp.lbl = e.target.checked; prRender(); });
$('#prCpPos').addEventListener('click', (e) => { const b = e.target.closest('[data-cppos]'); if (b) { pr.cp.pos = b.dataset.cppos; prRender(); } });
$('#prCpTam').addEventListener('click', (e) => { const b = e.target.closest('[data-cptam]'); if (b) { pr.cp.tam = +b.dataset.cptam; pr.cp.alto = 0; prRender(); } });
$('#prCpRange').addEventListener('input', (e) => { pr.cp.tam = +e.target.value; pr.cp.alto = 0; prRender(); });
$('#prCpModo').addEventListener('click', (e) => { const b = e.target.closest('[data-cpmodo]'); if (b) { pr.cp.modo = b.dataset.cpmodo; prRender(); } });
$('#prCpGrid').addEventListener('click', (e) => { const b = e.target.closest('[data-cpv]'); if (b) { pr.cp.v = b.dataset.cpv; pr.cp.h = b.dataset.cph; prRender(); } });
$('#prCpDisp').addEventListener('click', (e) => { const b = e.target.closest('[data-cpdisp]'); if (b) { pr.cp.disp = b.dataset.cpdisp; prRender(); } });
$('#prCpW').addEventListener('change', (e) => { const v = Math.min(190, Math.max(10, +e.target.value || 40)); pr.cp.tam = v; prRender(); });
$('#prCpH').addEventListener('change', (e) => { const v = +e.target.value; pr.cp.alto = v > 0 ? Math.min(280, Math.max(10, v)) : 0; prRender(); });
/* Selector del trozo: se arrastra el recuadro sobre la foto */
function prPickSync(ref) {
  const con = ref.colores.filter((c) => coFoto(c));
  $('#prCoPickWrap').hidden = !con.length;
  $('#prCoTrozoOnly').hidden = pr.co.modo !== 'trozo';
  if (!con.length) return;
  if (!con.some((c) => c.id === prCtx.coSel)) prCtx.coSel = (con.find((c) => c.id === prCtx.colorId) || con[0]).id;
  const sel = $('#prCoSel');
  sel.innerHTML = con.map((c) => `<option value="${c.id}">${esc(c.nombre)}${c.numero ? ' ' + esc(c.numero) : ''}</option>`).join('');
  sel.value = prCtx.coSel;
  const c = findColor(ref, prCtx.coSel), img = $('#prCoImg'), foto = coFoto(c);
  if (img.dataset.src !== foto) { img.dataset.src = foto; img.src = foto; }
  $('#prCoZoom').value = Math.round(coCrop(c).s * 100);
  $('#prCoVista').value = prCtx.vista || 1; $('#prCoPick').style.width = (prCtx.vista || 1) * 100 + '%';
  $('#prCoTono').value = /^#[0-9a-f]{6}$/i.test(c.hex) ? c.hex : '#cccccc'; $('#prCoHex').textContent = c.hex;
  prPickOverlay();
}
function prPickOverlay() {
  const ref = findRef(prCtx.ref); const c = ref && findColor(ref, prCtx.coSel); const img = $('#prCoImg');
  if (!c || !img.naturalWidth) return;
  const r = coRect(coCrop(c), img.naturalWidth, img.naturalHeight), b = $('#prCoBox');
  b.style.left = (r.x / img.naturalWidth * 100) + '%'; b.style.top = (r.y / img.naturalHeight * 100) + '%';
  b.style.width = (r.w / img.naturalWidth * 100) + '%'; b.style.height = (r.h / img.naturalHeight * 100) + '%';
}
let pickRaf = 0;
function prPickMover(e) {
  const ref = findRef(prCtx.ref); const c = ref && findColor(ref, prCtx.coSel); if (!c) return;
  const rc = $('#prCoPick').getBoundingClientRect();
  pr.co.crops[c.id] = { ...coCrop(c), x: Math.min(1, Math.max(0, (e.clientX - rc.left) / rc.width)), y: Math.min(1, Math.max(0, (e.clientY - rc.top) / rc.height)) };
  prPickOverlay();
  cancelAnimationFrame(pickRaf); pickRaf = requestAnimationFrame(prRender);
}
$('#prCoImg').addEventListener('load', prPickOverlay);
$('#prCoVista').addEventListener('input', (e) => { prCtx.vista = +e.target.value; $('#prCoPick').style.width = prCtx.vista * 100 + '%'; prPickOverlay(); });
$('#prCoVistaMas').addEventListener('click', () => { prCtx.vista = Math.min(8, (prCtx.vista || 1) + 1); prRender(); });
$('#prCoVistaMenos').addEventListener('click', () => { prCtx.vista = Math.max(1, (prCtx.vista || 1) - 1); prRender(); });
// Tono exacto del color: a mano, o como promedio del trozo marcado en la foto.
function prGuardarTono(hex) {
  const id = prCtx.coSel;
  return mutate((s) => { const r = s.refs.find((x) => x.id === prCtx.ref); const c = r && findColor(r, id); if (c) c.hex = hex; }, 'Tono del color guardado').then(prRender);
}
$('#prCoTono').addEventListener('change', (e) => prGuardarTono(e.target.value));
$('#prCoTomar').addEventListener('click', async () => {
  const ref = findRef(prCtx.ref); const c = ref && findColor(ref, prCtx.coSel); if (!c || !coFoto(c)) return;
  const im = await cargarImg(coFoto(c)); const r = coRect(coCrop(c), im.naturalWidth, im.naturalHeight);
  const cv = document.createElement('canvas'); cv.width = cv.height = 24; const x = cv.getContext('2d', { willReadFrequently: true });
  x.drawImage(im, r.x, r.y, r.w, r.h, 0, 0, 24, 24);
  const d = x.getImageData(0, 0, 24, 24).data; let R = 0, G = 0, B = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) { R += d[i]; G += d[i + 1]; B += d[i + 2]; n++; }
  prGuardarTono('#' + [R, G, B].map((v) => Math.round(v / n).toString(16).padStart(2, '0')).join(''));
});
$('#prCoPick').addEventListener('pointerdown', (e) => { e.preventDefault(); $('#prCoPick').setPointerCapture(e.pointerId); $('#prCoPick').dataset.drag = '1'; prPickMover(e); });
$('#prCoPick').addEventListener('pointermove', (e) => { if ($('#prCoPick').dataset.drag) prPickMover(e); });
$('#prCoPick').addEventListener('pointerup', () => { delete $('#prCoPick').dataset.drag; });
$('#prCoSel').addEventListener('change', (e) => { prCtx.coSel = e.target.value; prRender(); });
$('#prCoZoom').addEventListener('input', (e) => { const ref = findRef(prCtx.ref); const c = ref && findColor(ref, prCtx.coSel); if (!c) return; pr.co.crops[c.id] = { ...coCrop(c), s: +e.target.value / 100 }; prRender(); });
$('#prCoModo').addEventListener('click', (e) => { const b = e.target.closest('[data-comodo]'); if (b) { pr.co.modo = b.dataset.comodo; prRender(); } });
$('#prCoOn').addEventListener('change', (e) => { pr.co.on = e.target.checked; prRender(); });
$('#prCoList').addEventListener('click', (e) => { const b = e.target.closest('[data-co]'); if (!b) return; const id = b.dataset.co; prCtx.exclCo.has(id) ? prCtx.exclCo.delete(id) : prCtx.exclCo.add(id); prRender(); });
$('#prCoForma').addEventListener('click', (e) => { const b = e.target.closest('[data-coforma]'); if (b) { pr.co.forma = b.dataset.coforma; prRender(); } });
$('#prCoTam').addEventListener('click', (e) => { const b = e.target.closest('[data-cotam]'); if (b) { pr.co.tam = +b.dataset.cotam; prRender(); } });
$('#prCoRange').addEventListener('input', (e) => { pr.co.tam = +e.target.value; prRender(); });
$('#prMuOn').addEventListener('change', (e) => { pr.mu.on = e.target.checked; prRender(); });
$('#prMuList').addEventListener('click', (e) => { const b = e.target.closest('[data-mu]'); if (!b) return; const id = b.dataset.mu; prCtx.excl.has(id) ? prCtx.excl.delete(id) : prCtx.excl.add(id); prRender(); });
$('#prMuDisp').addEventListener('click', (e) => { const b = e.target.closest('[data-mudisp]'); if (b) { pr.mu.disp = b.dataset.mudisp; prRender(); } });
$('#prMuTxt').addEventListener('click', (e) => { const b = e.target.closest('[data-mutxt]'); if (b) { pr.mu.txt = b.dataset.mutxt; prRender(); } });
$('#prComp').addEventListener('change', (e) => { pr.comp = e.target.checked; prRender(); });
$('#prMuPos').addEventListener('click', (e) => { const b = e.target.closest('[data-mupos]'); if (b) { pr.mu.pos = b.dataset.mupos; prRender(); } });
$('#prMuTam').addEventListener('click', (e) => { const b = e.target.closest('[data-mutam]'); if (b) { if (b.dataset.mutam === 'fill') pr.mu.fill = true; else { pr.mu.fill = false; pr.mu.tam = +b.dataset.mutam; } prRender(); } });
$('#prMuRange').addEventListener('input', (e) => { pr.mu.fill = false; pr.mu.tam = +e.target.value; prRender(); });
$('#prColorList').addEventListener('click', (e) => {
  const b = e.target.closest('[data-pc]'); if (!b) return; const id = b.dataset.pc;
  if (prCtx.ids.has(id) && prCtx.ids.size > 1) { prCtx.ids.delete(id); if (prCtx.colorId === id) prCtx.colorId = [...prCtx.ids][0]; }
  else { prCtx.ids.add(id); prCtx.colorId = id; }
  prRender(); prCargarRatio();
});
$('#prColorTodos').addEventListener('click', () => { prColores(findRef(prCtx.ref)).forEach((c) => prCtx.ids.add(c.id)); prRender(); });
$('#prColorUno').addEventListener('click', () => { prCtx.ids = new Set([prCtx.colorId]); prRender(); });
$('#prCancel').addEventListener('click', () => $('#printDialog').close());
window.addEventListener('resize', () => { if ($('#printDialog').open) prRender(); });
$('#prGo').addEventListener('click', async () => {
  const hoja = $('#printSheet');
  const btn = $('#prGo'); btn.disabled = true;
  try { await prAsegurarRecortes(); await prCargarRatiosC(); } catch {}
  const hojas = [];
  for (const id of prIds()) hojas.push(await prParaColor(id, async () => { await prAsegurarRecortes(); return hojaHTML(); }));
  btn.disabled = false;
  hoja.innerHTML = hojas.join('');
  $('#printDialog').close();
  const imgs = [...hoja.querySelectorAll('img')];
  Promise.all(imgs.map((im) => (im.complete && im.naturalWidth ? (im.decode ? im.decode().catch(() => {}) : null)
    : new Promise((res) => { im.onload = () => res(); im.onerror = () => res(); }))))
    .then(() => requestAnimationFrame(() => setTimeout(() => window.print(), 60)));
});
window.addEventListener('afterprint', () => { $('#printSheet').innerHTML = ''; });

/* ---------- Descargar la hoja A4 (misma composición que la impresión) ---------- */
const DPI = 300, PX_MM = DPI / 25.4; // 2480 × 3508 px

function cargarImg(src) {
  return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
}
// Texto centrado con espaciado entre letras (compatible con todos los navegadores)
function textoEspaciado(ctx, txt, cx, y, espacio) {
  const chars = [...txt];
  const anchos = chars.map((ch) => ctx.measureText(ch).width);
  const total = anchos.reduce((a, b) => a + b, 0) + espacio * (chars.length - 1);
  let x = cx - total / 2;
  chars.forEach((ch, i) => { ctx.fillText(ch, x, y); x += anchos[i] + espacio; });
}

function dibujarCubriendo(ctx, im, x, y, w, h) {
  const r = w / h, ir = im.naturalWidth / im.naturalHeight;
  let sw = im.naturalWidth, sh = im.naturalHeight, sx = 0, sy = 0;
  if (ir > r) { sw = sh * r; sx = (im.naturalWidth - sw) / 2; } else { sh = sw / r; sy = (im.naturalHeight - sh) / 2; }
  ctx.drawImage(im, sx, sy, sw, sh, x, y, w, h);
}

async function hojaCanvas() {
  await prCargarRatiosC(); await prAsegurarRecortes();
  const ref = findRef(prCtx.ref); const c = ref && findColor(ref, prCtx.colorId);
  if (!c) throw new Error('Sin foto');
  const fuente = getComputedStyle(document.body).getPropertyValue('--sans') || 'sans-serif';
  try { await Promise.all([document.fonts.load(`600 40px Jost`), document.fonts.load(`500 40px Jost`)]); } catch {}
  const { g, celdas, comps, solo, tit } = prLayout(); const t = g.t;
  const imsC = await Promise.all(comps.map((m) => cargarImg(m.src).catch(() => null)));
  const im = solo ? null : await cargarImg(prCtx.src || c.fotos.frente);
  const ims = await Promise.all(celdas.map((m) => (m.src ? cargarImg(m.src).catch(() => null) : null)));

  const cv = document.createElement('canvas');
  cv.width = Math.round(A4.w * PX_MM); cv.height = Math.round(A4.h * PX_MM);
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.scale(PX_MM, PX_MM);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = '#000'; ctx.textBaseline = 'middle';
  const cx = g.x + g.w / 2;
  if (!solo) {
  ctx.font = `600 ${t.fs}px ${fuente}`;
  textoEspaciado(ctx, ref.marca.toUpperCase(), cx, g.y + t.lh / 2, t.fs * 0.35);
  ctx.drawImage(im, g.x, g.y + t.lh + t.gap, g.w, g.h);
  ctx.font = `500 ${t.fs}px ${fuente}`;
  textoEspaciado(ctx, String(ref.ref), cx, g.y + t.lh + t.gap + g.h + t.gap + t.lh / 2, t.fs * 0.2);
  }
  if (t.comp) { ctx.font = `500 ${t.fsC}px ${fuente}`; textoEspaciado(ctx, '+ ' + t.comp, cx, g.y + 2 * t.lh + 2 * t.gap + g.h + t.gap * 0.3 + t.lhC / 2, t.fsC * 0.12); }
  if (tit) { ctx.font = `600 ${tit.fs}px ${fuente}`; textoEspaciado(ctx, tit.txt, tit.x + tit.w / 2, tit.y + tit.fs * 0.65, tit.fs * 0.2); }
  celdas.forEach((m, i) => {
    if (ims[i]) dibujarCubriendo(ctx, ims[i], m.x, m.y, m.w, m.h);
    else if (m.hex) { ctx.fillStyle = m.hex; ctx.fillRect(m.x, m.y, m.w, m.h); ctx.strokeStyle = '#d8d2c6'; ctx.lineWidth = 0.2; ctx.strokeRect(m.x, m.y, m.w, m.h); ctx.fillStyle = '#000'; }
    ctx.font = `500 ${m.fs}px ${fuente}`;
    m.lineas.forEach((l, j) => textoEspaciado(ctx, l, m.x + m.w / 2, m.lblY + m.lh * (j + 0.5), m.fs * 0.08));
  });
  comps.forEach((m, i) => {
    if (imsC[i]) { const r = Math.min(m.w / imsC[i].naturalWidth, m.h / imsC[i].naturalHeight), dw = imsC[i].naturalWidth * r, dh = imsC[i].naturalHeight * r; ctx.drawImage(imsC[i], m.x + (m.w - dw) / 2, m.y + (m.h - dh) / 2, dw, dh); }
    if (m.nombre) { ctx.font = `500 ${m.fs}px ${fuente}`; textoEspaciado(ctx, m.nombre, m.x + m.w / 2, m.lblY + m.lh / 2, m.fs * 0.08); }
  });
  return { cv, nombre: `${ref.ref}_${slug(ref.marca)}_${slug(c.nombre)}_A4` };
}

function guardarBlob(blob, nombre) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = nombre;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

async function descargarHoja(tipo, btn) {
  btn.disabled = true; const txt = btn.textContent; btn.textContent = 'Preparando…';
  try {
    const hojas = [];
    for (const id of prIds()) hojas.push(await prParaColor(id, hojaCanvas));
    if (tipo === 'pdf') {
      const JsPDF = window.jspdf?.jsPDF;
      if (!JsPDF) throw new Error('No se pudo cargar el generador de PDF. Revisa la conexión e inténtalo otra vez.');
      const pdf = new JsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
      hojas.forEach(({ cv }, i) => { if (i) pdf.addPage('a4', 'portrait'); pdf.addImage(cv.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, A4.w, A4.h, undefined, 'FAST'); });
      guardarBlob(pdf.output('blob'), (hojas.length > 1 ? `${findRef(prCtx.ref).ref}_${slug(findRef(prCtx.ref).marca)}_colores_A4` : hojas[0].nombre) + '.pdf');
    } else {
      for (const { cv, nombre } of hojas) {
        const blob = await new Promise((r) => cv.toBlob(r, 'image/jpeg', 0.95));
        guardarBlob(blob, nombre + '.jpg');
        if (hojas.length > 1) await new Promise((r) => setTimeout(r, 400));
      }
    }
    toast('Hoja A4 descargada');
  } catch (e) {
    console.error(e); toast(e.message || 'No se pudo descargar la hoja', true);
  } finally { btn.disabled = false; btn.textContent = txt; }
}
$('#prDlPdf').addEventListener('click', (e) => descargarHoja('pdf', e.currentTarget));
$('#prDlImg').addEventListener('click', (e) => descargarHoja('jpg', e.currentTarget));

/* ---------------- Lightbox ---------------- */
const lb = { ref: null, color: null, idx: 0 };
function lbShow() {
  const ref = findRef(lb.ref); const c = ref && findColor(ref, lb.color); if (!c) return;
  const disponibles = VISTAS.filter(([k]) => c.fotos?.[k]);
  if (!disponibles.length) return;
  lb.idx = (lb.idx + disponibles.length) % disponibles.length;
  const [k, l] = disponibles[lb.idx];
  $('#lbImg').src = c.fotos[k];
  $('#lbImg').alt = `${ref.ref} ${ref.nombre} ${c.nombre} ${l}`;
  $('#lbCap').textContent = `Ref. ${ref.ref} · ${ref.nombre} · ${nomNum(c)} · ${l}`;
  $('#lbDownload').onclick = () => descargar(c.fotos[k], nombreArchivo(ref, c, k));
  const multi = disponibles.length > 1;
  document.querySelectorAll('#lightbox .lb-nav').forEach((b) => (b.hidden = !multi));
}
function lbOpen(ref, colorId, vista) {
  const c = findColor(ref, colorId);
  lb.ref = ref.id; lb.color = colorId;
  lb.idx = Math.max(0, VISTAS.filter(([k]) => c.fotos?.[k]).findIndex(([k]) => k === vista));
  lbShow(); $('#lightbox').showModal();
}
$('#lightbox .lb-close').onclick = () => $('#lightbox').close();
$('#lightbox .lb-prev').onclick = () => { lb.idx--; lbShow(); };
$('#lightbox .lb-next').onclick = () => { lb.idx++; lbShow(); };
$('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') $('#lightbox').close(); });
document.addEventListener('keydown', (e) => {
  if (!$('#lightbox').open) return;
  if (e.key === 'ArrowLeft') { lb.idx--; lbShow(); }
  if (e.key === 'ArrowRight') { lb.idx++; lbShow(); }
});

/* ---------------- Diálogos ---------------- */
function confirmar(texto) {
  return new Promise((res) => {
    const d = $('#confirmDialog'); $('#confirmText').textContent = texto;
    d.returnValue = ''; d.showModal();
    d.addEventListener('close', () => res(d.returnValue === 'ok'), { once: true });
  });
}

/* ---------------- Tono automático según el nombre del color ---------------- */
const TONOS = {
  'CRUDO': '#efe6d2', 'BLANCO': '#fafaf7', 'BLANCO ROTO': '#f2ede0', 'MARFIL': '#f3ead3', 'NATURAL': '#e9dfc8', 'PERLA': '#e6e2da',
  'ARENA': '#d8c6a3', 'BEIGE': '#d9c7a7', 'CAMEL': '#c19a6b', 'TOSTADO': '#a67b5b', 'MARRON': '#6b4a35', 'CHOCOLATE': '#4a2f22',
  'VISON': '#a69283', 'TAUPE': '#8b7d6b', 'KAKI': '#a89f6a', 'TABACO': '#7a5535', 'CANELA': '#a5653a', 'CARAMELO': '#b8763a',
  'NEGRO': '#1a1a1a', 'GRIS': '#9a9a9a', 'GRIS PERLA': '#c9c9c6', 'GRIS MELANGE': '#a7a7a5', 'GRIS CLARO': '#cfcfcc', 'GRIS OSCURO': '#4a4b4f',
  'MARENGO': '#3f4146', 'ANTRACITA': '#383a3e', 'PLOMO': '#6e7175', 'PLATA': '#c0c0c0',
  'MARINO': '#1f2a44', 'AZUL': '#2f5da8', 'AZULINO': '#4a6fc0', 'AZUL REY': '#2448a8', 'AZUL CIELO': '#9cc3e6', 'CELESTE': '#a9cbe3',
  'AZUL BEBE': '#bcd6ee', 'TURQUESA': '#3fbfbf', 'AGUAMARINA': '#7fd1c3', 'PETROLEO': '#1f5560', 'INDIGO': '#3b3f8c', 'DENIM': '#4a6a8a',
  'VERDE': '#3e8e4e', 'VERDE BOTELLA': '#1f4d36', 'VERDE MILITAR': '#5b5f3a', 'OLIVA': '#6b6b3a', 'VERDE AGUA': '#a8d8c8', 'MENTA': '#bfe6d0',
  'PISTACHO': '#b9c98a', 'LIMA': '#c5d65a', 'SALVIA': '#a3b18a', 'ESMERALDA': '#1f8a5b', 'VERDE MANZANA': '#8cc63f', 'MUSGO': '#6f7a3a',
  'AMARILLO': '#f2cf3a', 'MOSTAZA': '#c9a227', 'OCRE': '#c08a2e', 'LIMON': '#f4e66b', 'VAINILLA': '#f3e5ab', 'MANTEQUILLA': '#f5e4a8',
  'NARANJA': '#ee7d2e', 'MANDARINA': '#f28c3a', 'CORAL': '#f08070', 'SALMON': '#f4a08a', 'MELOCOTON': '#f6c2a0', 'ALBARICOQUE': '#f3b07a',
  'TERRACOTA': '#c0603f', 'TEJA': '#b5523b', 'LADRILLO': '#a84b37', 'OXIDO': '#9a4a2a',
  'ROJO': '#c62828', 'GRANATE': '#7a1f2b', 'BURDEOS': '#6d1a2a', 'CEREZA': '#b0203a', 'FRAMBUESA': '#c2275a', 'FRESA': '#e0475a',
  'FUCSIA': '#d12a84', 'MAGENTA': '#c2187a', 'ROSA': '#e8b4bc', 'ROSA PALO': '#ebc7c7', 'ROSA CHICLE': '#f27fb0', 'ROSA EMPOLVADO': '#d9a9a0',
  'ROSA BEBE': '#f4cdd6', 'NUDE': '#e3bfa8', 'MAQUILLAJE': '#e3bfa8', 'BLUSH': '#f0c4c0',
  'LILA': '#c8a8d8', 'LAVANDA': '#b9a6d6', 'MALVA': '#b48ba8', 'MORADO': '#6b3a8c', 'VIOLETA': '#7a4fb0', 'BERENJENA': '#4a2440', 'CIRUELA': '#6e2f55',
  'DORADO': '#c8a24a', 'COBRE': '#b06a3b', 'BRONCE': '#9c7a3c', 'MULTICOLOR': '#c8a96a',
};
const SINONIMOS = {
  'AZUL MARINO': 'MARINO', 'NAVY': 'MARINO', 'CAFE': 'MARRON', 'CHOCOLATE OSCURO': 'CHOCOLATE', 'DURAZNO': 'MELOCOTON', 'VINO': 'BURDEOS',
  'HUESO': 'BLANCO ROTO', 'OFF WHITE': 'BLANCO ROTO', 'ECRU': 'CRUDO', 'CRUDA': 'CRUDO', 'BLACK': 'NEGRO', 'WHITE': 'BLANCO', 'CAQUI': 'KAKI',
  'KHAKI': 'KAKI', 'AZUL CELESTE': 'CELESTE', 'ROYAL': 'AZUL REY', 'AZUL ROYAL': 'AZUL REY', 'BORDO': 'BURDEOS', 'BORDÓ': 'BURDEOS', 'GUINDA': 'BURDEOS',
  'CHAMPAN': 'VAINILLA', 'CHAMPAGNE': 'VAINILLA', 'PALO ROSA': 'ROSA PALO', 'PURPURA': 'MORADO', 'VERDE OLIVA': 'OLIVA', 'TOPO': 'TAUPE',
  'CAMELLO': 'CAMEL', 'MELANGE': 'GRIS MELANGE', 'JASPE': 'GRIS MELANGE', 'ORO': 'DORADO', 'PLATEADO': 'PLATA', 'VERDE MENTA': 'MENTA',
  'VERDE PISTACHO': 'PISTACHO', 'VERDE LIMA': 'LIMA', 'AMARILLO MOSTAZA': 'MOSTAZA', 'MULTI': 'MULTICOLOR',
};
const MODIFICADORES = { CLARO: 'claro', CLARA: 'claro', OSCURO: 'oscuro', OSCURA: 'oscuro', PASTEL: 'pastel', SUAVE: 'pastel', INTENSO: 'intenso', INTENSA: 'intenso', FUERTE: 'intenso', VIVO: 'intenso' };
const normColor = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

function lev(a, b) {
  const m = a.length, n = b.length; if (!m || !n) return m + n;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function mezclar(hex, con, t) {
  const a = hex.match(/\w\w/g).map((x) => parseInt(x, 16)), b = con.match(/\w\w/g).map((x) => parseInt(x, 16));
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
const claveTono = (k) => SINONIMOS[k] || (TONOS[k] ? k : null);

// Devuelve el tono más parecido al nombre escrito: { hex, base, exacto } o null.
function tonoPorNombre(texto) {
  const n = normColor(texto); if (!n) return null;
  const directo = claveTono(n); if (directo) return { hex: TONOS[directo], base: directo, exacto: true };
  const palabras = n.split(' ');
  const mods = palabras.filter((p) => MODIFICADORES[p]).map((p) => MODIFICADORES[p]);
  const base = palabras.filter((p) => !MODIFICADORES[p]).join(' ');
  let clave = base && claveTono(base);
  if (!clave && base) {
    // frase conocida contenida en lo escrito (la más larga), p. ej. "BOBA AZUL MARINO" → MARINO
    const todas = [...Object.keys(SINONIMOS), ...Object.keys(TONOS)].sort((a, b) => b.length - a.length);
    const hallada = todas.find((k) => (' ' + base + ' ').includes(' ' + k + ' '));
    if (hallada) clave = claveTono(hallada);
  }
  if (!clave && base) {
    // parecido por escritura (errores de tecleo), palabra a palabra
    let mejor = null, mejorD = 1;
    for (const k of [...Object.keys(TONOS), ...Object.keys(SINONIMOS)]) {
      const cands = [base, ...base.split(' ')];
      for (const c of cands) {
        if (c.length < 3) continue;
        const d = lev(c, k) / Math.max(c.length, k.length);
        if (d < mejorD) { mejorD = d; mejor = k; }
      }
    }
    if (mejor && mejorD <= 0.34) clave = claveTono(mejor);
  }
  if (!clave) {
    if (mods.length && !base) return null;
    return null;
  }
  let hex = TONOS[clave];
  for (const m of mods) {
    if (m === 'claro') hex = mezclar(hex, '#ffffff', 0.35);
    if (m === 'oscuro') hex = mezclar(hex, '#000000', 0.3);
    if (m === 'pastel') hex = mezclar(hex, '#ffffff', 0.5);
    if (m === 'intenso') hex = mezclar(hex, '#000000', 0.12);
  }
  return { hex, base: clave + (mods.length ? ' ' + mods.join(' ').toUpperCase() : ''), exacto: false };
}

function sugerencias(texto, max = 8) {
  const n = normColor(texto); if (!n) return [];
  const keys = Object.keys(TONOS);
  const empieza = keys.filter((k) => k.startsWith(n) || k.split(' ').some((w) => w.startsWith(n)));
  const contiene = keys.filter((k) => !empieza.includes(k) && k.includes(n));
  return [...empieza, ...contiene].slice(0, max);
}

// Conecta un campo de nombre con su selector de tono.
function conectarTono(form, campoNombre) {
  const caja = document.querySelector(`[data-tono-for="${form.id}"]`);
  const nombre = form[campoNombre], hex = form.hex;
  caja.innerHTML = '<div class="tono-info"></div><div class="tono-sug"></div>';
  const info = caja.querySelector('.tono-info'), sug = caja.querySelector('.tono-sug');
  const pintar = (auto) => {
    const t = tonoPorNombre(nombre.value);
    if (t && auto) hex.value = t.hex;
    if (!nombre.value.trim()) { info.className = 'tono-info no'; info.textContent = 'Escribe el nombre y se elegirá el tono más parecido.'; }
    else if (t) { info.className = 'tono-info'; info.innerHTML = `<span class="sw" style="background:${t.hex}"></span>Tono más parecido: <b>${esc(t.base)}</b>`; }
    else { info.className = 'tono-info no'; info.textContent = 'Color no reconocido: elige el tono a mano.'; }
    const lista = sugerencias(nombre.value).filter((k) => k !== normColor(nombre.value));
    sug.innerHTML = lista.map((k) => `<button type="button" data-k="${k}"><span class="sw" style="background:${TONOS[k]}"></span>${k}</button>`).join('');
  };
  nombre.addEventListener('input', () => pintar(true));
  if (form.numero) enlazarNombreNumero(nombre, form.numero);
  sug.addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    nombre.value = b.dataset.k; hex.value = TONOS[b.dataset.k]; pintar(false); nombre.focus();
  });
  return { refrescar: () => pintar(false) };
}
// Tono exacto: se toca la foto de la prenda y se toma el color de ese punto (promedio de una zona pequeña).
$('#colorFotoImg').addEventListener('click', (e) => {
  const img = e.currentTarget, rc = img.getBoundingClientRect(); if (!img.naturalWidth) return;
  const px = (e.clientX - rc.left) / rc.width * img.naturalWidth, py = (e.clientY - rc.top) / rc.height * img.naturalHeight;
  const r = Math.max(3, Math.round(Math.min(img.naturalWidth, img.naturalHeight) * 0.012));
  const cv = document.createElement('canvas'); cv.width = cv.height = 2 * r; const x = cv.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, px - r, py - r, 2 * r, 2 * r, 0, 0, 2 * r, 2 * r);
  const d = x.getImageData(0, 0, 2 * r, 2 * r).data; let R = 0, G = 0, B = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) { R += d[i]; G += d[i + 1]; B += d[i + 2]; n++; }
  $('#colorForm').hex.value = '#' + [R, G, B].map((v) => Math.round(v / n).toString(16).padStart(2, '0')).join('');
  toast('Tono tomado de la foto');
});
const tonoColor = conectarTono($('#colorForm'), 'nombre');
const tonoRef = conectarTono($('#refForm'), 'color');

/* ---------- Muestras de color: añadir / editar ---------- */
let muCtx = null;
const MU_CROP_DEFECTO = () => ({ x: 0.5, y: 0.45, s: 0.14, sh: 0.14 });   // cuadro pequeño hacia el centro de la prenda
const MU_FORMAS = [['vertical', 'Vertical'], ['cuadrado', 'Cuadrado'], ['horizontal', 'Horizontal'], ['libre', 'Medida libre']];
const MU_ASP = { vertical: 1.5, cuadrado: 1, horizontal: 2 / 3 };   // alto / ancho
// Recuadro (en píxeles de la foto) según la forma elegida. En «libre» el ancho y el alto son independientes.
function muRect(W, H) {
  const cr = muCtx.crop; let w, h;
  if (muCtx.forma === 'libre') { w = Math.max(4, cr.s * W); h = Math.max(4, cr.sh * H); }
  else { const asp = MU_ASP[muCtx.forma]; w = Math.min(cr.s * W, H / asp); h = w * asp; }
  w = Math.min(w, W); h = Math.min(h, H);
  return { x: Math.min(W - w, Math.max(0, cr.x * W - w / 2)), y: Math.min(H - h, Math.max(0, cr.y * H - h / 2)), w, h };
}
function abrirMuestra(ref, m) {
  const carta = cartaKey(ref.carta);
  const f = $('#muestraForm'); f.reset();
  const propia = !!(m && (ref.muestras || []).some((x) => x.id === m.id));
  const forma = MU_FORMAS.some(([v]) => v === m?.forma) ? m.forma : (m?.ratio && !MU_ASP[m.forma] ? 'libre' : 'vertical');
  muCtx = { refId: ref.id, refNum: ref.ref, carta, alcance: m ? (propia ? 'ref' : 'carta') : 'ref', propia, id: m?.id || null, foto: m?.foto || null, archivo: null, fuente: null, forma: m ? forma : 'cuadrado', crop: m ? { x: 0.5, y: 0.5, s: 1, sh: 1 } : MU_CROP_DEFECTO(), zoom: 1, sucio: false };
  $('#muGaleria').hidden = true;
  // Muestra nueva: por defecto se usa la foto de la misma referencia que se está trabajando (el color que se ve, o el primero con foto).
  if (!m) {
    const cid = curColor(ref);
    const orden = [findColor(ref, cid), ...ref.colores].filter(Boolean);
    const foto = orden.map((c) => c.fotos?.frente || c.fotos?.espalda || c.fotos?.detalle).find(Boolean);
    if (foto) { muCtx.fuente = foto; muCtx.sucio = true; }
  }
  $('#muestraTitle').textContent = `${m ? 'Editar' : 'Nueva'} muestra · ref. ${ref.ref}`;
  muAlcancePintar();
  $('#muestraDelete').hidden = !m;
  refrescarListasColor();
  if (m) { f.nombre.value = m.nombre || ''; f.numero.value = m.numero || ''; }
  f.nombre.dataset.auto = f.numero.dataset.auto = '';
  muPintarFoto();
  $('#muestraDialog').returnValue = ''; $('#muestraDialog').showModal();
  requestAnimationFrame(muPintarFoto);
}
enlazarNombreNumero($('#muestraForm').nombre, $('#muestraForm').numero);
function elegirQuitar(m, ref, carta) {
  return new Promise((res) => {
    const d = $('#quitarMuDialog'); $('#quitarMuTxt').innerHTML = `La muestra <b>${esc(etiquetaMuestra(m))}</b> es de la carta ${esc(carta)} y la usan todas sus referencias. ¿Qué quieres hacer?`;
    $('#quitarMuRef').textContent = `Quitarla solo de la ref. ${ref.ref}`; $('#quitarMuCarta').textContent = `Eliminarla de toda la carta ${carta}`;
    d.returnValue = ''; d.showModal();
    d.addEventListener('close', () => res(d.returnValue === 'ref' || d.returnValue === 'carta' ? d.returnValue : null), { once: true });
  });
}
function muAlcancePintar() {
  const c = muCtx.carta;
  $('#muAlcance').innerHTML = [['ref', 'Solo esta referencia'], ['carta', c ? `Toda la carta ${c}` : 'Toda la carta (sin carta asignada)']].map(([v, l]) => `<button type="button" data-mua="${v}" class="${muCtx.alcance === v ? 'on' : ''}">${l}</button>`).join('');
  $('#muAlcanceTxt').textContent = muCtx.alcance === 'carta'
    ? `Se guarda en la carta ${c || ''} y la verán TODAS las referencias de esa carta. Si la cambias o la borras, cambia en todas.`
    : 'Solo se guarda en esta referencia. Las demás prendas no cambian.';
}
$('#muAlcance').addEventListener('click', (e) => { const b = e.target.closest('[data-mua]'); if (b) { muCtx.alcance = b.dataset.mua; muAlcancePintar(); } });
/* Elegir la foto entre las que ya están subidas en el muestrario (de cualquier prenda) */
function muGaleriaPintar() {
  const conFoto = state.refs.filter((r) => r.colores.some((c) => VISTAS.some(([v]) => c.fotos?.[v])));
  const sel = $('#muGalRef'); const actual = sel.value && conFoto.some((r) => r.id === sel.value) ? sel.value : (conFoto.some((r) => r.id === muCtx.refId) ? muCtx.refId : conFoto[0]?.id);
  sel.innerHTML = conFoto.map((r) => `<option value="${r.id}">Ref. ${esc(r.ref)} · ${esc(r.nombre)}</option>`).join('');
  sel.value = actual || '';
  const ref = findRef(actual);
  $('#muGalFotos').innerHTML = ref ? ref.colores.flatMap((c) => VISTAS.filter(([v]) => c.fotos?.[v]).map(([v, l]) =>
    `<button type="button" data-gsrc="${esc(c.fotos[v])}"><img src="${esc(c.fotos[v])}" alt="" loading="lazy"><span>${esc(nomNum(c))} · ${l}</span></button>`)).join('') : '';
  if (!conFoto.length) $('#muGalFotos').innerHTML = '<p class="pd-sub">Todavía no hay fotos subidas.</p>';
}
$('#muGalBtn').addEventListener('click', () => { const g = $('#muGaleria'); g.hidden = !g.hidden; if (!g.hidden) muGaleriaPintar(); });
$('#muGalRef').addEventListener('change', muGaleriaPintar);
$('#muGalFotos').addEventListener('click', (e) => {
  const b = e.target.closest('[data-gsrc]'); if (!b) return;
  muCtx.archivo = null; muCtx.url = null; muCtx.fuente = b.dataset.gsrc; muCtx.forma = 'cuadrado'; muCtx.crop = MU_CROP_DEFECTO(); muCtx.zoom = 1; muCtx.sucio = true;
  $('#muImg').dataset.src = ''; $('#muGaleria').hidden = true; muPintarFoto();
});
function muFuente() { return muCtx.archivo ? (muCtx.url || (muCtx.url = URL.createObjectURL(muCtx.archivo))) : (muCtx.fuente || muCtx.foto); }
// La foto se ajusta para verse ENTERA dentro del visor; al acercar, el visor se centra en el recuadro.
function muAjusta() {
  const im = $('#muImg'), v = $('#muView'); if (!im.naturalWidth) return;
  const maxH = Math.max(200, window.innerHeight * 0.4), fitW = Math.min(v.clientWidth - 2, maxH * im.naturalWidth / im.naturalHeight);
  $('#muPick').style.width = Math.round(fitW * muCtx.zoom) + 'px';
}
function muCentrar() {
  const im = $('#muImg'), v = $('#muView'), pk = $('#muPick'); if (!im.naturalWidth) return;
  const r = muRect(im.naturalWidth, im.naturalHeight), k = pk.clientWidth / im.naturalWidth;
  v.scrollLeft = (r.x + r.w / 2) * k - v.clientWidth / 2; v.scrollTop = (r.y + r.h / 2) * k - v.clientHeight / 2;
}
function muPintarFoto() {
  if (!muCtx) return;
  const src = muFuente();
  $('#muestraFoto').hidden = !!src; $('#muCrop').hidden = !src;
  $('#muestraFoto').innerHTML = `${ICON.up}<span>Haz clic, arrastra o pega (Ctrl+V) la foto del tejido o de la prenda</span>`;
  if (!src) return;
  const im = $('#muImg'); if (im.dataset.src !== src) { im.dataset.src = src; im.src = src; $('#muView').scrollTo(0, 0); }
  $('#muForma').innerHTML = MU_FORMAS.map(([v, l]) => `<button type="button" data-muf="${v}" class="${muCtx.forma === v ? 'on' : ''}">${l}</button>`).join('');
  const libre = muCtx.forma === 'libre';
  $('#muAnchoWrap').hidden = !libre; $('#muAltoWrap').hidden = !libre;
  $('#muTamWrap').querySelector('span').textContent = libre ? 'Ancho del recuadro' : 'Tamaño del recuadro';
  $('#muTam').value = Math.round(muCtx.crop.s * 100); $('#muAlto').value = Math.round(muCtx.crop.sh * 100);
  $('#muVista').value = muCtx.zoom;
  muAjusta(); muOverlay();
}
function muOverlay() {
  const im = $('#muImg'); if (!muCtx || !im.naturalWidth) return;
  const r = muRect(im.naturalWidth, im.naturalHeight), b = $('#muBox');
  b.style.left = r.x / im.naturalWidth * 100 + '%'; b.style.top = r.y / im.naturalHeight * 100 + '%';
  b.style.width = r.w / im.naturalWidth * 100 + '%'; b.style.height = r.h / im.naturalHeight * 100 + '%';
  // vista previa de cómo queda la muestra
  const cv = $('#muPrev'), ar = r.h / r.w, pw = ar > 1 ? Math.round(110 / ar) : 110, ph = ar > 1 ? 110 : Math.round(110 * ar);
  cv.width = Math.max(1, pw); cv.height = Math.max(1, ph);
  cv.getContext('2d').drawImage(im, r.x, r.y, r.w, r.h, 0, 0, cv.width, cv.height);
  $('#muPrevTxt').textContent = `Así queda · proporción ${r.w >= r.h ? (r.w / r.h).toFixed(2) + ' : 1' : '1 : ' + (r.h / r.w).toFixed(2)}`;
}
function muZoom(z) { muCtx.zoom = Math.min(8, Math.max(1, z)); muPintarFoto(); muCentrar(); }
function muMover(e) {
  const rc = $('#muPick').getBoundingClientRect();
  muCtx.crop.x = Math.min(1, Math.max(0, (e.clientX - rc.left) / rc.width)); muCtx.crop.y = Math.min(1, Math.max(0, (e.clientY - rc.top) / rc.height));
  muCtx.sucio = true; muOverlay();
}
$('#muImg').addEventListener('load', () => { if (muCtx) { muAjusta(); muOverlay(); } });
window.addEventListener('resize', () => { if (muCtx && $('#muestraDialog').open) muAjusta(); });
$('#muPick').addEventListener('pointerdown', (e) => { e.preventDefault(); $('#muPick').setPointerCapture(e.pointerId); $('#muPick').dataset.drag = '1'; muMover(e); });
$('#muPick').addEventListener('pointermove', (e) => { if ($('#muPick').dataset.drag) muMover(e); });
$('#muPick').addEventListener('pointerup', () => { delete $('#muPick').dataset.drag; });
$('#muForma').addEventListener('click', (e) => {
  const b = e.target.closest('[data-muf]'); if (!b) return;
  const im = $('#muImg');
  if (b.dataset.muf === 'libre' && im.naturalWidth) { const r = muRect(im.naturalWidth, im.naturalHeight); muCtx.crop.s = r.w / im.naturalWidth; muCtx.crop.sh = r.h / im.naturalHeight; }
  muCtx.forma = b.dataset.muf; muCtx.sucio = true; muPintarFoto();
});
$('#muTam').addEventListener('input', (e) => { muCtx.crop.s = +e.target.value / 100; muCtx.sucio = true; muOverlay(); });
$('#muAlto').addEventListener('input', (e) => { muCtx.crop.sh = +e.target.value / 100; muCtx.sucio = true; muOverlay(); });
$('#muVista').addEventListener('input', (e) => muZoom(+e.target.value));
$('#muMas').addEventListener('click', () => muZoom(muCtx.zoom + 1));
$('#muMenos').addEventListener('click', () => muZoom(muCtx.zoom - 1));
$('#muCambiar').addEventListener('click', () => muFile.click());
const muFile = document.createElement('input'); muFile.type = 'file'; muFile.accept = 'image/*';
function muNuevoArchivo(f) { muCtx.archivo = f; muCtx.url = null; muCtx.fuente = null; muCtx.forma = 'cuadrado'; muCtx.crop = MU_CROP_DEFECTO(); muCtx.zoom = 1; muCtx.sucio = true; $('#muImg').dataset.src = ''; muPintarFoto(); }
muFile.addEventListener('change', () => { if (muFile.files[0]) muNuevoArchivo(muFile.files[0]); muFile.value = ''; });
$('#muestraFoto').addEventListener('click', () => muFile.click());
$('#muestraFoto').addEventListener('dragover', (e) => e.preventDefault());
$('#muestraFoto').addEventListener('drop', (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f?.type.startsWith('image/')) muNuevoArchivo(f); });
$('#muCrop').addEventListener('dragover', (e) => e.preventDefault());
$('#muCrop').addEventListener('drop', (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f?.type.startsWith('image/')) muNuevoArchivo(f); });
$('#muestraDialog').addEventListener('paste', (e) => { const f = imagenDelPortapapeles(e.clipboardData); if (f) { e.preventDefault(); muNuevoArchivo(f); } });
// Recorta la foto con el recuadro elegido y devuelve el archivo listo para subir (con su proporción alto/ancho).
async function muRecortada() {
  const im = await cargarImg(muFuente()); const r = muRect(im.naturalWidth, im.naturalHeight);
  const ow = Math.min(700, Math.round(r.w)), oh = Math.max(1, Math.round(ow * r.h / r.w));
  const cv = document.createElement('canvas'); cv.width = ow; cv.height = oh;
  const x = cv.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, r.x, r.y, r.w, r.h, 0, 0, ow, oh);
  const blob = await new Promise((res) => cv.toBlob(res, 'image/jpeg', 0.92));
  return { blob, ratio: oh / ow };
}
$('#muestraDialog').addEventListener('close', async () => {
  const rv = $('#muestraDialog').returnValue; const f = $('#muestraForm'); const { carta, id } = muCtx;
  if (rv === 'ok') {
    const nombre = f.nombre.value.trim().toUpperCase(), numero = f.numero.value.trim();
    let foto = muCtx.foto; const forma = muCtx.forma; let ratio = null;
    try {
      if (muFuente() && (muCtx.archivo || muCtx.sucio)) { toast('Subiendo muestra…'); const rc = await muRecortada(); ratio = rc.ratio; foto = await Store.uploadFoto(rc.blob); }
    } catch (e) { toast(e.message || 'No se pudo subir la foto', true); return; }
    if (muCtx.alcance === 'carta' && !carta) { toast('Esa referencia no tiene carta: asígnala en Editar o elige «Solo esta referencia»', true); return; }
    const alc = muCtx.alcance, refId = muCtx.refId;
    mutate((s) => {
      s.cartas = s.cartas || {};
      const rr = s.refs.find((x) => x.id === refId); if (!rr) return;
      rr.muestras = rr.muestras || []; rr.muestrasOcultas = rr.muestrasOcultas || [];
      const datos = (base) => ({ ...base, nombre, numero, foto, forma, ratio: ratio || base.ratio });
      const enCarta = carta && id && (s.cartas[carta]?.muestras || []).find((m) => m.id === id);
      const propiaEx = id && rr.muestras.find((m) => m.id === id);
      if (alc === 'carta') {
        const c = (s.cartas[carta] = s.cartas[carta] || { muestras: [] });
        if (propiaEx) { rr.muestras = rr.muestras.filter((m) => m.id !== id); c.muestras.push(datos(propiaEx)); }   // pasa de la referencia a la carta
        else if (enCarta) Object.assign(enCarta, datos(enCarta));
        else c.muestras.push(datos({ id: 'm' + uid() }));
      } else {
        if (propiaEx) Object.assign(propiaEx, datos(propiaEx));
        else if (enCarta) { if (!rr.muestrasOcultas.includes(id)) rr.muestrasOcultas.push(id); rr.muestras.push(datos({ id: 'm' + uid() })); }   // copia propia; la de la carta queda para las demás
        else rr.muestras.push(datos({ id: 'm' + uid() }));
      }
      // el número es el mismo para el mismo color: se aplica a los colores de las prendas con ese nombre
      enlazarNumero(s, nombre, numero);
    }, id ? 'Muestra actualizada' : `Muestra ${[nombre, numero].join(' ').trim()} añadida ${alc === 'carta' ? 'a la carta ' + carta : 'a la ref. ' + muCtx.refNum}`);
  } else if (rv === 'delete' && id) {
    const ref = findRef(muCtx.refId); if (!ref) return;
    const propia = (ref.muestras || []).find((x) => x.id === id);
    const m = propia || (state.cartas?.[carta]?.muestras || []).find((x) => x.id === id); if (!m) return;
    if (propia) {
      if (await confirmar(`¿Eliminar la muestra ${etiquetaMuestra(m)} de la ref. ${ref.ref}?`))
        borrar({ tipo: 'muestra', propia: true, refId: ref.id, ref: ref.ref, data: m }, (s) => { const r = s.refs.find((x) => x.id === ref.id); if (r) r.muestras = r.muestras.filter((x) => x.id !== id); }, `Muestra ${etiquetaMuestra(m)} eliminada`);
    } else {
      const op = await elegirQuitar(m, ref, carta);
      if (op === 'ref') {
        await mutate((s) => { const r = s.refs.find((x) => x.id === ref.id); if (r && !(r.muestrasOcultas || []).includes(id)) (r.muestrasOcultas = r.muestrasOcultas || []).push(id); });
        toast(`Muestra ${etiquetaMuestra(m)} quitada solo de la ref. ${ref.ref}`, false, { texto: 'Deshacer', fn: () => mutate((s) => { const r = s.refs.find((x) => x.id === ref.id); if (r) r.muestrasOcultas = (r.muestrasOcultas || []).filter((x) => x !== id); }) });
      } else if (op === 'carta') {
        borrar({ tipo: 'muestra', carta, data: m }, (s) => { const c = s.cartas?.[carta]; if (c) c.muestras = c.muestras.filter((x) => x.id !== id); }, `Muestra ${etiquetaMuestra(m)} eliminada de toda la carta`);
      }
    }
  }
});

/* ---------- Complementos de la referencia: añadir / editar ---------- */
/* ---------- Elegir el tono exacto de un color sobre la foto, con zoom ---------- */
const TONO_AREAS = [[0.004, 'Punto'], [0.012, 'Pequeña'], [0.03, 'Media'], [0.06, 'Grande']];
let tnCtx = null;
function abrirTono(ref, cid, vista) {
  const c = findColor(ref, cid); const url = c?.fotos?.[vista]; if (!url) return;
  tnCtx = { refId: ref.id, cid, hex: c.hex, area: 0.012, zoom: 1, pt: null };
  $('#tonoTitle').textContent = `Tono exacto · ${c.nombre} · ref. ${ref.ref}`;
  const im = $('#tonoImg'); im.onload = () => tnPintar(); im.src = url; $('#tonoPick').parentElement.scrollTo(0, 0);
  $('#tonoMarca').hidden = true;
  $('#tonoDialog').returnValue = ''; $('#tonoDialog').showModal(); tnPintar();
}
function tnPintar() {
  if (!tnCtx) return;
  $('#tonoZoom').value = tnCtx.zoom; $('#tonoPick').style.width = tnCtx.zoom * 100 + '%';
  $('#tonoZoomVal').textContent = `×${tnCtx.zoom}`;
  $('#tonoAreas').innerHTML = TONO_AREAS.map(([v, l]) => `<button type="button" data-ta="${v}" class="${tnCtx.area === v ? 'on' : ''}">${l}</button>`).join('');
  $('#tonoNuevo').style.background = tnCtx.hex; $('#tonoHex').value = tnCtx.hex;
  const m = $('#tonoMarca');
  if (tnCtx.pt) { m.hidden = false; m.style.left = tnCtx.pt.x * 100 + '%'; m.style.top = tnCtx.pt.y * 100 + '%'; const r = tnCtx.area * 100 / 1; m.style.width = m.style.height = Math.max(10, r * 2 * tnCtx.zoom * 3) + 'px'; }
}
function tnMuestrear(e) {
  const img = $('#tonoImg'); if (!img.naturalWidth) return;
  const rc = $('#tonoPick').getBoundingClientRect();
  const fx = Math.min(1, Math.max(0, (e.clientX - rc.left) / rc.width)), fy = Math.min(1, Math.max(0, (e.clientY - rc.top) / rc.height));
  const r = Math.max(2, Math.round(Math.min(img.naturalWidth, img.naturalHeight) * tnCtx.area));
  const cv = document.createElement('canvas'); cv.width = cv.height = 2 * r; const x = cv.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, fx * img.naturalWidth - r, fy * img.naturalHeight - r, 2 * r, 2 * r, 0, 0, 2 * r, 2 * r);
  const d = x.getImageData(0, 0, 2 * r, 2 * r).data; let R = 0, G = 0, B = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) { R += d[i]; G += d[i + 1]; B += d[i + 2]; n++; }
  tnCtx.hex = '#' + [R, G, B].map((v) => Math.round(v / n).toString(16).padStart(2, '0')).join('');
  tnCtx.pt = { x: fx, y: fy }; tnPintar();
}
$('#tonoPick').addEventListener('pointerdown', (e) => { e.preventDefault(); $('#tonoPick').setPointerCapture(e.pointerId); $('#tonoPick').dataset.drag = '1'; tnMuestrear(e); });
$('#tonoPick').addEventListener('pointermove', (e) => { if ($('#tonoPick').dataset.drag) tnMuestrear(e); });
$('#tonoPick').addEventListener('pointerup', () => { delete $('#tonoPick').dataset.drag; });
// Al acercar o alejar, la vista se queda centrada en el mismo punto (o en el último punto tocado).
function tnZoom(z) {
  const v = $('#tonoPick').parentElement;
  const fx = tnCtx.pt ? tnCtx.pt.x : (v.scrollLeft + v.clientWidth / 2) / v.scrollWidth;
  const fy = tnCtx.pt ? tnCtx.pt.y : (v.scrollTop + v.clientHeight / 2) / v.scrollHeight;
  tnCtx.zoom = Math.min(10, Math.max(1, z)); tnPintar();
  v.scrollLeft = fx * v.scrollWidth - v.clientWidth / 2; v.scrollTop = fy * v.scrollHeight - v.clientHeight / 2;
}
$('#tonoZoom').addEventListener('input', (e) => tnZoom(+e.target.value));
$('#tonoMas').addEventListener('click', () => tnZoom(tnCtx.zoom + 1));
$('#tonoMenos').addEventListener('click', () => tnZoom(tnCtx.zoom - 1));
$('#tonoAreas').addEventListener('click', (e) => { const b = e.target.closest('[data-ta]'); if (b) { tnCtx.area = +b.dataset.ta; tnPintar(); } });
$('#tonoHex').addEventListener('input', (e) => { if (/^#[0-9a-f]{6}$/i.test(e.target.value)) { tnCtx.hex = e.target.value; $('#tonoNuevo').style.background = tnCtx.hex; } });
$('#tonoDialog').addEventListener('close', () => {
  const t = tnCtx; if (!t || $('#tonoDialog').returnValue !== 'ok') { tnCtx = null; return; }
  mutate((s) => { const r = s.refs.find((x) => x.id === t.refId); const c = r && findColor(r, t.cid); if (c) c.hex = t.hex; }, 'Tono del color guardado');
  tnCtx = null;
});

/* ---------- Quitar o cambiar el fondo de una foto ---------- */
const FONDOS = [['quitar', 'Transparente', null], ['#ffffff', 'Blanco', '#ffffff'], ['#f4efe6', 'Crema', '#f4efe6'], ['#e9e9e9', 'Gris claro', '#e9e9e9'], ['#111111', 'Negro', '#111111'], ['otro', 'Otro color…', null]];
let fdCtx = null;
async function abrirFondo(ref, cid, vista) {
  const c = findColor(ref, cid); const url = c?.fotos?.[vista]; if (!url) return;
  fdCtx = { refId: ref.id, cid, vista, url, fondo: '#ffffff', otro: '#cfd8dc', tol: 28, suave: true };
  $('#fondoTitle').textContent = `Fondo de la foto · ${vista} · ${c.nombre}`;
  $('#fondoMsg').textContent = 'Cargando…';
  try {
    const im = await cargarImg(url);
    const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight));
    const w = Math.max(1, Math.round(im.naturalWidth * k)), h = Math.max(1, Math.round(im.naturalHeight * k));
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, w, h);
    fdCtx.w = w; fdCtx.h = h; fdCtx.data = x.getImageData(0, 0, w, h);
  } catch { toast('No se pudo abrir la foto para editarla', true); fdCtx = null; return; }
  $('#fondoRange').value = fdCtx.tol; $('#fondoSuave').checked = true;
  $('#fondoDialog').returnValue = ''; $('#fondoDialog').showModal();
  fdRender();
}
// Quita el fondo: parte de los bordes y se extiende por los píxeles parecidos al color del fondo.
function fdComponer(max) {
  const { w, h, data, tol } = fdCtx;
  const src = data.data, N = w * h;
  const px = (x, y) => { const i = (y * w + x) * 4; return [src[i], src[i + 1], src[i + 2]]; };
  const esq = [px(0, 0), px(w - 1, 0), px(0, h - 1), px(w - 1, h - 1), px(w >> 1, 0), px(w >> 1, h - 1)];
  const bg = [0, 1, 2].map((j) => esq.reduce((a, e) => a + e[j], 0) / esq.length);
  const dist = (i) => Math.max(Math.abs(src[i] - bg[0]), Math.abs(src[i + 1] - bg[1]), Math.abs(src[i + 2] - bg[2]));
  const fondo = new Uint8Array(N), pila = [];
  const empuja = (x, y) => { const p = y * w + x; if (!fondo[p] && dist(p * 4) <= tol) { fondo[p] = 1; pila.push(p); } };
  for (let x = 0; x < w; x++) { empuja(x, 0); empuja(x, h - 1); }
  for (let y = 0; y < h; y++) { empuja(0, y); empuja(w - 1, y); }
  while (pila.length) {
    const p = pila.pop(), x = p % w, y = (p - x) / w;
    if (x > 0) empuja(x - 1, y); if (x < w - 1) empuja(x + 1, y); if (y > 0) empuja(x, y - 1); if (y < h - 1) empuja(x, y + 1);
  }
  // alfa: 0 en el fondo; borde suavizado con un desenfoque de 1 píxel sobre la máscara
  const alfa = new Float32Array(N);
  for (let p = 0; p < N; p++) alfa[p] = fondo[p] ? 0 : 1;
  if (fdCtx.suave) {
    const b = new Float32Array(N);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let a = 0, n = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < w && yy < h) { a += alfa[yy * w + xx]; n++; } }
      b[y * w + x] = a / n;
    }
    for (let p = 0; p < N; p++) alfa[p] = b[p];
  }
  const k = max ? Math.min(1, max / Math.max(w, h)) : 1;
  const cv = document.createElement('canvas'); cv.width = Math.round(w * k); cv.height = Math.round(h * k);
  const out = document.createElement('canvas'); out.width = w; out.height = h;
  const oc = out.getContext('2d'); const im = oc.createImageData(w, h);
  const col = fdCtx.fondo === 'otro' ? fdCtx.otro : fdCtx.fondo;
  const rgb = col === 'quitar' ? null : [1, 3, 5].map((i) => parseInt(col.slice(i, i + 2), 16));
  for (let p = 0, i = 0; p < N; p++, i += 4) {
    const a = alfa[p];
    if (rgb) { im.data[i] = src[i] * a + rgb[0] * (1 - a); im.data[i + 1] = src[i + 1] * a + rgb[1] * (1 - a); im.data[i + 2] = src[i + 2] * a + rgb[2] * (1 - a); im.data[i + 3] = 255; }
    else { im.data[i] = src[i]; im.data[i + 1] = src[i + 1]; im.data[i + 2] = src[i + 2]; im.data[i + 3] = Math.round(a * 255); }
  }
  oc.putImageData(im, 0, 0);
  const x2 = cv.getContext('2d'); x2.imageSmoothingQuality = 'high'; x2.drawImage(out, 0, 0, cv.width, cv.height);
  return cv;
}
function fdRender() {
  if (!fdCtx) return;
  $('#fondoMsg').textContent = '';
  const cv = fdComponer(700);
  const box = $('#fondoPrev'); box.innerHTML = ''; cv.className = 'fd-cv'; box.appendChild(cv);
  $('#fondoOpts').innerHTML = FONDOS.map(([v, l, hex]) => `<button type="button" data-fd="${v}" class="${fdCtx.fondo === v ? 'on' : ''}">${hex ? `<span class="sw" style="background:${hex}"></span>` : ''}${l}</button>`).join('');
  $('#fondoOtro').hidden = fdCtx.fondo !== 'otro'; $('#fondoOtro').value = fdCtx.otro;
  $('#fondoRangeVal').textContent = fdCtx.tol;
}
$('#fondoOpts').addEventListener('click', (e) => { const b = e.target.closest('[data-fd]'); if (b && fdCtx) { fdCtx.fondo = b.dataset.fd; fdRender(); } });
$('#fondoOtro').addEventListener('input', (e) => { fdCtx.otro = e.target.value; fdRender(); });
$('#fondoRange').addEventListener('input', (e) => { fdCtx.tol = +e.target.value; fdRender(); });
$('#fondoSuave').addEventListener('change', (e) => { fdCtx.suave = e.target.checked; fdRender(); });
$('#fondoDialog').addEventListener('close', async () => {
  const ctx = fdCtx; if (!ctx || $('#fondoDialog').returnValue !== 'ok') { fdCtx = null; return; }
  try {
    toast('Guardando foto…');
    const transp = ctx.fondo === 'quitar';
    const blob = await new Promise((r) => fdComponer(0).toBlob(r, transp ? 'image/png' : 'image/jpeg', 0.93));
    const url = await Store.uploadFoto(blob);
    await mutate((s) => {
      const r = s.refs.find((x) => x.id === ctx.refId); const c = r && findColor(r, ctx.cid);
      if (!c) return;
      if (c.fotos[ctx.vista]) aPapelera(s, { tipo: 'foto', refId: r.id, ref: r.ref, colorId: c.id, color: c.nombre, vista: ctx.vista, url: c.fotos[ctx.vista] });
      c.fotos[ctx.vista] = url;
    }, 'Fondo cambiado (la foto anterior está en la Papelera)');
  } catch (e) { console.error(e); toast(e.message || 'No se pudo guardar la foto', true); }
  fdCtx = null;
});

let cpCtx = null;
function abrirComp(ref, c) {
  const f = $('#compForm'); f.reset();
  cpCtx = { refId: ref.id, id: c?.id || null, foto: c?.foto || null, archivo: null };
  $('#compTitle').textContent = c ? `Editar complemento · ref. ${ref.ref}` : `Nuevo complemento · ref. ${ref.ref}`;
  $('#compDelete').hidden = !c;
  if (c) f.nombre.value = c.nombre || '';
  cpPintarFoto();
  $('#compDialog').returnValue = ''; $('#compDialog').showModal();
}
function cpPintarFoto() {
  const src = cpCtx.archivo ? URL.createObjectURL(cpCtx.archivo) : cpCtx.foto;
  $('#compFoto').innerHTML = src ? `<img src="${esc(src)}" alt="">` : `${ICON.up}<span>Haz clic, arrastra o pega (Ctrl+V) la foto del complemento</span>`;
}
const cpFile = document.createElement('input'); cpFile.type = 'file'; cpFile.accept = 'image/*';
cpFile.addEventListener('change', () => { if (cpFile.files[0]) { cpCtx.archivo = cpFile.files[0]; cpPintarFoto(); } cpFile.value = ''; });
$('#compFoto').addEventListener('click', () => cpFile.click());
$('#compFoto').addEventListener('dragover', (e) => e.preventDefault());
$('#compFoto').addEventListener('drop', (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f?.type.startsWith('image/')) { cpCtx.archivo = f; cpPintarFoto(); } });
$('#compDialog').addEventListener('paste', (e) => { const f = imagenDelPortapapeles(e.clipboardData); if (f) { e.preventDefault(); cpCtx.archivo = f; cpPintarFoto(); } });
$('#compDialog').addEventListener('close', async () => {
  const rv = $('#compDialog').returnValue; const f = $('#compForm'); const { refId, id } = cpCtx;
  if (rv === 'ok') {
    const nombre = f.nombre.value.trim().toUpperCase();
    let foto = cpCtx.foto;
    try {
      if (cpCtx.archivo) { toast('Subiendo complemento…'); foto = await Store.uploadFoto(await prepararImagen(cpCtx.archivo)); }
    } catch (e) { toast(e.message || 'No se pudo subir la foto', true); return; }
    mutate((s) => {
      const r = s.refs.find((x) => x.id === refId); if (!r) return;
      r.complementos = r.complementos || [];
      const ex = id && r.complementos.find((c) => c.id === id);
      if (ex) Object.assign(ex, { nombre, foto });
      else r.complementos.push({ id: 'k' + uid(), nombre, foto });
    }, id ? 'Complemento actualizado' : `Complemento ${nombre} añadido`.replace('  ', ' '));
  } else if (rv === 'delete' && id) {
    const r = findRef(refId); const c = (r?.complementos || []).find((x) => x.id === id);
    if (c && (await confirmar(`¿Eliminar el complemento ${c.nombre || ''} de la ref. ${r.ref}?`)))
      borrar({ tipo: 'complemento', refId, ref: r.ref, data: c }, (s) => { const rr = s.refs.find((x) => x.id === refId); if (rr) rr.complementos = (rr.complementos || []).filter((x) => x.id !== id); }, `Complemento ${c.nombre || ''} eliminado`);
  }
});

let refEditId = null;
function abrirRef(ref, galga) {
  const f = $('#refForm'); f.reset(); refEditId = ref?.id || null;
  $('#refDialogTitle').textContent = ref ? `Editar ref. ${ref.ref}` : 'Nueva referencia';
  f.querySelectorAll('.only-new').forEach((el) => (el.hidden = !!ref));
  if (ref) ['ref', 'nombre', 'marca', 'galga', 'carta', 'composicion', 'complemento'].forEach((k) => (f[k].value = ref[k] || ''));
  else if (galga) f.galga.value = galga;
  tonoRef.refrescar(); refrescarListasColor(); f.color.dataset.auto = f.numero.dataset.auto = '';
  $('#refDialog').returnValue = ''; $('#refDialog').showModal();
}
$('#refDialog').addEventListener('close', () => {
  if ($('#refDialog').returnValue !== 'ok') return;
  const f = $('#refForm');
  const v = (k) => f[k].value.trim();
  const datos = { ref: v('ref'), nombre: v('nombre').toUpperCase(), marca: v('marca'), galga: v('galga'), carta: v('carta').toUpperCase(), composicion: v('composicion').toUpperCase(), complemento: v('complemento').toUpperCase() };
  if (refEditId) {
    const id = refEditId;
    mutate((s) => Object.assign(s.refs.find((r) => r.id === id) || {}, datos), 'Referencia actualizada');
  } else {
    const nueva = { id: 'r' + uid(), ...datos, colores: [{ id: 'c' + uid(), nombre: v('color').toUpperCase() || 'SIN COLOR', hex: f.hex.value, numero: (f.numero.value || '').trim(), fotos: {} }], notas: [] };
    ui.galga = ui.galga === 'todas' ? 'todas' : datos.galga;
    mutate((s) => { s.refs.push(nueva); enlazarNumero(s, nueva.colores[0].nombre, nueva.colores[0].numero); }, 'Referencia creada').then(() => {
      document.querySelector(`.ref[data-id="${nueva.id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
});

let colorCtx = null;
function abrirColor(ref, color) {
  const f = $('#colorForm'); f.reset();
  colorCtx = { refId: ref.id, colorId: color?.id || null };
  $('#colorDialogTitle').textContent = color ? `Editar color · ${ref.ref}` : `Nuevo color · ${ref.ref}`;
  $('#colorDeleteBtn').hidden = !color || ref.colores.length < 2;
  if (color) { f.nombre.value = color.nombre; f.hex.value = color.hex; f.numero.value = color.numero || ''; }
  colorCtx.numAuto = !color || !color.numero; refrescarListasColor();
  f.nombre.dataset.auto = f.numero.dataset.auto = '';
  const foto = color && (color.fotos?.frente || color.fotos?.espalda || color.fotos?.detalle);
  $('#colorFotoWrap').hidden = !foto;
  if (foto) { $('#colorFotoImg').src = foto; colorCtx.foto = foto; }
  tonoColor.refrescar();
  $('#colorDialog').returnValue = ''; $('#colorDialog').showModal();
}
$('#colorDialog').addEventListener('close', async () => {
  const rv = $('#colorDialog').returnValue; const f = $('#colorForm'); const { refId, colorId } = colorCtx;
  if (rv === 'ok') {
    const nombre = f.nombre.value.trim().toUpperCase() || 'SIN COLOR'; const hex = f.hex.value; const numero = f.numero.value.trim();
    const mismoNumero = (s) => enlazarNumero(s, nombre, numero);
    if (colorId) mutate((s) => { const c = findColor(s.refs.find((r) => r.id === refId), colorId); if (c) Object.assign(c, { nombre, hex, numero }); mismoNumero(s); }, 'Color actualizado');
    else {
      const id = 'c' + uid(); ui.color[refId] = id; ui.vista[refId] = 'frente';
      mutate((s) => { s.refs.find((r) => r.id === refId)?.colores.push({ id, nombre, hex, numero, fotos: {} }); mismoNumero(s); }, `Color ${nombre} agregado`);
    }
  } else if (rv === 'delete' && colorId) {
    const ref = findRef(refId); const c = findColor(ref, colorId);
    if (await confirmar(`¿Eliminar el color ${c.nombre} de la ref. ${ref.ref} con sus fotos?`)) {
      delete ui.color[refId];
      borrar({ tipo: 'color', refId, ref: ref.ref, data: c, color: c.nombre },
        (s) => { const r = s.refs.find((x) => x.id === refId); r.colores = r.colores.filter((x) => x.id !== colorId); }, `Color ${c.nombre} eliminado`);
    }
  }
});

/* ---------------- Eventos del catálogo ---------------- */
$('#catalog').addEventListener('click', async (e) => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act;
  if (act === 'add-ref') return abrirRef(null, el.dataset.galga);
  const card = el.closest('.ref'); if (!card) return;
  const ref = findRef(card.dataset.id); if (!ref) return;
  const cid = el.dataset.color; const vista = el.dataset.vista;

  switch (act) {
    case 'pick-color':
      ui.color[ref.id] = cid; render(); break;
    case 'edit-color':
      e.stopPropagation(); abrirColor(ref, findColor(ref, cid)); break;
    case 'add-color': abrirColor(ref, null); break;
    case 'vista': ui.vista[ref.id] = vista; render(); break;
    case 'upload':
      uploadTarget = [ref.id, cid, vista]; $('#fileInput').click(); break;
    case 'paste': pegarDesdeBoton(ref.id, cid, vista); break;
    case 'add-comp': abrirComp(ref, null); break;
    case 'edit-comp': abrirComp(ref, (ref.complementos || []).find((c) => c.id === el.dataset.m)); break;
    case 'add-muestra': abrirMuestra(ref, null); break;
    case 'edit-muestra': abrirMuestra(ref, muestrasDe(ref).find((m) => m.id === el.dataset.m)); break;
    case 'download': {
      const c = findColor(ref, cid); descargar(c.fotos[vista], nombreArchivo(ref, c, vista)); break;
    }
    case 'download-all': {
      const c = findColor(ref, curColor(ref));
      const fotos = VISTAS.filter(([k]) => c?.fotos?.[k]);
      if (!fotos.length) { toast('Este color aún no tiene fotos', true); break; }
      for (const [k] of fotos) { await descargar(c.fotos[k], nombreArchivo(ref, c, k)); await new Promise((r) => setTimeout(r, 350)); }
      break;
    }
    case 'print': imprimir(ref); break;
    case 'zoom': lbOpen(ref, curColor(ref), curVista(ref)); break;
    case 'fondo': abrirFondo(ref, cid, vista); break;
    case 'tono': abrirTono(ref, cid, vista); break;
    case 'del-foto': {
      const c = findColor(ref, cid);
      if (await confirmar(`¿Quitar la foto de ${vista} (${c.nombre}) de la ref. ${ref.ref}?`))
        borrar({ tipo: 'foto', refId: ref.id, ref: ref.ref, colorId: cid, color: c.nombre, vista, url: c.fotos[vista] },
          (s) => { const cc = findColor(s.refs.find((r) => r.id === ref.id), cid); if (cc?.fotos) delete cc.fotos[vista]; }, 'Foto quitada');
      break;
    }
    case 'edit-ref': abrirRef(ref); break;
    case 'del-ref':
      if (await confirmar(`¿Eliminar la referencia ${ref.ref} · ${ref.nombre}? Irá a la papelera con sus colores, fotos y notas.`))
        borrar({ tipo: 'ref', data: ref, ref: ref.ref, nombre: ref.nombre },
          (s) => { s.refs = s.refs.filter((r) => r.id !== ref.id); }, `Ref. ${ref.ref} eliminada`);
      break;
    case 'add-note': {
      const ta = card.querySelector('[data-note-input]'); const texto = ta.value.trim();
      if (!texto) { ta.focus(); toast('Escribe una nota primero', true); break; }
      const nota = { id: 'n' + uid(), texto, fecha: new Date().toISOString() };
      ui.drafts[ref.id] = ''; ta.value = '';
      mutate((s) => { const r = s.refs.find((x) => x.id === ref.id); (r.notas = r.notas || []).push(nota); }, 'Nota guardada');
      break;
    }
    case 'del-note': {
      const nid = el.dataset.note;
      if (await confirmar('¿Borrar esta nota?'))
        borrar({ tipo: 'nota', refId: ref.id, ref: ref.ref, data: (ref.notas || []).find((n) => n.id === nid) },
          (s) => { const r = s.refs.find((x) => x.id === ref.id); r.notas = (r.notas || []).filter((n) => n.id !== nid); }, 'Nota borrada');
      break;
    }
  }
});

$('#catalog').addEventListener('input', (e) => {
  if (e.target.matches('[data-note-input]')) ui.drafts[e.target.closest('.ref').dataset.id] = e.target.value;
});
$('#catalog').addEventListener('keydown', (e) => {
  if (e.target.matches('[data-note-input]') && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.target.closest('.ref').querySelector('[data-act="add-note"]').click();
  }
});

/* ---------- Pegar imágenes copiadas (Ctrl+V / Cmd+V o botón «Pegar») ---------- */
let destinoPegar = null; // última foto sobre la que se pasó el ratón o se hizo clic
const marcarDestino = (st) => {
  if (!st) return;
  document.querySelectorAll('.stage.paste-target').forEach((x) => x !== st && x.classList.remove('paste-target'));
  st.classList.add('paste-target');
  destinoPegar = [st.closest('.ref').dataset.id, st.dataset.color, st.dataset.vista];
};
$('#catalog').addEventListener('mouseover', (e) => marcarDestino(e.target.closest('[data-drop]')));
$('#catalog').addEventListener('focusin', (e) => marcarDestino(e.target.closest('[data-drop]')));
$('#catalog').addEventListener('click', (e) => marcarDestino(e.target.closest('[data-drop]')), true);

function imagenDelPortapapeles(dt) {
  for (const it of dt?.items || []) if (it.kind === 'file' && it.type.startsWith('image/')) return it.getAsFile();
  for (const f of dt?.files || []) if (f.type.startsWith('image/')) return f;
  return null;
}
document.addEventListener('paste', (e) => {
  if (!state || $('#app').hidden || document.querySelector('dialog[open]')) return;
  const img = imagenDelPortapapeles(e.clipboardData);
  if (!img) return;                                   // texto normal: se pega como siempre
  e.preventDefault();
  if (!destinoPegar || !document.querySelector(`.ref[data-id="${destinoPegar[0]}"]`)) {
    toast('Pasa el ratón por encima de la foto donde quieres pegarla y vuelve a pegar', true); return;
  }
  const [refId, colorId, vista] = destinoPegar;
  const ref = findRef(refId); const c = ref && findColor(ref, colorId);
  if (!c) return;
  subirFoto(img, refId, colorId, vista);
});
async function pegarDesdeBoton(refId, colorId, vista) {
  destinoPegar = [refId, colorId, vista];
  if (!navigator.clipboard?.read) { toast('Tu navegador no permite este botón: copia la imagen y pulsa Ctrl+V (Cmd+V en Mac)', true); return; }
  try {
    const items = await navigator.clipboard.read();
    for (const it of items) {
      const tipo = it.types.find((t) => t.startsWith('image/'));
      if (tipo) {
        const blob = await it.getType(tipo);
        return subirFoto(new File([blob], 'pegada.' + (tipo.split('/')[1] || 'png'), { type: tipo }), refId, colorId, vista);
      }
    }
    toast('No hay ninguna imagen copiada. Copia una imagen (clic derecho › Copiar imagen) y vuelve a intentarlo.', true);
  } catch (err) {
    console.warn(err);
    toast('No se pudo leer el portapapeles. Permite el acceso o pulsa Ctrl+V (Cmd+V en Mac) sobre la foto.', true);
  }
}

// Arrastrar y soltar fotos
['dragenter', 'dragover'].forEach((ev) => $('#catalog').addEventListener(ev, (e) => {
  const st = e.target.closest('[data-drop]'); if (!st) return;
  e.preventDefault(); st.classList.add('drag');
}));
['dragleave', 'drop'].forEach((ev) => $('#catalog').addEventListener(ev, (e) => {
  const st = e.target.closest('[data-drop]'); if (!st) return;
  e.preventDefault(); st.classList.remove('drag');
  if (ev === 'drop') {
    const f = e.dataTransfer.files[0];
    if (f) subirFoto(f, st.closest('.ref').dataset.id, st.dataset.color, st.dataset.vista);
  }
}));

/* ---------------- Barra de herramientas ---------------- */
$('#galgaTabs').addEventListener('click', (e) => {
  const b = e.target.closest('[data-galga]'); if (!b) return;
  ui.galga = b.dataset.galga; render();
});
$('#brandFilter').addEventListener('click', (e) => {
  const b = e.target.closest('[data-brand]'); if (!b) return;
  ui.marca = b.dataset.brand;
  document.querySelectorAll('#brandFilter button').forEach((x) => x.classList.toggle('on', x === b));
  render();
});
let searchT;
$('#search').addEventListener('input', (e) => {
  clearTimeout(searchT);
  searchT = setTimeout(() => { ui.q = e.target.value.trim().toLowerCase(); render(); }, 150);
});
$('#addRefBtn').addEventListener('click', () => abrirRef(null, ui.galga !== 'todas' ? ui.galga : '3'));
/* ---------- Diálogo de papelera y versiones ---------- */
const TIPO_TXT = { ref: 'Referencia', color: 'Color', nota: 'Nota', foto: 'Foto', muestra: 'Muestra', complemento: 'Complemento' };
function describir(p) {
  if (p.tipo === 'ref') return `<b>Ref. ${esc(p.ref)}</b> · ${esc(p.nombre || '')}`;
  if (p.tipo === 'color') return `<b>${esc(p.color)}</b> · ref. ${esc(p.ref)}`;
  if (p.tipo === 'nota') return `“${esc((p.data?.texto || '').slice(0, 90))}${(p.data?.texto || '').length > 90 ? '…' : ''}” · ref. ${esc(p.ref)}`;
  if (p.tipo === 'foto') return `${esc(p.vista)} · ${esc(p.color)} · ref. ${esc(p.ref)}`;
  if (p.tipo === 'muestra') return `<b>${esc(etiquetaMuestra(p.data || {}))}</b> · ${p.propia ? 'ref. ' + esc(p.ref) : 'carta ' + esc(p.carta)}`;
  if (p.tipo === 'complemento') return `<b>${esc(p.data?.nombre || 'Complemento')}</b> · ref. ${esc(p.ref)}`;
  return '';
}
function renderPapelera() {
  const items = state.papelera || [];
  $('#trashCount').textContent = items.length ? items.length : '';
  if (!$('#trashDialog').open) return;
  const faltan = SEED().refs.filter((r) => !state.refs.some((x) => x.ref === r.ref) && !items.some((p) => p.tipo === 'ref' && p.ref === r.ref));
  $('#trashList').innerHTML = (items.length ? items.map((p) => `
    <li class="trash-item">
      ${(p.tipo === 'foto' && p.url) || ((p.tipo === 'muestra' || p.tipo === 'complemento') && p.data?.foto) ? `<img src="${esc(p.url || p.data.foto)}" alt="">` : `<span class="trash-tipo">${TIPO_TXT[p.tipo] || ''}</span>`}
      <div class="trash-txt">${p.tipo === 'foto' ? '<span class="trash-tipo">Foto</span> ' : ''}${describir(p)}<time>${fmtFecha(p.fecha)}</time></div>
      <button class="btn primary small" data-restore="${p.id}">Recuperar</button>
    </li>`).join('') : '<li class="notes-empty">La papelera está vacía.</li>')
    + (faltan.length ? `<li class="trash-item seed"><span class="trash-tipo">Iniciales</span><div class="trash-txt">Faltan referencias iniciales: <b>${faltan.map((r) => r.ref).join(', ')}</b><time>Se recuperan con sus datos; las fotos y notas añadidas no.</time></div><button class="btn primary small" data-seed="1">Recuperar</button></li>` : '');
}
async function renderVersiones() {
  const box = $('#versionList');
  if (MODE !== 'nube') { box.innerHTML = '<li class="notes-empty">Las versiones anteriores se guardan cuando la página está publicada en Netlify (modo nube).</li>'; return; }
  box.innerHTML = '<li class="notes-empty">Cargando…</li>';
  try {
    const r = await fetch('/api/historial', { headers: { 'x-clave': clave }, cache: 'no-store' });
    const lista = r.ok ? await r.json() : [];
    box.innerHTML = lista.length ? lista.map((v) => `<li class="trash-item"><span class="trash-tipo">Versión</span>
      <div class="trash-txt"><b>${fmtFecha(v.fecha)}</b><time>${v.refs ?? '?'} referencias</time></div>
      <button class="btn ghost small" data-version="${esc(v.key)}">Volver a esta versión</button></li>`).join('')
      : '<li class="notes-empty">Aún no hay versiones guardadas. Se crean automáticamente con cada cambio.</li>';
  } catch { box.innerHTML = '<li class="notes-empty">No se pudieron cargar las versiones.</li>'; }
}
$('#trashBtn').addEventListener('click', () => { $('#trashDialog').showModal(); renderPapelera(); renderVersiones(); });
$('#trashClose').addEventListener('click', () => $('#trashDialog').close());
$('#trashDialog').addEventListener('click', async (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.restore) { await restaurar(b.dataset.restore); renderPapelera(); }
  if (b.dataset.seed) {
    await mutate((s) => { SEED().refs.forEach((r) => { if (!s.refs.some((x) => x.ref === r.ref)) s.refs.push(r); }); }, 'Referencias iniciales recuperadas');
    renderPapelera();
  }
  if (b.dataset.version) {
    if (!(await confirmar('¿Volver el muestrario completo a esa versión? El estado actual también quedará guardado como versión.'))) return;
    try {
      const r = await fetch('/api/historial?k=' + encodeURIComponent(b.dataset.version), { headers: { 'x-clave': clave }, cache: 'no-store' });
      const v = await r.json(); if (!v?.refs) throw new Error();
      await mutate((s) => { s.refs = v.refs; }, 'Versión recuperada');
      renderPapelera(); renderVersiones();
    } catch { toast('No se pudo recuperar esa versión', true); }
  }
});

$('#logoutBtn').addEventListener('click', () => { ss.del('tz-clave'); location.reload(); });

/* ---------------- Acceso ---------------- */
// Asegura que cada referencia tenga la estructura mínima para mostrarse aunque esté incompleta.
function normalizar(s) {
  s.refs = (s.refs || []).filter(Boolean);
  s.cartas = s.cartas && typeof s.cartas === 'object' ? s.cartas : {};
  for (const k of Object.keys(s.cartas)) s.cartas[k].muestras = (s.cartas[k].muestras || []).filter(Boolean);
  for (const r of s.refs) {
    r.id = r.id || 'r' + uid();
    ['ref', 'nombre', 'marca', 'carta', 'composicion', 'complemento'].forEach((k) => { r[k] = r[k] == null ? '' : String(r[k]); });
    r.galga = r.galga == null ? '' : String(r.galga);
    r.notas = Array.isArray(r.notas) ? r.notas : [];
    r.muestras = (Array.isArray(r.muestras) ? r.muestras : []).filter(Boolean);
    r.muestrasOcultas = Array.isArray(r.muestrasOcultas) ? r.muestrasOcultas : [];
    r.complementos = (Array.isArray(r.complementos) ? r.complementos : []).filter(Boolean);
    r.colores = (Array.isArray(r.colores) ? r.colores : []).filter(Boolean);
    if (!r.colores.length) r.colores.push({ id: 'c' + uid(), nombre: 'SIN COLOR', hex: '#d9d4ca', fotos: {} });
    r.colores.forEach((c) => { c.id = c.id || 'c' + uid(); c.nombre = c.nombre || 'SIN COLOR'; c.hex = c.hex || '#d9d4ca'; c.fotos = c.fotos || {}; });
  }
  reconciliarNumeros(s);
  return s;
}

async function entrar(pw) {
  clave = pw;
  let data = await Store.load();
  if (!data || !Array.isArray(data.refs)) {
    data = SEED();
    try { state = data; await Store.save(data); } catch (e) { console.warn(e); }
  }
  state = data;
  normalizar(state);
  if (!Array.isArray(state.lotes) || Object.keys(LOTES).some((l) => !state.lotes.includes(l))) {
    await mutate((s) => { const n = aplicarLotes(s); if (n) setTimeout(() => toast(`${n} referencias nuevas añadidas`), 1200); });
  }
  $('#splash').classList.add('out');
  $('#app').hidden = false;
  render();
  setTimeout(() => $('#splash').remove(), 1000);
}

$('#toggleClave').addEventListener('click', () => {
  const i = $('#clave'); i.type = i.type === 'password' ? 'text' : 'password';
});
$('#loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const pw = $('#clave').value.trim();
  if ((await sha256(pw)) === CLAVE_HASH) {
    ss.set('tz-clave', pw);
    $('#loginError').textContent = '';
    entrar(pw);
  } else {
    $('#loginError').textContent = 'Contraseña incorrecta';
    const f = $('.login-field'); f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake');
  }
});

// Sesión ya iniciada en esta pestaña: animación corta y entrada directa
(async () => {
  const saved = ss.get('tz-clave');
  if (saved && (await sha256(saved)) === CLAVE_HASH) {
    $('#loginForm').style.visibility = 'hidden';
    setTimeout(() => entrar(saved), 2200);
  } else {
    // Clic en la pantalla de bienvenida para saltar la animación
    $('#splash').addEventListener('click', (e) => { if (!e.target.closest('form')) $('#splash').classList.add('fast'); }, { once: true });
    setTimeout(() => $('#clave').focus({ preventScroll: true }), 3200);
  }
})();
})();
