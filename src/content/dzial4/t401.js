(function () {
  'use strict';
  window.App.content.temat('t401', 'd4', {
    lekcja: {
      tytul: 'DNA — budowa, rola i replikacja',
      wprowadzenie:
        'Kwas deoksyrybonukleinowy (DNA) jest nośnikiem informacji genetycznej wszystkich organizmów. Zapisana w nim informacja określa, jakie białka powstaną w komórce, a białka decydują o budowie i funkcjonowaniu organizmu. Dzięki replikacji DNA informacja jest wiernie przekazywana komórkom potomnym i kolejnym pokoleniom.',
      sekcje: [
        {
          naglowek: 'Budowa DNA',
          diagramId: 'd-t401-helisa',
          akapity: [
            'DNA jest polimerem zbudowanym z nukleotydów. Każdy nukleotyd składa się z cukru deoksyrybozy, reszty kwasu fosforowego i jednej z czterech zasad azotowych: adeniny (A), tyminy (T), guaniny (G) lub cytozyny (C).',
            'Cząsteczka DNA składa się z dwóch nici owiniętych wokół siebie w podwójną helisę (model Watsona i Cricka, 1953). Szkielet każdej nici tworzą naprzemiennie ułożone cukry i reszty fosforanowe, a zasady skierowane są do wnętrza helisy. Zasady obu nici łączą się wiązaniami wodorowymi zgodnie z zasadą komplementarności: A zawsze z T (dwa wiązania), G zawsze z C (trzy wiązania). Nici są więc komplementarne — znając sekwencję jednej, można odtworzyć drugą.',
            'W komórkach eukariotycznych DNA znajduje się głównie w jądrze komórkowym (tworzy chromosomy z białkami histonowymi), a niewielkie ilości — w mitochondriach i chloroplastach. U bakterii DNA ma postać kolistego chromosomu w cytoplazmie oraz plazmidów.',
          ],
        },
        {
          naglowek: 'Gen i kod genetyczny',
          akapity: [
            'Gen to fragment DNA zawierający informację o budowie jednego białka (lub cząsteczki RNA). O tym, jakie aminokwasy i w jakiej kolejności wejdą w skład białka, decyduje sekwencja nukleotydów. Każdy aminokwas jest kodowany przez trójkę nukleotydów — kodon. Zbiór zasad przyporządkowujących kodony aminokwasom to kod genetyczny; jest on uniwersalny (prawie taki sam u wszystkich organizmów), co jest jednym z dowodów wspólnego pochodzenia życia.',
            'Całość materiału genetycznego organizmu to genom. Komórka człowieka zawiera ok. 20 tysięcy genów kodujących białka, ale geny stanowią tylko kilka procent DNA.',
          ],
        },
        {
          naglowek: 'Replikacja DNA',
          diagramId: 'd-t401-replikacja',
          akapity: [
            'Replikacja (podwojenie DNA) zachodzi przed każdym podziałem komórki. Enzymy rozplatają podwójną helisę i rozrywają wiązania wodorowe między zasadami. Każda nić staje się matrycą: polimeraza DNA dobudowuje do niej nukleotydy zgodnie z zasadą komplementarności (A–T, G–C).',
            'W efekcie powstają dwie identyczne cząsteczki DNA, a każda z nich zawiera jedną nić „starą” (matrycową) i jedną „nową” — mówimy, że replikacja jest semikonserwatywna. Znaczenie replikacji: komórki potomne otrzymują taką samą informację genetyczną jak komórka macierzysta. Właśnie budowa podwójnej helisy (dwie komplementarne nici) umożliwia tak wierne kopiowanie.',
          ],
        },
        {
          naglowek: 'DNA a RNA',
          akapity: [
            'RNA (kwas rybonukleinowy) różni się od DNA: zawiera rybozę zamiast deoksyrybozy, uracyl (U) zamiast tyminy, jest zwykle jednoniciowy. W komórce występuje kilka rodzajów RNA: mRNA (przenosi informację z DNA do rybosomów), tRNA (przynosi aminokwasy) i rRNA (buduje rybosomy). Szczegóły syntezy białek omawia temat „Transkrypcja i translacja” w dziale treści poszerzonych.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Nukleotyd', definicja: 'Podstawowa jednostka budulcowa kwasów nukleinowych: cukier (deoksyryboza/ryboza) + reszta fosforanowa + zasada azotowa.' },
        { termin: 'Komplementarność zasad', definicja: 'Ścisłe dopasowanie par zasad: A–T (w RNA A–U) i G–C, połączonych wiązaniami wodorowymi.' },
        { termin: 'Gen', definicja: 'Fragment DNA zawierający informację o budowie białka lub cząsteczki RNA.' },
        { termin: 'Kodon', definicja: 'Trójka kolejnych nukleotydów (w mRNA) kodująca jeden aminokwas lub sygnał STOP.' },
        { termin: 'Replikacja', definicja: 'Proces podwojenia DNA przed podziałem komórki; semikonserwatywny — każda nowa cząsteczka ma jedną starą i jedną nową nić.' },
        { termin: 'Genom', definicja: 'Całość materiału genetycznego organizmu (komórki).' },
      ],
      zapamietajRoznice: [
        { a: 'DNA', b: 'RNA', roznica: 'DNA: deoksyryboza, tymina (T), dwie nici, przechowuje informację. RNA: ryboza, uracyl (U), zwykle jedna nić, uczestniczy w syntezie białek.' },
        { a: 'Gen', b: 'Chromosom', roznica: 'Gen to krótki fragment DNA z informacją o jednym białku. Chromosom to cała cząsteczka DNA (z białkami), zawierająca setki lub tysiące genów.' },
      ],
      uwazajNa: [
        'W DNA adenina łączy się z TYMINĄ, a w RNA — z URACYLEM.',
        'Między G i C są TRZY wiązania wodorowe, między A i T — dwa (dlatego DNA bogate w G–C jest trwalsze).',
        'Replikacja zachodzi PRZED podziałem komórki (w interfazie), a nie w trakcie podziału.',
      ],
      musiszWiedziec: [
        'Skoro A łączy się z T, a G z C, to w DNA dwuniciowym liczba A = liczba T, a liczba G = liczba C.',
        'Replikacja jest semikonserwatywna; jej znaczenie: wierne przekazanie informacji genetycznej komórkom potomnym.',
      ],
    },
    diagramy: {
      'd-t401-helisa': function (k) {
        var w = 680, h = 330;
        var inner = k.frameTitle(w, 'Fragment cząsteczki DNA (schemat „drabinki”)');
        var pary = [['A', 'T'], ['G', 'C'], ['T', 'A'], ['C', 'G'], ['A', 'T'], ['G', 'C']];
        var kol = { A: '#e4f5ec', T: '#fbe8e6', G: '#e5f0f7', C: '#fbf1dc' };
        pary.forEach(function (p, i) {
          var y = 50 + i * 40;
          inner += k.rect(130, y, 30, 28, { fill: '#eef1f0', stroke: '#8a9b93' });
          inner += k.circle(110, y + 14, 9, { fill: '#f1e9fb', stroke: '#8a4fbf' });
          inner += k.rect(165, y + 2, 70, 24, { fill: kol[p[0]] });
          inner += k.text(200, y + 19, p[0], { anchor: 'middle', weight: 800, size: 14 });
          inner += k.line(237, y + 14, 263, y + 14, { dash: '3 3', strokeWidth: 2 });
          inner += k.rect(265, y + 2, 70, 24, { fill: kol[p[1]] });
          inner += k.text(300, y + 19, p[1], { anchor: 'middle', weight: 800, size: 14 });
          inner += k.rect(340, y, 30, 28, { fill: '#eef1f0', stroke: '#8a9b93' });
          inner += k.circle(390, y + 14, 9, { fill: '#f1e9fb', stroke: '#8a4fbf' });
        });
        inner += k.leader(110, 64, 60, 64, 1);
        inner += k.leader(145, 104, 60, 124, 2);
        inner += k.leader(200, 144, 200, 300, 3);
        inner += k.leader(250, 184, 250, 300, 4);
        inner += k.multilineText(430, 80, ['1 — reszta kwasu fosforowego', '2 — deoksyryboza (cukier)', '3 — zasada azotowa', '4 — wiązania wodorowe', '', 'Pary zasad: A–T i G–C', '(zasada komplementarności)', '', 'Nukleotyd = 1 + 2 + 3'], { size: 12, lineHeight: 19 });
        return k.svg(w, h, inner);
      },
      'd-t401-replikacja': function (k, s) {
        return s.przeplyw('Replikacja DNA (semikonserwatywna)', [
          ['Rozplecenie helisy', 'enzymy rozrywają wiązania wodorowe między zasadami'],
          ['Nici jako matryce', 'każda stara nić służy za wzór'],
          ['Dobudowanie nowych nici', 'polimeraza DNA dołącza nukleotydy wg A–T, G–C'],
          ['Dwie identyczne cząsteczki DNA', 'każda: 1 nić stara + 1 nić nowa'],
        ], { naKolumny: 4 });
      },
    },
    pytania: [
      { typ: 'multiple', poziom: 'latwy', punkty: 2, tresc: 'Zaznacz składniki nukleotydu DNA.', opcje: ['Deoksyryboza', 'Ryboza', 'Reszta kwasu fosforowego', 'Zasada azotowa', 'Aminokwas'], poprawna: [0, 2, 3], wyjasnienie: 'Nukleotyd DNA: deoksyryboza + reszta fosforanowa + zasada azotowa (A, T, G lub C). Ryboza występuje w RNA.' },
      { typ: 'gapfill', poziom: 'latwy', punkty: 2, tresc: 'Uzupełnij zasadę komplementarności w DNA.', tekstZLuka: 'Adenina łączy się z {{luka1}}, a guanina z {{luka2}}.', odpowiedziLuk: { luka1: ['tyminą', 'T'], luka2: ['cytozyną', 'C'] }, wyjasnienie: 'A–T oraz G–C.' },
      { typ: 'single', poziom: 'sredni', punkty: 2, tresc: 'Jedna nić DNA ma sekwencję: ATGCCGTA. Jaka jest sekwencja nici komplementarnej?', opcje: ['TACGGCAT', 'ATGCCGTA', 'UACGGCAU', 'TAGCCGAT'], poprawna: 0, wyjasnienie: 'Każdą zasadę zastępujemy komplementarną: A→T, T→A, G→C, C→G: TACGGCAT. Uracyl występuje tylko w RNA.', umiejetnosci: ['analiza'] },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'W pewnym dwuniciowym DNA adenina stanowi 30% zasad. Ile procent stanowi cytozyna?', opcje: ['30%', '20%', '40%', '70%'], poprawna: 1, wyjasnienie: 'A = T = 30%, razem 60%. Na G + C zostaje 40%, a G = C, więc C = 20%.', umiejetnosci: ['analiza'] },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Co oznaczono na schemacie numerem 4?', diagramId: 'd-t401-helisa', opcje: ['Deoksyrybozę', 'Wiązania wodorowe między zasadami', 'Resztę kwasu fosforowego', 'Wiązanie peptydowe'], poprawna: 1, wyjasnienie: '4 — wiązania wodorowe łączące komplementarne zasady obu nici.', umiejetnosci: ['diagram'] },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Replikacja DNA jest semikonserwatywna — każda nowa cząsteczka zawiera jedną nić starą i jedną nową.', poprawna: 0, wyjasnienie: 'Prawda — stara nić służy jako matryca dla nowej.' },
      { typ: 'ordering', poziom: 'sredni', punkty: 2, tresc: 'Uporządkuj etapy replikacji DNA.', elementy: ['Rozplecenie podwójnej helisy', 'Rozerwanie wiązań wodorowych między zasadami', 'Dobudowanie komplementarnych nukleotydów do każdej nici', 'Powstanie dwóch identycznych cząsteczek DNA'], wyjasnienie: 'Helisa się rozplata, nici rozdzielają, do każdej dobudowywana jest nowa nić.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz cechy typowe dla RNA (a nie dla DNA).', opcje: ['Zawiera uracyl', 'Zawiera tyminę', 'Zawiera rybozę', 'Zwykle jest jednoniciowy', 'Tworzy podwójną helisę'], poprawna: [0, 2, 3], wyjasnienie: 'DNA: tymina, dwie nici, deoksyryboza. RNA: uracyl, ryboza, zwykle jedna nić.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Kodon to:', opcje: ['jeden nukleotyd', 'trójka nukleotydów kodująca aminokwas', 'cały gen', 'para zasad komplementarnych'], poprawna: 1, wyjasnienie: 'Kodon to trzy kolejne nukleotydy (w mRNA), odpowiadające jednemu aminokwasowi lub sygnałowi STOP.' },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Uniwersalność kodu genetycznego oznacza, że:', opcje: ['każdy organizm ma takie samo DNA', 'te same kodony oznaczają te same aminokwasy u prawie wszystkich organizmów', 'każdy gen koduje wszystkie białka', 'kod genetyczny zmienia się z wiekiem'], poprawna: 1, wyjasnienie: 'Dzięki temu np. bakteria może wytwarzać ludzką insulinę po wprowadzeniu do niej ludzkiego genu. Uniwersalność kodu świadczy o wspólnym pochodzeniu organizmów.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Wyjaśnij, w jaki sposób budowa DNA (podwójna helisa z komplementarnymi niciami) umożliwia wierne kopiowanie informacji genetycznej podczas replikacji.', odpowiedzWzorcowa: 'Nici DNA są komplementarne — naprzeciw A zawsze jest T, a naprzeciw G zawsze C. Po rozdzieleniu nici każda z nich jest matrycą: kolejność zasad w nici starej jednoznacznie wyznacza kolejność nukleotydów dobudowywanych w nici nowej. Dzięki temu powstają dwie cząsteczki identyczne z wyjściową.', kryteria: ['Wskazano komplementarność zasad (A–T, G–C)', 'Wyjaśniono, że każda nić jest matrycą jednoznacznie wyznaczającą sekwencję nowej nici'], wyjasnienie: 'Ten związek budowy z funkcją wprost wymienia regulamin III etapu (znaczenie podwójnej helisy w replikacji).', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'table', poziom: 'trudny', punkty: 2, tresc: 'Tabela przedstawia skład zasad w DNA czterech próbek. Która próbka NIE może pochodzić z dwuniciowego DNA?', tabela: { tytul: 'Zawartość zasad (%)', kolumny: ['Próbka', 'A', 'T', 'G', 'C'], wiersze: [['1', 30, 30, 20, 20], ['2', 22, 22, 28, 28], ['3', 25, 35, 25, 15], ['4', 15, 15, 35, 35]] }, opcje: ['1', '2', '3', '4'], poprawna: 2, wyjasnienie: 'W dwuniciowym DNA A = T i G = C. W próbce 3 A ≠ T (25 i 35) oraz G ≠ C — może to być np. DNA jednoniciowe (niektóre wirusy).', umiejetnosci: ['tabela', 'analiza'] },
    ],
    fiszki: [
      ['Nukleotyd DNA', 'Deoksyryboza + reszta fosforanowa + zasada (A, T, G, C).'],
      ['Zasada komplementarności', 'A–T (2 wiązania wodorowe), G–C (3 wiązania).'],
      ['Model podwójnej helisy', 'Watson i Crick, 1953.'],
      ['Gen', 'Fragment DNA z informacją o budowie białka (lub RNA).'],
      ['Kodon', 'Trójka nukleotydów kodująca aminokwas.'],
      ['Uniwersalność kodu', 'Te same kodony = te same aminokwasy u prawie wszystkich organizmów.'],
      ['Replikacja semikonserwatywna', 'Każda nowa cząsteczka DNA ma 1 starą i 1 nową nić.'],
      ['Kiedy zachodzi replikacja?', 'W interfazie, przed podziałem komórki.'],
      ['Enzym dobudowujący nić DNA', 'Polimeraza DNA.'],
      ['Różnice DNA i RNA', 'RNA: ryboza, uracyl, zwykle jedna nić.'],
      ['Gdzie jest DNA w komórce eukariotycznej?', 'W jądrze (chromosomy), mitochondriach i chloroplastach.'],
    ],
  });
})();
