(function () {
  'use strict';
  window.App.content.temat('t302', 'd3', {
    lekcja: {
      tytul: 'Skóra — budowa i funkcje',
      wprowadzenie:
        'Skóra (wraz z jej wytworami: włosami, paznokciami, gruczołami) tworzy powłokę wspólną ciała. To największy narząd człowieka — u dorosłego ma powierzchnię ok. 1,5–2 m². Chroni organizm, uczestniczy w termoregulacji, odbiera bodźce, wydala niewielkie ilości substancji i wytwarza witaminę D.',
      sekcje: [
        {
          naglowek: 'Warstwy skóry',
          diagramId: 'd-t302-budowa',
          akapity: [
            'Naskórek to zewnętrzna warstwa zbudowana z nabłonka wielowarstwowego płaskiego. Jego najgłębsza warstwa — warstwa rozrodcza — stale się dzieli. Nowe komórki przesuwają się ku powierzchni, gromadzą białko keratynę i obumierają, tworząc warstwę rogową, która złuszcza się. W warstwie rozrodczej leżą melanocyty wytwarzające barwnik melaninę, który chroni przed promieniowaniem UV.',
            'Skóra właściwa zbudowana jest z tkanki łącznej z włóknami kolagenowymi (wytrzymałość) i sprężystymi (elastyczność). Zawiera naczynia krwionośne, zakończenia nerwowe i receptory, gruczoły potowe i łojowe, cebulki włosów oraz mięśnie przywłosowe. Naskórek nie ma naczyń krwionośnych — jest odżywiany przez dyfuzję z naczyń skóry właściwej.',
            'Tkanka podskórna to głównie tkanka tłuszczowa: izoluje cieplnie, magazynuje energię i amortyzuje urazy.',
          ],
        },
        {
          naglowek: 'Funkcje skóry',
          akapity: [
            'Ochronna — warstwa rogowa chroni przed urazami mechanicznymi, wnikaniem drobnoustrojów i utratą wody; melanina chroni przed UV; łój natłuszcza i ma odczyn lekko kwaśny, co hamuje rozwój bakterii.',
            'Zmysłowa — receptory skóry odbierają dotyk, ucisk, ciepło, zimno i ból. Wydalnicza — z potem usuwane są woda, sole mineralne i niewielkie ilości mocznika. Syntetyzująca — pod wpływem promieni UV w skórze powstaje witamina D3, potrzebna do wchłaniania wapnia.',
          ],
        },
        {
          naglowek: 'Udział skóry w termoregulacji',
          diagramId: 'd-t302-termo',
          akapity: [
            'Gdy organizmowi jest za gorąco, naczynia krwionośne skóry rozszerzają się — więcej krwi płynie blisko powierzchni ciała i więcej ciepła oddawane jest do otoczenia (skóra się zaczerwienia). Wzrasta wydzielanie potu, którego parowanie ochładza ciało.',
            'Gdy jest zimno, naczynia skóry zwężają się — mniej ciepła jest traconego. Wydzielanie potu maleje, kurczą się mięśnie przywłosowe (tzw. gęsia skórka), a mięśnie szkieletowe mogą zacząć drżeć, wytwarzając ciepło.',
          ],
        },
        {
          naglowek: 'Higiena i choroby skóry',
          akapity: [
            'Do chorób i dolegliwości skóry należą m.in. trądzik, grzybice, oparzenia i odmrożenia oraz czerniak — złośliwy nowotwór wywodzący się z melanocytów, którego głównym czynnikiem ryzyka jest nadmierna ekspozycja na UV (opalanie, solarium). Należy obserwować znamiona barwnikowe (zmiana kształtu, koloru, wielkości, krwawienie) i stosować kremy z filtrem UV.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Naskórek', definicja: 'Zewnętrzna warstwa skóry z nabłonka wielowarstwowego płaskiego; ma warstwę rozrodczą i rogową, nie ma naczyń krwionośnych.' },
        { termin: 'Keratyna', definicja: 'Białko fibrylarne gromadzone w komórkach warstwy rogowej naskórka, we włosach i paznokciach — nadaje wytrzymałość i nieprzepuszczalność.' },
        { termin: 'Melanina', definicja: 'Barwnik wytwarzany przez melanocyty; pochłania promieniowanie UV i chroni głębsze warstwy przed jego działaniem.' },
        { termin: 'Skóra właściwa', definicja: 'Warstwa skóry z tkanki łącznej, zawierająca naczynia krwionośne, receptory, gruczoły potowe i łojowe oraz cebulki włosów.' },
        { termin: 'Termoregulacja', definicja: 'Utrzymywanie stałej temperatury ciała przez regulację wytwarzania i oddawania ciepła.' },
        { termin: 'Czerniak', definicja: 'Złośliwy nowotwór skóry wywodzący się z melanocytów; głównym czynnikiem ryzyka jest promieniowanie UV.' },
      ],
      zapamietajRoznice: [
        { a: 'Gruczoły potowe', b: 'Gruczoły łojowe', roznica: 'Potowe wydzielają pot (woda, sole, mocznik) — termoregulacja i wydalanie. Łojowe wydzielają łój do mieszków włosowych — natłuszczanie i ochrona skóry oraz włosów.' },
        { a: 'Rozszerzenie naczyń skóry', b: 'Zwężenie naczyń skóry', roznica: 'Rozszerzenie zwiększa oddawanie ciepła (gdy jest gorąco), zwężenie ogranicza utratę ciepła (gdy jest zimno).' },
      ],
      uwazajNa: [
        'Naskórek NIE zawiera naczyń krwionośnych — skaleczenie, które krwawi, sięga co najmniej skóry właściwej.',
        'Witamina D powstaje w skórze pod wpływem promieni UV, ale ta sama ekspozycja w nadmiarze zwiększa ryzyko czerniaka.',
        'Pocenie się ochładza ciało dopiero wtedy, gdy pot paruje — parowanie pobiera ciepło.',
      ],
      musiszWiedziec: [
        'Trzy warstwy: naskórek (nabłonek wielowarstwowy płaski, warstwa rozrodcza i rogowa), skóra właściwa (tkanka łączna z naczyniami, receptorami, gruczołami), tkanka podskórna (tłuszczowa).',
        'Funkcje skóry: ochronna, termoregulacyjna, zmysłowa, wydalnicza, synteza witaminy D3, magazynująca (tłuszcz).',
      ],
    },
    diagramy: {
      'd-t302-budowa': function (k) {
        var w = 680, h = 430;
        var inner = k.frameTitle(w, 'Budowa skóry (przekrój)');
        inner += k.rect(60, 50, 380, 26, { rx: 0, fill: '#efe3c9', stroke: '#b8860b' });
        inner += k.rect(60, 76, 380, 30, { rx: 0, fill: '#fbf1dc', stroke: '#b8860b' });
        inner += k.rect(60, 106, 380, 150, { rx: 0, fill: '#fbe8e6', stroke: '#c0392b' });
        inner += k.rect(60, 256, 380, 90, { rx: 0, fill: '#fff7d6', stroke: '#b8860b' });
        // włos i cebulka
        inner += k.line(150, 20, 150, 196, { strokeWidth: 3 });
        inner += k.ellipse(150, 204, 12, 14, { fill: '#e0c39a' });
        inner += k.ellipse(176, 140, 14, 9, { fill: '#fde9a8', stroke: '#b8860b' }); // gruczoł łojowy
        inner += k.line(162, 136, 152, 126, {});
        inner += k.line(188, 170, 160, 190, { strokeWidth: 3, stroke: '#c0392b' }); // mięsień przywłosowy
        // gruczoł potowy
        inner += k.path('M300,76 L300,220', { strokeWidth: 2 });
        inner += k.circle(300, 232, 13, { fill: '#e5f0f7', stroke: '#2a6f97' });
        // naczynia
        inner += k.path('M70,240 Q200,200 430,240', { stroke: '#c0392b', strokeWidth: 3 });
        inner += k.path('M70,248 Q200,212 430,250', { stroke: '#2a6f97', strokeWidth: 3 });
        // receptor
        inner += k.circle(380, 120, 7, { fill: '#f1e9fb', stroke: '#8a4fbf' });
        inner += k.line(380, 127, 380, 200, { stroke: '#8a4fbf' });
        // tłuszcz
        [90, 140, 190, 240, 290, 340, 390].forEach(function (x) { inner += k.circle(x, 300, 18, { fill: '#fff1b8', stroke: '#d4b44a', strokeWidth: 1 }); });
        inner += k.leader(440, 62, 480, 62, 1);
        inner += k.leader(440, 90, 480, 92, 2);
        inner += k.leader(440, 180, 480, 180, 3);
        inner += k.leader(440, 300, 480, 300, 4);
        inner += k.leader(186, 140, 210, 114, 5);
        inner += k.leader(313, 232, 340, 270, 6);
        inner += k.leader(185, 172, 230, 196, 7);
        inner += k.multilineText(498, 66, ['warstwa rogowa', '', '', 'warstwa rozrodcza'], { size: 11, lineHeight: 9 });
        inner += k.multilineText(498, 176, ['skóra właściwa'], { size: 11 });
        inner += k.multilineText(498, 296, ['tkanka podskórna'], { size: 11 });
        inner += k.multilineText(30, 372, ['1 — warstwa rogowa naskórka   2 — warstwa rozrodcza naskórka (melanocyty)   3 — skóra właściwa', '4 — tkanka podskórna (tłuszczowa)   5 — gruczoł łojowy   6 — gruczoł potowy   7 — mięsień przywłosowy', 'Czerwona i niebieska linia — naczynia krwionośne; fioletowy — receptor z zakończeniem nerwowym.'], { size: 11.5, lineHeight: 18 });
        return k.svg(w, h, inner);
      },
      'd-t302-termo': function (k, s) {
        return s.tabela('Reakcje skóry w termoregulacji', ['Mechanizm', 'Gdy jest GORĄCO', 'Gdy jest ZIMNO'], [
          ['Naczynia krwionośne skóry', 'rozszerzają się — więcej ciepła oddawane', 'zwężają się — mniej ciepła traconego'],
          ['Gruczoły potowe', 'więcej potu — parowanie ochładza', 'mniej potu'],
          ['Mięśnie przywłosowe', 'rozkurczone', 'kurczą się („gęsia skórka”)'],
          ['Mięśnie szkieletowe', '—', 'drżenie mięśni wytwarza ciepło'],
          ['Wygląd skóry', 'zaczerwieniona', 'blada'],
        ], { szerokosci: [200, 220, 220] });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Z jakiej tkanki zbudowany jest naskórek?', opcje: ['Z tkanki łącznej właściwej', 'Z nabłonka wielowarstwowego płaskiego', 'Z nabłonka jednowarstwowego walcowatego', 'Z tkanki tłuszczowej'], poprawna: 1, wyjasnienie: 'Naskórek to nabłonek wielowarstwowy płaski, którego zewnętrzne komórki rogowacieją.' },
      { typ: 'truefalse', poziom: 'latwy', tresc: 'W naskórku znajdują się liczne naczynia krwionośne.', poprawna: 1, wyjasnienie: 'Fałsz — naskórek nie ma naczyń krwionośnych; składniki odżywcze docierają do niego przez dyfuzję ze skóry właściwej.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na schemacie budowy skóry wskaż strukturę oznaczoną numerem 5.', diagramId: 'd-t302-budowa', opcje: ['Gruczoł potowy', 'Gruczoł łojowy', 'Mięsień przywłosowy', 'Cebulka włosa'], poprawna: 1, wyjasnienie: 'Numer 5 to gruczoł łojowy uchodzący do mieszka włosowego — wydziela łój natłuszczający skórę i włosy.', umiejetnosci: ['diagram'] },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Która warstwa oznaczona na schemacie (1–4) pełni przede wszystkim funkcję izolacji cieplnej i magazynowania energii?', diagramId: 'd-t302-budowa', opcje: ['1', '2', '3', '4'], poprawna: 3, wyjasnienie: '4 — tkanka podskórna zbudowana głównie z tkanki tłuszczowej.', umiejetnosci: ['diagram', 'budowa-funkcja'] },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz wszystkie reakcje organizmu zachodzące, gdy jest mu za ZIMNO.', opcje: ['Zwężenie naczyń krwionośnych skóry', 'Zwiększone wydzielanie potu', 'Skurcz mięśni przywłosowych', 'Drżenie mięśni szkieletowych', 'Rozszerzenie naczyń krwionośnych skóry'], poprawna: [0, 2, 3], wyjasnienie: 'W zimnie naczynia skóry się zwężają, wydzielanie potu maleje, kurczą się mięśnie przywłosowe, a drżenie mięśni wytwarza ciepło.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj element skóry do jego funkcji.', dopasowanie: { lewa: ['Melanocyty', 'Warstwa rogowa', 'Gruczoły potowe', 'Tkanka podskórna'], prawa: ['Ochrona przed urazami i utratą wody', 'Izolacja cieplna, magazyn tłuszczu', 'Wytwarzanie barwnika chroniącego przed UV', 'Termoregulacja i wydalanie'], pary: [2, 0, 3, 1] }, wyjasnienie: 'Melanocyty — melanina; warstwa rogowa — bariera ochronna; gruczoły potowe — pot (chłodzenie, wydalanie); tkanka podskórna — izolacja i zapas energii.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Pod wpływem promieniowania UV w skórze powstaje witamina {{luka1}}, która jest potrzebna do wchłaniania {{luka2}} w jelicie.', odpowiedziLuk: { luka1: ['D', 'D3'], luka2: ['wapnia', 'wapń', 'Ca'] }, wyjasnienie: 'Witamina D3 (cholekalcyferol) powstaje w skórze i umożliwia wchłanianie wapnia, co jest ważne dla kości.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Dlaczego w czasie upału skóra człowieka staje się zaczerwieniona?', opcje: ['Bo zwiększa się liczba melanocytów', 'Bo naczynia krwionośne skóry rozszerzają się i płynie przez nie więcej krwi, co zwiększa oddawanie ciepła', 'Bo gruczoły łojowe wydzielają więcej łoju', 'Bo naskórek staje się cieńszy'], poprawna: 1, wyjasnienie: 'Rozszerzenie naczyń krwionośnych zwiększa przepływ krwi przy powierzchni ciała, dzięki czemu więcej ciepła jest oddawane do otoczenia.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Komórki warstwy rogowej naskórka są martwe i wypełnione keratyną.', poprawna: 0, wyjasnienie: 'Prawda — komórki przesuwające się z warstwy rozrodczej ku powierzchni gromadzą keratynę i obumierają.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Głównym czynnikiem ryzyka czerniaka jest:', opcje: ['niedobór witaminy C', 'nadmierna ekspozycja na promieniowanie UV', 'zbyt częste mycie skóry', 'zakażenie grzybami'], poprawna: 1, wyjasnienie: 'Czerniak wywodzi się z melanocytów; ryzyko zwiększa częste opalanie, oparzenia słoneczne i korzystanie z solarium.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Biegacz w upalny dzień obficie się poci. Wyjaśnij, w jaki sposób pocenie się obniża temperaturę ciała i dlaczego w bardzo wilgotnym powietrzu ten mechanizm działa słabiej.', odpowiedzWzorcowa: 'Pot wydostaje się na powierzchnię skóry i paruje. Do odparowania wody potrzebna jest energia cieplna, która jest pobierana z ciała — dlatego skóra się ochładza. W bardzo wilgotnym powietrzu pot paruje wolniej (powietrze jest prawie nasycone parą wodną), więc odbierane jest mniej ciepła i chłodzenie jest mniej skuteczne.', kryteria: ['Wyjaśniono, że chłodzenie następuje przez PAROWANIE potu, które pobiera ciepło z ciała', 'Wyjaśniono, że przy dużej wilgotności powietrza pot paruje wolniej, więc chłodzenie słabnie'], wyjasnienie: 'Kluczowe słowo: parowanie. Samo pojawienie się potu nie chłodzi.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'table', poziom: 'trudny', punkty: 1, tresc: 'Na podstawie tabeli wskaż, w której warunkach przepływ krwi przez skórę dłoni był największy.', tabela: { tytul: 'Przepływ krwi przez skórę dłoni w różnych temperaturach otoczenia', kolumny: ['Temperatura otoczenia', 'Przepływ krwi (ml/min na 100 g tkanki)'], wiersze: [['10°C', 2], ['20°C', 6], ['30°C', 14], ['40°C', 30]] }, opcje: ['10°C', '20°C', '30°C', '40°C'], poprawna: 3, wyjasnienie: 'W 40°C przepływ jest największy (30 ml/min) — naczynia skóry są rozszerzone, by zwiększyć oddawanie ciepła.', umiejetnosci: ['tabela', 'analiza'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Zaplanuj doświadczenie sprawdzające, czy liczba receptorów dotyku jest różna w różnych miejscach skóry (np. opuszek palca i przedramię). Podaj problem badawczy i opisz sposób wykonania.', odpowiedzWzorcowa: 'Problem: Czy wrażliwość na dotyk (gęstość receptorów) jest większa na opuszce palca niż na przedramieniu? Wykonanie: osobie z zamkniętymi oczami dotyka się skóry jednocześnie dwoma ostrzami cyrkla rozstawionymi na różną odległość. Notuje się najmniejszą odległość, przy której badany czuje dwa dotknięcia, osobno dla opuszka palca i przedramienia; pomiar powtarza się kilka razy. Im mniejsza odległość, tym gęściej rozmieszczone receptory.', kryteria: ['Sformułowano poprawny problem badawczy (pytanie o różnicę wrażliwości/gęstości receptorów w dwóch miejscach)', 'Opisano metodę z jedną zmienną (miejsce skóry) i pomiarem, np. test cyrkla dwupunktowego, z powtórzeniami'], wyjasnienie: 'Test dwupunktowej dyskryminacji to klasyczna metoda badania gęstości receptorów dotyku.', umiejetnosci: ['doswiadczenie'] },
    ],
    fiszki: [
      ['Trzy warstwy skóry', 'Naskórek, skóra właściwa, tkanka podskórna.'],
      ['Warstwa rozrodcza naskórka', 'Najgłębsza warstwa naskórka; komórki stale się dzielą; zawiera melanocyty.'],
      ['Warstwa rogowa', 'Martwe komórki wypełnione keratyną; chroni przed urazami, drobnoustrojami i utratą wody.'],
      ['Melanina', 'Barwnik melanocytów pochłaniający promieniowanie UV.'],
      ['Co zawiera skóra właściwa?', 'Naczynia krwionośne, receptory, gruczoły potowe i łojowe, cebulki włosów, mięśnie przywłosowe, włókna kolagenowe i sprężyste.'],
      ['Skóra w upale', 'Rozszerzenie naczyń, więcej potu (parowanie chłodzi), zaczerwienienie.'],
      ['Skóra w zimnie', 'Zwężenie naczyń, mniej potu, gęsia skórka, drżenie mięśni.'],
      ['Witamina wytwarzana w skórze', 'Witamina D3 — pod wpływem UV; potrzebna do wchłaniania wapnia.'],
      ['Co wydala skóra?', 'Wodę, sole mineralne i niewielkie ilości mocznika (z potem).'],
      ['Czerniak', 'Złośliwy nowotwór z melanocytów; czynnik ryzyka — nadmiar UV.'],
    ],
  });
})();
