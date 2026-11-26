(function () {
  'use strict';
  var register = window.App.content.register;

  // ===== DZIAŁ I: Organizacja i chemizm życia =====
  var d1 = [
    ['t101', 'Poziomy organizacji życia'],
    ['t102', 'Związki nieorganiczne: woda i sole mineralne'],
    ['t103', 'Białka'],
    ['t104', 'Węglowodany (cukry)'],
    ['t105', 'Tłuszcze (lipidy)'],
    ['t106', 'Kwasy nukleinowe'],
    ['t107', 'Budowa komórki: prokariotyczna i eukariotyczna'],
    ['t108', 'Organelle komórkowe i ich funkcje'],
    ['t109', 'Błona komórkowa i transport przez błony'],
    ['t110', 'Tkanki — wprowadzenie'],
    ['t111', 'Metabolizm i enzymy'],
    ['t112', 'Odżywianie się organizmów'],
    ['t113', 'Fotosynteza'],
    ['t114', 'Oddychanie komórkowe'],
    ['t115', 'Rozmnażanie się organizmów'],
    ['t116', 'Wzrost i rozwój organizmów'],
    ['t117', 'Reagowanie na bodźce i homeostaza'],
  ];
  d1.forEach(function (row, idx) {
    register.temat({ id: row[0], dzialId: 'd1', nazwa: row[1], kolejnosc: idx + 1 });
  });

  // ===== DZIAŁ II: Różnorodność życia =====
  register.temat({ id: 't201', dzialId: 'd2', nazwa: 'Klasyfikacja organizmów', kolejnosc: 1 });
  register.temat({ id: 't202', dzialId: 'd2', nazwa: 'Wirusy — bezkomórkowe formy materii', kolejnosc: 2 });
  register.temat({ id: 't203', dzialId: 'd2', nazwa: 'Bakterie — organizmy jednokomórkowe', kolejnosc: 3 });

  register.temat({ id: 't204', dzialId: 'd2', nazwa: 'Różnorodność i jedność roślin', kolejnosc: 4 });
  var rosliny = [
    ['t204-tkanki', 'Tkanki roślinne'],
    ['t204-mchy', 'Mchy'],
    ['t204-paprociowe', 'Paprociowe'],
    ['t204-nagonasienne', 'Rośliny nagonasienne'],
    ['t204-okrytonasienne', 'Rośliny okrytonasienne'],
  ];
  rosliny.forEach(function (row, idx) {
    register.temat({ id: row[0], dzialId: 'd2', rodzic: 't204', nazwa: row[1], kolejnosc: idx + 1 });
  });

  register.temat({ id: 't205', dzialId: 'd2', nazwa: 'Grzyby — organizmy cudzożywne', kolejnosc: 5 });

  register.temat({ id: 't206', dzialId: 'd2', nazwa: 'Różnorodność i jedność świata zwierząt', kolejnosc: 6 });
  var zwierzeta = [
    ['t206-tkanki', 'Tkanki zwierzęce na przykładzie człowieka', 'Ogólne'],
    ['t206-plazince', 'Płazińce', 'Bezkręgowce'],
    ['t206-nicienie', 'Nicienie', 'Bezkręgowce'],
    ['t206-pierscienice', 'Pierścienice', 'Bezkręgowce'],
    ['t206-stawonogi', 'Stawonogi', 'Bezkręgowce'],
    ['t206-mieczaki', 'Mięczaki', 'Bezkręgowce'],
    ['t206-ryby', 'Ryby', 'Kręgowce'],
    ['t206-plazy', 'Płazy', 'Kręgowce'],
    ['t206-gady', 'Gady', 'Kręgowce'],
    ['t206-ptaki', 'Ptaki', 'Kręgowce'],
    ['t206-ssaki', 'Ssaki', 'Kręgowce'],
  ];
  zwierzeta.forEach(function (row, idx) {
    register.temat({ id: row[0], dzialId: 'd2', rodzic: 't206', nazwa: row[1], grupa: row[2], kolejnosc: idx + 1 });
  });
})();

(function () {
  'use strict';
  var register = window.App.content.register;
  var nowe = {
    d3: [
      ['t301', 'Hierarchiczna budowa organizmu człowieka'],
      ['t302', 'Skóra'],
      ['t303', 'Układ ruchu'],
      ['t304', 'Układ pokarmowy i odżywianie się'],
      ['t305', 'Układ krążenia'],
      ['t306', 'Układ odpornościowy'],
      ['t307', 'Układ oddechowy'],
      ['t308', 'Układ moczowy i wydalanie'],
      ['t309', 'Układ nerwowy'],
      ['t310', 'Narządy zmysłów'],
      ['t311', 'Układ dokrewny'],
      ['t312', 'Rozmnażanie i rozwój człowieka'],
      ['t313', 'Homeostaza'],
    ],
    d4: [
      ['t401', 'DNA — budowa, rola i replikacja'],
      ['t402', 'Chromosomy, mitoza i mejoza'],
      ['t403', 'Dziedziczenie jednogenowe'],
      ['t404', 'Dziedziczenie płci, cech sprzężonych z płcią i grup krwi'],
      ['t405', 'Mutacje, nowotwory i choroby genetyczne'],
    ],
    d5: [
      ['t501', 'Istota ewolucji i źródła wiedzy o jej przebiegu'],
      ['t502', 'Dobór naturalny i sztuczny'],
      ['t503', 'Człowiek a małpy człekokształtne'],
    ],
    d6: [
      ['t601', 'Ekosystem i zakres tolerancji'],
      ['t602', 'Populacja i jej cechy'],
      ['t603', 'Oddziaływania między organizmami'],
      ['t604', 'Struktura troficzna ekosystemu'],
      ['t605', 'Zasoby przyrody, zrównoważony rozwój i zagrożenia środowiska'],
      ['t606', 'Różnorodność biologiczna i formy ochrony przyrody'],
    ],
    d7: [
      ['t701', 'Aminokwasy i białka — struktura i funkcje'],
      ['t702', 'Transport substancji przez błony'],
      ['t703', 'ATP i etapy oddychania komórkowego'],
      ['t704', 'Transkrypcja i translacja'],
      ['t705', 'Mitochondria i chloroplasty — współpraca i półautonomiczność'],
      ['t706', 'Azotowe produkty przemiany materii'],
      ['t707', 'Protisty'],
      ['t708', 'Porosty — organizmy wskaźnikowe'],
      ['t709', 'Widłakowe i skrzypowe'],
    ],
  };
  Object.keys(nowe).forEach(function (dzialId) {
    nowe[dzialId].forEach(function (row, idx) {
      register.temat({ id: row[0], dzialId: dzialId, nazwa: row[1], kolejnosc: idx + 1 });
    });
  });
})();
