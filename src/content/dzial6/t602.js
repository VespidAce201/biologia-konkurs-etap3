(function () {
  'use strict';
  window.App.content.temat('t602', 'd6', {
    lekcja: {
      tytul: 'Populacja i jej cechy',
      wprowadzenie:
        'Populacja to grupa osobników jednego gatunku, żyjących w tym samym czasie na określonym terenie i mogących się ze sobą krzyżować. Populacja ma cechy, których nie ma pojedynczy osobnik: liczebność, zagęszczenie, rozrodczość, śmiertelność oraz strukturę przestrzenną, wiekową i płciową.',
      sekcje: [
        {
          naglowek: 'Liczebność, zagęszczenie, rozrodczość i śmiertelność',
          akapity: [
            'Liczebność to liczba osobników w populacji. Zagęszczenie to liczba osobników przypadająca na jednostkę powierzchni lub objętości (np. 5 saren na km², 200 rozwielitek na litr wody). Zagęszczenie = liczebność : powierzchnia.',
            'Rozrodczość to liczba nowych osobników, które pojawiają się w populacji w określonym czasie (np. w ciągu roku), a śmiertelność — liczba osobników, które w tym czasie giną. Liczebność populacji zmienia się także przez migracje: imigrację (napływ osobników) i emigrację (odpływ). Populacja rośnie, gdy rozrodczość + imigracja > śmiertelność + emigracja.',
            'Liczebność populacji ograniczają m.in. ilość pokarmu i miejsca, drapieżniki, pasożyty i choroby, warunki pogodowe. Do szacowania liczebności stosuje się np. metodę powierzchni próbnych (liczenie osobników na kilku poletkach i przeliczenie na całą powierzchnię) lub metodę złowienia–znakowania–ponownego złowienia.',
          ],
        },
        {
          naglowek: 'Struktura przestrzenna',
          diagramId: 'd-t602-rozmieszczenie',
          akapity: [
            'Rozmieszczenie skupiskowe — najczęstsze w przyrodzie; osobniki tworzą grupy (stada, ławice, kępy roślin), np. tam, gdzie jest pokarm lub odpowiednie warunki. Rozmieszczenie równomierne — osobniki są w podobnych odległościach od siebie, np. przy silnej konkurencji lub obronie terytoriów (pingwiny w kolonii, drzewa w sadzie). Rozmieszczenie losowe — rzadkie, gdy warunki są jednorodne, a osobniki na siebie nie wpływają (np. mniszek lekarski na łące).',
          ],
        },
        {
          naglowek: 'Struktura wiekowa i płciowa',
          diagramId: 'd-t602-piramidy',
          akapity: [
            'Struktura wiekowa to udział osobników w różnym wieku (przedrozrodczych, rozrodczych i porozrodczych). Przedstawia się ją jako piramidę wieku. Populacja rozwijająca się ma szeroką podstawę piramidy (dużo młodych osobników) — jej liczebność będzie rosła. Populacja stabilna ma podobny udział grup wiekowych. Populacja wymierająca (zanikająca) ma wąską podstawę — mało młodych, przewaga starych osobników.',
            'Struktura płciowa to stosunek liczby samców do samic. Ma duże znaczenie dla rozrodczości — np. przy przewadze samic w gatunkach poligamicznych populacja może szybko rosnąć.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Populacja', definicja: 'Osobniki jednego gatunku żyjące w tym samym czasie na tym samym terenie, mogące się krzyżować.' },
        { termin: 'Zagęszczenie', definicja: 'Liczba osobników na jednostkę powierzchni lub objętości.' },
        { termin: 'Rozrodczość', definicja: 'Liczba nowych osobników pojawiających się w populacji w jednostce czasu.' },
        { termin: 'Śmiertelność', definicja: 'Liczba osobników ginących w populacji w jednostce czasu.' },
        { termin: 'Struktura wiekowa', definicja: 'Udział osobników w różnych grupach wiekowych (przedrozrodczej, rozrodczej, porozrodczej).' },
        { termin: 'Rozmieszczenie skupiskowe', definicja: 'Osobniki tworzą skupiska — najczęstszy typ rozmieszczenia w przyrodzie.' },
      ],
      zapamietajRoznice: [
        { a: 'Liczebność', b: 'Zagęszczenie', roznica: 'Liczebność — ogólna liczba osobników. Zagęszczenie — liczba osobników na jednostkę powierzchni/objętości.' },
        { a: 'Populacja rozwijająca się', b: 'Populacja wymierająca', roznica: 'Rozwijająca się — przewaga osobników młodych (szeroka podstawa piramidy). Wymierająca — przewaga starych, mało młodych (wąska podstawa).' },
      ],
      uwazajNa: [
        'Dwie populacje o tej samej liczebności mogą mieć różne zagęszczenie — jeśli zajmują różną powierzchnię.',
        'Najczęstszy typ rozmieszczenia w przyrodzie to skupiskowy, a nie równomierny.',
      ],
      musiszWiedziec: [
        'Zagęszczenie = liczebność / powierzchnia (lub objętość).',
        'Wzrost populacji: rozrodczość + imigracja > śmiertelność + emigracja.',
      ],
    },
    diagramy: {
      'd-t602-rozmieszczenie': function (k) {
        var w = 680, h = 260;
        var inner = k.frameTitle(w, 'Typy rozmieszczenia osobników w populacji');
        function ramka(x, tytul) {
          inner += k.rect(x, 50, 190, 160, { fill: '#ffffff', stroke: '#8a9b93' });
          inner += k.text(x + 95, 232, tytul, { anchor: 'middle', weight: 700, size: 12.5 });
        }
        ramka(25, 'skupiskowe');
        ramka(245, 'równomierne');
        ramka(465, 'losowe');
        [[60, 80], [70, 92], [52, 98], [80, 84], [64, 106], [150, 160], [162, 170], [140, 172], [158, 184], [170, 156], [120, 120], [110, 130]].forEach(function (p) { inner += k.circle(p[0], p[1], 5, { fill: '#2a6f97', stroke: '#2a6f97' }); });
        for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) inner += k.circle(275 + c * 43, 75 + r * 38, 5, { fill: '#4a9c2f', stroke: '#4a9c2f' });
        [[490, 70], [540, 95], [620, 80], [505, 140], [580, 130], [640, 170], [520, 190], [600, 195], [560, 65], [470, 175], [630, 120], [550, 165]].forEach(function (p) { inner += k.circle(p[0], p[1], 5, { fill: '#d9622b', stroke: '#d9622b' }); });
        return k.svg(w, h, inner);
      },
      'd-t602-piramidy': function (k) {
        var w = 680, h = 270;
        var inner = k.frameTitle(w, 'Piramidy wieku populacji');
        function piramida(x0, szer, tytul, kolor) {
          var hh = 34;
          szer.forEach(function (s, i) {
            var y = 190 - (i + 1) * hh;
            inner += k.rect(x0 - s / 2, y, s, hh - 4, { rx: 2, fill: kolor[0], stroke: kolor[1] });
          });
          inner += k.text(x0, 222, tytul, { anchor: 'middle', weight: 700, size: 12.5 });
        }
        piramida(120, [170, 120, 80, 40], 'A — rozwijająca się', ['#e4f5ec', '#4a9c2f']);
        piramida(340, [110, 108, 104, 90], 'B — stabilna', ['#e5f0f7', '#2a6f97']);
        piramida(560, [50, 90, 130, 120], 'C — wymierająca', ['#fbe8e6', '#c0392b']);
        inner += k.text(w / 2, 250, 'Dolny pasek — osobniki najmłodsze (przedrozrodcze), górny — najstarsze (porozrodcze).', { anchor: 'middle', size: 11.5, fill: '#5b6b64' });
        return k.svg(w, h, inner);
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Na łące o powierzchni 4 ha naliczono 200 kretowisk należących do 40 kretów. Jakie jest zagęszczenie populacji kretów?', opcje: ['10 kretów/ha', '50 kretów/ha', '40 kretów/ha', '160 kretów/ha'], poprawna: 0, wyjasnienie: 'Zagęszczenie = liczba osobników / powierzchnia = 40 / 4 ha = 10 kretów na hektar. Liczba kretowisk nie jest liczbą osobników.', umiejetnosci: ['analiza'] },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj typ rozmieszczenia do przykładu.', dopasowanie: { lewa: ['Skupiskowe', 'Równomierne', 'Losowe'], prawa: ['Mniszek lekarski na jednorodnej łące', 'Ławica śledzi', 'Drzewa w sadzie'], pary: [1, 2, 0] }, wyjasnienie: 'Ławica — skupiska; sad — równomierne; mniszek na jednorodnej łące — losowe.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Która piramida wieku przedstawia populację, której liczebność w przyszłości spadnie?', diagramId: 'd-t602-piramidy', opcje: ['A', 'B', 'C', 'Żadna'], poprawna: 2, wyjasnienie: 'C — mało osobników młodych, przewaga starszych: populacja wymierająca.', umiejetnosci: ['diagram', 'analiza'] },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Najczęstszym typem rozmieszczenia osobników w przyrodzie jest rozmieszczenie równomierne.', poprawna: 1, wyjasnienie: 'Fałsz — najczęstsze jest rozmieszczenie skupiskowe.' },
      { typ: 'single', poziom: 'sredni', punkty: 2, tresc: 'W populacji saren w ciągu roku urodziło się 30 osobników, padło 20, przywędrowało 5, a odeszło 10. Jak zmieniła się liczebność populacji?', opcje: ['Wzrosła o 5', 'Spadła o 5', 'Wzrosła o 15', 'Nie zmieniła się'], poprawna: 3, wyjasnienie: '30 + 5 − 20 − 10 = 5 − 5 = 0 → liczebność się nie zmieniła.', umiejetnosci: ['analiza'] },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz cechy, które ma populacja, a nie ma pojedynczy osobnik.', opcje: ['Zagęszczenie', 'Rozrodczość', 'Masa ciała', 'Struktura wiekowa', 'Długość życia'], poprawna: [0, 1, 3], wyjasnienie: 'Zagęszczenie, rozrodczość i struktura wiekowa dotyczą grupy. Masa i długość życia to cechy osobnika.' },
      { typ: 'chart', poziom: 'trudny', punkty: 2, tresc: 'Wykres przedstawia liczebność populacji zajęcy w kolejnych latach. W którym okresie rozrodczość była wyraźnie większa od śmiertelności (przy braku migracji)?', wykres: { typ: 'liniowy', tytul: 'Liczebność populacji zajęcy', jednostka: 'osobniki', dane: [{ etykieta: '2018', wartosc: 120 }, { etykieta: '2019', wartosc: 125 }, { etykieta: '2020', wartosc: 190 }, { etykieta: '2021', wartosc: 260 }, { etykieta: '2022', wartosc: 180 }, { etykieta: '2023', wartosc: 175 }] }, opcje: ['2018–2019', '2019–2021', '2021–2022', '2022–2023'], poprawna: 1, wyjasnienie: 'W latach 2019–2021 liczebność silnie rosła (125 → 260), więc przyrost naturalny był dodatni i duży.', umiejetnosci: ['wykres', 'analiza'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Uczniowie chcą oszacować liczebność populacji stokrotki na łące o powierzchni 1000 m². Opisz, jak mogą to zrobić metodą powierzchni próbnych.', odpowiedzWzorcowa: 'Wyznaczamy losowo kilka (np. 10) jednakowych poletek, np. 1 m × 1 m, w różnych miejscach łąki. Na każdym liczymy stokrotki i obliczamy średnią liczbę roślin na 1 m² (zagęszczenie). Liczebność szacujemy, mnożąc średnie zagęszczenie przez powierzchnię łąki (1000 m²). Np. średnio 6 stokrotek/m² × 1000 m² = ok. 6000 stokrotek.', kryteria: ['Opisano wyznaczenie kilku losowo rozmieszczonych, jednakowych poletek i liczenie na nich osobników', 'Opisano obliczenie średniego zagęszczenia i przeliczenie na całą powierzchnię'], wyjasnienie: 'Im więcej poletek, tym dokładniejszy wynik.', umiejetnosci: ['doswiadczenie'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Napływ osobników do populacji to {{luka1}}, a odpływ to {{luka2}}.', odpowiedziLuk: { luka1: ['imigracja'], luka2: ['emigracja'] }, wyjasnienie: 'Imigracja zwiększa, emigracja zmniejsza liczebność.' },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Dlaczego dla przyszłości populacji ważniejsza jest liczba osobników przedrozrodczych niż porozrodczych?', opcje: ['Bo osobniki młode są większe', 'Bo to one w przyszłości będą się rozmnażać i zapewnią wzrost populacji', 'Bo osobniki porozrodcze szybciej się rozmnażają', 'Nie ma to znaczenia'], poprawna: 1, wyjasnienie: 'Młode osobniki wejdą w wiek rozrodczy — od ich liczby zależy przyszła rozrodczość.', umiejetnosci: ['przyczynowo-skutkowe'] },
    ],
    fiszki: [
      ['Populacja', 'Osobniki jednego gatunku, w tym samym czasie i miejscu, krzyżujące się.'],
      ['Zagęszczenie', 'Liczebność / powierzchnia (lub objętość).'],
      ['Rozrodczość i śmiertelność', 'Liczba osobników przybywających / ginących w jednostce czasu.'],
      ['Imigracja / emigracja', 'Napływ / odpływ osobników z populacji.'],
      ['Najczęstszy typ rozmieszczenia', 'Skupiskowe.'],
      ['Rozmieszczenie równomierne', 'Przy silnej konkurencji lub terytorializmie (np. drzewa w sadzie).'],
      ['Populacja rozwijająca się', 'Piramida wieku o szerokiej podstawie (dużo młodych).'],
      ['Populacja wymierająca', 'Piramida o wąskiej podstawie (mało młodych).'],
      ['Metoda powierzchni próbnych', 'Liczenie osobników na poletkach i przeliczenie na całą powierzchnię.'],
    ],
  });
})();
