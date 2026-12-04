/* Pomiar zdarzeń na podstronie „Silnik Sprzedaży Inwestycji” (i jej stronie podziękowania).
   Skrypt tylko wysyła zdarzenia do dataLayer. Tagi (GA4, Meta, Google Ads) ustawia się w GTM
   i to GTM pilnuje zgód (Consent Mode z consent.js). Nie wysyłamy żadnych danych osobowych.

   Zdarzenia (nazwy = nazwy wyzwalaczy „Zdarzenie niestandardowe” w GTM):
   1. Lead                    – wejście na stronę podziękowania po wysłaniu formularza
                                (<body data-lp-lead>); localStorage blokuje duplikat przy
                                odświeżeniu lub powrocie na tę stronę w ciągu 30 minut.
   2. Contact                 – kliknięcie w link tel: albo mailto:
                                (contact_method: phone/email, contact_location: sekcja strony).
   3. Engaged_Visit           – raz na odsłonę: przewinięcie min. 50% strony
                                i min. 30 s aktywnego czasu na stronie (karta widoczna).
   4. Calculator_Interaction  – raz na odsłonę: pierwsza zmiana pola w kalkulatorze zwrotu
                                (calculator_field: które pole). */
(function () {
  var dl = (window.dataLayer = window.dataLayer || []);
  var PAGE = "silnik-sprzedazy-inwestycji";
  function push(obj) { obj.lp_page = PAGE; dl.push(obj); }

  // ----- 1. Lead -----
  if (document.body && document.body.hasAttribute("data-lp-lead")) {
    var KEY = "lttt_lead_silnik_ts", WINDOW_MS = 30 * 60 * 1000, now = Date.now(), last = 0;
    try { last = parseInt(localStorage.getItem(KEY), 10) || 0; } catch (e) {}
    if (!last || now - last > WINDOW_MS) {
      try { localStorage.setItem(KEY, String(now)); } catch (e) {}
      push({ event: "Lead", lead_source: PAGE, form_name: "Silnik Sprzedaży Inwestycji" });
    }
  }

  // ----- 2. Contact -----
  function sectionOf(el) {
    if (el.closest("header")) return "header";
    if (el.closest("footer")) return "footer";
    var s = el.closest("section[id]");
    return s ? s.id : "inne";
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
    if (!a) return;
    var phone = a.getAttribute("href").indexOf("tel:") === 0;
    push({ event: "Contact", contact_method: phone ? "phone" : "email", contact_location: sectionOf(a) });
  }, true);

  // ----- 3. Engaged_Visit -----
  var ENGAGED_SCROLL = 0.5, ENGAGED_MS = 30000;
  // Na stronie podziękowania nie liczymy (to nie jest wizyta na ofercie).
  var engagedSent = !!(document.body && document.body.hasAttribute("data-lp-lead")), scrolledEnough = false, activeMs = 0, since = document.hidden ? null : Date.now(), timer = null;
  function elapsed() { return activeMs + (since ? Date.now() - since : 0); }
  function checkEngaged() {
    if (engagedSent || !scrolledEnough || elapsed() < ENGAGED_MS) return;
    engagedSent = true;
    window.removeEventListener("scroll", onScroll);
    if (timer) clearTimeout(timer);
    push({ event: "Engaged_Visit", engaged_seconds: Math.round(elapsed() / 1000), scroll_threshold: 50 });
  }
  function schedule() {
    if (timer) clearTimeout(timer);
    if (!engagedSent && since) timer = setTimeout(checkEngaged, Math.max(0, ENGAGED_MS - elapsed()) + 50);
  }
  function onScroll() {
    var doc = document.documentElement;
    var depth = (window.scrollY + window.innerHeight) / Math.max(1, doc.scrollHeight);
    if (depth >= ENGAGED_SCROLL) { scrolledEnough = true; checkEngaged(); }
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { if (since) { activeMs += Date.now() - since; since = null; } if (timer) clearTimeout(timer); }
    else { since = Date.now(); schedule(); }
  });
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  schedule();

  // ----- 4. Calculator_Interaction -----
  var calc = document.getElementById("roiForm");
  if (calc) {
    var calcSent = false;
    var onCalc = function (e) {
      if (calcSent || !e.target || !e.target.id) return;
      calcSent = true;
      push({ event: "Calculator_Interaction", calculator_field: e.target.id });
    };
    calc.addEventListener("input", onCalc);
    calc.addEventListener("change", onCalc);
  }
})();
