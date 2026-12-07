# Handoff: Seller Access (biura) — nowa strona

Generator: `node scripts/build-seller-access-page.js` → paczka w `../seller-access-dist` (albo `OUT=/sciezka`).
Paczka jest samodzielna (index.html, dziekujemy/, seller-access.css + kopie style.css, consent.js, lp-tracking.js, favicony, zdjęcie) i jest wgrywana na hosting subdomeny seller-access.ltttmedia.pl, NIE do tego repo.

## Ustalona oferta (7.12.2026)
- Wariant A (marka lokalna): 2 240 zł netto/mies. — do 4 postów/mies. + kampania zasięgowa, bez prowadzenia social mediów, materiały do rolek dostarcza biuro.
- Wariant B (marka + leady + proces): 4 890 zł netto/mies. — A + Meta/Google Ads pozyskujące sprzedających + auto e-mail/SMS + droga klienta w CRM.
- Budżet reklamowy rozliczany osobno (nie opisywać go jako netto).
- Umowa min. 6 mies., rezygnacja po 3 mies. z 2-tyg. wypowiedzeniem.
- Promocja do 31.12.2026: 12 mies. z planem na 2027, rabat 10% (A 2 016 zł, B 4 401 zł/mies.).
- ICP: biura 6–20+ osób, właściciel decyduje; kwalifikacja + bezpłatna analiza („Bezpłatny plan wzrostu biura” — nazwa robocza).

## Do zrobienia
1. Utworzyć w CRM formularz kwalifikujący (pola: imię i nazwisko, telefon, e-mail, biuro+miasto, wielkość zespołu, liczba agentów, oferty/mies., obecne pozyskiwanie, CRM, decydent, wariant), redirect na /dziekujemy/. ID wpisać w `CRM_FORM_ID`.
2. Zdecydować: opłata startowa dla wariantu B; finalna nazwa analizy.
3. Sprawdzić gwarancję w FAQ (obecnie: brak obietnicy liczby umów).
4. Zdecydować, co z /uslugi/zarzadzanie-najmem-leady/ i podstronami usług.
5. W materiałach klienckich: „nasz CRM”, nie „GHL”; podpis „Wiktor Rataj, Founder & Owner”.
