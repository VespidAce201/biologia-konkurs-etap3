(function () {
  'use strict';
  window.App.content.temat('t601', 'd6', {
    lekcja: {
      tytul: 'Ekosystem i zakres tolerancji',
      wprowadzenie:
        'Ekologia bada zależności między organizmami oraz między organizmami a ich środowiskiem. Podstawową jednostką funkcjonalną przyrody jest ekosystem — zespół organizmów żyjących na danym terenie (biocenoza) wraz z nieożywionym środowiskiem (biotopem), powiązanych przepływem energii i krążeniem materii.',
      sekcje: [
        {
          naglowek: 'Elementy ekosystemu',
          diagramId: 'd-t601-poziomy',
          akapity: [
            'Elementy nieożywione (abiotyczne, biotop) to m.in. światło, temperatura, woda, powietrze, gleba, skład chemiczny podłoża, wilgotność, ukształtowanie terenu. Elementy żywe (biotyczne, biocenoza) to populacje wszystkich gatunków zamieszkujących dany teren: producentów, konsumentów i destruentów.',
            'Poziomy organizacji ekologicznej: osobnik → populacja (osobniki jednego gatunku na danym terenie) → biocenoza (populacje wielu gatunków) → ekosystem (biocenoza + biotop) → biom (np. tundra, tajga, lasy liściaste) → biosfera (wszystkie ekosystemy Ziemi).',
            'Ekosystemy mogą być naturalne (las, jezioro, torfowisko) lub sztuczne, utrzymywane przez człowieka (pole uprawne, sad, park, staw hodowlany). Ekosystemy sztuczne mają małą różnorodność gatunkową i są nietrwałe bez opieki człowieka.',
          ],
        },
        {
          naglowek: 'Zakres tolerancji i prawo minimum',
          diagramId: 'd-t601-tolerancja',
          akapity: [
            'Każdy organizm może żyć tylko w określonym przedziale wartości danego czynnika środowiska (np. temperatury, wilgotności, pH). Ten przedział to zakres tolerancji ekologicznej. Wewnątrz niego wyróżniamy optimum (warunki najkorzystniejsze — organizm najlepiej rośnie i się rozmnaża) oraz strefy pesymalne (organizm przeżywa, ale jest osłabiony). Poza granicami tolerancji (minimum i maksimum) organizm ginie.',
            'Organizmy o szerokim zakresie tolerancji na dany czynnik to eurybionty (np. wróbel, szczur, pokrzywa — żyją w wielu środowiskach), a o wąskim — stenobionty (np. pstrąg potokowy wymaga zimnej, czystej, natlenionej wody). Stenobionty są często dobrymi organizmami wskaźnikowymi (bioindykatorami), bo ich obecność lub brak mówi o stanie środowiska — np. porosty wskazują czystość powietrza (patrz temat o porostach).',
            'Prawo minimum (Liebiga): o rozwoju organizmu decyduje czynnik, którego jest najmniej w stosunku do potrzeb (czynnik ograniczający) — np. brak azotu w glebie ogranicza wzrost rośliny, nawet jeśli wody i światła jest dużo.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Ekosystem', definicja: 'Biocenoza wraz z biotopem, powiązane przepływem energii i krążeniem materii.' },
        { termin: 'Biotop', definicja: 'Nieożywiona część ekosystemu — środowisko fizyczne i chemiczne.' },
        { termin: 'Biocenoza', definicja: 'Zespół populacji różnych gatunków zamieszkujących dany teren.' },
        { termin: 'Zakres tolerancji', definicja: 'Przedział wartości czynnika środowiska, w którym organizm może żyć.' },
        { termin: 'Optimum ekologiczne', definicja: 'Zakres wartości czynnika najkorzystniejszy dla organizmu.' },
        { termin: 'Eurybiont / stenobiont', definicja: 'Organizm o szerokim / wąskim zakresie tolerancji na dany czynnik.' },
        { termin: 'Organizm wskaźnikowy (bioindykator)', definicja: 'Gatunek, którego obecność lub brak informuje o stanie środowiska.' },
      ],
      zapamietajRoznice: [
        { a: 'Biotop', b: 'Biocenoza', roznica: 'Biotop — nieożywione elementy (woda, gleba, klimat); biocenoza — żywe organizmy. Razem tworzą ekosystem.' },
        { a: 'Eurybiont', b: 'Stenobiont', roznica: 'Eurybiont — szeroka tolerancja, żyje w wielu środowiskach. Stenobiont — wąska tolerancja, dobry bioindykator.' },
      ],
      uwazajNa: [
        'Populacja to osobniki JEDNEGO gatunku; biocenoza — WIELU gatunków.',
        'Organizm może być eurybiontem względem jednego czynnika, a stenobiontem względem innego.',
      ],
      musiszWiedziec: [
        'Ekosystem = biotop + biocenoza.',
        'Bioindykatorami są zwykle stenobionty, np. porosty (czystość powietrza), pstrąg (czystość wody).',
      ],
    },
    diagramy: {
      'd-t601-poziomy': function (k, s) {
        return s.przeplyw('Poziomy organizacji ekologicznej', [
          ['Osobnik', ''],
          ['Populacja', 'jeden gatunek'],
          ['Biocenoza', 'wiele gatunków'],
          ['Ekosystem', 'biocenoza + biotop'],
          ['Biom', 'np. tajga'],
          ['Biosfera', 'cała Ziemia'],
        ], { naKolumny: 6, jedenKolor: false });
      },
      'd-t601-tolerancja': function (k) {
        var w = 680, h = 320;
        var inner = k.frameTitle(w, 'Zakres tolerancji organizmu na czynnik środowiska');
        inner += k.line(60, 250, 640, 250, { arrow: true });
        inner += k.line(60, 250, 60, 50, { arrow: true });
        inner += k.text(640, 272, 'wartość czynnika (np. temperatura)', { anchor: 'end', size: 11.5 });
        inner += k.text(66, 46, 'aktywność / liczebność', { size: 11.5 });
        inner += k.path('M120,250 C220,250 250,80 350,80 C450,80 480,250 580,250', { stroke: '#2a6f97', strokeWidth: 3 });
        inner += k.rect(290, 60, 120, 190, { rx: 0, fill: 'none', stroke: '#4a9c2f', dash: '5 4' });
        inner += k.text(350, 74, 'OPTIMUM', { anchor: 'middle', weight: 800, size: 12, fill: '#4a9c2f' });
        inner += k.text(205, 200, 'pesymum', { anchor: 'middle', size: 11.5, fill: '#b8860b' });
        inner += k.text(495, 200, 'pesymum', { anchor: 'middle', size: 11.5, fill: '#b8860b' });
        inner += k.line(120, 255, 120, 285, { stroke: '#c0392b' });
        inner += k.line(580, 255, 580, 285, { stroke: '#c0392b' });
        inner += k.text(120, 300, 'minimum', { anchor: 'middle', size: 11.5, fill: '#c0392b' });
        inner += k.text(580, 300, 'maksimum', { anchor: 'middle', size: 11.5, fill: '#c0392b' });
        inner += k.line(130, 280, 570, 280, { stroke: '#8a4fbf' });
        inner += k.text(350, 298, 'zakres tolerancji', { anchor: 'middle', size: 11.5, fill: '#8a4fbf', weight: 700 });
        return k.svg(w, h, inner);
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Ekosystem to:', opcje: ['osobniki jednego gatunku', 'biocenoza wraz z biotopem', 'tylko nieożywione elementy środowiska', 'wszystkie organizmy na Ziemi'], poprawna: 1, wyjasnienie: 'Ekosystem = biocenoza (część żywa) + biotop (część nieożywiona).' },
      { typ: 'ordering', poziom: 'latwy', punkty: 2, tresc: 'Uporządkuj poziomy organizacji ekologicznej od najniższego.', elementy: ['Osobnik', 'Populacja', 'Biocenoza', 'Ekosystem', 'Biosfera'], wyjasnienie: 'Osobnik → populacja → biocenoza → ekosystem (→ biom) → biosfera.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz elementy biotopu.', opcje: ['Temperatura', 'Odczyn gleby', 'Dżdżownice', 'Nasłonecznienie', 'Bakterie glebowe'], poprawna: [0, 1, 3], wyjasnienie: 'Biotop to elementy nieożywione. Dżdżownice i bakterie należą do biocenozy.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie wykresu wskaż, w jakich warunkach organizm najlepiej rośnie i się rozmnaża.', diagramId: 'd-t601-tolerancja', opcje: ['W minimum', 'W optimum', 'W pesymum', 'Poza zakresem tolerancji'], poprawna: 1, wyjasnienie: 'Optimum to zakres najkorzystniejszych warunków.', umiejetnosci: ['diagram'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Pstrąg potokowy żyje tylko w zimnych, czystych i dobrze natlenionych wodach. Pod względem tolerancji na te czynniki jest:', opcje: ['eurybiontem', 'stenobiontem', 'destruentem', 'producentem'], poprawna: 1, wyjasnienie: 'Wąski zakres tolerancji — stenobiont; dzięki temu jest wskaźnikiem czystości wody.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Organizmy o wąskim zakresie tolerancji są lepszymi bioindykatorami niż organizmy o szerokim zakresie.', poprawna: 0, wyjasnienie: 'Prawda — już niewielka zmiana warunków powoduje ich zniknięcie, co sygnalizuje zmianę stanu środowiska.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Rolnik podlewał i nawoził pole tylko fosforem i potasem, ale plony pszenicy pozostały niskie. Analiza gleby wykazała bardzo mało azotu. Które prawo ekologiczne ilustruje ta sytuacja?', opcje: ['Prawo minimum — czynnikiem ograniczającym jest azot', 'Prawo czystości gamet', 'Zasada komplementarności', 'Prawo zachowania energii'], poprawna: 0, wyjasnienie: 'O plonie decyduje składnik, którego jest najmniej w stosunku do potrzeb — tu azot.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'chart', poziom: 'trudny', punkty: 2, tresc: 'Wykres przedstawia liczbę jaj złożonych przez samice owada w różnych temperaturach. Wskaż temperaturę optymalną dla rozrodu tego owada.', wykres: { typ: 'slupkowy', tytul: 'Liczba jaj w zależności od temperatury', jednostka: 'jaja/samicę', dane: [{ etykieta: '10°C', wartosc: 0 }, { etykieta: '15°C', wartosc: 12 }, { etykieta: '20°C', wartosc: 40 }, { etykieta: '25°C', wartosc: 65 }, { etykieta: '30°C', wartosc: 30 }, { etykieta: '35°C', wartosc: 0 }] }, opcje: ['15°C', '20°C', '25°C', '35°C'], poprawna: 2, wyjasnienie: 'Najwięcej jaj w 25°C — to optimum. W 10 i 35°C rozród nie zachodzi (granice tolerancji dla rozrodu).', umiejetnosci: ['wykres', 'analiza'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Zaplanuj doświadczenie, które pozwoli ustalić zakres tolerancji rzęsy wodnej na zasolenie wody. Podaj próbę kontrolną i sposób pomiaru wyników.', odpowiedzWzorcowa: 'Przygotowujemy kilka jednakowych naczyń z tą samą ilością wody i tą samą liczbą roślin rzęsy, a do wody dodajemy różne ilości soli (np. 0; 0,5; 1; 2; 4 g/l). Próbą kontrolną jest naczynie bez soli (0 g/l). Pozostałe warunki (światło, temperatura) są jednakowe. Po np. 2 tygodniach liczymy liście (lub ważymy rośliny) w każdym naczyniu. Zakres stężeń, w których rzęsa rośnie, to jej zakres tolerancji; stężenie z największym przyrostem — optimum.', kryteria: ['Opisano próby z różnym stężeniem soli i próbę kontrolną bez soli przy pozostałych warunkach jednakowych', 'Podano mierzalny wskaźnik wyniku (liczba liści/masa/przyrost) i sposób wyznaczenia zakresu tolerancji'], wyjasnienie: 'Jedna zmienna niezależna (zasolenie), reszta stała — zasada poprawnego doświadczenia.', umiejetnosci: ['doswiadczenie'] },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj pojęcie do przykładu.', dopasowanie: { lewa: ['Populacja', 'Biocenoza', 'Ekosystem sztuczny', 'Biom'], prawa: ['Pole kukurydzy', 'Wszystkie organizmy jeziora', 'Wszystkie sarny w Puszczy Białowieskiej', 'Tajga'], pary: [2, 1, 0, 3] }, wyjasnienie: 'Sarny jednego lasu — populacja; organizmy jeziora — biocenoza; pole — ekosystem sztuczny; tajga — biom.' },
    ],
    fiszki: [
      ['Ekosystem', 'Biocenoza + biotop.'],
      ['Biotop', 'Nieożywione elementy ekosystemu.'],
      ['Biocenoza', 'Populacje wszystkich gatunków na danym terenie.'],
      ['Zakres tolerancji', 'Przedział wartości czynnika, w którym organizm może żyć (od minimum do maksimum).'],
      ['Optimum', 'Najkorzystniejsze warunki dla organizmu.'],
      ['Eurybiont', 'Organizm o szerokim zakresie tolerancji (np. wróbel).'],
      ['Stenobiont', 'Organizm o wąskim zakresie tolerancji (np. pstrąg potokowy).'],
      ['Prawo minimum', 'Rozwój ogranicza czynnik występujący w najmniejszej ilości względem potrzeb.'],
      ['Bioindykator', 'Gatunek wskazujący stan środowiska (np. porosty — czystość powietrza).'],
      ['Ekosystem sztuczny', 'Utrzymywany przez człowieka, np. pole, sad; mała różnorodność.'],
    ],
  });
})();
