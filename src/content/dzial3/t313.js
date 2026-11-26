(function () {
  'use strict';
  window.App.content.temat('t313', 'd3', {
    lekcja: {
      tytul: 'Homeostaza — współpraca układów',
      wprowadzenie:
        'Homeostaza to zdolność organizmu do utrzymywania względnie stałych warunków środowiska wewnętrznego (temperatury ciała, stężenia glukozy, ilości wody i soli, pH krwi, ciśnienia krwi, stężenia gazów oddechowych), mimo zmian w otoczeniu i w samym organizmie. Jest możliwa dzięki współpracy wszystkich układów, koordynowanej przez układ nerwowy i dokrewny. Na etapie wojewódzkim zadania często wymagają powiązania kilku układów naraz.',
      sekcje: [
        {
          naglowek: 'Schemat regulacji',
          diagramId: 'd-t313-regulacja',
          akapity: [
            'Każdy mechanizm homeostatyczny ma podobne elementy: receptor wykrywa zmianę parametru (np. wzrost temperatury), ośrodek regulacyjny (np. podwzgórze) porównuje ją z wartością prawidłową i wysyła sygnał (nerwowy lub hormonalny) do efektora (mięśnia, gruczołu), który przywraca parametr do normy. Większość takich mechanizmów działa na zasadzie sprzężenia zwrotnego ujemnego — reakcja przeciwdziała zmianie, która ją wywołała.',
          ],
        },
        {
          naglowek: 'Przykłady regulacji',
          diagramId: 'd-t313-przyklady',
          akapity: [
            'Temperatura ciała (ok. 36,6°C): ośrodek termoregulacji w podwzgórzu. Przy przegrzaniu — rozszerzenie naczyń skóry i pocenie się; przy wychłodzeniu — zwężenie naczyń, drżenie mięśni, wzrost przemiany materii.',
            'Stężenie glukozy: insulina i glukagon z trzustki, magazyn glikogenu w wątrobie. Gospodarka wodna: podwzgórze wykrywa stężenie osocza, ADH z przysadki zwiększa wchłanianie wody w nerkach, pojawia się uczucie pragnienia. Stężenie CO₂: ośrodek oddechowy w rdzeniu przedłużonym zwiększa częstość i głębokość oddechów, gdy CO₂ rośnie. Ciśnienie krwi i praca serca: regulowane przez układ autonomiczny i hormony (adrenalina).',
          ],
        },
        {
          naglowek: 'Zaburzenia homeostazy',
          akapity: [
            'Gdy mechanizmy regulacyjne zawodzą lub zmiana jest zbyt silna, pojawia się choroba: odwodnienie, udar cieplny, hipotermia (wychłodzenie), cukrzyca, niewydolność nerek, nadciśnienie. Gorączka jest szczególnym przypadkiem — to „przestawienie” ośrodka termoregulacji na wyższą temperaturę w odpowiedzi na zakażenie, co utrudnia namnażanie drobnoustrojów.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Homeostaza', definicja: 'Utrzymywanie względnie stałych parametrów środowiska wewnętrznego organizmu.' },
        { termin: 'Środowisko wewnętrzne', definicja: 'Płyny ustrojowe otaczające komórki: płyn tkankowy, osocze krwi, limfa.' },
        { termin: 'Efektor', definicja: 'Narząd wykonawczy (mięsień lub gruczoł) realizujący reakcję organizmu.' },
        { termin: 'Termoregulacja', definicja: 'Regulacja temperatury ciała przez zmianę wytwarzania i oddawania ciepła; ośrodek w podwzgórzu.' },
        { termin: 'Hipotermia', definicja: 'Niebezpieczne obniżenie temperatury ciała poniżej ok. 35°C.' },
      ],
      zapamietajRoznice: [
        { a: 'Sprzężenie zwrotne ujemne', b: 'Sprzężenie zwrotne dodatnie', roznica: 'Ujemne przeciwdziała zmianie i przywraca stan równowagi (podstawa homeostazy). Dodatnie nasila zmianę aż do zakończenia procesu (np. skurcze porodowe, krzepnięcie krwi).' },
      ],
      uwazajNa: [
        'Homeostaza nie oznacza, że parametry są idealnie stałe — wahają się w wąskim zakresie wokół wartości prawidłowej.',
        'Ośrodek termoregulacji, pragnienia i głodu jest w podwzgórzu, ośrodek oddechowy — w rdzeniu przedłużonym.',
      ],
      musiszWiedziec: [
        'Elementy regulacji: receptor → ośrodek → efektor; najczęściej sprzężenie zwrotne ujemne.',
        'W utrzymaniu homeostazy współpracują wszystkie układy, a koordynują je układy nerwowy i dokrewny.',
      ],
    },
    diagramy: {
      'd-t313-regulacja': function (k, s) {
        return s.przeplyw('Ogólny schemat regulacji homeostatycznej', [
          ['Zmiana parametru', 'np. wzrost temperatury ciała'],
          ['Receptor', 'wykrywa zmianę'],
          ['Ośrodek regulacyjny', 'np. podwzgórze'],
          ['Efektor', 'np. gruczoły potowe, naczynia skóry'],
          ['Powrót do normy', 'sprzężenie zwrotne ujemne'],
        ], { naKolumny: 5 });
      },
      'd-t313-przyklady': function (k, s) {
        return s.tabela('Przykłady mechanizmów homeostazy', ['Parametr', 'Ośrodek / gruczoł', 'Główne efektory i reakcje'], [
          ['Temperatura ciała', 'podwzgórze', 'skóra (naczynia, pot), mięśnie (drżenie)'],
          ['Stężenie glukozy', 'trzustka (insulina, glukagon)', 'wątroba (glikogen), komórki ciała'],
          ['Ilość wody', 'podwzgórze → przysadka (ADH)', 'nerki (wchłanianie wody), pragnienie'],
          ['Stężenie CO₂ we krwi', 'rdzeń przedłużony', 'mięśnie oddechowe (szybszy oddech)'],
          ['Stężenie wapnia', 'przytarczyce (parathormon)', 'kości, nerki, jelito'],
        ], { szerokosci: [160, 220, 260] });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Homeostaza to:', opcje: ['przemiana pokarmu w energię', 'utrzymywanie względnie stałych warunków środowiska wewnętrznego', 'wydalanie mocznika', 'podział komórki'], poprawna: 1, wyjasnienie: 'Homeostaza — stałość parametrów środowiska wewnętrznego (temperatura, glukoza, woda, pH).' },
      { typ: 'ordering', poziom: 'sredni', punkty: 2, tresc: 'Uporządkuj elementy mechanizmu regulacji temperatury ciała przy przegrzaniu.', elementy: ['Wzrost temperatury ciała', 'Receptory ciepła wykrywają zmianę', 'Podwzgórze wysyła sygnał', 'Rozszerzenie naczyń skóry i pocenie się', 'Spadek temperatury do normy'], wyjasnienie: 'Zmiana → receptor → ośrodek → efektor → przywrócenie normy (sprzężenie zwrotne ujemne).' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj parametr do ośrodka/gruczołu, który go reguluje.', dopasowanie: { lewa: ['Temperatura ciała', 'Stężenie glukozy', 'Stężenie CO₂', 'Ilość wody w organizmie'], prawa: ['Rdzeń przedłużony', 'Trzustka', 'Podwzgórze i przysadka (ADH)', 'Podwzgórze (termoregulacja)'], pary: [3, 1, 0, 2] }, wyjasnienie: 'Temperatura — podwzgórze; glukoza — trzustka; CO₂ — ośrodek oddechowy w rdzeniu przedłużonym; woda — podwzgórze i ADH z przysadki.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Większość mechanizmów homeostazy działa na zasadzie sprzężenia zwrotnego ujemnego.', poprawna: 0, wyjasnienie: 'Prawda — reakcja organizmu przeciwdziała zmianie i przywraca stan równowagi.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie tabeli wskaż efektor odpowiadający za regulację ilości wody w organizmie.', diagramId: 'd-t313-przyklady', opcje: ['Wątroba', 'Nerki', 'Mięśnie oddechowe', 'Kości'], poprawna: 1, wyjasnienie: 'Pod wpływem ADH nerki zwiększają wchłanianie zwrotne wody.', umiejetnosci: ['diagram'] },
      { typ: 'multiple', poziom: 'trudny', punkty: 2, tresc: 'Uczeń biegnie w upalny dzień. Zaznacz wszystkie zmiany, które wtedy zachodzą w jego organizmie.', opcje: ['Przyspieszenie oddechu', 'Rozszerzenie naczyń krwionośnych skóry', 'Zwiększone wydzielanie ADH (przy utracie wody z potem)', 'Zwiększone wydzielanie moczu', 'Przyspieszenie pracy serca'], poprawna: [0, 1, 2, 4], wyjasnienie: 'Wysiłek przyspiesza oddech i pracę serca, upał rozszerza naczynia skóry, a utrata wody z potem zwiększa wydzielanie ADH — moczu jest MNIEJ.', umiejetnosci: ['przyczynowo-skutkowe', 'analiza'] },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Który przykład ilustruje sprzężenie zwrotne DODATNIE?', opcje: ['Obniżenie poziomu glukozy przez insulinę po posiłku', 'Coraz silniejsze skurcze macicy podczas porodu', 'Pocenie się w upale', 'Zwiększenie częstości oddechów przy wzroście CO₂'], poprawna: 1, wyjasnienie: 'Podczas porodu skurcze pobudzają wydzielanie hormonu (oksytocyny), który nasila skurcze — zmiana się wzmacnia aż do zakończenia porodu.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 3, tresc: 'Opisz, jak układy oddechowy, krwionośny, nerwowy i dokrewny współpracują w utrzymaniu homeostazy podczas nagłego stresu (np. ucieczki przed psem).', odpowiedzWzorcowa: 'Układ nerwowy (część współczulna) natychmiast odbiera zagrożenie i pobudza narządy oraz rdzeń nadnerczy do wydzielania adrenaliny (układ dokrewny). Adrenalina i pobudzenie współczulne przyspieszają pracę serca i podnoszą ciśnienie (układ krwionośny), zwiększają poziom glukozy we krwi i rozszerzają oskrzela; oddech staje się szybszy i głębszy (układ oddechowy). Dzięki temu do mięśni trafia więcej tlenu i glukozy, a CO₂ jest szybciej usuwany — organizm może wykonać wysiłek przy zachowaniu stałości środowiska wewnętrznego.', kryteria: ['Opisano rolę układu nerwowego (współczulnego) i dokrewnego (adrenalina)', 'Opisano zmiany w układzie krwionośnym (szybsze tętno) i oddechowym (szybszy oddech)', 'Wskazano cel: więcej O₂ i glukozy dla mięśni, usuwanie CO₂'], wyjasnienie: 'Zadanie integrujące kilka układów — taki typ pojawia się w arkuszach wojewódzkich.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Gdzie znajduje się ośrodek termoregulacji?', opcje: ['W móżdżku', 'W podwzgórzu', 'W rdzeniu kręgowym', 'W tarczycy'], poprawna: 1, wyjasnienie: 'Ośrodek termoregulacji leży w podwzgórzu (międzymózgowie).' },
      { typ: 'table', poziom: 'trudny', punkty: 2, tresc: 'Tabela pokazuje dobową objętość moczu u tej samej osoby w różnych warunkach. W którym dniu wydzielanie ADH było najwyższe?', tabela: { tytul: 'Objętość moczu w ciągu doby', kolumny: ['Dzień', 'Warunki', 'Objętość moczu (l)'], wiersze: [['1', 'chłodno, wypito 3 l wody', '2,6'], ['2', 'umiarkowanie, wypito 2 l', '1,5'], ['3', 'upał, wysiłek, wypito 1,5 l', '0,6'], ['4', 'chłodno, wypito 2 l', '1,7']] }, opcje: ['Dzień 1', 'Dzień 2', 'Dzień 3', 'Dzień 4'], poprawna: 2, wyjasnienie: 'Najmniej moczu w dniu 3 — utrata wody z potem i małe picie zwiększyły wydzielanie ADH, więc nerki wchłaniały zwrotnie najwięcej wody.', umiejetnosci: ['tabela', 'przyczynowo-skutkowe'] },
    ],
    fiszki: [
      ['Homeostaza', 'Utrzymywanie względnie stałych warunków środowiska wewnętrznego.'],
      ['Elementy mechanizmu regulacji', 'Receptor → ośrodek → efektor (+ sprzężenie zwrotne).'],
      ['Sprzężenie zwrotne ujemne', 'Reakcja przeciwdziała zmianie — przywraca równowagę.'],
      ['Sprzężenie zwrotne dodatnie — przykład', 'Skurcze porodowe, krzepnięcie krwi.'],
      ['Ośrodek termoregulacji', 'Podwzgórze.'],
      ['Regulacja ilości wody', 'Podwzgórze, ADH z przysadki, nerki, pragnienie.'],
      ['Regulacja CO₂', 'Ośrodek oddechowy w rdzeniu przedłużonym.'],
      ['Gorączka', 'Przestawienie ośrodka termoregulacji na wyższą temperaturę w odpowiedzi na zakażenie.'],
    ],
  });
})();
