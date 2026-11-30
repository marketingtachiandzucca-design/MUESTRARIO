// API del Muestrario: guarda el catálogo (JSON) y las fotos en Netlify Blobs.
import { getStore } from '@netlify/blobs';

import { createHash } from 'node:crypto';

// SHA-256 de la contraseña de acceso (la contraseña no se guarda en el código).
// Se puede cambiar con la variable de entorno MUESTRARIO_CLAVE_HASH en Netlify.
const CLAVE_HASH = () => process.env.MUESTRARIO_CLAVE_HASH || '541f9438bf8df592c18245d8e35d1ad24e88cca6ed287c35ee3e08ffe713f83c';
const hash = (t) => createHash('sha256').update(t, 'utf8').digest('hex');
const MAX_FOTO = 5.5 * 1024 * 1024;
const MAX_VERSIONES = 60;
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export default async (req) => {
  const url = new URL(req.url);
  const ruta = url.pathname.replace(/^\/api\/?/, '').replace(/\/$/, '');
  const autorizado = hash(req.headers.get('x-clave') || '') === CLAVE_HASH();

  if (ruta === 'data') {
    if (!autorizado) return json({ error: 'No autorizado' }, 401);
    const store = getStore({ name: 'muestrario', consistency: 'strong' });
    if (req.method === 'GET') return json((await store.get('estado', { type: 'json' })) ?? null);
    if (req.method === 'PUT') {
      const body = await req.json().catch(() => null);
      if (!body || !Array.isArray(body.refs)) return json({ error: 'Datos inválidos' }, 400);
      // Copia de seguridad de la versión anterior antes de sobrescribir
      const previo = await store.get('estado', { type: 'json' });
      if (previo?.refs) {
        const fecha = previo.actualizado || new Date().toISOString();
        await store.setJSON(`hist/${fecha}`, previo, { metadata: { fecha, refs: previo.refs.length } });
        const { blobs } = await store.list({ prefix: 'hist/' });
        const viejas = blobs.map((b) => b.key).sort().slice(0, Math.max(0, blobs.length - MAX_VERSIONES));
        await Promise.all(viejas.map((k) => store.delete(k)));
      }
      body.actualizado = new Date().toISOString();
      await store.setJSON('estado', body);
      return json({ ok: true });
    }
    return json({ error: 'Método no permitido' }, 405);
  }

  if (ruta === 'historial') {
    if (!autorizado) return json({ error: 'No autorizado' }, 401);
    const store = getStore({ name: 'muestrario', consistency: 'strong' });
    const k = url.searchParams.get('k');
    if (k) {
      if (!k.startsWith('hist/')) return json({ error: 'No encontrado' }, 404);
      return json((await store.get(k, { type: 'json' })) ?? null);
    }
    const { blobs } = await store.list({ prefix: 'hist/' });
    const lista = await Promise.all(blobs.map(async (b) => {
      const m = await store.getMetadata(b.key);
      return { key: b.key, fecha: m?.metadata?.fecha || b.key.slice(5), refs: m?.metadata?.refs };
    }));
    lista.sort((a, b) => b.key.localeCompare(a.key));
    return json(lista);
  }

  if (ruta === 'foto') {
    const fotos = getStore({ name: 'fotos', consistency: 'strong' });
    if (req.method === 'POST') {
      if (!autorizado) return json({ error: 'No autorizado' }, 401);
      const tipo = req.headers.get('content-type') || 'image/jpeg';
      if (!tipo.startsWith('image/')) return json({ error: 'Sólo imágenes' }, 400);
      const buf = await req.arrayBuffer();
      if (buf.byteLength > MAX_FOTO) return json({ error: 'Imagen demasiado grande' }, 413);
      const key = crypto.randomUUID();
      await fotos.set(key, buf, { metadata: { tipo } });
      return json({ url: `/api/foto?k=${key}` });
    }
    if (req.method === 'GET') {
      const k = url.searchParams.get('k') || '';
      if (!/^[0-9a-f-]{36}$/.test(k)) return new Response('No encontrado', { status: 404 });
      const r = await fotos.getWithMetadata(k, { type: 'arrayBuffer' });
      if (!r) return new Response('No encontrado', { status: 404 });
      return new Response(r.data, {
        headers: { 'content-type': r.metadata?.tipo || 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable' },
      });
    }
    return json({ error: 'Método no permitido' }, 405);
  }

  return json({ error: 'No encontrado' }, 404);
};

export const config = { path: '/api/*' };
