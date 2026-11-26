(function () {
  'use strict';
  window.App.content.temat('t303', 'd3', {
    lekcja: {
      tytul: 'Układ ruchu — szkielet i mięśnie',
      wprowadzenie:
        'Układ ruchu składa się z części biernej (szkielet: kości i ich połączenia) i czynnej (mięśnie szkieletowe). Szkielet stanowi podporę ciała, chroni narządy wewnętrzne, jest magazynem soli mineralnych (wapnia i fosforu), a w czerwonym szpiku kostnym powstają komórki krwi. Mięśnie, kurcząc się, przesuwają kości względem siebie.',
      sekcje: [
        {
          naglowek: 'Budowa i skład chemiczny kości',
          diagramId: 'd-t303-kosc',
          akapity: [
            'Kość jest zbudowana z tkanki kostnej. Jej substancja międzykomórkowa zawiera związki organiczne (głównie białko kolagen — nadaje elastyczność) i nieorganiczne (sole wapnia i fosforu — nadają twardość). U dzieci przeważają składniki organiczne, dlatego kości są bardziej elastyczne; u osób starszych przeważają mineralne — kości są kruche i łatwiej się łamią.',
            'Kość długa (np. kość udowa) ma trzon i dwie nasady. Z zewnątrz pokrywa ją okostna (unaczyniona, odpowiada za wzrost kości na grubość i gojenie złamań). Trzon zbudowany jest z istoty zbitej, wewnątrz ma jamę szpikową ze szpikiem żółtym (tłuszczowym). Nasady wypełnia istota gąbczasta, w której znajduje się czerwony szpik kostny — miejsce powstawania krwinek. Powierzchnie stawowe pokrywa chrząstka stawowa.',
          ],
        },
        {
          naglowek: 'Szkielet człowieka i połączenia kości',
          akapity: [
            'Szkielet osiowy tworzą czaszka (mózgoczaszka i trzewioczaszka), kręgosłup (7 kręgów szyjnych, 12 piersiowych, 5 lędźwiowych, kość krzyżowa i guziczna) i klatka piersiowa (12 par żeber i mostek). Kręgosłup ma cztery krzywizny: lordozę szyjną i lędźwiową oraz kifozę piersiową i krzyżową — amortyzują wstrząsy podczas chodzenia. Szkielet kończyn obejmuje obręcze (barkową i miedniczną) oraz kości kończyn wolnych.',
            'Połączenia kości mogą być ścisłe (nieruchome lub półruchome, np. szwy czaszki, połączenia kręgów przez krążki międzykręgowe) albo ruchome — stawy. Staw składa się z powierzchni stawowych pokrytych chrząstką, torebki stawowej, jamy stawowej wypełnionej mazią stawową (zmniejsza tarcie) oraz więzadeł wzmacniających. Rodzaje stawów: kulisty (bark, biodro — ruch w wielu płaszczyznach), zawiasowy (łokieć, kolano — ruch w jednej płaszczyźnie).',
          ],
        },
        {
          naglowek: 'Mięśnie szkieletowe i mechanizm ruchu',
          diagramId: 'd-t303-antagonisci',
          akapity: [
            'Mięśnie szkieletowe zbudowane są z tkanki mięśniowej poprzecznie prążkowanej szkieletowej — wielojądrowych włókien mięśniowych zawierających białka kurczliwe aktynę i miozynę. Mięsień przyczepia się do kości ścięgnami. Kurczy się pod wpływem impulsu nerwowego i jest zależny od woli.',
            'Mięśnie działają w parach antagonistycznych: gdy jeden się kurczy, drugi się rozkurcza. Przykład: przy zginaniu ręki w łokciu kurczy się mięsień dwugłowy ramienia (biceps), a trójgłowy (triceps) rozkurcza się; przy prostowaniu — odwrotnie. Mięśnie współdziałające w tym samym ruchu to synergiści.',
            'Energii do skurczu dostarcza ATP powstające głównie w oddychaniu tlenowym. Przy intensywnym wysiłku, gdy brakuje tlenu, zachodzi fermentacja mleczanowa — powstaje kwas mlekowy (mleczan), a mięśnie szybko się męczą.',
          ],
        },
        {
          naglowek: 'Choroby i wady układu ruchu',
          akapity: [
            'Wady postawy: skolioza (boczne skrzywienie kręgosłupa), nadmierna kifoza (okrągłe plecy), nadmierna lordoza, płaskostopie. Osteoporoza to ubytek masy kostnej — kości stają się kruche; sprzyja jej niedobór wapnia, witaminy D i ruchu. Krzywica u dzieci wynika z niedoboru witaminy D. Urazy: złamania, zwichnięcia (przemieszczenie powierzchni stawowych), skręcenia (naciągnięcie/naderwanie więzadeł).',
          ],
        },
      ],
      pojecia: [
        { termin: 'Okostna', definicja: 'Błona z tkanki łącznej pokrywająca kość; unaczyniona i unerwiona, odpowiada za wzrost kości na grubość i gojenie złamań.' },
        { termin: 'Czerwony szpik kostny', definicja: 'Tkanka w istocie gąbczastej kości, w której powstają komórki krwi (erytrocyty, leukocyty, płytki krwi).' },
        { termin: 'Staw', definicja: 'Ruchome połączenie kości: powierzchnie stawowe z chrząstką, torebka stawowa, jama stawowa z mazią, więzadła.' },
        { termin: 'Mięśnie antagonistyczne', definicja: 'Mięśnie działające przeciwstawnie — skurcz jednego powoduje ruch przeciwny do ruchu wywołanego przez drugi (np. biceps i triceps).' },
        { termin: 'Ścięgno', definicja: 'Pasmo tkanki łącznej włóknistej łączące mięsień z kością.' },
        { termin: 'Osteoporoza', definicja: 'Choroba polegająca na ubytku masy kostnej i zwiększonej łamliwości kości.' },
      ],
      zapamietajRoznice: [
        { a: 'Ścięgno', b: 'Więzadło', roznica: 'Ścięgno łączy mięsień z kością; więzadło łączy kość z kością (wzmacnia staw).' },
        { a: 'Istota zbita', b: 'Istota gąbczasta', roznica: 'Zbita — lita, twarda, w trzonach kości długich. Gąbczasta — beleczki kostne z przestrzeniami wypełnionymi czerwonym szpikiem, w nasadach i kościach płaskich.' },
        { a: 'Zwichnięcie', b: 'Skręcenie', roznica: 'Zwichnięcie — powierzchnie stawowe przemieszczają się względem siebie. Skręcenie — nadmierne naciągnięcie lub naderwanie więzadeł bez trwałego przemieszczenia.' },
      ],
      uwazajNa: [
        'Mięsień może tylko CIĄGNĄĆ (kurczyć się) — nie potrafi pchać. Dlatego do ruchu w obie strony potrzebne są pary mięśni antagonistycznych.',
        'Kości dzieci są bardziej elastyczne, bo mają więcej substancji ORGANICZNYCH (kolagenu) — nie odwrotnie.',
        'Kifoza fizjologiczna jest w odcinku piersiowym i krzyżowym, lordoza — w szyjnym i lędźwiowym.',
      ],
      musiszWiedziec: [
        'Funkcje szkieletu: podporowa, ochronna, ruchowa (bierna), magazynowanie soli mineralnych, krwiotwórcza (czerwony szpik).',
        'Skurcz mięśnia wymaga impulsu nerwowego i energii z ATP; mięśnie działają antagonistycznie.',
      ],
    },
    diagramy: {
      'd-t303-kosc': function (k) {
        var w = 680, h = 360;
        var inner = k.frameTitle(w, 'Budowa kości długiej (przekrój podłużny)');
        // nasada górna
        inner += k.ellipse(140, 110, 70, 50, { fill: '#fbf1dc', stroke: '#b8860b' });
        inner += k.ellipse(140, 110, 56, 38, { fill: '#fbe8e6', stroke: '#c0392b', dash: '3 3' });
        inner += k.path('M85,78 Q140,48 195,78', { stroke: '#4a9c2f', strokeWidth: 5 });
        // trzon
        inner += k.rect(110, 150, 60, 140, { rx: 4, fill: '#f3e6c4', stroke: '#b8860b' });
        inner += k.rect(124, 156, 32, 128, { rx: 4, fill: '#fff1b8', stroke: '#d4b44a' });
        inner += k.line(106, 150, 106, 290, { stroke: '#2a6f97', strokeWidth: 3 });
        // nasada dolna
        inner += k.ellipse(140, 320, 60, 30, { fill: '#fbf1dc', stroke: '#b8860b' });
        inner += k.leader(170, 70, 300, 60, 1);
        inner += k.leader(170, 110, 300, 100, 2);
        inner += k.leader(106, 200, 300, 150, 3);
        inner += k.leader(168, 220, 300, 200, 4);
        inner += k.leader(140, 250, 300, 250, 5);
        inner += k.multilineText(320, 64, ['chrząstka stawowa — zmniejsza tarcie w stawie'], { size: 12 });
        inner += k.multilineText(320, 104, ['istota gąbczasta z czerwonym szpikiem (krwiotworzenie)'], { size: 12 });
        inner += k.multilineText(320, 154, ['okostna — wzrost na grubość, gojenie złamań'], { size: 12 });
        inner += k.multilineText(320, 204, ['istota zbita — twardość i wytrzymałość trzonu'], { size: 12 });
        inner += k.multilineText(320, 254, ['jama szpikowa ze szpikiem żółtym (tłuszczowym)'], { size: 12 });
        inner += k.text(320, 310, 'Górna i dolna część to nasady, środkowa — trzon.', { size: 11.5, fill: '#5b6b64' });
        return k.svg(w, h, inner);
      },
      'd-t303-antagonisci': function (k, s) {
        return s.tabela('Mięśnie antagonistyczne ramienia', ['Ruch', 'Mięsień dwugłowy (biceps)', 'Mięsień trójgłowy (triceps)'], [
          ['Zginanie w łokciu', 'KURCZY SIĘ (skraca, pogrubia)', 'rozkurcza się (rozciąga)'],
          ['Prostowanie w łokciu', 'rozkurcza się', 'KURCZY SIĘ'],
        ], { szerokosci: [180, 230, 230] });
      },
    },
    pytania: [
      { typ: 'multiple', poziom: 'latwy', punkty: 2, tresc: 'Zaznacz wszystkie funkcje szkieletu.', opcje: ['Podpora ciała', 'Ochrona narządów wewnętrznych', 'Wytwarzanie komórek krwi', 'Wytwarzanie enzymów trawiennych', 'Magazynowanie soli wapnia i fosforu'], poprawna: [0, 1, 2, 4], wyjasnienie: 'Szkielet podpiera ciało, chroni narządy, w czerwonym szpiku powstają komórki krwi, a kości magazynują sole mineralne. Enzymów trawiennych szkielet nie wytwarza.' },
      { typ: 'single', poziom: 'latwy', tresc: 'Gdzie powstają komórki krwi u dorosłego człowieka?', opcje: ['W żółtym szpiku kostnym', 'W czerwonym szpiku kostnym', 'W okostnej', 'W chrząstce stawowej'], poprawna: 1, wyjasnienie: 'Krwinki powstają w czerwonym szpiku kostnym, obecnym w istocie gąbczastej (np. mostek, kości miednicy, nasady kości długich).' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Która struktura oznaczona na schemacie kości odpowiada za wzrost kości na grubość i gojenie złamań?', diagramId: 'd-t303-kosc', opcje: ['1', '2', '3', '5'], poprawna: 2, wyjasnienie: '3 — okostna; jest unaczyniona i zawiera komórki kościotwórcze.', umiejetnosci: ['diagram'] },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Kości dzieci są bardziej elastyczne niż kości osób starszych, ponieważ zawierają więcej związków organicznych.', poprawna: 0, wyjasnienie: 'Prawda — przewaga kolagenu (związek organiczny) daje elastyczność; z wiekiem rośnie udział soli mineralnych i kości stają się kruche.' },
      { typ: 'table', poziom: 'trudny', punkty: 2, tresc: 'Kość wyprażono w płomieniu (próba A), a drugą taką samą kość moczono kilka dni w occie (próba B). Na podstawie wyników wybierz poprawny wniosek.', tabela: { tytul: 'Wyniki doświadczenia', kolumny: ['Próba', 'Co usunięto', 'Właściwości kości po doświadczeniu'], wiersze: [['A — prażenie', 'związki organiczne', 'twarda, krucha, rozsypuje się'], ['B — ocet', 'sole mineralne', 'miękka, elastyczna, daje się zgiąć']] }, opcje: ['Za twardość kości odpowiadają związki organiczne, a za elastyczność sole mineralne', 'Za twardość kości odpowiadają sole mineralne, a za elastyczność związki organiczne', 'Oba rodzaje związków odpowiadają wyłącznie za twardość', 'Ocet usuwa związki organiczne'], poprawna: 1, wyjasnienie: 'Po usunięciu soli (ocet) kość traci twardość, a po spaleniu substancji organicznych traci elastyczność. Zatem sole = twardość, związki organiczne = elastyczność.', umiejetnosci: ['doswiadczenie', 'tabela'] },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj element stawu do funkcji.', dopasowanie: { lewa: ['Chrząstka stawowa', 'Maź stawowa', 'Torebka stawowa', 'Więzadła'], prawa: ['Wzmacniają staw, łącząc kości', 'Zmniejsza tarcie, „smaruje” staw', 'Gładka powierzchnia, amortyzuje i zmniejsza tarcie', 'Otacza staw, wydziela maź'], pary: [2, 1, 3, 0] }, wyjasnienie: 'Chrząstka pokrywa powierzchnie stawowe, maź wypełnia jamę stawową, torebka otacza staw, więzadła go wzmacniają.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Co dzieje się z mięśniem dwugłowym ramienia podczas prostowania ręki w łokciu?', opcje: ['Kurczy się', 'Rozkurcza się', 'Nie zmienia się', 'Kurczy się razem z mięśniem trójgłowym'], poprawna: 1, wyjasnienie: 'Prostowanie w łokciu wykonuje mięsień trójgłowy (kurczy się), a jego antagonista — dwugłowy — rozkurcza się.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'gapfill', poziom: 'latwy', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Mięsień łączy się z kością za pomocą {{luka1}}, a kości w stawie są połączone {{luka2}}.', odpowiedziLuk: { luka1: ['ścięgna', 'ścięgien'], luka2: ['więzadłami', 'więzadłem'] }, wyjasnienie: 'Ścięgna: mięsień–kość; więzadła: kość–kość.' },
      { typ: 'ordering', poziom: 'sredni', punkty: 2, tresc: 'Uporządkuj odcinki kręgosłupa od góry do dołu.', elementy: ['Szyjny (7 kręgów)', 'Piersiowy (12 kręgów)', 'Lędźwiowy (5 kręgów)', 'Kość krzyżowa', 'Kość guziczna'], wyjasnienie: 'Kręgosłup: szyjny → piersiowy → lędźwiowy → krzyżowy → guziczny.' },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Który staw jest stawem kulistym?', opcje: ['Łokciowy', 'Kolanowy', 'Biodrowy', 'Międzypaliczkowy'], poprawna: 2, wyjasnienie: 'Biodrowy (i ramienny) to stawy kuliste — umożliwiają ruch w wielu płaszczyznach. Łokieć, kolano i stawy palców to stawy zawiasowe.' },
      { typ: 'chart', poziom: 'trudny', punkty: 2, tresc: 'Wykres przedstawia stężenie kwasu mlekowego we krwi biegacza. W której minucie biegacz zakończył intensywny wysiłek, jeśli po nim stężenie zaczęło spadać?', wykres: { typ: 'liniowy', tytul: 'Stężenie mleczanu we krwi', jednostka: 'mmol/l', dane: [{ etykieta: '0 min', wartosc: 1 }, { etykieta: '5 min', wartosc: 4 }, { etykieta: '10 min', wartosc: 9 }, { etykieta: '15 min', wartosc: 12 }, { etykieta: '20 min', wartosc: 7 }, { etykieta: '25 min', wartosc: 3 }] }, opcje: ['5 min', '10 min', '15 min', '25 min'], poprawna: 2, wyjasnienie: 'Maksimum przypada na 15. minutę — potem stężenie spada, bo mleczan jest usuwany/przetwarzany po ustaniu wysiłku.', umiejetnosci: ['wykres', 'analiza'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Wyjaśnij, dlaczego podczas bardzo intensywnego wysiłku w mięśniach gromadzi się kwas mlekowy i jaki ma to wpływ na pracę mięśni.', odpowiedzWzorcowa: 'Przy bardzo intensywnym wysiłku krew nie dostarcza do mięśni wystarczającej ilości tlenu, więc część energii (ATP) mięśnie uzyskują w procesie beztlenowym — fermentacji mleczanowej, której produktem jest kwas mlekowy (mleczan). Jego gromadzenie się zakwasza środowisko komórek i powoduje zmęczenie mięśni, spadek siły skurczu.', kryteria: ['Wskazano niedobór tlenu i przejście na beztlenowe uzyskiwanie energii (fermentację mleczanową)', 'Podano skutek: zmęczenie / spadek wydolności mięśni'], wyjasnienie: 'Łączy wiedzę o oddychaniu komórkowym z pracą mięśni — typowe zadanie integrujące.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Osteoporozie sprzyja przede wszystkim:', opcje: ['nadmiar białka w diecie', 'niedobór wapnia, witaminy D i mała aktywność fizyczna', 'nadmiar ruchu', 'częste picie wody'], poprawna: 1, wyjasnienie: 'Do ubytku masy kostnej przyczyniają się niedobory wapnia i witaminy D, brak ruchu, a u kobiet także zmiany hormonalne po menopauzie.' },
    ],
    fiszki: [
      ['Bierna i czynna część układu ruchu', 'Bierna — szkielet (kości i połączenia); czynna — mięśnie szkieletowe.'],
      ['Składniki kości i ich rola', 'Organiczne (kolagen) — elastyczność; mineralne (sole Ca, P) — twardość.'],
      ['Okostna', 'Błona na powierzchni kości; wzrost na grubość, gojenie złamań, odżywianie.'],
      ['Gdzie jest czerwony szpik?', 'W istocie gąbczastej (nasady kości długich, mostek, miednica, kręgi) — krwiotworzenie.'],
      ['Budowa stawu', 'Powierzchnie stawowe z chrząstką, torebka stawowa, jama stawowa z mazią, więzadła.'],
      ['Staw kulisty — przykłady', 'Ramienny, biodrowy (ruch w wielu płaszczyznach).'],
      ['Staw zawiasowy — przykłady', 'Łokciowy, kolanowy, międzypaliczkowe (ruch w jednej płaszczyźnie).'],
      ['Liczba kręgów w odcinkach kręgosłupa', 'Szyjny 7, piersiowy 12, lędźwiowy 5, + kość krzyżowa i guziczna.'],
      ['Krzywizny kręgosłupa', 'Lordoza szyjna i lędźwiowa, kifoza piersiowa i krzyżowa — amortyzacja.'],
      ['Antagoniści przy zginaniu łokcia', 'Biceps kurczy się, triceps rozkurcza.'],
      ['Ścięgno a więzadło', 'Ścięgno: mięsień–kość; więzadło: kość–kość.'],
      ['Skolioza', 'Boczne skrzywienie kręgosłupa.'],
    ],
  });
})();
