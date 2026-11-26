(function () {
  'use strict';
  window.App.content.temat('t604', 'd6', {
    lekcja: {
      tytul: 'Struktura troficzna ekosystemu',
      wprowadzenie:
        'W ekosystemie organizmy są powiązane zależnościami pokarmowymi (troficznymi). Dzięki nim przez ekosystem przepływa energia (pochodząca ze Słońca), a materia krąży między organizmami a środowiskiem.',
      sekcje: [
        {
          naglowek: 'Poziomy troficzne',
          akapity: [
            'Producenci to organizmy samożywne (rośliny, glony, sinice), które w fotosyntezie wytwarzają związki organiczne z nieorganicznych, wykorzystując energię światła. Stanowią podstawę każdego łańcucha pokarmowego.',
            'Konsumenci to organizmy cudzożywne zjadające inne organizmy: konsumenci I rzędu — roślinożercy (np. zając, gąsienica), konsumenci II rzędu — drapieżniki zjadające roślinożerców (np. sikora, lis), konsumenci III rzędu — drapieżniki zjadające innych drapieżników (np. jastrząb). Wszystkożercy (np. dzik, człowiek) zajmują kilka poziomów naraz.',
            'Destruenci (reducenci) — bakterie i grzyby — rozkładają martwą materię organiczną (szczątki, odchody) do związków nieorganicznych (CO₂, wody, soli mineralnych), które znów mogą być pobrane przez producentów. Pomagają im detrytusożercy (np. dżdżownice, stonogi), którzy rozdrabniają szczątki.',
          ],
        },
        {
          naglowek: 'Łańcuchy i sieci troficzne',
          diagramId: 'd-t604-siec',
          akapity: [
            'Łańcuch pokarmowy to szereg organizmów, w którym każdy jest pokarmem dla następnego, np. trawa → konik polny → żaba → bocian. Łańcuch spasania zaczyna się od producenta, a łańcuch detrytusowy — od martwej materii organicznej (np. opadłe liście → dżdżownica → kret).',
            'W przyrodzie łańcuchy przeplatają się, bo większość gatunków zjada kilka rodzajów pokarmu i sama jest zjadana przez różne organizmy. Powstaje sieć troficzna (pokarmowa). Im bardziej złożona sieć, tym ekosystem jest stabilniejszy — wyginięcie jednego gatunku nie załamuje całego układu, bo konsumenci mogą przejść na inny pokarm.',
          ],
        },
        {
          naglowek: 'Przepływ energii i krążenie materii',
          diagramId: 'd-t604-piramida',
          akapity: [
            'Energia przepływa przez ekosystem jednokierunkowo: od Słońca do producentów i dalej do konsumentów, a na każdym poziomie troficznym duża jej część (ok. 90%) jest tracona — zużywana w oddychaniu komórkowym i rozpraszana jako ciepło. Do następnego poziomu trafia tylko ok. 10% energii. Dlatego łańcuchy pokarmowe są krótkie (zwykle 3–5 ogniw), a drapieżników szczytowych jest mało. Zależność tę przedstawia piramida ekologiczna (energii, biomasy, liczebności).',
            'Materia (np. węgiel, azot) krąży w ekosystemie: producenci pobierają CO₂ i sole mineralne, wbudowują pierwiastki w związki organiczne, które przechodzą do konsumentów, a destruenci rozkładają martwe szczątki z powrotem do związków nieorganicznych. Bez destruentów materia nie wracałaby do obiegu.',
            'Substancje toksyczne trudno rozkładalne (np. DDT, metale ciężkie) kumulują się w organizmach i ich stężenie rośnie na kolejnych poziomach troficznych — najwięcej trucizny gromadzą drapieżniki szczytowe (np. bielik, rybołów).',
          ],
        },
      ],
      pojecia: [
        { termin: 'Producenci', definicja: 'Organizmy samożywne (rośliny, glony, sinice) wytwarzające materię organiczną w fotosyntezie.' },
        { termin: 'Konsumenci', definicja: 'Organizmy cudzożywne zjadające inne organizmy (I rzędu — roślinożercy, II i wyższych rzędów — drapieżniki).' },
        { termin: 'Destruenci', definicja: 'Bakterie i grzyby rozkładające martwą materię organiczną do związków nieorganicznych.' },
        { termin: 'Łańcuch pokarmowy', definicja: 'Szereg organizmów, z których każdy jest pokarmem dla następnego.' },
        { termin: 'Sieć troficzna', definicja: 'Zespół wzajemnie powiązanych łańcuchów pokarmowych w ekosystemie.' },
        { termin: 'Piramida ekologiczna', definicja: 'Graficzne przedstawienie ilości energii, biomasy lub liczby osobników na kolejnych poziomach troficznych.' },
      ],
      zapamietajRoznice: [
        { a: 'Przepływ energii', b: 'Krążenie materii', roznica: 'Energia płynie jednokierunkowo (Słońce → producenci → konsumenci → ciepło) i nie wraca. Materia krąży w obiegu zamkniętym dzięki destruentom.' },
        { a: 'Łańcuch spasania', b: 'Łańcuch detrytusowy', roznica: 'Spasania zaczyna się od żywego producenta (trawa → zając). Detrytusowy zaczyna się od martwej materii organicznej (liście → dżdżownica).' },
      ],
      uwazajNa: [
        'Strzałki w łańcuchu pokarmowym wskazują kierunek przepływu energii: od zjadanego do zjadającego (trawa → zając).',
        'Do kolejnego poziomu trafia tylko ok. 10% energii — nie 50% ani 90%.',
      ],
      musiszWiedziec: [
        'Producenci → konsumenci I rzędu → konsumenci II rzędu → … ; destruenci zamykają obieg materii.',
        'Złożona sieć troficzna zwiększa stabilność ekosystemu.',
      ],
    },
    diagramy: {
      'd-t604-siec': function (k) {
        var w = 680, h = 360;
        var inner = k.frameTitle(w, 'Fragment sieci troficznej lasu');
        var wezly = {
          trawa: [110, 300, 'rośliny zielne'],
          drzewo: [330, 300, 'dąb (liście, żołędzie)'],
          zajac: [80, 200, 'zając'],
          gasienica: [250, 200, 'gąsienica'],
          mysz: [420, 200, 'mysz'],
          sikora: [250, 110, 'sikora'],
          lis: [110, 90, 'lis'],
          sowa: [430, 90, 'sowa'],
          jastrzab: [340, 45, 'jastrząb'],
        };
        var krawedzie = [['trawa', 'zajac'], ['trawa', 'mysz'], ['drzewo', 'gasienica'], ['drzewo', 'mysz'], ['gasienica', 'sikora'], ['zajac', 'lis'], ['mysz', 'lis'], ['mysz', 'sowa'], ['sikora', 'jastrzab'], ['sikora', 'sowa']];
        krawedzie.forEach(function (e) {
          var a = wezly[e[0]], b = wezly[e[1]];
          var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.sqrt(dx * dx + dy * dy);
          inner += k.line(a[0] + dx / d * 22, a[1] + dy / d * 16, b[0] - dx / d * 26, b[1] - dy / d * 18, { arrow: true, stroke: '#5b6b64' });
        });
        Object.keys(wezly).forEach(function (key) {
          var n = wezly[key];
          var prod = key === 'trawa' || key === 'drzewo';
          inner += k.rect(n[0] - 62, n[1] - 13, 124, 26, { fill: prod ? '#e4f5ec' : '#fbf1dc', stroke: prod ? '#4a9c2f' : '#b8860b' });
          inner += k.text(n[0], n[1] + 4, n[2], { anchor: 'middle', size: 11.5, weight: 700 });
        });
        inner += k.multilineText(530, 150, ['Strzałka: kierunek', 'przepływu energii', '(od zjadanego', 'do zjadającego).', '', 'Zielone — producenci,', 'żółte — konsumenci.'], { size: 11, lineHeight: 15 });
        return k.svg(w, h, inner);
      },
      'd-t604-piramida': function (k) {
        var w = 680, h = 280;
        var inner = k.frameTitle(w, 'Piramida energii (przykładowe wartości)');
        var poz = [['Producenci', '10 000 kJ', 420, '#e4f5ec', '#4a9c2f'], ['Konsumenci I rzędu', '1 000 kJ', 300, '#fbf1dc', '#b8860b'], ['Konsumenci II rzędu', '100 kJ', 190, '#fcece1', '#d9622b'], ['Konsumenci III rzędu', '10 kJ', 90, '#fbe8e6', '#c0392b']];
        poz.forEach(function (p, i) {
          var y = 220 - i * 46;
          inner += k.rect(w / 2 - p[2] / 2, y, p[2], 40, { rx: 2, fill: p[3], stroke: p[4] });
          inner += k.text(w / 2, y + 17, p[0], { anchor: 'middle', weight: 700, size: 11.5 });
          inner += k.text(w / 2, y + 32, p[1], { anchor: 'middle', size: 11 });
        });
        inner += k.text(w / 2, 276, 'Na każdym poziomie ok. 90% energii jest tracone (oddychanie, ciepło); dalej przechodzi ok. 10%.', { anchor: 'middle', size: 11.5, fill: '#5b6b64' });
        return k.svg(w, h + 10, inner);
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Które organizmy są producentami?', opcje: ['Grzyby', 'Rośliny zielone', 'Zające', 'Bakterie gnilne'], poprawna: 1, wyjasnienie: 'Producenci to organizmy samożywne — rośliny, glony, sinice.' },
      { typ: 'ordering', poziom: 'latwy', punkty: 2, tresc: 'Ułóż poprawny łańcuch pokarmowy.', elementy: ['Trawa', 'Konik polny', 'Żaba', 'Bocian'], wyjasnienie: 'Producent → konsument I rzędu → II rzędu → III rzędu.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie sieci troficznej wskaż organizm, który jest konsumentem I rzędu.', diagramId: 'd-t604-siec', opcje: ['Sikora', 'Mysz', 'Lis', 'Jastrząb'], poprawna: 1, wyjasnienie: 'Mysz zjada rośliny (trawy, żołędzie) — jest roślinożercą, konsumentem I rzędu.', umiejetnosci: ['diagram'] },
      { typ: 'diagram', poziom: 'trudny', punkty: 2, tresc: 'Na podstawie sieci troficznej określ, który konsument ma najwięcej źródeł pokarmu i jest przez to najmniej narażony na skutki zniknięcia jednej ofiary.', diagramId: 'd-t604-siec', opcje: ['Zając', 'Sikora', 'Lis', 'Jastrząb'], poprawna: 2, wyjasnienie: 'Lis zjada zające i myszy (sowa — myszy i sikory, też dwa źródła; jastrząb — tylko sikory). Spośród podanych opcji najwięcej źródeł ma lis.', umiejetnosci: ['diagram', 'analiza'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Jaka część energii przechodzi średnio na kolejny poziom troficzny?', opcje: ['Ok. 1%', 'Ok. 10%', 'Ok. 50%', 'Ok. 90%'], poprawna: 1, wyjasnienie: 'Ok. 90% energii jest zużywane i rozpraszane jako ciepło; dalej trafia ok. 10%.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Energia w ekosystemie krąży w obiegu zamkniętym, tak jak materia.', poprawna: 1, wyjasnienie: 'Fałsz — energia przepływa jednokierunkowo i jest rozpraszana jako ciepło; krąży tylko materia.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz organizmy będące destruentami.', opcje: ['Bakterie gnilne', 'Grzyby saprotroficzne (np. pieczarka)', 'Mech', 'Lis', 'Grzyby pleśniowe'], poprawna: [0, 1, 4], wyjasnienie: 'Destruenci to bakterie i grzyby rozkładające martwą materię. Mech jest producentem, lis — konsumentem.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Dlaczego największe stężenie DDT stwierdzono w organizmach bielików, a nie ryb czy planktonu?', opcje: ['Bo bieliki piją najwięcej wody', 'Bo DDT jest trudno rozkładalne i kumuluje się, osiągając najwyższe stężenia na końcu łańcucha pokarmowego', 'Bo bieliki same wytwarzają DDT', 'Bo plankton rozkłada DDT'], poprawna: 1, wyjasnienie: 'Każdy konsument zjada wiele ofiar, a DDT gromadzi się w tkankach — stężenie rośnie na kolejnych poziomach (biomagnifikacja).', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie piramidy energii oblicz, ile energii z 10 000 kJ zgromadzonych przez producentów trafi do konsumentów II rzędu.', diagramId: 'd-t604-piramida', opcje: ['1 000 kJ', '100 kJ', '10 kJ', '5 000 kJ'], poprawna: 1, wyjasnienie: '10 000 → 1 000 (I rząd) → 100 kJ (II rząd).', umiejetnosci: ['diagram', 'analiza'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Wyjaśnij, dlaczego łańcuchy pokarmowe rzadko mają więcej niż 4–5 ogniw.', odpowiedzWzorcowa: 'Na każdym poziomie troficznym większość energii (ok. 90%) jest zużywana na procesy życiowe (oddychanie) i rozpraszana jako ciepło, a do następnego poziomu trafia tylko ok. 10%. Po kilku ogniwach energii jest tak mało, że nie wystarczyłaby do utrzymania kolejnej populacji konsumentów.', kryteria: ['Wskazano straty energii na każdym poziomie (oddychanie, ciepło; tylko ok. 10% przechodzi dalej)', 'Wyciągnięto wniosek: po kilku poziomach energii nie wystarcza dla kolejnych konsumentów'], wyjasnienie: 'Kluczem jest jednokierunkowy przepływ energii z ogromnymi stratami.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Przewidź, co stałoby się z ekosystemem lasu, gdyby zniknęli z niego wszyscy destruenci. Uzasadnij odpowiedź.', odpowiedzWzorcowa: 'Martwe szczątki roślin i zwierząt oraz odchody nie byłyby rozkładane i gromadziłyby się. Pierwiastki (np. azot, fosfor, węgiel) pozostawałyby uwięzione w martwej materii i nie wracałyby do gleby i powietrza jako związki nieorganiczne. Producenci (rośliny) nie mieliby soli mineralnych, przestaliby rosnąć, a za nimi zginęliby konsumenci — ekosystem by się załamał.', kryteria: ['Wskazano, że martwa materia nie byłaby rozkładana, a pierwiastki nie wracałyby do obiegu', 'Wskazano skutek dla producentów (brak soli mineralnych) i dalej dla całego ekosystemu'], wyjasnienie: 'Destruenci zamykają obieg materii.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Zespół połączonych łańcuchów pokarmowych to {{luka1}} troficzna, a łańcuch rozpoczynający się od martwej materii organicznej nazywamy łańcuchem {{luka2}}.', odpowiedziLuk: { luka1: ['sieć'], luka2: ['detrytusowym'] }, wyjasnienie: 'Sieć troficzna; łańcuch detrytusowy.' },
    ],
    fiszki: [
      ['Producenci', 'Organizmy samożywne: rośliny, glony, sinice.'],
      ['Konsument I rzędu', 'Roślinożerca (np. zając, mysz, gąsienica).'],
      ['Konsument II rzędu', 'Drapieżnik zjadający roślinożerców (np. sikora, lis).'],
      ['Destruenci', 'Bakterie i grzyby rozkładające martwą materię do związków nieorganicznych.'],
      ['Łańcuch spasania', 'Zaczyna się od żywego producenta.'],
      ['Łańcuch detrytusowy', 'Zaczyna się od martwej materii organicznej.'],
      ['Reguła 10%', 'Na wyższy poziom troficzny przechodzi ok. 10% energii.'],
      ['Przepływ energii', 'Jednokierunkowy: Słońce → producenci → konsumenci → ciepło.'],
      ['Krążenie materii', 'Obieg zamknięty dzięki destruentom.'],
      ['Kumulacja toksyn (biomagnifikacja)', 'Stężenie trudno rozkładalnych trucizn rośnie na kolejnych poziomach troficznych.'],
      ['Dlaczego sieć troficzna stabilizuje ekosystem?', 'Konsumenci mają alternatywne źródła pokarmu.'],
    ],
  });
})();
