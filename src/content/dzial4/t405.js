(function () {
  'use strict';
  window.App.content.temat('t405', 'd4', {
    lekcja: {
      tytul: 'Mutacje, nowotwory i choroby genetyczne',
      wprowadzenie:
        'Mutacje to trwałe, dziedziczne zmiany w materiale genetycznym. Mogą dotyczyć pojedynczego genu, struktury chromosomu lub liczby chromosomów. Są źródłem zmienności, na której działa dobór naturalny, ale mogą też prowadzić do chorób genetycznych i nowotworów.',
      sekcje: [
        {
          naglowek: 'Rodzaje mutacji',
          diagramId: 'd-t405-rodzaje',
          akapity: [
            'Mutacje genowe (punktowe) zmieniają sekwencję nukleotydów w obrębie genu — np. zamiana jednej zasady na inną, wypadnięcie (delecja) lub wstawienie nukleotydu. Mogą zmienić budowę kodowanego białka, a więc jego funkcję. Przykładem jest mutacja w genie CFTR powodująca mukowiscydozę.',
            'Mutacje chromosomowe strukturalne zmieniają budowę chromosomu (utrata, podwojenie, odwrócenie lub przeniesienie fragmentu). Mutacje chromosomowe liczbowe zmieniają liczbę chromosomów — np. trisomia (dodatkowy chromosom w parze). Najczęściej wynikają z nieprawidłowego rozejścia się chromosomów w mejozie.',
            'Mutacje w komórkach somatycznych dotyczą tylko danego organizmu (mogą np. prowadzić do nowotworu) i nie są przekazywane potomstwu. Mutacje w komórkach rozrodczych (gametach) mogą być dziedziczone.',
          ],
        },
        {
          naglowek: 'Przyczyny mutacji — czynniki mutagenne',
          akapity: [
            'Mutacje mogą powstawać samorzutnie (błędy podczas replikacji DNA) lub pod wpływem czynników mutagennych. Mutageny fizyczne: promieniowanie jonizujące (rentgenowskie, gamma), promieniowanie UV, wysoka temperatura. Mutageny chemiczne: substancje smoliste w dymie tytoniowym, azbest, benzen, niektóre barwniki i środki ochrony roślin, aflatoksyny (toksyny pleśni). Mutageny biologiczne: niektóre wirusy (np. HPV, wirusy zapalenia wątroby typu B i C).',
          ],
        },
        {
          naglowek: 'Nowotwory',
          diagramId: 'd-t405-nowotwor',
          akapity: [
            'Nowotwór powstaje, gdy w komórce nagromadzą się mutacje w genach kontrolujących podziały komórkowe. Komórka zaczyna dzielić się w sposób niekontrolowany, nie reaguje na sygnały hamujące i nie obumiera. Powstaje guz. Nowotwory łagodne rosną powoli, nie naciekają sąsiednich tkanek i nie tworzą przerzutów. Nowotwory złośliwe rosną szybko, niszczą sąsiednie tkanki, a ich komórki mogą przedostawać się do krwi lub limfy i tworzyć przerzuty w innych narządach.',
            'Profilaktyka: unikanie mutagenów (niepalenie, ochrona przed UV, ostrożność z chemikaliami), zdrowa dieta bogata w warzywa i owoce, ruch, szczepienia (HPV, WZW B) oraz badania przesiewowe (mammografia, cytologia, kolonoskopia, samobadanie piersi i jąder). Wcześnie wykryty nowotwór można często wyleczyć.',
          ],
        },
        {
          naglowek: 'Choroby genetyczne: mukowiscydoza i zespół Downa',
          akapity: [
            'Mukowiscydoza jest chorobą jednogenową, dziedziczoną autosomalnie recesywnie (chorują osoby aa). Mutacja dotyczy genu kodującego białko transportujące jony chlorkowe przez błony komórkowe. W efekcie śluz w drogach oddechowych i przewodach trzustki jest gęsty i lepki — utrudnia oddychanie, sprzyja zakażeniom płuc i zaburza trawienie. Pot chorych jest bardzo słony (test potowy). Leczenie łagodzi objawy (fizjoterapia oddechowa, enzymy trzustkowe, nowoczesne leki).',
            'Zespół Downa to mutacja chromosomowa liczbowa — trisomia 21. pary chromosomów (kariotyp 47 chromosomów). Najczęściej powstaje wskutek nieprawidłowego rozejścia się chromosomów podczas mejozy u matki; ryzyko rośnie z wiekiem matki. Objawy: charakterystyczne rysy twarzy (skośne ustawienie oczu), niepełnosprawność intelektualna różnego stopnia, często wady serca, obniżone napięcie mięśni. Diagnozuje się go na podstawie kariotypu (także w badaniach prenatalnych).',
          ],
        },
      ],
      pojecia: [
        { termin: 'Mutacja', definicja: 'Trwała, dziedziczna zmiana w materiale genetycznym komórki.' },
        { termin: 'Mutacja genowa', definicja: 'Zmiana sekwencji nukleotydów w obrębie jednego genu (np. zamiana, delecja, insercja nukleotydu).' },
        { termin: 'Mutacja chromosomowa liczbowa', definicja: 'Zmiana liczby chromosomów w komórce, np. trisomia.' },
        { termin: 'Czynnik mutagenny (mutagen)', definicja: 'Czynnik fizyczny, chemiczny lub biologiczny zwiększający częstość mutacji.' },
        { termin: 'Nowotwór złośliwy', definicja: 'Niekontrolowany rozrost komórek, które naciekają sąsiednie tkanki i tworzą przerzuty.' },
        { termin: 'Trisomia', definicja: 'Obecność trzech chromosomów danej pary zamiast dwóch (np. trisomia 21 — zespół Downa).' },
      ],
      zapamietajRoznice: [
        { a: 'Mukowiscydoza', b: 'Zespół Downa', roznica: 'Mukowiscydoza — mutacja genowa, dziedziczona autosomalnie recesywnie. Zespół Downa — mutacja chromosomowa liczbowa (trisomia 21), zwykle powstaje na nowo podczas mejozy.' },
        { a: 'Nowotwór łagodny', b: 'Nowotwór złośliwy', roznica: 'Łagodny — rośnie powoli, otoczony torebką, bez przerzutów. Złośliwy — rośnie szybko, nacieka tkanki, daje przerzuty.' },
        { a: 'Mutacja somatyczna', b: 'Mutacja w gametach', roznica: 'Somatyczna dotyczy tylko danego organizmu (np. nowotwór), nie jest dziedziczona. Mutacja w komórce rozrodczej może zostać przekazana potomstwu.' },
      ],
      uwazajNa: [
        'Nie każda mutacja jest szkodliwa — część jest obojętna, a niektóre bywają korzystne (źródło zmienności dla ewolucji).',
        'Nowotwory zwykle NIE są dziedziczne — większość powstaje z mutacji w komórkach somatycznych w ciągu życia (choć istnieją dziedziczne predyspozycje).',
        'Zespół Downa to 47 chromosomów, nie 45.',
      ],
      musiszWiedziec: [
        'Mutageny: fizyczne (promieniowanie jonizujące, UV), chemiczne (dym tytoniowy, azbest, benzen), biologiczne (niektóre wirusy).',
        'Nowotwór = skutek mutacji w genach kontrolujących podziały komórkowe → niekontrolowane podziały.',
      ],
    },
    diagramy: {
      'd-t405-rodzaje': function (k, s) {
        return s.tabela('Rodzaje mutacji', ['Rodzaj', 'Na czym polega', 'Przykład'], [
          ['Genowa (punktowa)', 'zmiana sekwencji nukleotydów w genie', 'mukowiscydoza, albinizm, fenyloketonuria'],
          ['Chromosomowa strukturalna', 'zmiana budowy chromosomu (utrata, podwojenie, odwrócenie fragmentu)', 'zespół „kociego krzyku” (utrata fragmentu chromosomu 5)'],
          ['Chromosomowa liczbowa', 'zmiana liczby chromosomów', 'zespół Downa (trisomia 21)'],
        ], { szerokosci: [170, 250, 220] });
      },
      'd-t405-nowotwor': function (k, s) {
        return s.przeplyw('Powstawanie nowotworu', [
          ['Działanie mutagenów', 'np. dym tytoniowy, UV'],
          ['Mutacje w genach kontrolujących podziały', ''],
          ['Niekontrolowane podziały komórki', 'guz'],
          ['Naciekanie tkanek i przerzuty', 'nowotwór złośliwy'],
        ], { naKolumny: 4 });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Mutacja to:', opcje: ['każda zmiana wyglądu organizmu', 'trwała, dziedziczna zmiana materiału genetycznego', 'podział komórki', 'proces replikacji DNA'], poprawna: 1, wyjasnienie: 'Mutacja to trwała zmiana w DNA, przekazywana komórkom potomnym.' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj czynnik mutagenny do jego rodzaju.', dopasowanie: { lewa: ['Promieniowanie UV', 'Azbest', 'Wirus HPV', 'Promieniowanie rentgenowskie'], prawa: ['Biologiczny', 'Fizyczny (promieniowanie jonizujące)', 'Fizyczny (promieniowanie niejonizujące)', 'Chemiczny'], pary: [2, 3, 0, 1] }, wyjasnienie: 'UV i promienie X — fizyczne; azbest — chemiczny; HPV — biologiczny.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Zespół Downa jest wynikiem:', opcje: ['mutacji genowej w genie CFTR', 'trisomii 21. pary chromosomów', 'braku chromosomu X', 'zakażenia wirusem'], poprawna: 1, wyjasnienie: 'Trzy chromosomy 21 — mutacja chromosomowa liczbowa; 47 chromosomów.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Mutacje w komórkach somatycznych są przekazywane potomstwu.', poprawna: 1, wyjasnienie: 'Fałsz — potomstwu mogą być przekazane tylko mutacje w komórkach rozrodczych.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz cechy nowotworu złośliwego.', opcje: ['Niekontrolowane podziały komórek', 'Tworzenie przerzutów', 'Naciekanie sąsiednich tkanek', 'Zawsze powolny wzrost', 'Zawsze otoczenie torebką'], poprawna: [0, 1, 2], wyjasnienie: 'Powolny wzrost i torebka są cechami nowotworów łagodnych.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Dlaczego u chorych na mukowiscydozę często dochodzi do zakażeń płuc?', opcje: ['Bo mają za mało erytrocytów', 'Bo gęsty, lepki śluz zalega w drogach oddechowych i sprzyja rozwojowi bakterii', 'Bo nie mają pęcherzyków płucnych', 'Bo mają 47 chromosomów'], poprawna: 1, wyjasnienie: 'Wadliwe białko transportujące jony chlorkowe powoduje zagęszczenie śluzu, którego rzęski nie mogą usunąć.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'chart', poziom: 'trudny', punkty: 2, tresc: 'Wykres przedstawia częstość urodzeń dzieci z zespołem Downa w zależności od wieku matki. Wybierz poprawny wniosek.', wykres: { typ: 'slupkowy', tytul: 'Liczba urodzeń z zespołem Downa na 10 000 urodzeń', jednostka: 'na 10 000', dane: [{ etykieta: '20 lat', wartosc: 6 }, { etykieta: '25 lat', wartosc: 8 }, { etykieta: '30 lat', wartosc: 11 }, { etykieta: '35 lat', wartosc: 26 }, { etykieta: '40 lat', wartosc: 94 }, { etykieta: '45 lat', wartosc: 333 }] }, opcje: ['Ryzyko nie zależy od wieku matki', 'Ryzyko rośnie z wiekiem matki, szczególnie szybko po 35. roku życia', 'Ryzyko maleje z wiekiem matki', 'Ryzyko jest największe u matek 20-letnich'], poprawna: 1, wyjasnienie: 'Wraz z wiekiem rośnie częstość błędów w rozchodzeniu się chromosomów podczas mejozy w komórkach jajowych.', umiejetnosci: ['wykres', 'analiza'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Osoba z zespołem Downa ma w komórkach {{luka1}} chromosomów, a mukowiscydoza dziedziczy się w sposób autosomalny {{luka2}}.', odpowiedziLuk: { luka1: ['47'], luka2: ['recesywny'] }, wyjasnienie: '47 chromosomów (trisomia 21); mukowiscydoza — autosomalna recesywna.' },
      { typ: 'ordering', poziom: 'sredni', punkty: 2, tresc: 'Uporządkuj etapy powstawania nowotworu złośliwego.', elementy: ['Działanie czynnika mutagennego', 'Mutacje w genach kontrolujących podziały komórki', 'Niekontrolowane podziały — powstaje guz', 'Przedostanie się komórek do krwi lub limfy', 'Powstanie przerzutów w innych narządach'], wyjasnienie: 'Mutagen → mutacje → niekontrolowane podziały → rozsiew → przerzuty.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Wyjaśnij, dlaczego palenie tytoniu zwiększa ryzyko raka płuca. W odpowiedzi użyj pojęć: mutagen, mutacja, podziały komórkowe.', odpowiedzWzorcowa: 'Dym tytoniowy zawiera substancje smoliste, które są mutagenami chemicznymi. Działając na komórki nabłonka dróg oddechowych, powodują mutacje w DNA, w tym w genach kontrolujących podziały komórkowe. Gdy takich mutacji nagromadzi się dużo, komórki zaczynają dzielić się w sposób niekontrolowany i powstaje nowotwór — rak płuca.', kryteria: ['Wskazano, że dym zawiera mutageny chemiczne powodujące mutacje w DNA komórek płuc', 'Powiązano mutacje genów kontrolujących podziały z niekontrolowanymi podziałami i powstaniem nowotworu'], wyjasnienie: 'Regulamin wymaga znajomości mechanizmu powstawania nowotworów i czynników mutagennych.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Która metoda pozwala potwierdzić zespół Downa?', opcje: ['Test potowy', 'Badanie kariotypu', 'Pomiar ciśnienia krwi', 'Badanie grupy krwi'], poprawna: 1, wyjasnienie: 'Kariotyp pokazuje liczbę i budowę chromosomów — widać trzy chromosomy 21. Test potowy stosuje się w diagnostyce mukowiscydozy.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Które zachowanie NIE zmniejsza ryzyka nowotworów?', opcje: ['Stosowanie kremów z filtrem UV', 'Niepalenie tytoniu', 'Częste korzystanie z solarium', 'Szczepienie przeciw HPV'], poprawna: 2, wyjasnienie: 'Solarium to silne źródło promieniowania UV — zwiększa ryzyko czerniaka.' },
    ],
    fiszki: [
      ['Mutacja', 'Trwała, dziedziczna zmiana materiału genetycznego.'],
      ['Mutacja genowa', 'Zmiana sekwencji nukleotydów w genie (np. mukowiscydoza).'],
      ['Mutacja chromosomowa liczbowa', 'Zmiana liczby chromosomów (np. trisomia 21).'],
      ['Mutageny fizyczne', 'Promieniowanie jonizujące (X, gamma), UV.'],
      ['Mutageny chemiczne', 'Dym tytoniowy (substancje smoliste), azbest, benzen, aflatoksyny.'],
      ['Mutageny biologiczne', 'Niektóre wirusy (HPV, WZW B i C).'],
      ['Mechanizm nowotworu', 'Mutacje genów kontrolujących podziały → niekontrolowane podziały komórek.'],
      ['Przerzuty', 'Komórki nowotworu złośliwego przenoszone krwią/limfą do innych narządów.'],
      ['Mukowiscydoza', 'Autosomalna recesywna; gęsty śluz w płucach i trzustce; słony pot.'],
      ['Zespół Downa', 'Trisomia 21, 47 chromosomów; ryzyko rośnie z wiekiem matki.'],
      ['Czy mutacje somatyczne się dziedziczy?', 'Nie — dziedziczone są tylko mutacje w komórkach rozrodczych.'],
    ],
  });
})();
