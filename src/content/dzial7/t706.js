(function () {
  'use strict';
  window.App.content.temat('t706', 'd7', {
    lekcja: {
      tytul: 'Azotowe produkty przemiany materii u zwierząt',
      wprowadzenie:
        'Podczas rozkładu białek i kwasów nukleinowych powstaje amoniak (NH₃) — związek bardzo toksyczny, zwłaszcza dla układu nerwowego. Zwierzęta muszą go usuwać z organizmu. W zależności od środowiska życia i dostępności wody wydalają go jako amoniak, mocznik lub kwas moczowy.',
      sekcje: [
        {
          naglowek: 'Skąd się bierze amoniak',
          akapity: [
            'Aminokwasy, których organizm nie wykorzysta do budowy białek, są rozkładane, a ich część węglowa służy jako źródło energii. Odłączona od nich grupa aminowa (–NH₂) przekształca się w amoniak. Ponieważ amoniak jest silnie toksyczny, nie może gromadzić się w organizmie — musi zostać szybko usunięty lub zamieniony w mniej szkodliwy związek.',
          ],
        },
        {
          naglowek: 'Trzy sposoby wydalania azotu',
          diagramId: 'd-t706-tabela',
          akapity: [
            'Amoniak — wydalają go zwierzęta wodne (amonioteliczne): większość ryb kostnoszkieletowych, kijanki płazów, wiele bezkręgowców wodnych. Amoniak bardzo dobrze rozpuszcza się w wodzie i szybko dyfunduje przez skrzela lub skórę do otaczającej wody, która go rozcieńcza. Jego wydalanie wymaga więc dużych ilości wody, ale nie wymaga energii na przekształcenia.',
            'Mocznik — wydalają go ssaki (w tym człowiek), dorosłe płazy, ryby chrzęstnoszkieletowe (np. rekiny), żółwie wodne (ureoteliczne). Mocznik powstaje w wątrobie z amoniaku i CO₂ (w cyklu mocznikowym — cyklu ornitynowym), co wymaga energii (ATP). Jest około 100 000 razy mniej toksyczny od amoniaku, dobrze rozpuszcza się w wodzie i może być czasowo gromadzony w organizmie oraz wydalany w moczu bardziej stężonym — co pozwala oszczędzać wodę.',
            'Kwas moczowy — wydalają go ptaki, większość gadów (węże, jaszczurki) i owady lądowe (urikoteliczne). Jest najmniej toksyczny i prawie nierozpuszczalny w wodzie, więc może być wydalany w postaci półstałej pasty (biały składnik ptasich odchodów) z minimalną utratą wody. Jego wytworzenie wymaga najwięcej energii. Jest to przystosowanie do życia na lądzie i w suchych środowiskach, a także do rozwoju zarodka w jaju z twardą skorupą — kwas moczowy gromadzi się w jaju w postaci kryształów, nie zatruwając zarodka.',
          ],
        },
        {
          naglowek: 'Sposoby usuwania produktów azotowych z organizmu',
          akapity: [
            'U ryb kostnoszkieletowych amoniak usuwany jest głównie przez skrzela (dyfuzja do wody). U ssaków mocznik usuwają nerki (w moczu), a niewielkie ilości — skóra (z potem). U ptaków i gadów kwas moczowy wydalany jest przez nerki i usuwany przez kloakę razem z kałem. U owadów funkcję wydalniczą pełnią cewki Malpighiego. U człowieka kwas moczowy powstaje w niewielkich ilościach z rozkładu zasad purynowych (kwasów nukleinowych); jego nadmiar może odkładać się w stawach, powodując dnę moczanową.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Amoniak (NH₃)', definicja: 'Bardzo toksyczny produkt rozkładu aminokwasów; dobrze rozpuszczalny w wodzie; wydalany przez zwierzęta wodne.' },
        { termin: 'Mocznik', definicja: 'Produkt przekształcenia amoniaku w wątrobie (cykl mocznikowy); mało toksyczny, rozpuszczalny w wodzie; wydalany przez ssaki.' },
        { termin: 'Kwas moczowy', definicja: 'Najmniej toksyczny azotowy produkt przemiany materii, prawie nierozpuszczalny w wodzie; wydalany przez ptaki, gady, owady.' },
        { termin: 'Cykl mocznikowy (ornitynowy)', definicja: 'Szereg reakcji w wątrobie, w których z amoniaku i CO₂ powstaje mocznik; wymaga ATP.' },
        { termin: 'Cewki Malpighiego', definicja: 'Narządy wydalnicze owadów i pajęczaków, uchodzące do jelita.' },
      ],
      zapamietajRoznice: [
        { a: 'Amoniak', b: 'Kwas moczowy', roznica: 'Amoniak: najbardziej toksyczny, dobrze rozpuszczalny, wymaga dużo wody, mało energii — zwierzęta wodne. Kwas moczowy: najmniej toksyczny, nierozpuszczalny, prawie bez strat wody, najwięcej energii — zwierzęta lądowe żyjące w suchych warunkach, jajorodne z jajem w twardej skorupie.' },
      ],
      uwazajNa: [
        'Człowiek wydala głównie MOCZNIK; kwas moczowy powstaje u niego tylko z rozkładu zasad purynowych.',
        'Rodzaj wydalanego związku zależy przede wszystkim od dostępności wody w środowisku życia.',
        'Kijanka (w wodzie) wydala amoniak, a dorosła żaba — głównie mocznik: zmiana związana ze zmianą środowiska.',
      ],
      musiszWiedziec: [
        'Toksyczność: amoniak > mocznik > kwas moczowy. Zapotrzebowanie na wodę: amoniak > mocznik > kwas moczowy. Koszt energetyczny: kwas moczowy > mocznik > amoniak.',
        'Mocznik powstaje w wątrobie, a usuwany jest przez nerki.',
      ],
    },
    diagramy: {
      'd-t706-tabela': function (k, s) {
        return s.tabela('Azotowe produkty przemiany materii', ['Cecha', 'Amoniak', 'Mocznik', 'Kwas moczowy'], [
          ['Toksyczność', 'bardzo duża', 'mała', 'bardzo mała'],
          ['Rozpuszczalność w wodzie', 'bardzo dobra', 'dobra', 'prawie żadna'],
          ['Ilość wody potrzebnej do wydalenia', 'bardzo duża', 'umiarkowana', 'minimalna'],
          ['Koszt energetyczny wytworzenia', 'brak', 'średni (ATP)', 'duży'],
          ['Przykłady zwierząt', 'ryby kostnoszkieletowe, kijanki, bezkręgowce wodne', 'ssaki, dorosłe płazy, rekiny', 'ptaki, gady (węże, jaszczurki), owady'],
        ], { szerokosci: [170, 160, 150, 160] });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Który azotowy produkt przemiany materii jest najbardziej toksyczny?', opcje: ['Kwas moczowy', 'Mocznik', 'Amoniak', 'Woda'], poprawna: 2, wyjasnienie: 'Amoniak jest silnie toksyczny, dlatego wydalają go głównie zwierzęta wodne, które mogą go szybko rozcieńczyć.' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj zwierzę do głównego azotowego produktu przemiany materii, który wydala.', dopasowanie: { lewa: ['Karp', 'Człowiek', 'Gołąb'], prawa: ['Kwas moczowy', 'Mocznik', 'Amoniak'], pary: [2, 1, 0] }, wyjasnienie: 'Karp (ryba kostnoszkieletowa) — amoniak; człowiek — mocznik; gołąb — kwas moczowy.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie tabeli wskaż produkt, którego wydalanie wymaga najmniej wody.', diagramId: 'd-t706-tabela', opcje: ['Amoniak', 'Mocznik', 'Kwas moczowy', 'Wszystkie wymagają tyle samo'], poprawna: 2, wyjasnienie: 'Kwas moczowy jest prawie nierozpuszczalny — wydalany jako pasta z minimalną utratą wody.', umiejetnosci: ['diagram'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Gdzie u człowieka powstaje mocznik?', opcje: ['W nerkach', 'W wątrobie', 'W pęcherzu moczowym', 'W płucach'], poprawna: 1, wyjasnienie: 'Mocznik powstaje w wątrobie z amoniaku i CO₂ (cykl mocznikowy), a nerki go wydalają.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Kijanka żaby wydala głównie amoniak, a dorosła żaba — głównie mocznik.', poprawna: 0, wyjasnienie: 'Prawda — kijanka żyje w wodzie, dorosła żaba spędza dużo czasu na lądzie, gdzie musi oszczędzać wodę.' },
      { typ: 'ordering', poziom: 'sredni', punkty: 2, tresc: 'Uporządkuj azotowe produkty przemiany materii od NAJBARDZIEJ do NAJMNIEJ toksycznego.', elementy: ['Amoniak', 'Mocznik', 'Kwas moczowy'], wyjasnienie: 'Amoniak > mocznik > kwas moczowy.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Dlaczego wydalanie kwasu moczowego jest szczególnie korzystne dla zarodków ptaków i gadów rozwijających się w jaju z twardą skorupą?', opcje: ['Bo kwas moczowy jest źródłem energii dla zarodka', 'Bo nierozpuszczalny kwas moczowy gromadzi się w jaju w postaci kryształów i nie zatruwa zarodka, a jajo nie ma skąd pobierać wody do wydalania amoniaku', 'Bo kwas moczowy rozpuszcza skorupę jaja', 'Bo zarodki nie wytwarzają produktów azotowych'], poprawna: 1, wyjasnienie: 'W zamkniętym jaju nie ma możliwości usuwania odpadów — amoniak lub mocznik w roztworze byłyby toksyczne.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Amoniak powstaje podczas rozkładu {{luka1}}, a jego przekształcenie w mocznik zachodzi w {{luka2}}.', odpowiedziLuk: { luka1: ['aminokwasów', 'białek'], luka2: ['wątrobie'] }, wyjasnienie: 'Grupy aminowe aminokwasów → amoniak → (wątroba) mocznik.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Wyjaśnij, dlaczego ryby kostnoszkieletowe mogą wydalać amoniak, a ptaki tego nie robią. Odwołaj się do właściwości amoniaku i warunków życia tych zwierząt.', odpowiedzWzorcowa: 'Amoniak jest silnie toksyczny, ale bardzo dobrze rozpuszcza się w wodzie. Ryby żyją w wodzie — amoniak szybko dyfunduje przez skrzela do otoczenia i jest rozcieńczany, więc nie gromadzi się w organizmie, a ryba nie traci energii na jego przekształcanie. Ptaki żyją na lądzie, muszą oszczędzać wodę i mieć lekkie ciało — wydalanie amoniaku wymagałoby dużych ilości wody, dlatego przekształcają go w nierozpuszczalny kwas moczowy, wydalany prawie bez wody.', kryteria: ['Wskazano, że amoniak jest toksyczny i dobrze rozpuszczalny — wymaga dużo wody, łatwo usuwany w środowisku wodnym', 'Wskazano, że ptaki (ląd, oszczędzanie wody/lekkość) wydalają nierozpuszczalny kwas moczowy'], wyjasnienie: 'Związek między środowiskiem życia a sposobem wydalania.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Dna moczanowa (podagra) u człowieka polega na:', opcje: ['odkładaniu się kryształów kwasu moczowego w stawach', 'braku mocznika w moczu', 'nadmiarze amoniaku we krwi', 'uszkodzeniu cewek Malpighiego'], poprawna: 0, wyjasnienie: 'Nadmiar kwasu moczowego (z rozkładu zasad purynowych) krystalizuje w stawach, powodując silny ból i stan zapalny.' },
    ],
    fiszki: [
      ['Źródło amoniaku w organizmie', 'Rozkład aminokwasów (odłączenie grup aminowych).'],
      ['Amoniak — kto wydala?', 'Ryby kostnoszkieletowe, kijanki, bezkręgowce wodne.'],
      ['Mocznik — kto wydala?', 'Ssaki, dorosłe płazy, ryby chrzęstnoszkieletowe.'],
      ['Kwas moczowy — kto wydala?', 'Ptaki, gady (węże, jaszczurki), owady.'],
      ['Toksyczność produktów azotowych', 'Amoniak > mocznik > kwas moczowy.'],
      ['Gdzie powstaje mocznik?', 'W wątrobie (cykl mocznikowy, wymaga ATP).'],
      ['Narządy wydalnicze owadów', 'Cewki Malpighiego.'],
      ['Zaleta kwasu moczowego', 'Wydalanie prawie bez utraty wody; nie zatruwa zarodka w jaju.'],
      ['Dna moczanowa', 'Odkładanie kryształów kwasu moczowego w stawach.'],
    ],
  });
})();
