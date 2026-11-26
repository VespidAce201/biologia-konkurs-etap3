(function () {
  'use strict';
  window.App.content.temat('t304', 'd3', {
    lekcja: {
      tytul: 'Układ pokarmowy i odżywianie się',
      wprowadzenie:
        'Pokarm dostarcza energii i materiału budulcowego, ale większość jego składników to duże cząsteczki (białka, wielocukry, tłuszcze), które nie przechodzą przez ścianę jelita. Układ pokarmowy rozkłada je mechanicznie i chemicznie (enzymatycznie) na proste związki, wchłania je do krwi i limfy, a niestrawione resztki usuwa z organizmu.',
      sekcje: [
        {
          naglowek: 'Składniki pokarmowe i ich rola',
          akapity: [
            'Białka są głównie budulcowe (enzymy, przeciwciała, hormony, białka mięśni); trawione są do aminokwasów. Węglowodany są głównym źródłem energii (skrobia → glukoza); błonnik (celuloza) nie jest trawiony przez człowieka, ale pobudza perystaltykę jelit. Tłuszcze to zapasowe źródło energii, budulec błon komórkowych, rozpuszczają się w nich witaminy A, D, E i K.',
            'Witaminy regulują przemiany w organizmie, a ich niedobór powoduje awitaminozy: A — kurza ślepota; D — krzywica; C — szkorbut (krwawienie dziąseł); K — zaburzenia krzepnięcia krwi; B1 — choroba beri-beri; B12 i kwas foliowy — niedokrwistość. Składniki mineralne: wapń (kości, krzepnięcie krwi, skurcz mięśni), żelazo (hemoglobina — jego niedobór daje anemię), jod (hormony tarczycy), fluor (szkliwo zębów).',
          ],
        },
        {
          naglowek: 'Odcinki przewodu pokarmowego',
          diagramId: 'd-t304-droga',
          akapity: [
            'Jama ustna: zęby rozdrabniają pokarm, ślina zawiera amylazę ślinową, która zaczyna trawić skrobię, oraz śluz zwilżający kęs. Gardło i przełyk przesuwają kęs dzięki ruchom perystaltycznym (falowym skurczom mięśni gładkich).',
            'Żołądek: sok żołądkowy zawiera kwas solny (zabija drobnoustroje, tworzy kwaśne środowisko, aktywuje pepsynę) i pepsynę, która rozpoczyna trawienie białek. Śluz chroni ścianę żołądka przed samostrawieniem.',
            'Jelito cienkie (dwunastnica, jelito czcze i kręte): to tu zachodzi większość trawienia i prawie całe wchłanianie. Do dwunastnicy uchodzą sok trzustkowy (amylaza, lipaza, trypsyna i inne enzymy) oraz żółć z wątroby. Błona śluzowa jelita tworzy kosmki jelitowe, które ogromnie zwiększają powierzchnię wchłaniania; w kosmku znajdują się naczynia krwionośne (cukry, aminokwasy) i naczynie limfatyczne (produkty trawienia tłuszczów).',
            'Jelito grube: wchłanianie wody i soli mineralnych, formowanie kału. Żyjące tam bakterie wytwarzają m.in. witaminę K i niektóre witaminy z grupy B.',
          ],
        },
        {
          naglowek: 'Gruczoły trawienne i enzymy',
          diagramId: 'd-t304-enzymy',
          akapity: [
            'Wątroba wytwarza żółć, która nie zawiera enzymów, ale emulguje tłuszcze — rozbija je na drobne kropelki, zwiększając powierzchnię działania lipazy. Żółć gromadzi się w pęcherzyku żółciowym. Wątroba magazynuje też glikogen, unieszkodliwia toksyny i wytwarza mocznik.',
            'Trzustka wydziela sok trzustkowy z enzymami trawiącymi wszystkie grupy związków oraz wodorowęglany zobojętniające kwaśną treść z żołądka. Enzymy działają w określonym pH: pepsyna w kwaśnym (pH ok. 2), enzymy jelitowe i trzustkowe w lekko zasadowym.',
          ],
        },
        {
          naglowek: 'Zdrowe odżywianie i choroby układu pokarmowego',
          akapity: [
            'Zasady zdrowego żywienia: regularne posiłki, warzywa i owoce, produkty pełnoziarniste (błonnik), ograniczenie cukru, soli i tłuszczów zwierzęcych, odpowiednia ilość wody. Zapotrzebowanie energetyczne zależy od wieku, płci, masy ciała i aktywności fizycznej.',
            'Choroby: próchnica zębów, choroba wrzodowa żołądka (często związana z bakterią Helicobacter pylori), WZW A (żółtaczka pokarmowa) i WZW B/C (wirusowe zapalenia wątroby), salmonelloza, rak jelita grubego. Zaburzenia odżywiania: otyłość, anoreksja, bulimia. Choroby pasożytnicze: tasiemczyca, glistnica, owsica.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Trawienie', definicja: 'Rozkład złożonych składników pokarmu na proste związki, które mogą być wchłonięte — mechaniczny (rozdrabnianie) i chemiczny (enzymatyczny).' },
        { termin: 'Perystaltyka', definicja: 'Falowe skurcze mięśni gładkich ściany przewodu pokarmowego, przesuwające treść pokarmową.' },
        { termin: 'Kosmki jelitowe', definicja: 'Palczaste wypustki błony śluzowej jelita cienkiego, zwiększające powierzchnię wchłaniania; zawierają naczynia krwionośne i limfatyczne.' },
        { termin: 'Emulgacja tłuszczów', definicja: 'Rozbicie tłuszczu na drobne kropelki przez żółć — ułatwia działanie lipazy.' },
        { termin: 'Awitaminoza', definicja: 'Choroba wywołana brakiem określonej witaminy (np. szkorbut przy braku witaminy C).' },
        { termin: 'Pepsyna', definicja: 'Enzym soku żołądkowego rozpoczynający trawienie białek; działa w środowisku kwaśnym.' },
      ],
      zapamietajRoznice: [
        { a: 'Trawienie', b: 'Wchłanianie', roznica: 'Trawienie to rozkład pokarmu na proste związki; wchłanianie to przenikanie tych związków przez ścianę jelita do krwi lub limfy.' },
        { a: 'Żółć', b: 'Sok trzustkowy', roznica: 'Żółć (z wątroby) nie zawiera enzymów — emulguje tłuszcze. Sok trzustkowy zawiera enzymy trawiące białka, cukry i tłuszcze.' },
      ],
      uwazajNa: [
        'Żółć NIE jest enzymem i NIE trawi tłuszczów — tylko je emulguje. Trawi je lipaza.',
        'Trawienie skrobi zaczyna się już w jamie ustnej, białek — w żołądku, a tłuszczów — dopiero w dwunastnicy.',
        'W żołądku praktycznie nie zachodzi wchłanianie składników odżywczych (wyjątki: alkohol, niektóre leki, trochę wody).',
      ],
      musiszWiedziec: [
        'Produkty trawienia: białka → aminokwasy; wielocukry → cukry proste (glukoza); tłuszcze → glicerol i kwasy tłuszczowe.',
        'Jelito cienkie: główne miejsce trawienia i wchłaniania; jelito grube: wchłanianie wody, bakterie wytwarzają witaminę K.',
      ],
    },
    diagramy: {
      'd-t304-droga': function (k, s) {
        return s.przeplyw('Droga pokarmu w przewodzie pokarmowym', [
          ['Jama ustna', 'rozdrabnianie, amylaza ślinowa (skrobia)'],
          ['Gardło i przełyk', 'połykanie, perystaltyka'],
          ['Żołądek', 'HCl, pepsyna — trawienie białek'],
          ['Dwunastnica', 'sok trzustkowy + żółć'],
          ['Jelito czcze i kręte', 'dokończenie trawienia, wchłanianie przez kosmki'],
          ['Jelito grube', 'wchłanianie wody, bakterie (wit. K)'],
          ['Odbytnica i odbyt', 'usuwanie kału'],
        ], { naKolumny: 4 });
      },
      'd-t304-enzymy': function (k, s) {
        return s.tabela('Trawienie składników pokarmowych', ['Składnik', 'Gdzie zaczyna się trawienie', 'Enzymy (przykłady)', 'Produkt końcowy'], [
          ['Skrobia (wielocukier)', 'jama ustna', 'amylaza ślinowa, amylaza trzustkowa, enzymy jelitowe', 'glukoza'],
          ['Białka', 'żołądek', 'pepsyna, trypsyna (trzustka), peptydazy jelitowe', 'aminokwasy'],
          ['Tłuszcze', 'dwunastnica (po emulgacji żółcią)', 'lipaza trzustkowa i jelitowa', 'glicerol i kwasy tłuszczowe'],
        ], { szerokosci: [130, 160, 220, 130] });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'W którym odcinku przewodu pokarmowego rozpoczyna się trawienie białek?', opcje: ['W jamie ustnej', 'W żołądku', 'W dwunastnicy', 'W jelicie grubym'], poprawna: 1, wyjasnienie: 'Trawienie białek rozpoczyna pepsyna w żołądku.' },
      { typ: 'truefalse', poziom: 'latwy', tresc: 'Żółć zawiera enzymy trawiące tłuszcze.', poprawna: 1, wyjasnienie: 'Fałsz — żółć nie zawiera enzymów; emulguje tłuszcze, a trawi je lipaza.' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj witaminę do skutku jej niedoboru.', dopasowanie: { lewa: ['Witamina A', 'Witamina C', 'Witamina D', 'Witamina K'], prawa: ['Krzywica', 'Zaburzenia krzepnięcia krwi', 'Kurza ślepota', 'Szkorbut'], pary: [2, 3, 0, 1] }, wyjasnienie: 'A — kurza ślepota, C — szkorbut, D — krzywica, K — zaburzenia krzepnięcia.' },
      { typ: 'ordering', poziom: 'latwy', punkty: 2, tresc: 'Uporządkuj odcinki przewodu pokarmowego w kolejności przechodzenia pokarmu.', elementy: ['Jama ustna', 'Gardło', 'Przełyk', 'Żołądek', 'Jelito cienkie', 'Jelito grube'], wyjasnienie: 'Jama ustna → gardło → przełyk → żołądek → jelito cienkie → jelito grube → odbyt.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie schematu wskaż, do którego odcinka uchodzą sok trzustkowy i żółć.', diagramId: 'd-t304-droga', opcje: ['Żołądek', 'Dwunastnica', 'Jelito kręte', 'Jelito grube'], poprawna: 1, wyjasnienie: 'Przewody trzustkowy i żółciowy uchodzą do dwunastnicy — początkowego odcinka jelita cienkiego.', umiejetnosci: ['diagram'] },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz cechy budowy jelita cienkiego, które zwiększają wydajność wchłaniania.', opcje: ['Duża długość jelita', 'Obecność kosmków jelitowych', 'Gęsta sieć naczyń krwionośnych w kosmkach', 'Gruba, wielowarstwowa ściana nabłonka', 'Mikrokosmki na komórkach nabłonka'], poprawna: [0, 1, 2, 4], wyjasnienie: 'Długość, kosmki i mikrokosmki zwiększają powierzchnię, a gęsta sieć naczyń przyspiesza odbiór składników. Nabłonek jelita jest jednowarstwowy — cienki, co ułatwia wchłanianie.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 3, tresc: 'Uzupełnij produkty trawienia.', tekstZLuka: 'Białka są trawione do {{luka1}}, skrobia do {{luka2}}, a tłuszcze do glicerolu i {{luka3}}.', odpowiedziLuk: { luka1: ['aminokwasów'], luka2: ['glukozy'], luka3: ['kwasów tłuszczowych'] }, wyjasnienie: 'Białka → aminokwasy; skrobia → glukoza; tłuszcze → glicerol + kwasy tłuszczowe.' },
      { typ: 'table', poziom: 'trudny', punkty: 2, tresc: 'Do czterech probówek z białkiem jaja kurzego dodano różne substancje i umieszczono w 37°C. Po 2 godzinach białko zostało strawione tylko w jednej probówce. W której?', tabela: { tytul: 'Zawartość probówek', kolumny: ['Probówka', 'Zawartość'], wiersze: [['1', 'białko + woda'], ['2', 'białko + pepsyna + woda'], ['3', 'białko + pepsyna + kwas solny'], ['4', 'białko + kwas solny']] }, opcje: ['1', '2', '3', '4'], poprawna: 2, wyjasnienie: 'Pepsyna trawi białka tylko w środowisku kwaśnym — potrzebuje kwasu solnego. Sam kwas ani sama pepsyna w obojętnym pH nie wystarczą.', umiejetnosci: ['doswiadczenie', 'tabela'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'W doświadczeniu z poprzedniego zadania wskaż próbę kontrolną dla próby 3 i wyjaśnij, czemu służy próba 4.', odpowiedzWzorcowa: 'Próbą kontrolną jest probówka 1 (białko + woda) — bez enzymu i bez kwasu, pokazuje, że białko samo się nie rozkłada. Probówka 4 (białko + kwas solny bez pepsyny) pozwala wykluczyć, że to sam kwas solny strawił białko — dowodzi, że do trawienia potrzebny jest enzym.', kryteria: ['Wskazano próbę kontrolną: probówka 1 (bez enzymu i kwasu)', 'Wyjaśniono, że próba 4 wyklucza samodzielne działanie kwasu solnego (potrzebny jest enzym)'], wyjasnienie: 'Planowanie i interpretacja doświadczeń jest wymieniona w regulaminie jako umiejętność obowiązkowa na wszystkich etapach.', umiejetnosci: ['doswiadczenie'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Produkty trawienia tłuszczów są wchłaniane w kosmkach jelitowych głównie do:', opcje: ['naczyń krwionośnych żylnych', 'naczynia limfatycznego (chłonnego)', 'tętnicy kosmka', 'światła jelita grubego'], poprawna: 1, wyjasnienie: 'Produkty trawienia tłuszczów trafiają do naczynia limfatycznego kosmka, a cukry proste i aminokwasy — do naczyń krwionośnych.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Niedobór którego pierwiastka jest najczęstszą przyczyną niedokrwistości (anemii)?', opcje: ['Jodu', 'Żelaza', 'Fluoru', 'Potasu'], poprawna: 1, wyjasnienie: 'Żelazo wchodzi w skład hemoglobiny; jego niedobór obniża zdolność krwi do transportu tlenu.' },
      { typ: 'chart', poziom: 'trudny', punkty: 2, tresc: 'Wykres pokazuje aktywność enzymu w zależności od pH. Który enzym przedstawia wykres?', wykres: { typ: 'liniowy', tytul: 'Aktywność enzymu przy różnym pH', jednostka: '% aktywności', dane: [{ etykieta: 'pH 1', wartosc: 70 }, { etykieta: 'pH 2', wartosc: 100 }, { etykieta: 'pH 4', wartosc: 40 }, { etykieta: 'pH 6', wartosc: 5 }, { etykieta: 'pH 8', wartosc: 0 }] }, opcje: ['Amylaza ślinowa', 'Pepsyna', 'Lipaza trzustkowa', 'Trypsyna'], poprawna: 1, wyjasnienie: 'Maksimum aktywności w pH ≈ 2 (silnie kwaśne) — to pepsyna działająca w żołądku. Amylaza ślinowa, lipaza i trypsyna działają w pH obojętnym lub lekko zasadowym.', umiejetnosci: ['wykres', 'analiza'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Osobie po usunięciu pęcherzyka żółciowego zaleca się dietę ubogą w tłuszcze. Wyjaśnij dlaczego.', odpowiedzWzorcowa: 'Pęcherzyk żółciowy magazynuje żółć i wydziela jej większą ilość do dwunastnicy po posiłku. Bez pęcherzyka żółć spływa stale w małych ilościach, więc przy tłustym posiłku jest jej za mało do emulgacji tłuszczów. Niezemulgowane tłuszcze są słabo trawione przez lipazę, co powoduje dolegliwości (wzdęcia, biegunki).', kryteria: ['Wskazano, że żółć emulguje tłuszcze, ułatwiając działanie lipazy', 'Wyjaśniono, że bez pęcherzyka brakuje zapasu żółci przy tłustym posiłku, więc tłuszcze są gorzej trawione'], wyjasnienie: 'Zadanie wymaga powiązania budowy (magazyn żółci) z funkcją (emulgacja).', umiejetnosci: ['przyczynowo-skutkowe'] },
    ],
    fiszki: [
      ['Amylaza ślinowa', 'Enzym śliny rozpoczynający trawienie skrobi w jamie ustnej.'],
      ['Pepsyna', 'Enzym żołądka trawiący białka; działa w pH ok. 2.'],
      ['Rola kwasu solnego w żołądku', 'Zabija drobnoustroje, zakwasza środowisko, aktywuje pepsynę.'],
      ['Żółć', 'Wytwarzana w wątrobie, gromadzona w pęcherzyku; emulguje tłuszcze (bez enzymów).'],
      ['Sok trzustkowy', 'Enzymy trawiące białka (trypsyna), cukry (amylaza), tłuszcze (lipaza) + wodorowęglany.'],
      ['Kosmki jelitowe', 'Zwiększają powierzchnię wchłaniania; w środku naczynia krwionośne i limfatyczne.'],
      ['Funkcje jelita grubego', 'Wchłanianie wody i soli, formowanie kału; bakterie wytwarzają witaminę K.'],
      ['Witaminy rozpuszczalne w tłuszczach', 'A, D, E, K.'],
      ['Niedobór witaminy C', 'Szkorbut (krwawienie dziąseł, słaba odporność).'],
      ['Niedobór witaminy D', 'Krzywica u dzieci, osteoporoza/osteomalacja u dorosłych.'],
      ['Rola błonnika', 'Nietrawiony; pobudza perystaltykę jelit, zapobiega zaparciom.'],
      ['Funkcje wątroby', 'Wytwarzanie żółci i mocznika, magazyn glikogenu, odtruwanie.'],
    ],
  });
})();
