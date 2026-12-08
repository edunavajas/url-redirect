import { escapeHtml } from '../bio/render';
import { AFFILIATE_TAG, BANDS, GIFT_SECTIONS, type Gift } from './products';

export function amazonUrl(asin: string): string {
  return `https://www.amazon.es/dp/${asin}?tag=${AFFILIATE_TAG}`;
}

// URL que abre la app de Amazon, o null si basta con el enlace https normal
// (escritorio, y Safari/Chrome en iOS, que ya abren la app con universal links).
// Se inyecta tal cual en la página: no puede usar nada de fuera de la función.
export function appUrlFor(url: string, userAgent: string): string | null {
  var rest = url.replace(/^https:\/\//, '');
  if (/android/i.test(userAgent)) {
    return 'intent://' + rest + '#Intent;scheme=https;package=com.amazon.mShop.android.shopping;S.browser_fallback_url=' + encodeURIComponent(url) + ';end';
  }
  var ios = /iphone|ipad|ipod/i.test(userAgent);
  var inApp = /instagram|fban|fbav|fb_iab|musical_ly|bytedance|tiktok|twitter|linkedinapp/i.test(userAgent);
  return ios && inApp ? 'com.amazon.mobile.shopping.web://' + rest : null;
}

export function imageUrl(img: string): string {
  return `https://m.media-amazon.com/images/I/${img}._AC_SL240_.jpg`;
}

function renderGift(g: Gift): string {
  return `<a class="gift" href="${amazonUrl(g.asin)}" rel="sponsored nofollow noopener">
<span class="photo"><img src="${imageUrl(g.img)}" alt="${escapeHtml(g.name)}" width="96" height="96" loading="lazy"></span>
<span class="text"><span class="name">${escapeHtml(g.name)}</span><span class="why">${escapeHtml(g.why)}</span><span class="foot"><span class="band">${BANDS[g.band]}</span><span class="go">Ver en Amazon</span></span></span></a>`;
}

export function renderGiftsPage(): string {
  const title = 'Regalos para quien le gustan los ordenadores y los cacharros';
  const desc = 'La lista del vídeo: ideas útiles y baratas, con enlace a Amazon.';
  const sections = GIFT_SECTIONS.map(
    (s) => `<section><h2>${escapeHtml(s.title)}</h2>${s.items.map(renderGift).join('')}</section>`,
  ).join('');
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>${title} · DevKnives</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#060608;color:#fff;line-height:1.4;-webkit-font-smoothing:antialiased}
main{max-width:560px;margin:0 auto;padding:32px 16px calc(40px + env(safe-area-inset-bottom))}
.back{color:#9aa;text-decoration:none;font-size:14px}
h1{font-size:27px;letter-spacing:-0.02em;line-height:1.2;margin:18px 0 10px}
.note{font-size:13px;color:#8d8d96}
h2{font-size:13px;text-transform:uppercase;letter-spacing:0.08em;color:#8d8d96;margin:30px 0 10px}
.gift{display:flex;align-items:center;gap:14px;padding:12px;margin-bottom:10px;border-radius:16px;background:#14141a;border:1px solid #23232c;color:inherit;text-decoration:none}
.gift:active{transform:scale(0.98)}
.photo{flex-shrink:0;width:104px;height:104px;border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center}
.photo img{max-width:96px;max-height:96px;width:auto;height:auto}
.foot{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 8px;margin-top:6px}
.text{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.name{font-size:16px;font-weight:600}
.why{font-size:14px;color:#a5a5ae}
.band{font-size:12px;color:#ffb84d;font-weight:600}
.go{margin-left:auto;font-size:13px;font-weight:700;color:#111;background:#ff9900;border-radius:999px;padding:8px 13px}
footer{margin-top:28px;font-size:12px;color:#77777f;text-align:center}
</style>
</head>
<body>
<main>
<a class="back" href="/">← DevKnives</a>
<h1>${title}</h1>
<p class="note">Como afiliado de Amazon, obtengo ingresos por las compras adscritas. A ti no te cuesta más. Los precios cambian: mira el precio actual en Amazon.</p>
${sections}
<footer>devknives.link</footer>
</main>
<script>
(function(){
var appUrlFor=${appUrlFor.toString()};
// En ordenador, cada producto en pestaña nueva; en móvil se queda en la misma para que salte la app.
if(!/android|iphone|ipad|ipod/i.test(navigator.userAgent)){
document.querySelectorAll('a.gift').forEach(function(a){a.target='_blank';});
}
document.addEventListener('click',function(e){
var a=e.target&&e.target.closest?e.target.closest('a.gift'):null;
if(!a)return;
var app=appUrlFor(a.href,navigator.userAgent);
if(!app)return;
e.preventDefault();
var t=setTimeout(function(){if(!document.hidden){window.location.href=a.href;}},1500);
window.addEventListener('pagehide',function(){clearTimeout(t);},{once:true});
window.location.href=app;
});
})();
</script>
</body>
</html>`;
}
