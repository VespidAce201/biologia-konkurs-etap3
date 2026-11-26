# BioKonkurs III etap

Aplikacja do przygotowania ucznia szkoły podstawowej do **III etapu (wojewódzkiego) Konkursu Przedmiotowego z Biologii Lubelskiego Kuratora Oświaty**, rok szkolny 2026/2027. To osobna wersja aplikacji [BioKonkurs](https://vespidace201.github.io/biologia-konkurs/) z I etapu, zbudowana tak samo, z rozszerzoną treścią.

## Zakres materiału (wg regulaminu kuratorium)

Źródło: Kuratorium Oświaty w Lublinie, „Część II — zakres wymagań 2026-2027”, rozdział 9 „Konkurs biologiczny”.

- **III etap: 90 minut, 40 punktów**, zadania zamknięte i otwarte. Termin wg terminarza: **24 lutego 2027 r.** (sprawdź komunikaty kuratorium).
- Obowiązują treści I i II etapu oraz genetyka, ewolucja, ekologia i ochrona środowiska, a do tego **treści poszerzone** (ponad podstawę programową).
- Literatura: podręczniki SP, atlas WSiP „Biologia 5–6”, „Atlas anatomiczny. Tajemnice ciała” (Nowa Era), „Biologia Campbella” (treści poszerzone).

| Dział w aplikacji | Zakres | Tematy |
|---|---|---|
| I. Organizacja i chemizm życia | I etap | 17 |
| II. Różnorodność życia | I etap | 21 |
| III. Organizm człowieka | II etap (+ hierarchiczna budowa organizmu z treści poszerzonych) | 13 |
| IV. Genetyka | III etap | 5 |
| V. Ewolucja życia | III etap | 3 |
| VI. Ekologia i ochrona środowiska | III etap | 6 |
| VII. Treści poszerzone | tylko III etap | 9 |

## Co zawiera

- **73 lekcje** (37 z I etapu + 36 nowych): pojęcia, „Uważaj na…”, „Zapamiętaj różnicę”, schematy, pytania kontrolne.
- **Ok. 990 pytań** (406 nowych) w 11 typach — w tym nowy typ **zadanie otwarte z samooceną**: uczeń pisze odpowiedź, odsłania odpowiedź wzorcową i zaznacza spełnione kryteria, jak w kluczu konkursowym.
- **Ok. 780 fiszek** z systemem powtórek.
- **3 pełne symulacje III etapu** (arkusze A, B, C — 40 pkt / 90 min) i **4 sprawdziany działowe** (człowiek, genetyka i ewolucja, ekologia, treści poszerzone) + zestawy powtórkowe z I etapu.
- Odliczanie dni do III etapu na panelu głównym.
- Wszystko, co było w wersji na I etap: quizy, moduł doświadczeń, analiza danych, budowa → funkcja, statystyki, odznaki, ciemny motyw, praca offline.

## Jak uruchomić

**Lokalnie:** dwuklik na `uruchom.bat` (albo `powershell -ExecutionPolicy Bypass -File uruchom-serwer.ps1`). Aplikacja otworzy się pod adresem `http://localhost:8878` (port inny niż w wersji na I etap — obie mogą działać jednocześnie). Można też otworzyć `index.html` bezpośrednio w przeglądarce.

**Jako strona (po opublikowaniu na GitHub Pages):** `https://vespidace201.github.io/biologia-konkurs-etap3/` — działa na telefonie, można ją zainstalować jako aplikację (menu przeglądarki → „Zainstaluj aplikację” / „Dodaj do ekranu początkowego”).

## Współistnienie z aplikacją na I etap

Obie aplikacje mogą działać pod tym samym adresem `vespidace201.github.io`, dlatego ta wersja ma:

- osobny klucz zapisu postępu (`bio_konkurs_etap3_v1__` w `localStorage`) — postęp z I etapu się nie miesza,
- osobną pamięć offline (cache `biokonkurs-etap3-…`); service worker usuwa tylko własne stare cache,
- osobny identyfikator aplikacji PWA, nazwę „BioKonkurs III” i kolor motywu.

## Dla twórców treści

Nowe tematy (działy III–VII) mają format „jeden temat = jeden plik”: `src/content/dzialN/tXXX.js`, oparty na funkcji `App.content.temat(...)` z `src/content/pomocnicze.js`. Funkcja sama nadaje identyfikatory pytań i fiszek, rejestruje lekcję i diagramy. Gotowe szablony schematów: `schemat.przeplyw`, `schemat.karty`, `schemat.tabela`. Szczegóły: [`docs/DODAWANIE_TRESCI.md`](docs/DODAWANIE_TRESCI.md) i [`docs/ARCHITEKTURA.md`](docs/ARCHITEKTURA.md).

Zasady jak w wersji na I etap: zero AI i zewnętrznych API, zero instalacji (czysty HTML/CSS/JS), postęp zapisywany tylko lokalnie w przeglądarce.
