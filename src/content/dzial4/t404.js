(function () {
  'use strict';
  window.App.content.temat('t404', 'd4', {
    lekcja: {
      tytul: 'Dziedziczenie płci, cech sprzężonych z płcią i grup krwi',
      wprowadzenie:
        'Nie wszystkie cechy dziedziczą się według prostego schematu „dominujący–recesywny”. W tej lekcji poznasz dziedziczenie płci, cech, których geny leżą na chromosomie X (hemofilia, daltonizm), oraz grup krwi, gdzie gen występuje w trzech allelach, a dwa z nich są kodominujące.',
      sekcje: [
        {
          naglowek: 'Dziedziczenie płci',
          diagramId: 'd-t404-plec',
          akapity: [
            'Płeć człowieka zależy od chromosomów płci. Kobieta (XX) wytwarza tylko komórki jajowe z chromosomem X. Mężczyzna (XY) wytwarza dwa rodzaje plemników: połowa zawiera X, połowa Y. O płci dziecka decyduje więc plemnik: X + X → dziewczynka, X + Y → chłopiec. Prawdopodobieństwo urodzenia chłopca lub dziewczynki wynosi za każdym razem ok. 50%.',
          ],
        },
        {
          naglowek: 'Cechy sprzężone z płcią: hemofilia i daltonizm',
          diagramId: 'd-t404-hemofilia',
          akapity: [
            'Geny sprzężone z płcią leżą na chromosomie X, a chromosom Y nie ma ich odpowiedników. Mężczyzna ma tylko jeden chromosom X, więc jeśli jest na nim allel recesywny choroby, choroba się ujawnia (zapis: XʰY). Kobieta choruje tylko wtedy, gdy ma dwa allele recesywne (XʰXʰ); kobieta XᴴXʰ jest zdrową nosicielką. Dlatego choroby recesywne sprzężone z X występują znacznie częściej u mężczyzn.',
            'Hemofilia — zaburzenie krzepnięcia krwi (brak czynnika krzepnięcia), nawet drobne urazy powodują długotrwałe krwawienia. Daltonizm — nieprawidłowe rozróżnianie barw (najczęściej czerwonej i zielonej). Syn dziedziczy chromosom X zawsze od MATKI, a chromosom Y od ojca — dlatego chory ojciec nie przekazuje hemofilii synowi, ale wszystkie jego córki będą nosicielkami.',
          ],
        },
        {
          naglowek: 'Grupy krwi układu AB0',
          diagramId: 'd-t404-ab0',
          akapity: [
            'Grupa krwi zależy od antygenów (substancji) na powierzchni erytrocytów. Gen grup krwi ma trzy allele: Iᴬ, Iᴮ oraz i. Allele Iᴬ i Iᴮ są kodominujące — gdy występują razem, oba się ujawniają (grupa AB). Oba dominują nad allelem i (recesywnym).',
            'Genotypy i grupy: Iᴬ Iᴬ lub Iᴬ i → grupa A; Iᴮ Iᴮ lub Iᴮ i → grupa B; Iᴬ Iᴮ → grupa AB; i i → grupa 0. W osoczu występują przeciwciała przeciw antygenom, których nie mamy (np. osoba z grupą A ma przeciwciała anty-B). Dlatego przy transfuzji należy przetaczać krew zgodną grupowo — inaczej dochodzi do zlepiania się (aglutynacji) krwinek.',
          ],
        },
        {
          naglowek: 'Czynnik Rh i konflikt serologiczny',
          akapity: [
            'Czynnik Rh to inny antygen na erytrocytach. Osoby Rh+ go mają, Rh– — nie. Allel Rh+ (D) dominuje nad Rh– (d): Rh+ to genotypy DD lub Dd, Rh– to dd.',
            'Konflikt serologiczny może wystąpić, gdy matka Rh– jest w ciąży z dzieckiem Rh+ (po ojcu Rh+). Podczas porodu krew dziecka może przedostać się do krwi matki i jej organizm wytworzy przeciwciała anty-Rh. Pierwsze dziecko zwykle jest bezpieczne, ale przy kolejnej ciąży z dzieckiem Rh+ przeciwciała matki przenikają przez łożysko i niszczą krwinki płodu. Zapobiega się temu, podając matce Rh– immunoglobulinę anty-D (po porodzie i w trakcie ciąży).',
          ],
        },
      ],
      pojecia: [
        { termin: 'Cecha sprzężona z płcią', definicja: 'Cecha warunkowana genem leżącym na chromosomie X (lub Y); np. hemofilia, daltonizm.' },
        { termin: 'Nosicielka', definicja: 'Zdrowa kobieta heterozygotyczna (XᴴXʰ) mająca allel recesywny choroby sprzężonej z X.' },
        { termin: 'Kodominacja', definicja: 'Sytuacja, gdy oba allele heterozygoty ujawniają się w fenotypie (np. Iᴬ Iᴮ → grupa AB).' },
        { termin: 'Allele wielokrotne', definicja: 'Występowanie w populacji więcej niż dwóch alleli danego genu (np. Iᴬ, Iᴮ, i).' },
        { termin: 'Czynnik Rh', definicja: 'Antygen D na powierzchni erytrocytów; Rh+ — obecny, Rh– — brak.' },
        { termin: 'Konflikt serologiczny', definicja: 'Niszczenie krwinek płodu Rh+ przez przeciwciała anty-Rh matki Rh–.' },
      ],
      zapamietajRoznice: [
        { a: 'Dominacja', b: 'Kodominacja', roznica: 'Przy dominacji u heterozygoty ujawnia się tylko allel dominujący (Aa wygląda jak AA). Przy kodominacji ujawniają się oba allele (Iᴬ Iᴮ → AB).' },
        { a: 'Hemofilia u mężczyzn', b: 'Hemofilia u kobiet', roznica: 'Mężczyzna z jednym allelem Xʰ choruje (XʰY). Kobieta choruje tylko przy XʰXʰ; XᴴXʰ jest nosicielką.' },
      ],
      uwazajNa: [
        'Syn dostaje chromosom X od MATKI — choroby sprzężone z X dziedziczy po matce.',
        'Grupa 0 to genotyp ii, a nie „brak genu”.',
        'Rodzice z grupami A i B mogą mieć dziecko o każdej grupie (A, B, AB, 0), jeśli oboje są heterozygotami.',
      ],
      musiszWiedziec: [
        'XᴴXʰ × XᴴY → córki: 50% zdrowe, 50% nosicielki; synowie: 50% zdrowi, 50% chorzy.',
        'AB0: Iᴬ = Iᴮ (kodominacja) > i (recesywny). Rh+ dominuje nad Rh–.',
      ],
    },
    diagramy: {
      'd-t404-plec': function (k, s) {
        return s.tabela('Dziedziczenie płci u człowieka (matka XX × ojciec XY)', ['Gamety', 'Plemnik X', 'Plemnik Y'], [
          ['Komórka jajowa X', 'XX — córka', 'XY — syn'],
          ['Komórka jajowa X', 'XX — córka', 'XY — syn'],
        ], { szerokosci: [200, 220, 220] });
      },
      'd-t404-hemofilia': function (k, s) {
        return s.tabela('Hemofilia: matka nosicielka (XᴴXʰ) × ojciec zdrowy (XᴴY)', ['Gamety', 'Xᴴ (ojciec)', 'Y (ojciec)'], [
          ['Xᴴ (matka)', 'XᴴXᴴ — córka zdrowa', 'XᴴY — syn zdrowy'],
          ['Xʰ (matka)', 'XᴴXʰ — córka nosicielka', 'XʰY — syn chory'],
        ], { szerokosci: [180, 230, 230] });
      },
      'd-t404-ab0': function (k, s) {
        return s.tabela('Grupy krwi układu AB0', ['Grupa', 'Możliwe genotypy', 'Antygeny na erytrocytach', 'Przeciwciała w osoczu'], [
          ['A', 'IᴬIᴬ, Iᴬi', 'A', 'anty-B'],
          ['B', 'IᴮIᴮ, Iᴮi', 'B', 'anty-A'],
          ['AB', 'IᴬIᴮ', 'A i B', 'brak'],
          ['0', 'ii', 'brak', 'anty-A i anty-B'],
        ], { szerokosci: [90, 170, 190, 190] });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Od którego rodzica zależy płeć dziecka?', opcje: ['Od matki, bo komórka jajowa ma X lub Y', 'Od ojca, bo plemnik zawiera X albo Y', 'Od obojga jednakowo', 'Od kolejności urodzenia'], poprawna: 1, wyjasnienie: 'Komórki jajowe mają zawsze X; plemnik z X daje córkę, z Y — syna.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie tabeli określ, jakie jest prawdopodobieństwo, że syn matki-nosicielki hemofilii i zdrowego ojca będzie chory.', diagramId: 'd-t404-hemofilia', opcje: ['0%', '25%', '50%', '100%'], poprawna: 2, wyjasnienie: 'Synowie: XᴴY lub XʰY — połowa synów chora (50%). W przeliczeniu na wszystkie dzieci jest to 25%.', umiejetnosci: ['diagram', 'analiza'] },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Chory na hemofilię ojciec przekazuje allel hemofilii swoim synom.', poprawna: 1, wyjasnienie: 'Fałsz — synowie otrzymują od ojca chromosom Y, a allel hemofilii leży na X. Wszystkie córki chorego ojca będą nosicielkami.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Dlaczego daltonizm występuje znacznie częściej u mężczyzn niż u kobiet?', opcje: ['Bo mężczyźni mają dwa chromosomy X', 'Bo mężczyzna ma jeden chromosom X, więc jeden allel recesywny wystarcza, by choroba się ujawniła', 'Bo allel daltonizmu leży na chromosomie Y', 'Bo daltonizm jest dominujący'], poprawna: 1, wyjasnienie: 'Gen leży na X; u mężczyzny (XY) nie ma drugiego allelu, który mógłby zamaskować allel recesywny.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj genotyp do grupy krwi.', dopasowanie: { lewa: ['IᴬIᴮ', 'ii', 'Iᴮi', 'IᴬIᴬ'], prawa: ['A', 'B', 'AB', '0'], pary: [2, 3, 1, 0] }, wyjasnienie: 'IᴬIᴮ — AB (kodominacja), ii — 0, Iᴮi — B, IᴬIᴬ — A.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Matka ma grupę krwi A (Iᴬi), a ojciec grupę B (Iᴮi). Jakie grupy krwi mogą mieć ich dzieci?', opcje: ['Tylko A lub B', 'Tylko AB', 'A, B, AB lub 0', 'Tylko 0'], poprawna: 2, wyjasnienie: 'Gamety matki: Iᴬ, i; ojca: Iᴮ, i. Potomstwo: IᴬIᴮ (AB), Iᴬi (A), Iᴮi (B), ii (0) — po 25%.', umiejetnosci: ['analiza'] },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Mężczyzna z grupą AB twierdzi, że jest ojcem dziecka z grupą 0. Matka ma grupę 0. Czy to możliwe?', opcje: ['Tak, zawsze', 'Nie — mężczyzna AB (IᴬIᴮ) nie ma allelu i, więc nie może mieć dziecka z grupą 0', 'Tak, jeśli dziecko jest synem', 'Nie da się tego ocenić'], poprawna: 1, wyjasnienie: 'Dziecko z grupą 0 (ii) musi otrzymać allel i od obojga rodziców. Ojciec IᴬIᴮ przekazuje Iᴬ albo Iᴮ.', umiejetnosci: ['analiza'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Allele Iᴬ i Iᴮ są względem siebie {{luka1}}, a nad allelem i oba {{luka2}}.', odpowiedziLuk: { luka1: ['kodominujące'], luka2: ['dominują'] }, wyjasnienie: 'Kodominacja Iᴬ i Iᴮ; oba dominują nad i.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie tabeli wskaż, jakie przeciwciała ma w osoczu osoba z grupą krwi 0.', diagramId: 'd-t404-ab0', opcje: ['Żadnych', 'Tylko anty-A', 'Tylko anty-B', 'Anty-A i anty-B'], poprawna: 3, wyjasnienie: 'Osoba z grupą 0 nie ma antygenów A ani B, więc ma przeciwciała przeciw obu.', umiejetnosci: ['diagram'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Kobieta Rh– i mężczyzna Rh+ (homozygota DD) spodziewają się drugiego dziecka. Po pierwszym porodzie kobieta nie otrzymała immunoglobuliny anty-D. Wyjaśnij, dlaczego drugie dziecko jest zagrożone.', odpowiedzWzorcowa: 'Ojciec DD przekazuje każdemu dziecku allel D, więc oboje dzieci są Rh+ (Dd). Podczas pierwszego porodu krwinki dziecka Rh+ przedostały się do krwi matki Rh–, a jej układ odpornościowy wytworzył przeciwciała anty-Rh (i komórki pamięci). W drugiej ciąży przeciwciała te przenikają przez łożysko i niszczą krwinki czerwone płodu Rh+ — dochodzi do konfliktu serologicznego (choroby hemolitycznej płodu).', kryteria: ['Ustalono, że dziecko jest Rh+ (od ojca DD) przy matce Rh–', 'Wyjaśniono uczulenie matki przy pierwszym porodzie i atak przeciwciał na krwinki płodu w drugiej ciąży'], wyjasnienie: 'Łączy genetykę (Rh) z odpornością (przeciwciała, pamięć immunologiczna).', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 3, tresc: 'Zdrowa kobieta, której ojciec był daltonistą, ma dzieci ze zdrowym mężczyzną. Zapisz genotypy rodziców (Xᴰ — widzenie prawidłowe, Xᵈ — daltonizm), wykonaj krzyżówkę i podaj prawdopodobieństwo urodzenia syna-daltonisty (wśród wszystkich dzieci).', odpowiedzWzorcowa: 'Kobieta otrzymała od ojca-daltonisty chromosom Xᵈ, a sama jest zdrowa — jest nosicielką XᴰXᵈ. Mężczyzna: XᴰY. Krzyżówka: XᴰXᴰ (córka zdrowa), XᴰXᵈ (córka nosicielka), XᴰY (syn zdrowy), XᵈY (syn daltonista) — po 25%. Prawdopodobieństwo urodzenia syna-daltonisty wynosi 25% (wśród synów — 50%).', kryteria: ['Poprawne genotypy rodziców: XᴰXᵈ i XᴰY (z uzasadnieniem nosicielstwa)', 'Poprawnie zapisana krzyżówka (4 genotypy potomstwa)', 'Poprawny wynik: 25% wszystkich dzieci (50% synów)'], wyjasnienie: 'Uważaj, czy pytanie dotyczy wszystkich dzieci, czy tylko synów.', umiejetnosci: ['analiza'] },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz genotypy osób Rh+.', opcje: ['DD', 'Dd', 'dd'], poprawna: [0, 1], wyjasnienie: 'Allel D (Rh+) dominuje: DD i Dd to Rh+, dd to Rh–.' },
    ],
    fiszki: [
      ['Kariotyp płci kobiety i mężczyzny', 'Kobieta XX, mężczyzna XY.'],
      ['Kto decyduje o płci dziecka?', 'Plemnik (X → córka, Y → syn).'],
      ['Cecha sprzężona z płcią', 'Gen na chromosomie X; np. hemofilia, daltonizm.'],
      ['Nosicielka hemofilii', 'XᴴXʰ — zdrowa, przekazuje allel połowie dzieci.'],
      ['Mężczyzna z hemofilią', 'XʰY.'],
      ['Skąd syn ma chromosom X?', 'Zawsze od matki.'],
      ['Allele grup krwi', 'Iᴬ, Iᴮ (kodominujące), i (recesywny).'],
      ['Grupa AB — genotyp', 'IᴬIᴮ.'],
      ['Grupa 0 — genotyp', 'ii.'],
      ['Kodominacja', 'Oba allele heterozygoty ujawniają się w fenotypie.'],
      ['Rh+ — genotypy', 'DD lub Dd (Rh– to dd).'],
      ['Konflikt serologiczny', 'Matka Rh– i płód Rh+; przeciwciała matki niszczą krwinki płodu (zwykle w kolejnej ciąży).'],
    ],
  });
})();
