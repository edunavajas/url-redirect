import { Hono } from 'hono';
import { db, schema } from '@url-redirect/db';
import { runMigrations } from '@url-redirect/db';
import { getCached, setCache } from './cache';
import { decideDeepLink } from './deeplink/index';
import { decideBioAction, buildBioCacheEntry, decideStaleFallback, type BioCacheEntry } from './bio/bioCache';
import { renderGiftsPage } from './gifts/page';
import { eq } from 'drizzle-orm';
import crypto from 'crypto';

let bioCache: BioCacheEntry | null = null;
const BIO_CACHE_TTL_MS = 30_000;

const app = new Hono();

// Ejecutar migraciones al iniciar
await runMigrations();

// Health check
app.get('/health', (c) => c.json({ status: 'ok', ts: Date.now() }));

// Lista de regalos (antes de /:slug para que no la trate como un enlace corto)
const giftsHtml = renderGiftsPage();
app.get('/regalos', (c) => c.html(giftsHtml));

// Redirect principal
app.get('/:slug', async (c) => {
  const rawSlug = c.req.param('slug');
  const slug = rawSlug.startsWith('/') ? rawSlug.slice(1) : rawSlug;

  console.log(`[redirect] Raw param: "${rawSlug}" → Normalized: "${slug}"`)

  // 1. Buscar en caché primero
  let link = getCached(slug);

  // 2. Si no está en caché, buscar en DB
  if (!link) {
    const result = await db
      .select()
      .from(schema.links)
      .where(eq(schema.links.slug, slug))
      .limit(1);

    console.log(`[redirect] Looking up slug: "${slug}"`)
    console.log(`[redirect] Result:`, result.length ? `found → ${result[0].destination}` : 'not found')

    if (!result.length) {
      return c.html(`
        <!DOCTYPE html>
        <html lang="es">
        <head><meta charset="UTF-8"><title>Enlace no encontrado</title>
        <style>body{font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;background:#f5f5f5;}
        .box{text-align:center;padding:2rem;background:white;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.1);}
        h1{color:#e74c3c;}a{color:#3498db;}</style>
        </head>
        <body><div class="box"><h1>404</h1><p>Este enlace no existe o ha expirado.</p></div></body>
        </html>
      `, 404);
    }

    link = result[0];
    setCache(slug, link);
  }

  // 3. Verificar si está activo
  if (!link.isActive) {
    return c.html(`<!DOCTYPE html><html><body><h1>Enlace desactivado</h1></body></html>`, 410);
  }

  // 4. Verificar expiración
  if (link.expiresAt && link.expiresAt < new Date()) {
    return c.html(`<!DOCTYPE html><html><body><h1>Enlace expirado</h1></body></html>`, 410);
  }

  // 5. Registrar visita de forma asíncrona (no bloquea el redirect)
  const ip = c.req.header('cf-connecting-ip') || 
             c.req.header('x-forwarded-for')?.split(',')[0] || 
             'unknown';
  const ipHash = crypto.createHash('sha256').update(ip + process.env.IP_SALT || 'default-salt').digest('hex').slice(0, 16);
  const userAgent = c.req.header('user-agent') || null;
  const referer = c.req.header('referer') || null;
  const country = c.req.header('cf-ipcountry') || null;

  // Fire-and-forget
  db.insert(schema.visits).values({
    linkId: link.id,
    ipHash,
    userAgent,
    referer,
    country,
  }).execute().catch(() => {});

  // 6. Verificar max_clicks (si está configurado)
  if (link.maxClicks) {
    const countResult = await db
      .select({ count: schema.visits.id })
      .from(schema.visits)
      .where(eq(schema.visits.linkId, link.id))
      .execute();
    // Si superó el límite, desactivar
    // (simplificado, en producción usar COUNT(*))
  }

  // 7. Deep links nativos (móvil → página con navegación client-side a la app, p.ej. YouTube)
  const deepLink = decideDeepLink({
    destination: link.destination,
    deepLinkEnabled: link.deepLinkEnabled,
    userAgent,
  });
  if (deepLink.kind === 'interstitial') {
    c.header('Cache-Control', 'no-store');
    return c.html(deepLink.html, 200);
  }

  // 8. Redirigir (web normal)
  return c.redirect(link.destination, 301);
});

// Root → bio page (o fallback al admin si no está configurada)
app.get('/', async (c) => {
  const baseUrl = process.env.ADMIN_BASE_URL || 'https://admin.example.com';
  const redirect = () => c.redirect(baseUrl, 302);
  const now = Date.now();

  // Cache válido → cero queries
  const action = decideBioAction(bioCache, now, BIO_CACHE_TTL_MS);
  if (action.kind === 'serve') return c.html(action.html);
  if (action.kind === 'redirect') return redirect();

  // Cache expirado → una sola tanda de queries
  try {
    const [profileRows, blocks] = await Promise.all([
      db.select().from(schema.bioProfile).where(eq(schema.bioProfile.id, 1)).limit(1),
      db.select().from(schema.bioBlocks),
    ]);
    bioCache = buildBioCacheEntry(profileRows[0] ?? null, blocks, now);
    const fresh = decideBioAction(bioCache, now, BIO_CACHE_TTL_MS);
    return fresh.kind === 'serve' ? c.html(fresh.html) : redirect();
  } catch (e) {
    console.error('[bio] error cargando bio page:', e);
    // BD caída → sirve el cache viejo si existe (la bio sigue viva)
    const fallback = decideStaleFallback(bioCache);
    return fallback.kind === 'serve' ? c.html(fallback.html) : redirect();
  }
});

const port = parseInt(process.env.PORT || '3000');
console.log(`🚀 Redirector running on port ${port}`);

export default {
  port,
  fetch: app.fetch,
};
