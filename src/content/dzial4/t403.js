(function () {
  'use strict';
  window.App.content.temat('t403', 'd4', {
    lekcja: {
      tytul: 'Dziedziczenie jednogenowe',
      wprowadzenie:
        'Genetyka klasyczna zaczęła się od doświadczeń Grzegorza Mendla (XIX w.) na grochu. Mendel wykazał, że cechy są przekazywane potomstwu za pomocą „czynników dziedzicznych” — dziś nazywamy je genami. W dziedziczeniu jednogenowym o danej cesze decyduje jeden gen, występujący w dwóch wariantach (allelach).',
      sekcje: [
        {
          naglowek: 'Podstawowe pojęcia genetyczne',
          akapity: [
            'Gen to odcinek DNA warunkujący cechę. Allele to różne wersje tego samego genu (np. allel warunkujący żółtą i zieloną barwę nasion grochu), zajmujące to samo miejsce (locus) w chromosomach homologicznych. Ponieważ organizm diploidalny ma dwa chromosomy homologiczne, ma dwa allele każdego genu — po jednym od każdego z rodziców.',
            'Allel dominujący (zapisywany wielką literą, np. A) ujawnia się w fenotypie zawsze, gdy jest obecny. Allel recesywny (mała litera, a) ujawnia się tylko wtedy, gdy organizm ma dwa takie allele. Homozygota ma dwa jednakowe allele: dominująca AA lub recesywna aa. Heterozygota ma dwa różne allele: Aa.',
            'Genotyp to zestaw alleli organizmu (np. Aa), a fenotyp — zespół jego cech, które możemy zaobserwować lub zbadać (np. żółte nasiona). Fenotyp zależy od genotypu, ale także od środowiska (np. wzrost człowieka zależy od genów i od odżywiania).',
          ],
        },
        {
          naglowek: 'Prawo czystości gamet i krzyżówki genetyczne',
          diagramId: 'd-t403-krzyzowka',
          akapity: [
            'I prawo Mendla (prawo czystości gamet): każda gameta zawiera tylko jeden allel danego genu, ponieważ allele rozdzielają się podczas mejozy. Homozygota AA wytwarza tylko gamety A, homozygota aa — tylko a, a heterozygota Aa — gamety A i a w równych proporcjach (po 50%).',
            'Wyniki krzyżówek zapisujemy w szachownicy Punnetta: w nagłówkach umieszczamy gamety rodziców, a w polach — genotypy potomstwa. Przykład: krzyżówka dwóch heterozygot Aa × Aa daje potomstwo w stosunku genotypów 1 AA : 2 Aa : 1 aa, a fenotypów 3 (cecha dominująca) : 1 (cecha recesywna).',
          ],
        },
        {
          naglowek: 'Krzyżówka testowa',
          akapity: [
            'Osobnik o fenotypie dominującym może mieć genotyp AA lub Aa — nie da się tego odróżnić „na oko”. Aby to sprawdzić, krzyżuje się go z homozygotą recesywną (aa). Jeśli całe potomstwo ma fenotyp dominujący, badany osobnik jest najprawdopodobniej homozygotą AA. Jeśli pojawi się potomstwo z cechą recesywną (ok. 50%), badany osobnik jest heterozygotą Aa.',
          ],
        },
        {
          naglowek: 'Przykłady cech jednogenowych u człowieka',
          akapity: [
            'Cechy dominujące: zdolność zwijania języka w trąbkę, wolny płatek ucha, piegi, dołeczki w policzkach. Cechy recesywne: przyrośnięty płatek ucha. Choroby dziedziczone recesywnie (autosomalnie): mukowiscydoza, fenyloketonuria, albinizm. Choroby dziedziczone dominująco: np. pląsawica Huntingtona, achondroplazja (karłowatość). W rodowodach chorób recesywnych chore dziecko mogą mieć zdrowi rodzice — nosiciele (heterozygoty).',
          ],
        },
      ],
      pojecia: [
        { termin: 'Allel', definicja: 'Jedna z wersji genu zajmująca to samo miejsce (locus) w chromosomach homologicznych.' },
        { termin: 'Allel dominujący', definicja: 'Allel ujawniający się w fenotypie zarówno u homozygoty (AA), jak i heterozygoty (Aa).' },
        { termin: 'Allel recesywny', definicja: 'Allel ujawniający się w fenotypie tylko u homozygoty recesywnej (aa).' },
        { termin: 'Homozygota', definicja: 'Organizm mający dwa jednakowe allele danego genu (AA lub aa).' },
        { termin: 'Heterozygota', definicja: 'Organizm mający dwa różne allele danego genu (Aa).' },
        { termin: 'Genotyp', definicja: 'Zestaw alleli (informacja genetyczna) organizmu dotyczący danej cechy.' },
        { termin: 'Fenotyp', definicja: 'Zespół cech organizmu ujawniających się na zewnątrz lub możliwych do zbadania; wynik genotypu i wpływu środowiska.' },
        { termin: 'Nosiciel', definicja: 'Heterozygota mająca allel recesywny warunkujący chorobę, ale zdrowa.' },
      ],
      zapamietajRoznice: [
        { a: 'Genotyp', b: 'Fenotyp', roznica: 'Genotyp to zestaw alleli (np. Aa); fenotyp to obserwowana cecha (np. brązowe oczy). Ten sam fenotyp mogą mieć różne genotypy (AA i Aa).' },
        { a: 'Homozygota', b: 'Heterozygota', roznica: 'Homozygota: dwa takie same allele (AA, aa), wytwarza jeden rodzaj gamet. Heterozygota: dwa różne allele (Aa), wytwarza dwa rodzaje gamet.' },
      ],
      uwazajNa: [
        'Allel dominujący nie oznacza allelu „częstszego” ani „lepszego” — oznacza tylko, że ujawnia się u heterozygoty.',
        'Stosunek 3 : 1 opisuje FENOTYPY potomstwa dwóch heterozygot; stosunek genotypów to 1 : 2 : 1.',
        'Prawdopodobieństwo dotyczy KAŻDEGO dziecka osobno — jeśli pierwsze dziecko jest chore, drugie ma takie samo ryzyko.',
      ],
      musiszWiedziec: [
        'Aa × Aa → genotypy 1 AA : 2 Aa : 1 aa; fenotypy 3 : 1.',
        'Aa × aa → 1 Aa : 1 aa (50% / 50%) — wynik krzyżówki testowej heterozygoty.',
      ],
    },
    diagramy: {
      'd-t403-krzyzowka': function (k) {
        var w = 680, h = 330;
        var inner = k.frameTitle(w, 'Szachownica Punnetta: Aa × Aa (np. groch: A — nasiona żółte, a — zielone)');
        var x0 = 140, y0 = 70, c = 90;
        inner += k.text(x0 + c * 1.5, y0 - 18, 'Gamety ojca', { anchor: 'middle', weight: 700, size: 12 });
        inner += k.text(x0 - 60, y0 + c * 1.5 + 4, 'Gamety matki', { anchor: 'middle', weight: 700, size: 12 });
        var gam = ['A', 'a'];
        gam.forEach(function (g, i) {
          inner += k.rect(x0 + c * (i + 1), y0, c, 40, { rx: 0, fill: '#dfe9e4' });
          inner += k.text(x0 + c * (i + 1.5), y0 + 26, g, { anchor: 'middle', weight: 800, size: 16 });
          inner += k.rect(x0, y0 + 40 + c * i, c, c, { rx: 0, fill: '#dfe9e4' });
          inner += k.text(x0 + c / 2, y0 + 40 + c * i + c / 2 + 6, g, { anchor: 'middle', weight: 800, size: 16 });
        });
        var pola = [['AA', 'Aa'], ['Aa', 'aa']];
        pola.forEach(function (row, r) {
          row.forEach(function (gt, cc) {
            var rec = gt === 'aa';
            inner += k.rect(x0 + c * (cc + 1), y0 + 40 + c * r, c, c, { rx: 0, fill: rec ? '#e4f5ec' : '#fff7d6' });
            inner += k.text(x0 + c * (cc + 1.5), y0 + 40 + c * r + c / 2 + 6, gt, { anchor: 'middle', weight: 800, size: 18 });
          });
        });
        inner += k.multilineText(460, 110, ['Genotypy:', '1 AA : 2 Aa : 1 aa', '(25% : 50% : 25%)', '', 'Fenotypy:', '3 żółte : 1 zielone', '(75% : 25%)'], { size: 13, lineHeight: 20 });
        return k.svg(w, h, inner);
      },
    },
    pytania: [
      { typ: 'matching', poziom: 'latwy', punkty: 2, tresc: 'Dopasuj pojęcie do przykładu.', dopasowanie: { lewa: ['Homozygota dominująca', 'Homozygota recesywna', 'Heterozygota', 'Fenotyp'], prawa: ['Aa', 'Zielona barwa nasion', 'aa', 'AA'], pary: [3, 2, 0, 1] }, wyjasnienie: 'AA — homozygota dominująca; aa — homozygota recesywna; Aa — heterozygota; zielona barwa — fenotyp (cecha).' },
      { typ: 'single', poziom: 'latwy', tresc: 'Jakie gamety wytwarza heterozygota Aa?', opcje: ['Tylko A', 'Tylko a', 'A i a — po 50%', 'Aa'], poprawna: 2, wyjasnienie: 'Zgodnie z prawem czystości gamet każda gameta ma jeden allel: połowa A, połowa a.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie szachownicy Punnetta określ, jaki procent potomstwa z krzyżówki Aa × Aa to heterozygoty.', diagramId: 'd-t403-krzyzowka', opcje: ['25%', '50%', '75%', '100%'], poprawna: 1, wyjasnienie: 'Aa występuje w 2 z 4 pól — 50%.', umiejetnosci: ['diagram', 'analiza'] },
      { typ: 'single', poziom: 'sredni', punkty: 2, tresc: 'U grochu allel A warunkuje żółtą barwę nasion, a allel a — zieloną. Skrzyżowano roślinę o genotypie Aa z rośliną aa. Jaki jest stosunek fenotypów w potomstwie?', opcje: ['Wszystkie żółte', '3 żółte : 1 zielone', '1 żółte : 1 zielone', 'Wszystkie zielone'], poprawna: 2, wyjasnienie: 'Aa × aa → 50% Aa (żółte) i 50% aa (zielone).', umiejetnosci: ['analiza'] },
      { typ: 'single', poziom: 'sredni', punkty: 2, tresc: 'Brązowy kolor oczu (B) dominuje nad niebieskim (b). Oboje rodzice mają brązowe oczy, a ich dziecko — niebieskie. Jakie są genotypy rodziców?', opcje: ['BB i BB', 'BB i Bb', 'Bb i Bb', 'bb i bb'], poprawna: 2, wyjasnienie: 'Dziecko bb musiało otrzymać allel b od każdego z rodziców, a ci mają brązowe oczy, więc obaj są heterozygotami Bb. (W rzeczywistości kolor oczu zależy od kilku genów — to uproszczony model szkolny.)', umiejetnosci: ['analiza'] },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Osobniki o genotypach AA i Aa mają taki sam fenotyp, jeśli allel A jest dominujący.', poprawna: 0, wyjasnienie: 'Prawda — allel dominujący ujawnia się zarówno u homozygoty, jak i heterozygoty.' },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij wynik krzyżówki dwóch heterozygot.', tekstZLuka: 'Stosunek genotypów AA : Aa : aa wynosi 1 : {{luka1}} : 1, a stosunek fenotypów — {{luka2}} : 1.', odpowiedziLuk: { luka1: ['2'], luka2: ['3'] }, wyjasnienie: 'Aa × Aa → 1 : 2 : 1 (genotypy) i 3 : 1 (fenotypy).' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Hodowca ma czarnego królika (czarna sierść dominuje nad białą). Jak sprawdzić, czy jest on homozygotą?', opcje: ['Skrzyżować go z innym czarnym królikiem', 'Skrzyżować go z białym królikiem (homozygotą recesywną) i obserwować potomstwo', 'Zważyć królika', 'Nie da się tego sprawdzić'], poprawna: 1, wyjasnienie: 'Krzyżówka testowa: jeśli pojawią się białe młode, królik jest heterozygotą; jeśli wszystkie (przy licznym potomstwie) są czarne — homozygotą.', umiejetnosci: ['doswiadczenie'] },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Mukowiscydoza jest chorobą autosomalną recesywną. Oboje rodzice są zdrowymi nosicielami. Jakie jest prawdopodobieństwo, że ich dziecko będzie chore?', opcje: ['0%', '25%', '50%', '75%'], poprawna: 1, wyjasnienie: 'Aa × Aa → 25% aa (chore), 50% Aa (nosiciele), 25% AA (zdrowe, nie nosiciele).', umiejetnosci: ['analiza'] },
      { typ: 'single', poziom: 'konkursowy', punkty: 2, tresc: 'W rodzinie z poprzedniego zadania urodziło się zdrowe dziecko. Jakie jest prawdopodobieństwo, że jest ono nosicielem?', opcje: ['1/4', '1/2', '2/3', '3/4'], poprawna: 2, wyjasnienie: 'Skoro dziecko jest zdrowe, wykluczamy aa. Zostają 3 możliwości: AA, Aa, Aa — nosicielem jest w 2 przypadkach na 3.', umiejetnosci: ['analiza'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 3, tresc: 'U człowieka wolny płatek ucha (W) dominuje nad przyrośniętym (w). Kobieta z przyrośniętym płatkiem ma dzieci z mężczyzną z wolnym płatkiem, którego matka miała przyrośnięty płatek. Zapisz genotypy rodziców, krzyżówkę i określ prawdopodobieństwo urodzenia dziecka z przyrośniętym płatkiem.', odpowiedzWzorcowa: 'Kobieta: ww (cecha recesywna). Mężczyzna ma wolny płatek, ale od matki (ww) dostał allel w, więc jest Ww. Gamety: kobieta — w; mężczyzna — W i w. Krzyżówka Ww × ww → Ww (wolny) : ww (przyrośnięty) = 1 : 1. Prawdopodobieństwo dziecka z przyrośniętym płatkiem wynosi 50%.', kryteria: ['Poprawnie ustalono genotypy rodziców: kobieta ww, mężczyzna Ww (z uzasadnieniem)', 'Poprawnie zapisano krzyżówkę (gamety / szachownica)', 'Podano poprawny wynik: 50% (1/2)'], wyjasnienie: 'Typowe zadanie z rodowodem — informacja o dziadkach pozwala ustalić genotyp rodzica.', umiejetnosci: ['analiza'] },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz choroby dziedziczone autosomalnie recesywnie.', opcje: ['Mukowiscydoza', 'Fenyloketonuria', 'Albinizm', 'Pląsawica Huntingtona', 'Hemofilia'], poprawna: [0, 1, 2], wyjasnienie: 'Pląsawica Huntingtona jest dziedziczona dominująco, a hemofilia jest sprzężona z chromosomem X.' },
    ],
    fiszki: [
      ['Allel', 'Wersja genu w tym samym locus chromosomów homologicznych.'],
      ['Allel dominujący', 'Ujawnia się u AA i Aa (wielka litera).'],
      ['Allel recesywny', 'Ujawnia się tylko u aa (mała litera).'],
      ['Homozygota', 'Dwa takie same allele: AA lub aa.'],
      ['Heterozygota', 'Dwa różne allele: Aa.'],
      ['Genotyp a fenotyp', 'Genotyp — allele; fenotyp — cechy (zależą od genów i środowiska).'],
      ['I prawo Mendla', 'Prawo czystości gamet: gameta ma jeden allel danego genu.'],
      ['Aa × Aa', 'Genotypy 1 AA : 2 Aa : 1 aa; fenotypy 3 : 1.'],
      ['Aa × aa', '1 Aa : 1 aa (50% : 50%).'],
      ['Krzyżówka testowa', 'Krzyżowanie z homozygotą recesywną, by ustalić genotyp osobnika z cechą dominującą.'],
      ['Nosiciel', 'Zdrowa heterozygota z allelem choroby recesywnej.'],
      ['Choroby autosomalne recesywne', 'Mukowiscydoza, fenyloketonuria, albinizm.'],
    ],
  });
})();
