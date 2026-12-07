// Generuje stronę oferty Seller Access (nowa wersja, dla biur nieruchomości) jako samodzielną paczkę plików
// do wgrania na subdomenę seller-access.ltttmedia.pl (osobny hosting, nie ta strona).
// Uruchom: node scripts/build-seller-access-page.js            -> wynik w ../seller-access-dist
//          OUT=/inna/sciezka node scripts/build-seller-access-page.js
// UWAGA: wyniku NIE generujemy do repozytorium głównej strony, żeby ltttmedia.pl nie dublowało treści z subdomeny.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const root = path.join(__dirname, "..");
const OUT = process.env.OUT || path.join(root, "..", "seller-access-dist");
const SITE = "https://seller-access.ltttmedia.pl";
const MAIN_SITE = "https://ltttmedia.pl";

// Opinie z Google: jedno źródło z główną stroną (tablica `reviews` w script.js).
const mainJs = fs.readFileSync(path.join(root, "script.js"), "utf8");
const REVIEWS_ALL = vm.runInNewContext(mainJs.match(/const reviews = (\[[\s\S]*?\n\]);/)[1]);
const REVIEWS_FIRST = ["Artur Buchowicz", "Wiktoria Lakoma"];
const REVIEWS = [...REVIEWS_FIRST.map((n) => REVIEWS_ALL.find((r) => r.name === n)).filter(Boolean), ...REVIEWS_ALL.filter((r) => !REVIEWS_FIRST.includes(r.name))];
const GOOGLE_G_SVG = vm.runInNewContext(mainJs.match(/var GOOGLE_G_SVG =([\s\S]*?);\n/)[1]);
const GOOGLE_REVIEWS_URL = "https://share.google/TbJWB8WzyjgWP5Did";
const FOUNDER_LINKEDIN = "https://pl.linkedin.com/in/wiktor-rataj-66a68a34b";

const nbsp = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---------- Ceny i oferta (ustalone z Wiktorem 7.12.2026) ----------
const PRICE_A = 2240; // wariant A: marka, netto / mies.
const PRICE_B = 4890; // wariant B: marka + leady + proces, netto / mies.
const PROMO_PCT = 10; // rabat przy 12 miesiącach
const PROMO_UNTIL = "31.12.2026";
const promo = (p) => Math.round(p * (100 - PROMO_PCT) / 100);
const zl = (n) => `${nbsp(n)} zł`;

// Formularz kwalifikujący z naszego CRM (GoHighLevel). Puste = strona pokaże telefon i e-mail zamiast formularza.
// TODO: utwórz formularz kwalifikujący w CRM (pola w sekcji "Pola formularza" w odpowiedzi) i wklej jego ID.
const CRM_FORM_ID = "";
const CRM_FORM_URL = `https://api.leadconnectorhq.com/widget/form/${CRM_FORM_ID}`;
const FORM_NAME = "Seller Access: kwalifikacja biura";

const TITLE = "Seller Access: marka lokalna i sprzedaż dla biur nieruchomości | LTTT MEDIA";
const DESC = `Marka lokalna, kampanie pozyskujące sprzedających i proces sprzedaży w jednym pakiecie dla biur nieruchomości (6–20+ osób). Od ${nbsp(PRICE_A)} zł netto miesięcznie. Bezpłatny plan wzrostu biura.`;
const TOP_BANNER = `Oferta do ${PROMO_UNTIL}: rabat ${PROMO_PCT}% przy współpracy na 12 miesięcy`;
const H1 = "Same leady to za mało. Zbuduj markę i proces, które zamieniają zapytania w umowy";
const LEAD = "Seller Access to pakiet dla biur nieruchomości: lokalna marka, kampanie pozyskujące sprzedających i obsługa każdego kontaktu aż do umowy. Dla biur, które już zarabiają i chcą rosnąć w sposób przewidywalny.";

const FOUNDER_IMG = "/img/wiktor-rataj-lp";
const FOUNDER_ALT = "Wiktor Rataj, założyciel LTTT MEDIA";
const founderPicture = (sizes, eager) => `<picture>
          <source type="image/webp" srcset="${FOUNDER_IMG}-480.webp 480w, ${FOUNDER_IMG}-800.webp 800w" sizes="${sizes}">
          <img src="${FOUNDER_IMG}.jpg" width="800" height="1000" alt="${esc(FOUNDER_ALT)}" decoding="async"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>
        </picture>`;
const HERO_CARD_NOTE_HTML = "Specjalizujemy się wyłącznie w branży nieruchomości. Zaufało nam ponad 200 firm z branży <strong>nieruchomości</strong>.";

// Sekcja problemu: trzy powody, dla których samo generowanie leadów nie rozwiązuje problemu biura.
const PROBLEM = [
  ["Same leady zaspokajają braki tylko na chwilę", "Kampania leadowa wypełnia kalendarz na kilka tygodni, ale nie zmienia tego, jak biuro zdobywa zaufanie i jak obsługuje kontakty. Gdy budżet się kończy, wraca ta sama luka."],
  ["Marka lokalna jest kluczem do skali biura", "Właściciele, którzy są rozpoznawalni w swoim mieście, płacą mniej za kontakt, łatwiej rekrutują agentów i częściej są pierwszym wyborem sprzedającego."],
  ["Proces sprzedaży jest ważniejszy niż marketing", "Bez szybkiego, jakościowego kontaktu i śledzenia drogi klienta w CRM nawet dobre leady nie kończą się umową. Marketing dostarcza zapytania, a proces decyduje, ile z nich zamienia się w wyłączność."],
];

const DELIV = [
  ["Lokalna marka biura", "brand", "Bądź pierwszym wyborem sprzedającego w swoim mieście", "Przygotowujemy do 4 postów miesięcznie, czyli treści o rynku lokalnym, o biurze i o Twoich agentach, i promujemy je w kampanii zasięgowej, która buduje rozpoznawalność w Twojej okolicy. Nie prowadzimy Twoich social mediów, tylko dbamy o to, żeby każdy post realnie dotarł do właściwych osób."],
  ["Kampanie pozyskujące sprzedających", "target", "Meta Ads i Google Ads zbudowane na tle marki", "Prowadzimy kampanie, które sprowadzają zapytania od osób chcących sprzedać nieruchomość. Kampania działa na rozpoznawalnej marce, a nie na anonimowym biurze. Dzięki temu kontakt częściej odbiera telefon i częściej podejmuje rozmowę."],
  ["Proces sprzedaży po zapytaniu", "bell", "Automatyczny pierwszy kontakt i droga klienta w CRM", "Każde zapytanie dostaje natychmiastową odpowiedź (e-mail i SMS), a my śledzimy jego drogę w CRM od pierwszego kontaktu do umowy. Dostajesz raport, który pokazuje, gdzie kontakty się zatrzymują, zanim zamienią się w wyłączność. To ten sam mechanizm, który wdrażamy u deweloperów."],
];

const ICONS = {
  brand: '<path d="M12 3 4 7v6c0 4.4 3.4 7.7 8 9 4.6-1.3 8-4.6 8-9V7z"/><path d="m9 12 2 2 4-4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  target2: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  plan: '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;

const FORWHO_PLUS = "Dla właścicieli i współwłaścicieli biur nieruchomości z zespołem 6–20+ osób, w dowolnym mieście w Polsce. Biur, które już zarabiają, traktują marketing jako stały koszt operacyjny i szukają partnera do skalowania, a nie ratunku.";
const FORWHO_LEAD = "Biuro nieruchomości z zespołem 6–20+ osób, w którym właściciel deleguje część operacji.";
const NOTFOR = [
  "Dla jednoosobowych działalności i mikrobiur. Potrzebujemy zespołu, który przejmie rozmowy z pozyskanych kontaktów.",
  "Dla biur szukających szybkiego ratunku. Wdrażamy markę i proces, a nie jednorazową kampanię.",
  "Dla firm oczekujących rozwiązania typu „wchodzisz i działa”. Zaczynamy od kwalifikacji biura i bezpłatnej analizy sytuacji.",
  "Dla biur, które oceniają skuteczność po 1–2 tygodniach. Wyniki oceniamy w skali miesięcy.",
];

const STEPS = [
  ["Kwalifikacja biura", "Krótki formularz: wielkość zespołu, miasto, sposób pozyskiwania klientów, CRM. Nie każde biuro do nas pasuje, więc zaczynamy od sprawdzenia, czy możemy realnie pomóc.", "odpowiedź w 24 godziny"],
  ["Bezpłatny plan wzrostu biura", "Rozmowa online z Wiktorem. Analizujemy markę biura w Twoim mieście, obecną obsługę kontaktów i drogę klienta w CRM, a następnie wskazujemy, co blokuje wzrost.", "20–30 minut"],
  ["Wstępny plan i oferta", "Dostajesz plan działań i jedną przejrzystą ofertę w wybranym wariancie. Zawiera wycenę, zakres, harmonogram i jasne warunki rezygnacji.", "do 3 dni roboczych od rozmowy"],
  ["Wdrożenie", "Zbieramy dostępy, ustawiamy kampanię zasięgową, formularze, automatyzacje i śledzenie drogi klienta w CRM. Przygotowujemy pierwsze posty.", "po podpisaniu umowy"],
  ["Start i miesięczne przeglądy", "Uruchamiamy kampanie, a raz w miesiącu spotykamy się online. Omawiamy wyniki i priorytety na kolejny okres.", "co miesiąc"],
];

const FAQ = [
  ["Czym różni się wariant A od wariantu B?", "Wariant A to budowa lokalnej marki: do 4 postów miesięcznie, promowanych w kampanii zasięgowej. Wariant B zawiera to samo i dodaje kampanie Meta i Google Ads pozyskujące sprzedających oraz proces sprzedaży po zapytaniu: automatyczny e-mail i SMS oraz śledzenie drogi klienta w CRM."],
  ["Czy prowadzicie nasze social media?", "Nie. Przygotowujemy do 4 postów miesięcznie i promujemy je tak, żeby realnie uzyskiwały zasięg. Nie zarządzamy codziennie Waszymi profilami. Materiały do rolek, czyli nagrania z biura i od agentów, dostarcza biuro, a my je montujemy."],
  ["Czy gwarantujecie liczbę umów?", "Nie obiecujemy konkretnej liczby umów ani leadów, bo wynik zależy też od rynku lokalnego, oferty i pracy biura. Gwarantujemy przejrzystość i mierzalny proces: widzisz każdego leada, każdą złotówkę budżetu i to, na którym etapie drogi klienta kontakty się zatrzymują."],
  ["Kto płaci za budżet reklamowy?", "Budżet reklamowy w Meta i Google rozliczasz bezpośrednio z platformami, osobno od abonamentu. Wszystkie ceny na stronie są cenami netto za obsługę."],
  ["Na jak długo podpisujemy umowę i jak wygląda rezygnacja?", "Umowa obowiązuje minimum 6 miesięcy. Po pierwszych 3 miesiącach możesz zrezygnować, informując nas z 2-tygodniowym wyprzedzeniem. W ofercie do 31.12.2026 współpraca na 12 miesięcy z planem na cały 2027 jest objęta rabatem 10%."],
  ["Czy to oferta dla każdego biura?", "Nie. Pracujemy z biurami, które mają zespół (6–20+ osób), już zarabiają i traktują marketing jako stały koszt. Dlatego zaczynamy od krótkiej kwalifikacji, a dopiero potem umawiamy bezpłatną analizę sytuacji biura."],
];

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": ["Organization", "ProfessionalService"], "@id": `${MAIN_SITE}/#organization`, name: "LTTT MEDIA", legalName: "Lead To The Top Media Sp. z o.o.", url: `${MAIN_SITE}/`, telephone: "+48511205230", email: "kontakt@ltttmedia.pl" },
    { "@type": "WebPage", name: TITLE, description: DESC, url: `${SITE}/`, inLanguage: "pl", publisher: { "@id": `${MAIN_SITE}/#organization` } },
    { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

const head = (title, desc, url, robots, extra) => `<!DOCTYPE html>
<html lang="pl" class="lp-page">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${robots}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pl_PL">
<meta property="og:site_name" content="LTTT MEDIA">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${MAIN_SITE}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#0B1830">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700;800;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="/seller-access.css">
<script src="/consent.js" defer></script>
${extra || ""}</head>`;

const html = `${head(TITLE, DESC, `${SITE}/`, "index, follow, max-image-preview:large", `<script src="/lp-tracking.js" defer></script>\n<script type="application/ld+json">${JSON.stringify(ld)}</script>\n`)}
<body>
<a class="skip-link" href="#main">Przejdź do treści</a>
<div class="top-banner">${esc(TOP_BANNER)}</div>
<header class="site-header lp-header" id="lpHeader">
  <div class="container">
    <a href="#" class="logo" aria-label="LTTT MEDIA">
      <span class="logo-main">LTTT MEDIA</span>
      <span class="logo-sub">LEAD TO THE TOP</span>
    </a>
    <nav class="lp-nav" aria-label="Sekcje strony">
      <a href="#dlaczego">Dlaczego</a>
      <a href="#zakres">Zakres</a>
      <a href="#dla-kogo">Dla kogo</a>
      <a href="#cena">Cena</a>
      <a href="#jak-to-dziala">Współpraca</a>
      <a href="#faq">FAQ</a>
    </nav>
    <div class="lp-header-actions">
      <a href="tel:+48511205230" class="lp-header-phone">+48 511 205 230</a>
      <a href="#rozmowa" class="btn btn-primary">Odbierz plan wzrostu →</a>
    </div>
  </div>
</header>
<main id="main">
  <section class="section--navy subhero lp-hero" id="hero">
    <div class="container lp-hero-grid lp-hero--card">
      <div class="lp-hero-text">
        <span class="eyebrow eyebrow--light">Seller Access · dla biur nieruchomości</span>
        <h1>${esc(H1)}</h1>
        <p class="lp-hero-lead">${esc(LEAD)}</p>
        <div class="lp-hero-actions">
          <a class="btn btn-primary btn-primary--lg" href="#cena">Sprawdź warianty i ceny ↓</a>
          <a class="text-link text-link--light" href="#rozmowa">Odbierz bezpłatny plan wzrostu biura →</a>
        </div>
      </div>
      <figure class="lp-hero-card">
        ${founderPicture("(max-width: 960px) 240px, 340px", true)}
        <figcaption><strong>Wiktor Rataj</strong><span>Founder &amp; Owner LTTT MEDIA</span><small>${HERO_CARD_NOTE_HTML}</small></figcaption>
      </figure>
    </div>
  </section>

  <section class="section section--white" id="dlaczego">
    <div class="container">
      <div class="section-head section-head--left"><span class="eyebrow">Dlaczego same leady nie wystarczają</span><h2>Kampania, leady, brak umów. Znasz ten schemat?</h2></div>
      <div class="sa-problem">${PROBLEM.map(([t, d], i) => `
        <article class="sa-problem-card">
          <span class="sa-problem-num" aria-hidden="true">${i + 1}</span>
          <h3>${esc(t)}</h3>
          <p>${esc(d)}</p>
        </article>`).join("")}
      </div>
      <p class="sa-fix"><strong>Seller Access łączy trzy elementy w jeden pakiet:</strong> budujemy lokalną markę, prowadzimy kampanię pozyskującą sprzedających i bierzemy pod opiekę proces sprzedaży po zapytaniu.</p>
    </div>
  </section>

  <section class="section section--bg" id="zakres">
    <div class="container">
      <div class="section-head section-head--left"><span class="eyebrow">Zakres</span><h2>Od marki lokalnej po opiekę nad procesem sprzedaży</h2></div>
      <div class="lp-deliv lp-deliv--3">${DELIV.map(([title, ic, sub, a]) => `
        <article class="lp-deliv-card">
          <span class="lp-deliv-icon">${icon(ic)}</span>
          <h3 class="lp-deliv-tag">${esc(title)}</h3>
          <p class="lp-deliv-sub">${esc(sub)}</p>
          <p class="lp-deliv-text">${esc(a)}</p>
        </article>`).join("")}
      </div>
    </div>
  </section>

  <section class="section section--white" id="dla-kogo">
    <div class="container">
      <div class="lp-who-head">
        <div>
          <span class="eyebrow">Dla kogo</span>
          <h2>Dla biur z zespołem, które chcą skalować</h2>
          <p class="lp-who-problem">${esc(FORWHO_PLUS)}</p>
        </div>
        <aside class="lp-who-fit">
          <span class="lp-who-fit-label">Profil naszego klienta</span>
          <p>${esc(FORWHO_LEAD)}</p>
        </aside>
      </div>
      <div class="lp-notfor">
        <h3>Dla kogo to nie jest</h3>
        <ul>${NOTFOR.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
      </div>
    </div>
  </section>

  <section class="section section--bg" id="cena">
    <div class="container">
      <div class="section-head section-head--left"><span class="eyebrow">Warianty i ceny</span><h2>Wybierz zakres współpracy</h2></div>
      <div class="sa-plans">
        <article class="sa-plan">
          <span class="sa-plan-tag">Wariant A</span>
          <h3>Lokalna marka biura</h3>
          <p class="sa-plan-desc">Dla biur, które chcą budować pozycję w mieście długoterminowo.</p>
          <p class="sa-plan-price">${zl(PRICE_A)} <span>netto / miesiąc</span></p>
          <ul>
            <li>Do 4 postów miesięcznie, przygotowanych przez nas</li>
            <li>Kampania zasięgowa promująca posty w Twojej okolicy</li>
            <li>Miesięczny raport: zasięg, koszt dotarcia, odsłony wideo, wzrost listy remarketingowej</li>
            <li>Miesięczny przegląd wyników (online)</li>
          </ul>
          <p class="sa-plan-note">Nie prowadzimy Twoich social mediów. Materiały do rolek dostarcza biuro.</p>
          <a class="btn btn-primary btn-block" href="#rozmowa">Odbierz bezpłatny plan wzrostu biura</a>
        </article>
        <article class="sa-plan sa-plan--main">
          <span class="sa-plan-tag">Wariant B · rekomendowany</span>
          <h3>Marka + sprzedaż</h3>
          <p class="sa-plan-desc">Dla biur, które chcą rosnąć na umowach, a nie na liczbie zapytań.</p>
          <p class="sa-plan-price">${zl(PRICE_B)} <span>netto / miesiąc</span></p>
          <ul>
            <li>Wszystko z wariantu A</li>
            <li>Kampanie Meta Ads i Google Ads pozyskujące sprzedających</li>
            <li>Automatyczny pierwszy kontakt: e-mail i SMS</li>
            <li>Kwalifikacja zapytań i śledzenie drogi klienta w CRM</li>
            <li>Raport od reklamy do umowy oraz miesięczny przegląd KPI</li>
          </ul>
          <p class="sa-plan-note">Budżet reklamowy w Meta i Google rozliczasz bezpośrednio z platformami.</p>
          <a class="btn btn-primary btn-block" href="#rozmowa">Odbierz bezpłatny plan wzrostu biura</a>
        </article>
      </div>

      <div class="sa-promo">
        <div class="sa-promo-head">
          <span class="sa-promo-badge">Oferta do ${PROMO_UNTIL}</span>
          <h3>Współpraca na 12 miesięcy z planem na cały 2027: rabat ${PROMO_PCT}%</h3>
          <p>Rabat obejmuje abonament przy umowie na 12 miesięcy zawartej do ${PROMO_UNTIL}.</p>
        </div>
        <div class="sa-promo-grid">
          <div><span>Wariant A</span><p><s>${zl(PRICE_A)}</s> <strong>${zl(promo(PRICE_A))}</strong> <small>netto / mies.</small></p></div>
          <div><span>Wariant B</span><p><s>${zl(PRICE_B)}</s> <strong>${zl(promo(PRICE_B))}</strong> <small>netto / mies.</small></p></div>
        </div>
      </div>

      <div class="lp-price-terms lp-price-terms--single">
        <div><h3>Warunki współpracy</h3><p>Umowa na minimum 6 miesięcy. Po pierwszych 3 miesiącach możesz zrezygnować, informując nas z 2-tygodniowym wyprzedzeniem. Ceny są cenami netto za obsługę. Budżet reklamowy (Meta, Google) rozliczasz osobno, bezpośrednio z platformami.</p></div>
      </div>
    </div>
  </section>

  <section class="section section--white" id="jak-to-dziala">
    <div class="container lp-how">
      <div class="lp-how-head">
        <div class="section-head section-head--left"><span class="eyebrow">Proces współpracy</span><h2>5 kroków od kwalifikacji do pierwszych wyników</h2></div>
      </div>
      <table class="lp-tl">
        <caption class="lp-sr">Kroki współpracy i czas trwania każdego z nich</caption>
        <thead class="lp-sr"><tr><th scope="col">Krok</th><th scope="col">Co się dzieje</th><th scope="col">Czas trwania</th></tr></thead>
        <tbody>${STEPS.map(([t, d, c], i) => `
          <tr>
            <th scope="row"><span class="lp-tl-num" aria-hidden="true">${i + 1}</span><span class="lp-tl-title"><span class="lp-sr">${i + 1}. </span>${esc(t)}</span></th>
            <td class="lp-tl-time"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${esc(c)}</td>
            <td class="lp-tl-desc">${esc(d)}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
  </section>

  <section class="section section--bg" id="opinie">
    <div class="container">
      <div class="section-head section-head--left"><span class="eyebrow">Opinie</span><h2>Co mówią o nas klienci</h2></div>
      <div class="carousel-wrap">
        <button class="carousel-arrow carousel-arrow--prev" type="button" aria-label="Poprzednia opinia" data-carousel-target="lpReviews"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg></button>
        <div class="carousel carousel--reviews" id="lpReviews">${REVIEWS.map((r) => {
          const rating = Math.max(0, Math.min(5, r.rating || 0));
          const ini = r.name.split(" ").filter(Boolean).map((x) => x[0]).slice(0, 2).join("");
          return `
          <article class="review-card">
            <div class="review-card-head"><div class="review-avatar" aria-hidden="true">${esc(ini)}</div><div><div class="review-name">${esc(r.name)}</div><div class="review-company">${esc(r.company)}</div></div></div>
            <div class="review-google-badge" aria-hidden="true">${GOOGLE_G_SVG}</div>
            <div class="stars" aria-label="Ocena ${rating} na 5 gwiazdek">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</div>
            <div class="review-date">${esc(r.date)}</div>
            <p class="review-text">${esc(r.text)}</p>
          </article>`;
        }).join("")}
        </div>
        <button class="carousel-arrow carousel-arrow--next" type="button" aria-label="Następna opinia" data-carousel-target="lpReviews"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg></button>
      </div>
      <p class="lp-reviews-more"><a href="${esc(GOOGLE_REVIEWS_URL)}" target="_blank" rel="noopener">Zobacz wszystkie opinie w Google →</a></p>
    </div>
  </section>

  <section class="section section--white" id="faq">
    <div class="container lp-narrow">
      <div class="section-head section-head--left"><span class="eyebrow">FAQ</span><h2>Najczęstsze pytania właścicieli biur</h2></div>
      <div class="lp-faq">${FAQ.map(([q, a]) => `<details class="lp-faq-item"><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("")}</div>
    </div>
  </section>

  <section class="section section--navy" id="rozmowa">
    <div class="container lp-cta">
      <div class="lp-cta-left">
        <span class="eyebrow eyebrow--light">Kolejny krok</span>
        <h2>Sprawdźmy, czy Seller Access pasuje do Twojego biura</h2>
        <ol class="lp-cta-steps">
          <li><span class="lp-cta-num" aria-hidden="true">1</span><div><strong>Wypełnij krótką kwalifikację</strong> albo zadzwoń: <a href="tel:+48511205230">+48 511 205 230</a>.</div></li>
          <li><span class="lp-cta-num" aria-hidden="true">2</span><div><strong>W ciągu 24 godzin</strong> wracamy z propozycją terminu bezpłatnej rozmowy online (20–30 min).</div></li>
          <li><span class="lp-cta-num" aria-hidden="true">3</span><div><strong>Omówimy markę, obsługę kontaktów i drogę klienta w CRM</strong> i wskażemy, co blokuje wzrost Twojego biura. Dostajesz wstępny plan działań.</div></li>
        </ol>
        <div class="lp-cta-contact">
          <a class="lp-cta-chip" href="tel:+48511205230"><span class="lp-cta-chip-icon" aria-hidden="true">${icon("phone")}</span><span><small>Telefon</small>+48 511 205 230</span></a>
          <a class="lp-cta-chip" href="mailto:kontakt@ltttmedia.pl"><span class="lp-cta-chip-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg></span><span><small>E-mail</small>kontakt@ltttmedia.pl</span></a>
          <a class="lp-cta-chip" href="${FOUNDER_LINKEDIN}" target="_blank" rel="noopener noreferrer"><span class="lp-cta-chip-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg></span><span><small>LinkedIn</small>Wiktor Rataj</span></a>
        </div>
      </div>
      <div class="lp-form-card">
        ${CRM_FORM_ID ? `<div class="lp-crm-form">
          <iframe
            src="${CRM_FORM_URL}"
            style="width:100%;height:100%;border:none;border-radius:8px"
            id="inline-${CRM_FORM_ID}"
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="${esc(FORM_NAME)}"
            data-height="640"
            data-layout-iframe-id="inline-${CRM_FORM_ID}"
            data-form-id="${CRM_FORM_ID}"
            data-cookie-consent="true"
            data-cookie-consent-provider="auto"
            title="Formularz: bezpłatny plan wzrostu biura"></iframe>
        </div>` : `<p class="lp-form-note"><strong>Formularz zostanie uruchomiony wkrótce.</strong> Odbierz plan wzrostu telefonicznie: <a href="tel:+48511205230">+48 511 205 230</a> albo e-mailem: <a href="mailto:kontakt@ltttmedia.pl">kontakt@ltttmedia.pl</a>.</p>`}
        <p class="lp-form-note">Rozmowa jest bezpłatna i do niczego nie zobowiązuje. Ofertę wysyłamy dopiero po akceptacji wstępnego planu działań.</p>
      </div>
    </div>
  </section>
</main>
<a href="#rozmowa" class="btn btn-primary lp-float-cta" data-cta="sticky-floating" id="lpFloatCta" aria-hidden="true" tabindex="-1">Odbierz plan wzrostu</a>
<footer class="site-footer">
  <div class="container">
    <span>© 2026 LTTT MEDIA | Lead To The Top Media Sp.&nbsp;z&nbsp;o.o.</span>
    <a href="${MAIN_SITE}/#polityka-prywatnosci" class="footer-link">Polityka prywatności</a>
    <a href="${FOUNDER_LINKEDIN}" class="footer-link" target="_blank" rel="noopener noreferrer">LinkedIn: Wiktor Rataj</a>
    <button type="button" class="footer-link" data-cookie-settings>Ustawienia cookies</button>
  </div>
</footer>
<script src="https://link.msgsndr.com/js/form_embed.js"></script>
<script>
(function () {
  var header = document.getElementById("lpHeader"), btn = document.getElementById("lpFloatCta");
  var hero = document.getElementById("hero"), form = document.getElementById("rozmowa");
  var pastHero = false, formVisible = false;
  function update() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 4);
    if (!btn) return;
    var show = pastHero && !formVisible && !document.querySelector(".cookie-banner");
    btn.classList.toggle("is-visible", show);
    btn.setAttribute("aria-hidden", show ? "false" : "true");
    btn.tabIndex = show ? 0 : -1;
  }
  if ("IntersectionObserver" in window) {
    if (hero) new IntersectionObserver(function (e) { pastHero = !e[0].isIntersecting; update(); }).observe(hero);
    if (form) new IntersectionObserver(function (e) { formVisible = e[0].isIntersecting; update(); }).observe(form);
  }
  window.addEventListener("scroll", update, { passive: true });
  if ("MutationObserver" in window) new MutationObserver(update).observe(document.body, { childList: true });
  update();
})();
document.querySelectorAll(".carousel-arrow").forEach(function (b) {
  b.addEventListener("click", function () {
    var c = document.getElementById(b.getAttribute("data-carousel-target")); if (!c || !c.children[0]) return;
    var step = c.children[0].getBoundingClientRect().width + 20;
    c.scrollBy({ left: (b.classList.contains("carousel-arrow--prev") ? -1 : 1) * step, behavior: "smooth" });
  });
});
</script>
</body>
</html>
`;

// ---------- Strona podziękowania: /dziekujemy/ (formularz w CRM przekierowuje tutaj po wysłaniu) ----------
const THANKS_NEXT = [
  ["phone", "Do 24 godzin", "Propozycja terminu", "Wracamy telefonicznie lub e-mailem z propozycją terminu bezpłatnej rozmowy online (20–30 min)."],
  ["target2", "Bezpłatny plan wzrostu biura", "Omówimy markę i proces sprzedaży", "Sprawdzimy markę biura w Twoim mieście, obsługę kontaktów i drogę klienta w CRM. Bez prezentacji i długich briefów."],
  ["plan", "Po rozmowie", "Wstępny plan działań", "Dostajesz plan i przejrzystą ofertę w wybranym wariancie. Decyzja należy do Ciebie."],
];
const thanks = `${head("Dziękujemy za zgłoszenie | LTTT MEDIA", "Dziękujemy za zgłoszenie. Odezwiemy się w ciągu 24 godzin z propozycją terminu bezpłatnej rozmowy.", `${SITE}/dziekujemy/`, "noindex, nofollow", `<script src="/lp-tracking.js" defer></script>\n`)}
<body data-meta-event="Lead" data-lp-lead>
<a class="skip-link" href="#main">Przejdź do treści</a>
<div class="top-banner">${esc(TOP_BANNER)}</div>
<header class="site-header lp-header">
  <div class="container">
    <a href="/" class="logo" aria-label="LTTT MEDIA, wróć do oferty">
      <span class="logo-main">LTTT MEDIA</span>
      <span class="logo-sub">LEAD TO THE TOP</span>
    </a>
    <div class="lp-header-actions">
      <a href="tel:+48511205230" class="lp-header-phone">+48 511 205 230</a>
      <a href="/" class="btn btn-primary">Wróć do oferty</a>
    </div>
  </div>
</header>
<main id="main">
  <section class="section--navy ty-hero">
    <div class="container ty-hero-inner">
      <span class="ty-check" aria-hidden="true">${icon("check")}</span>
      <span class="eyebrow eyebrow--light">Zgłoszenie wysłane</span>
      <h1>Dziękujemy, Twoje zgłoszenie dotarło</h1>
      <p class="ty-lead">Odezwiemy się w ciągu 24 godzin z propozycją terminu bezpłatnej rozmowy online. Jeśli wolisz porozmawiać od razu, zadzwoń: <a href="tel:+48511205230">+48${" "}511${" "}205${" "}230</a>.</p>
    </div>
  </section>
  <section class="section section--white">
    <div class="container">
      <div class="section-head section-head--left"><span class="eyebrow">Co dalej</span><h2>Co będzie się działo po zgłoszeniu</h2></div>
      <ol class="wb-steps wb-steps--3">${THANKS_NEXT.map(([ic, when, t, d]) => `
        <li class="wb-step">
          <div class="wb-step-marker"><span class="wb-step-icon">${icon(ic)}</span></div>
          <div class="wb-step-body">
            <p class="wb-step-num">${esc(when)}</p>
            <h3>${esc(t)}</h3>
            <p>${esc(d)}</p>
          </div>
        </li>`).join("")}
      </ol>
    </div>
  </section>
</main>
<footer class="site-footer">
  <div class="container">
    <span>© 2026 LTTT MEDIA | Lead To The Top Media Sp.&nbsp;z&nbsp;o.o.</span>
    <a href="${MAIN_SITE}/#polityka-prywatnosci" class="footer-link">Polityka prywatności</a>
    <button type="button" class="footer-link" data-cookie-settings>Ustawienia cookies</button>
  </div>
</footer>
</body>
</html>
`;

// ---------- CSS tylko dla nowych elementów (reszta z /style.css głównej strony) ----------
const css = `/* Seller Access: elementy specyficzne dla tej strony. Reszta stylów w style.css. */
.lp-deliv--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
@media (max-width: 960px) { .lp-deliv--3 { grid-template-columns: minmax(0, 1fr); } }
.text-link--light { color: #fff; font-weight: 700; align-self: center; }
.sa-problem { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-top: 32px; }
.sa-problem-card { background: #fff; border: 1px solid var(--border, #E4E9F2); border-radius: 16px; padding: 24px; }
.sa-problem-card h3 { font-size: 18px; margin: 12px 0 8px; }
.sa-problem-card p { margin: 0; color: var(--text-muted, #5B6B8C); line-height: 1.6; }
.sa-problem-num { display: inline-flex; width: 32px; height: 32px; align-items: center; justify-content: center; border-radius: 50%; background: var(--blue-pale, #E8EEFD); color: var(--blue, #2F5FE0); font-weight: 800; }
.sa-fix { margin: 28px 0 0; padding: 20px 24px; background: var(--blue-pale, #E8EEFD); border-radius: 14px; font-size: 17px; line-height: 1.6; }
.sa-plans { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-top: 32px; align-items: stretch; }
.sa-plan { display: flex; flex-direction: column; gap: 12px; background: #fff; border: 1px solid var(--border, #E4E9F2); border-radius: 18px; padding: 28px; min-width: 0; }
.sa-plan--main { border: 2px solid var(--blue, #2F5FE0); box-shadow: 0 16px 40px rgba(47, 95, 224, 0.14); }
.sa-plan-tag { align-self: flex-start; font-size: 12.5px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--blue, #2F5FE0); background: var(--blue-pale, #E8EEFD); padding: 4px 10px; border-radius: 999px; }
.sa-plan h3 { margin: 0; font-size: 24px; }
.sa-plan-desc { margin: 0; color: var(--text-muted, #5B6B8C); }
.sa-plan-price { margin: 4px 0; font-size: 36px; font-weight: 800; color: var(--navy, #0B1830); font-family: Manrope, Inter, sans-serif; }
.sa-plan-price span { font-size: 15px; font-weight: 600; color: var(--text-muted, #5B6B8C); }
.sa-plan ul { margin: 0; padding-left: 20px; display: grid; gap: 8px; line-height: 1.5; }
.sa-plan-note { margin: 0; font-size: 14px; color: var(--text-muted, #5B6B8C); }
.sa-plan .btn { margin-top: auto; }
.sa-promo { margin-top: 28px; background: var(--navy, #0B1830); color: #fff; border-radius: 18px; padding: 28px; display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 24px; align-items: center; }
.sa-promo-badge { display: inline-block; background: var(--blue, #2F5FE0); color: #fff; font-size: 12.5px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; padding: 5px 12px; border-radius: 999px; }
.sa-promo h3 { margin: 12px 0 8px; font-size: 22px; color: #fff; }
.sa-promo p { margin: 0; color: #C9D4EE; }
.sa-promo-grid { display: grid; gap: 12px; }
.sa-promo-grid > div { background: rgba(255,255,255,.08); border-radius: 12px; padding: 14px 16px; }
.sa-promo-grid span { font-size: 13px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: #8FB0FF; }
.sa-promo-grid p { margin: 4px 0 0; color: #fff; font-size: 16px; }
.sa-promo-grid s { color: #8FA0C4; }
.sa-promo-grid strong { font-size: 24px; font-family: Manrope, Inter, sans-serif; }
.sa-promo-grid small { color: #C9D4EE; }
@media (max-width: 860px) {
  .sa-problem, .sa-plans, .sa-promo { grid-template-columns: minmax(0, 1fr); }
  .sa-plan-price { font-size: 30px; }
}
`;

fs.mkdirSync(path.join(OUT, "dziekujemy"), { recursive: true });
fs.mkdirSync(path.join(OUT, "img"), { recursive: true });
fs.writeFileSync(path.join(OUT, "index.html"), html);
fs.writeFileSync(path.join(OUT, "dziekujemy", "index.html"), thanks);
fs.writeFileSync(path.join(OUT, "seller-access.css"), css);
// Zasoby wspólne z główną stroną (kopie, żeby paczka była samodzielna).
["style.css", "consent.js", "lp-tracking.js", "favicon.ico", "favicon-192.png", "apple-touch-icon.png", "og-image.png"].forEach((f) => fs.copyFileSync(path.join(root, f), path.join(OUT, f)));
["wiktor-rataj-lp.jpg", "wiktor-rataj-lp-480.webp", "wiktor-rataj-lp-800.webp"].forEach((f) => fs.copyFileSync(path.join(root, "img", f), path.join(OUT, "img", f)));
console.log(`Wygenerowano paczkę Seller Access w ${OUT}`);
