// Generuje /silnik-sprzedazy-inwestycji/index.html (landing dla deweloperów).
// Uruchom: node scripts/build-developers-page.js
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const SITE = "https://ltttmedia.pl";
const URL_PAGE = `${SITE}/silnik-sprzedazy-inwestycji/`;
// Opinie z Google: jedno źródło z stroną główną (tablica `reviews` i ikona Google w script.js).
const vm = require("vm");
const mainJs = fs.readFileSync(path.join(root, "script.js"), "utf8");
const REVIEWS_ALL = vm.runInNewContext(mainJs.match(/const reviews = (\[[\s\S]*?\n\]);/)[1]);
// Na landingu najpierw opinie z konkretnym wynikiem (liczba leadów, efekty kampanii).
const REVIEWS_FIRST = ["Artur Buchowicz", "Wiktoria Lakoma"];
const REVIEWS = [...REVIEWS_FIRST.map((n) => REVIEWS_ALL.find((r) => r.name === n)).filter(Boolean), ...REVIEWS_ALL.filter((r) => !REVIEWS_FIRST.includes(r.name))];
const GOOGLE_G_SVG = vm.runInNewContext(mainJs.match(/var GOOGLE_G_SVG =([\s\S]*?);\n/)[1]);
// Link do wizytówki firmy w Google (wszystkie opinie). Puste = bez linku pod opiniami.
const GOOGLE_REVIEWS_URL = "https://share.google/TbJWB8WzyjgWP5Did";
const FOUNDER_LINKEDIN = "https://pl.linkedin.com/in/wiktor-rataj-66a68a34b";
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const TITLE = "Marketing dla deweloperów: Silnik Sprzedaży Inwestycji | LTTT MEDIA";
const DESC = "Agencja marketingowa dla deweloperów mieszkaniowych. Reklamy Meta i Google plus obsługa każdego zapytania do rozmowy handlowca. Od 7 500 zł netto miesięcznie. Bezpłatna rozmowa diagnozująca.";
// Formularz rezerwacji rozmowy z naszego CRM (osadzany w sekcji "Jak zacząć").
const CRM_FORM_ID = "W5l05m6THTiEJ2dHwEc8";
const CRM_FORM_URL = `https://api.leadconnectorhq.com/widget/form/${CRM_FORM_ID}`;

const TOP_BANNER = "Partner w sprzedaży Twojej inwestycji";
const H1 = "Wróć do tempa sprzedaży, jakie zakładał Twój plan";
const LEAD = "Sprzedaż zwolniła po pierwszych 30% lokali? Pierwsze zapytania się wyczerpały, handlowcy tracą czas na słabe kontakty, a dobre zapytania giną, bo nikt nie odpowiada na czas. W 30 dni pokażemy w jednym raporcie, ile zapytań, spotkań i rezerwacji dały reklamy i ile to kosztowało.";

// Wideo w hero. Wklej link Vimeo (np. https://vimeo.com/123456789, a dla filmu niepublicznego
// https://vimeo.com/123456789/abcdef1234), link YouTube albo adres pliku .mp4.
// Puste = ramka z ikoną odtwarzania.
// TODO: podstaw link do wideo.
const HERO_VIDEO = "";
// Proporcje ramki: "16 / 9" (poziome) albo "9 / 16" (pionowe, np. rolka z telefonu).
const HERO_VIDEO_RATIO = "16 / 9";

// Zdjęcie Wiktora (kadr 4:5 bez znaku wyjścia). Osobne pliki od zdjęcia na stronie webinaru.
const FOUNDER_IMG = "/img/wiktor-rataj-lp"; // .jpg 800x1000, -480.webp, -800.webp
const FOUNDER_ALT = "Wiktor Rataj, założyciel LTTT MEDIA";
const founderPicture = (sizes, eager) => `<picture>
          <source type="image/webp" srcset="${FOUNDER_IMG}-480.webp 480w, ${FOUNDER_IMG}-800.webp 800w" sizes="${sizes}">
          <img src="${FOUNDER_IMG}.jpg" width="800" height="1000" alt="${esc(FOUNDER_ALT)}" decoding="async"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>
        </picture>`;
const HERO_CARD_NOTE = "Pracujemy tylko z branżą nieruchomości. Zaufało nam ponad 200 firm z branży.";
// Sekcja "Kto za tym stoi" (tekst od Wiktora, dosłownie).
const FOUNDER_TEXT = [
  "Przedsiębiorca i założyciel LTTT MEDIA – agencji marketingowej specjalizującej się w sektorze nieruchomości, która obsłużyła ponad 200 firm z branży. Specjalizuje się w tworzeniu strategii marketingowych oraz systemów pozyskiwania klientów wspierających sprzedaż nieruchomości.",
  "Realizowane przez jego agencję kampanie pozwoliły m.in. pozyskać kupującego na nieruchomość o wartości 1,29 mln zł w ciągu 7 dni, przy wydatkach na reklamę wynoszących zaledwie 455 zł.",
  "W swojej pracy koncentruje się na całym procesie pozyskiwania klienta – od analizy grupy docelowej i komunikacji oferty, przez realizację kampanii reklamowych i kwalifikację kontaktów, aż po przekazanie potencjalnego nabywcy do działu sprzedaży. Pomaga firmom z sektora nieruchomości rozwiązywać problemy związane z wysokimi kosztami pozyskania klientów, niską jakością zapytań oraz brakiem przewidywalności w pozyskiwaniu potencjalnych nabywców.",
  "Na pierwszej rozmowie spotkasz się z Wiktorem. Sprawdzicie, jak wygląda sprzedaż Twojej inwestycji i gdzie giną zapytania, a potem powie wprost, czy i jak możemy pomóc.",
];
const FOUNDER_TAGS = ["200+ firm z branży", "Tylko nieruchomości", "Rozmowa z założycielem"];

// Sekcja "Dla kogo": krótki akapit o plusach współpracy i próg dopasowania (80+ lokali, jak na stronie webinaru).
const FORWHO_PLUS = "Dostajesz jednego opiekuna, plan na pierwsze 30/60/90 dni i raport od reklamy do rezerwacji. Zapytania od osób z budżetem trafiają do Twoich handlowców na czas, a Ty widzisz, co naprawdę przynosi kupujących.";
const FORWHO_LEAD = "Deweloperów mieszkaniowych z własnym działem sprzedaży i inwestycjami od 80+ lokali.";
const NOTFOR = ["Dla deweloperów, którzy chcą oddać sprzedaż na zewnątrz (zostawiamy ją Waszemu zespołowi).", "Dla inwestycji, w których problemem jest produkt, cena lub lokalizacja, bo reklamy tego nie naprawią."];

const DELIV = [
  ["Plan na 30/60/90 dni", "plan", "Co naprawić w sprzedaży w pierwszej kolejności?", "Zanim ruszymy z reklamami, sprawdzamy, czy sprzedaż zwolniła przez ruch, ofertę, stronę czy obsługę zapytań, i dajemy plan na 30/60/90 dni. Wiesz, co poprawiać najpierw, i nie przepalasz budżetu na kampanie, które nie mają szans zadziałać."],
  ["Zapytania od osób z budżetem", "filter", "Jak mieć zapytania od osób z budżetem?", "Ustawiamy formularz, wykluczenia i optymalizację pod jakość zapytań, nie pod ich liczbę. Handlowcy rozmawiają z osobami z realną szansą zakupu i zdolnością kredytową, a nie z przypadkowymi kontaktami."],
  ["Żadne zapytanie nie ginie", "bell", "Jak zrobić, żeby żadne zapytanie nie zginęło?", "W naszym CRM każde zapytanie dostaje ocenę, natychmiastową pierwszą odpowiedź (SMS i mailing), a handlowiec alert. Przeglądamy też obsługę zapytań u Was i wracamy do osób, które już pytały."],
  ["Raport od reklamy do rezerwacji", "chart", "Czy da się zobaczyć drogę od reklamy do rezerwacji?", "Tak. Dostajesz raport od reklamy do rezerwacji: wydatki, liczba i koszt zapytań, spotkań i rezerwacji. Zarząd widzi, co przynosi kupujących, i decyduje na liczbach, nie na przeczuciach."],
  ["Meta i Google, nie jeden kanał", "target", "Gdzie szukać kupujących, żeby nie polegać na jednym kanale?", "Przygotowujemy stronę inwestycji i prowadzimy kampanie w Meta (dogrzewanie i grupy kupujących) oraz Google (osoby aktywnie szukające mieszkania). Co tydzień optymalizujemy budżet pod to, co daje spotkania."],
  ["Jeden opiekun, odpowiedź w 24 h", "user", "Ile pracy spadnie na Twój zespół?", "Niewiele. Masz jednego opiekuna i odpowiedź w 24 godziny. Start nie wymaga zmiany Waszego CRM ani długich briefów, a dostępy, piksele i formularze ustawiamy za Was."],
];

// Ikony do kart "Co dostajesz" (linie 24x24, kolor z CSS).
const ICONS = {
  plan: '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;

const STEPS = [
  ["Rozmowa diagnozująca", "20–30 minut, online. Sprawdzamy, gdzie hamuje sprzedaż inwestycji: ruch, oferta, strona czy obsługa zapytań. Nie przygotowujesz żadnych materiałów.", "20–30 minut"],
  ["Plan pierwszych 30 dni", "Dostajesz plan jako krótkie nagranie wideo e-mailem: co zmieniamy, w jakiej kolejności i jak to wpłynie na zapytania. Możesz go przesłać zarządowi.", "do 3 dni roboczych od rozmowy"],
  ["Oferta i krótka umowa", "Dopiero po akceptacji planu wysyłamy jedną ofertę z ceną, zakresem, harmonogramem i zasadami wyjścia.", "1–2 dni robocze od akceptacji planu"],
  ["Wdrożenie", "Zbieramy dostępy, analizujemy dane, konfigurujemy nasz CRM, formularze i pomiar, ustalamy dzień startowy.", "ok. 7–10 dni roboczych"],
  ["Start kampanii i pierwszy raport", "Uruchamiamy reklamy Meta i Google oraz obsługę każdego zapytania. Po ok. 30 dniach dostajesz pierwszy raport od reklamy do rezerwacji.", "ok. 30 dni do pierwszego raportu"],
];

const PRICE_NOTE = "Dokładną kwotę dla Twojej inwestycji podajemy w ofercie, po akceptacji planu pierwszych 30 dni.";
const PRICE_IN = ["Plan pierwszych 30 dni", "Reklamy Meta i Google", "Obsługa zapytań w naszym CRM", "Raport od reklamy do rezerwacji", "Jeden opiekun", "Spotkanie miesięczne (online)"];
const PRICE_EXTRA = [
  ["Osobno", "Budżet reklamowy na Meta i Google, płacony platformom reklamowym. Wiadomości SMS do osób pytających o inwestycję: płacicie za faktycznie wysłane."],
  ["Na życzenie", "Wizyty naszego zespołu na inwestycji (dzień startowy, wspólny przegląd): wycena osobno, wraz z dojazdem."],
];
// Kalkulator zwrotu w sekcji Cena. Wartości startowe są przykładowe (użytkownik wpisuje swoje).
const ROI_FEE = 7500; // abonament netto / mies. (cena "od")
// TODO: potwierdź przykładowe wartości startowe.
const ROI_DEFAULTS = { price: 650000, margin: 15, budget: 20000, months: 3 };

const PRICE_TERMS = [
  ["Czy się zwróci?", "Policzymy to na liczbach Waszej inwestycji w planie 30 dni: ile dodatkowo trzeba sprzedać lokali, żeby pakiet się zwrócił, przy wartości jednego lokalu u Was. Szybki szacunek zrobisz w kalkulatorze poniżej."],
];

const COMPARE = [
  ["Więcej ogłoszeń na portalach", "Więcej zapytań z tego samego źródła, konkurencja ceną za m², nikt nie pilnuje, co się dzieje po zapytaniu", "Reklamy Meta i Google plus obsługa każdego zapytania w naszym CRM: ocena, alert dla handlowca, SMS, follow-upy"],
  ["Wzmocnienie własnego działu sprzedaży", "Dodatkowy handlowiec albo szkolenie, ale bez nowych zapytań", "Nie zmieniamy Waszego zespołu. Dostarczamy zapytania od osób z budżetem i pilnujemy, żeby handlowiec dostał je na czas"],
  ["Zwykła agencja marketingowa lub freelancer", "Raport z kliknięć i kosztu leada, bez wiedzy o rynku pierwotnym i o tym, co dzieje się po kliknięciu", "Działamy tylko w nieruchomościach (ponad 200 firm z branży) i raportujemy aż do rezerwacji, nie tylko do leada"],
  ["Marketingowiec na etat", "Stały koszt, długie wdrożenie, jedna osoba rzadko zna Meta, Google, lejki i automatyzacje", "Zespół i gotowe procesy od pierwszego dnia, jeden opiekun z odpowiedzią w 24 h"],
  ["Nic nie zmieniać, poczekać", "Zero kosztu, ale tempo sprzedaży może samo nie wzrosnąć", "Plan 30 dni z diagnozą pokazuje, ile kosztuje zwlekanie i co zmienić najpierw"],
];

const FAQ = [
  ["Ile kosztuje współpraca z agencją przy sprzedaży inwestycji deweloperskiej i za co płacę?", "Od 7 500 zł netto miesięcznie. Dokładną kwotę dla Twojej inwestycji podajemy w ofercie, po akceptacji planu pierwszych 30 dni. Osobno płacisz budżet reklamowy Meta i Google bezpośrednio platformom oraz SMS-y po faktycznie wysłanych. Wizyty na inwestycji są opcją za dodatkową opłatą."],
  ["Czy gwarantujecie sprzedaż lokali?", "Nie obiecujemy liczby sprzedanych lokali, bo zależy od ceny, lokalizacji i pracy handlowców. Gwarantujemy przejrzystość: raport od reklamy do rezerwacji pokazuje, co działa, a gdy coś nie działa, mówimy to wprost."],
  ["Jak szybko zobaczę pierwsze efekty?", "Po rozmowie diagnozującej dostajesz plan pierwszych 30 dni, po wdrożeniu startujemy z kampanią, a pierwszy raport masz po ok. 30 dniach od startu. Dokładne terminy podajemy w planie dla Twojej inwestycji."],
  ["Czy musimy zmieniać nasz CRM i ile pracy spadnie na handlowców?", "Nie musisz zmieniać swojego CRM. Zapytania obsługujemy w naszym CRM i przekazujemy handlowcom z oceną i alertem. Handlowcy rozmawiają z osobami z realną szansą zakupu, a nie przepisują kontaktów ręcznie."],
  ["Jak wygląda rezygnacja ze współpracy?", "Umowę zawieramy na minimum 3 miesiące. Po tym czasie możesz zrezygnować, a jeśli przedłużamy współpracę, obowiązuje miesięczny okres wypowiedzenia. Konta reklamowe i dane zostają u Ciebie, a kontakty z naszego CRM można wyeksportować."],
];

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": SITE + "/#organization",
      name: "LTTT MEDIA",
      legalName: "Lead To The Top Media Sp. z o.o.",
      url: SITE + "/",
      logo: SITE + "/favicon-192.png",
      image: SITE + "/og-image.png",
      description: "Wyspecjalizowana agencja marketingowa dla firm z branży nieruchomości w Polsce: Meta Ads, Google Ads, lejki i automatyzacje w modelu abonamentowym.",
      telephone: "+48511205230",
      email: "kontakt@ltttmedia.pl",
      address: { "@type": "PostalAddress", streetAddress: "Plac Bankowy 2", postalCode: "00-095", addressLocality: "Warszawa", addressCountry: "PL" },
      areaServed: { "@type": "Country", name: "Polska" },
      knowsAbout: ["marketing nieruchomości", "Meta Ads", "Google Ads", "marketing dla deweloperów", "sprzedaż inwestycji deweloperskich"],
      founder: { "@type": "Person", name: "Wiktor Rataj", sameAs: [FOUNDER_LINKEDIN] },
      sameAs: ["https://www.instagram.com/ltttmedia/", "https://www.facebook.com/profile.php?id=61555868486029", "https://youtube.com/@ltttmedia"],
    },
    {
      "@type": "Service",
      "@id": URL_PAGE + "#service",
      name: "Silnik Sprzedaży Inwestycji",
      serviceType: "Marketing i obsługa zapytań dla deweloperów mieszkaniowych",
      description: DESC,
      url: URL_PAGE,
      provider: { "@id": SITE + "/#organization" },
      areaServed: { "@type": "Country", name: "Polska" },
      audience: { "@type": "BusinessAudience", name: "Deweloperzy mieszkaniowi" },
      offers: {
        "@type": "Offer",
        priceCurrency: "PLN",
        priceSpecification: { "@type": "UnitPriceSpecification", price: 7500, priceCurrency: "PLN", unitText: "MON", valueAddedTaxIncluded: false },
        url: URL_PAGE + "#cena",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Strona główna", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "Dla deweloperów", item: URL_PAGE },
      ],
    },
  ],
};

const ytId = (u) => { const m = String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : ""; };
const vimeo = (u) => { const m = String(u).match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?(?:.*[?&]h=([0-9a-f]+))?/i); return m ? { id: m[1], h: m[2] || m[3] || "" } : null; };
const heroVideo = () => {
  const label = "Wideo: jak działa Silnik Sprzedaży Inwestycji";
  if (!HERO_VIDEO) return `<div class="lp-video-ph" role="img" aria-label="${esc(label)}"><span class="lp-video-play" aria-hidden="true"></span></div>`;
  if (/\.mp4(\?|$)/i.test(HERO_VIDEO)) return `<video src="${esc(HERO_VIDEO)}" controls playsinline preload="metadata" aria-label="${esc(label)}"></video>`;
  const vm = vimeo(HERO_VIDEO);
  if (vm) return `<iframe src="https://player.vimeo.com/video/${vm.id}?${vm.h ? "h=" + vm.h + "&amp;" : ""}dnt=1&amp;title=0&amp;byline=0&amp;portrait=0" title="${esc(label)}" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  const id = ytId(HERO_VIDEO);
  if (!id) throw new Error("HERO_VIDEO: nie rozpoznano linku Vimeo, YouTube ani pliku .mp4");
  return `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="${esc(label)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
};

const tbl = (head, rows) =>
  `<div class="lp-table-wrap"><table class="lp-table"><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join("")}</tr>`)
    .join("")}</tbody></table></div>`;

const html = `<!DOCTYPE html>
<html lang="pl" class="lp-page">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(TITLE)}</title>
<meta name="description" content="${esc(DESC)}">
<link rel="canonical" href="${URL_PAGE}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:locale" content="pl_PL">
<meta property="og:site_name" content="LTTT MEDIA">
<meta property="og:title" content="${esc(TITLE)}">
<meta property="og:description" content="${esc(DESC)}">
<meta property="og:url" content="${URL_PAGE}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#0B1830">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700;800;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css">
<script src="/consent.js" defer></script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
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
      <a href="#dla-kogo">Oferta</a>
      <a href="#jak-to-dziala">Współpraca</a>
      <a href="#opinie">Opinie</a>
      <a href="#cena">Cena</a>
      <a href="#kalkulator">Kalkulator</a>
      <a href="#faq">FAQ</a>
    </nav>
    <div class="lp-header-actions">
      <a href="tel:+48511205230" class="lp-header-phone">+48 511 205 230</a>
      <a href="#rozmowa" class="btn btn-primary">Umów rozmowę →</a>
    </div>
  </div>
</header>
<main id="main">
  <section class="section--navy subhero lp-hero" id="hero">
    <div class="container lp-hero-grid lp-hero--card">
      <div class="lp-hero-text">
        <span class="eyebrow eyebrow--light">Silnik Sprzedaży Inwestycji · dla deweloperów</span>
        <h1>${esc(H1)}</h1>
        <p class="lp-hero-lead">${esc(LEAD)}</p>
        <div class="lp-hero-actions">
          <a class="btn btn-primary btn-primary--lg" href="#rozmowa">Umów się na bezpłatną konsultację</a>
        </div>
      </div>
      ${/* WIDEO - przywrócić po nagraniu: zamień kartę ze zdjęciem (figure niżej) na linię poniżej.
      `<div class="lp-hero-video" style="aspect-ratio: ${esc(HERO_VIDEO_RATIO)}">${heroVideo()}</div>` */ ""}
      <figure class="lp-hero-card">
        ${founderPicture("(max-width: 960px) 240px, 340px", true)}
        <figcaption><strong>Wiktor Rataj</strong><span>Założyciel LTTT MEDIA</span><small>${esc(HERO_CARD_NOTE)}</small></figcaption>
      </figure>
    </div>
  </section>

  <section class="section section--white" id="co-dostajesz">
    <div class="container">
      <div class="section-head section-head--left"><span class="eyebrow">Co konkretnie dostajesz</span><h2>Współpracując z nami zyskujesz</h2></div>
      <div class="lp-deliv">${DELIV.map(([tag, ic, q, a]) => `
        <article class="lp-deliv-card">
          <span class="lp-deliv-icon">${icon(ic)}</span>
          <p class="lp-deliv-tag">${esc(tag)}</p>
          <h3>${esc(q)}</h3>
          <p class="lp-deliv-text">${esc(a)}</p>
        </article>`).join("")}
      </div>
    </div>
  </section>

  <section class="section section--bg" id="dla-kogo">
    <div class="container">
      <div class="lp-who-head">
        <div>
          <span class="eyebrow">Dla kogo</span>
          <h2>Dla deweloperów, którym tempo sprzedaży przestało rosnąć</h2>
          <p class="lp-who-problem">${esc(FORWHO_PLUS)}</p>
        </div>
        <aside class="lp-who-fit">
          <span class="lp-who-fit-label">Najlepiej pasujemy, dla</span>
          <p>${esc(FORWHO_LEAD)}</p>
        </aside>
      </div>
      <div class="lp-notfor">
        <h3>Dla kogo to nie jest</h3>
        <ul>${NOTFOR.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
      </div>
    </div>
  </section>

  <section class="section section--white" id="jak-to-dziala">
    <div class="container lp-how">
      <div class="lp-how-head">
        <div class="section-head section-head--left"><span class="eyebrow">Jak to działa</span><h2>Pięć kroków od pierwszej rozmowy do pierwszego raportu</h2></div>
        <p class="lp-how-note"><span class="lp-how-note-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></span><span>Po starcie spotykamy się raz w miesiącu, żeby omówić wyniki i plan na kolejny miesiąc. Wszystkie spotkania odbywają się online.</span></p>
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

  <!-- TODO: case studies (min. 2: branża i kontekst, liczba przed, liczba po, czas, co zrobiliśmy) -->

  <section class="section section--bg" id="zalozyciel">
    <div class="container lp-founder">
      <div class="lp-founder-photo">
        ${founderPicture("(max-width: 860px) 260px, 380px", false)}
      </div>
      <div class="lp-founder-text">
        <div class="section-head section-head--left"><span class="eyebrow">Założyciel</span><h2>Kto za tym stoi</h2></div>
        <p class="lp-founder-name">Wiktor Rataj, założyciel LTTT MEDIA</p>
        ${FOUNDER_TEXT.map((t) => `<p>${esc(t)}</p>`).join("\n        ")}
        <ul class="lp-founder-tags">${FOUNDER_TAGS.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <a class="btn btn-primary btn-primary--lg" href="#rozmowa">Umów się na spotkanie</a>
      </div>
    </div>
  </section>

  <section class="section section--white" id="cena">
    <div class="container">
      <div class="section-head section-head--left"><span class="eyebrow">Cena</span><h2>Od 7 500 zł netto miesięcznie</h2></div>
      <div class="lp-price">
        <div class="lp-price-main">
          <p class="lp-price-from">od</p>
          <p class="lp-price-amount">7 500 zł <span>netto / miesiąc</span></p>
          <p class="lp-price-note">${esc(PRICE_NOTE)}</p>
          <a class="btn btn-primary btn-block lp-price-cta" href="#rozmowa">Umów się na spotkanie</a>
        </div>
        <div class="lp-price-in">
          <h3>W cenie</h3>
          <ul>${PRICE_IN.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="lp-price-extra">${PRICE_EXTRA.map(([t, d]) => `
          <div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}
        </div>
      </div>
      <div class="lp-price-terms lp-price-terms--single">${PRICE_TERMS.map(([t, d]) => `
        <div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}
      </div>
      <div class="lp-roi" id="kalkulator">
        <div class="lp-roi-head">
          <span class="eyebrow">Kalkulator zwrotu</span>
          <h3>Ile lokali trzeba dodatkowo sprzedać, żeby współpraca się zwróciła?</h3>
          <p>Wpisz liczby swojej inwestycji. Wartości startowe są przykładowe.</p>
        </div>
        <div class="lp-roi-grid">
          <form class="lp-roi-form" id="roiForm" onsubmit="return false">
            <label class="lp-roi-field"><span>Średnia cena lokalu</span><span class="lp-roi-input"><input type="number" id="roiPrice" min="0" step="10000" value="${ROI_DEFAULTS.price}" inputmode="numeric"><em>zł</em></span></label>
            <label class="lp-roi-field"><span>Twoja marża na lokalu</span><span class="lp-roi-input"><input type="number" id="roiMargin" min="1" max="100" step="1" value="${ROI_DEFAULTS.margin}" inputmode="decimal"><em>%</em></span></label>
            <label class="lp-roi-field"><span>Budżet reklamowy Meta i Google miesięcznie</span><span class="lp-roi-input"><input type="number" id="roiBudget" min="0" step="1000" value="${ROI_DEFAULTS.budget}" inputmode="numeric"><em>zł</em></span></label>
            <label class="lp-roi-field"><span>Okres współpracy</span><span class="lp-roi-input"><input type="number" id="roiMonths" min="3" max="36" step="1" value="${ROI_DEFAULTS.months}" inputmode="numeric"><em>mies.</em></span></label>
            <p class="lp-roi-fee">Abonament LTTT MEDIA: <strong>od ${String(ROI_FEE).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} zł netto / mies.</strong> (kalkulacja liczy kwotę startową)</p>
          </form>
          <div class="lp-roi-result" aria-live="polite">
            <p class="lp-roi-label">Wystarczy dodatkowo sprzedać</p>
            <p class="lp-roi-big"><span id="roiUnits">–</span></p>
            <p class="lp-roi-sub" id="roiSub">w ciągu całego okresu współpracy, żeby koszt się zwrócił.</p>
            <dl class="lp-roi-rows">
              <div><dt>Łączny koszt (abonament + budżet)</dt><dd id="roiCost">–</dd></div>
              <div><dt>Zysk z jednego lokalu</dt><dd id="roiProfit">–</dd></div>
              <div class="lp-roi-net"><dt>Zysk po odjęciu kosztów <span id="roiNetFor"></span></dt><dd id="roiNet">–</dd></div>
              <div><dt>Zwrot z inwestycji</dt><dd id="roiX">–</dd></div>
            </dl>
            <a class="btn btn-primary btn-block" href="#rozmowa">Policzmy to na Twojej inwestycji</a>
          </div>
        </div>
        <p class="lp-roi-note">To kalkulacja, a nie gwarancja wyników. Na rozmowie diagnozującej liczymy to na danych Twojej inwestycji.</p>
      </div>
    </div>
  </section>

  <section class="section section--bg" id="dlaczego-my">
    <div class="container">
      <div class="section-head section-head--left lp-cmp-head"><span class="eyebrow">Dlaczego my</span><h2>Czym różnimy się od konkurencji</h2></div>
      <table class="lp-cmp">
        <thead><tr><th scope="col">Ich sposoby</th><th scope="col">Ich podejście</th><th scope="col" class="lp-cmp-ours">Nasze podejście <span>LTTT MEDIA</span></th></tr></thead>
        <tbody>${COMPARE.map(([alt, theirs, ours]) => `
          <tr>
            <th scope="row">${esc(alt)}</th>
            <td class="lp-cmp-theirs" data-label="Ich podejście">${esc(theirs)}</td>
            <td class="lp-cmp-ours" data-label="Nasze podejście">${esc(ours)}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
  </section>

  <section class="section section--white" id="faq">
    <div class="container lp-narrow">
      <div class="section-head section-head--left"><span class="eyebrow">FAQ</span><h2>Najczęstsze pytania deweloperów</h2></div>
      <div class="lp-faq">${FAQ.map(([q, a]) => `<details class="lp-faq-item"><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("")}</div>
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
      ${GOOGLE_REVIEWS_URL ? `<p class="lp-reviews-more"><a href="${esc(GOOGLE_REVIEWS_URL)}" target="_blank" rel="noopener">Zobacz wszystkie opinie w Google →</a></p>` : ""}
    </div>
  </section>

  <section class="section section--navy" id="rozmowa">
    <div class="container lp-cta">
      <div class="lp-cta-left">
        <span class="eyebrow eyebrow--light">Jak zacząć</span>
        <h2>Jak zacząć? Umów <span class="lp-nowrap">20–30-minutową</span> rozmowę diagnozującą.</h2>
        <ol class="lp-cta-steps">
          <li><span class="lp-cta-num" aria-hidden="true">1</span><div><strong>Krok 1.</strong> Wypełnij formularz albo zadzwoń: <a href="tel:+48511205230">+48 511 205 230</a>.</div></li>
          <li><span class="lp-cta-num" aria-hidden="true">2</span><div><strong>Krok 2.</strong> Odpowiadamy w ciągu 24 godzin i ustalamy termin.</div></li>
          <li><span class="lp-cta-num" aria-hidden="true">3</span><div><strong>Krok 3.</strong> Na rozmowie sprawdzamy, gdzie hamuje sprzedaż Twojej inwestycji. Potem dostajesz plan pierwszych 30 dni jako krótkie nagranie wideo.</div></li>
        </ol>
        <div class="lp-cta-contact">
          <a class="lp-cta-chip" href="tel:+48511205230"><span class="lp-cta-chip-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span><span><small>Telefon</small>+48 511 205 230</span></a>
          <a class="lp-cta-chip" href="mailto:kontakt@ltttmedia.pl"><span class="lp-cta-chip-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg></span><span><small>E-mail</small>kontakt@ltttmedia.pl</span></a>
          <a class="lp-cta-chip" href="${FOUNDER_LINKEDIN}" target="_blank" rel="noopener noreferrer"><span class="lp-cta-chip-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg></span><span><small>LinkedIn</small>Wiktor Rataj</span></a>
        </div>
      </div>
      <div class="lp-form-card">
        <!-- Formularz z naszego CRM (osadzony). Wysokość dopasowuje skrypt form_embed.js. -->
        <div class="lp-crm-form">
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
            data-form-name="Silnik Sprzedaży Inwestycji"
            data-height="580"
            data-layout-iframe-id="inline-${CRM_FORM_ID}"
            data-form-id="${CRM_FORM_ID}"
            data-cookie-consent="true"
            data-cookie-consent-provider="auto"
            title="Formularz: rezerwacja rozmowy diagnozującej"></iframe>
        </div>
        <p class="lp-form-note"><strong>Odpowiadamy w ciągu 24 godzin.</strong> Rozmowa jest bezpłatna i niczego nie zobowiązuje. Ofertę wysyłamy dopiero po akceptacji planu.</p>
      </div>
    </div>
  </section>
</main>
<a href="#rozmowa" class="btn btn-primary lp-float-cta" data-cta="sticky-floating" id="lpFloatCta" aria-hidden="true" tabindex="-1">Umów rozmowę</a>
<footer class="site-footer">
  <div class="container">
    <span>© 2026 LTTT MEDIA | Lead To The Top Media Sp.&nbsp;z&nbsp;o.o.</span>
    <a href="/#polityka-prywatnosci" class="footer-link">Polityka prywatności</a>
    <a href="https://pl.linkedin.com/in/wiktor-rataj-66a68a34b" class="footer-link" target="_blank" rel="noopener noreferrer">LinkedIn: Wiktor Rataj</a>
    <button type="button" class="footer-link" data-cookie-settings>Ustawienia cookies</button>
  </div>
</footer>
<script src="https://link.msgsndr.com/js/form_embed.js"></script>
<script>
(function () {
  var FEE = ${ROI_FEE};
  var $ = function (id) { return document.getElementById(id); };
  var zl = function (n) { return Math.round(n).toLocaleString("pl-PL") + " zł"; };
  function units(n) { return n === 1 ? "1 lokal" : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? n + " lokale" : n + " lokali"); }
  function calc() {
    var price = +$("roiPrice").value || 0, margin = +$("roiMargin").value || 0, budget = +$("roiBudget").value || 0;
    var months = Math.max(3, Math.round(+$("roiMonths").value || 3));
    var cost = (FEE + budget) * months, profit = price * margin / 100;
    if (profit <= 0) { $("roiUnits").textContent = "–"; $("roiCost").textContent = zl(cost); ["roiProfit", "roiNet", "roiX"].forEach(function (i) { $(i).textContent = "–"; }); $("roiNetFor").textContent = ""; return; }
    var n = Math.max(1, Math.ceil(cost / profit));
    $("roiUnits").textContent = units(n);
    $("roiSub").textContent = "w ciągu " + months + " mies. współpracy, żeby koszt się zwrócił.";
    var gain = n * profit, x = cost > 0 ? gain / cost : 0;
    $("roiCost").textContent = zl(cost); $("roiProfit").textContent = zl(profit);
    $("roiNetFor").textContent = "(z " + n + (n === 1 ? " lokalu" : " lokali") + ")";
    $("roiNet").textContent = "+" + zl(gain - cost);
    $("roiX").textContent = cost > 0 ? x.toLocaleString("pl-PL", { maximumFractionDigits: 1 }) + " × koszt" : "–";
  }
  var f = $("roiForm"); if (!f) return;
  f.addEventListener("input", calc); calc();
})();
// Header: cień po przewinięciu. Pływający przycisk: widoczny po przewinięciu hero,
// ukryty przy sekcji z formularzem i gdy widać baner zgody (consent.js).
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

fs.mkdirSync(path.join(root, "silnik-sprzedazy-inwestycji"), { recursive: true });
fs.writeFileSync(path.join(root, "silnik-sprzedazy-inwestycji", "index.html"), html);
console.log("Wygenerowano /silnik-sprzedazy-inwestycji/");
