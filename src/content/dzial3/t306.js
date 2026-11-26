(function () {
  'use strict';
  window.App.content.temat('t306', 'd3', {
    lekcja: {
      tytul: 'Układ odpornościowy',
      wprowadzenie:
        'Układ odpornościowy chroni organizm przed patogenami (bakteriami, wirusami, grzybami, pasożytami) i ich toksynami, a także przed własnymi komórkami, które uległy zmianom nowotworowym. Tworzą go narządy (szpik kostny, grasica, śledziona, węzły chłonne, migdałki), komórki (leukocyty) i substancje (przeciwciała, białka odpornościowe).',
      sekcje: [
        {
          naglowek: 'Odporność nieswoista',
          akapity: [
            'Odporność nieswoista działa od urodzenia i jednakowo na wszystkie patogeny — jest szybka, ale nie „zapamiętuje” wroga. Pierwszą linię obrony tworzą bariery: skóra z warstwą rogową, błony śluzowe ze śluzem i rzęskami, kwas solny w żołądku, łzy i ślina z lizozymem (enzym niszczący ściany bakterii).',
            'Gdy patogen pokona bariery, do akcji wkraczają komórki żerne (fagocyty, np. makrofagi i neutrofile), które pochłaniają i trawią drobnoustroje (fagocytoza), oraz reakcja zapalna: zaczerwienienie, obrzęk, wzrost temperatury i ból w miejscu zakażenia. Gorączka hamuje namnażanie wielu drobnoustrojów.',
          ],
        },
        {
          naglowek: 'Odporność swoista',
          diagramId: 'd-t306-odpowiedz',
          akapity: [
            'Odporność swoista jest skierowana przeciw konkretnemu antygenowi — cząsteczce (zwykle białku), którą organizm rozpoznaje jako obcą. Odpowiadają za nią limfocyty. Limfocyty B przekształcają się w komórki plazmatyczne wytwarzające przeciwciała — białka (immunoglobuliny) wiążące się ściśle z danym antygenem i unieszkodliwiające go. Limfocyty T rozpoznają i niszczą komórki zakażone wirusami lub nowotworowe oraz regulują odpowiedź odpornościową.',
            'Po pierwszym kontakcie z antygenem powstają komórki pamięci. Przy ponownym kontakcie odpowiedź (wtórna) jest szybsza i silniejsza, dlatego często nie zachorujemy drugi raz (np. na ospę wietrzną).',
          ],
        },
        {
          naglowek: 'Rodzaje odporności swoistej, szczepienia i surowice',
          diagramId: 'd-t306-rodzaje',
          akapity: [
            'Odporność czynna — organizm SAM wytwarza przeciwciała i komórki pamięci: naturalnie (po przechorowaniu) lub sztucznie (po szczepieniu). Szczepionka zawiera osłabione lub zabite drobnoustroje, ich fragmenty lub unieczynnione toksyny (anatoksyny); nie wywołuje choroby, ale uczy układ odpornościowy. Odporność czynna jest długotrwała, ale powstaje powoli.',
            'Odporność bierna — organizm otrzymuje GOTOWE przeciwciała: naturalnie (przez łożysko i z mlekiem matki) lub sztucznie (surowica, np. po ukąszeniu żmii lub przy podejrzeniu tężca). Działa natychmiast, ale krótko, bo przeciwciała ulegają rozkładowi i nie powstają komórki pamięci.',
          ],
        },
        {
          naglowek: 'Zaburzenia odporności i transplantacje',
          akapity: [
            'Alergia to nadmierna reakcja układu odpornościowego na substancje zwykle nieszkodliwe (alergeny: pyłki, roztocza, sierść, niektóre pokarmy). Choroby autoimmunologiczne polegają na atakowaniu własnych tkanek (np. cukrzyca typu 1, reumatoidalne zapalenie stawów). AIDS jest wywołany przez wirusa HIV, który niszczy limfocyty T — organizm traci odporność i ulega nawet łagodnym zakażeniom (zakażenia oportunistyczne). HIV przenosi się przez krew, kontakty seksualne i z matki na dziecko.',
            'Po przeszczepie układ odpornościowy biorcy może rozpoznać narząd dawcy jako obcy i go odrzucić; dlatego dobiera się zgodnego tkankowo dawcę i podaje leki immunosupresyjne (osłabiające odporność).',
          ],
        },
      ],
      pojecia: [
        { termin: 'Antygen', definicja: 'Substancja (zwykle białko lub wielocukier) rozpoznawana przez układ odpornościowy jako obca, wywołująca odpowiedź odpornościową.' },
        { termin: 'Przeciwciało', definicja: 'Białko (immunoglobulina) wytwarzane przez komórki plazmatyczne (z limfocytów B), swoiście wiążące określony antygen.' },
        { termin: 'Fagocytoza', definicja: 'Pochłanianie i trawienie drobnoustrojów lub cząstek przez komórki żerne (fagocyty).' },
        { termin: 'Komórki pamięci', definicja: 'Długo żyjące limfocyty, które „pamiętają” antygen i umożliwiają szybką odpowiedź przy ponownym kontakcie.' },
        { termin: 'Szczepionka', definicja: 'Preparat z osłabionych/zabitych drobnoustrojów, ich fragmentów lub anatoksyn, wywołujący odporność czynną sztuczną.' },
        { termin: 'Surowica', definicja: 'Preparat zawierający gotowe przeciwciała — daje natychmiastową, krótkotrwałą odporność bierną sztuczną.' },
      ],
      zapamietajRoznice: [
        { a: 'Szczepionka', b: 'Surowica', roznica: 'Szczepionka zawiera antygeny — organizm sam wytwarza przeciwciała i komórki pamięci (odporność czynna, długa, działa profilaktycznie). Surowica zawiera gotowe przeciwciała (odporność bierna, natychmiastowa, krótka, stosowana leczniczo).' },
        { a: 'Odporność nieswoista', b: 'Odporność swoista', roznica: 'Nieswoista — wrodzona, działa na wszystkie patogeny tak samo, bez pamięci. Swoista — nabywana, skierowana przeciw konkretnemu antygenowi, z pamięcią immunologiczną.' },
      ],
      uwazajNa: [
        'Przeciwciała wytwarzają limfocyty B (komórki plazmatyczne), a NIE limfocyty T ani fagocyty.',
        'Odporność przekazana przez matkę dziecku (łożysko, mleko) jest BIERNA naturalna — dziecko dostaje gotowe przeciwciała.',
        'Antybiotyki działają na bakterie, a nie na wirusy — nie leczą grypy ani przeziębienia.',
      ],
      musiszWiedziec: [
        'Odporność swoista: czynna (naturalna — choroba, sztuczna — szczepionka) i bierna (naturalna — od matki, sztuczna — surowica).',
        'HIV niszczy limfocyty T → AIDS (nabyty zespół niedoboru odporności).',
      ],
    },
    diagramy: {
      'd-t306-odpowiedz': function (k, s) {
        return s.przeplyw('Przebieg odpowiedzi odpornościowej swoistej (humoralnej)', [
          ['Wniknięcie antygenu', 'np. bakteria lub wirus'],
          ['Rozpoznanie antygenu', 'przez limfocyty (przy udziale makrofagów)'],
          ['Pobudzenie limfocytów B', 'namnażanie się'],
          ['Komórki plazmatyczne', 'wytwarzają przeciwciała'],
          ['Przeciwciała wiążą antygen', 'unieszkodliwienie, ułatwienie fagocytozy'],
          ['Komórki pamięci', 'szybka odpowiedź przy kolejnym kontakcie'],
        ], { naKolumny: 3 });
      },
      'd-t306-rodzaje': function (k, s) {
        return s.tabela('Rodzaje odporności swoistej', ['', 'Naturalna', 'Sztuczna'], [
          ['Czynna (organizm sam wytwarza przeciwciała)', 'po przechorowaniu', 'po szczepieniu (szczepionka)'],
          ['Bierna (gotowe przeciwciała z zewnątrz)', 'od matki: przez łożysko i z mlekiem', 'po podaniu surowicy'],
        ], { szerokosci: [240, 200, 200] });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Które komórki wytwarzają przeciwciała?', opcje: ['Erytrocyty', 'Komórki plazmatyczne powstałe z limfocytów B', 'Limfocyty T', 'Płytki krwi'], poprawna: 1, wyjasnienie: 'Limfocyty B po pobudzeniu przekształcają się w komórki plazmatyczne, które wytwarzają przeciwciała.' },
      { typ: 'truefalse', poziom: 'latwy', tresc: 'Szczepienie wywołuje odporność czynną sztuczną.', poprawna: 0, wyjasnienie: 'Prawda — szczepionka zawiera antygen, a organizm sam wytwarza przeciwciała i komórki pamięci.' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj sytuację do rodzaju odporności.', dopasowanie: { lewa: ['Dziecko przechorowało ospę', 'Noworodek karmiony mlekiem matki', 'Podanie surowicy po ukąszeniu żmii', 'Szczepienie przeciw odrze'], prawa: ['Bierna sztuczna', 'Czynna sztuczna', 'Czynna naturalna', 'Bierna naturalna'], pary: [2, 3, 0, 1] }, wyjasnienie: 'Choroba — czynna naturalna; mleko matki — bierna naturalna; surowica — bierna sztuczna; szczepionka — czynna sztuczna.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz elementy odporności NIESWOISTEJ.', opcje: ['Skóra z warstwą rogową', 'Lizozym w łzach i ślinie', 'Przeciwciała przeciw wirusowi odry', 'Fagocytoza przez makrofagi', 'Komórki pamięci'], poprawna: [0, 1, 3], wyjasnienie: 'Bariery, lizozym i fagocytoza działają na wszystkie patogeny. Przeciwciała i komórki pamięci są elementami odporności swoistej.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie schematu wskaż, które komórki odpowiadają za szybszą reakcję przy ponownym kontakcie z tym samym antygenem.', diagramId: 'd-t306-odpowiedz', opcje: ['Komórki plazmatyczne', 'Komórki pamięci', 'Erytrocyty', 'Makrofagi'], poprawna: 1, wyjasnienie: 'Komórki pamięci przeżywają długo i przy kolejnym kontakcie szybko uruchamiają odpowiedź.', umiejetnosci: ['diagram'] },
      { typ: 'chart', poziom: 'trudny', punkty: 2, tresc: 'Wykres przedstawia stężenie przeciwciał po pierwszym (dzień 0) i drugim (dzień 30) kontakcie z tym samym antygenem. Wybierz poprawny wniosek.', wykres: { typ: 'liniowy', tytul: 'Stężenie przeciwciał we krwi', jednostka: 'jednostki umowne', dane: [{ etykieta: 'dz. 0', wartosc: 0 }, { etykieta: 'dz. 7', wartosc: 5 }, { etykieta: 'dz. 14', wartosc: 12 }, { etykieta: 'dz. 28', wartosc: 4 }, { etykieta: 'dz. 30', wartosc: 4 }, { etykieta: 'dz. 35', wartosc: 80 }, { etykieta: 'dz. 45', wartosc: 120 }] }, opcje: ['Odpowiedź wtórna jest wolniejsza i słabsza niż pierwotna', 'Odpowiedź wtórna jest szybsza i znacznie silniejsza dzięki komórkom pamięci', 'Po pierwszym kontakcie przeciwciała utrzymują się na stałym, wysokim poziomie', 'Drugi kontakt z antygenem nie wywołuje reakcji'], poprawna: 1, wyjasnienie: 'Po ponownym kontakcie stężenie przeciwciał rośnie szybciej i do znacznie wyższego poziomu — to efekt pamięci immunologicznej. Na tym opiera się podawanie dawek przypominających szczepionki.', umiejetnosci: ['wykres', 'analiza'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Dlaczego antybiotyk nie pomoże w leczeniu grypy?', opcje: ['Bo grypę wywołuje wirus, a antybiotyki działają na bakterie', 'Bo grypa jest chorobą genetyczną', 'Bo antybiotyki wzmacniają wirusy', 'Bo grypę wywołują grzyby'], poprawna: 0, wyjasnienie: 'Antybiotyki niszczą bakterie lub hamują ich wzrost (np. zaburzając syntezę ściany komórkowej); wirusy nie mają takich struktur.' },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Wirus HIV niszczy limfocyty {{luka1}}, co prowadzi do choroby zwanej {{luka2}}.', odpowiedziLuk: { luka1: ['T'], luka2: ['AIDS'] }, wyjasnienie: 'HIV atakuje limfocyty T (pomocnicze), co prowadzi do AIDS — nabytego zespołu niedoboru odporności.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Pacjentowi z głęboką raną zanieczyszczoną ziemią, który nie był szczepiony przeciw tężcowi, lekarz podał surowicę przeciwtężcową. Dlaczego surowicę, a nie szczepionkę?', opcje: ['Surowica działa natychmiast, bo zawiera gotowe przeciwciała; szczepionka uodparnia dopiero po kilku tygodniach', 'Surowica daje odporność na całe życie', 'Szczepionka przeciw tężcowi nie istnieje', 'Surowica zabija bakterie jak antybiotyk'], poprawna: 0, wyjasnienie: 'W sytuacji zagrożenia potrzebna jest natychmiastowa ochrona — daje ją odporność bierna (gotowe przeciwciała). Szczepionka potrzebuje czasu na wytworzenie odpowiedzi.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Alergia to nadmierna reakcja układu odpornościowego na substancje zwykle nieszkodliwe.', poprawna: 0, wyjasnienie: 'Prawda — alergeny (np. pyłki, roztocza) wywołują u alergików nadmierną odpowiedź odpornościową.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Niektóre szczepionki podaje się kilkakrotnie (dawki przypominające). Wyjaśnij, czemu służy podanie kolejnej dawki, odwołując się do odpowiedzi pierwotnej i wtórnej.', odpowiedzWzorcowa: 'Po pierwszej dawce zachodzi odpowiedź pierwotna — jest powolna i słaba, powstaje niewiele przeciwciał i komórek pamięci. Kolejna dawka wywołuje odpowiedź wtórną: dzięki komórkom pamięci jest szybsza i silniejsza, powstaje więcej przeciwciał i więcej komórek pamięci, więc odporność jest silniejsza i trwa dłużej.', kryteria: ['Wskazano, że pierwsza dawka wywołuje słabszą odpowiedź pierwotną, a kolejna — silniejszą i szybszą odpowiedź wtórną (komórki pamięci)', 'Wskazano efekt: wyższy poziom przeciwciał / więcej komórek pamięci → silniejsza i dłuższa odporność'], wyjasnienie: 'Łączy wiedzę o pamięci immunologicznej z praktyką szczepień.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Po przeszczepie nerki pacjent przyjmuje leki immunosupresyjne. Jaki jest ich główny cel i skutek uboczny?', opcje: ['Zwiększają odporność; skutek uboczny — alergie', 'Osłabiają odpowiedź odpornościową, by zapobiec odrzuceniu przeszczepu; skutek uboczny — większa podatność na zakażenia', 'Zabijają bakterie w nerce; skutek uboczny — anemia', 'Przyspieszają gojenie rany; brak skutków ubocznych'], poprawna: 1, wyjasnienie: 'Immunosupresja zapobiega rozpoznaniu przeszczepu jako obcego, ale osłabiona odporność ułatwia infekcje.' },
    ],
    fiszki: [
      ['Narządy układu odpornościowego', 'Szpik kostny, grasica, śledziona, węzły chłonne, migdałki (+ grudki chłonne).'],
      ['Odporność nieswoista — przykłady', 'Skóra, śluz, HCl w żołądku, lizozym, fagocytoza, stan zapalny, gorączka.'],
      ['Antygen', 'Obca cząsteczka wywołująca odpowiedź odpornościową.'],
      ['Przeciwciało', 'Białko (immunoglobulina) wiążące swoiście antygen; wytwarzane przez komórki plazmatyczne.'],
      ['Limfocyty T', 'Niszczą komórki zakażone i nowotworowe, regulują odpowiedź; atakuje je HIV.'],
      ['Odpowiedź wtórna', 'Szybsza i silniejsza niż pierwotna — dzięki komórkom pamięci.'],
      ['Czynna naturalna', 'Po przechorowaniu.'],
      ['Czynna sztuczna', 'Po szczepieniu.'],
      ['Bierna naturalna', 'Przeciwciała od matki — przez łożysko i z mlekiem.'],
      ['Bierna sztuczna', 'Po podaniu surowicy (gotowe przeciwciała).'],
      ['Alergia', 'Nadmierna reakcja odpornościowa na zwykle nieszkodliwe alergeny.'],
      ['Choroba autoimmunologiczna', 'Układ odpornościowy atakuje własne tkanki (np. cukrzyca typu 1).'],
    ],
  });
})();
