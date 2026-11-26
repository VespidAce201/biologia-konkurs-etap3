(function () {
  'use strict';
  window.App.content.temat('t308', 'd3', {
    lekcja: {
      tytul: 'Układ moczowy i wydalanie',
      wprowadzenie:
        'Wydalanie to usuwanie z organizmu zbędnych i szkodliwych produktów przemiany materii (np. mocznika, CO₂, nadmiaru soli i wody). Nie należy go mylić z defekacją — usuwaniem niestrawionych resztek pokarmu, które nigdy nie weszły do komórek. Głównym narządem wydalniczym są nerki; wydalanie odbywa się też przez płuca (CO₂, para wodna) i skórę (pot).',
      sekcje: [
        {
          naglowek: 'Budowa układu moczowego',
          diagramId: 'd-t308-uklad',
          akapity: [
            'Układ moczowy tworzą: dwie nerki (wytwarzają mocz), moczowody (odprowadzają mocz do pęcherza), pęcherz moczowy (gromadzi mocz) i cewka moczowa (wyprowadza mocz na zewnątrz). Nerki leżą w jamie brzusznej po obu stronach kręgosłupa, na wysokości odcinka lędźwiowego.',
            'Na przekroju nerki widać korę (na zewnątrz), rdzeń z piramidami nerkowymi i miedniczkę nerkową, z której wychodzi moczowód. Podstawową jednostką budowy i funkcji nerki jest nefron — w każdej nerce jest ich ok. miliona. Nefron składa się z ciałka nerkowego (kłębuszek naczyń włosowatych otoczony torebką) i kanalika nerkowego.',
          ],
        },
        {
          naglowek: 'Powstawanie moczu',
          diagramId: 'd-t308-mocz',
          akapity: [
            'Filtracja: w kłębuszku krew płynie pod wysokim ciśnieniem i woda wraz z małymi cząsteczkami (glukoza, aminokwasy, sole, mocznik) przechodzi do torebki — powstaje mocz pierwotny (ok. 150–180 litrów na dobę). Krwinki i duże białka osocza nie przechodzą przez filtr.',
            'Wchłanianie zwrotne (resorpcja): w kanaliku nerkowym do krwi wracają cała glukoza, aminokwasy, większość wody i potrzebne sole. Powstaje mocz ostateczny (ok. 1,5 litra na dobę), zawierający wodę, mocznik, kwas moczowy, kreatyninę i nadmiar soli. Część substancji (np. niektóre leki, jony) jest dodatkowo wydzielana z krwi do kanalika.',
          ],
        },
        {
          naglowek: 'Nerki a homeostaza',
          akapity: [
            'Nerki utrzymują stałą ilość wody i stężenie soli w organizmie oraz odpowiedni odczyn (pH) krwi. Gdy pijemy mało, przysadka wydziela więcej hormonu antydiuretycznego (wazopresyny, ADH) — w kanalikach wchłania się więcej wody i powstaje mniej, bardziej stężonego moczu. Gdy pijemy dużo, wydzielanie ADH maleje, a moczu jest więcej i jest rozcieńczony.',
            'Mocznik powstaje w wątrobie z amoniaku — toksycznego produktu rozkładu aminokwasów — i jest transportowany krwią do nerek.',
          ],
        },
        {
          naglowek: 'Choroby układu moczowego',
          akapity: [
            'Zakażenia (zapalenie pęcherza moczowego, odmiedniczkowe zapalenie nerek), kamica nerkowa (złogi soli w miedniczce lub moczowodzie, sprzyja jej picie zbyt małej ilości wody), niewydolność nerek (leczona dializą lub przeszczepem nerki). Badanie ogólne moczu pozwala wykryć wiele chorób: obecność glukozy może wskazywać na cukrzycę, a białka lub krwinek — na uszkodzenie nerek.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Wydalanie', definicja: 'Usuwanie z organizmu zbędnych lub szkodliwych produktów przemiany materii (mocznik, CO₂, nadmiar wody i soli).' },
        { termin: 'Nefron', definicja: 'Podstawowa jednostka budowy i funkcji nerki: ciałko nerkowe (kłębuszek + torebka) i kanalik nerkowy.' },
        { termin: 'Mocz pierwotny', definicja: 'Przesącz z krwi w torebce nefronu — woda z drobnymi cząsteczkami (glukoza, aminokwasy, sole, mocznik), bez krwinek i dużych białek.' },
        { termin: 'Mocz ostateczny', definicja: 'Mocz powstały po wchłanianiu zwrotnym — woda, mocznik, kwas moczowy, kreatynina, nadmiar soli.' },
        { termin: 'Mocznik', definicja: 'Główny azotowy produkt przemiany materii człowieka; powstaje w wątrobie z amoniaku.' },
        { termin: 'ADH (wazopresyna)', definicja: 'Hormon przysadki zwiększający wchłanianie zwrotne wody w nerkach.' },
      ],
      zapamietajRoznice: [
        { a: 'Wydalanie', b: 'Defekacja', roznica: 'Wydalanie usuwa produkty przemiany materii, które powstały w komórkach (mocznik, CO₂). Defekacja usuwa niestrawione resztki pokarmu (kał), które nie brały udziału w metabolizmie komórek.' },
        { a: 'Mocz pierwotny', b: 'Mocz ostateczny', roznica: 'Pierwotny — ok. 150–180 l/dobę, zawiera glukozę i aminokwasy. Ostateczny — ok. 1,5 l/dobę, prawidłowo nie zawiera glukozy ani białka.' },
      ],
      uwazajNa: [
        'Mocznik powstaje w WĄTROBIE, a nerki go tylko usuwają.',
        'Glukoza w moczu ostatecznym zdrowego człowieka nie występuje — cała jest wchłaniana zwrotnie.',
        'Płuca również są narządem wydalniczym (CO₂ i para wodna).',
      ],
      musiszWiedziec: [
        'Droga moczu: nerka → miedniczka → moczowód → pęcherz moczowy → cewka moczowa.',
        'Etapy powstawania moczu: filtracja w kłębuszku → wchłanianie zwrotne w kanaliku (→ wydzielanie kanalikowe).',
      ],
    },
    diagramy: {
      'd-t308-uklad': function (k) {
        var w = 680, h = 380;
        var inner = k.frameTitle(w, 'Układ moczowy człowieka (schemat)');
        inner += k.ellipse(200, 120, 48, 72, { fill: '#fbe8e6', stroke: '#c0392b' });
        inner += k.ellipse(480, 120, 48, 72, { fill: '#fbe8e6', stroke: '#c0392b' });
        inner += k.ellipse(220, 120, 18, 30, { fill: '#fbf1dc', stroke: '#b8860b' });
        inner += k.ellipse(460, 120, 18, 30, { fill: '#fbf1dc', stroke: '#b8860b' });
        inner += k.path('M228,146 Q260,230 318,280', { stroke: '#b8860b', strokeWidth: 4 });
        inner += k.path('M452,146 Q420,230 362,280', { stroke: '#b8860b', strokeWidth: 4 });
        inner += k.ellipse(340, 300, 50, 36, { fill: '#fff7d6', stroke: '#b8860b' });
        inner += k.line(340, 336, 340, 368, { stroke: '#b8860b', strokeWidth: 4 });
        inner += k.line(340, 40, 340, 260, { stroke: '#c0392b', strokeWidth: 5 });
        inner += k.line(355, 40, 355, 260, { stroke: '#2a6f97', strokeWidth: 5 });
        inner += k.leader(152, 120, 90, 90, 1);
        inner += k.leader(260, 210, 120, 230, 2);
        inner += k.leader(390, 300, 470, 320, 3);
        inner += k.leader(340, 360, 250, 360, 4);
        inner += k.leader(220, 120, 110, 150, 5);
        inner += k.multilineText(520, 230, ['1 — nerka', '2 — moczowód', '3 — pęcherz moczowy', '4 — cewka moczowa', '5 — miedniczka nerkowa', 'czerwone — aorta', 'niebieskie — żyła główna dolna'], { size: 11.5, lineHeight: 17 });
        return k.svg(w, h, inner);
      },
      'd-t308-mocz': function (k, s) {
        return s.przeplyw('Powstawanie moczu w nefronie', [
          ['Krew w kłębuszku', 'wysokie ciśnienie'],
          ['Filtracja', 'woda i małe cząsteczki przechodzą do torebki'],
          ['Mocz pierwotny', 'ok. 150–180 l/dobę, z glukozą'],
          ['Wchłanianie zwrotne w kanaliku', 'glukoza, aminokwasy, większość wody i soli wracają do krwi'],
          ['Mocz ostateczny', 'ok. 1,5 l/dobę: woda, mocznik, sole'],
          ['Miedniczka → moczowód → pęcherz', 'gromadzenie i usunięcie'],
        ], { naKolumny: 3 });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Co jest podstawową jednostką budowy i funkcji nerki?', opcje: ['Pęcherzyk', 'Nefron', 'Neuron', 'Kosmek'], poprawna: 1, wyjasnienie: 'Nefron — ciałko nerkowe i kanalik nerkowy.' },
      { typ: 'ordering', poziom: 'latwy', punkty: 2, tresc: 'Uporządkuj narządy w kolejności przepływu moczu.', elementy: ['Nerka', 'Moczowód', 'Pęcherz moczowy', 'Cewka moczowa'], wyjasnienie: 'Mocz powstaje w nerce, spływa moczowodem do pęcherza i jest wydalany przez cewkę.' },
      { typ: 'truefalse', poziom: 'latwy', tresc: 'Mocznik powstaje w nerkach.', poprawna: 1, wyjasnienie: 'Fałsz — mocznik powstaje w wątrobie z amoniaku; nerki go usuwają.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Który element oznaczony na schemacie gromadzi mocz przed jego wydaleniem?', diagramId: 'd-t308-uklad', opcje: ['1', '2', '3', '4'], poprawna: 2, wyjasnienie: '3 — pęcherz moczowy.', umiejetnosci: ['diagram'] },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Które substancje u zdrowego człowieka występują w moczu pierwotnym, ale NIE ma ich w moczu ostatecznym?', opcje: ['Glukoza', 'Aminokwasy', 'Mocznik', 'Woda', 'Krwinki czerwone'], poprawna: [0, 1], wyjasnienie: 'Glukoza i aminokwasy są całkowicie wchłaniane zwrotnie. Mocznik i woda są w obu rodzajach moczu, a krwinek nie ma w żadnym.', umiejetnosci: ['analiza'] },
      { typ: 'table', poziom: 'trudny', punkty: 2, tresc: 'Tabela przedstawia stężenie substancji w osoczu, moczu pierwotnym i ostatecznym. Która substancja jest zatężana w moczu ostatecznym (jej stężenie rośnie najbardziej)?', tabela: { tytul: 'Stężenie substancji (g/l)', kolumny: ['Substancja', 'Osocze krwi', 'Mocz pierwotny', 'Mocz ostateczny'], wiersze: [['Białka', '70', '0', '0'], ['Glukoza', '1', '1', '0'], ['Mocznik', '0,3', '0,3', '20'], ['Sód', '3,2', '3,2', '3,5']] }, opcje: ['Białka', 'Glukoza', 'Mocznik', 'Sód'], poprawna: 2, wyjasnienie: 'Stężenie mocznika rośnie ok. 67 razy (0,3 → 20 g/l), bo z kanalików wchłania się większość wody, a mocznik w dużej mierze zostaje.', umiejetnosci: ['tabela', 'analiza'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Na podstawie tabeli z poprzedniego zadania wyjaśnij, dlaczego białek nie ma w moczu pierwotnym.', opcje: ['Białka są wchłaniane zwrotnie w kanaliku', 'Cząsteczki białek są zbyt duże, by przejść przez filtr w kłębuszku', 'Białka są rozkładane w pęcherzu moczowym', 'Białka zamieniane są w mocznik w nerce'], poprawna: 1, wyjasnienie: 'Ściana kłębuszka i torebki działa jak filtr — przepuszcza tylko małe cząsteczki.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Pierwszy etap powstawania moczu to {{luka1}} zachodząca w kłębuszku nerkowym, a drugi to wchłanianie {{luka2}} w kanaliku.', odpowiedziLuk: { luka1: ['filtracja'], luka2: ['zwrotne'] }, wyjasnienie: 'Filtracja → wchłanianie zwrotne (resorpcja).' },
      { typ: 'single', poziom: 'sredni', tresc: 'Obecność glukozy w moczu ostatecznym może świadczyć o:', opcje: ['prawidłowej pracy nerek', 'cukrzycy (zbyt wysokim stężeniu glukozy we krwi)', 'niedoborze witaminy C', 'odwodnieniu'], poprawna: 1, wyjasnienie: 'Gdy stężenie glukozy we krwi jest bardzo wysokie, kanaliki nie nadążają z jej wchłanianiem i glukoza pojawia się w moczu.' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj narząd do substancji, którą wydala.', dopasowanie: { lewa: ['Nerki', 'Płuca', 'Skóra'], prawa: ['CO₂ i para wodna', 'Pot: woda, sole, trochę mocznika', 'Mocznik, nadmiar wody i soli (mocz)'], pary: [2, 0, 1] }, wyjasnienie: 'Wydalanie zachodzi przez nerki (mocz), płuca (CO₂) i skórę (pot).' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'W upalny dzień, gdy dużo się pocimy i mało pijemy, oddajemy niewiele ciemnego (stężonego) moczu. Wyjaśnij mechanizm tego zjawiska.', odpowiedzWzorcowa: 'Utrata wody z potem i małe picie zwiększają stężenie substancji we krwi. Przysadka wydziela wtedy więcej hormonu antydiuretycznego (ADH, wazopresyny), który zwiększa wchłanianie zwrotne wody w kanalikach nerkowych. Więcej wody wraca do krwi, więc moczu jest mało, a substancje w nim są bardziej stężone.', kryteria: ['Wskazano zwiększone wydzielanie ADH (wazopresyny) przy niedoborze wody', 'Wskazano skutek: większe wchłanianie zwrotne wody w kanalikach → mało stężonego moczu'], wyjasnienie: 'Przykład homeostazy wodnej regulowanej hormonalnie.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Usuwanie kału z organizmu jest przykładem wydalania.', poprawna: 1, wyjasnienie: 'Fałsz — to defekacja, czyli usuwanie niestrawionych resztek pokarmu, a nie produktów przemiany materii komórek.' },
    ],
    fiszki: [
      ['Narządy układu moczowego', 'Nerki, moczowody, pęcherz moczowy, cewka moczowa.'],
      ['Nefron', 'Ciałko nerkowe (kłębuszek + torebka) i kanalik nerkowy.'],
      ['Filtracja', 'Przechodzenie wody i małych cząsteczek z krwi kłębuszka do torebki → mocz pierwotny.'],
      ['Wchłanianie zwrotne', 'Powrót glukozy, aminokwasów, wody i soli z kanalika do krwi.'],
      ['Ilość moczu pierwotnego i ostatecznego', 'Ok. 150–180 l i ok. 1,5 l na dobę.'],
      ['Gdzie powstaje mocznik?', 'W wątrobie, z amoniaku.'],
      ['ADH (wazopresyna)', 'Hormon przysadki — zwiększa wchłanianie zwrotne wody w nerkach.'],
      ['Wydalanie a defekacja', 'Wydalanie — produkty przemiany materii; defekacja — niestrawione resztki.'],
      ['Kamica nerkowa', 'Złogi soli w drogach moczowych; sprzyja picie zbyt małej ilości wody.'],
      ['Dializa', 'Sztuczne oczyszczanie krwi przy niewydolności nerek.'],
    ],
  });
})();
