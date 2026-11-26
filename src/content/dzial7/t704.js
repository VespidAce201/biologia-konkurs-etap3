(function () {
  'use strict';
  window.App.content.temat('t704', 'd7', {
    lekcja: {
      tytul: 'Transkrypcja i translacja — jak powstają białka',
      wprowadzenie:
        'Informacja genetyczna zapisana w DNA jest wykorzystywana do wytwarzania białek w dwóch etapach. Najpierw w transkrypcji powstaje kopia genu w postaci mRNA, a potem w translacji rybosomy „tłumaczą” sekwencję nukleotydów mRNA na sekwencję aminokwasów białka. Ten przepływ informacji (DNA → RNA → białko) to tzw. centralny dogmat biologii molekularnej. Ekspresja genu oznacza właśnie odczytanie informacji z genu i wytworzenie jego produktu.',
      sekcje: [
        {
          naglowek: 'Transkrypcja — przepisanie informacji z DNA na mRNA',
          diagramId: 'd-t704-przebieg',
          akapity: [
            'U eukariontów transkrypcja zachodzi w jądrze komórkowym. Enzym polimeraza RNA rozplata fragment DNA w obrębie genu i na podstawie JEDNEJ nici (matrycowej) syntetyzuje komplementarną cząsteczkę RNA. Obowiązuje zasada komplementarności, ale naprzeciw adeniny w DNA wbudowywany jest URACYL (A–U), a naprzeciw T — A, G — C, C — G.',
            'U eukariontów powstały pre-mRNA jest następnie obrabiany (dojrzewanie mRNA — m.in. wycinanie fragmentów niekodujących), a dojrzały mRNA przechodzi przez pory jądrowe do cytoplazmy, do rybosomów. U bakterii (bez jądra) transkrypcja i translacja zachodzą w cytoplazmie i mogą przebiegać jednocześnie.',
          ],
        },
        {
          naglowek: 'Translacja — synteza białka na rybosomie',
          akapity: [
            'Translacja zachodzi w cytoplazmie na rybosomach (wolnych lub związanych z siateczką śródplazmatyczną szorstką). Rybosom przesuwa się wzdłuż mRNA i odczytuje kolejne kodony (trójki nukleotydów). Każdy kodon odpowiada jednemu aminokwasowi (lub sygnałowi STOP).',
            'Aminokwasy dostarczane są przez tRNA. Każda cząsteczka tRNA ma z jednej strony antykodon — trójkę nukleotydów komplementarną do kodonu mRNA — a z drugiej przyłączony odpowiedni aminokwas. Gdy antykodon tRNA dopasuje się do kodonu, rybosom łączy przyniesiony aminokwas wiązaniem peptydowym z rosnącym łańcuchem.',
            'Translacja rozpoczyna się na kodonie START (AUG, kodującym metioninę) i kończy na jednym z kodonów STOP (UAA, UAG, UGA), które nie kodują żadnego aminokwasu. Powstały łańcuch polipeptydowy fałduje się, tworząc białko o określonej strukturze przestrzennej.',
          ],
        },
        {
          naglowek: 'Cechy kodu genetycznego',
          diagramId: 'd-t704-kod',
          akapity: [
            'Kod genetyczny jest: trójkowy (aminokwas kodowany przez 3 nukleotydy), jednoznaczny (dany kodon oznacza zawsze ten sam aminokwas), zdegenerowany (jeden aminokwas może być kodowany przez kilka różnych kodonów — 64 kodony dla 20 aminokwasów), uniwersalny (prawie taki sam u wszystkich organizmów), niezachodzący (kodony odczytywane są kolejno, bez nakładania się) i bezprzecinkowy (między kodonami nie ma przerw).',
          ],
        },
      ],
      pojecia: [
        { termin: 'Transkrypcja', definicja: 'Synteza RNA na matrycy jednej nici DNA przez polimerazę RNA; u eukariontów w jądrze.' },
        { termin: 'Translacja', definicja: 'Synteza łańcucha polipeptydowego na rybosomie na podstawie sekwencji kodonów mRNA.' },
        { termin: 'mRNA', definicja: 'Informacyjny RNA — przenosi informację o sekwencji aminokwasów z jądra do rybosomów.' },
        { termin: 'tRNA', definicja: 'Transportujący RNA — przynosi aminokwasy do rybosomu; ma antykodon.' },
        { termin: 'Antykodon', definicja: 'Trójka nukleotydów tRNA komplementarna do kodonu mRNA.' },
        { termin: 'Kodon START / STOP', definicja: 'AUG — rozpoczyna translację (metionina); UAA, UAG, UGA — kończą translację.' },
        { termin: 'Ekspresja genu', definicja: 'Proces odczytania informacji z genu i wytworzenia jego produktu (białka lub RNA).' },
      ],
      zapamietajRoznice: [
        { a: 'Transkrypcja', b: 'Translacja', roznica: 'Transkrypcja: DNA → mRNA, w jądrze, enzym polimeraza RNA. Translacja: mRNA → białko, w cytoplazmie na rybosomach, z udziałem tRNA.' },
        { a: 'Kodon', b: 'Antykodon', roznica: 'Kodon — trójka nukleotydów w mRNA. Antykodon — komplementarna trójka w tRNA.' },
        { a: 'Replikacja', b: 'Transkrypcja', roznica: 'Replikacja kopiuje całe DNA (obie nici) przed podziałem — powstaje DNA. Transkrypcja przepisuje fragment jednej nici (gen) — powstaje RNA z uracylem.' },
      ],
      uwazajNa: [
        'Kodony zapisuje się dla mRNA (z U), a nie dla DNA.',
        'Kodony STOP nie kodują aminokwasów — do nich nie przyłącza się żaden tRNA z aminokwasem.',
        'Zdegenerowany ≠ niejednoznaczny: kilka kodonów może oznaczać jeden aminokwas, ale jeden kodon nigdy nie oznacza dwóch różnych aminokwasów.',
      ],
      musiszWiedziec: [
        'DNA –(transkrypcja, jądro)→ mRNA –(translacja, rybosom)→ białko.',
        'Liczba nukleotydów w mRNA kodującym białko = liczba aminokwasów × 3 (+ 3 dla kodonu STOP).',
      ],
    },
    diagramy: {
      'd-t704-przebieg': function (k, s) {
        return s.przeplyw('Od genu do białka (komórka eukariotyczna)', [
          ['Gen w DNA', 'jądro komórkowe'],
          ['Transkrypcja', 'polimeraza RNA tworzy mRNA (A–U, T–A, G–C, C–G)'],
          ['Dojrzewanie mRNA', 'i wyjście przez pory jądrowe'],
          ['Translacja na rybosomie', 'odczyt kodonów od AUG'],
          ['tRNA przynoszą aminokwasy', 'antykodon pasuje do kodonu'],
          ['Łańcuch polipeptydowy', 'do kodonu STOP; fałdowanie w białko'],
        ], { naKolumny: 3 });
      },
      'd-t704-kod': function (k, s) {
        return s.tabela('Fragment tabeli kodu genetycznego (kodony mRNA)', ['Kodon', 'Aminokwas', 'Kodon', 'Aminokwas'], [
          ['AUG', 'metionina (START)', 'UUU, UUC', 'fenyloalanina'],
          ['GCU, GCC, GCA, GCG', 'alanina', 'AAA, AAG', 'lizyna'],
          ['GGU, GGC, GGA, GGG', 'glicyna', 'UGG', 'tryptofan'],
          ['UAU, UAC', 'tyrozyna', 'GAA, GAG', 'kwas glutaminowy'],
          ['CCU, CCC, CCA, CCG', 'prolina', 'UAA, UAG, UGA', 'STOP'],
        ], { szerokosci: [170, 150, 160, 160] });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Gdzie w komórce eukariotycznej zachodzi transkrypcja?', opcje: ['Na rybosomach', 'W jądrze komórkowym', 'W aparacie Golgiego', 'W lizosomach'], poprawna: 1, wyjasnienie: 'Transkrypcja — w jądrze; translacja — na rybosomach w cytoplazmie.' },
      { typ: 'single', poziom: 'sredni', punkty: 2, tresc: 'Fragment nici matrycowej DNA ma sekwencję: TAC GGA CTT. Jaka będzie sekwencja mRNA powstałego w transkrypcji?', opcje: ['ATG CCT GAA', 'AUG CCU GAA', 'UAC GGA CUU', 'TAC GGA CTT'], poprawna: 1, wyjasnienie: 'T→A, A→U, C→G, G→C: TAC → AUG, GGA → CCU, CTT → GAA.', umiejetnosci: ['analiza'] },
      { typ: 'diagram', poziom: 'trudny', punkty: 2, tresc: 'Korzystając z tabeli kodu, określ sekwencję aminokwasów kodowaną przez mRNA: AUG CCU GAA UAA.', diagramId: 'd-t704-kod', opcje: ['metionina – prolina – kwas glutaminowy', 'metionina – prolina – kwas glutaminowy – STOP-aminokwas', 'tyrozyna – glicyna – leucyna', 'metionina – alanina – lizyna'], poprawna: 0, wyjasnienie: 'AUG — metionina, CCU — prolina, GAA — kwas glutaminowy, UAA — STOP (nie koduje aminokwasu).', umiejetnosci: ['diagram', 'analiza'] },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj cząsteczkę do jej roli w syntezie białka.', dopasowanie: { lewa: ['mRNA', 'tRNA', 'rRNA (rybosom)', 'Polimeraza RNA'], prawa: ['Przynosi aminokwasy do rybosomu', 'Buduje rybosom, łączy aminokwasy', 'Syntetyzuje RNA na matrycy DNA', 'Przenosi informację z jądra do rybosomu'], pary: [3, 0, 1, 2] }, wyjasnienie: 'mRNA — informacja; tRNA — aminokwasy; rRNA — rybosom; polimeraza RNA — transkrypcja.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Kodon mRNA ma sekwencję GCA. Jaki jest antykodon tRNA, który się z nim połączy?', opcje: ['GCA', 'CGU', 'CGT', 'UGC'], poprawna: 1, wyjasnienie: 'Antykodon jest komplementarny: G–C, C–G, A–U → CGU.', umiejetnosci: ['analiza'] },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Kod genetyczny jest zdegenerowany, co oznacza, że jeden aminokwas może być kodowany przez kilka różnych kodonów.', poprawna: 0, wyjasnienie: 'Prawda — np. glicynę kodują 4 kodony (GGU, GGC, GGA, GGG).' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Białko zbudowane jest ze 150 aminokwasów. Ile co najmniej nukleotydów liczy kodujący je fragment mRNA (razem z kodonem STOP)?', opcje: ['150', '300', '450', '453'], poprawna: 3, wyjasnienie: '150 aminokwasów × 3 = 450 nukleotydów + 3 nukleotydy kodonu STOP = 453.', umiejetnosci: ['analiza'] },
      { typ: 'ordering', poziom: 'sredni', punkty: 2, tresc: 'Uporządkuj etapy prowadzące od genu do białka w komórce eukariotycznej.', elementy: ['Rozplecenie fragmentu DNA w obrębie genu', 'Synteza mRNA przez polimerazę RNA', 'Przejście mRNA przez pory jądrowe do cytoplazmy', 'Przyłączenie rybosomu do mRNA i odczyt kodonu START', 'Wydłużanie łańcucha aminokwasów dostarczanych przez tRNA', 'Zakończenie na kodonie STOP'], wyjasnienie: 'Transkrypcja w jądrze → transport mRNA → translacja na rybosomie.' },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Translacja zaczyna się na kodonie START o sekwencji {{luka1}}, który koduje aminokwas {{luka2}}.', odpowiedziLuk: { luka1: ['AUG'], luka2: ['metioninę', 'metionina'] }, wyjasnienie: 'AUG — metionina.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'W wyniku mutacji w genie kodon UGG (tryptofan) w mRNA zmienił się na UGA. Korzystając z tabeli kodu, przewidź skutek tej mutacji dla białka.', odpowiedzWzorcowa: 'UGA jest kodonem STOP. Translacja zakończy się w tym miejscu przedwcześnie — powstanie skrócony łańcuch polipeptydowy, bez wszystkich aminokwasów leżących dalej. Takie białko najczęściej nie będzie mogło prawidłowo się pofałdować i nie będzie pełnić swojej funkcji.', kryteria: ['Rozpoznano, że UGA to kodon STOP — translacja kończy się przedwcześnie', 'Podano skutek: skrócone, zwykle niefunkcjonalne białko'], wyjasnienie: 'To tzw. mutacja nonsensowna — łączy temat mutacji z translacją.', umiejetnosci: ['przyczynowo-skutkowe', 'analiza'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Dlaczego u bakterii translacja może zaczynać się, zanim zakończy się transkrypcja?', opcje: ['Bo bakterie nie mają rybosomów', 'Bo bakterie nie mają jądra — mRNA od razu znajduje się w cytoplazmie, gdzie są rybosomy', 'Bo bakterie nie mają DNA', 'Bo u bakterii białka powstają bez mRNA'], poprawna: 1, wyjasnienie: 'U prokariontów brak otoczki jądrowej oddzielającej DNA od rybosomów.', umiejetnosci: ['budowa-funkcja'] },
    ],
    fiszki: [
      ['Centralny dogmat', 'DNA → RNA → białko.'],
      ['Transkrypcja', 'DNA → mRNA; w jądrze; polimeraza RNA.'],
      ['Translacja', 'mRNA → białko; na rybosomach; tRNA przynosi aminokwasy.'],
      ['Komplementarność w transkrypcji', 'A–U, T–A, G–C, C–G.'],
      ['Antykodon', 'Trójka nukleotydów tRNA komplementarna do kodonu mRNA.'],
      ['Kodon START', 'AUG (metionina).'],
      ['Kodony STOP', 'UAA, UAG, UGA.'],
      ['Cechy kodu genetycznego', 'Trójkowy, jednoznaczny, zdegenerowany, uniwersalny, niezachodzący, bezprzecinkowy.'],
      ['Ile kodonów, ile aminokwasów?', '64 kodony (61 sensownych + 3 STOP), 20 aminokwasów.'],
      ['Ekspresja genu', 'Odczytanie informacji z genu i wytworzenie białka (lub RNA).'],
    ],
  });
})();
