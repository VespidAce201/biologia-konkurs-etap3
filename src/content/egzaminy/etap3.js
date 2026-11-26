/**
 * Egzaminy III etapu (wojewódzkiego) — lubelskie 2026/2027.
 * Format zgodny z regulaminem: 90 minut, 40 punktów, zadania zamknięte i otwarte,
 * zakres: wszystkie działy (I–VII), w tym treści poszerzone.
 */
(function () {
  'use strict';
  var register = window.App.content.register;

  function ids(lista) {
    return lista.split(/\s+/).filter(Boolean).map(function (x) { return 'p-' + x; });
  }

  var OPIS_SYMULACJI =
    'Pełna symulacja III etapu (wojewódzkiego) Konkursu Przedmiotowego z Biologii Lubelskiego Kuratora Oświaty: 40 punktów, 90 minut. Arkusz obejmuje cały zakres — działy I etapu, organizm człowieka, genetykę, ewolucję, ekologię oraz treści poszerzone — i zawiera zadania otwarte, w których po napisaniu odpowiedzi odsłaniasz klucz i oceniasz się według kryteriów.';

  register.egzamin({
    id: 'egz-etap3-symulacja-A',
    typ: 'konkursowy',
    tytul: 'Symulacja III etapu — arkusz A',
    opis: OPIS_SYMULACJI,
    limitCzasuMin: 90,
    maxPunkty: 40,
    pytaniaIds: ids(
      't113-13 t206-ptaki-14 ' +
      't302-08 t305-09 t306-06 t309-10 t311-09 t313-08 ' +
      't401-04 t403-11 t404-07 ' +
      't501-07 t502-04 ' +
      't604-08 t602-01 t606-07 ' +
      't701-08 t703-07 t704-03'
    ),
  });

  register.egzamin({
    id: 'egz-etap3-symulacja-B',
    typ: 'konkursowy',
    tytul: 'Symulacja III etapu — arkusz B',
    opis: OPIS_SYMULACJI,
    limitCzasuMin: 90,
    maxPunkty: 40,
    pytaniaIds: ids(
      't115-13 t204-paprociowe-13 ' +
      't303-11 t304-08 t307-11 t310-09 t312-08 t308-11 ' +
      't402-09 t404-11 t405-10 ' +
      't503-09 t501-06 ' +
      't603-06 t605-10 t601-07 ' +
      't702-06 t705-08'
    ),
  });

  register.egzamin({
    id: 'egz-etap3-symulacja-C',
    typ: 'konkursowy',
    tytul: 'Symulacja III etapu — arkusz C',
    opis: OPIS_SYMULACJI,
    limitCzasuMin: 90,
    maxPunkty: 40,
    pytaniaIds: ids(
      't206-ryby-15 t109-16 ' +
      't301-11 t303-12 t305-08 t311-06 t313-10 t310-11 ' +
      't401-12 t403-10 t402-10 t404-06 ' +
      't502-09 ' +
      't604-11 t602-07 t601-08 ' +
      't706-09 t707-07 t708-06 t701-11'
    ),
  });

  // ===== Sprawdziany działowe (próbne) =====
  register.egzamin({
    id: 'egz-etap3-dzial-3',
    typ: 'probny',
    tytul: 'Sprawdzian — Dział III: Organizm człowieka',
    opis: 'Zadania ze wszystkich układów narządów, skóry, narządów zmysłów i homeostazy (zakres II etapu, obowiązuje też na III).',
    limitCzasuMin: 45,
    maxPunkty: 26,
    pytaniaIds: ids('t301-04 t302-05 t303-05 t304-08 t305-04 t306-03 t307-04 t308-06 t309-04 t310-05 t311-07 t312-06 t313-06'),
  });

  register.egzamin({
    id: 'egz-etap3-dzial-4-5',
    typ: 'probny',
    tytul: 'Sprawdzian — Genetyka i ewolucja',
    opis: 'DNA, mitoza i mejoza, krzyżówki genetyczne, dziedziczenie płci i grup krwi, mutacje, dowody ewolucji, dobór naturalny, pochodzenie człowieka.',
    limitCzasuMin: 45,
    maxPunkty: 26,
    pytaniaIds: ids('t401-03 t401-08 t402-06 t402-08 t403-04 t403-09 t404-05 t404-12 t405-05 t501-02 t501-10 t502-05 t503-05'),
  });

  register.egzamin({
    id: 'egz-etap3-dzial-6',
    typ: 'probny',
    tytul: 'Sprawdzian — Ekologia i ochrona środowiska',
    opis: 'Ekosystem, zakres tolerancji, populacja, oddziaływania, sieci troficzne, zasoby, zmiany klimatu, różnorodność biologiczna i formy ochrony przyrody w Polsce.',
    limitCzasuMin: 40,
    maxPunkty: 24,
    pytaniaIds: ids('t601-03 t601-10 t602-02 t602-06 t603-01 t603-05 t604-02 t604-07 t605-03 t605-07 t606-01 t606-03'),
  });

  register.egzamin({
    id: 'egz-etap3-dzial-7',
    typ: 'probny',
    tytul: 'Sprawdzian — Treści poszerzone (tylko III etap)',
    opis: 'Białka i ich struktura, transport przez błony, ATP i oddychanie komórkowe, transkrypcja i translacja, mitochondria i chloroplasty, azotowe produkty przemiany materii, protisty, porosty, widłaki i skrzypy.',
    limitCzasuMin: 45,
    maxPunkty: 26,
    pytaniaIds: ids('t701-03 t701-05 t702-03 t702-08 t703-03 t703-10 t704-02 t704-04 t705-04 t706-02 t707-06 t708-02 t709-04'),
  });
})();
