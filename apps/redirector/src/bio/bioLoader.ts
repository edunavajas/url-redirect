import type { BioProfile, BioBlock } from '@url-redirect/db';
import { decideBioAction, buildBioCacheEntry, decideStaleFallback, type BioAction, type BioCacheEntry } from './bioCache';

export type BioResult = Exclude<BioAction, { kind: 'refresh' }>;

export interface BioData {
  profile: BioProfile | null;
  blocks: BioBlock[];
}

interface Refresh {
  startedAt: number;
  result: Promise<BioResult>;
}

/**
 * Resuelve la portada con caché TTL y un único refresco en curso por proceso: las visitas
 * que coinciden con el cache caducado esperan a la misma consulta en vez de repetirla.
 * Devuelve datos planos; cada petición construye su propia Response.
 */
export function createBioLoader(load: () => Promise<BioData>, ttlMs: number, clock: () => number = Date.now) {
  let cache: BioCacheEntry | null = null;
  let current: Refresh | null = null;

  async function refresh(startedAt: number, isCurrent: () => boolean): Promise<BioResult> {
    try {
      const { profile, blocks } = await load();
      const entry = buildBioCacheEntry(profile, blocks, startedAt);
      // Un refresco colgado que ya fue relevado no pisa datos más nuevos
      if (isCurrent()) cache = entry;
      return decideStaleFallback(entry);
    } catch (e) {
      console.error('[bio] error cargando bio page:', e);
      // BD caída → sirve el cache viejo si existe (la bio sigue viva)
      return decideStaleFallback(cache);
    }
  }

  return function getBio(): Promise<BioResult> {
    const now = clock();
    const action = decideBioAction(cache, now, ttlMs);
    if (action.kind !== 'refresh') return Promise.resolve(action);

    // Pasado el TTL no se espera a un refresco colgado: se lanza otro
    if (current && now - current.startedAt < ttlMs) return current.result;

    const mine: Refresh = {
      startedAt: now,
      result: refresh(now, () => current === mine).finally(() => {
        // También tras un error: la siguiente visita reintenta
        if (current === mine) current = null;
      }),
    };
    current = mine;
    return mine.result;
  };
}
