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
// Liczba z separatorem tysięcy jako spacja niełamliwa (U+00A0), np. 850 000.
const nbsp = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const TITLE = "Marketing dla deweloperów: Silnik Sprzedaży Inwestycji | LTTT MEDIA";
const DESC = "Agencja marketingowa dla deweloperów mieszkaniowych. Reklamy Meta i Google plus obsługa każdego zapytania do rozmowy handlowca. Od 7 500 zł netto miesięcznie. Bezpłatny plan sprzedaży inwestycji.";
// Formularz rezerwacji rozmowy z naszego CRM (osadzany w sekcji "Kolejny krok", #rozmowa).
const CRM_FORM_ID = "W5l05m6THTiEJ2dHwEc8";
const CRM_FORM_URL = `https://api.leadconnectorhq.com/widget/form/${CRM_FORM_ID}`;

const TOP_BANNER = "Partner w sprzedaży Twojej inwestycji";
const H1 = "Wróć do tempa sprzedaży, jakie zakładał Twój plan";
const LEAD = "Wdrażamy kompletny lejek pozyskiwania i obsługi zapytań dla inwestycji deweloperskich z własnym działem sprzedaży. Łączymy kampanie Meta i Google Ads, kwalifikację leadów oraz pełną atrybucję od kliknięcia do rezerwacji. Wszystko bez zmiany Waszego CRM-u.";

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
// Podpis karty w hero (HTML: pogrubione tylko słowo "nieruchomości").
const HERO_CARD_NOTE_HTML = "Specjalizujemy się w promocji inwestycji deweloperskich. Zaufało nam ponad 200 firm z branży <strong>nieruchomości</strong>.";
// Sekcja "Kto odpowiada za wynik" (tekst od Wiktora, dosłownie).
const FOUNDER_TEXT = [
  "Od lat prowadzi LTTT MEDIA, agencję performance marketingu wyspecjalizowaną wyłącznie w nieruchomościach. Razem z zespołem obsłużył ponad 200 firm z branży, budując kampanie Meta i Google Ads spięte z kwalifikacją oraz obsługą zapytań w biurach sprzedaży.",
  "Zamiast raportów z zasięgów i kliknięć rozlicza działania z realnego efektu sprzedażowego. Przykładowo jedna z kampanii zrealizowanych przez agencję przyniosła kupującego na nieruchomość za 1,29 mln zł w 7 dni, przy 455 zł wydanych na media.",
  "Na pierwszej rozmowie spotkasz się bezpośrednio z Wiktorem, nie z handlowcem z zewnątrz. Przejrzycie obecny lejek inwestycji, namierzycie miejsca, w których uciekają zapytania, i dostaniesz jasną odpowiedź, czy oraz jak możemy pomóc.",
];
const FOUNDER_TAGS = ["200+ firm z branży", "Tylko nieruchomości", "Rozmowa z założycielem"];

// Sekcja "Dla kogo": krótki akapit o plusach współpracy i próg dopasowania (80+ lokali, jak na stronie webinaru).
const FORWHO_PLUS = "Pracujemy z zarządami, dyrektorami sprzedaży i działami marketingu, u których wydatki na media nie przekładają się na rezerwacje. Wchodzimy tam, gdzie CPL rośnie, a raporty kończą się na kliknięciach. Zamieniamy rozproszone działania w jeden mierzalny proces.";
const FORWHO_LEAD = "Deweloperzy mieszkaniowi z własnym działem sprzedaży i inwestycjami 80+ lokali.";
const NOTFOR = ["Dla firm chcących oddać sprzedaż na zewnątrz. Wspieramy Wasz dział handlowy, nie zastępujemy go.", "Dla inwestycji z nietrafioną ceną, produktem lub lokalizacją. Kampanie przyspieszają popyt, ale nie naprawią błędów w ofercie."];

// Sekcja "Jak budujemy tempo sprzedaży": [nagłówek h3, ikona, niebieski podtytuł, treść].
const DELIV = [
  ["Plan sprzedaży inwestycji na pierwsze 90 dni", "plan", "Najpierw usuwamy wąskie gardło, potem skalujemy media", "Zanim wydasz kolejną złotówkę na reklamy, sprawdzamy cały proces: od jakości ruchu i strony inwestycji po obsługę zapytań w biurze sprzedaży. Dostajesz konkretny plan działań na pierwsze 90 dni i wiesz, co blokuje rezerwacje, zamiast przepłacać budżet na ślepo."],
  ["Kwalifikowane leady zamiast pustego wolumenu", "filter", "Optymalizacja kampanii pod spotkania, nie najniższy CPL", "Wdrażamy formularze z pytaniami kwalifikującymi, wykluczenia i optymalizację pod jakość kontaktów. Handlowcy przestają tracić czas na przypadkowe telefony i rozmawiają z klientami, którzy mają określony metraż, termin zakupu i realną zdolność finansową."],
  ["Szczelna obsługa i reaktywacja bazy", "bell", "Natychmiastowy pierwszy kontakt i zero utraconych szans", "Każde zapytanie dostaje scoring, automatyczną pierwszą odpowiedź (SMS i e-mail), a doradca alert z priorytetem oddzwonienia. Audytujemy też obsługę w Waszym biurze sprzedaży i uruchamiamy sekwencję powrotną do uśpionych leadów, za które już zapłaciliście."],
  ["Atrybucja od reklamy do rezerwacji", "chart", "Twarde KPI dla zarządu zamiast raportów z kliknięć", "Dostajesz przejrzysty raport łączący wydatki reklamowe z wynikiem biura sprzedaży: koszt kwalifikowanego leada, liczbę i koszt spotkań oraz rezerwacji. Zarząd i dział marketingu widzą dokładnie, które kampanie dowożą kupujących, i podejmują decyzje na liczbach."],
  ["Synergia Meta Ads, Google Ads i strony inwestycji", "target", "Dywersyfikacja źródeł popytu pod jedną kontrolą", "Przygotowujemy dedykowany landing page inwestycji i łączymy dwa kanały: Google Ads przechwytuje osoby aktywnie szukające mieszkania, a Meta Ads buduje popyt i domyka remarketing. Co tydzień przesuwamy budżet tam, skąd realnie wpadają spotkania."],
  ["Wdrożenie po naszej stronie, bez zmiany CRM-u", "user", "Jeden dedykowany opiekun i gwarancja odpowiedzi w 24h", "Start nie wymaga migracji Waszego systemu CRM ani wielostronicowych briefów. Konfigurację dostępów, pikseli, analityki konwersji i formularzy bierzemy na siebie. Twój zespół nie traci czasu na technikalia i ma bezpośredni kontakt z jednym opiekunem."],
];

// Ikony do kart "Jak budujemy tempo sprzedaży" (linie 24x24, kolor z CSS).
const ICONS = {
  plan: '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;

const STEPS = [
  ["Rozmowa o planie sprzedaży", "Krótkie spotkanie online, bez prezentacji i długich briefów. Omawiamy cel sprzedażowy inwestycji i sprawdzamy, gdzie lejek traci skuteczność: w ruchu, na stronie lub w obsłudze zapytań.", "20–30 minut"],
  ["Plan sprzedaży i oferta w jednym mailu", "Dostajesz konkretny plan w formie krótkiego nagrania wideo, a w tym samym mailu naszą ofertę: wycenę, zakres prac, harmonogram i warunki wypowiedzenia. Pokazujemy, co zmieniamy, w jakiej kolejności i jak wpłynie to na jakość leadów. Całość możesz od razu przesłać zarządowi.", "do 3 dni roboczych od rozmowy"],
  ["Decyzja i prosta umowa", "Plan i ofertę analizujesz we własnym tempie, bez presji. Jeśli chcesz ruszyć, podpisujemy prostą umowę z jasnymi warunkami wypowiedzenia i ustalamy datę startu.", "1–2 dni robocze od decyzji"],
  ["Wdrożenie i konfiguracja", "Zbieramy dostępy, analizujemy dotychczasowe dane i dopracowujemy plan na pierwsze 90 dni. Konfigurujemy formularze kwalifikujące, automatyzacje powiadomień oraz pełny pomiar konwersji, po czym zatwierdzamy datę startu.", "ok. 7–10 dni roboczych"],
  ["Start kampanii i raport atrybucji", "Uruchamiamy kampanie Meta i Google Ads oraz automatyczny pierwszy kontakt z leadem. Co tydzień optymalizujemy budżet, a po 30 dniach dostarczamy pełny raport od kliknięcia do rezerwacji.", "pierwsze 30 dni"],
];

const FREEPLAN_STEPS = [
  ["check", "Krok 1", "Krótki formularz", "Podajesz podstawowe dane o inwestycji: lokalizację, liczbę lokali, etap sprzedaży i obecne działania. Sprawdzamy, czy możemy realnie pomóc. Odpowiadamy w 24 godziny."],
  ["phone", "Krok 2", "Rozmowa online", "20–30 minut, bez prezentacji i długich briefów. Omawiamy cel sprzedażowy i sprawdzamy, gdzie lejek traci skuteczność: w ruchu, na stronie lub w obsłudze zapytań."],
  ["video", "Krok 3", "Nagranie z planem", "Do 3 dni roboczych od rozmowy dostajesz na maila krótkie nagranie wideo z planem sprzedaży inwestycji na pierwsze 90 dni."],
];

const PRICE_NOTE = "Wycenę dla Twojej inwestycji dostajesz w mailu razem z bezpłatnym planem sprzedaży, po rozmowie.";
const PRICE_IN = ["Prowadzenie kampanii Meta Ads i Google Ads", "Kwalifikacja, scoring i automatyzacja pierwszego kontaktu", "Konfiguracja analityki i raport atrybucji do rezerwacji", "Dedykowany opiekun projektu", "Miesięczny przegląd KPI i wyników (online)"];
const PRICE_EXTRA = [
  ["Poza pakietem", "Budżet mediowy w Meta i Google rozliczacie bezpośrednio z platformami, na własnych kontach reklamowych. Bramka SMS do automatycznych powiadomień rozliczana jest według faktycznego zużycia."],
  ["Opcje dodatkowe", "Wizyty naszego zespołu w biurze sprzedaży lub inwestycji (np. dzień startowy, warsztat z zespołem handlowym) wyceniamy indywidualnie."],
];
// Kalkulator zwrotu w sekcji Cena. Wartości startowe są przykładowe (użytkownik wpisuje swoje).
const ROI_FEE = 7500; // abonament netto / mies. (cena "od")
// Wartości startowe potwierdzone przez Wiktora (marża 20%, żeby założenia nie wyglądały na zawyżone).
const ROI_DEFAULTS = { price: 850000, margin: 20, budget: 16000, months: 3 };

const PRICE_TERMS = [
  ["Kiedy współpraca się zwraca?", "W deweloperce marża z jednego dodatkowego lokalu zazwyczaj wielokrotnie pokrywa kwartał abonamentu wraz z budżetem mediowym. Wpisz parametry swojej inwestycji poniżej i sprawdź swój próg zwrotu."],
];

const COMPARE = [
  ["Większe wydatki na portale ogłoszeniowe", "Walka głównie ceną za m² obok inwestycji konkurencji. Brak kontroli nad jakością ruchu i dalszą ścieżką leada.", "Własny popyt z Meta i Google Ads połączony ze scoringiem, automatycznym SMS-em, alertem dla doradcy i sekwencją follow-upów."],
  ["Rozbudowa działu sprzedaży", "Rosną koszty stałe zespołu, ale bez dopływu kwalifikowanych zapytań kalendarze handlowców nadal stoją puste.", "Pracujemy na Waszym obecnym zespole. Dostarczamy kwalifikowane leady i automatyzujemy pierwszy kontakt, zanim klient ostygnie."],
  ["Ogólna agencja lub freelancer", "Raporty kończą się na kliknięciach i CPL. Brak znajomości specyfiki rynku pierwotnego i tego, co dzieje się po formularzu.", "100% specjalizacji w nieruchomościach (ponad 200 firm). Pełna atrybucja i raportowanie od reklamy aż do rezerwacji."],
  ["Rekrutacja specjalisty performance in-house", "Wysoki koszt etatu i długie wdrożenie. Jedna osoba rzadko łączy Meta Ads, Google Ads, analitykę, strony i automatyzacje.", "Gotowy zespół i sprawdzone procesy od pierwszego tygodnia. Jeden dedykowany opiekun z odpowiedzią w 24h."],
  ["Przeczekanie zastoju", "Pozorny brak wydatków. W praktyce to zamrożony kapitał, koszty finansowania inwestycji i uciekający harmonogram sprzedaży.", "Plan sprzedaży na pierwsze 90 dni szybko wskaże wąskie gardła oraz realny koszt każdego miesiąca przestoju."],
];

const FAQ = [
  ["Co wchodzi w abonament i jakie są dodatkowe koszty?", "Abonament zaczyna się od 7 500 zł netto miesięcznie i obejmuje analizę lejka, prowadzenie kampanii Meta i Google Ads, kwalifikację zapytań, automatyzację oraz raportowanie do rezerwacji. Wycenę dla Twojej inwestycji dostajesz w mailu razem z bezpłatnym planem sprzedaży. Osobno płacisz budżet reklamowy bezpośrednio do Meta i Google oraz koszt bramki SMS według faktycznego zużycia. Wizyty naszego zespołu na inwestycji wyceniamy indywidualnie."],
  ["Czy gwarantujecie sprzedaż lokali?", "Nie obiecujemy konkretnej liczby sprzedanych mieszkań, bo wynik zależy również od produktu, ceny za m², lokalizacji i pracy biura sprzedaży. Gwarantujemy pełną przejrzystość: raport atrybucji od reklamy do rezerwacji pokazuje czarno na białym, co dowozi kupujących. Jeśli któryś element oferty lub procesu blokuje konwersję, mówimy o tym wprost i wskażemy konkretne zmiany."],
  ["Jak szybko zobaczymy pierwsze efekty?", "Plan sprzedaży razem z ofertą dostajesz do 3 dni roboczych po rozmowie, a samo wdrożenie (dostępy, analityka, kampanie i automatyzacje) zajmuje ok. 7–10 dni roboczych. Pierwsze kwalifikowane zapytania pojawiają się zazwyczaj już w pierwszym tygodniu emisji reklam. Pełny raport atrybucji od kliknięcia do rezerwacji otrzymujesz po 30 dniach od startu."],
  ["Czy musimy zmieniać CRM i jak mocno angażuje to handlowców?", "Nie zmieniacie swojego systemu CRM. Pierwszą obsługę, scoring i automatyczne powiadomienia prowadzimy w naszej warstwie automatyzacji, a handlowcy dostają gotowy, oceniony kontakt z alertem, bez ręcznego przepisywania danych. Ich rola ogranicza się do kontaktu z zakwalifikowanym klientem i raportowania statusów spotkań."],
  ["Na jak długo podpisujemy umowę i jak wygląda rezygnacja?", "Umowę zawieramy na minimum 3 miesiące, bo tyle potrzeba na rzetelne przetestowanie i optymalizację lejka. Po tym czasie możesz zakończyć współpracę bez dodatkowych zobowiązań, a przy jej przedłużeniu obowiązuje miesięczny okres wypowiedzenia. Konta reklamowe i dane historyczne należą wyłącznie do Ciebie, a pełną bazę kontaktów z naszego systemu eksportujemy i przekazujemy Ci w całości."],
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
          <a class="btn btn-primary btn-primary--lg" href="#zakres-wdrozenia">Sprawdź 6 filarów wdrożenia ↓</a>
        </div>
      </div>
      ${/* WIDEO - przywrócić po nagraniu: zamień kartę ze zdjęciem (figure niżej) na linię poniżej.
      `<div class="lp-hero-video" style="aspect-ratio: ${esc(HERO_VIDEO_RATIO)}">${heroVideo()}</div>` */ ""}
      <figure class="lp-hero-card">
        ${founderPicture("(max-width: 960px) 240px, 340px", true)}
        <figcaption><strong>Wiktor Rataj</strong><span>Founder &amp; Owner LTTT MEDIA</span><small>${HERO_CARD_NOTE_HTML}</small></figcaption>
      </figure>
    </div>
  </section>

  <section class="section section--white" id="dla-kogo">
    <div class="container">
      <div class="lp-who-head">
        <div>
          <span class="eyebrow">Dla kogo</span>
          <h2>Dla deweloperów, u których tempo sprzedaży wyhamowało</h2>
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

  <section class="section section--white" id="bezplatny-plan">
    <div class="container">
      <div class="section-head section-head--left"><span class="eyebrow">Bezpłatny plan sprzedaży inwestycji</span><h2>Zacznij od bezpłatnego planu sprzedaży inwestycji</h2></div>
      <p class="lp-who-problem">Zanim cokolwiek podpiszesz, pokazujemy Ci, co blokuje rezerwacje i co zrobilibyśmy w pierwszych 90 dniach. Plan dostajesz w formie krótkiego nagrania wideo na maila. Możesz od razu przesłać go zarządowi albo wdrożyć na własną rękę. To nie jest zobowiązanie. Wraz z planem dostajesz w mailu naszą ofertę, którą możesz spokojnie przeanalizować.</p>
      <ol class="wb-steps wb-steps--3">${FREEPLAN_STEPS.map(([ic, when, t, d]) => `
        <li class="wb-step">
          <div class="wb-step-marker"><span class="wb-step-icon">${icon(ic)}</span></div>
          <div class="wb-step-body">
            <p class="wb-step-num">${esc(when)}</p>
            <h3>${esc(t)}</h3>
            <p>${esc(d)}</p>
          </div>
        </li>`).join("")}
      </ol>
      <p class="lp-freeplan-cta"><a class="btn btn-primary btn-primary--lg" href="#rozmowa">Odbierz bezpłatny plan sprzedaży inwestycji</a></p>
    </div>
  </section>

  <section class="section section--bg" id="zakres-wdrozenia">
    <div class="container">
      <div class="section-head section-head--left"><span class="eyebrow">Zakres wdrożenia</span><h2>Jak budujemy tempo sprzedaży</h2></div>
      <div class="lp-deliv">${DELIV.map(([title, ic, sub, a]) => `
        <article class="lp-deliv-card">
          <span class="lp-deliv-icon">${icon(ic)}</span>
          <h3 class="lp-deliv-tag">${esc(title)}</h3>
          <p class="lp-deliv-sub">${esc(sub)}</p>
          <p class="lp-deliv-text">${esc(a)}</p>
        </article>`).join("")}
      </div>
    </div>
  </section>

  <section class="section section--white" id="dlaczego-my">
    <div class="container">
      <div class="section-head section-head--left lp-cmp-head"><span class="eyebrow">Porównanie opcji</span><h2>Co wybierasz, gdy sprzedaż zwalnia</h2></div>
      <table class="lp-cmp">
        <thead><tr><th scope="col">Alternatywa</th><th scope="col">Gdzie pojawia się limit</th><th scope="col" class="lp-cmp-ours">Nasze podejście (LTTT MEDIA)</th></tr></thead>
        <tbody>${COMPARE.map(([alt, theirs, ours]) => `
          <tr>
            <th scope="row">${esc(alt)}</th>
            <td class="lp-cmp-theirs" data-label="Gdzie pojawia się limit">${esc(theirs)}</td>
            <td class="lp-cmp-ours" data-label="Nasze podejście (LTTT MEDIA)">${esc(ours)}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
  </section>

  <section class="section section--bg" id="jak-to-dziala">
    <div class="container lp-how">
      <div class="lp-how-head">
        <div class="section-head section-head--left"><span class="eyebrow">Proces współpracy</span><h2>5 kroków od planu do pierwszych wyników</h2></div>
        <p class="lp-how-note"><span class="lp-how-note-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></span><span>Po starcie spotykamy się raz w miesiącu online. Omawiamy wyniki, koszt spotkań i priorytety na kolejny okres.</span></p>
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

  <section class="section section--white" id="zalozyciel">
    <div class="container lp-founder">
      <div class="lp-founder-photo">
        ${founderPicture("(max-width: 860px) 260px, 380px", false)}
      </div>
      <div class="lp-founder-text">
        <div class="section-head section-head--left"><span class="eyebrow">Z kim będziesz rozmawiał</span><h2>Kto odpowiada za wynik</h2></div>
        <p class="lp-founder-name">Wiktor Rataj, Founder &amp; Owner LTTT MEDIA</p>
        ${FOUNDER_TEXT.map((t) => `<p>${esc(t)}</p>`).join("\n        ")}
        <ul class="lp-founder-tags">${FOUNDER_TAGS.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <a class="btn btn-primary btn-primary--lg" href="#rozmowa">Odbierz bezpłatny plan sprzedaży inwestycji</a>
      </div>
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

  <section class="section section--white" id="cena">
    <div class="container">
      <div class="section-head section-head--left"><span class="eyebrow">Cena</span><h2>Od 7 500 zł netto miesięcznie</h2></div>
      <div class="lp-price">
        <div class="lp-price-main">
          <p class="lp-price-from">od</p>
          <p class="lp-price-amount">7 500 zł <span>netto / miesiąc</span></p>
          <p class="lp-price-note">${esc(PRICE_NOTE)}</p>
          <a class="btn btn-primary btn-block lp-price-cta" href="#rozmowa">Odbierz bezpłatny plan sprzedaży inwestycji</a>
        </div>
        <div class="lp-price-in">
          <h3>W pakiecie</h3>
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
          <p>Wpisz parametry swojej inwestycji. Domyślne wartości są przykładowe.</p>
        </div>
        <div class="lp-roi-grid">
          <form class="lp-roi-form" id="roiForm" onsubmit="return false">
            <label class="lp-roi-field"><span>Średnia cena lokalu</span><span class="lp-roi-input"><input type="text" id="roiPrice" value="${nbsp(ROI_DEFAULTS.price)}" inputmode="numeric" autocomplete="off" data-money><em>zł</em></span></label>
            <label class="lp-roi-field"><span>Szacowana marża na lokalu</span><span class="lp-roi-input"><input type="number" id="roiMargin" min="0" max="100" step="1" value="${ROI_DEFAULTS.margin}" inputmode="decimal"><em>%</em></span></label>
            <label class="lp-roi-field"><span>Miesięczny budżet mediowy (Meta + Google)</span><span class="lp-roi-input"><input type="text" id="roiBudget" value="${nbsp(ROI_DEFAULTS.budget)}" inputmode="numeric" autocomplete="off" data-money><em>zł</em></span></label>
            <label class="lp-roi-field"><span>Okres współpracy</span><span class="lp-roi-input"><input type="number" id="roiMonths" min="3" max="36" step="1" value="${ROI_DEFAULTS.months}" inputmode="numeric"><em>mies.</em></span></label>
            <p class="lp-roi-fee">W kalkulacji uwzględniamy stawkę bazową abonamentu (${nbsp(ROI_FEE)} zł netto / mies.)</p>
          </form>
          <div class="lp-roi-result" aria-live="polite">
            <p class="lp-roi-label">Wystarczy dodatkowo sprzedać</p>
            <p class="lp-roi-big"><span id="roiUnits">–</span></p>
            <p class="lp-roi-sub" id="roiSub">w ciągu ${ROI_DEFAULTS.months} mies. współpracy, żeby pokryć abonament i budżet reklamowy.</p>
            <dl class="lp-roi-rows">
              <div><dt>Łączny koszt (abonament + media)</dt><dd id="roiCost">–</dd></div>
              <div><dt>Szacowana marża z 1 lokalu</dt><dd id="roiProfit">–</dd></div>
              <div class="lp-roi-net"><dt>Nadwyżka po odjęciu kosztów <span id="roiNetFor"></span></dt><dd id="roiNet">–</dd></div>
              <div><dt>Stosunek marży do kosztów</dt><dd id="roiX">–</dd></div>
            </dl>
            <a class="btn btn-primary btn-block" href="#rozmowa">Policzymy to dla Twojej inwestycji</a>
          </div>
        </div>
        <p class="lp-roi-note">Symulacja ma charakter orientacyjny i nie stanowi gwarancji wyników. Konkretne założenia kosztowe i cel sprzedażowy przeliczymy na rozmowie o planie sprzedaży.</p>
      </div>
    </div>
  </section>

  <section class="section section--bg" id="faq">
    <div class="container lp-narrow">
      <div class="section-head section-head--left"><span class="eyebrow">FAQ</span><h2>Najczęstsze pytania deweloperów</h2></div>
      <div class="lp-faq">${FAQ.map(([q, a]) => `<details class="lp-faq-item"><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("")}</div>
    </div>
  </section>

  <section class="section section--navy" id="rozmowa">
    <div class="container lp-cta">
      <div class="lp-cta-left">
        <span class="eyebrow eyebrow--light">Kolejny krok</span>
        <h2>Sprawdźmy, gdzie uciekają rezerwacje</h2>
        <ol class="lp-cta-steps">
          <li><span class="lp-cta-num" aria-hidden="true">1</span><div><strong>Wypełnij formularz</strong> obok albo zadzwoń bezpośrednio: <a href="tel:+48511205230">+48 511 205 230</a>.</div></li>
          <li><span class="lp-cta-num" aria-hidden="true">2</span><div><strong>W ciągu 24 godzin</strong> wracamy z propozycją terminu krótkiej rozmowy online (20–30 min).</div></li>
          <li><span class="lp-cta-num" aria-hidden="true">3</span><div><strong>Omówimy lejek Twojej inwestycji</strong> i wskażemy wąskie gardła. Do 3 dni roboczych dostajesz plan w formie krótkiego wideo, a w tym samym mailu naszą ofertę.</div></li>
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
            title="Formularz: bezpłatny plan sprzedaży inwestycji"></iframe>
        </div>
        <p class="lp-form-note">Rozmowa i plan są bezpłatne i do niczego nie zobowiązują. Ofertę dostajesz w tym samym mailu co plan, a decyzję podejmujesz bez presji.</p>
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
<script src="/lp-tracking.js" defer></script>
<script>
(function () {
  var FEE = ${ROI_FEE};
  var NB = "\\u00a0";
  var $ = function (id) { return document.getElementById(id); };
  // Formatowanie: separator tysięcy = spacja niełamliwa (także dla liczb 4-cyfrowych, np. 7 500).
  function group(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, NB); }
  function zl(n) { return (n < 0 ? "−" : "") + group(Math.round(Math.abs(n))) + NB + "zł"; }
  // Parsowanie pól: usuwa spacje i NBSP, przecinek traktuje jak kropkę; puste / błędne = 0.
  function num(el) { var v = parseFloat(String(el.value).replace(/[\\s\\u00a0]/g, "").replace(",", ".")); return isFinite(v) && v > 0 ? v : 0; }
  function units(n) { return n === 1 ? "1 lokal" : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? n + " lokale" : n + " lokali"); }
  // Pola kwotowe: formatowanie podczas wpisywania z zachowaniem pozycji kursora.
  function formatMoney(el) {
    var caret = el.selectionStart == null ? el.value.length : el.selectionStart;
    var digitsBefore = el.value.slice(0, caret).replace(/\\D/g, "").length;
    var digits = el.value.replace(/\\D/g, "").replace(/^0+(?=\\d)/, "").slice(0, 12);
    var out = digits ? group(digits) : "";
    if (out === el.value) return;
    el.value = out;
    var pos = 0, seen = 0;
    while (pos < out.length && seen < digitsBefore) { if (/\\d/.test(out[pos])) seen++; pos++; }
    if (document.activeElement === el) el.setSelectionRange(pos, pos);
  }
  function calc() {
    var price = num($("roiPrice")), margin = Math.min(100, num($("roiMargin"))), budget = num($("roiBudget"));
    var months = Math.max(3, Math.round(num($("roiMonths")) || 3));
    var cost = (FEE + budget) * months, profit = price * margin / 100;
    $("roiSub").textContent = "w ciągu " + months + " mies. współpracy, żeby pokryć abonament i budżet reklamowy.";
    $("roiCost").textContent = zl(cost);
    if (!(profit > 0)) { $("roiUnits").textContent = "–"; ["roiProfit", "roiNet", "roiX"].forEach(function (i) { $(i).textContent = "–"; }); $("roiNetFor").textContent = ""; return; }
    var n = Math.max(1, Math.ceil(cost / profit));
    if (!isFinite(n) || n > 9999) { $("roiUnits").textContent = "–"; ["roiNet", "roiX"].forEach(function (i) { $(i).textContent = "–"; }); $("roiProfit").textContent = zl(profit); $("roiNetFor").textContent = ""; return; }
    var gain = n * profit, x = gain / cost;
    $("roiUnits").textContent = units(n);
    $("roiProfit").textContent = zl(profit);
    $("roiNetFor").textContent = "(z " + n + (n === 1 ? " lokalu" : " lokali") + ")";
    $("roiNet").textContent = "+" + zl(gain - cost);
    $("roiX").textContent = x.toLocaleString("pl-PL", { maximumFractionDigits: 1 }) + " × koszt";
  }
  var f = $("roiForm"); if (!f) return;
  f.addEventListener("input", function (e) { if (e.target && e.target.hasAttribute("data-money")) formatMoney(e.target); calc(); });
  calc();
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

// ---------- Strona podziękowania: /silnik-sprzedazy-inwestycji/dziekujemy/ ----------
// Formularz w CRM ma po wysłaniu przekierowywać na ten adres. Wyświetlenie strony = lead.
// Pomiar: zdarzenie "Lead" w dataLayer z /lp-tracking.js (atrybut data-lp-lead; localStorage blokuje duplikat w ciągu 30 min)
// oraz data-meta-event="Lead" (consent.js wyśle je do Meta Pixela, jeśli w consent.js zostanie ustawione META_PIXEL_ID).
// Na podstronie oferty /lp-tracking.js wysyła też Contact, Engaged_Visit i Calculator_Interaction.
const URL_THANKS = `${URL_PAGE}dziekujemy/`;
const THANKS_NEXT = [
  ["phone", "Do 24 godzin", "Propozycja terminu", "Wracamy telefonicznie lub e-mailem z propozycją terminu krótkiej rozmowy online (20–30 min)."],
  ["target", "Rozmowa o planie sprzedaży", "Omówimy lejek Twojej inwestycji", "Sprawdzimy, gdzie lejek traci skuteczność: w ruchu, na stronie lub w obsłudze zapytań. Bez prezentacji i długich briefów."],
  ["video", "Do 3 dni roboczych", "Plan sprzedaży i oferta", "Dostajesz plan w formie krótkiego nagrania wideo, a w tym samym mailu naszą ofertę. Całość możesz od razu przesłać zarządowi."],
];
const thanks = `<!DOCTYPE html>
<html lang="pl" class="lp-page">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Dziękujemy za zgłoszenie | LTTT MEDIA</title>
<meta name="description" content="Dziękujemy za zgłoszenie. Odezwiemy się w ciągu 24 godzin z propozycją terminu rozmowy o planie sprzedaży.">
<link rel="canonical" href="${URL_THANKS}">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#0B1830">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700;800;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css">
<script src="/consent.js" defer></script>
<script src="/lp-tracking.js" defer></script>
</head>
<body data-meta-event="Lead" data-lp-lead>
<a class="skip-link" href="#main">Przejdź do treści</a>
<div class="top-banner">${esc(TOP_BANNER)}</div>
<header class="site-header lp-header">
  <div class="container">
    <a href="/silnik-sprzedazy-inwestycji/" class="logo" aria-label="LTTT MEDIA, wróć do oferty">
      <span class="logo-main">LTTT MEDIA</span>
      <span class="logo-sub">LEAD TO THE TOP</span>
    </a>
    <div class="lp-header-actions">
      <a href="tel:+48511205230" class="lp-header-phone">+48 511 205 230</a>
      <a href="/silnik-sprzedazy-inwestycji/" class="btn btn-primary">Wróć do oferty</a>
    </div>
  </div>
</header>
<main id="main">
  <section class="section--navy ty-hero">
    <div class="container ty-hero-inner">
      <span class="ty-check" aria-hidden="true">${icon("check")}</span>
      <span class="eyebrow eyebrow--light">Zgłoszenie wysłane</span>
      <h1>Dziękujemy, Twoje zgłoszenie dotarło</h1>
      <p class="ty-lead">Odezwiemy się w ciągu 24 godzin z propozycją terminu krótkiej rozmowy online. Jeśli wolisz porozmawiać od razu, zadzwoń: <a href="tel:+48511205230">+48${"\u00a0"}511${"\u00a0"}205${"\u00a0"}230</a>.</p>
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

  <section class="section section--bg">
    <div class="container">
      <div class="ty-contact">
        <picture>
          <source type="image/webp" srcset="${FOUNDER_IMG}-480.webp">
          <img class="ty-avatar" src="${FOUNDER_IMG}.jpg" width="800" height="1000" loading="lazy" decoding="async" alt="${esc(FOUNDER_ALT)}">
        </picture>
        <div class="ty-contact-text">
          <p class="ty-contact-title">Do usłyszenia!</p>
          <p class="ty-contact-sub">Wiktor Rataj, Founder &amp; Owner LTTT MEDIA. Masz pytanie przed rozmową? Napisz lub zadzwoń.</p>
        </div>
        <div class="ty-contact-actions">
          <a class="btn btn-primary" href="tel:+48511205230">${icon("phone")}+48 511 205 230</a>
          <a class="btn ty-btn-line" href="mailto:kontakt@ltttmedia.pl">${icon("mail")}kontakt@ltttmedia.pl</a>
        </div>
      </div>
      <p class="ty-back"><a href="/silnik-sprzedazy-inwestycji/#kalkulator">Policz zwrot dla swojej inwestycji w kalkulatorze →</a></p>
    </div>
  </section>
</main>
<footer class="site-footer">
  <div class="container">
    <span>© 2026 LTTT MEDIA | Lead To The Top Media Sp.&nbsp;z&nbsp;o.o.</span>
    <a href="/#polityka-prywatnosci" class="footer-link">Polityka prywatności</a>
    <a href="${FOUNDER_LINKEDIN}" class="footer-link" target="_blank" rel="noopener noreferrer">LinkedIn: Wiktor Rataj</a>
    <button type="button" class="footer-link" data-cookie-settings>Ustawienia cookies</button>
  </div>
</footer>
</body>
</html>
`;

fs.mkdirSync(path.join(root, "silnik-sprzedazy-inwestycji", "dziekujemy"), { recursive: true });
fs.writeFileSync(path.join(root, "silnik-sprzedazy-inwestycji", "index.html"), html);
fs.writeFileSync(path.join(root, "silnik-sprzedazy-inwestycji", "dziekujemy", "index.html"), thanks);
console.log("Wygenerowano /silnik-sprzedazy-inwestycji/ i /silnik-sprzedazy-inwestycji/dziekujemy/");
