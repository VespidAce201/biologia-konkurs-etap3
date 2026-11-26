(function () {
  'use strict';
  window.App.content.temat('t311', 'd3', {
    lekcja: {
      tytul: 'Układ dokrewny (hormonalny)',
      wprowadzenie:
        'Układ dokrewny tworzą gruczoły dokrewne (wydzielania wewnętrznego), które nie mają przewodów wyprowadzających — wydzielają hormony bezpośrednio do krwi. Hormony to substancje działające w bardzo małych ilościach na określone komórki docelowe (mające odpowiednie receptory). Regulacja hormonalna jest wolniejsza niż nerwowa, ale jej efekty trwają dłużej.',
      sekcje: [
        {
          naglowek: 'Gruczoły dokrewne i ich hormony',
          diagramId: 'd-t311-gruczoly',
          akapity: [
            'Przysadka mózgowa (pod podwzgórzem) wydziela m.in. hormon wzrostu oraz hormony tropowe, które pobudzają inne gruczoły (tarczycę, korę nadnerczy, gonady) — dlatego nazywana jest „nadrzędnym” gruczołem. Sama jest kontrolowana przez podwzgórze, co łączy układ nerwowy z dokrewnym. Z przysadki uwalniany jest też hormon antydiuretyczny (wazopresyna, ADH) regulujący gospodarkę wodną.',
            'Tarczyca wytwarza tyroksynę — hormon zawierający jod, regulujący tempo przemiany materii i rozwój (szczególnie układu nerwowego u dzieci). Przytarczyce wydzielają parathormon zwiększający stężenie wapnia we krwi. Grasica jest aktywna głównie w dzieciństwie — wspiera dojrzewanie limfocytów T.',
            'Trzustka (wyspy trzustkowe) wydziela insulinę (obniża stężenie glukozy we krwi) i glukagon (podwyższa je). Nadnercza: rdzeń wydziela adrenalinę (hormon stresu — przyspiesza pracę serca, podnosi poziom glukozy), a kora — m.in. kortyzol i aldosteron. Jajniki wydzielają estrogeny i progesteron, a jądra — testosteron (hormony płciowe odpowiadają za drugorzędowe cechy płciowe i dojrzewanie).',
          ],
        },
        {
          naglowek: 'Antagonizm hormonów i regulacja poziomu glukozy',
          diagramId: 'd-t311-glukoza',
          akapity: [
            'Niektóre hormony działają przeciwstawnie (antagonistycznie), dzięki czemu precyzyjnie utrzymują stały poziom danej substancji. Klasyczny przykład to insulina i glukagon. Po posiłku poziom glukozy we krwi rośnie → trzustka wydziela insulinę → komórki pobierają glukozę, a wątroba i mięśnie magazynują ją w postaci glikogenu → poziom glukozy spada. Gdy glukozy jest za mało (np. między posiłkami) → wydzielany jest glukagon → wątroba rozkłada glikogen do glukozy → poziom glukozy rośnie.',
          ],
        },
        {
          naglowek: 'Sprzężenie zwrotne ujemne',
          akapity: [
            'Wydzielanie wielu hormonów jest regulowane na zasadzie sprzężenia zwrotnego ujemnego: wysoki poziom hormonu hamuje jego dalsze wydzielanie. Przykład: przysadka wydziela hormon tyreotropowy (TSH), który pobudza tarczycę do wydzielania tyroksyny; gdy tyroksyny jest dużo, hamuje ona wydzielanie TSH (i odpowiedniego hormonu podwzgórza) — produkcja tyroksyny maleje.',
          ],
        },
        {
          naglowek: 'Zaburzenia hormonalne',
          akapity: [
            'Cukrzyca typu 1 — trzustka nie wytwarza insuliny (zniszczenie komórek wysp, choroba autoimmunologiczna); leczenie: insulina. Cukrzyca typu 2 — komórki słabo reagują na insulinę; sprzyja jej otyłość i brak ruchu. Objawy: wysoki poziom glukozy we krwi, glukoza w moczu, wzmożone pragnienie i oddawanie moczu.',
            'Nadczynność tarczycy — przyspieszona przemiana materii, chudnięcie, nerwowość, wytrzeszcz oczu. Niedoczynność tarczycy — spowolnienie, tycie, senność; niedobór jodu może powodować wole (powiększenie tarczycy) — dlatego sól kuchenna jest jodowana. Nadmiar hormonu wzrostu w dzieciństwie powoduje gigantyzm, a niedobór — karłowatość przysadkową.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Hormon', definicja: 'Substancja wydzielana przez gruczoł dokrewny do krwi, działająca w małych ilościach na określone komórki docelowe.' },
        { termin: 'Gruczoł dokrewny', definicja: 'Gruczoł bez przewodu wyprowadzającego, wydzielający hormony bezpośrednio do krwi (np. tarczyca, przysadka).' },
        { termin: 'Antagonizm hormonalny', definicja: 'Przeciwstawne działanie dwóch hormonów na ten sam parametr (np. insulina obniża, a glukagon podwyższa poziom glukozy).' },
        { termin: 'Sprzężenie zwrotne ujemne', definicja: 'Mechanizm regulacji, w którym efekt procesu hamuje sam proces (np. wysoki poziom tyroksyny hamuje wydzielanie TSH).' },
        { termin: 'Insulina', definicja: 'Hormon trzustki obniżający stężenie glukozy we krwi (zwiększa jej pobieranie przez komórki i magazynowanie jako glikogen).' },
        { termin: 'Adrenalina', definicja: 'Hormon rdzenia nadnerczy wydzielany w stresie; przyspiesza pracę serca i oddech, podnosi poziom glukozy we krwi.' },
      ],
      zapamietajRoznice: [
        { a: 'Gruczoł dokrewny', b: 'Gruczoł zewnątrzwydzielniczy', roznica: 'Dokrewny wydziela hormony do krwi (bez przewodów). Zewnątrzwydzielniczy wydziela substancje przewodem na powierzchnię ciała lub do jamy narządu (np. ślinianki, gruczoły potowe).' },
        { a: 'Regulacja nerwowa', b: 'Regulacja hormonalna', roznica: 'Nerwowa — szybka, krótkotrwała, precyzyjnie skierowana (impulsy wzdłuż nerwów). Hormonalna — wolniejsza, długotrwała, działa na komórki z receptorami w całym ciele (transport krwią).' },
      ],
      uwazajNa: [
        'Insulina OBNIŻA, a glukagon PODWYŻSZA poziom glukozy — łatwo pomylić.',
        'Trzustka jest gruczołem mieszanym: wydziela hormony do krwi i sok trzustkowy do dwunastnicy.',
        'Wole może powstać zarówno przy niedoczynności (np. niedobór jodu), jak i nadczynności tarczycy — wole to tylko powiększenie gruczołu.',
      ],
      musiszWiedziec: [
        'Przysadka kontrolowana przez podwzgórze steruje innymi gruczołami (tarczycą, nadnerczami, gonadami).',
        'Insulina i glukagon — antagoniści utrzymujący stały poziom glukozy we krwi.',
      ],
    },
    diagramy: {
      'd-t311-gruczoly': function (k, s) {
        return s.tabela('Najważniejsze gruczoły dokrewne człowieka', ['Gruczoł', 'Hormony', 'Działanie'], [
          ['Przysadka', 'hormon wzrostu, hormony tropowe (np. TSH), ADH', 'wzrost; pobudzanie innych gruczołów; gospodarka wodna'],
          ['Tarczyca', 'tyroksyna (z jodem)', 'tempo przemiany materii, rozwój'],
          ['Przytarczyce', 'parathormon', 'zwiększa stężenie wapnia we krwi'],
          ['Trzustka (wyspy)', 'insulina, glukagon', 'obniżanie / podwyższanie poziomu glukozy'],
          ['Nadnercza', 'adrenalina (rdzeń), kortyzol, aldosteron (kora)', 'reakcja na stres; gospodarka solami i wodą'],
          ['Jajniki', 'estrogeny, progesteron', 'cechy płciowe, cykl miesiączkowy, ciąża'],
          ['Jądra', 'testosteron', 'męskie cechy płciowe, wytwarzanie plemników'],
        ], { szerokosci: [130, 250, 260] });
      },
      'd-t311-glukoza': function (k, s) {
        return s.przeplyw('Regulacja poziomu glukozy we krwi', [
          ['Po posiłku: dużo glukozy we krwi', ''],
          ['Trzustka wydziela INSULINĘ', ''],
          ['Komórki pobierają glukozę; wątroba tworzy glikogen', ''],
          ['Poziom glukozy wraca do normy', ''],
          ['Głód: mało glukozy we krwi', ''],
          ['Trzustka wydziela GLUKAGON', ''],
          ['Wątroba rozkłada glikogen do glukozy', ''],
          ['Poziom glukozy wraca do normy', ''],
        ], { naKolumny: 4, dol: 'Insulina i glukagon działają antagonistycznie.' });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Który hormon obniża poziom glukozy we krwi?', opcje: ['Glukagon', 'Adrenalina', 'Insulina', 'Tyroksyna'], poprawna: 2, wyjasnienie: 'Insulina zwiększa pobieranie glukozy przez komórki i jej magazynowanie jako glikogen.' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj gruczoł do wydzielanego hormonu.', dopasowanie: { lewa: ['Tarczyca', 'Rdzeń nadnerczy', 'Jądra', 'Przysadka'], prawa: ['Hormon wzrostu', 'Tyroksyna', 'Testosteron', 'Adrenalina'], pary: [1, 3, 2, 0] }, wyjasnienie: 'Tarczyca — tyroksyna; rdzeń nadnerczy — adrenalina; jądra — testosteron; przysadka — hormon wzrostu.' },
      { typ: 'truefalse', poziom: 'latwy', tresc: 'Gruczoły dokrewne wydzielają hormony bezpośrednio do krwi.', poprawna: 0, wyjasnienie: 'Prawda — gruczoły dokrewne nie mają przewodów wyprowadzających.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Niedobór którego pierwiastka w diecie może prowadzić do wola i niedoczynności tarczycy?', opcje: ['Żelaza', 'Wapnia', 'Jodu', 'Sodu'], poprawna: 2, wyjasnienie: 'Jod jest składnikiem tyroksyny; jego niedobór zaburza wytwarzanie hormonu.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie schematu wskaż, co dzieje się w wątrobie pod wpływem glukagonu.', diagramId: 'd-t311-glukoza', opcje: ['Glukoza jest zamieniana w glikogen', 'Glikogen jest rozkładany do glukozy', 'Powstaje insulina', 'Glukoza jest wydalana z moczem'], poprawna: 1, wyjasnienie: 'Glukagon pobudza rozkład glikogenu w wątrobie — glukoza trafia do krwi.', umiejetnosci: ['diagram'] },
      { typ: 'chart', poziom: 'trudny', punkty: 2, tresc: 'Wykres przedstawia stężenie glukozy we krwi dwóch osób po wypiciu roztworu glukozy (test obciążenia glukozą). Osoba B prawdopodobnie choruje na cukrzycę. Na podstawie wartości dla osoby B wybierz poprawny opis.', wykres: { typ: 'slupkowy', tytul: 'Stężenie glukozy osoby B', jednostka: 'mg/dl', dane: [{ etykieta: '0 h', wartosc: 140 }, { etykieta: '1 h', wartosc: 260 }, { etykieta: '2 h', wartosc: 240 }, { etykieta: '3 h', wartosc: 200 }] }, opcje: ['Glukoza szybko wraca do normy, bo insulina działa prawidłowo', 'Stężenie glukozy pozostaje wysokie przez długi czas, bo brak insuliny lub komórki nie reagują na nią', 'Stężenie glukozy jest za niskie, bo za dużo glukagonu', 'Stężenie glukozy nie zmienia się'], poprawna: 1, wyjasnienie: 'U osoby B poziom glukozy na czczo jest podwyższony i po 3 h nadal wysoki — typowe dla cukrzycy (brak insuliny lub insulinooporność).', umiejetnosci: ['wykres', 'analiza'] },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz skutki działania adrenaliny.', opcje: ['Przyspieszenie pracy serca', 'Wzrost poziomu glukozy we krwi', 'Pobudzenie trawienia', 'Rozszerzenie źrenic', 'Spowolnienie oddechu'], poprawna: [0, 1, 3], wyjasnienie: 'Adrenalina przygotowuje do „walki lub ucieczki”: szybsze serce i oddech, więcej glukozy, rozszerzone źrenice; trawienie jest hamowane.' },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Przysadka mózgowa jest kontrolowana przez {{luka1}}, a nadmiar hormonu wzrostu w dzieciństwie powoduje {{luka2}}.', odpowiedziLuk: { luka1: ['podwzgórze'], luka2: ['gigantyzm'] }, wyjasnienie: 'Podwzgórze steruje przysadką; nadmiar hormonu wzrostu w dzieciństwie — gigantyzm.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Pacjent ma przyspieszony puls, chudnie mimo dobrego apetytu, jest nerwowy i ma wytrzeszcz oczu. Która choroba jest najbardziej prawdopodobna?', opcje: ['Niedoczynność tarczycy', 'Nadczynność tarczycy', 'Cukrzyca typu 1', 'Niedobór hormonu wzrostu'], poprawna: 1, wyjasnienie: 'Nadmiar tyroksyny przyspiesza przemianę materii — stąd chudnięcie, nerwowość, szybkie tętno.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Wyjaśnij na przykładzie tarczycy, na czym polega ujemne sprzężenie zwrotne w regulacji hormonalnej i jakie ma znaczenie dla organizmu.', odpowiedzWzorcowa: 'Przysadka wydziela TSH, który pobudza tarczycę do wydzielania tyroksyny. Gdy poziom tyroksyny we krwi wzrośnie, hamuje ona wydzielanie TSH przez przysadkę (i hormonu podwzgórza), więc tarczyca wydziela mniej tyroksyny. Gdy poziom tyroksyny spadnie, hamowanie słabnie i TSH znów pobudza tarczycę. Dzięki temu poziom hormonu utrzymuje się na stałym poziomie (homeostaza).', kryteria: ['Opisano mechanizm: TSH pobudza tarczycę, a wysoki poziom tyroksyny hamuje wydzielanie TSH', 'Wskazano znaczenie: utrzymanie stałego poziomu hormonu (homeostaza)'], wyjasnienie: 'Sprzężenie zwrotne ujemne to podstawowy mechanizm homeostazy.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Czym różni się cukrzyca typu 1 od typu 2?', opcje: ['Typ 1 — trzustka nie wytwarza insuliny; typ 2 — komórki słabo reagują na insulinę', 'Typ 1 — zbyt dużo insuliny; typ 2 — zbyt mało glukagonu', 'Typ 1 dotyczy tylko dorosłych', 'Nie ma różnicy'], poprawna: 0, wyjasnienie: 'Typ 1: zniszczone komórki wysp trzustki (autoimmunologicznie), konieczna insulina. Typ 2: insulinooporność, związek z otyłością i brakiem ruchu.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Regulacja hormonalna jest szybsza od nerwowej, ale działa krócej.', poprawna: 1, wyjasnienie: 'Fałsz — jest odwrotnie: regulacja hormonalna jest wolniejsza, ale jej efekty trwają dłużej.' },
    ],
    fiszki: [
      ['Hormon', 'Substancja wydzielana do krwi, działająca na komórki docelowe w małych ilościach.'],
      ['Przysadka', 'Hormon wzrostu, hormony tropowe (TSH itd.), ADH; sterowana przez podwzgórze.'],
      ['Tyroksyna', 'Hormon tarczycy z jodem; tempo przemiany materii i rozwój.'],
      ['Parathormon', 'Hormon przytarczyc; zwiększa poziom wapnia we krwi.'],
      ['Insulina', 'Obniża poziom glukozy (komórki pobierają glukozę, powstaje glikogen).'],
      ['Glukagon', 'Podwyższa poziom glukozy (rozkład glikogenu w wątrobie).'],
      ['Adrenalina', 'Rdzeń nadnerczy; hormon stresu.'],
      ['Testosteron', 'Hormon jąder; męskie cechy płciowe.'],
      ['Estrogeny i progesteron', 'Hormony jajników; cechy płciowe żeńskie, cykl, ciąża.'],
      ['Sprzężenie zwrotne ujemne', 'Wysoki poziom hormonu hamuje jego dalsze wydzielanie.'],
      ['Cukrzyca typu 1', 'Brak insuliny (autoimmunologiczna); leczenie insuliną.'],
      ['Wole', 'Powiększenie tarczycy, np. z niedoboru jodu.'],
    ],
  });
})();
