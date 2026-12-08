import { describe, expect, test } from 'bun:test';
import { amazonUrl, appUrlFor, renderGiftsPage } from './page';
import { BANDS, GIFT_SECTIONS } from './products';

const items = GIFT_SECTIONS.flatMap((s) => s.items);
const url = amazonUrl('B09BFT7NZJ');
const ANDROID = 'Mozilla/5.0 (Linux; Android 15) Chrome/130 Mobile';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Version/18.0 Mobile Safari/604.1';

describe('página de regalos', () => {
  test('cada producto enlaza a Amazon con el tag de afiliado, sin repetidos', () => {
    const html = renderGiftsPage();
    const hrefs = [...html.matchAll(/class="gift" href="([^"]+)"/g)].map((m) => m[1]);
    expect(hrefs).toEqual(items.map((g) => amazonUrl(g.asin)));
    expect(new Set(hrefs).size).toBe(items.length);
    for (const h of hrefs) expect(h).toMatch(/^https:\/\/www\.amazon\.es\/dp\/[A-Z0-9]{10}\?tag=devknives-21$/);
    for (const g of items) expect(BANDS[g.band]).toBeDefined();
    expect(html).toContain('Como afiliado de Amazon');
  });

  test('cada producto lleva su foto, servida por Amazon y con texto alternativo', () => {
    const imgs = [...renderGiftsPage().matchAll(/<img src="([^"]+)" alt="([^"]+)"/g)];
    expect(imgs.length).toBe(items.length);
    expect(new Set(imgs.map((m) => m[1])).size).toBe(items.length);
    for (const m of imgs) expect(m[1]).toMatch(/^https:\/\/m\.media-amazon\.com\/images\/I\/[\w+-]+\._AC_SL240_\.jpg$/);
  });

  test('en ordenador abre pestaña nueva y en móvil no', () => {
    const script = renderGiftsPage().split('<script>')[1].split('</script>')[0];
    const targetFor = (userAgent: string) => {
      const link: { target?: string } = {};
      const document = { querySelectorAll: () => [link], addEventListener: () => {} };
      new Function('document', 'navigator', 'window', script)(document, { userAgent }, {});
      return link.target;
    };
    expect(targetFor('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130')).toBe('_blank');
    expect(targetFor(ANDROID)).toBeUndefined();
    expect(targetFor(IPHONE)).toBeUndefined();
  });

  test('Android abre la app con intent y vuelve a la web si no está', () => {
    const app = appUrlFor(url, ANDROID)!;
    expect(app).toStartWith('intent://www.amazon.es/dp/B09BFT7NZJ?tag=devknives-21#Intent;');
    expect(app).toContain('package=com.amazon.mShop.android.shopping');
    expect(app).toContain('S.browser_fallback_url=' + encodeURIComponent(url));
  });

  test('iOS: esquema solo dentro de TikTok/Instagram; Safari usa el enlace normal', () => {
    expect(appUrlFor(url, IPHONE + ' musical_ly_39')).toStartWith('com.amazon.mobile.shopping.web://www.amazon.es/dp/');
    expect(appUrlFor(url, IPHONE + ' Instagram 350.0')).toStartWith('com.amazon.mobile.shopping.web://');
    expect(appUrlFor(url, IPHONE)).toBeNull();
    expect(appUrlFor(url, 'Mozilla/5.0 (X11; Linux x86_64) Chrome/130')).toBeNull();
  });
});
