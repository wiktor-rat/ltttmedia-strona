// Generuje stronę Seller Access (seller-access.ltttmedia.pl) oraz /dziekujemy/.
// Uruchom: node scripts/build-seller-access-page.js
// Z własnym katalogiem: OUT=../seller-access-dist node scripts/build-seller-access-page.js
// NIE edytuj ręcznie wygenerowanych plików index.html – edytuj stałe poniżej i uruchom generator.

const fs   = require('fs');
const path = require('path');
const OUT  = process.env.OUT || path.join(__dirname, '..', 'seller-access-dist');

// ===== USTAWIENIA GLOBALNE =====
const SITE    = 'https://seller-access.ltttmedia.pl';
const WEBHOOK = 'https://services.leadconnectorhq.com/hooks/L9TG41AP1FdajKOrRFIW/webhook-trigger/HJaAULX506NzToupyZE2';

// Stała nazwy bezpłatnej analizy/konsultacji – zmień TU, żeby zmienić we WSZYSTKICH miejscach.
// Używana w: hero (CTA + badge), nav (CTA), promo strip, process step 2, for-kogo box,
//            FAQ answer, form section heading/description, form button, dziekujemy (h1 + opis).
const FREE_NAME = 'Bezpłatny plan wzrostu biura';

// ===== CENY =====
const PRICE_A_NET  = '2 240';   // netto PLN/mies.
const PRICE_B_NET  = '4 890';   // netto PLN/mies.
const PRICE_A_PROMO = '2 016';  // po rabacie 10%
const PRICE_B_PROMO = '4 401';  // po rabacie 10%
const PROMO_LABEL  = '31 grudnia 2026';
const PROMO_END_ISO = '2026-12-31T23:59:59';
const BUDGET_MIN   = '3 000';   // brutto PLN/mies. – biuro płaci bezpośrednio do platform
const CONTRACT_MIN = '6 miesięcy';
const CONTRACT_NOTICE = '3 miesiące z 2-tygodniowym wyprzedzeniem';

// TODO: Wiktor – zweryfikuj zasady rabatu (proporcjonalne vs utrata)
// Użyto bezpieczniejszego wariantu: proporcjonalne rozliczenie. Drugi wariant: "Rabat przepada przy wcześniejszym zakończeniu umowy."
const PROMO_TERMS_RABAT = `Rabat obowiązuje przez cały okres umowy 12-miesięcznej; przy wcześniejszym zakończeniu rozliczamy go proporcjonalnie.`;

// ===== DANE FIRMY =====
const COMPANY_LEGAL = 'LTTT MEDIA – Lead To The Top Sp. z o.o.';
const COMPANY_ADDR  = 'Plac Bankowy 2, 00-095 Warszawa';
const PHONE         = '+48 511 205 230';
const PHONE_DISPLAY = '511 205 230';
const EMAIL         = 'kontakt@ltttmedia.pl';

// TODO: Zweryfikuj URL polityki prywatności i regulaminu na ltttmedia.pl
const URL_PRIVACY = 'https://ltttmedia.pl/polityka-prywatnosci/';
const URL_TERMS   = 'https://ltttmedia.pl/regulamin/';

// Zdjęcie Wiktora – pełne URL (subdomena musi używać absolute URL)
// Zdjęcie z silnik-sprzedazy-inwestycji/img/
const WIKTOR_PHOTO_JPG  = 'https://ltttmedia.pl/silnik-sprzedazy-inwestycji/img/wiktor-rataj-lp.jpg';
const WIKTOR_PHOTO_WEBP = 'https://ltttmedia.pl/silnik-sprzedazy-inwestycji/img/wiktor-rataj-lp-800.webp';

// ===== POMOCNICZE =====
function esc(t) {
  return String(t)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function write(dir, filename, content) {
  fs.mkdirSync(dir, { recursive: true });
  const dest = path.join(dir, filename);
  fs.writeFileSync(dest, content, 'utf8');
  console.log('  OK ' + dest);
}

// ===== GŁÓWNA STRONA =====
function buildMain() {
  return `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Seller Access – Lokalna marka i kampanie dla biur nieruchomości | LTTT MEDIA</title>
<meta name="description" content="Seller Access to pakiet marketingowy dla biur nieruchomości: lokalna marka, kampanie Meta Ads pozyskujące sprzedających, automatyczny proces sprzedaży w CRM. Umów ${esc(FREE_NAME)}.">
<meta property="og:title" content="Seller Access – System pozyskiwania umów na wyłączność | LTTT MEDIA">
<meta property="og:description" content="Kampanie Meta Ads + lokalna marka + CRM dla biur nieruchomości w Polsce. Umów ${esc(FREE_NAME)} – bezpłatnie.">
<meta property="og:image" content="${esc(SITE)}/og-image.jpg">
<meta property="og:type" content="website">
<meta name="robots" content="index,follow">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<!-- Consent Mode v2 + GTM. Pełny URL bo subdomena. -->
<script src="https://ltttmedia.pl/consent.js" defer></script>
<!-- Śledzenie zdarzeń (kontakt, zaangażowanie). Pełny URL bo subdomena. -->
<!-- TODO: rozważ osobny plik lp-tracking-seller-access.js z PAGE="seller-access" zamiast "silnik-sprzedazy-inwestycji" -->
<script src="https://ltttmedia.pl/lp-tracking.js" defer></script>
<style>
:root{
  --navy:#0B1830;--navy2:#112040;--navy3:#162850;
  --blue:#2F5FE0;--blue-d:#1F4FC0;--blue-soft:#E8EFFE;--blue-mid:#4D78F0;
  --ink:#0B1830;--muted:#5A6788;--line:#DCE3F2;--bg:#F5F7FB;--white:#fff;
  --ok:#16A34A;--warn:#D97706;
  --radius-lg:16px;--radius-md:12px;--radius-sm:8px;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:"Inter",system-ui,sans-serif;color:var(--ink);background:#fff;line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
.wrap{max-width:1140px;margin:0 auto;padding:0 24px}
section{padding:88px 0}
.eyebrow{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--blue);font-weight:700;margin-bottom:14px;font-family:"Manrope",sans-serif}
h1{font-family:"Manrope",sans-serif;font-size:clamp(32px,4vw,54px);line-height:1.08;letter-spacing:-.025em;font-weight:800}
h2{font-family:"Manrope",sans-serif;font-size:clamp(26px,3.2vw,40px);line-height:1.14;letter-spacing:-.02em;font-weight:800}
h3{font-family:"Manrope",sans-serif;font-size:18px;line-height:1.3;font-weight:700}
.lead{font-size:clamp(16px,1.5vw,19px);color:var(--muted);max-width:680px;margin-top:16px;line-height:1.65}
.dark{background:var(--navy);color:#fff}
.dark .eyebrow{color:#7EA3FF}
.dark .lead,.dark p{color:#BBC8E8}
.soft{background:var(--bg)}
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--blue);color:#fff;font-family:"Manrope",sans-serif;font-weight:700;font-size:15px;padding:14px 24px;border-radius:10px;border:0;cursor:pointer;transition:background .15s,transform .12s,box-shadow .15s;text-decoration:none;white-space:nowrap}
.btn:hover{background:var(--blue-d);transform:translateY(-2px);box-shadow:0 6px 20px rgba(47,95,224,.3)}
.btn.outline{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.35)}
.btn.outline:hover{background:rgba(255,255,255,.08);box-shadow:none;transform:translateY(-1px)}
.btn.dark-outline{background:transparent;color:var(--blue);border:1.5px solid var(--blue)}
.btn.dark-outline:hover{background:var(--blue-soft);box-shadow:none}
.card{background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:28px;transition:box-shadow .2s,border-color .2s}
.card:hover{box-shadow:0 8px 28px rgba(11,24,48,.08);border-color:#C0CEEF}
.grid{display:grid;gap:20px}
.g2{grid-template-columns:repeat(2,1fr)}
.g3{grid-template-columns:repeat(3,1fr)}
.tag{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;padding:5px 11px;border-radius:6px;background:var(--blue-soft);color:var(--blue);margin-bottom:14px}
.tag.grey{background:#EEF1F7;color:var(--muted)}
.tag.ok{background:#DCFCE7;color:#15803D}

/* topbar */
.topbar{background:linear-gradient(90deg,#1F4FC0 0%,#2F5FE0 100%);color:#fff;font-size:13.5px;text-align:center;padding:9px 16px}
.topbar b{font-weight:700}
.topbar .timer-inline{display:inline-flex;gap:4px;align-items:center;margin-left:10px;font-weight:700}
.topbar .timer-inline span{background:rgba(0,0,0,.2);border-radius:4px;padding:1px 6px;font-size:12px;min-width:30px;text-align:center}

/* nav */
header.nav{position:sticky;top:0;z-index:30;background:rgba(11,24,48,.97);backdrop-filter:blur(14px);color:#fff;border-bottom:1px solid rgba(255,255,255,.07)}
header.nav .wrap{display:flex;align-items:center;justify-content:space-between;height:66px;gap:16px}
.logo{font-family:"Manrope",sans-serif;font-weight:800;font-size:16px;text-decoration:none;white-space:nowrap;flex-shrink:0}
.logo .sub{color:#7EA3FF;font-weight:600;font-size:11px;display:block;letter-spacing:.04em;margin-top:1px}
.nav-links{display:flex;gap:20px}
.nav-links a{color:#BBC8E8;font-size:14px;font-weight:500;transition:color .12s}
.nav-links a:hover{color:#fff}
@media(max-width:820px){.nav-links{display:none}}
.nav .btn{padding:10px 18px;font-size:13.5px}
@media(max-width:420px){.logo{font-size:14px}.nav .btn{padding:8px 13px;font-size:12.5px}}

/* hero */
.hero{background:var(--navy);color:#fff;padding:84px 0 100px;position:relative;overflow:hidden}
.hero::before{content:"";position:absolute;right:-160px;top:-180px;width:720px;height:720px;border-radius:50%;background:radial-gradient(circle at 35% 35%,rgba(47,95,224,.65) 0%,rgba(47,95,224,.08) 55%,transparent 70%);pointer-events:none}
.hero::after{content:"";position:absolute;left:-80px;bottom:-140px;width:400px;height:400px;border-radius:50%;background:radial-gradient(circle,rgba(47,95,224,.18) 0%,transparent 65%);pointer-events:none}
.hero .wrap{position:relative;z-index:1;max-width:1100px;display:grid;grid-template-columns:1fr 340px;gap:56px;align-items:center}
.hero-text{min-width:0}
.hero-photo{position:relative;border-radius:20px;overflow:hidden;box-shadow:0 28px 72px rgba(0,0,0,.45);flex-shrink:0;max-height:480px}
.hero-photo img{display:block;width:100%;height:100%;object-fit:cover;object-position:top center}
.hero .lead{color:#BBC8E8;max-width:580px}
.hero .badges{display:flex;gap:10px;flex-wrap:wrap;margin-top:28px}
.hero .badge{display:flex;align-items:center;gap:7px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:var(--radius-sm);padding:8px 14px;font-size:14px;color:#C8D6F0;transition:background .15s,border-color .15s}
.hero .badge:hover{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.22)}
.hero .badge svg{flex-shrink:0}
.hero .ctas{display:flex;gap:12px;flex-wrap:wrap;margin-top:36px}

/* promo box */
.promo-strip{background:linear-gradient(135deg,#0d2250 0%,#1a3680 100%);border:1.5px solid rgba(47,95,224,.45);border-radius:var(--radius-lg);padding:20px 26px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:40px}
.promo-strip .txt{color:#C3D2F5;font-size:15px;line-height:1.6}
.promo-strip .txt strong{color:#fff}
.promo-strip .txt s{color:#7EA3FF;opacity:.7}
.promo-timer{display:flex;gap:6px;align-items:center;flex-shrink:0}
.pt-unit{display:flex;flex-direction:column;align-items:center;background:rgba(0,0,0,.3);border-radius:var(--radius-sm);padding:8px 12px;min-width:48px}
.pt-unit span{font-size:19px;font-weight:800;color:#fff;font-family:"Manrope",sans-serif;line-height:1}
.pt-unit small{font-size:9px;color:#7EA3FF;text-transform:uppercase;letter-spacing:.07em;margin-top:3px}
.pt-sep{font-size:18px;font-weight:800;color:var(--blue);margin-bottom:12px}

/* problem */
.prob-card{background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:28px;height:100%;transition:box-shadow .2s,border-color .2s,transform .2s}
.prob-card:hover{box-shadow:0 10px 32px rgba(11,24,48,.09);border-color:#C0CEEF;transform:translateY(-2px)}
.prob-card .icon{width:46px;height:46px;border-radius:12px;background:var(--blue-soft);display:flex;align-items:center;justify-content:center;margin-bottom:16px}
.prob-card h3{margin-bottom:8px;font-size:17px}
.prob-card p{color:var(--muted);font-size:15px;line-height:1.65}

/* filary */
.filary-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:52px}
@media(max-width:960px){.filary-grid{grid-template-columns:1fr;max-width:640px}}
.filar-card{background:#fff;border-radius:var(--radius-lg);padding:32px;border:1px solid var(--line);position:relative;overflow:hidden;transition:box-shadow .2s,border-color .2s,transform .2s}
.filar-card:hover{box-shadow:0 10px 32px rgba(11,24,48,.09);border-color:#C0CEEF;transform:translateY(-2px)}
.filar-card::after{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:var(--blue)}
.filar-badge{width:40px;height:40px;border-radius:11px;background:var(--blue);color:#fff;font-family:"Manrope",sans-serif;font-weight:800;font-size:17px;display:flex;align-items:center;justify-content:center;margin-bottom:18px}
.filar-card h3{margin-bottom:10px;font-size:17px;line-height:1.3}
.filar-card p{color:var(--muted);font-size:15px;line-height:1.65}
.filar-card .items{list-style:none;margin-top:14px;display:grid;gap:8px}
.filar-card .items li{font-size:14px;color:var(--muted);padding-left:20px;position:relative;line-height:1.5}
.filar-card .items li::before{content:"";position:absolute;left:0;top:7px;width:7px;height:7px;border-radius:50%;background:var(--blue)}

/* dla kogo */
.fit-list{list-style:none;display:grid;gap:0}
.fit-list li{padding:12px 0 12px 28px;position:relative;border-bottom:1px solid var(--line);font-size:15.5px;line-height:1.5}
.fit-list li:last-child{border:0}
.fit-list li::before{content:"";position:absolute;left:2px;top:19px;width:10px;height:10px;border-radius:50%;background:var(--blue)}
.fit-list.no li{color:var(--muted)}
.fit-list.no li::before{background:none;border:2px solid #B6C1DA;width:7px;height:7px;top:18px}

/* ceny */
.price-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:40px}
@media(max-width:860px){.price-grid{grid-template-columns:1fr}}
.price-card{border-radius:var(--radius-lg);padding:34px;background:#fff;border:1.5px solid var(--line);position:relative;transition:box-shadow .2s}
.price-card.featured{border-color:var(--blue);box-shadow:0 0 0 4px rgba(47,95,224,.08),0 12px 36px rgba(47,95,224,.12)}
.price-card .amount{font-size:42px;font-weight:800;font-family:"Manrope",sans-serif;letter-spacing:-.03em;margin:14px 0 4px}
.price-card .amount small{font-size:16px;color:var(--muted);font-weight:600;letter-spacing:0}
.price-card ul{list-style:none;margin-top:22px;display:grid;gap:10px}
.price-card li{padding-left:24px;position:relative;font-size:15px;line-height:1.5}
.price-card li::before{content:"";position:absolute;left:0;top:5px;width:14px;height:14px;border-radius:50%;background:var(--blue) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12l5 5L20 7'/%3E%3C/svg%3E") center/9px no-repeat}
.price-note{color:var(--muted);font-size:14px;margin-top:18px;padding-top:16px;border-top:1px solid var(--line);line-height:1.5}
.promo-box{background:linear-gradient(135deg,var(--navy2) 0%,var(--navy3) 100%);border:1.5px solid rgba(47,95,224,.4);border-radius:var(--radius-lg);padding:30px 34px;margin-top:24px;display:grid;grid-template-columns:1fr auto;gap:20px;align-items:center}
@media(max-width:700px){.promo-box{grid-template-columns:1fr}}
.promo-box h3{color:#fff;margin-bottom:8px;font-size:19px}
.promo-box p{color:#BBC8E8;font-size:15px}
.promo-box .prices{display:grid;gap:5px;margin-top:14px}
.promo-box .prow{display:flex;align-items:baseline;gap:8px;font-size:15px;color:#C3D2F5}
.promo-box .prow b{color:#fff;font-size:20px;font-family:"Manrope",sans-serif;font-weight:800}
.promo-box .prow s{color:#7EA3FF;opacity:.6;font-size:14px}
.conditions{margin-top:18px;font-size:13.5px;color:var(--muted);max-width:860px;line-height:1.65}
.promo-terms-note{margin-top:10px;font-size:13px;color:var(--muted);max-width:860px;padding:12px 16px;background:var(--bg);border-left:3px solid var(--blue);border-radius:0 var(--radius-sm) var(--radius-sm) 0;line-height:1.6}

/* tabela porównawcza */
.compare-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;margin-top:36px;border-radius:var(--radius-lg);border:1px solid var(--line)}
.compare-table{width:100%;border-collapse:collapse;min-width:460px}
.compare-table th,.compare-table td{padding:12px 18px;border-bottom:1px solid var(--line)}
.compare-table th{white-space:nowrap;font-family:"Manrope",sans-serif;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);background:var(--bg);text-align:left}
.compare-table th:not(:first-child){text-align:center}
.compare-table td:first-child{font-size:14px;color:var(--ink)}
.compare-table td:not(:first-child){text-align:center}
.compare-table tr:last-child td{border-bottom:0}
.compare-table .check{color:var(--ok);font-size:17px;font-weight:700}
.compare-table .dash{color:#C0CEEF;font-size:16px}
.compare-b-note{font-size:13px;color:var(--muted);margin-top:12px}
.compare-b-note strong{color:var(--ink)}
.compare-outside{background:#FFFBEB;border-top:1px solid #FDE68A}
.compare-outside td{font-size:13px;color:#92400E;padding:10px 18px}
.compare-outside td:first-child{font-weight:600}

/* proces */
.steps-wrap{position:relative;margin-top:52px}
.steps-wrap::before{content:"";position:absolute;left:19px;top:0;bottom:0;width:2px;background:linear-gradient(to bottom,var(--blue),var(--line))}
.step-row{display:grid;grid-template-columns:40px 1fr;gap:26px;padding-bottom:38px;position:relative}
.step-row:last-child{padding-bottom:0}
.step-num{width:40px;height:40px;border-radius:50%;background:var(--blue);color:#fff;font-family:"Manrope",sans-serif;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center;position:relative;z-index:1;flex-shrink:0;box-shadow:0 0 0 4px rgba(47,95,224,.12)}
.step-row h3{margin-bottom:7px;padding-top:7px;font-size:17px}
.step-row p{color:var(--muted);font-size:15px;line-height:1.65}

/* kto za tym stoi */
.wiktor-block{display:grid;grid-template-columns:auto 1fr;gap:32px;align-items:center;background:var(--bg);border:1px solid var(--line);border-radius:var(--radius-lg);padding:36px;margin-top:0}
@media(max-width:620px){.wiktor-block{grid-template-columns:1fr;text-align:center}.wiktor-photo-wrap{display:flex;justify-content:center}}
.wiktor-photo{width:112px;height:112px;border-radius:50%;object-fit:cover;border:3px solid var(--blue-soft);display:block}
.wiktor-name{font-family:"Manrope",sans-serif;font-weight:800;font-size:19px;margin-bottom:4px}
.wiktor-role{color:var(--muted);font-size:14px;margin-bottom:12px}
.wiktor-bio{color:var(--muted);font-size:15px;line-height:1.65;max-width:600px}

/* opinie */
.reviews-videos{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:40px}
@media(max-width:860px){.reviews-videos{grid-template-columns:1fr}}
.yt-wrap{border-radius:var(--radius-lg);overflow:hidden;border:1px solid var(--line);background:var(--navy);box-shadow:0 8px 28px rgba(11,24,48,.12)}
.yt-wrap iframe{display:block;width:100%;aspect-ratio:16/9;border:0}
.reviews-cards{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:32px}
@media(max-width:640px){.reviews-cards{grid-template-columns:1fr}}
.review-card{background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:26px;height:100%;display:flex;flex-direction:column;transition:box-shadow .2s,border-color .2s}
.review-card:hover{box-shadow:0 8px 28px rgba(11,24,48,.08);border-color:#C0CEEF}
.review-stars{color:#F59E0B;font-size:17px;letter-spacing:2px;margin-bottom:12px}
.review-card p{font-size:15px;color:var(--ink);line-height:1.7;font-style:italic;flex:1}
.review-who{margin-top:14px;font-size:13.5px;color:var(--muted);font-weight:600}
.review-who span{color:var(--ink)}
.google-logo{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);margin-top:8px}

/* faq */
details{border-bottom:1px solid var(--line);padding:20px 0}
details:first-child{padding-top:0}
details summary{list-style:none;cursor:pointer;font-weight:700;font-size:16.5px;display:flex;justify-content:space-between;gap:16px;font-family:"Manrope",sans-serif;transition:color .12s}
details summary:hover{color:var(--blue)}
details summary::-webkit-details-marker{display:none}
details summary::after{content:"+";font-size:22px;line-height:1;color:var(--blue);font-weight:500;flex-shrink:0}
details[open] summary::after{content:"−"}
details p{color:var(--muted);margin-top:12px;font-size:15px;max-width:800px;line-height:1.7}

/* formularz */
.form-wrap{background:#fff;border:1.5px solid rgba(255,255,255,.12);border-radius:var(--radius-lg);padding:40px;max-width:860px;margin:0 auto;box-shadow:0 24px 64px rgba(0,0,0,.24)}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
@media(max-width:640px){.form-grid{grid-template-columns:1fr}}
.field{display:flex;flex-direction:column;gap:6px}
.field.full{grid-column:1/-1}
label{font-size:13.5px;font-weight:600;color:var(--ink)}
input,select,textarea{font-family:"Inter",sans-serif;font-size:15px;border:1.5px solid var(--line);border-radius:9px;padding:11px 14px;color:var(--ink);background:#fff;transition:border-color .15s,box-shadow .15s;width:100%;outline:none}
input:focus,select:focus,textarea:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(47,95,224,.12)}
input::placeholder,textarea::placeholder{color:#A0ABBD}
select{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%235A6788' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center}
.submit-btn{width:100%;padding:17px;font-size:16px;border-radius:11px;margin-top:8px}
.form-note{font-size:13px;color:var(--muted);margin-top:12px;text-align:center}
.form-error{color:#DC2626;font-size:13px;margin-top:4px;display:none}
.form-sending{display:none}
#form-success{display:none;text-align:center;padding:32px 0}
#form-success h3{color:var(--ok);margin-bottom:8px}
.form-rodo{font-size:12px;color:var(--muted);margin-top:16px;text-align:center;line-height:1.6;padding:12px 16px;background:var(--bg);border-radius:var(--radius-sm)}
.form-rodo a{color:var(--blue);text-decoration:underline}

/* radio wariant */
.radio-group{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
@media(max-width:460px){.radio-group{grid-template-columns:1fr}}
.radio-option{position:relative}
.radio-option input{position:absolute;opacity:0;width:0;height:0}
.radio-option label{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px 10px;border:1.5px solid var(--line);border-radius:var(--radius-md);cursor:pointer;transition:border-color .15s,background .15s;font-size:13px;text-align:center;min-height:66px;width:100%}
.radio-option label strong{font-family:"Manrope",sans-serif;font-size:14px;font-weight:700;display:block;margin-bottom:3px}
.radio-option input:checked+label{border-color:var(--blue);background:var(--blue-soft);color:var(--blue)}

/* contact block */
.contact-alt{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin-top:32px}
.contact-item{display:flex;align-items:center;gap:10px;font-size:16px;color:rgba(255,255,255,.8);font-weight:500}
.contact-item svg{color:#7EA3FF;flex-shrink:0}
.contact-item a{color:#7EA3FF;font-weight:700;transition:color .12s}
.contact-item a:hover{color:#fff}

/* footer */
footer{background:#070F1E;color:#6B7FA5;font-size:14px;padding:40px 0}
footer .wrap{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;align-items:flex-start}
footer a{color:#8FA3D1;transition:color .12s}
footer a:hover{color:#C8D6F0}
.footer-links{display:flex;gap:16px;flex-wrap:wrap;margin-top:8px}

/* responsive */
@media(max-width:900px){.g3{grid-template-columns:1fr 1fr}}
@media(max-width:640px){
  .g2,.g3{grid-template-columns:1fr}
  section{padding:60px 0}
  .hero{padding:56px 0 72px}
  .hero .wrap{grid-template-columns:1fr;gap:36px}
  .hero-photo{max-width:240px;margin:0 auto}
  .form-wrap{padding:26px 20px}
  .hero .ctas,.hero .badges{flex-direction:column;align-items:flex-start}
  .hero .ctas .btn{width:100%;justify-content:center}
}
@media(max-width:420px){
  .topbar{font-size:12px}
  .topbar .timer-inline{display:none}
  h1{font-size:28px}
  h2{font-size:22px}
  .price-card .amount{font-size:34px}
  section{padding:48px 0}
}
</style>
</head>
<body>

<!-- TOPBAR -->
<div class="topbar">
  <b>Promocja do ${esc(PROMO_LABEL)}:</b> 10% rabatu przy umowie na 12 miesięcy
  <span class="timer-inline">
    <span id="tt-d">--</span>d
    <span id="tt-h" style="margin-left:4px">--</span>g
    <span id="tt-m" style="margin-left:4px">--</span>m
  </span>
</div>

<!-- NAV -->
<header class="nav">
  <div class="wrap">
    <a href="#top" class="logo">SELLER ACCESS <span class="sub">by LTTT MEDIA</span></a>
    <nav class="nav-links">
      <a href="#oferta">Oferta</a>
      <a href="#dla-kogo">Dla kogo</a>
      <a href="#proces">Proces</a>
      <a href="#faq">FAQ</a>
    </nav>
    <a class="btn" href="#kontakt">${esc(FREE_NAME)}</a>
  </div>
</header>

<!-- HERO -->
<section class="hero" id="top">
  <div class="wrap">
  <div class="hero-text">
    <div class="eyebrow">Seller Access – LTTT MEDIA</div>
    <h1>Same leady to za mało.<br>Zbuduj markę i proces,<br>które zamieniają zapytania<br>w umowy.</h1>
    <p class="lead">Kampania reklamowa to nie produkt. Produkt to lokalny, rozpoznawalny brand biura, stały dopływ sprzedających i system, który kwalifikuje każde zapytanie zanim trafi do agenta.</p>

    <div class="badges">
      <div class="badge">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
        Meta Ads (Facebook &amp; Instagram)
      </div>
      <div class="badge">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
        Automatyzacja i nasz CRM
      </div>
      <div class="badge">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        Lokalna marka biura
      </div>
      <div class="badge">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
        Raport od reklamy do umowy
      </div>
    </div>

    <div class="ctas">
      <a class="btn" href="#kontakt">Umów ${esc(FREE_NAME)} →</a>
      <a class="btn outline" href="#oferta">Sprawdź ofertę</a>
    </div>

    <!-- PROMO STRIP -->
    <div class="promo-strip">
      <div class="txt">
        <strong>Promocja do ${esc(PROMO_LABEL)}.</strong> Umowa na 12 miesięcy z planem na cały 2027 –
        rabat 10% na abonament: Wariant A <s>${esc(PRICE_A_NET)} zł</s> <strong>${esc(PRICE_A_PROMO)} zł/mies.</strong> &bull; Wariant B <s>${esc(PRICE_B_NET)} zł</s> <strong>${esc(PRICE_B_PROMO)} zł/mies.</strong> netto
      </div>
      <div class="promo-timer">
        <div class="pt-unit"><span id="pt-d">--</span><small>dni</small></div>
        <div class="pt-sep">:</div>
        <div class="pt-unit"><span id="pt-h">--</span><small>godz</small></div>
        <div class="pt-sep">:</div>
        <div class="pt-unit"><span id="pt-m">--</span><small>min</small></div>
        <div class="pt-sep">:</div>
        <div class="pt-unit"><span id="pt-s">--</span><small>sek</small></div>
      </div>
    </div>
  </div>
  <div class="hero-photo">
    <picture>
      <source srcset="https://ltttmedia.pl/img/wiktor-seller-800.webp" type="image/webp">
      <img src="https://ltttmedia.pl/img/wiktor-seller-800.jpg" alt="Wiktor Rataj – Founder &amp; Owner LTTT MEDIA" width="800" height="1128" loading="eager">
    </picture>
  </div>
  </div>
</section>

<!-- PROBLEM -->
<section>
  <div class="wrap">
    <div class="eyebrow">Problem</div>
    <h2>Typowy schemat kampanii: leady są, umów nie ma.</h2>
    <p class="lead">Większość biur inwestuje w reklamę i dostaje zapytania. Problem nie leży w liczbie leadów – leży w tym, co dzieje się później.</p>
    <div class="grid g3" style="margin-top:40px">
      <div class="prob-card">
        <div class="icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        </div>
        <h3>Kampania daje leady, ale nie umowy</h3>
        <p>Biuro płaci za reklamy, zapytania spływają, ale 90% z nich nie kończy się rozmową. Brakuje systemu, który zamienia kontakt w spotkanie – i mierzy, co po drodze się psuje.</p>
      </div>
      <div class="prob-card">
        <div class="icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <h3>Marka lokalna buduje się latami bez systemu</h3>
        <p>Sprzedający wybierają biuro, które kojarzą. Bez systematycznej obecności lokalnej każde zapytanie zaczyna się od zera – od przekonywania, kim jesteście.</p>
      </div>
      <div class="prob-card">
        <div class="icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="2.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
        </div>
        <h3>Agent traci czas na leadach, zamiast na klientach</h3>
        <p>Bez kwalifikacji i automatyzacji agent dzwoni do dwudziestu osób, żeby umówić dwa spotkania. System powinien robić wstępne sito za niego.</p>
      </div>
    </div>
  </div>
</section>

<!-- ZAKRES - 3 FILARY -->
<section class="soft" id="oferta">
  <div class="wrap">
    <div class="eyebrow">Co robimy</div>
    <h2>Trzy filary, które działają razem.</h2>
    <p class="lead">Seller Access to jeden spójny pakiet. Każdy element wzmacnia pozostałe – marka buduje zasięgi, kampania zamienia je w zapytania, a proces zamienia zapytania w umowy.</p>
    <div class="filary-grid">
      <div class="filar-card">
        <div class="filar-badge">1</div>
        <h3>Lokalna marka biura</h3>
        <p>Budujemy rozpoznawalność biura w jego obszarze działań. Do 4 postów miesięcznie przygotowanych przez nas, promowanych w kampanii zasięgowej. Co miesiąc raport: zasięgi, koszt dotarcia, wzrost listy remarketingowej.</p>
        <ul class="items">
          <li>Treści i materiały graficzne do kampanii zasięgowej</li>
          <li>Kampania remarketingowa do osób, które widziały posty</li>
          <li>Raport miesięczny: zasięgi, koszt dotarcia, odsłony wideo</li>
        </ul>
      </div>
      <div class="filar-card">
        <div class="filar-badge">2</div>
        <h3>Kampanie pozyskujące sprzedających</h3>
        <p>Kampanie Meta Ads kierowane do właścicieli nieruchomości w obszarze biura. Zapytania trafiają do naszego CRM razem z odpowiedziami na pytania kwalifikujące. Dostępne w Wariancie B.</p>
        <ul class="items">
          <li>Kampanie Meta Ads (Facebook i Instagram) na sprzedających</li>
          <li>Formularz kwalifikujący z pytaniami o nieruchomość</li>
          <li>Zapytania na e-mail i do naszego CRM ze statusami</li>
        </ul>
      </div>
      <div class="filar-card">
        <div class="filar-badge">3</div>
        <h3>Proces sprzedaży</h3>
        <p>To element, którego nie ma w żadnej kampanii prowadzonej przez inne agencje. Automatyczny pierwszy kontakt po zgłoszeniu, kwalifikacja zapytań i droga klienta w naszym CRM. Dostępne w Wariancie B.</p>
        <ul class="items">
          <li>Automatyczny e-mail i SMS po zgłoszeniu – w kilka minut</li>
          <li>Kwalifikacja zapytań przed przekazaniem do agenta</li>
          <li>Droga klienta w CRM: od zapytania do podpisanej umowy</li>
          <li>Miesięczny przegląd KPI: konwersja, koszt pozyskania, liczba spotkań</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- DLA KOGO -->
<section id="dla-kogo">
  <div class="wrap">
    <div class="eyebrow">Dopasowanie</div>
    <h2>Seller Access działa najlepiej, gdy biuro jest gotowe do skalowania.</h2>
    <div class="grid g2" style="margin-top:40px">
      <div class="card">
        <span class="tag">Dla Ciebie, jeśli</span>
        <ul class="fit-list" style="margin-top:12px">
          <li>Masz zespół 6–20 lub więcej agentów</li>
          <li>Jesteś właścicielem i decydentem w biurze</li>
          <li>Biuro już zarabia – marketing to dla Ciebie stały koszt, nie eksperyment</li>
          <li>Szukasz partnera do skalowania, nie wykonawcy jednorazowej kampanii</li>
          <li>Planujesz współpracę na co najmniej 6 miesięcy</li>
        </ul>
      </div>
      <div class="card">
        <span class="tag grey">Nie dla Ciebie, jeśli</span>
        <ul class="fit-list no" style="margin-top:12px">
          <li>Prowadzisz jednoosobową działalność lub mikrobiuro</li>
          <li>Szukasz szybkiego ratunku na trudny miesiąc</li>
          <li>Oczekujesz, że "wchodzimy i od razu działa" bez Twojego zaangażowania</li>
          <li>Oceniasz efekty po 1–2 tygodniach</li>
        </ul>
      </div>
    </div>
    <div style="background:var(--blue-soft);border:1px solid #C0D0FA;border-radius:var(--radius-md);padding:22px 26px;margin-top:24px;max-width:860px">
      <b style="color:var(--blue)">Przed współpracą jest kwalifikacja.</b>
      <span style="color:var(--muted);font-size:15px"> Każde biuro przechodzi przez <a href="#kontakt" style="color:var(--blue);text-decoration:underline">${esc(FREE_NAME)}</a> – sprawdzamy, czy Seller Access ma sens na Twoim rynku i czy możemy dotrzymać zobowiązań.</span>
    </div>
  </div>
</section>

<!-- CENY -->
<section class="soft" id="ceny">
  <div class="wrap">
    <div class="eyebrow">Cennik</div>
    <h2>Dwa warianty. Jedna płatność miesięczna.</h2>
    <p class="lead">Budżet reklamowy rozliczasz osobno – bezpośrednio z Meta. W abonamencie jest strategia, kreacje, optymalizacja i raportowanie.</p>

    <div class="price-grid">
      <!-- WARIANT A -->
      <div class="price-card">
        <span class="tag">Wariant A</span>
        <h3>Lokalna marka biura</h3>
        <div class="amount">${esc(PRICE_A_NET)} zł <small>netto/mies.</small></div>
        <ul>
          <li>Do 4 postów miesięcznie przygotowanych przez nas</li>
          <li>Kampania zasięgowa promująca posty w obszarze biura</li>
          <li>Budowanie listy remarketingowej</li>
          <li>Raport miesięczny: zasięgi, koszt dotarcia, odsłony wideo</li>
        </ul>
        <p class="price-note">Materiały wideo i zdjęcia do rolek dostarcza biuro. Nie prowadzimy social mediów biura.</p>
        <a class="btn dark-outline" href="#kontakt" style="margin-top:22px;width:100%;justify-content:center">Wybierz Wariant A</a>
      </div>

      <!-- WARIANT B -->
      <div class="price-card featured">
        <span class="tag ok">Rekomendowany</span>
        <h3>Marka + sprzedaż</h3>
        <div class="amount">${esc(PRICE_B_NET)} zł <small>netto/mies.</small></div>
        <ul>
          <li>Wszystko z Wariantu A</li>
          <li>Kampanie Meta Ads (Facebook i Instagram) pozyskujące sprzedających</li>
          <li>Automatyczny pierwszy kontakt po zgłoszeniu (e-mail, SMS)</li>
          <li>Kwalifikacja zapytań, droga klienta w naszym CRM</li>
          <li>Raport od reklamy do umowy, miesięczny przegląd KPI</li>
        </ul>
        <p class="price-note">Budżet reklamowy od ${esc(BUDGET_MIN)} zł/mies. biuro płaci bezpośrednio do platform.</p>
        <a class="btn" href="#kontakt" style="margin-top:22px;width:100%;justify-content:center">Wybierz Wariant B</a>
      </div>
    </div>

    <!-- TABELA PORÓWNAWCZA A vs B -->
    <div class="compare-wrap">
      <table class="compare-table" aria-label="Porównanie wariantów A i B">
        <thead>
          <tr>
            <th>Funkcja</th>
            <th>Wariant A</th>
            <th>Wariant B</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Lokalna marka (do 4 postów/mies.)</td><td><span class="check">✓</span></td><td><span class="check">✓</span></td></tr>
          <tr><td>Kampania zasięgowa i remarketing</td><td><span class="check">✓</span></td><td><span class="check">✓</span></td></tr>
          <tr><td>Raport miesięczny</td><td><span class="check">✓</span></td><td><span class="check">✓</span></td></tr>
          <tr><td>Kampanie Meta Ads pozyskujące sprzedających z formularzem kwalifikującym</td><td><span class="dash">–</span></td><td><span class="check">✓</span></td></tr>
          <tr><td>Automatyczny e-mail i SMS po zgłoszeniu</td><td><span class="dash">–</span></td><td><span class="check">✓</span></td></tr>
          <tr><td>Kwalifikacja i ścieżka klienta w naszym CRM</td><td><span class="dash">–</span></td><td><span class="check">✓</span></td></tr>
          <tr><td>Miesięczny przegląd KPI</td><td><span class="dash">–</span></td><td><span class="check">✓</span></td></tr>
          <tr class="compare-outside">
            <td colspan="3">Poza ceną: budżet reklamowy (od ${esc(BUDGET_MIN)} zł/mies., płatny bezpośrednio do platform), SMS-y po koszcie rzeczywistym.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="compare-b-note"><strong>Wariant B zawiera całość Wariantu A</strong> plus kampanie pozyskujące, CRM i automatyzację.</p>

    <!-- PROMO BOX -->
    <div class="promo-box">
      <div>
        <h3>Promocja do ${esc(PROMO_LABEL)}</h3>
        <p>Współpraca na 12 miesięcy z planem na cały 2027 – rabat 10% na abonament przez cały rok.</p>
        <div class="prices">
          <div class="prow">Wariant A: <s>${esc(PRICE_A_NET)} zł</s> <b>${esc(PRICE_A_PROMO)} zł</b> netto/mies.</div>
          <div class="prow">Wariant B: <s>${esc(PRICE_B_NET)} zł</s> <b>${esc(PRICE_B_PROMO)} zł</b> netto/mies.</div>
        </div>
      </div>
      <a class="btn" href="#kontakt">Skorzystaj z rabatu</a>
    </div>

    <!-- TODO: Wiktor – zweryfikuj zasady rabatu (proporcjonalne vs utrata) -->
    <p class="promo-terms-note">${esc(PROMO_TERMS_RABAT)}</p>

    <p class="conditions">Wynagrodzenie podane w kwocie netto, do kwot należy doliczyć 23% VAT. Umowa na minimum ${esc(CONTRACT_MIN)}. Rezygnacja po ${esc(CONTRACT_NOTICE)}. Nie obiecujemy konkretnej liczby umów na wyłączność – gwarantujemy przejrzysty i mierzalny proces.</p>
  </div>
</section>

<!-- PROCES -->
<section id="proces">
  <div class="wrap">
    <div class="eyebrow">Jak zaczynamy</div>
    <h2>Od pierwszej rozmowy do startu kampanii w 5 krokach.</h2>
    <div class="steps-wrap">
      <div class="step-row">
        <div class="step-num">1</div>
        <div>
          <h3>Kwalifikacja biura</h3>
          <p>Zanim zaproponujemy współpracę, sprawdzamy Twój rynek, liczbę agentów, obecny sposób pozyskiwania i cele na następne 12 miesięcy. Chcemy mieć pewność, że Seller Access ma sens na Twoim obszarze.</p>
        </div>
      </div>
      <div class="step-row">
        <div class="step-num">2</div>
        <div>
          <h3>${esc(FREE_NAME)}</h3>
          <p>30-minutowa rozmowa robocza. Analizujemy sytuację, pokazujemy realny potencjał rynku i liczymy, przy jakiej liczbie umów inwestycja się zwraca. Bez zobowiązania – decyzja po rozmowie.</p>
        </div>
      </div>
      <div class="step-row">
        <div class="step-num">3</div>
        <div>
          <h3>Wstępny plan i oferta</h3>
          <p>Na podstawie analizy przygotowujemy wstępny plan działań i ofertę. Ustalamy obszar kampanii, grupę docelową, budżet reklamowy i harmonogram startowy.</p>
        </div>
      </div>
      <div class="step-row">
        <div class="step-num">4</div>
        <div>
          <h3>Wdrożenie</h3>
          <p>Podpis umowy elektronicznie, konfiguracja kont reklamowych, wdrożenie CRM i automatyzacji. Pierwsze kreacje do akceptacji biura. Start w ciągu 5–7 dni roboczych od podpisania umowy.</p>
        </div>
      </div>
      <div class="step-row">
        <div class="step-num">5</div>
        <div>
          <h3>Start i przeglądy miesięczne</h3>
          <p>Kampanie startują. Co 30 dni miesięczny przegląd KPI: ile zapytań, ile spotkań, ile umów, koszt pozyskania – i co robimy w następnym miesiącu. Współpraca oparta na danych, nie na domysłach.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- KTO ZA TYM STOI -->
<section>
  <div class="wrap">
    <div class="eyebrow">O nas</div>
    <h2>Kto za tym stoi.</h2>
    <div class="wiktor-block">
      <div class="wiktor-photo-wrap">
        <picture>
          <source srcset="${esc(WIKTOR_PHOTO_WEBP)}" type="image/webp">
          <img src="${esc(WIKTOR_PHOTO_JPG)}" alt="Wiktor Rataj" class="wiktor-photo" width="112" height="112" loading="lazy">
        </picture>
      </div>
      <div>
        <div class="wiktor-name">Wiktor Rataj</div>
        <div class="wiktor-role">Founder &amp; Owner, LTTT MEDIA</div>
        <p class="wiktor-bio">Prowadzę LTTT MEDIA i osobiście rozmawiam z każdym biurem przed startem współpracy. Zaufało nam ponad 200 firm z branży nieruchomości.</p>
      </div>
    </div>
  </div>
</section>

<!-- OPINIE -->
<section class="soft">
  <div class="wrap">
    <div class="eyebrow">Opinie klientów</div>
    <h2>Co mówią biura, z którymi pracujemy.</h2>
    <p class="lead">Poniżej opinie z Google. Wyniki są indywidualnymi wynikami klientów i nie stanowią gwarancji ich powtórzenia.</p>

    <div class="reviews-videos">
      <div class="yt-wrap">
        <iframe src="https://www.youtube.com/embed/Zzghsi8MwtU" title="Opinia klienta LTTT MEDIA" allowfullscreen loading="lazy"></iframe>
      </div>
      <div class="yt-wrap">
        <iframe src="https://www.youtube.com/embed/XNaKz0Yq-ak" title="Opinia klienta LTTT MEDIA" allowfullscreen loading="lazy"></iframe>
      </div>
    </div>

    <div class="reviews-cards">
      <div class="review-card">
        <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <p>„Zdecydowanie polecamy współpracę z LTTT Media! To świetnie zorganizowany zespół specjalistów, w pełni skoncentrowany na rozwiązaniach. Pełni energii i pozytywnego nastawienia, co realnie przekłada się na osiągane rezultaty. Skupiają się na celach i potrzebach klientów, wykazując przy tym ogromną cierpliwość i wyrozumiałość. Skuteczność oraz wysoka jakość obsługi klienta to ich najmocniejsze strony."</p>
        <div class="review-who"><span>Biuro Nieruchomości RE/MAX Impact</span></div>
        <div class="google-logo">
          <svg width="14" height="14" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Opinia z Google
        </div>
      </div>
      <div class="review-card">
        <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <p>„Każdemu kto się zastanawia, nie traćcie czasu tylko podejmujcie współpracę z Wiktorem! Jesteśmy więcej niż zadowoleni, ilość leadów jaką wygenerowali świetna, kontakt na bieżąco również świetny. Odpowiedzi na każde nasze pytanie, czy zmiany błyskawiczne! Polecam, polecam, polecam! :)"</p>
        <div class="review-who"><span>Wiktoria Lakoma</span></div>
        <div class="google-logo">
          <svg width="14" height="14" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Opinia z Google
        </div>
      </div>
    </div>
  </div>
</section>

<!-- FAQ -->
<section id="faq">
  <div class="wrap">
    <div class="eyebrow">FAQ</div>
    <h2>Najczęściej zadawane pytania.</h2>
    <div style="margin-top:28px;max-width:860px">
      <details open>
        <summary>Czy gwarantujecie konkretną liczbę umów na wyłączność?</summary>
        <p>Nie. Liczba umów zależy od rozmów prowadzonych przez Twój zespół, obszaru biura i rynku. Gwarantujemy przejrzysty i mierzalny proces – wiesz dokładnie, ile zapytań przyszło, ile spotkań się odbyło i co się stało z każdym leadem. Nie współpracujemy z biurami, dla których efekty nie mają szansy się pojawić.</p>
      </details>
      <details>
        <summary>Co wchodzi w skład budżetu reklamowego i jak go rozliczacie?</summary>
        <p>Budżet reklamowy płaci biuro bezpośrednio do Meta (Facebook, Instagram) – z własnej karty, na własnym koncie reklamowym. Zalecamy minimum ${esc(BUDGET_MIN)} zł miesięcznie na kampanie pozyskujące sprzedających. Budżet nie jest częścią abonamentu – masz pełną kontrolę nad wydatkami.</p>
      </details>
      <details>
        <summary>Na czym polega ${esc(FREE_NAME)}?</summary>
        <p>To 30-minutowa rozmowa robocza. Sprawdzamy Twój obszar, liczbę agentów, obecny sposób pozyskiwania ofert i cele na następne 12 miesięcy. Na podstawie analizy pokazujemy, czy Seller Access ma sens na Twoim rynku i przy jakiej liczbie umów inwestycja się zwraca. Bez zobowiązania – decyzja należy do Ciebie.</p>
      </details>
      <details>
        <summary>Jaki jest minimalny okres współpracy i czy można zrezygnować wcześniej?</summary>
        <p>Minimalna umowa to ${esc(CONTRACT_MIN)}. Po ${esc(CONTRACT_NOTICE)}. Marketing oparty na budowaniu marki i procesu potrzebuje czasu – pierwsze wyraźne efekty zazwyczaj widać po 2–3 miesiącach. Dlatego nie współpracujemy z biurami oczekującymi efektów po 2 tygodniach.</p>
      </details>
      <details>
        <summary>Jaki jest rabat przy umowie rocznej i co się dzieje przy wcześniejszym zakończeniu?</summary>
        <!-- TODO: Wiktor – zweryfikuj zasady rabatu (proporcjonalne vs utrata) -->
        <p>Przy umowie na 12 miesięcy rabat wynosi 10%. ${esc(PROMO_TERMS_RABAT)} Rabat obowiązuje do ${esc(PROMO_LABEL)}.</p>
      </details>
      <details>
        <summary>Pracujecie z biurami w całej Polsce?</summary>
        <p>Tak, współpracujemy z biurami nieruchomości w całej Polsce. Kampanie kierujemy na konkretny obszar geograficzny biura – Twoje miasto i okolicę. Przed współpracą sprawdzamy potencjał rynku i oceniamy, czy dany obszar pozwala na realizację założonych celów.</p>
      </details>
      <details>
        <summary>Co jest potrzebne, żeby zacząć współpracę?</summary>
        <p>Do startu potrzebujemy: dostępu do konta reklamowego Meta (lub założenia nowego), budżetu reklamowego od ${esc(BUDGET_MIN)} zł/mies. płatnego bezpośrednio do platform, danych do konfiguracji naszego CRM i automatyzacji oraz materiałów wideo i zdjęć do kampanii zasięgowej (dostarczasz Ty). Całą konfigurację techniczną robimy po naszej stronie.</p>
      </details>
    </div>
  </div>
</section>

<!-- KONTAKT / FORMULARZ -->
<section class="dark" id="kontakt">
  <div class="wrap">
    <div class="eyebrow">Następny krok</div>
    <h2 style="max-width:720px">Sprawdź, czy Seller Access ma sens dla Twojego biura.</h2>
    <p class="lead" style="max-width:640px;margin-bottom:40px">Wypełnij formularz – odezwiemy się w ciągu jednego dnia roboczego, umówimy <strong style="color:#fff">${esc(FREE_NAME)}</strong> i pokażemy realny potencjał Twojego rynku.</p>

    <div class="form-wrap">
      <form id="kwalifikacja" novalidate>
        <div class="form-grid">
          <div class="field">
            <label for="imie">Imię i nazwisko *</label>
            <input type="text" id="imie" name="imie" placeholder="Jan Kowalski" required autocomplete="name">
            <span class="form-error" id="err-imie">Pole wymagane</span>
          </div>
          <div class="field">
            <label for="tel">Telefon *</label>
            <input type="tel" id="tel" name="tel" placeholder="+48 500 000 000" required autocomplete="tel">
            <span class="form-error" id="err-tel">Podaj numer telefonu</span>
          </div>
          <div class="field">
            <label for="email">E-mail *</label>
            <input type="email" id="email" name="email" placeholder="jan@biuro.pl" required autocomplete="email">
            <span class="form-error" id="err-email">Podaj poprawny e-mail</span>
          </div>
          <div class="field">
            <label for="biuro">Nazwa biura i miasto *</label>
            <input type="text" id="biuro" name="biuro" placeholder="Biuro Nieruchomości XYZ, Warszawa" required autocomplete="organization">
            <span class="form-error" id="err-biuro">Pole wymagane</span>
          </div>
          <div class="field">
            <label for="agenci">Liczba agentów</label>
            <select id="agenci" name="agenci">
              <option value="">– wybierz –</option>
              <option>1–2</option>
              <option>3–5</option>
              <option>6–10</option>
              <option>11+</option>
            </select>
          </div>
          <div class="field">
            <label>Interesujący wariant</label>
            <div class="radio-group">
              <div class="radio-option">
                <input type="radio" id="war-a" name="wariant" value="Wariant A">
                <label for="war-a"><strong>Wariant A</strong>Lokalna marka</label>
              </div>
              <div class="radio-option">
                <input type="radio" id="war-b" name="wariant" value="Wariant B">
                <label for="war-b"><strong>Wariant B</strong>Marka + sprzedaż</label>
              </div>
              <div class="radio-option">
                <input type="radio" id="war-x" name="wariant" value="Jeszcze nie wiem" checked>
                <label for="war-x"><strong>Jeszcze nie wiem</strong>pomożecie wybrać</label>
              </div>
            </div>
          </div>
        </div>

        <button type="submit" class="btn submit-btn">
          <span class="form-send-txt">Umów ${esc(FREE_NAME)} →</span>
          <span class="form-sending">Wysyłanie...</span>
        </button>

        <!-- RODO -->
        <p class="form-rodo">Administratorem danych jest ${esc(COMPANY_LEGAL)}, ${esc(COMPANY_ADDR)}. Dane przetwarzamy w celu kontaktu w sprawie usługi. Szczegóły: <a href="${esc(URL_PRIVACY)}">polityka prywatności</a>.</p>

        <div id="form-success">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" stroke-width="2.5" style="margin:0 auto 12px"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>
          <h3>Wysłano! Do zobaczenia na rozmowie.</h3>
          <p style="color:var(--muted);margin-top:8px">Skontaktujemy się w ciągu jednego dnia roboczego.</p>
        </div>
      </form>
    </div>

    <div class="contact-alt">
      <div class="contact-item">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.37 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 5.65 5.65l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z"/></svg>
        Zadzwoń: <a href="tel:${esc(PHONE)}">${esc(PHONE_DISPLAY)}</a>
      </div>
      <div class="contact-item">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        Napisz: <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a>
      </div>
    </div>
  </div>
</section>

<!-- WYNIKI – ukryte do uzupełnienia danymi case study -->
<!-- TODO: uzupełnij danymi case study przed publikacją, następnie usuń atrybut hidden -->
<section id="wyniki" hidden>
  <div class="wrap">
    <div class="eyebrow">Wyniki</div>
    <h2>Konkretne efekty dla biur nieruchomości.</h2>
    <div class="grid g3" style="margin-top:40px">
      <div class="card case">
        <span class="case-label">Biuro / miasto</span>
        <span class="case-value"><!-- TODO: nazwa biura i miasto --></span>
        <span class="case-label" style="margin-top:8px">Czas współpracy</span>
        <span class="case-value"><!-- TODO: np. 6 miesięcy --></span>
        <span class="case-label" style="margin-top:8px">Wynik</span>
        <span class="case-value"><!-- TODO: liczba umów na wyłączność lub zapytań --></span>
        <span class="case-label" style="margin-top:8px">Budżet reklamowy</span>
        <span class="case-value"><!-- TODO: np. 3 500 zł/mies. --></span>
      </div>
      <div class="card case">
        <span class="case-label">Biuro / miasto</span>
        <span class="case-value"><!-- TODO: nazwa biura i miasto --></span>
        <span class="case-label" style="margin-top:8px">Czas współpracy</span>
        <span class="case-value"><!-- TODO: np. 12 miesięcy --></span>
        <span class="case-label" style="margin-top:8px">Wynik</span>
        <span class="case-value"><!-- TODO: liczba umów na wyłączność lub zapytań --></span>
        <span class="case-label" style="margin-top:8px">Budżet reklamowy</span>
        <span class="case-value"><!-- TODO: np. 5 000 zł/mies. --></span>
      </div>
      <div class="card case">
        <span class="case-label">Biuro / miasto</span>
        <span class="case-value"><!-- TODO: nazwa biura i miasto --></span>
        <span class="case-label" style="margin-top:8px">Czas współpracy</span>
        <span class="case-value"><!-- TODO: np. 9 miesięcy --></span>
        <span class="case-label" style="margin-top:8px">Wynik</span>
        <span class="case-value"><!-- TODO: liczba umów na wyłączność lub zapytań --></span>
        <span class="case-label" style="margin-top:8px">Budżet reklamowy</span>
        <span class="case-value"><!-- TODO: np. 4 000 zł/mies. --></span>
      </div>
    </div>
  </div>
</section>

<footer>
  <div class="wrap">
    <div>
      Seller Access to produkt ${esc(COMPANY_LEGAL)}<br>
      ${esc(COMPANY_ADDR)}
      <div class="footer-links" style="margin-top:10px">
        <!-- TODO: zweryfikuj URL polityki prywatności i regulaminu na ltttmedia.pl -->
        <a href="${esc(URL_PRIVACY)}">Polityka prywatności</a>
        <a href="${esc(URL_TERMS)}">Regulamin</a>
      </div>
    </div>
    <div style="text-align:right"><a href="tel:${esc(PHONE)}">${esc(PHONE)}</a> &bull; <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a><br>© 2026 LTTT MEDIA</div>
  </div>
</footer>

<script>
/* ---- Countdown ---- */
(function(){
  var end = new Date('${PROMO_END_ISO}');
  function pad(n){return n<10?'0'+n:n}
  function tick(){
    var now=new Date(), diff=end-now;
    if(diff<=0){
      ['tt-d','tt-h','tt-m','pt-d','pt-h','pt-m','pt-s'].forEach(function(id){
        var el=document.getElementById(id); if(el) el.textContent='00';
      });
      return;
    }
    var d=Math.floor(diff/864e5),
        h=Math.floor((diff%864e5)/36e5),
        m=Math.floor((diff%36e5)/6e4),
        s=Math.floor((diff%6e4)/1e3);
    var tt_d=document.getElementById('tt-d'); if(tt_d) tt_d.textContent=d;
    var tt_h=document.getElementById('tt-h'); if(tt_h) tt_h.textContent=pad(h);
    var tt_m=document.getElementById('tt-m'); if(tt_m) tt_m.textContent=pad(m);
    var pt_d=document.getElementById('pt-d'); if(pt_d) pt_d.textContent=d;
    var pt_h=document.getElementById('pt-h'); if(pt_h) pt_h.textContent=pad(h);
    var pt_m=document.getElementById('pt-m'); if(pt_m) pt_m.textContent=pad(m);
    var pt_s=document.getElementById('pt-s'); if(pt_s) pt_s.textContent=pad(s);
  }
  tick(); setInterval(tick,1000);
})();

/* ---- Formularz ---- */
(function(){
  var form = document.getElementById('kwalifikacja');
  if(!form) return;

  var WEBHOOK = '${WEBHOOK}';

  function showErr(id, show) {
    var el=document.getElementById(id);
    if(el) el.style.display=show?'block':'none';
  }
  function markField(id, valid) {
    var el=document.getElementById(id);
    if(el) el.style.borderColor=valid?'':'#DC2626';
  }

  form.addEventListener('submit', async function(e){
    e.preventDefault();

    var imieEl  = document.getElementById('imie');
    var telEl   = document.getElementById('tel');
    var emailEl = document.getElementById('email');
    var biuroEl = document.getElementById('biuro');

    var ok = true;

    var imieOk = imieEl && imieEl.value.trim().length > 1;
    showErr('err-imie', !imieOk); markField('imie', imieOk);
    if(!imieOk) ok=false;

    var telOk = telEl && telEl.value.replace(/\\D/g,'').length >= 9;
    showErr('err-tel', !telOk); markField('tel', telOk);
    if(!telOk) ok=false;

    var emailOk = emailEl && /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(emailEl.value.trim());
    showErr('err-email', !emailOk); markField('email', emailOk);
    if(!emailOk) ok=false;

    var biuroOk = biuroEl && biuroEl.value.trim().length > 2;
    showErr('err-biuro', !biuroOk); markField('biuro', biuroOk);
    if(!biuroOk) ok=false;

    if(!ok) return;

    var sendTxt = form.querySelector('.form-send-txt');
    var sendSpin = form.querySelector('.form-sending');
    var submitBtn = form.querySelector('.submit-btn');
    sendTxt.style.display='none';
    sendSpin.style.display='inline';
    submitBtn.disabled=true;

    var wariantEl = form.querySelector('input[name="wariant"]:checked');
    var data = new URLSearchParams();
    data.append('imie',  imieEl.value.trim());
    data.append('tel',   telEl.value.trim());
    data.append('email', emailEl.value.trim());
    data.append('biuro', biuroEl.value.trim());
    var agenciEl = document.getElementById('agenci');
    if(agenciEl) data.append('agenci', agenciEl.value);
    data.append('wariant', wariantEl ? wariantEl.value : '');
    data.append('source', 'seller-access.ltttmedia.pl');
    data.append('timestamp', new Date().toISOString());

    try{
      await fetch(WEBHOOK, {method:'POST', body:data});
    }catch(e){}

    form.style.display='none';
    var success=document.getElementById('form-success');
    if(success) success.style.display='block';
    if(typeof fbq==='function') fbq('track','Lead');
    setTimeout(function(){window.location.href='/dziekujemy/';},1500);
  });
})();
</script>
</body>
</html>`;
}

// ===== STRONA DZIĘKUJEMY =====
function buildThanks() {
  return `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Dziękujemy – ${esc(FREE_NAME)} | LTTT MEDIA Seller Access</title>
<!-- Consent Mode v2 + GTM. Pełny URL bo subdomena. -->
<script src="https://ltttmedia.pl/consent.js" defer><\/script>
<script src="https://ltttmedia.pl/lp-tracking.js" defer><\/script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@700;800&family=Inter:wght@400;500&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Inter",sans-serif;background:#0B1830;color:#fff;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 24px;text-align:center;-webkit-font-smoothing:antialiased}
.icon{width:76px;height:76px;border-radius:50%;background:rgba(22,163,74,.15);border:2px solid rgba(22,163,74,.4);display:flex;align-items:center;justify-content:center;margin:0 auto 26px}
h1{font-family:"Manrope",sans-serif;font-size:clamp(28px,4vw,42px);font-weight:800;letter-spacing:-.025em;margin-bottom:14px}
p{color:#BBC8E8;font-size:17px;max-width:520px;line-height:1.65}
.next{margin-top:38px;display:flex;flex-direction:column;gap:10px;align-items:center}
.next p{font-size:15px;color:#7EA3FF}
.btn{display:inline-flex;align-items:center;gap:8px;background:#2F5FE0;color:#fff;font-family:"Manrope",sans-serif;font-weight:700;font-size:15px;padding:14px 28px;border-radius:10px;text-decoration:none;transition:background .15s,transform .12s}
.btn:hover{background:#1F4FC0;transform:translateY(-1px)}
.contact{margin-top:26px;font-size:14px;color:#5A6788}
.contact a{color:#7EA3FF;transition:color .12s}
.contact a:hover{color:#fff}
.rodo-note{margin-top:28px;font-size:12px;color:#3A4A6A;max-width:440px}
.rodo-note a{color:#5A7CC0;text-decoration:underline}
</style>
</head>
<body data-lp-lead>

<div class="icon">
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2.5">
    <circle cx="12" cy="12" r="10"/>
    <path d="M9 12l2 2 4-4"/>
  </svg>
</div>

<h1>Dziękujemy za zgłoszenie!</h1>
<p>Odezwiemy się do Ciebie w ciągu jednego dnia roboczego. Przygotujemy się do rozmowy – sprawdzimy Twój obszar i rynek zanim się odezwiemy.</p>

<div class="next">
  <p>W międzyczasie:</p>
  <a class="btn" href="/">Wróć na stronę główną</a>
</div>

<div class="contact">
  Pytania? <a href="tel:${esc(PHONE)}">${esc(PHONE)}</a> lub <a href="mailto:${esc(EMAIL)}">${esc(EMAIL)}</a>
</div>

<p class="rodo-note">Administratorem danych jest ${esc(COMPANY_LEGAL)}. <a href="${esc(URL_PRIVACY)}">Polityka prywatności</a>.</p>

<script>
/* Lead event dla Meta Pixel, jeśli skonfigurowany */
if(typeof fbq==='function'){
  fbq('track','Lead');
}
/* Zdarzenie do dataLayer dla GTM */
if(window.dataLayer){
  window.dataLayer.push({event:'Lead',lead_source:'seller-access',form_name:'Seller Access'});
}
<\/script>
</body>
</html>`;
}

// ===== ZAPIS PLIKÓW =====
console.log('Generuję strony Seller Access...');
write(OUT, 'index.html', buildMain());
write(path.join(OUT, 'dziekujemy'), 'index.html', buildThanks());
console.log('Gotowe. Pliki zapisane w: ' + OUT);
