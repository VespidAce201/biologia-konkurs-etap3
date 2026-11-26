(function () {
  'use strict';
  window.App.content.temat('t309', 'd3', {
    lekcja: {
      tytul: 'Układ nerwowy',
      wprowadzenie:
        'Układ nerwowy odbiera informacje z otoczenia i z wnętrza ciała, przetwarza je i wysyła polecenia do mięśni i gruczołów. Działa bardzo szybko dzięki impulsom nerwowym. Razem z układem dokrewnym koordynuje pracę wszystkich narządów.',
      sekcje: [
        {
          naglowek: 'Neuron i przewodzenie impulsów',
          diagramId: 'd-t309-neuron',
          akapity: [
            'Podstawową komórką układu nerwowego jest neuron. Składa się z ciała komórki (z jądrem), krótkich, rozgałęzionych dendrytów, które odbierają impulsy, i jednego długiego aksonu (neurytu), który przewodzi impulsy od ciała komórki. Wiele aksonów pokrywa osłonka mielinowa, która izoluje je i przyspiesza przewodzenie. Pęczki aksonów otoczone tkanką łączną tworzą nerwy.',
            'Impuls nerwowy to zmiana elektryczna przesuwająca się wzdłuż błony neuronu. Na styku dwóch neuronów (lub neuronu z mięśniem) znajduje się synapsa: impuls powoduje uwolnienie z zakończenia aksonu przekaźnika chemicznego (neuroprzekaźnika), który pobudza kolejną komórkę. Dlatego impuls w synapsie biegnie tylko w jedną stronę.',
          ],
        },
        {
          naglowek: 'Podział układu nerwowego',
          akapity: [
            'Ośrodkowy układ nerwowy (OUN) to mózgowie i rdzeń kręgowy, chronione przez kości (czaszka, kręgosłup), opony mózgowo-rdzeniowe i płyn mózgowo-rdzeniowy. Obwodowy układ nerwowy tworzą nerwy (czaszkowe i rdzeniowe) i zwoje nerwowe. Nerwy czuciowe przewodzą impulsy od receptorów do OUN, ruchowe — z OUN do mięśni i gruczołów.',
            'Pod względem funkcji wyróżnia się część somatyczną (zależną od woli, steruje mięśniami szkieletowymi) i autonomiczną (niezależną od woli, steruje narządami wewnętrznymi). Część autonomiczna dzieli się na współczulną (przygotowuje do wysiłku i stresu: przyspiesza bicie serca, rozszerza źrenice, hamuje trawienie) i przywspółczulną (odpoczynek i regeneracja: zwalnia serce, pobudza trawienie).',
          ],
        },
        {
          naglowek: 'Mózgowie i rdzeń kręgowy',
          diagramId: 'd-t309-mozg',
          akapity: [
            'Mózg (kresomózgowie) — dwie półkule pokryte korą mózgową z istoty szarej; w korze leżą ośrodki czucia, ruchów dowolnych, mowy, wzroku, słuchu oraz pamięci, myślenia i uczenia się. Móżdżek koordynuje ruchy i utrzymuje równowagę. Pień mózgu (w tym rdzeń przedłużony) zawiera ośrodki odruchów warunkujących życie: oddechowy, krążenia, a także kaszlu, kichania, połykania. Międzymózgowie (podwzgórze) reguluje m.in. temperaturę ciała, głód i pragnienie oraz współpracuje z przysadką.',
            'Rdzeń kręgowy przewodzi impulsy między mózgowiem a resztą ciała i jest ośrodkiem prostych odruchów bezwarunkowych. W rdzeniu istota szara leży wewnątrz (kształt motyla), a biała na zewnątrz — odwrotnie niż w korze mózgu.',
          ],
        },
        {
          naglowek: 'Odruchy',
          diagramId: 'd-t309-luk',
          akapity: [
            'Odruch to automatyczna reakcja organizmu na bodziec, zachodząca przy udziale układu nerwowego. Drogę impulsu w odruchu nazywamy łukiem odruchowym: receptor → neuron czuciowy (droga dośrodkowa) → ośrodek w OUN (często z neuronem pośredniczącym) → neuron ruchowy (droga odśrodkowa) → efektor (mięsień lub gruczoł).',
            'Odruchy bezwarunkowe są wrodzone i niezmienne (np. kolanowy, cofnięcie ręki od gorącego przedmiotu, mruganie, wydzielanie śliny na widok pokarmu w ustach). Odruchy warunkowe są nabywane w ciągu życia przez powtarzanie i kojarzenie bodźców (np. ślinienie na dźwięk otwieranej lodówki, jazda na rowerze) — mogą wygasać. Ich ośrodki leżą w korze mózgu.',
          ],
        },
        {
          naglowek: 'Higiena i choroby układu nerwowego',
          akapity: [
            'Na pracę układu nerwowego dobrze wpływają sen, ruch i właściwa dieta, a źle — przewlekły stres, alkohol, nikotyna i narkotyki (substancje psychoaktywne mogą uzależniać). Choroby: padaczka, choroba Alzheimera (zanik pamięci), choroba Parkinsona (drżenie, sztywność mięśni), stwardnienie rozsiane (uszkodzenie osłonek mielinowych), depresja, udar mózgu, zapalenie opon mózgowo-rdzeniowych.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Neuron', definicja: 'Komórka nerwowa: ciało komórki, dendryty (odbierają impulsy) i akson (przewodzi impulsy od ciała komórki).' },
        { termin: 'Synapsa', definicja: 'Połączenie między neuronami lub neuronem a efektorem, w którym impuls przekazywany jest za pomocą neuroprzekaźnika.' },
        { termin: 'Osłonka mielinowa', definicja: 'Osłonka izolująca akson, przyspieszająca przewodzenie impulsów.' },
        { termin: 'Łuk odruchowy', definicja: 'Droga impulsu nerwowego podczas odruchu: receptor → droga czuciowa → ośrodek → droga ruchowa → efektor.' },
        { termin: 'Odruch warunkowy', definicja: 'Odruch nabyty w trakcie życia na skutek powtarzania i kojarzenia bodźców; ośrodek w korze mózgu; może wygasnąć.' },
        { termin: 'Układ autonomiczny', definicja: 'Część układu nerwowego niezależna od woli, regulująca pracę narządów wewnętrznych (część współczulna i przywspółczulna).' },
      ],
      zapamietajRoznice: [
        { a: 'Dendryt', b: 'Akson', roznica: 'Dendryty (zwykle liczne, krótkie) przewodzą impulsy DO ciała komórki; akson (jeden, często długi) — OD ciała komórki.' },
        { a: 'Część współczulna', b: 'Część przywspółczulna', roznica: 'Współczulna — „walcz lub uciekaj”: przyspiesza serce i oddech, rozszerza źrenice, hamuje trawienie. Przywspółczulna — „odpoczywaj i traw”: działa odwrotnie.' },
        { a: 'Odruch bezwarunkowy', b: 'Odruch warunkowy', roznica: 'Bezwarunkowy — wrodzony, stały, ośrodek często w rdzeniu lub pniu mózgu. Warunkowy — nabyty, może wygasnąć, ośrodek w korze mózgu.' },
      ],
      uwazajNa: [
        'Móżdżek odpowiada za koordynację ruchów i równowagę, a NIE za myślenie.',
        'W korze mózgu istota szara jest na zewnątrz, w rdzeniu kręgowym — wewnątrz.',
        'Uszkodzenie rdzenia przedłużonego zagraża życiu, bo leżą tam ośrodki oddechowy i krążenia.',
      ],
      musiszWiedziec: [
        'OUN = mózgowie + rdzeń kręgowy; obwodowy = nerwy + zwoje.',
        'Łuk odruchowy: receptor → neuron czuciowy → ośrodek → neuron ruchowy → efektor.',
      ],
    },
    diagramy: {
      'd-t309-neuron': function (k) {
        var w = 680, h = 300;
        var inner = k.frameTitle(w, 'Budowa neuronu');
        // dendryty
        [[-60, -40], [-70, 0], [-60, 40], [-30, -60], [-30, 60]].forEach(function (d) {
          inner += k.line(130, 140, 130 + d[0], 140 + d[1], { strokeWidth: 3, stroke: '#8a4fbf' });
        });
        inner += k.circle(130, 140, 34, { fill: '#f1e9fb', stroke: '#8a4fbf', strokeWidth: 2 });
        inner += k.circle(130, 140, 12, { fill: '#d6c2f0', stroke: '#8a4fbf' });
        inner += k.line(164, 140, 560, 140, { strokeWidth: 3, stroke: '#8a4fbf' });
        [200, 270, 340, 410, 480].forEach(function (x) { inner += k.rect(x, 130, 56, 20, { rx: 9, fill: '#fbf1dc', stroke: '#b8860b' }); });
        [[30, -26], [36, 0], [30, 26]].forEach(function (d) {
          inner += k.line(560, 140, 560 + d[0], 140 + d[1], { strokeWidth: 3, stroke: '#8a4fbf' });
          inner += k.circle(560 + d[0] + 4, 140 + d[1], 5, { fill: '#c0392b', stroke: '#c0392b' });
        });
        inner += k.line(220, 200, 520, 200, { arrow: true, stroke: '#c0392b', strokeWidth: 2 });
        inner += k.text(370, 220, 'kierunek przewodzenia impulsu', { anchor: 'middle', size: 11.5, fill: '#c0392b' });
        inner += k.leader(80, 100, 60, 60, 1);
        inner += k.leader(130, 140, 130, 250, 2);
        inner += k.leader(240, 130, 240, 80, 3);
        inner += k.leader(450, 140, 450, 80, 4);
        inner += k.leader(600, 120, 630, 80, 5);
        inner += k.multilineText(30, 270, ['1 — dendryty   2 — ciało komórki z jądrem   3 — osłonka mielinowa   4 — akson   5 — zakończenia aksonu (synapsy)'], { size: 11.5 });
        return k.svg(w, h, inner);
      },
      'd-t309-mozg': function (k, s) {
        return s.karty('Części mózgowia i ich funkcje', [
          ['Kresomózgowie (półkule, kora mózgu)', 'myślenie, pamięć, mowa, ośrodki czucia i ruchów dowolnych, wzroku, słuchu; odruchy warunkowe'],
          ['Międzymózgowie (wzgórze, podwzgórze)', 'regulacja temperatury ciała, głodu, pragnienia; podwzgórze steruje przysadką'],
          ['Móżdżek', 'koordynacja ruchów, utrzymanie równowagi i napięcia mięśni'],
          ['Pień mózgu (w tym rdzeń przedłużony)', 'ośrodki oddechowy i krążenia; odruchy kaszlu, kichania, połykania'],
        ], { kolumny: 2 });
      },
      'd-t309-luk': function (k, s) {
        return s.przeplyw('Łuk odruchowy (odruch cofnięcia ręki od gorącego przedmiotu)', [
          ['Receptor', 'w skórze — odbiera bodziec (ciepło, ból)'],
          ['Neuron czuciowy', 'droga dośrodkowa'],
          ['Ośrodek w rdzeniu kręgowym', 'neuron pośredniczący'],
          ['Neuron ruchowy', 'droga odśrodkowa'],
          ['Efektor', 'mięsień — cofnięcie ręki'],
        ], { naKolumny: 5 });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Która część neuronu przewodzi impulsy OD ciała komórki?', opcje: ['Dendryt', 'Akson', 'Jądro', 'Osłonka mielinowa'], poprawna: 1, wyjasnienie: 'Akson (neuryt) przewodzi impuls od ciała komórki do kolejnej komórki.' },
      { typ: 'diagram', poziom: 'latwy', tresc: 'Co oznaczono na schemacie neuronu numerem 3?', diagramId: 'd-t309-neuron', opcje: ['Dendryty', 'Ciało komórki', 'Osłonkę mielinową', 'Zakończenia aksonu'], poprawna: 2, wyjasnienie: '3 — osłonka mielinowa, która izoluje akson i przyspiesza przewodzenie impulsów.', umiejetnosci: ['diagram'] },
      { typ: 'ordering', poziom: 'sredni', punkty: 2, tresc: 'Uporządkuj elementy łuku odruchowego w kolejności przewodzenia impulsu.', elementy: ['Receptor', 'Neuron czuciowy', 'Ośrodek w OUN', 'Neuron ruchowy', 'Efektor'], wyjasnienie: 'Receptor → droga dośrodkowa → ośrodek → droga odśrodkowa → efektor.' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj część mózgowia do funkcji.', dopasowanie: { lewa: ['Kora mózgu', 'Móżdżek', 'Rdzeń przedłużony', 'Podwzgórze'], prawa: ['Ośrodek oddechowy i krążenia', 'Myślenie, pamięć, mowa', 'Regulacja temperatury ciała, głodu i pragnienia', 'Koordynacja ruchów i równowaga'], pary: [1, 3, 0, 2] }, wyjasnienie: 'Kora — funkcje psychiczne; móżdżek — koordynacja; rdzeń przedłużony — ośrodki życiowe; podwzgórze — regulacja homeostazy.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz odruchy bezwarunkowe.', opcje: ['Odruch kolanowy', 'Mruganie, gdy coś zbliża się do oka', 'Ślinienie na dźwięk dzwonka szkolnego przed obiadem', 'Kichanie', 'Hamowanie na rowerze na widok czerwonego światła'], poprawna: [0, 1, 3], wyjasnienie: 'Odruchy wrodzone: kolanowy, mruganie, kichanie. Ślinienie na dźwięk dzwonka i reakcja na światło drogowe zostały wyuczone — to odruchy warunkowe.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Jak działa część współczulna układu autonomicznego w sytuacji zagrożenia?', opcje: ['Zwalnia pracę serca i pobudza trawienie', 'Przyspiesza pracę serca i oddech, rozszerza źrenice, hamuje trawienie', 'Zwęża źrenice i zwalnia oddech', 'Nie ma wpływu na narządy wewnętrzne'], poprawna: 1, wyjasnienie: 'Część współczulna przygotowuje organizm do walki lub ucieczki.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'W rdzeniu kręgowym istota szara leży na zewnątrz, a istota biała wewnątrz.', poprawna: 1, wyjasnienie: 'Fałsz — w rdzeniu istota szara jest wewnątrz (kształt motyla), a biała na zewnątrz. W korze mózgu jest odwrotnie.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'U pacjenta po urazie stwierdzono chwiejny chód, zaburzenia równowagi i niezborność ruchów, przy zachowanej sile mięśni i czuciu. Którą część mózgowia najprawdopodobniej uszkodzono?', opcje: ['Rdzeń przedłużony', 'Móżdżek', 'Płat potyliczny kory', 'Podwzgórze'], poprawna: 1, wyjasnienie: 'Móżdżek koordynuje ruchy i utrzymuje równowagę; jego uszkodzenie daje właśnie takie objawy.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Ośrodkowy układ nerwowy tworzą mózgowie i {{luka1}}, a impuls między neuronami przekazywany jest w {{luka2}} za pomocą neuroprzekaźnika.', odpowiedziLuk: { luka1: ['rdzeń kręgowy'], luka2: ['synapsie', 'synapsach'] }, wyjasnienie: 'OUN = mózgowie + rdzeń kręgowy; połączenie między neuronami to synapsa.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Pacjent po urazie kręgosłupa ma zachowane czucie w nodze, ale nie może nią poruszać. Odruch kolanowy nie występuje. Wskaż, który element łuku odruchowego najprawdopodobniej uszkodzono, i uzasadnij odpowiedź.', odpowiedzWzorcowa: 'Uszkodzona jest droga ruchowa (odśrodkowa) — neuron ruchowy lub nerw ruchowy. Czucie jest zachowane, więc receptory i droga czuciowa działają, a informacja dociera do OUN. Brak ruchu dowolnego i brak odruchu wskazują, że impuls nie dociera do mięśnia (efektora).', kryteria: ['Wskazano uszkodzenie drogi ruchowej (neuronu ruchowego)', 'Uzasadniono: zachowane czucie = sprawna droga czuciowa; brak ruchu i odruchu = impuls nie dociera do mięśnia'], wyjasnienie: 'Analiza łuku odruchowego „od tyłu” — typowe zadanie konkursowe.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Dlaczego w synapsie impuls może być przewodzony tylko w jednym kierunku?', opcje: ['Bo neuroprzekaźnik jest uwalniany tylko z zakończenia aksonu i działa na błonę następnej komórki', 'Bo dendryty nie mają błony komórkowej', 'Bo osłonka mielinowa blokuje ruch wsteczny', 'Bo impulsy płyną tylko w stronę mózgu'], poprawna: 0, wyjasnienie: 'Pęcherzyki z neuroprzekaźnikiem są w zakończeniu aksonu, a receptory dla niego — na błonie kolejnej komórki.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Stwardnienie rozsiane polega na uszkodzeniu:', opcje: ['osłonek mielinowych neuronów', 'zastawek serca', 'kości czaszki', 'pęcherzyków płucnych'], poprawna: 0, wyjasnienie: 'W SM układ odpornościowy niszczy osłonki mielinowe, co spowalnia i zaburza przewodzenie impulsów.' },
    ],
    fiszki: [
      ['Budowa neuronu', 'Ciało komórki z jądrem, dendryty, akson (często z osłonką mielinową).'],
      ['Synapsa', 'Połączenie neuronów; impuls przekazuje neuroprzekaźnik — tylko w jedną stronę.'],
      ['OUN', 'Mózgowie + rdzeń kręgowy.'],
      ['Obwodowy układ nerwowy', 'Nerwy czaszkowe i rdzeniowe + zwoje.'],
      ['Móżdżek', 'Koordynacja ruchów, równowaga.'],
      ['Rdzeń przedłużony', 'Ośrodki oddechowy i krążenia; odruchy kaszlu, kichania, połykania.'],
      ['Kora mózgu', 'Myślenie, pamięć, mowa, ośrodki czucia, ruchu, wzroku, słuchu.'],
      ['Część współczulna', 'Stres i wysiłek: szybsze serce, rozszerzone źrenice, hamowanie trawienia.'],
      ['Część przywspółczulna', 'Odpoczynek: wolniejsze serce, pobudzenie trawienia.'],
      ['Łuk odruchowy', 'Receptor → neuron czuciowy → ośrodek → neuron ruchowy → efektor.'],
      ['Odruch warunkowy', 'Nabyty, może wygasnąć, ośrodek w korze mózgu.'],
      ['Istota szara w rdzeniu', 'Wewnątrz (kształt motyla); istota biała na zewnątrz.'],
    ],
  });
})();
