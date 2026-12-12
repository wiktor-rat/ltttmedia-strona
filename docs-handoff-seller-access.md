# Seller Access – handoff i TODO

Strona: `seller-access.ltttmedia.pl`  
Generator: `scripts/build-seller-access-page.js`  
Wygenerowane pliki: `seller-access-dist/index.html` + `seller-access-dist/dziekujemy/index.html`

---

## Jak uruchomić generator

```bash
cd ltttmedia-strona
node scripts/build-seller-access-page.js
```

Wynikowe pliki lądują w `seller-access-dist/`. Żeby opublikować, skopiuj zawartość folderu na branch Pages.

Własny katalog wyjściowy:

```bash
OUT=../lttt-media-kwalifikacja node scripts/build-seller-access-page.js
```

---

## TODO – przed publikacją

### Treść i dane

- [ ] **Rabat – zasady:** w `PROMO_TERMS_RABAT` użyto wariantu bezpiecznego: proporcjonalne rozliczenie. Wiktor – potwierdź, czy rabat przepada w całości, czy jest proporcjonalny. Stałą zmień na górze generatora (`PROMO_TERMS_RABAT`).
- [ ] **Wyniki / case study:** sekcja `#wyniki` jest ukryta (`hidden`). Uzupełnij 3 case study (biuro, miasto, czas współpracy, wynik, budżet) i usuń atrybut `hidden`.
- [ ] **Zdjęcie Wiktora:** używane z `/silnik-sprzedazy-inwestycji/img/wiktor-rataj-lp.jpg`. Sprawdź, czy to właściwe zdjęcie do Seller Access, lub podmień ścieżkę na inna.
- [ ] **Polityka prywatności i regulamin:** `URL_PRIVACY` i `URL_TERMS` wskazują na `ltttmedia.pl/polityka-prywatnosci/` i `ltttmedia.pl/regulamin/`. Sprawdź, czy te URL-e istnieją i są aktualne.
- [ ] **OG Image:** meta `og:image` wskazuje `${SITE}/og-image.jpg` – plik nie istnieje. Przygotuj grafikę 1200×630 i wgraj.
- [ ] **YT linki:** sprawdź, czy ID `Zzghsi8MwtU` i `XNaKz0Yq-ak` to poprawne filmy klientów Seller Access (lub podmień na właściwe).
- [ ] **Promocja do 31.12.2026:** jeśli data minie, zaktualizuj `PROMO_END_ISO` i `PROMO_LABEL` lub usuń pasek promocyjny.
- [ ] **Budżet reklamowy `BUDGET_MIN`:** aktualnie `3 000 zł`. Zweryfikuj, czy to minimalna kwota, którą biuro płaci do Meta.

### Tracking i techniczne

- [ ] **lp-tracking.js:** plik ma hardcoded `PAGE = "silnik-sprzedazy-inwestycji"`. Zdarzenia trackerskie (Lead, Contact itp.) będą tagować `lp_page = "silnik-sprzedazy-inwestycji"` zamiast `"seller-access"`. Rozważ stworzenie osobnego pliku `lp-tracking-seller-access.js` z poprawną wartością `PAGE`.
- [ ] **Formularz – GHL workflow:** webhook `HJaAULX506NzToupyZE2` jest aktywny. Sprawdź, czy workflow w GHL poprawnie mapuje pola: `imie`, `tel`, `email`, `biuro`, `agenci`, `wariant`, `source`, `timestamp`.
- [ ] **Przekierowanie `/dziekujemy/`:** upewnij się, że strona istnieje na produkcji (jest generowana w `dziekujemy/index.html`).

---

## Pytania kwalifikacyjne (usunięte z formularza, zostawione tutaj)

Poniższe pytania były w poprzedniej wersji formularza. Przeniesione do wewnętrznego procesu kwalifikacyjnego (rozmowa telefoniczna lub e-mail follow-up po zgłoszeniu):

| Pytanie | Pole w GHL |
|---|---|
| Ile ofert posiada biuro w portfelu? | `oferty` |
| Jakiego CRM używa biuro? | `crm` |
| Skąd biuro pozyskuje klientów teraz? | `pozyskiwanie` |
| Czy rozmawiam z decydentem? | `decydent` |

---

## Dane potrzebne do case study (`#wyniki`)

Dla każdego z 3 case study przygotuj:

1. Nazwa biura (lub skrót, jeśli biuro nie chce pełnej nazwy) + miasto
2. Wariant A czy B?
3. Czas trwania współpracy (w miesiącach)
4. Budżet reklamowy miesięcznie (brutto, bez słowa "brutto")
5. Liczba zapytań/leadów miesięcznie (średnio)
6. Liczba podpisanych umów na wyłączność w tym czasie
7. Opcjonalnie: krótki cytat z biura (1–2 zdania)

Dane wpisz w sekcję `hidden` w generatorze (`buildMain()`) i usuń atrybut `hidden` z sekcji.

---

## Struktura plików

```
ltttmedia-strona/
  scripts/
    build-seller-access-page.js   ← edytuj ten plik
  seller-access-dist/             ← generowane pliki, nie edytuj ręcznie
    index.html
    dziekujemy/
      index.html
```

---

## Stałe do szybkiej edycji (top generatora)

| Stała | Opis | Gdzie używana |
|---|---|---|
| `FREE_NAME` | Nazwa bezpłatnej analizy | wszędzie: nav, hero, proces, form, dziekujemy |
| `PRICE_A_NET` / `PRICE_B_NET` | Ceny netto | cennik, promo box, tabela |
| `PRICE_A_PROMO` / `PRICE_B_PROMO` | Ceny po rabacie 10% | hero strip, promo box |
| `PROMO_END_ISO` / `PROMO_LABEL` | Data końca promocji | topbar, countdown, warunki |
| `PROMO_TERMS_RABAT` | Klauzula rabatu | cennik, FAQ |
| `BUDGET_MIN` | Min. budżet reklamowy | cennik, FAQ, forma |
| `WEBHOOK` | URL webhooka GHL | formularz |
| `URL_PRIVACY` / `URL_TERMS` | RODO linki | footer, formularz |
| `WIKTOR_PHOTO_JPG` / `...WEBP` | Zdjęcie Wiktora | sekcja "Kto za tym stoi" |
