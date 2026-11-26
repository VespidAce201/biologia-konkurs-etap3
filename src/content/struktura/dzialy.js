(function () {
  'use strict';
  var register = window.App.content.register;

  register.dzial({
    id: 'd1',
    kod: 'I',
    nazwa: 'Organizacja i chemizm życia',
    opis: 'Budowa chemiczna organizmów, budowa i funkcjonowanie komórki, tkanki, podstawowe procesy życiowe.',
    kolor: 'var(--dzial-1)',
    ikona: 'dna',
    kolejnosc: 1,
  });

  register.dzial({
    id: 'd2',
    kod: 'II',
    nazwa: 'Różnorodność życia',
    opis: 'Klasyfikacja organizmów, wirusy, bakterie, rośliny, grzyby oraz świat zwierząt — bezkręgowców i kręgowców.',
    kolor: 'var(--dzial-2-klasyfikacja)',
    ikona: 'tree',
    kolejnosc: 2,
  });
})();

(function () {
  'use strict';
  var register = window.App.content.register;

  // ===== Działy dochodzące na II i III etapie (lubelskie 2026/2027) =====
  register.dzial({
    id: 'd3',
    kod: 'III',
    nazwa: 'Organizm człowieka',
    opis: 'Hierarchiczna budowa organizmu, skóra, wszystkie układy narządów, narządy zmysłów, rozmnażanie i rozwój oraz homeostaza (zakres II etapu, obowiązuje też na III).',
    kolor: 'var(--dzial-3)',
    ikona: 'heart',
    kolejnosc: 3,
  });

  register.dzial({
    id: 'd4',
    kod: 'IV',
    nazwa: 'Genetyka',
    opis: 'DNA i replikacja, chromosomy, mitoza i mejoza, dziedziczenie jednogenowe, dziedziczenie płci i grup krwi, mutacje, nowotwory i choroby genetyczne.',
    kolor: 'var(--dzial-4)',
    ikona: 'dna',
    kolejnosc: 4,
  });

  register.dzial({
    id: 'd5',
    kod: 'V',
    nazwa: 'Ewolucja życia',
    opis: 'Istota ewolucji i źródła wiedzy o jej przebiegu, dobór naturalny i sztuczny, człowiek a małpy człekokształtne.',
    kolor: 'var(--dzial-5)',
    ikona: 'layers',
    kolejnosc: 5,
  });

  register.dzial({
    id: 'd6',
    kod: 'VI',
    nazwa: 'Ekologia i ochrona środowiska',
    opis: 'Ekosystem, populacja, oddziaływania między organizmami, sieci troficzne, zasoby przyrody, zrównoważony rozwój, różnorodność biologiczna i formy ochrony przyrody w Polsce.',
    kolor: 'var(--dzial-6)',
    ikona: 'leaf',
    kolejnosc: 6,
  });

  register.dzial({
    id: 'd7',
    kod: 'VII',
    nazwa: 'Treści poszerzone (tylko III etap)',
    opis: 'Zagadnienia ponad podstawę programową wymagane na etapie wojewódzkim: białka, transport przez błony, ATP, oddychanie komórkowe, transkrypcja i translacja, mitochondria i chloroplasty, azotowe produkty przemiany materii, protisty, porosty, widłaki i skrzypy.',
    kolor: 'var(--dzial-7)',
    ikona: 'star',
    kolejnosc: 7,
  });
})();
