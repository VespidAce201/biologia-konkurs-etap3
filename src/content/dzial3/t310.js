(function () {
  'use strict';
  window.App.content.temat('t310', 'd3', {
    lekcja: {
      tytul: 'Narządy zmysłów',
      wprowadzenie:
        'Narządy zmysłów zawierają receptory — wyspecjalizowane komórki lub zakończenia nerwowe reagujące na określone bodźce (światło, dźwięk, substancje chemiczne, dotyk, temperaturę). Receptor zamienia bodziec na impuls nerwowy, który nerwem dociera do mózgu. Wrażenie (np. obraz, dźwięk) powstaje dopiero w odpowiednim ośrodku kory mózgowej.',
      sekcje: [
        {
          naglowek: 'Oko — budowa',
          diagramId: 'd-t310-oko',
          akapity: [
            'Gałka oczna ma trzy błony. Zewnętrzna to twardówka (nadaje kształt, chroni), która z przodu przechodzi w przezroczystą rogówkę (załamuje światło). Środkowa — naczyniówka — odżywia oko; z przodu tworzy ciało rzęskowe i tęczówkę z otworem — źrenicą. Mięśnie tęczówki regulują wielkość źrenicy, a więc ilość światła wpadającego do oka. Wewnętrzna błona to siatkówka z fotoreceptorami.',
            'Wewnątrz oka znajdują się: soczewka (dwuwypukła, elastyczna, zawieszona na więzadełkach ciała rzęskowego), ciecz wodnista (przed soczewką) i ciało szkliste (za soczewką, utrzymuje kształt gałki). Aparat ochronny oka tworzą powieki, rzęsy, brwi, gruczoły łzowe (łzy nawilżają i zawierają lizozym) i mięśnie poruszające gałką oczną.',
          ],
        },
        {
          naglowek: 'Widzenie, akomodacja i wady wzroku',
          akapity: [
            'W siatkówce są dwa rodzaje fotoreceptorów: pręciki (bardzo czułe na światło, widzenie po zmroku, czarno-białe) i czopki (widzenie barwne i ostre przy dobrym oświetleniu; najwięcej ich w plamce żółtej). W miejscu, gdzie z oka wychodzi nerw wzrokowy, nie ma fotoreceptorów — to tarcza nerwu wzrokowego, czyli plamka ślepa. Na siatkówce powstaje obraz rzeczywisty, pomniejszony i odwrócony; mózg „odwraca” go w ośrodku wzroku w płacie potylicznym.',
            'Akomodacja to dostosowanie oka do patrzenia z różnych odległości przez zmianę krzywizny soczewki: przy patrzeniu z bliska mięsień rzęskowy kurczy się, więzadełka się rozluźniają, a soczewka staje się bardziej wypukła. Adaptacja to przystosowanie do natężenia światła (zmiana średnicy źrenicy i czułości receptorów).',
            'Krótkowzroczność — obraz powstaje przed siatkówką (zbyt długa gałka oczna); korekta: soczewki rozpraszające (wklęsłe, „minusy”). Dalekowzroczność — obraz powstaje za siatkówką; korekta: soczewki skupiające (wypukłe, „plusy”). Astygmatyzm — nierówna krzywizna rogówki; daltonizm — zaburzenie rozróżniania barw (czopki).',
          ],
        },
        {
          naglowek: 'Ucho — słuch i równowaga',
          diagramId: 'd-t310-ucho',
          akapity: [
            'Ucho zewnętrzne (małżowina uszna i przewód słuchowy zewnętrzny) zbiera i kieruje fale dźwiękowe do błony bębenkowej. Ucho środkowe to jama bębenkowa z trzema kosteczkami słuchowymi: młoteczkiem, kowadełkiem i strzemiączkiem, które wzmacniają drgania i przekazują je do ucha wewnętrznego. Trąbka słuchowa (Eustachiusza) łączy ucho środkowe z gardłem i wyrównuje ciśnienie po obu stronach błony bębenkowej.',
            'Ucho wewnętrzne zawiera ślimak z narządem spiralnym (Cortiego), w którym receptory słuchu (komórki zmysłowe z rzęskami) zamieniają drgania płynu na impulsy nerwowe, oraz narząd równowagi: przedsionek (rejestruje położenie głowy) i trzy kanały półkoliste (rejestrują ruchy obrotowe). Nadmierny hałas (powyżej ok. 85 dB przy długim działaniu) trwale uszkadza komórki zmysłowe ślimaka.',
          ],
        },
        {
          naglowek: 'Smak, węch i zmysły skóry',
          akapity: [
            'Receptory smaku (kubki smakowe) leżą głównie na języku i rozpoznają smak słodki, słony, kwaśny, gorzki i umami. Receptory węchu znajdują się w nabłonku węchowym w górnej części jamy nosowej. Oba zmysły są chemiczne — reagują na substancje rozpuszczone w ślinie lub śluzie. Węch w dużej mierze odpowiada za odczuwanie „smaku” potraw, dlatego przy katarze jedzenie wydaje się bez smaku.',
            'W skórze znajdują się receptory dotyku, ucisku, ciepła, zimna i bólu; ich rozmieszczenie jest nierównomierne — najwięcej jest na opuszkach palców, wargach i języku.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Receptor', definicja: 'Komórka lub zakończenie nerwowe odbierające określony bodziec i zamieniające go na impuls nerwowy.' },
        { termin: 'Akomodacja', definicja: 'Zdolność oka do ostrego widzenia przedmiotów z różnych odległości dzięki zmianie krzywizny soczewki.' },
        { termin: 'Plamka żółta', definicja: 'Miejsce na siatkówce z największym zagęszczeniem czopków — najostrzejsze widzenie.' },
        { termin: 'Plamka ślepa', definicja: 'Miejsce wyjścia nerwu wzrokowego z gałki ocznej, bez fotoreceptorów.' },
        { termin: 'Kosteczki słuchowe', definicja: 'Młoteczek, kowadełko i strzemiączko w uchu środkowym — przenoszą i wzmacniają drgania błony bębenkowej.' },
        { termin: 'Trąbka słuchowa', definicja: 'Przewód łączący ucho środkowe z gardłem, wyrównujący ciśnienie po obu stronach błony bębenkowej.' },
      ],
      zapamietajRoznice: [
        { a: 'Pręciki', b: 'Czopki', roznica: 'Pręciki — bardzo czułe na światło, widzenie po zmroku, nie rozróżniają barw. Czopki — widzenie barwne i ostre przy dobrym świetle, skupione w plamce żółtej.' },
        { a: 'Krótkowzroczność', b: 'Dalekowzroczność', roznica: 'Krótkowzroczność — obraz przed siatkówką, okulary rozpraszające (wklęsłe). Dalekowzroczność — obraz za siatkówką, okulary skupiające (wypukłe).' },
      ],
      uwazajNa: [
        'Wrażenie wzrokowe powstaje w MÓZGU (płat potyliczny), a nie w oku.',
        'Narząd równowagi znajduje się w uchu WEWNĘTRZNYM (przedsionek i kanały półkoliste), nie w móżdżku — móżdżek tylko wykorzystuje te informacje.',
        'Przy patrzeniu z bliska soczewka staje się BARDZIEJ wypukła.',
      ],
      musiszWiedziec: [
        'Droga światła: rogówka → ciecz wodnista → źrenica → soczewka → ciało szkliste → siatkówka.',
        'Droga dźwięku: małżowina → przewód słuchowy → błona bębenkowa → młoteczek → kowadełko → strzemiączko → ślimak (narząd spiralny) → nerw słuchowy → kora mózgu (płat skroniowy).',
      ],
    },
    diagramy: {
      'd-t310-oko': function (k) {
        var w = 680, h = 380;
        var inner = k.frameTitle(w, 'Budowa oka (przekrój poziomy)');
        inner += k.circle(300, 190, 130, { fill: '#ffffff', stroke: '#8a9b93', strokeWidth: 6 }); // twardówka
        inner += k.circle(300, 190, 122, { fill: '#eef6f1', stroke: '#c0392b', strokeWidth: 3 }); // naczyniówka
        inner += k.circle(300, 190, 117, { fill: '#e5f0f7', stroke: '#8a4fbf', strokeWidth: 3 }); // siatkówka
        inner += k.path('M175,130 Q140,190 175,250', { stroke: '#2a6f97', strokeWidth: 4 }); // rogówka
        inner += k.line(186, 135, 186, 172, { stroke: '#4a3b2a', strokeWidth: 6 });
        inner += k.line(186, 208, 186, 245, { stroke: '#4a3b2a', strokeWidth: 6 });
        inner += k.ellipse(210, 190, 18, 38, { fill: '#fdf3c4', stroke: '#b8860b', strokeWidth: 2 });
        inner += k.rect(410, 212, 86, 24, { rx: 4, fill: '#fbf1dc', stroke: '#b8860b' });
        inner += k.circle(414, 190, 6, { fill: '#f4d03f', stroke: '#b8860b' });
        inner += k.leader(152, 160, 90, 110, 1);
        inner += k.leader(186, 150, 130, 70, 2);
        inner += k.leader(210, 175, 250, 60, 3);
        inner += k.leader(300, 60, 340, 40, 4);
        inner += k.leader(380, 100, 470, 80, 5);
        inner += k.leader(414, 190, 510, 160, 6);
        inner += k.leader(480, 224, 540, 262, 7);
        inner += k.leader(300, 200, 300, 280, 8);
        inner += k.multilineText(30, 340, ['1 — rogówka  2 — tęczówka (otwór: źrenica)  3 — soczewka  4 — twardówka  5 — siatkówka', '6 — plamka żółta  7 — nerw wzrokowy (plamka ślepa)  8 — ciało szkliste'], { size: 11.5, lineHeight: 17 });
        return k.svg(w, h, inner);
      },
      'd-t310-ucho': function (k, s) {
        return s.tabela('Budowa i funkcje ucha', ['Część ucha', 'Elementy', 'Funkcja'], [
          ['Ucho zewnętrzne', 'małżowina uszna, przewód słuchowy zewnętrzny', 'zbieranie i kierowanie fal dźwiękowych do błony bębenkowej'],
          ['Ucho środkowe', 'błona bębenkowa, młoteczek, kowadełko, strzemiączko, trąbka słuchowa', 'przenoszenie i wzmacnianie drgań; wyrównywanie ciśnienia'],
          ['Ucho wewnętrzne — ślimak', 'narząd spiralny (Cortiego) z receptorami słuchu', 'zamiana drgań na impulsy nerwowe'],
          ['Ucho wewnętrzne — narząd równowagi', 'przedsionek, 3 kanały półkoliste', 'rejestrowanie położenia i ruchów głowy'],
        ], { szerokosci: [170, 240, 230] });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Które fotoreceptory odpowiadają za widzenie barwne?', opcje: ['Pręciki', 'Czopki', 'Kubki smakowe', 'Komórki narządu spiralnego'], poprawna: 1, wyjasnienie: 'Czopki rozróżniają barwy; pręciki odpowiadają za widzenie po zmroku.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Która struktura oznaczona na schemacie oka zmienia swoją krzywiznę podczas akomodacji?', diagramId: 'd-t310-oko', opcje: ['1', '2', '3', '5'], poprawna: 2, wyjasnienie: '3 — soczewka; przy patrzeniu z bliska staje się bardziej wypukła.', umiejetnosci: ['diagram'] },
      { typ: 'diagram', poziom: 'sredni', tresc: 'W którym miejscu (numer na schemacie) nie ma fotoreceptorów?', diagramId: 'd-t310-oko', opcje: ['5', '6', '7', '8'], poprawna: 2, wyjasnienie: '7 — miejsce wyjścia nerwu wzrokowego, czyli plamka ślepa.', umiejetnosci: ['diagram'] },
      { typ: 'ordering', poziom: 'sredni', punkty: 2, tresc: 'Uporządkuj elementy w kolejności przekazywania drgań dźwiękowych.', elementy: ['Błona bębenkowa', 'Młoteczek', 'Kowadełko', 'Strzemiączko', 'Ślimak'], wyjasnienie: 'Drgania: błona bębenkowa → młoteczek → kowadełko → strzemiączko → płyn w ślimaku → receptory.' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj wadę wzroku do opisu.', dopasowanie: { lewa: ['Krótkowzroczność', 'Dalekowzroczność', 'Astygmatyzm', 'Daltonizm'], prawa: ['Nierówna krzywizna rogówki — obraz zniekształcony', 'Obraz powstaje za siatkówką; soczewki skupiające', 'Zaburzenie rozróżniania barw', 'Obraz powstaje przed siatkówką; soczewki rozpraszające'], pary: [3, 1, 0, 2] }, wyjasnienie: 'Krótkowzroczność — „minusy”, dalekowzroczność — „plusy”, astygmatyzm — rogówka, daltonizm — czopki.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Narząd równowagi znajduje się w uchu środkowym.', poprawna: 1, wyjasnienie: 'Fałsz — przedsionek i kanały półkoliste należą do ucha wewnętrznego.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Czemu służy trąbka słuchowa?', opcje: ['Wzmacnia dźwięki', 'Wyrównuje ciśnienie po obu stronach błony bębenkowej', 'Zawiera receptory słuchu', 'Rejestruje ruchy obrotowe głowy'], poprawna: 1, wyjasnienie: 'Trąbka słuchowa łączy ucho środkowe z gardłem; przełykanie podczas startu samolotu pomaga wyrównać ciśnienie.' },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Przy patrzeniu z bliska mięsień rzęskowy się {{luka1}}, a soczewka staje się bardziej {{luka2}}.', odpowiedziLuk: { luka1: ['kurczy'], luka2: ['wypukła'] }, wyjasnienie: 'Skurcz mięśnia rzęskowego rozluźnia więzadełka, a elastyczna soczewka uwypukla się.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Dlaczego po wejściu z jasnego pomieszczenia do ciemnego początkowo nic nie widzimy, a po kilku minutach zaczynamy rozróżniać kształty (ale nie barwy)?', opcje: ['Bo soczewka zmienia kształt', 'Bo źrenica rozszerza się, a pręciki stopniowo zwiększają czułość; czopki przy słabym świetle nie działają', 'Bo czopki potrzebują czasu, by zacząć rozróżniać barwy', 'Bo nerw wzrokowy przestaje przewodzić impulsy'], poprawna: 1, wyjasnienie: 'To adaptacja do ciemności: rozszerzenie źrenicy i wzrost czułości pręcików. Pręciki nie rozróżniają barw.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Podczas kataru potrawy wydają się mniej smaczne. Wyjaśnij to zjawisko, odwołując się do budowy i działania narządów smaku i węchu.', odpowiedzWzorcowa: 'Kubki smakowe na języku rozpoznają tylko podstawowe smaki (słodki, słony, kwaśny, gorzki, umami). Bogactwo „smaku” potraw zależy w dużej mierze od zapachu — lotne substancje docierają do receptorów węchu w górnej części jamy nosowej. Przy katarze obrzęk i nadmiar śluzu utrudniają dotarcie tych substancji do nabłonka węchowego, więc odczuwamy tylko smaki podstawowe.', kryteria: ['Wskazano, że receptory smaku rozpoznają tylko kilka smaków podstawowych, a pełne wrażenie zależy od węchu', 'Wskazano, że śluz/obrzęk przy katarze utrudnia dostęp substancji do receptorów węchu'], wyjasnienie: 'Smak i węch współpracują — oba są zmysłami chemicznymi.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'chart', poziom: 'trudny', punkty: 1, tresc: 'Wykres przedstawia czas bezpiecznego przebywania w hałasie o różnym natężeniu. Ile godzin dziennie można bezpiecznie przebywać przy hałasie 91 dB?', wykres: { typ: 'slupkowy', tytul: 'Dopuszczalny czas ekspozycji na hałas', jednostka: 'godziny', dane: [{ etykieta: '85 dB', wartosc: 8 }, { etykieta: '88 dB', wartosc: 4 }, { etykieta: '91 dB', wartosc: 2 }, { etykieta: '94 dB', wartosc: 1 }, { etykieta: '97 dB', wartosc: 0.5 }] }, opcje: ['8 h', '4 h', '2 h', '1 h'], poprawna: 2, wyjasnienie: 'Odczyt z wykresu: 91 dB — 2 godziny. Każde 3 dB więcej skraca bezpieczny czas o połowę.', umiejetnosci: ['wykres'] },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz elementy aparatu ochronnego oka.', opcje: ['Powieki i rzęsy', 'Gruczoły łzowe', 'Soczewka', 'Brwi', 'Siatkówka'], poprawna: [0, 1, 3], wyjasnienie: 'Aparat ochronny: powieki, rzęsy, brwi, gruczoły łzowe (i spojówka). Soczewka i siatkówka to elementy gałki ocznej.' },
    ],
    fiszki: [
      ['Trzy błony gałki ocznej', 'Twardówka (z rogówką), naczyniówka (z tęczówką i ciałem rzęskowym), siatkówka.'],
      ['Pręciki', 'Widzenie po zmroku, czarno-białe; bardzo czułe na światło.'],
      ['Czopki', 'Widzenie barwne i ostre; najwięcej w plamce żółtej.'],
      ['Plamka ślepa', 'Miejsce wyjścia nerwu wzrokowego — brak fotoreceptorów.'],
      ['Akomodacja', 'Zmiana krzywizny soczewki — ostre widzenie z różnych odległości.'],
      ['Krótkowzroczność — korekta', 'Soczewki rozpraszające (wklęsłe, „minusy”).'],
      ['Dalekowzroczność — korekta', 'Soczewki skupiające (wypukłe, „plusy”).'],
      ['Kosteczki słuchowe', 'Młoteczek, kowadełko, strzemiączko (ucho środkowe).'],
      ['Narząd spiralny (Cortiego)', 'W ślimaku; receptory słuchu.'],
      ['Narząd równowagi', 'Przedsionek i trzy kanały półkoliste w uchu wewnętrznym.'],
      ['Ośrodek wzroku', 'Płat potyliczny kory mózgu.'],
      ['Ośrodek słuchu', 'Płat skroniowy kory mózgu.'],
      ['Smaki podstawowe', 'Słodki, słony, kwaśny, gorzki, umami.'],
    ],
  });
})();
