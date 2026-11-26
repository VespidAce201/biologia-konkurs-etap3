(function () {
  'use strict';
  window.App.content.temat('t501', 'd5', {
    lekcja: {
      tytul: 'Istota ewolucji i źródła wiedzy o jej przebiegu',
      wprowadzenie:
        'Ewolucja biologiczna to proces stopniowych, kierunkowych zmian cech populacji organizmów z pokolenia na pokolenie, prowadzący do powstawania nowych gatunków. Wszystkie żyjące dziś organizmy pochodzą od wspólnego przodka, który żył ponad 3,5 mld lat temu. Teorię ewolucji drogą doboru naturalnego sformułował Karol Darwin („O powstawaniu gatunków”, 1859).',
      sekcje: [
        {
          naglowek: 'Na czym polega ewolucja',
          akapity: [
            'Ewolucji podlegają populacje, a nie pojedyncze osobniki — osobnik nie zmienia swoich genów w ciągu życia. Źródłem zmienności, na której działa ewolucja, są mutacje oraz rekombinacja genetyczna (crossing-over, losowe łączenie się gamet w rozmnażaniu płciowym). Dobór naturalny sprawia, że w populacji przybywa alleli, które zwiększają szanse przeżycia i rozrodu w danym środowisku.',
            'Ewolucja nie ma „celu” — nie dąży do doskonałości. Przystosowania są zawsze względne: cecha korzystna w jednym środowisku może być niekorzystna w innym.',
          ],
        },
        {
          naglowek: 'Dowody ewolucji',
          diagramId: 'd-t501-dowody',
          akapity: [
            'Paleontologiczne: skamieniałości (szczątki lub ślady organizmów zachowane w skałach) pokazują, że w dawnych epokach żyły inne organizmy niż dziś, a starsze warstwy skał zawierają prostsze formy. Formy przejściowe łączą cechy dwóch grup, np. archeopteryks (cechy gadów: zęby, długi ogon kostny, pazury na skrzydłach; cechy ptaków: pióra, skrzydła) czy tiktaalik (pomiędzy rybami a czworonogami). Tzw. żywe skamieniałości (np. latimeria, miłorząb) to organizmy, które niewiele zmieniły się przez miliony lat.',
            'Anatomii porównawczej: narządy homologiczne mają wspólne pochodzenie i podobny plan budowy, choć mogą pełnić różne funkcje (np. kończyna przednia człowieka, skrzydło nietoperza, płetwa wieloryba) — świadczą o wspólnym przodku (ewolucja dywergentna). Narządy analogiczne pełnią podobną funkcję, ale mają różne pochodzenie i budowę (np. skrzydło ptaka i skrzydło owada) — są efektem przystosowania do podobnego środowiska (konwergencja). Narządy szczątkowe straciły swoją pierwotną funkcję (np. kość ogonowa i wyrostek robaczkowy człowieka, kości miednicy u wieloryba).',
            'Biochemiczne i molekularne: wszystkie organizmy mają DNA, ten sam (uniwersalny) kod genetyczny, ATP jako nośnik energii i podobne białka. Im bliżej spokrewnione są gatunki, tym bardziej podobne są ich sekwencje DNA i białek. Embriologiczne: zarodki kręgowców we wczesnych stadiach są bardzo podobne (np. mają łuki skrzelowe i ogon). Biogeograficzne: rozmieszczenie organizmów na Ziemi (np. torbacze w Australii, zięby Darwina na Galapagos) wyjaśnia się izolacją i ewolucją w odrębnych warunkach.',
          ],
        },
        {
          naglowek: 'Powstawanie gatunków',
          akapity: [
            'Gatunek to grupa organizmów, które mogą się ze sobą krzyżować i wydawać płodne potomstwo. Nowe gatunki powstają najczęściej, gdy populacje zostaną od siebie oddzielone (izolacja geograficzna: góry, rzeka, morze). W odizolowanych populacjach gromadzą się inne mutacje i działa inny dobór, aż populacje różnią się tak bardzo, że nie mogą się już krzyżować (izolacja rozrodcza).',
          ],
        },
      ],
      pojecia: [
        { termin: 'Ewolucja biologiczna', definicja: 'Proces stopniowych zmian cech populacji organizmów w kolejnych pokoleniach, prowadzący do powstawania nowych gatunków.' },
        { termin: 'Skamieniałość', definicja: 'Szczątki lub ślady dawnych organizmów zachowane w skałach.' },
        { termin: 'Forma przejściowa', definicja: 'Organizm łączący cechy dwóch grup systematycznych, np. archeopteryks (gady–ptaki).' },
        { termin: 'Narządy homologiczne', definicja: 'Narządy o wspólnym pochodzeniu i planie budowy, mogące pełnić różne funkcje.' },
        { termin: 'Narządy analogiczne', definicja: 'Narządy pełniące podobną funkcję, ale o różnym pochodzeniu i budowie.' },
        { termin: 'Narządy szczątkowe', definicja: 'Narządy, które utraciły pierwotną funkcję w toku ewolucji (np. kość ogonowa człowieka).' },
        { termin: 'Gatunek', definicja: 'Grupa organizmów zdolnych do krzyżowania się i wydawania płodnego potomstwa.' },
      ],
      zapamietajRoznice: [
        { a: 'Narządy homologiczne', b: 'Narządy analogiczne', roznica: 'Homologiczne — wspólne pochodzenie, ta sama budowa, różne funkcje (dowód wspólnego przodka). Analogiczne — różne pochodzenie, podobna funkcja (efekt przystosowania do podobnych warunków).' },
      ],
      uwazajNa: [
        'Ewoluują POPULACJE, nie osobniki.',
        'Człowiek NIE pochodzi od szympansa — człowiek i szympans mają wspólnego przodka.',
        'Skrzydło ptaka i skrzydło nietoperza są homologiczne jako kończyny przednie kręgowców, ale skrzydło ptaka i owada — analogiczne.',
      ],
      musiszWiedziec: [
        'Dowody ewolucji: paleontologiczne, anatomii porównawczej, biochemiczne/molekularne, embriologiczne, biogeograficzne.',
        'Źródła zmienności: mutacje i rekombinacja; dobór naturalny utrwala cechy korzystne.',
      ],
    },
    diagramy: {
      'd-t501-dowody': function (k, s) {
        return s.karty('Dowody ewolucji', [
          ['Paleontologiczne', 'skamieniałości, formy przejściowe (archeopteryks, tiktaalik), żywe skamieniałości (latimeria)'],
          ['Anatomii porównawczej', 'narządy homologiczne, analogiczne i szczątkowe'],
          ['Biochemiczne i molekularne', 'uniwersalny kod genetyczny, podobieństwo DNA i białek, ATP u wszystkich organizmów'],
          ['Embriologiczne', 'podobieństwo zarodków kręgowców (łuki skrzelowe, ogon)'],
          ['Biogeograficzne', 'rozmieszczenie gatunków: torbacze w Australii, zięby z Galapagos'],
        ], { kolumny: 2 });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Kto sformułował teorię ewolucji drogą doboru naturalnego?', opcje: ['Grzegorz Mendel', 'Karol Darwin', 'Ludwik Pasteur', 'Robert Hooke'], poprawna: 1, wyjasnienie: 'Karol Darwin, „O powstawaniu gatunków” (1859).' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj przykład do rodzaju dowodu ewolucji.', dopasowanie: { lewa: ['Archeopteryks', 'Kończyna przednia człowieka i płetwa wieloryba', 'Uniwersalny kod genetyczny', 'Torbacze w Australii'], prawa: ['Biochemiczny', 'Biogeograficzny', 'Paleontologiczny', 'Anatomii porównawczej'], pary: [2, 3, 0, 1] }, wyjasnienie: 'Archeopteryks — skamieniałość; kończyny — homologia; kod — biochemia; torbacze — biogeografia.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Które narządy są analogiczne?', opcje: ['Ręka człowieka i skrzydło nietoperza', 'Skrzydło ptaka i skrzydło motyla', 'Płetwa foki i noga konia', 'Kończyna przednia kota i ręka człowieka'], poprawna: 1, wyjasnienie: 'Skrzydło ptaka (kończyna kręgowca) i skrzydło motyla (wytwór oskórka) pełnią tę samą funkcję, ale mają różne pochodzenie.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz narządy szczątkowe człowieka.', opcje: ['Kość ogonowa', 'Wyrostek robaczkowy', 'Mięśnie poruszające małżowiną uszną', 'Serce', 'Wątroba'], poprawna: [0, 1, 2], wyjasnienie: 'Kość ogonowa, wyrostek robaczkowy i szczątkowe mięśnie małżowiny to pozostałości po przodkach.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Ewolucji podlegają pojedyncze osobniki, które zmieniają swoje geny w ciągu życia.', poprawna: 1, wyjasnienie: 'Fałsz — ewoluują populacje; zmienia się częstość alleli w kolejnych pokoleniach.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Archeopteryks miał pióra i skrzydła, ale także zęby, długi kostny ogon i pazury na skrzydłach. O czym to świadczy?', opcje: ['Że ptaki pochodzą od ssaków', 'Że jest formą przejściową między gadami a ptakami', 'Że był gatunkiem latającego owada', 'Że ptaki nie są spokrewnione z gadami'], poprawna: 1, wyjasnienie: 'Połączenie cech gadzich i ptasich wskazuje na pokrewieństwo tych grup.' },
      { typ: 'table', poziom: 'trudny', punkty: 2, tresc: 'Tabela przedstawia liczbę różnic w sekwencji aminokwasów cytochromu c między człowiekiem a innymi organizmami. Który organizm jest najbliżej spokrewniony z człowiekiem?', tabela: { tytul: 'Liczba różnic w cytochromie c (w porównaniu z człowiekiem)', kolumny: ['Organizm', 'Liczba różnic'], wiersze: [['Szympans', 0], ['Rezus', 1], ['Pies', 11], ['Kura', 13], ['Drożdże', 45]] }, opcje: ['Szympans', 'Rezus', 'Pies', 'Drożdże'], poprawna: 0, wyjasnienie: 'Im mniej różnic w białkach, tym bliższe pokrewieństwo — szympans nie różni się od człowieka w tym białku.', umiejetnosci: ['tabela', 'analiza'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Źródłem zmienności genetycznej są {{luka1}} i rekombinacja, a cechy korzystne utrwala dobór {{luka2}}.', odpowiedziLuk: { luka1: ['mutacje'], luka2: ['naturalny'] }, wyjasnienie: 'Mutacje i rekombinacja dostarczają zmienności, dobór naturalny ją „sortuje”.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Gatunek to grupa organizmów, które:', opcje: ['żyją w tym samym miejscu', 'są do siebie podobne z wyglądu', 'mogą się krzyżować i wydawać płodne potomstwo', 'jedzą ten sam pokarm'], poprawna: 2, wyjasnienie: 'Biologiczna definicja gatunku opiera się na zdolności do wydania płodnego potomstwa (np. muł — potomek konia i osła — jest bezpłodny).' },
      { typ: 'ordering', poziom: 'trudny', punkty: 2, tresc: 'Uporządkuj etapy powstawania nowego gatunku przez izolację geograficzną.', elementy: ['Populacja wyjściowa zajmuje jeden obszar', 'Powstaje bariera geograficzna dzieląca populację', 'W rozdzielonych populacjach gromadzą się różne mutacje i działa inny dobór', 'Populacje różnią się tak bardzo, że nie mogą się krzyżować — powstają odrębne gatunki'], wyjasnienie: 'Izolacja geograficzna → odmienna ewolucja → izolacja rozrodcza → nowe gatunki.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Kończyna przednia człowieka, skrzydło nietoperza i płetwa wieloryba pełnią różne funkcje, ale są zbudowane z tych samych kości. Nazwij ten rodzaj narządów i wyjaśnij, o czym świadczy ich podobieństwo.', odpowiedzWzorcowa: 'Są to narządy homologiczne. Mają ten sam plan budowy (kość ramienna, kości przedramienia, nadgarstka, śródręcza i palców), ponieważ pochodzą od kończyny wspólnego przodka. W różnych środowiskach zostały przekształcone do różnych funkcji (chwytanie, lot, pływanie) — świadczy to o wspólnym pochodzeniu i ewolucji dywergentnej (rozbieżnej).', kryteria: ['Nazwano narządy homologicznymi', 'Wyjaśniono, że podobieństwo budowy świadczy o wspólnym przodku, a różne funkcje — o przystosowaniu do różnych środowisk'], wyjasnienie: 'Klasyczny dowód z anatomii porównawczej.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Kształt ciała rekina (ryba), ichtiozaura (wymarły gad) i delfina (ssak) jest bardzo podobny. Jak nazywamy zjawisko, które do tego doprowadziło?', opcje: ['Konwergencja (ewolucja zbieżna)', 'Dywergencja (ewolucja rozbieżna)', 'Dobór sztuczny', 'Mutacja chromosomowa'], poprawna: 0, wyjasnienie: 'Niespokrewnione grupy w podobnym środowisku (woda) wykształciły podobne przystosowania — opływowy kształt.' },
    ],
    fiszki: [
      ['Ewolucja biologiczna', 'Stopniowe zmiany cech populacji w kolejnych pokoleniach.'],
      ['Karol Darwin', 'Autor teorii doboru naturalnego; „O powstawaniu gatunków” (1859).'],
      ['Archeopteryks', 'Forma przejściowa gady–ptaki (pióra + zęby, ogon kostny, pazury).'],
      ['Narządy homologiczne', 'Wspólne pochodzenie, różne funkcje — np. ręka, skrzydło nietoperza, płetwa wieloryba.'],
      ['Narządy analogiczne', 'Podobna funkcja, różne pochodzenie — np. skrzydło ptaka i owada.'],
      ['Narządy szczątkowe człowieka', 'Kość ogonowa, wyrostek robaczkowy, mięśnie małżowiny usznej.'],
      ['Dowód biochemiczny', 'Uniwersalny kod genetyczny, podobieństwo DNA i białek.'],
      ['Żywe skamieniałości', 'Latimeria, miłorząb, hatteria — mało zmienione przez miliony lat.'],
      ['Konwergencja', 'Podobne cechy u niespokrewnionych grup w podobnym środowisku.'],
      ['Izolacja geograficzna', 'Rozdzielenie populacji barierą — prowadzi do powstania nowych gatunków.'],
    ],
  });
})();
