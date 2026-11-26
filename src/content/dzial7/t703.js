(function () {
  'use strict';
  window.App.content.temat('t703', 'd7', {
    lekcja: {
      tytul: 'ATP i etapy oddychania komórkowego',
      wprowadzenie:
        'Każda komórka potrzebuje energii do syntezy związków, transportu aktywnego, ruchu czy podziału. Bezpośrednim, uniwersalnym nośnikiem tej energii jest ATP. Główną drogą wytwarzania ATP jest oddychanie komórkowe — stopniowe utlenianie glukozy (i innych związków), którego najważniejsze etapy zachodzą w mitochondriach.',
      sekcje: [
        {
          naglowek: 'Budowa i funkcje ATP',
          diagramId: 'd-t703-atp',
          akapity: [
            'ATP (adenozynotrifosforan) to nukleotyd zbudowany z adeniny (zasady azotowej), rybozy (cukru) i trzech reszt fosforanowych. Między resztami fosforanowymi występują wiązania wysokoenergetyczne. Odłączenie ostatniej reszty fosforanowej (hydroliza ATP → ADP + P) uwalnia energię, którą komórka wykorzystuje do pracy. Przyłączenie reszty fosforanowej do ADP (fosforylacja) wymaga dostarczenia energii — pochodzi ona z oddychania komórkowego (lub w chloroplastach — ze światła).',
            'ATP nie jest magazynem energii na długi czas — jest ciągle zużywany i odtwarzany (organizm człowieka przetwarza w ciągu doby masę ATP porównywalną z masą swojego ciała). Do długotrwałego magazynowania energii służą glikogen, skrobia i tłuszcze. ATP to „waluta energetyczna” komórki: wykorzystywany jest do skurczu mięśni, transportu aktywnego, syntezy białek i DNA, przewodzenia impulsów, wytwarzania ciepła.',
          ],
        },
        {
          naglowek: 'Mitochondrium — budowa związana z funkcją',
          akapity: [
            'Mitochondrium otoczone jest dwiema błonami. Błona zewnętrzna jest gładka, a wewnętrzna tworzy liczne pofałdowania — grzebienie mitochondrialne, które ogromnie zwiększają jej powierzchnię. W błonie wewnętrznej znajdują się białka łańcucha oddechowego i enzym syntaza ATP — im większa powierzchnia błony, tym więcej ATP może powstać. Wnętrze mitochondrium wypełnia macierz (matriks) z enzymami cyklu Krebsa, własnym DNA i rybosomami.',
            'Komórki o dużym zapotrzebowaniu na energię (mięśnie, w tym serce, komórki nerwowe, plemniki, komórki wątroby) mają bardzo dużo mitochondriów z gęsto ułożonymi grzebieniami.',
          ],
        },
        {
          naglowek: 'Etapy oddychania tlenowego',
          diagramId: 'd-t703-etapy',
          akapity: [
            '1) Glikoliza — zachodzi w cytoplazmie, bez udziału tlenu. Glukoza (6 atomów węgla) jest rozkładana na dwie cząsteczki pirogronianu (kwasu pirogronowego, 3 C). Zysk: 2 ATP i przenośniki elektronów (NADH).',
            '2) Reakcja pomostowa (utlenianie pirogronianu) — w macierzy mitochondrium: z pirogronianu odłącza się CO₂ i powstaje acetylo-CoA.',
            '3) Cykl Krebsa — w macierzy mitochondrium: acetylo-CoA jest całkowicie utleniany, uwalnia się CO₂ (to ten CO₂ wydychamy), powstaje niewiele ATP i dużo przenośników elektronów (NADH, FADH₂).',
            '4) Łańcuch oddechowy (transport elektronów i fosforylacja oksydacyjna) — w błonie wewnętrznej mitochondrium (grzebieniach): elektrony z NADH i FADH₂ przekazywane są przez białka łańcucha na tlen, który łączy się z wodorem, tworząc wodę. Energia uwalniana w tym procesie napędza syntazę ATP — powstaje najwięcej ATP. Bez tlenu ten etap staje.',
            'Bilans: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energia (ok. 30–32 ATP z cząsteczki glukozy; część energii rozprasza się jako ciepło).',
          ],
        },
        {
          naglowek: 'Oddychanie beztlenowe (fermentacja)',
          akapity: [
            'Gdy brakuje tlenu, komórki mogą przeprowadzać tylko glikolizę. Aby mogła ona trwać, pirogronian jest przekształcany: w mięśniach człowieka i u bakterii mlekowych — w kwas mlekowy (fermentacja mleczanowa; wykorzystywana przy produkcji jogurtów, kiszonek), u drożdży — w alkohol etylowy i CO₂ (fermentacja alkoholowa; pieczenie chleba, produkcja wina). Zysk energetyczny fermentacji to tylko 2 ATP z cząsteczki glukozy — kilkanaście razy mniej niż w oddychaniu tlenowym.',
          ],
        },
      ],
      pojecia: [
        { termin: 'ATP', definicja: 'Adenozynotrifosforan: adenina + ryboza + 3 reszty fosforanowe; uniwersalny nośnik energii w komórce.' },
        { termin: 'Glikoliza', definicja: 'Beztlenowy rozkład glukozy do 2 cząsteczek pirogronianu w cytoplazmie; zysk 2 ATP.' },
        { termin: 'Cykl Krebsa', definicja: 'Cykl reakcji w macierzy mitochondrium, w którym acetylo-CoA jest utleniany do CO₂, a powstają przenośniki elektronów.' },
        { termin: 'Łańcuch oddechowy', definicja: 'Białka w wewnętrznej błonie mitochondrium przekazujące elektrony na tlen; dostarcza energii do syntezy większości ATP.' },
        { termin: 'Grzebienie mitochondrialne', definicja: 'Pofałdowania wewnętrznej błony mitochondrium, zwiększające powierzchnię dla łańcucha oddechowego.' },
        { termin: 'Fermentacja', definicja: 'Beztlenowy rozkład glukozy z niewielkim zyskiem ATP (2), z wytworzeniem np. kwasu mlekowego lub etanolu.' },
      ],
      zapamietajRoznice: [
        { a: 'Oddychanie tlenowe', b: 'Fermentacja', roznica: 'Tlenowe: wymaga O₂, zachodzi w cytoplazmie i mitochondriach, produkty CO₂ i H₂O, ok. 30–32 ATP. Fermentacja: bez O₂, tylko w cytoplazmie, produkty kwas mlekowy lub etanol + CO₂, 2 ATP.' },
        { a: 'ATP', b: 'ADP', roznica: 'ATP ma 3 reszty fosforanowe (forma „naładowana”), ADP — 2 (forma „rozładowana”). ATP → ADP + P uwalnia energię; ADP + P → ATP wymaga energii.' },
      ],
      uwazajNa: [
        'Glikoliza zachodzi w CYTOPLAZMIE, a nie w mitochondrium — i nie wymaga tlenu.',
        'Tlen jest potrzebny dopiero na końcu łańcucha oddechowego — jest ostatecznym akceptorem elektronów; z niego powstaje woda.',
        'CO₂, który wydychamy, powstaje głównie w cyklu Krebsa i reakcji pomostowej, a nie z tlenu, który wdychamy.',
      ],
      musiszWiedziec: [
        'Etapy: glikoliza (cytoplazma) → reakcja pomostowa i cykl Krebsa (macierz) → łańcuch oddechowy (błona wewnętrzna, grzebienie).',
        'Najwięcej ATP powstaje w łańcuchu oddechowym; budowa mitochondrium (grzebienie) zwiększa jego wydajność.',
      ],
    },
    diagramy: {
      'd-t703-atp': function (k) {
        var w = 680, h = 250;
        var inner = k.frameTitle(w, 'Budowa ATP i cykl ATP ⇄ ADP');
        inner += k.rect(40, 60, 90, 40, { fill: '#e5f0f7', stroke: '#2a6f97' });
        inner += k.text(85, 85, 'adenina', { anchor: 'middle', weight: 700, size: 12 });
        inner += k.rect(140, 60, 80, 40, { fill: '#e4f5ec', stroke: '#4a9c2f' });
        inner += k.text(180, 85, 'ryboza', { anchor: 'middle', weight: 700, size: 12 });
        [0, 1, 2].forEach(function (i) {
          var x = 250 + i * 60;
          inner += k.circle(x, 80, 20, { fill: '#fbf1dc', stroke: '#b8860b' });
          inner += k.text(x, 85, 'P', { anchor: 'middle', weight: 800, size: 13 });
          if (i > 0) inner += k.path('M' + (x - 40) + ',80 q10,-14 20,0', { stroke: '#c0392b', strokeWidth: 2.5 });
        });
        inner += k.line(220, 80, 230, 80, {});
        inner += k.text(300, 125, 'wiązania wysokoenergetyczne (czerwone łuki)', { anchor: 'middle', size: 11, fill: '#c0392b' });
        inner += k.text(250, 140, '', {});
        inner += k.rect(450, 50, 210, 120, { fill: '#ffffff', stroke: '#8a9b93' });
        inner += k.text(555, 75, 'ATP → ADP + P', { anchor: 'middle', weight: 800, size: 13 });
        inner += k.text(555, 93, 'uwalnia energię (praca komórki)', { anchor: 'middle', size: 11 });
        inner += k.text(555, 128, 'ADP + P → ATP', { anchor: 'middle', weight: 800, size: 13 });
        inner += k.text(555, 146, 'wymaga energii (oddychanie)', { anchor: 'middle', size: 11 });
        inner += k.text(w / 2, 215, 'ATP = adenina + ryboza + 3 reszty fosforanowe (nukleotyd).', { anchor: 'middle', size: 12, fill: '#5b6b64' });
        return k.svg(w, h, inner);
      },
      'd-t703-etapy': function (k, s) {
        return s.tabela('Etapy oddychania tlenowego', ['Etap', 'Miejsce', 'Co się dzieje', 'ATP'], [
          ['Glikoliza', 'cytoplazma', 'glukoza → 2 pirogroniany; bez tlenu', '2'],
          ['Reakcja pomostowa', 'macierz mitochondrium', 'pirogronian → acetylo-CoA + CO₂', '0'],
          ['Cykl Krebsa', 'macierz mitochondrium', 'utlenianie do CO₂; powstają NADH i FADH₂', '2'],
          ['Łańcuch oddechowy', 'błona wewnętrzna (grzebienie)', 'elektrony na O₂ → H₂O; syntaza ATP', 'ok. 26–28'],
        ], { szerokosci: [150, 170, 240, 80] });
      },
    },
    pytania: [
      { typ: 'multiple', poziom: 'latwy', punkty: 2, tresc: 'Zaznacz składniki cząsteczki ATP.', opcje: ['Adenina', 'Ryboza', 'Trzy reszty fosforanowe', 'Deoksyryboza', 'Tymina'], poprawna: [0, 1, 2], wyjasnienie: 'ATP = adenina + ryboza + 3 reszty fosforanowe.' },
      { typ: 'single', poziom: 'latwy', tresc: 'Gdzie zachodzi glikoliza?', opcje: ['W macierzy mitochondrium', 'W cytoplazmie', 'W błonie wewnętrznej mitochondrium', 'W jądrze komórkowym'], poprawna: 1, wyjasnienie: 'Glikoliza przebiega w cytoplazmie i nie wymaga tlenu.' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj etap oddychania do miejsca w komórce.', dopasowanie: { lewa: ['Glikoliza', 'Cykl Krebsa', 'Łańcuch oddechowy'], prawa: ['Błona wewnętrzna mitochondrium', 'Cytoplazma', 'Macierz mitochondrium'], pary: [1, 2, 0] }, wyjasnienie: 'Glikoliza — cytoplazma; cykl Krebsa — macierz; łańcuch oddechowy — błona wewnętrzna (grzebienie).' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie tabeli wskaż etap, w którym powstaje najwięcej ATP.', diagramId: 'd-t703-etapy', opcje: ['Glikoliza', 'Reakcja pomostowa', 'Cykl Krebsa', 'Łańcuch oddechowy'], poprawna: 3, wyjasnienie: 'Łańcuch oddechowy (fosforylacja oksydacyjna) dostarcza zdecydowaną większość ATP.', umiejetnosci: ['diagram'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Jaka jest rola tlenu w oddychaniu komórkowym?', opcje: ['Jest substratem glikolizy', 'Jest ostatecznym akceptorem elektronów w łańcuchu oddechowym — powstaje z niego woda', 'Jest źródłem węgla w CO₂', 'Rozkłada ATP'], poprawna: 1, wyjasnienie: 'Tlen przyjmuje elektrony na końcu łańcucha i łączy się z wodorem, tworząc wodę.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Dwutlenek węgla wydychany przez człowieka powstaje głównie w cyklu Krebsa i reakcji pomostowej.', poprawna: 0, wyjasnienie: 'Prawda — CO₂ odłącza się podczas utleniania pirogronianu i w cyklu Krebsa.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Dlaczego wewnętrzna błona mitochondrium jest silnie pofałdowana (grzebienie)?', opcje: ['Aby zmniejszyć objętość mitochondrium', 'Aby zwiększyć powierzchnię, na której znajdują się białka łańcucha oddechowego i syntaza ATP — więcej ATP może powstać', 'Aby zmagazynować glukozę', 'Aby przeprowadzać glikolizę'], poprawna: 1, wyjasnienie: 'To typowy przykład zależności budowa → funkcja.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'table', poziom: 'trudny', punkty: 2, tresc: 'Tabela przedstawia liczbę mitochondriów w różnych komórkach człowieka. Która komórka zużywa prawdopodobnie najwięcej energii?', tabela: { tytul: 'Średnia liczba mitochondriów w komórce', kolumny: ['Komórka', 'Liczba mitochondriów'], wiersze: [['Komórka mięśnia sercowego', 'ok. 5000'], ['Komórka wątroby', 'ok. 2000'], ['Komórka skóry (naskórka)', 'ok. 200'], ['Dojrzały erytrocyt', '0']] }, opcje: ['Komórka mięśnia sercowego', 'Komórka wątroby', 'Komórka naskórka', 'Erytrocyt'], poprawna: 0, wyjasnienie: 'Serce pracuje nieprzerwanie i potrzebuje ogromnych ilości ATP — stąd najwięcej mitochondriów. Erytrocyt nie ma mitochondriów i uzyskuje ATP tylko z glikolizy.', umiejetnosci: ['tabela', 'budowa-funkcja'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'W fermentacji mleczanowej z pirogronianu powstaje kwas {{luka1}}, a w fermentacji alkoholowej — etanol i {{luka2}}.', odpowiedziLuk: { luka1: ['mlekowy'], luka2: ['CO2', 'CO₂', 'dwutlenek węgla'] }, wyjasnienie: 'Mleczanowa — kwas mlekowy; alkoholowa — etanol i CO₂.' },
      { typ: 'ordering', poziom: 'sredni', punkty: 2, tresc: 'Uporządkuj etapy oddychania tlenowego.', elementy: ['Glikoliza', 'Reakcja pomostowa (utlenianie pirogronianu)', 'Cykl Krebsa', 'Łańcuch oddechowy'], wyjasnienie: 'Glikoliza → reakcja pomostowa → cykl Krebsa → łańcuch oddechowy.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Wyjaśnij, dlaczego w warunkach beztlenowych komórka uzyskuje z cząsteczki glukozy kilkanaście razy mniej ATP niż w warunkach tlenowych.', odpowiedzWzorcowa: 'Bez tlenu nie działa łańcuch oddechowy, bo brak ostatecznego akceptora elektronów; zatrzymuje się też cykl Krebsa. Komórka przeprowadza tylko glikolizę (2 ATP), a pirogronian jest przekształcany w kwas mlekowy lub etanol, by odtworzyć przenośniki potrzebne glikolizie. Większość energii pozostaje niewykorzystana w produktach fermentacji, podczas gdy w oddychaniu tlenowym glukoza jest całkowicie utleniona do CO₂ i H₂O, a najwięcej ATP powstaje w łańcuchu oddechowym.', kryteria: ['Wskazano, że bez tlenu nie działa łańcuch oddechowy (i cykl Krebsa), więc zachodzi tylko glikoliza (2 ATP)', 'Wskazano, że w fermentacji glukoza nie jest całkowicie utleniona — energia pozostaje w produktach (kwas mlekowy/etanol)'], wyjasnienie: 'Ok. 30–32 ATP vs 2 ATP.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Który proces wykorzystuje się przy produkcji kiszonej kapusty i jogurtu?', opcje: ['Fermentację alkoholową', 'Fermentację mleczanową', 'Cykl Krebsa', 'Fotosyntezę'], poprawna: 1, wyjasnienie: 'Bakterie mlekowe przeprowadzają fermentację mleczanową; kwas mlekowy zakwasza i konserwuje produkt.' },
    ],
    fiszki: [
      ['ATP — budowa', 'Adenina + ryboza + 3 reszty fosforanowe.'],
      ['Hydroliza ATP', 'ATP → ADP + P + energia.'],
      ['Czy ATP jest długotrwałym magazynem energii?', 'Nie — jest stale zużywany i odtwarzany; magazynami są glikogen, skrobia, tłuszcze.'],
      ['Glikoliza', 'Cytoplazma; glukoza → 2 pirogroniany; 2 ATP; bez tlenu.'],
      ['Cykl Krebsa', 'Macierz mitochondrium; powstaje CO₂ i przenośniki (NADH, FADH₂).'],
      ['Łańcuch oddechowy', 'Błona wewnętrzna mitochondrium; elektrony → O₂ → H₂O; najwięcej ATP.'],
      ['Grzebienie mitochondrialne', 'Zwiększają powierzchnię błony wewnętrznej — więcej ATP.'],
      ['Równanie oddychania tlenowego', 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energia.'],
      ['Zysk ATP: tlenowe vs fermentacja', 'Ok. 30–32 ATP vs 2 ATP.'],
      ['Fermentacja mleczanowa', 'Mięśnie (przy niedoborze O₂), bakterie mlekowe; produkt: kwas mlekowy.'],
      ['Fermentacja alkoholowa', 'Drożdże; produkty: etanol i CO₂.'],
    ],
  });
})();
