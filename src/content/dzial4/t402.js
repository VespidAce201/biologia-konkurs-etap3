(function () {
  'use strict';
  window.App.content.temat('t402', 'd4', {
    lekcja: {
      tytul: 'Chromosomy, mitoza i mejoza',
      wprowadzenie:
        'W jądrze komórkowym DNA jest połączone z białkami (histonami) i tworzy chromatynę. Przed podziałem komórki chromatyna silnie się kondensuje i staje się widoczna pod mikroskopem jako chromosomy. Komórki dzielą się na dwa sposoby: przez mitozę (komórki potomne mają taką samą liczbę chromosomów) i mejozę (liczba chromosomów zmniejsza się o połowę).',
      sekcje: [
        {
          naglowek: 'Budowa chromosomu',
          diagramId: 'd-t402-chromosom',
          akapity: [
            'Chromosom widoczny podczas podziału składa się z dwóch identycznych chromatyd siostrzanych (powstałych w wyniku replikacji DNA), połączonych w miejscu zwanym centromerem. Każda chromatyda zawiera jedną cząsteczkę DNA nawiniętą na histony.',
            'Komórki ciała (somatyczne) człowieka są diploidalne (2n = 46) — zawierają 23 pary chromosomów homologicznych: jeden chromosom z pary pochodzi od matki, drugi od ojca. Chromosomy homologiczne mają tę samą wielkość, kształt i te same geny w tych samych miejscach (choć mogą mieć różne allele). Gamety są haploidalne (n = 23) — mają po jednym chromosomie z każdej pary.',
            '22 pary to autosomy — jednakowe u obu płci. 23. para to chromosomy płci (heterosomy): kobieta ma XX, mężczyzna XY. Zestaw chromosomów uporządkowany według wielkości i kształtu to kariotyp — na jego podstawie można wykryć np. zespół Downa.',
          ],
        },
        {
          naglowek: 'Cykl komórkowy i mitoza',
          diagramId: 'd-t402-mitoza',
          akapity: [
            'Cykl komórkowy obejmuje interfazę (najdłuższy okres: komórka rośnie, pełni swoje funkcje i replikuje DNA) oraz podział. Mitoza to podział jądra, w wyniku którego z jednej komórki powstają dwie komórki potomne o takiej samej liczbie chromosomów i takiej samej informacji genetycznej jak komórka macierzysta (2n → 2n).',
            'Etapy mitozy: profaza — chromosomy kondensują, zanika otoczka jądrowa, tworzy się wrzeciono podziałowe; metafaza — chromosomy ustawiają się w płaszczyźnie równikowej komórki; anafaza — chromatydy siostrzane rozdzielają się i wędrują do przeciwnych biegunów; telofaza — odtwarzają się jądra, chromosomy się rozluźniają. Następnie zachodzi podział cytoplazmy (cytokineza).',
            'Znaczenie mitozy: wzrost organizmu, regeneracja i zastępowanie zużytych komórek (np. naskórka, krwinek), rozmnażanie bezpłciowe.',
          ],
        },
        {
          naglowek: 'Mejoza',
          diagramId: 'd-t402-porownanie',
          akapity: [
            'Mejoza składa się z dwóch kolejnych podziałów (mejoza I i mejoza II) i prowadzi do powstania czterech komórek haploidalnych (2n → 4 × n). W pierwszym podziale chromosomy homologiczne łączą się w pary i mogą wymieniać się fragmentami (crossing-over), a następnie rozchodzą się do różnych komórek — liczba chromosomów zmniejsza się o połowę. W drugim podziale rozdzielają się chromatydy, podobnie jak w mitozie.',
            'U człowieka mejoza zachodzi w jądrach i jajnikach i prowadzi do powstania gamet. Znaczenie mejozy: utrzymanie stałej liczby chromosomów w kolejnych pokoleniach (gameta n + gameta n = zygota 2n) oraz zmienność genetyczna — dzięki crossing-over i losowemu rozchodzeniu się chromosomów każda gameta jest inna.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Chromatyda', definicja: 'Jedna z dwóch identycznych „połówek” chromosomu po replikacji DNA; zawiera jedną cząsteczkę DNA.' },
        { termin: 'Centromer', definicja: 'Przewężenie chromosomu łączące chromatydy siostrzane; miejsce przyczepu włókien wrzeciona.' },
        { termin: 'Chromosomy homologiczne', definicja: 'Para chromosomów (od matki i od ojca) o tej samej budowie i tych samych genach w tych samych miejscach.' },
        { termin: 'Autosomy', definicja: 'Chromosomy jednakowe u obu płci — u człowieka 22 pary.' },
        { termin: 'Heterosomy', definicja: 'Chromosomy płci (X i Y); kobieta XX, mężczyzna XY.' },
        { termin: 'Komórka diploidalna / haploidalna', definicja: 'Diploidalna (2n) — dwa komplety chromosomów (komórki ciała). Haploidalna (n) — jeden komplet (gamety).' },
        { termin: 'Crossing-over', definicja: 'Wymiana fragmentów między chromosomami homologicznymi w mejozie I — źródło zmienności.' },
      ],
      zapamietajRoznice: [
        { a: 'Mitoza', b: 'Mejoza', roznica: 'Mitoza: 1 podział, 2 komórki potomne, 2n → 2n, identyczne genetycznie; wzrost i regeneracja. Mejoza: 2 podziały, 4 komórki, 2n → n, różne genetycznie; powstawanie gamet.' },
        { a: 'Chromosom', b: 'Chromatyda', roznica: 'Chromosom przed podziałem składa się z dwóch chromatyd siostrzanych połączonych centromerem; w anafazie mitozy chromatydy rozdzielają się i każda staje się osobnym chromosomem.' },
      ],
      uwazajNa: [
        'Replikacja DNA zachodzi w INTERFAZIE, a nie podczas mitozy.',
        'W anafazie MITOZY rozchodzą się chromatydy, a w anafazie MEJOZY I — całe chromosomy homologiczne.',
        'Komórki nowotworowe dzielą się mitotycznie w sposób niekontrolowany — nowotwór nie jest skutkiem mejozy.',
      ],
      musiszWiedziec: [
        'Człowiek: komórki somatyczne 2n = 46 (22 pary autosomów + XX lub XY), gamety n = 23.',
        'Mitoza zapewnia stałość informacji genetycznej w komórkach ciała, mejoza — stałą liczbę chromosomów w pokoleniach i zmienność.',
      ],
    },
    diagramy: {
      'd-t402-chromosom': function (k) {
        var w = 680, h = 260;
        var inner = k.frameTitle(w, 'Budowa chromosomu podczas podziału');
        inner += k.rect(150, 50, 34, 75, { rx: 16, fill: '#e5f0f7', stroke: '#2a6f97' });
        inner += k.rect(150, 135, 34, 85, { rx: 16, fill: '#e5f0f7', stroke: '#2a6f97' });
        inner += k.rect(190, 50, 34, 75, { rx: 16, fill: '#e5f0f7', stroke: '#2a6f97' });
        inner += k.rect(190, 135, 34, 85, { rx: 16, fill: '#e5f0f7', stroke: '#2a6f97' });
        inner += k.ellipse(187, 130, 26, 9, { fill: '#c0392b', stroke: '#c0392b' });
        inner += k.leader(167, 80, 100, 70, 1);
        inner += k.leader(207, 180, 280, 200, 1);
        inner += k.leader(213, 130, 290, 130, 2);
        inner += k.multilineText(330, 90, ['1 — chromatydy siostrzane (identyczne kopie DNA)', '2 — centromer', '', 'Chromosom składa się z DNA i białek (histonów).', 'Dwie chromatydy powstają w wyniku replikacji DNA', 'w interfazie.'], { size: 12, lineHeight: 19 });
        return k.svg(w, h, inner);
      },
      'd-t402-mitoza': function (k, s) {
        return s.przeplyw('Etapy mitozy', [
          ['Interfaza', 'replikacja DNA (przed mitozą)'],
          ['Profaza', 'kondensacja chromosomów, zanik otoczki jądrowej, wrzeciono'],
          ['Metafaza', 'chromosomy w płaszczyźnie równikowej'],
          ['Anafaza', 'chromatydy wędrują do biegunów'],
          ['Telofaza', 'odtworzenie jąder'],
          ['Cytokineza', 'podział cytoplazmy — 2 komórki 2n'],
        ], { naKolumny: 3 });
      },
      'd-t402-porownanie': function (k, s) {
        return s.tabela('Porównanie mitozy i mejozy', ['Cecha', 'Mitoza', 'Mejoza'], [
          ['Liczba podziałów', '1', '2 (mejoza I i II)'],
          ['Liczba komórek potomnych', '2', '4'],
          ['Liczba chromosomów', 'bez zmian (2n → 2n)', 'zmniejszona o połowę (2n → n)'],
          ['Informacja genetyczna', 'identyczna jak w komórce macierzystej', 'różna (crossing-over, losowe rozchodzenie)'],
          ['Gdzie u człowieka', 'komórki somatyczne', 'jądra i jajniki'],
          ['Znaczenie', 'wzrost, regeneracja, rozmnażanie bezpłciowe', 'powstawanie gamet, zmienność'],
        ], { szerokosci: [180, 230, 230] });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Ile chromosomów ma komórka somatyczna człowieka?', opcje: ['23', '46', '44', '92'], poprawna: 1, wyjasnienie: '2n = 46, czyli 23 pary.' },
      { typ: 'gapfill', poziom: 'latwy', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Człowiek ma 22 pary {{luka1}} i jedną parę chromosomów płci, czyli {{luka2}}.', odpowiedziLuk: { luka1: ['autosomów'], luka2: ['heterosomów'] }, wyjasnienie: 'Autosomy — 22 pary, heterosomy (XX lub XY) — 1 para.' },
      { typ: 'ordering', poziom: 'sredni', punkty: 2, tresc: 'Uporządkuj etapy mitozy.', elementy: ['Profaza', 'Metafaza', 'Anafaza', 'Telofaza'], wyjasnienie: 'Profaza → metafaza → anafaza → telofaza (potem cytokineza).' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj etap mitozy do opisu.', dopasowanie: { lewa: ['Profaza', 'Metafaza', 'Anafaza', 'Telofaza'], prawa: ['Chromatydy siostrzane wędrują do przeciwnych biegunów', 'Odtwarzają się jądra komórkowe', 'Chromosomy kondensują, zanika otoczka jądrowa', 'Chromosomy ustawiają się w płaszczyźnie równikowej'], pary: [2, 3, 0, 1] }, wyjasnienie: 'Profaza — kondensacja; metafaza — płaszczyzna równikowa; anafaza — rozejście chromatyd; telofaza — nowe jądra.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie tabeli porównawczej wskaż, ile komórek potomnych i o jakiej liczbie chromosomów powstaje z komórki człowieka w mejozie.', diagramId: 'd-t402-porownanie', opcje: ['2 komórki po 46 chromosomów', '4 komórki po 23 chromosomy', '4 komórki po 46 chromosomów', '2 komórki po 23 chromosomy'], poprawna: 1, wyjasnienie: 'Mejoza: 2n = 46 → 4 komórki n = 23.', umiejetnosci: ['diagram'] },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz procesy, które zachodzą dzięki mitozie.', opcje: ['Wzrost organizmu', 'Gojenie się rany', 'Wytworzenie haploidalnych gamet', 'Rozmnażanie bezpłciowe (np. pączkowanie)', 'Odnawianie naskórka'], poprawna: [0, 1, 3, 4], wyjasnienie: 'Gamety powstają w wyniku mejozy. Wzrost, regeneracja, rozmnażanie bezpłciowe i odnowa naskórka — dzięki mitozie.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Komórki powstałe w wyniku mitozy są genetycznie identyczne z komórką macierzystą.', poprawna: 0, wyjasnienie: 'Prawda — mitoza wiernie rozdziela skopiowany materiał genetyczny.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Komórka pewnego zwierzęcia ma 2n = 16. Ile chromosomów będzie w jego gamecie i ile w komórce skóry?', opcje: ['Gameta 16, skóra 8', 'Gameta 8, skóra 16', 'Gameta 8, skóra 8', 'Gameta 32, skóra 16'], poprawna: 1, wyjasnienie: 'Gamety są haploidalne (n = 8), komórki ciała diploidalne (2n = 16).', umiejetnosci: ['analiza'] },
      { typ: 'chart', poziom: 'trudny', punkty: 2, tresc: 'Wykres przedstawia ilość DNA w jądrze komórki w kolejnych etapach (j.u. — jednostki umowne). Który proces zaszedł między etapem 1 a 2?', wykres: { typ: 'slupkowy', tytul: 'Ilość DNA w jądrze komórki', jednostka: 'j.u.', dane: [{ etykieta: '1: początek interfazy', wartosc: 2 }, { etykieta: '2: koniec interfazy', wartosc: 4 }, { etykieta: '3: metafaza', wartosc: 4 }, { etykieta: '4: po podziale', wartosc: 2 }] }, opcje: ['Mitoza', 'Replikacja DNA', 'Cytokineza', 'Zapłodnienie'], poprawna: 1, wyjasnienie: 'Ilość DNA podwaja się (2 → 4) w interfazie — to replikacja. Po podziale wraca do 2 j.u. (mitoza).', umiejetnosci: ['wykres', 'analiza'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Wyjaśnij, dlaczego gdyby gamety powstawały przez mitozę, a nie przez mejozę, liczba chromosomów podwajałaby się w każdym pokoleniu.', odpowiedzWzorcowa: 'Mitoza nie zmienia liczby chromosomów, więc gamety miałyby 2n = 46 chromosomów. Przy zapłodnieniu połączyłyby się dwie takie gamety i zygota miałaby 92 chromosomy (4n), a w następnym pokoleniu — dwa razy więcej. Mejoza zmniejsza liczbę chromosomów o połowę (n = 23), dzięki czemu po zapłodnieniu zygota ma znowu 2n = 46.', kryteria: ['Wskazano, że gamety z mitozy byłyby diploidalne (2n), więc zygota miałaby 4n', 'Wskazano, że mejoza redukuje liczbę chromosomów do n, co utrzymuje stałe 2n po zapłodnieniu'], wyjasnienie: 'Kluczowe znaczenie mejozy dla stałości liczby chromosomów w pokoleniach.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Chromosomy homologiczne to:', opcje: ['dwie identyczne chromatydy jednego chromosomu', 'para chromosomów o tej samej budowie i tych samych genach, pochodzących od matki i od ojca', 'chromosomy X i Y u kobiety', 'wszystkie autosomy'], poprawna: 1, wyjasnienie: 'Homologi pochodzą od różnych rodziców i mają te same geny (choć mogą mieć różne allele).' },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Który proces w mejozie jest głównym źródłem nowych kombinacji alleli na jednym chromosomie?', opcje: ['Replikacja DNA', 'Crossing-over', 'Cytokineza', 'Kondensacja chromatyny'], poprawna: 1, wyjasnienie: 'Crossing-over to wymiana odcinków między chromosomami homologicznymi — powstają nowe zestawy alleli.' },
    ],
    fiszki: [
      ['Chromatydy siostrzane', 'Dwie identyczne kopie DNA chromosomu, połączone centromerem.'],
      ['2n i n u człowieka', 'Komórki ciała 2n = 46; gamety n = 23.'],
      ['Autosomy', '22 pary chromosomów jednakowych u obu płci.'],
      ['Heterosomy', 'Chromosomy płci: XX (kobieta), XY (mężczyzna).'],
      ['Kariotyp', 'Uporządkowany zestaw chromosomów komórki.'],
      ['Etapy mitozy', 'Profaza, metafaza, anafaza, telofaza (+ cytokineza).'],
      ['Wynik mitozy', '2 komórki 2n, identyczne genetycznie.'],
      ['Wynik mejozy', '4 komórki n, różne genetycznie.'],
      ['Znaczenie mitozy', 'Wzrost, regeneracja, rozmnażanie bezpłciowe.'],
      ['Znaczenie mejozy', 'Gamety, stała liczba chromosomów w pokoleniach, zmienność.'],
      ['Crossing-over', 'Wymiana odcinków między homologami w mejozie I.'],
      ['Interfaza', 'Najdłuższa faza cyklu: wzrost komórki i replikacja DNA.'],
    ],
  });
})();
