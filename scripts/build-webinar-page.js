// Generuje stronę odbioru dostępu do nagrania webinaru (evergreen): /webinar-domknij-2026/ oraz stronę po zapisie /webinar-domknij-2026/dziekujemy/
// Uruchom: node scripts/build-webinar-page.js
// Treści edytuj w stałych na górze pliku. NIE edytuj ręcznie wygenerowanych plików index.html.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const SITE = "https://ltttmedia.pl";
const SLUG = "webinar-domknij-2026";
const URL_PAGE = `${SITE}/${SLUG}/`;
const URL_THANKS = `${URL_PAGE}dziekujemy/`;
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ===== USTAWIENIA DO UZUPEŁNIENIA =====
// ID formularza z CRM (GoHighLevel) do odbioru nagrania (…/widget/form/<ID>). Puste = strona pokaże telefon zamiast formularza.
// UWAGA: ten formularz musi uruchamiać workflow z mailem z linkiem do nagrania i pakietem bonusowym (nie workflow zapisu na transmisję z 3.12).
// Jeśli utworzysz nowy formularz, podmień tu ID, FORM_NAME i FORM_HEIGHT z jego kodu osadzenia.
const WEBINAR_FORM_ID = "FKaCnZv9rd6orNCFerGI";
// Link do nagrania na YouTube (niepubliczny). Zostaw puste: link do nagrania wysyłamy mailem (dostęp za podanie e-maila).
// Jeśli podany, pojawi się jako przycisk na stronie "dziękujemy" (wtedy dostęp nie wymaga e-maila).
const LIVE_URL = "";

// ===== TREŚĆ =====
const WEBINAR_DATE_LABEL = "3.12.2026"; // data, kiedy webinar odbył się na żywo
const TITLE_PAGE = "Domknij 2026 w 4 krokach: jak wrócić do bazy zapytań i zamienić ją w rezerwacje";
const TITLE = "Nagranie webinaru dla deweloperów: Domknij 2026 w 4 krokach | LTTT MEDIA";
const DESC = "Bezpłatny dostęp do nagrania spotkania z ekspertem dla deweloperów mieszkaniowych. 4 kroki, jak wrócić do bazy zapytań i zamienić ją w rezerwacje. Podaj e-mail, a link wyślemy od razu.";
// Pytanie w hero (pod datą). HERO_Q_ACCENT = końcówka wyróżniona kolorem.
const HERO_Q = "Jak domknąć otwarte leady w CRM";
const HERO_Q_ACCENT = "przed końcem 2026?";
const LEAD = "Bezpłatne nagranie webinaru dla deweloperów z własnym działem sprzedaży. Dostaniesz plan na ostatnie tygodnie roku: jak przejrzeć zapytania z ostatnich miesięcy, do kogo zadzwonić w pierwszej kolejności i jak sprawdzić, które działania faktycznie kończą się rezerwacją.";

// Sekcja „O wydarzeniu”: akapity przed listą, punkty listy, akapity po liście
const ABOUT_INTRO = [
  "Koniec roku to ostatni moment, żeby poprawić wynik sprzedaży inwestycji w 2026. Większość deweloperów szuka go w nowych reklamach. Tymczasem w bazie zapytań z ostatnich miesięcy leżą osoby, które już pytały o mieszkanie, a nikt do nich nie wrócił albo wrócił za późno.",
  "Wiktor Rataj pokazuje w czterech krokach, jak wrócić do tej bazy i zamienić ją w rezerwacje przed końcem roku. Mówi między innymi o tym:",
];
const ABOUT_POINTS = [
  "jak w ciągu jednego-dwóch dni zebrać zapytania z ostatnich 6 miesięcy w jednym miejscu i zobaczyć, do ilu z nich nikt nie wrócił,",
  "jak podzielić je na gorące, ciepłe i zimne i od kogo zacząć,",
  "z jakim powodem wrócić do osoby, która już pytała (telefon, SMS, e-mail), żeby wiadomość nie wyglądała na masową,",
  "jak domknąć spotkania i rezerwacje oraz mierzyć, które źródło zapytań naprawdę sprzedało.",
];
const ABOUT_OUTRO = [
  "Na końcu kilka minut o tym, jak LTTT MEDIA może pomóc, jeśli będziesz chciał.",
  "Nagranie jest dla dyrektorów sprzedaży i marketingu oraz zarządów deweloperów, którzy chcą wykorzystać ostatnią szansę w tym roku na domknięcie sprzedaży z zapytań, które już mają w bazie.",
];

// FAQ (te same teksty trafiają do JSON-LD FAQPage)
const FAQ = [
  ["Czy to będzie godzina sprzedaży Waszej agencji?", "Nie. To konkrety, które możesz wdrożyć sam, bez nas. Na końcu jest kilka minut o tym, jak możemy pomóc, bez żadnych zobowiązań."],
  ["Gdzie obejrzę nagranie?", "Link do nagrania dostaniesz e-mailem zaraz po podaniu adresu. Nagranie oglądasz na YouTube, nie musisz niczego instalować ani się logować."],
  ["Czy mogę zadać pytanie po obejrzeniu nagrania?", "Tak. Napisz na kontakt@ltttmedia.pl lub zadzwoń: +48 511 205 230."],
  ["Co jeszcze dostanę poza nagraniem?", "W tej samej wiadomości dostaniesz pakiet bonusowy w PDF: skrypty rozmów, wzory wiadomości i checklisty, które możesz od razu wdrożyć w swoim dziale sprzedaży."],
  ["Czy mogę przekazać nagranie dyrektorowi sprzedaży lub handlowcom?", "Tak, dostęp jest bezpłatny. Każdy powinien odebrać go własnym adresem e-mail, żeby dostać link i pakiet bonusowy."],
];

// Sekcja prowadzącego
const HOST_NAME = "Wiktor Rataj";
const HOST_ROLE = "Founder & Owner LTTT MEDIA";
const HOST_BIO = [
  "Przedsiębiorca i założyciel LTTT MEDIA – agencji marketingowej specjalizującej się w sektorze nieruchomości, która obsłużyła ponad 200 firm z branży. Specjalizuje się w tworzeniu strategii marketingowych oraz systemów pozyskiwania klientów wspierających sprzedaż nieruchomości.",
  "Realizowane przez jego agencję kampanie pozwoliły m.in. pozyskać kupującego na nieruchomość o wartości 1,29 mln zł w ciągu 7 dni, przy wydatkach na reklamę wynoszących zaledwie 455 zł.",
  "W swojej pracy koncentruje się na całym procesie pozyskiwania klienta – od analizy grupy docelowej i komunikacji oferty, przez realizację kampanii reklamowych i kwalifikację kontaktów, aż po przekazanie potencjalnego nabywcy do działu sprzedaży.",
  "Pomaga firmom z sektora nieruchomości rozwiązywać problemy związane z wysokimi kosztami pozyskania klientów, niską jakością zapytań oraz brakiem przewidywalności w pozyskiwaniu potencjalnych nabywców.",
];
const HOST_PHOTO = "/img/wiktor-rataj"; // .webp + .jpg, 900x1125

const ICONS = {
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 13h6M9 17h4"/>',
  message: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;

const FORM_URL = `https://api.leadconnectorhq.com/widget/form/${WEBINAR_FORM_ID}`;
const FORM_NAME = "Webinar 3.12 g. 19;00"; // nazwa formularza z kodu osadzenia w CRM
const FORM_HEIGHT = 604; // wysokość z kodu osadzenia (data-height)
const formBlock = () => WEBINAR_FORM_ID
  ? `<div class="lp-crm-form" style="min-height:${FORM_HEIGHT}px">
          <iframe
            src="${FORM_URL}"
            style="width:100%;height:100%;min-height:${FORM_HEIGHT}px;border:none;border-radius:8px"
            id="inline-${WEBINAR_FORM_ID}"
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="${esc(FORM_NAME)}"
            data-height="${FORM_HEIGHT}"
            data-layout-iframe-id="inline-${WEBINAR_FORM_ID}"
            data-form-id="${WEBINAR_FORM_ID}"
            data-cookie-consent="true"
            data-cookie-consent-provider="auto"
            title="Formularz odbioru dostępu do nagrania"></iframe>
        </div>`
  : `<p class="lp-form-note"><strong>Formularz zostanie uruchomiony wkrótce.</strong> Odbierz dostęp telefonicznie: <a href="tel:+48511205230">+48 511 205 230</a> albo e-mailem: <a href="mailto:kontakt@ltttmedia.pl">kontakt@ltttmedia.pl</a>.</p>`;

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: TITLE_PAGE,
      description: DESC,
      url: URL_PAGE,
      inLanguage: "pl",
      isAccessibleForFree: true,
      publisher: { "@type": "Organization", name: "LTTT MEDIA", url: SITE + "/" },
      about: { "@type": "Person", name: HOST_NAME, jobTitle: HOST_ROLE, image: SITE + HOST_PHOTO + ".jpg" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

const head = (title, desc, canonical, robots, extra) => `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${robots}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pl_PL">
<meta property="og:site_name" content="LTTT MEDIA">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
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
${extra || ""}
</head>`;

const header = (cta) => `<a class="skip-link" href="#main">Przejdź do treści</a>
<div class="top-banner">Odbierz dostęp do nagrania + pakiet bonusowy · bezpłatnie</div>
<header class="site-header lp-header">
  <div class="container">
    <a href="#" class="logo" aria-label="LTTT MEDIA">
      <span class="logo-main">LTTT MEDIA</span>
      <span class="logo-sub">LEAD TO THE TOP</span>
    </a>
    <div class="lp-header-actions">${cta}</div>
  </div>
</header>`;

const footer = `<footer class="site-footer">
  <div class="container">
    <span>© 2026 LTTT MEDIA | Lead To The Top Media Sp.&nbsp;z&nbsp;o.o.</span>
    <a href="/#polityka-prywatnosci" class="footer-link">Polityka prywatności</a>
    <button type="button" class="footer-link" data-cookie-settings>Ustawienia cookies</button>
  </div>
</footer>`;

const page = `${head(TITLE, DESC, URL_PAGE, "index, follow, max-image-preview:large", `<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(ld)}</script>`)}
<body>
${header(`<a href="#dostep" class="btn btn-primary">Odbierz dostęp →</a>`)}
<main id="main">
  <section class="section--navy subhero lp-hero">
    <div class="container lp-hero-grid">
      <div class="lp-hero-text">
        <span class="eyebrow eyebrow--light">Nagranie + bonus · dla deweloperów z 80+ lokali</span>
        <h1>${esc(TITLE_PAGE)}</h1>
        <p class="lp-hero-lead">${esc(LEAD)}</p>
        <p class="lp-hero-price">webinar z ${esc(WEBINAR_DATE_LABEL)} · nagranie + pakiet bonusowy (PDF) · bezpłatnie za podanie e-maila</p>
        <p class="wb-hero-q">${esc(HERO_Q)} <span>${esc(HERO_Q_ACCENT)}</span></p>
      </div>
      <div class="lp-form-card" id="dostep">
        <h2 class="lp-form-title">Odbierz dostęp do nagrania + bonus</h2>
        ${formBlock()}
        <p class="lp-form-note">Link do nagrania oraz pakiet bonusowy (PDF) wyślemy na podany adres e-mail.</p>
      </div>
    </div>
  </section>

  <section class="section section--bg" id="o-wydarzeniu">
    <div class="container wb-about">
      <div class="wb-about-head">
        <div class="section-head section-head--left"><h2>O czym jest nagranie</h2></div>
        <p class="wb-about-lead">${esc(ABOUT_INTRO[0])}</p>
      </div>
      <div class="wb-about-body">
        <p class="wb-about-intro">${esc(ABOUT_INTRO[1])}</p>
        <ol class="lp-list wb-about-list">${ABOUT_POINTS.map((t, i) => `
          <li><span class="wb-about-num" aria-hidden="true">${i + 1}</span><span>${esc(t).replace(/e-mail/g, "e&#8209;mail")}</span></li>`).join("")}
        </ol>
        <p class="wb-about-note">${icon("message")}<span>${esc(ABOUT_OUTRO[0])}</span></p>
        <p class="wb-about-callout">${esc(ABOUT_OUTRO[1])}</p>
      </div>
    </div>
  </section>

  <section class="section section--white" id="prowadzacy">
    <div class="container wb-host">
      <figure class="wb-host-photo">
        <picture>
          <source srcset="${HOST_PHOTO}.webp" type="image/webp">
          <img src="${HOST_PHOTO}.jpg" width="900" height="1125" loading="lazy" decoding="async" alt="${esc(HOST_NAME)} podczas wystąpienia z mikrofonem">
        </picture>
        <figcaption class="wb-host-badge"><span class="wb-host-dot" aria-hidden="true"></span>Prowadzący webinar</figcaption>
      </figure>
      <div class="wb-host-text">
        <span class="eyebrow">Prowadzący</span>
        <h2>${esc(HOST_NAME)}</h2>
        <p class="wb-host-role">${esc(HOST_ROLE)}</p>
        ${HOST_BIO.map((t) => `<p>${esc(t)}</p>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="section section--bg" id="faq">
    <div class="container lp-narrow">
      <div class="section-head section-head--left"><span class="eyebrow">FAQ</span><h2>Najczęstsze pytania</h2></div>
      <div class="lp-faq">${FAQ.map(([q, a]) => `<details class="lp-faq-item"><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("")}</div>
    </div>
  </section>

  <section class="section section--navy">
    <div class="container lp-narrow" style="text-align:center">
      <h2>Odbierz dostęp do nagrania + bonus</h2>
      <p class="lp-hero-lead" style="margin:16px auto 24px">Podaj e-mail, a wyślemy link do nagrania i pakiet bonusowy ze skryptami (PDF).</p>
      <a class="btn btn-primary btn-primary--lg" href="#dostep">Odbierz dostęp</a>
    </div>
  </section>
</main>
${footer}
${WEBINAR_FORM_ID ? '<script src="https://link.msgsndr.com/js/form_embed.js"></script>' : ""}
</body>
</html>
`;

// Kroki po zapisie: [ikona, kiedy, tytuł, opis]
const NEXT = [
  ["message", "Teraz", "Sprawdź e-mail", "W ciągu kilku minut dostaniesz wiadomość z linkiem do nagrania i pakietem bonusowym (PDF). Jeśli jej nie ma, zajrzyj do folderu spam lub „Oferty”."],
  ["play", "Obejrzyj nagranie", "Cztery kroki, jak wrócić do bazy zapytań", "Nagranie możesz oglądać w swoim tempie i wracać do wybranych fragmentów. Warto obejrzeć je razem z dyrektorem sprzedaży."],
  ["file", "Wdróż", "Zacznij od Bonusu 1", "Pakiet bonusowy ma osiem bonusów ze skryptami. Przegląd CRM w 30 minut pokaże, ile zapytań nie dostało kontaktu."],
];

const thanks = `${head("Dziękujemy za odbiór dostępu do nagrania | LTTT MEDIA", "Wysłaliśmy dostęp do nagrania webinaru LTTT MEDIA.", URL_THANKS, "noindex, nofollow", "")}
<body data-meta-event="CompleteRegistration">
${header("")}
<main id="main">
  <section class="section--navy ty-hero">
    <div class="container ty-hero-inner">
      <span class="ty-check" aria-hidden="true">${icon("check")}</span>
      <span class="eyebrow eyebrow--light">Dostęp wysłany</span>
      <h1>Dziękujemy, wysłaliśmy Ci dostęp do nagrania</h1>
      <p class="ty-share">Prześlij link do tej strony dyrektorowi sprzedaży lub marketingu w swojej firmie. Każda osoba odbiera dostęp własnym adresem e-mail.</p>
      <p class="ty-lead">Sprawdź skrzynkę, wiadomość powinna dotrzeć w kilka minut.</p>

      <div class="ty-ticket">
        <div class="ty-date" aria-hidden="true">
          <span class="ty-date-month">gru</span>
          <span class="ty-date-day">3</span>
          <span class="ty-date-dow">czw</span>
        </div>
        <div class="ty-ticket-body">
          <p class="ty-ticket-label">Nagranie webinaru · bezpłatnie</p>
          <p class="ty-ticket-title">${esc(TITLE_PAGE)}</p>
          <p class="ty-ticket-meta">${icon("play")}<span>Webinar z ${esc(WEBINAR_DATE_LABEL)} · link w e-mailu</span></p>
          <div class="ty-actions">
            ${LIVE_URL ? `<a class="btn btn-primary" href="${esc(LIVE_URL)}" target="_blank" rel="noopener noreferrer">${icon("play")}Obejrzyj nagranie</a>` : ""}
            <a class="btn ty-btn-ghost" href="/silnik-sprzedazy-inwestycji/">Zobacz Silnik Sprzedaży Inwestycji</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--white">
    <div class="container">
      <div class="section-head section-head--left"><span class="eyebrow">Co dalej</span><h2>Co zrobić po otrzymaniu dostępu</h2></div>
      <ol class="wb-steps wb-steps--3">${NEXT.map(([ic, when, t, d]) => `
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

  <section class="section section--bg">
    <div class="container">
      <div class="ty-contact">
        <picture>
          <source srcset="${HOST_PHOTO}.webp" type="image/webp">
          <img class="ty-avatar" src="${HOST_PHOTO}.jpg" width="900" height="1125" loading="lazy" decoding="async" alt="${esc(HOST_NAME)}">
        </picture>
        <div class="ty-contact-text">
          <p class="ty-contact-title">Masz pytanie po obejrzeniu?</p>
          <p class="ty-contact-sub">${esc(HOST_NAME)}, ${esc(HOST_ROLE)}. Napisz lub zadzwoń.</p>
        </div>
        <div class="ty-contact-actions">
          <a class="btn btn-primary" href="tel:+48511205230">${icon("phone")}+48 511 205 230</a>
          <a class="btn ty-btn-line" href="mailto:kontakt@ltttmedia.pl">${icon("mail")}kontakt@ltttmedia.pl</a>
        </div>
      </div>
    </div>
  </section>
</main>
${footer}
</body>
</html>
`;

fs.mkdirSync(path.join(root, SLUG, "dziekujemy"), { recursive: true });
fs.writeFileSync(path.join(root, SLUG, "index.html"), page);
fs.writeFileSync(path.join(root, SLUG, "dziekujemy", "index.html"), thanks);
// Strona nie dotyczy już wydarzenia w kalendarzu: usuwamy stary plik .ics z poprzedniej wersji.
try { fs.unlinkSync(path.join(root, SLUG, "dziekujemy", "webinar.ics")); } catch (e) {}
console.log(`Wygenerowano /${SLUG}/ i /${SLUG}/dziekujemy/`);
