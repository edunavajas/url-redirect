import { describe, test, expect, spyOn, beforeEach, afterEach } from 'bun:test';
import { createBioLoader, type BioData } from './bioLoader';
import { renderBioPage } from './render';
import type { BioProfile } from '@url-redirect/db';

const TTL = 30_000;

function data(displayName: string): BioData {
  const profile: BioProfile = {
    id: 1, displayName, tagline: '', avatarUrl: '', accentColor: '#0a84ff',
    seoTitle: '', seoDescription: '', createdAt: 0, updatedAt: 0,
  };
  return { profile, blocks: [] };
}

// Cada llamada a load() queda pendiente hasta que el test la resuelve o la rechaza
function setup() {
  const calls: PromiseWithResolvers<BioData>[] = [];
  const time = { now: 1_000_000 };
  const get = createBioLoader(() => {
    const call = Promise.withResolvers<BioData>();
    calls.push(call);
    return call.promise;
  }, TTL, () => time.now);
  const burst = (n: number) => Array.from({ length: n }, () => get());
  return { calls, time, get, burst };
}

const served = (name: string) => ({ kind: 'serve' as const, html: renderBioPage(data(name).profile, []) });

let errorLog: ReturnType<typeof spyOn>;
beforeEach(() => { errorLog = spyOn(console, 'error').mockImplementation(() => {}); });
afterEach(() => { errorLog.mockRestore(); });

describe('createBioLoader', () => {
  test('ráfaga en arranque → una sola carga y el mismo HTML para todas', async () => {
    const { calls, burst, get } = setup();
    const pending = burst(100);
    expect(calls.length).toBe(1);
    calls[0].resolve(data('Edu'));
    for (const r of await Promise.all(pending)) expect(r).toEqual(served('Edu'));
    expect(await get()).toEqual(served('Edu'));
    expect(calls.length).toBe(1);
  });

  test('ráfaga al expirar el TTL → una sola carga nueva y HTML actualizado', async () => {
    const { calls, time, get, burst } = setup();
    const first = get();
    calls[0].resolve(data('Viejo'));
    await first;

    time.now += TTL - 1;
    expect(await get()).toEqual(served('Viejo'));
    expect(calls.length).toBe(1);

    time.now += 1;
    const pending = burst(50);
    expect(calls.length).toBe(2);
    calls[1].resolve(data('Nuevo'));
    for (const r of await Promise.all(pending)) expect(r).toEqual(served('Nuevo'));
  });

  test('el TTL cuenta desde el inicio de la carga, no desde el final', async () => {
    const { calls, time, get } = setup();
    const first = get();
    time.now += 10_000;
    calls[0].resolve(data('Edu'));
    await first;
    time.now += TTL - 10_000;
    void get();
    expect(calls.length).toBe(2);
  });

  test('bio sin configurar → todas redirigen y el resultado se cachea', async () => {
    const { calls, get, burst } = setup();
    const pending = burst(20);
    calls[0].resolve({ profile: null, blocks: [] });
    for (const r of await Promise.all(pending)) expect(r).toEqual({ kind: 'redirect' });
    expect(await get()).toEqual({ kind: 'redirect' });
    expect(calls.length).toBe(1);
  });

  test('fallo sin caché → todas redirigen y la siguiente visita reintenta', async () => {
    const { calls, get, burst } = setup();
    const pending = burst(20);
    calls[0].reject(new Error('BD caída'));
    for (const r of await Promise.all(pending)) expect(r).toEqual({ kind: 'redirect' });
    expect(errorLog).toHaveBeenCalledTimes(1);

    const retry = get();
    expect(calls.length).toBe(2);
    calls[1].resolve(data('Edu'));
    expect(await retry).toEqual(served('Edu'));
  });

  test('fallo con caché caducada → sirve la vieja sin renovarla y reintenta', async () => {
    const { calls, time, get, burst } = setup();
    const first = get();
    calls[0].resolve(data('Viejo'));
    await first;

    time.now += TTL;
    const pending = burst(20);
    calls[1].reject(new Error('BD caída'));
    for (const r of await Promise.all(pending)) expect(r).toEqual(served('Viejo'));

    const retry = get();
    expect(calls.length).toBe(3);
    calls[2].resolve(data('Nuevo'));
    expect(await retry).toEqual(served('Nuevo'));
  });

  test('load que lanza de forma síncrona → redirige y no bloquea el reintento', async () => {
    let calls = 0;
    const get = createBioLoader(() => {
      if (++calls === 1) throw new Error('sin conexión');
      return Promise.resolve(data('Edu'));
    }, TTL);
    expect(await get()).toEqual({ kind: 'redirect' });
    expect(await get()).toEqual(served('Edu'));
    expect(calls).toBe(2);
  });

  test('carga colgada más de un TTL → se releva y, si acaba tarde, no pisa la nueva', async () => {
    const { calls, time, get } = setup();
    const hung = get();
    time.now += TTL - 1;
    void get();
    expect(calls.length).toBe(1);

    time.now += 1;
    const relay = get();
    expect(calls.length).toBe(2);
    calls[1].resolve(data('Nuevo'));
    expect(await relay).toEqual(served('Nuevo'));

    calls[0].resolve(data('Viejo'));
    expect(await hung).toEqual(served('Viejo'));
    expect(await get()).toEqual(served('Nuevo'));
    expect(calls.length).toBe(2);
  });
});
