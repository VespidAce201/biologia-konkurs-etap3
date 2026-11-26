(function () {
  'use strict';
  window.App.content.temat('t603', 'd6', {
    lekcja: {
      tytul: 'Oddziaływania między organizmami',
      wprowadzenie:
        'Organizmy w biocenozie wpływają na siebie nawzajem. Oddziaływania mogą zachodzić między osobnikami tego samego gatunku (wewnątrzgatunkowe) lub różnych gatunków (międzygatunkowe). Dzielimy je na antagonistyczne — gdy co najmniej jedna strona traci — i nieantagonistyczne — gdy żadna strona nie traci.',
      sekcje: [
        {
          naglowek: 'Oddziaływania antagonistyczne',
          diagramId: 'd-t603-tabela',
          akapity: [
            'Konkurencja — rywalizacja o te same, ograniczone zasoby (pokarm, światło, wodę, miejsce, partnerów). Traci każda ze stron. Konkurencja wewnątrzgatunkowa jest zwykle silniejsza niż międzygatunkowa, bo osobniki jednego gatunku mają identyczne wymagania. Konkurencja międzygatunkowa może prowadzić do wyparcia słabszego gatunku lub do zróżnicowania wymagań (np. różne pory żerowania).',
            'Drapieżnictwo — drapieżnik zabija i zjada ofiarę (wilk i sarna, sowa i mysz, biedronka i mszyce, rosiczka i owady). Drapieżniki ograniczają liczebność ofiar i eliminują osobniki słabe i chore. Roślinożerność to szczególna forma — zjadanie roślin (zwykle bez zabijania całej rośliny). Liczebność drapieżników i ofiar zmienia się cyklicznie: wzrost liczby ofiar → wzrost liczby drapieżników → spadek liczby ofiar → spadek liczby drapieżników.',
            'Pasożytnictwo — pasożyt żyje kosztem żywiciela, odżywiając się jego tkankami lub pokarmem, ale zwykle go nie zabija (przynajmniej nie od razu). Pasożyty zewnętrzne: kleszcz, wesz, pchła, komar; wewnętrzne: tasiemiec, glista, motylica; pasożyty roślin: jemioła (półpasożyt — sama prowadzi fotosyntezę), kanianka (pasożyt całkowity). Pasożyty mają przystosowania, np. narządy czepne, odporność na enzymy trawienne żywiciela, ogromną płodność, złożone cykle rozwojowe.',
          ],
        },
        {
          naglowek: 'Oddziaływania nieantagonistyczne',
          akapity: [
            'Mutualizm (symbioza) — obie strony odnoszą korzyść i często nie mogą bez siebie żyć: porosty (grzyb + glon lub sinica), mikoryza (grzyb + korzenie drzewa: grzyb dostarcza wody i soli mineralnych, roślina — cukrów), bakterie brodawkowe (wiążą azot) + rośliny bobowate, bakterie w przewodzie pokarmowym przeżuwaczy (trawienie celulozy), zapylanie kwiatów przez owady.',
            'Protokooperacja — obie strony korzystają, ale mogą żyć osobno: rak pustelnik i ukwiał, bąkojad i bawół (ptak zjada pasożyty ze skóry).',
            'Komensalizm — jedna strona korzysta, druga nie odnosi ani korzyści, ani szkody: hiena zjadająca resztki zdobyczy lwa, ptaki gnieżdżące się na drzewach, rośliny o owocach z haczykami rozsiewane na sierści zwierząt (np. łopian).',
          ],
        },
      ],
      pojecia: [
        { termin: 'Konkurencja', definicja: 'Rywalizacja osobników o te same ograniczone zasoby; obie strony tracą.' },
        { termin: 'Drapieżnictwo', definicja: 'Zabijanie i zjadanie ofiary przez drapieżnika.' },
        { termin: 'Pasożytnictwo', definicja: 'Życie kosztem żywiciela, bez natychmiastowego zabicia go.' },
        { termin: 'Mutualizm (symbioza)', definicja: 'Ścisłe współżycie dwóch gatunków, z którego oba odnoszą korzyść.' },
        { termin: 'Protokooperacja', definicja: 'Współpraca korzystna dla obu stron, ale nie niezbędna do życia.' },
        { termin: 'Komensalizm', definicja: 'Jedna strona korzysta, druga nie odnosi ani korzyści, ani szkody.' },
      ],
      zapamietajRoznice: [
        { a: 'Pasożytnictwo', b: 'Drapieżnictwo', roznica: 'Drapieżnik zabija ofiarę od razu i ją zjada. Pasożyt żyje kosztem żywiciela przez dłuższy czas, zwykle go nie zabijając.' },
        { a: 'Mutualizm', b: 'Protokooperacja', roznica: 'W mutualizmie partnerzy są od siebie zależni (często nie mogą żyć osobno). W protokooperacji współpraca jest korzystna, ale nie konieczna.' },
      ],
      uwazajNa: [
        'Konkurencja to oddziaływanie, w którym tracą OBIE strony.',
        'Jemioła jest półpasożytem — pobiera z drzewa wodę i sole mineralne, ale sama przeprowadza fotosyntezę.',
      ],
      musiszWiedziec: [
        'Antagonistyczne: konkurencja (−/−), drapieżnictwo (+/−), pasożytnictwo (+/−).',
        'Nieantagonistyczne: mutualizm (+/+), protokooperacja (+/+), komensalizm (+/0).',
      ],
    },
    diagramy: {
      'd-t603-tabela': function (k, s) {
        return s.tabela('Oddziaływania między organizmami ( + korzyść, − strata, 0 brak wpływu )', ['Oddziaływanie', 'Gatunek A', 'Gatunek B', 'Przykład'], [
          ['Konkurencja', '−', '−', 'sosna i brzoza (światło), lis i myszołów (myszy)'],
          ['Drapieżnictwo', '+ drapieżnik', '− ofiara', 'wilk i sarna, biedronka i mszyce'],
          ['Pasożytnictwo', '+ pasożyt', '− żywiciel', 'tasiemiec i człowiek, kleszcz i pies'],
          ['Mutualizm', '+', '+', 'porost (grzyb + glon), mikoryza'],
          ['Protokooperacja', '+', '+', 'rak pustelnik i ukwiał'],
          ['Komensalizm', '+', '0', 'hiena i lew (resztki zdobyczy)'],
        ], { szerokosci: [150, 110, 110, 270] });
      },
    },
    pytania: [
      { typ: 'matching', poziom: 'latwy', punkty: 2, tresc: 'Dopasuj przykład do rodzaju oddziaływania.', dopasowanie: { lewa: ['Kleszcz na psie', 'Grzyb i glon w porostach', 'Lis polujący na zające', 'Dwa świerki rosnące obok siebie'], prawa: ['Drapieżnictwo', 'Konkurencja', 'Pasożytnictwo', 'Mutualizm'], pary: [2, 3, 0, 1] }, wyjasnienie: 'Kleszcz — pasożyt; porost — mutualizm; lis — drapieżnik; świerki — konkurencja o światło, wodę, sole.' },
      { typ: 'single', poziom: 'latwy', tresc: 'W którym oddziaływaniu tracą obie strony?', opcje: ['Mutualizm', 'Komensalizm', 'Konkurencja', 'Drapieżnictwo'], poprawna: 2, wyjasnienie: 'W konkurencji obie strony zużywają energię i dzielą zasoby.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie tabeli wskaż oddziaływanie, w którym jeden gatunek korzysta, a drugi nie odnosi ani korzyści, ani straty.', diagramId: 'd-t603-tabela', opcje: ['Protokooperacja', 'Komensalizm', 'Pasożytnictwo', 'Konkurencja'], poprawna: 1, wyjasnienie: 'Komensalizm: + / 0.', umiejetnosci: ['diagram'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Mikoryza to przykład:', opcje: ['pasożytnictwa grzyba na drzewie', 'mutualizmu grzyba i korzeni rośliny', 'drapieżnictwa', 'komensalizmu'], poprawna: 1, wyjasnienie: 'Grzyb dostarcza roślinie wody i soli mineralnych, a otrzymuje od niej cukry.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz przystosowania do pasożytniczego trybu życia u tasiemca.', opcje: ['Haczyki i przyssawki', 'Ogromna liczba jaj', 'Odporność na enzymy trawienne żywiciela', 'Rozbudowany układ pokarmowy', 'Dobrze rozwinięte narządy zmysłów'], poprawna: [0, 1, 2], wyjasnienie: 'Tasiemiec nie ma układu pokarmowego (wchłania pokarm całą powierzchnią ciała), a narządy zmysłów ma uwstecznione.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'table', poziom: 'trudny', punkty: 2, tresc: 'Tabela przedstawia liczebność zajęcy (ofiara) i rysi (drapieżnik) na pewnym obszarze w kolejnych latach. Wybierz poprawny opis zależności.', tabela: { tytul: 'Liczebność zajęcy i rysi', kolumny: ['Rok', 'Zające (tys.)', 'Rysie (setki)'], wiersze: [['1', 30, 10], ['2', 70, 15], ['3', 90, 50], ['4', 40, 70], ['5', 20, 35], ['6', 35, 12]] }, opcje: ['Wzrost liczby drapieżników następuje z opóźnieniem po wzroście liczby ofiar, a potem obie liczebności spadają', 'Liczba rysi nie zależy od liczby zajęcy', 'Wzrost liczby zajęcy powoduje natychmiastowy spadek liczby rysi', 'Obie liczebności zmieniają się dokładnie w tych samych latach'], poprawna: 0, wyjasnienie: 'Zające osiągają maksimum w roku 3, rysie — w roku 4. Więcej ofiar → więcej pokarmu → (z opóźnieniem) więcej drapieżników → spadek liczby ofiar → spadek liczby drapieżników.', umiejetnosci: ['tabela', 'przyczynowo-skutkowe'] },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Konkurencja wewnątrzgatunkowa jest zwykle silniejsza niż międzygatunkowa.', poprawna: 0, wyjasnienie: 'Prawda — osobniki jednego gatunku mają identyczne wymagania, więc rywalizują o dokładnie te same zasoby.' },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Jemioła jest {{luka1}}, ponieważ pobiera od drzewa wodę z solami mineralnymi, ale sama przeprowadza {{luka2}}.', odpowiedziLuk: { luka1: ['półpasożytem'], luka2: ['fotosyntezę'] }, wyjasnienie: 'Jemioła ma zielone liście z chlorofilem — to półpasożyt.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Wyjaśnij, dlaczego drapieżniki są korzystne dla populacji ofiar, mimo że zabijają jej osobniki. Podaj dwa argumenty.', odpowiedzWzorcowa: '1) Drapieżniki chwytają najczęściej osobniki chore, stare i słabe — eliminują je z populacji, ograniczając szerzenie chorób i poprawiając kondycję populacji (działają jak dobór naturalny). 2) Ograniczają liczebność ofiar, nie dopuszczając do przegęszczenia i wyczerpania zasobów pokarmu — dzięki temu populacja ofiar nie załamuje się z głodu.', kryteria: ['Podano argument o eliminacji osobników chorych/słabych (selekcja, ograniczanie chorób)', 'Podano argument o regulacji liczebności i zapobieganiu przegęszczeniu/wyczerpaniu pokarmu'], wyjasnienie: 'Drapieżniki pełnią rolę „sanitariuszy” i regulatorów liczebności.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Bąkojad zjada pasożyty ze skóry bawołu, ale oba gatunki mogą żyć niezależnie. To przykład:', opcje: ['mutualizmu', 'protokooperacji', 'komensalizmu', 'pasożytnictwa'], poprawna: 1, wyjasnienie: 'Obie strony korzystają, ale współpraca nie jest niezbędna — protokooperacja.' },
    ],
    fiszki: [
      ['Oddziaływania antagonistyczne', 'Konkurencja, drapieżnictwo, pasożytnictwo (co najmniej jedna strona traci).'],
      ['Oddziaływania nieantagonistyczne', 'Mutualizm, protokooperacja, komensalizm.'],
      ['Konkurencja', '− / − : rywalizacja o te same zasoby.'],
      ['Drapieżnictwo', '+ / − : drapieżnik zabija i zjada ofiarę.'],
      ['Pasożytnictwo', '+ / − : pasożyt żyje kosztem żywiciela, zwykle go nie zabijając.'],
      ['Mutualizm', '+ / + : ścisła zależność, np. porost, mikoryza.'],
      ['Protokooperacja', '+ / + : współpraca nieobowiązkowa, np. rak pustelnik i ukwiał.'],
      ['Komensalizm', '+ / 0 : np. hiena i resztki zdobyczy lwa.'],
      ['Jemioła', 'Półpasożyt drzew — pobiera wodę i sole, ale prowadzi fotosyntezę.'],
      ['Cykl drapieżnik–ofiara', 'Wzrost ofiar → wzrost drapieżników (z opóźnieniem) → spadek ofiar → spadek drapieżników.'],
    ],
  });
})();
