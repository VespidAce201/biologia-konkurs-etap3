(function () {
  'use strict';
  window.App.content.temat('t307', 'd3', {
    lekcja: {
      tytul: 'Układ oddechowy',
      wprowadzenie:
        'Oddychanie obejmuje dwa powiązane procesy: wymianę gazową (pobieranie tlenu z powietrza i usuwanie dwutlenku węgla) oraz oddychanie komórkowe, w którym tlen służy do utleniania związków organicznych i uzyskania energii (ATP). Układ oddechowy odpowiada za wentylację płuc i wymianę gazową.',
      sekcje: [
        {
          naglowek: 'Drogi oddechowe',
          diagramId: 'd-t307-drogi',
          akapity: [
            'Jama nosowa ogrzewa, nawilża i oczyszcza powietrze (włoski, śluz, nabłonek z rzęskami; bogate unaczynienie). W jamie nosowej znajdują się też receptory węchu. Gardło jest wspólnym odcinkiem dróg oddechowych i pokarmowych.',
            'Krtań zbudowana jest z chrząstek; nagłośnia zamyka wejście do krtani podczas połykania, a w krtani leżą fałdy głosowe — narząd głosu. Tchawica ma ścianę wzmocnioną podkowiastymi chrząstkami (utrzymują ją stale otwartą) i jest wyścielona nabłonkiem migawkowym, którego rzęski przesuwają śluz z zanieczyszczeniami w kierunku gardła. Tchawica dzieli się na dwa oskrzela główne, które rozgałęziają się na coraz drobniejsze oskrzeliki zakończone pęcherzykami płucnymi.',
          ],
        },
        {
          naglowek: 'Płuca i wymiana gazowa',
          akapity: [
            'Płuca leżą w klatce piersiowej, otoczone opłucną; prawe ma trzy płaty, lewe — dwa (miejsce na serce). Pęcherzyków płucnych są setki milionów, a ich łączna powierzchnia to ok. 70–100 m². Ściana pęcherzyka zbudowana jest z jednej warstwy płaskich komórek i oplata ją gęsta sieć naczyń włosowatych.',
            'Wymiana gazowa zachodzi na zasadzie dyfuzji — gazy przemieszczają się z miejsca o wyższym stężeniu do miejsca o niższym. W pęcherzykach tlenu jest więcej niż we krwi, więc O₂ przenika do krwi i wiąże się z hemoglobiną; CO₂ dyfunduje z krwi do pęcherzyków. W tkankach jest odwrotnie: O₂ przechodzi z krwi do komórek, a CO₂ z komórek do krwi (transportowany jest głównie w osoczu jako jony wodorowęglanowe).',
          ],
        },
        {
          naglowek: 'Mechanizm wdechu i wydechu',
          diagramId: 'd-t307-wentylacja',
          akapity: [
            'Wdech jest procesem czynnym: przepona kurczy się i obniża (spłaszcza), a mięśnie międzyżebrowe zewnętrzne unoszą żebra. Objętość klatki piersiowej rośnie, ciśnienie w płucach spada poniżej atmosferycznego i powietrze wpływa do płuc.',
            'Spokojny wydech jest bierny: przepona i mięśnie międzyżebrowe rozkurczają się, objętość klatki maleje, ciśnienie w płucach rośnie i powietrze wypływa. Częstotliwość oddechów reguluje ośrodek oddechowy w rdzeniu przedłużonym, reagujący głównie na wzrost stężenia CO₂ we krwi.',
          ],
        },
        {
          naglowek: 'Choroby układu oddechowego i wpływ palenia',
          akapity: [
            'Choroby: przeziębienie, grypa, angina, zapalenie oskrzeli i płuc, gruźlica (bakteryjna, prątki), astma (skurcz oskrzeli, często alergiczna), rak płuca. Dym tytoniowy zawiera substancje smoliste i rakotwórcze; uszkadza rzęski nabłonka (śluz zalega — kaszel palacza), a tlenek węgla (czad) wiąże się z hemoglobiną trwalej niż tlen, zmniejszając transport O₂. Palenie zwiększa ryzyko raka płuca, przewlekłej obturacyjnej choroby płuc i chorób serca.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Wymiana gazowa', definicja: 'Dyfuzja tlenu z pęcherzyków do krwi i CO₂ z krwi do pęcherzyków (zewnętrzna) oraz między krwią a komórkami (wewnętrzna).' },
        { termin: 'Pęcherzyk płucny', definicja: 'Najmniejsza struktura płuca, o cienkiej ścianie z jednej warstwy komórek, oplecionej naczyniami włosowatymi — miejsce wymiany gazowej.' },
        { termin: 'Nagłośnia', definicja: 'Chrzęstna klapka zamykająca wejście do krtani podczas połykania.' },
        { termin: 'Przepona', definicja: 'Mięsień oddzielający jamę klatki piersiowej od jamy brzusznej; jej skurcz powoduje wdech.' },
        { termin: 'Dyfuzja', definicja: 'Samorzutne przemieszczanie się cząsteczek z obszaru o wyższym stężeniu do obszaru o niższym stężeniu.' },
        { termin: 'Ośrodek oddechowy', definicja: 'Skupienie neuronów w rdzeniu przedłużonym regulujące częstość i głębokość oddechów, wrażliwe na stężenie CO₂.' },
      ],
      zapamietajRoznice: [
        { a: 'Oddychanie zewnętrzne', b: 'Oddychanie komórkowe', roznica: 'Zewnętrzne (wymiana gazowa) to przemieszczanie O₂ i CO₂ między powietrzem a krwią. Komórkowe to utlenianie związków organicznych w mitochondriach z wytworzeniem ATP.' },
        { a: 'Wdech', b: 'Wydech (spokojny)', roznica: 'Wdech — czynny: skurcz przepony i mięśni międzyżebrowych, wzrost objętości klatki. Spokojny wydech — bierny: rozkurcz mięśni, spadek objętości klatki.' },
      ],
      uwazajNa: [
        'Przy wdechu przepona się KURCZY i obniża (nie unosi!).',
        'Gazy przechodzą przez ścianę pęcherzyka przez dyfuzję — bez nakładu energii.',
        'Głównym bodźcem do oddychania jest wzrost stężenia CO₂ we krwi, a nie spadek stężenia O₂.',
      ],
      musiszWiedziec: [
        'Drogi oddechowe: jama nosowa → gardło → krtań → tchawica → oskrzela → oskrzeliki → pęcherzyki płucne.',
        'Przystosowania pęcherzyków do wymiany gazowej: ogromna powierzchnia, cienka ściana, gęsta sieć naczyń, wilgotna powierzchnia.',
      ],
    },
    diagramy: {
      'd-t307-drogi': function (k, s) {
        return s.przeplyw('Droga powietrza podczas wdechu', [
          ['Jama nosowa', 'ogrzanie, nawilżenie, oczyszczenie'],
          ['Gardło', 'wspólne z drogą pokarmową'],
          ['Krtań', 'nagłośnia, fałdy głosowe'],
          ['Tchawica', 'chrząstki, nabłonek z rzęskami'],
          ['Oskrzela', 'rozgałęziają się w płucach'],
          ['Oskrzeliki', 'coraz drobniejsze'],
          ['Pęcherzyki płucne', 'wymiana gazowa (dyfuzja)'],
        ], { naKolumny: 4 });
      },
      'd-t307-wentylacja': function (k, s) {
        return s.tabela('Mechanizm wentylacji płuc', ['', 'WDECH', 'WYDECH (spokojny)'], [
          ['Przepona', 'kurczy się, obniża (spłaszcza)', 'rozkurcza się, unosi (kopuła)'],
          ['Mięśnie międzyżebrowe zewn.', 'kurczą się — żebra unoszą się', 'rozkurczają się — żebra opadają'],
          ['Objętość klatki piersiowej', 'rośnie', 'maleje'],
          ['Ciśnienie w płucach', 'niższe od atmosferycznego', 'wyższe od atmosferycznego'],
          ['Ruch powietrza', 'do płuc', 'z płuc'],
          ['Charakter procesu', 'czynny', 'bierny'],
        ], { szerokosci: [200, 220, 220] });
      },
    },
    pytania: [
      { typ: 'ordering', poziom: 'latwy', punkty: 2, tresc: 'Uporządkuj odcinki dróg oddechowych w kolejności przepływu powietrza podczas wdechu.', elementy: ['Jama nosowa', 'Gardło', 'Krtań', 'Tchawica', 'Oskrzela', 'Pęcherzyki płucne'], wyjasnienie: 'Powietrze płynie: jama nosowa → gardło → krtań → tchawica → oskrzela → oskrzeliki → pęcherzyki.' },
      { typ: 'single', poziom: 'latwy', tresc: 'Co dzieje się z przeponą podczas wdechu?', opcje: ['Rozkurcza się i unosi', 'Kurczy się i obniża', 'Nie zmienia położenia', 'Kurczy się i unosi'], poprawna: 1, wyjasnienie: 'Skurcz przepony obniża ją i spłaszcza, co zwiększa objętość klatki piersiowej.' },
      { typ: 'truefalse', poziom: 'latwy', tresc: 'Wymiana gazów w pęcherzykach płucnych zachodzi na drodze dyfuzji.', poprawna: 0, wyjasnienie: 'Prawda — O₂ i CO₂ przemieszczają się zgodnie z różnicą stężeń, bez nakładu energii.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz cechy pęcherzyków płucnych, które ułatwiają wymianę gazową.', opcje: ['Bardzo duża łączna powierzchnia', 'Ściana z jednej warstwy płaskich komórek', 'Gęsta sieć naczyń włosowatych', 'Ściana wzmocniona chrząstkami', 'Wilgotna powierzchnia wewnętrzna'], poprawna: [0, 1, 2, 4], wyjasnienie: 'Chrząstki występują w tchawicy i oskrzelach, nie w pęcherzykach. Pozostałe cechy przyspieszają dyfuzję gazów.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj element układu oddechowego do jego funkcji.', dopasowanie: { lewa: ['Nagłośnia', 'Rzęski nabłonka tchawicy', 'Chrząstki tchawicy', 'Fałdy głosowe'], prawa: ['Wytwarzanie dźwięków', 'Zamykanie krtani przy połykaniu', 'Usuwanie śluzu z zanieczyszczeniami', 'Utrzymywanie światła tchawicy otwartego'], pary: [1, 2, 3, 0] }, wyjasnienie: 'Nagłośnia chroni drogi oddechowe przed pokarmem, rzęski oczyszczają, chrząstki usztywniają, fałdy głosowe wytwarzają głos.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie tabeli wskaż, jak zmienia się ciśnienie w płucach podczas wdechu.', diagramId: 'd-t307-wentylacja', opcje: ['Staje się wyższe od atmosferycznego', 'Staje się niższe od atmosferycznego', 'Nie zmienia się', 'Spada do zera'], poprawna: 1, wyjasnienie: 'Wzrost objętości klatki obniża ciśnienie w płucach poniżej atmosferycznego — powietrze napływa.', umiejetnosci: ['diagram'] },
      { typ: 'table', poziom: 'trudny', punkty: 2, tresc: 'Porównaj skład powietrza wdychanego i wydychanego. Który wniosek jest poprawny?', tabela: { tytul: 'Skład powietrza (% objętości)', kolumny: ['Gaz', 'Powietrze wdychane', 'Powietrze wydychane'], wiersze: [['Azot', '78', '78'], ['Tlen', '21', '16'], ['Dwutlenek węgla', '0,04', '4'], ['Para wodna', 'zmienna', 'nasycone']] }, opcje: ['W płucach pobierana jest całość tlenu z powietrza', 'Organizm pobiera część tlenu i oddaje CO₂ oraz parę wodną; azot nie jest wykorzystywany', 'Azot jest pochłaniany w płucach', 'Powietrze wydychane zawiera mniej pary wodnej'], poprawna: 1, wyjasnienie: 'Zawartość O₂ spada z 21% do ok. 16% (część tlenu jest pobierana), CO₂ rośnie stukrotnie, azot się nie zmienia.', umiejetnosci: ['tabela', 'analiza'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Ośrodek oddechowy znajduje się w {{luka1}} i reaguje przede wszystkim na wzrost stężenia {{luka2}} we krwi.', odpowiedziLuk: { luka1: ['rdzeniu przedłużonym'], luka2: ['CO2', 'CO₂', 'dwutlenku węgla'] }, wyjasnienie: 'Ośrodek oddechowy w rdzeniu przedłużonym zwiększa częstość oddechów, gdy we krwi rośnie stężenie CO₂.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Dlaczego zatrucie tlenkiem węgla (czadem) jest groźne?', opcje: ['Bo CO niszczy pęcherzyki płucne', 'Bo CO wiąże się z hemoglobiną znacznie trwalej niż tlen, przez co krew przenosi mniej tlenu', 'Bo CO zamyka nagłośnię', 'Bo CO powoduje skurcz przepony'], poprawna: 1, wyjasnienie: 'Hemoglobina zablokowana przez CO nie może przenosić tlenu — dochodzi do niedotlenienia tkanek, zwłaszcza mózgu i serca.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Wyjaśnij, dlaczego oddychanie przez nos jest korzystniejsze niż przez usta. Podaj dwa argumenty związane z budową jamy nosowej.', odpowiedzWzorcowa: 'W jamie nosowej powietrze jest ogrzewane i nawilżane dzięki bogatemu unaczynieniu i śluzowi, więc nie wysusza i nie wychładza dróg oddechowych. Włoski i śluz zatrzymują pyły i drobnoustroje, a rzęski nabłonka usuwają je — powietrze jest oczyszczane.', kryteria: ['Podano argument o ogrzewaniu/nawilżaniu powietrza (unaczynienie, śluz)', 'Podano argument o oczyszczaniu powietrza (włoski, śluz, rzęski zatrzymują pyły i drobnoustroje)'], wyjasnienie: 'Zadanie łączy budowę z funkcją.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'U palaczy często występuje przewlekły „kaszel palacza”. Wyjaśnij jego przyczynę, odwołując się do budowy nabłonka dróg oddechowych.', odpowiedzWzorcowa: 'Drogi oddechowe wyściela nabłonek z rzęskami, które stale przesuwają śluz z zanieczyszczeniami w stronę gardła. Dym tytoniowy uszkadza i paraliżuje rzęski, a jednocześnie pobudza wydzielanie śluzu. Śluz z zanieczyszczeniami zalega w oskrzelach i organizm usuwa go kaszlem.', kryteria: ['Wskazano, że dym uszkadza rzęski nabłonka, które normalnie usuwają śluz', 'Wskazano, że zalegający śluz z zanieczyszczeniami jest usuwany kaszlem'], wyjasnienie: 'Kaszel przejmuje funkcję oczyszczającą, której nie pełnią uszkodzone rzęski.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Która choroba układu oddechowego jest wywoływana przez bakterie (prątki)?', opcje: ['Grypa', 'Gruźlica', 'Astma', 'Przeziębienie'], poprawna: 1, wyjasnienie: 'Gruźlicę wywołują prątki gruźlicy (bakterie). Grypa i przeziębienie są wirusowe, astma jest chorobą zapalną, często alergiczną.' },
    ],
    fiszki: [
      ['Funkcje jamy nosowej', 'Ogrzewa, nawilża i oczyszcza powietrze; zawiera receptory węchu.'],
      ['Nagłośnia', 'Zamyka wejście do krtani podczas połykania.'],
      ['Gdzie są fałdy głosowe?', 'W krtani.'],
      ['Rola chrząstek tchawicy', 'Utrzymują światło tchawicy stale otwarte.'],
      ['Miejsce wymiany gazowej', 'Pęcherzyki płucne oplecione naczyniami włosowatymi.'],
      ['Mechanizm wymiany gazowej', 'Dyfuzja — zgodnie z różnicą stężeń.'],
      ['Wdech', 'Skurcz przepony (obniża się) i mięśni międzyżebrowych zewn.; objętość klatki rośnie.'],
      ['Spokojny wydech', 'Bierny — rozkurcz mięśni, objętość klatki maleje.'],
      ['Ośrodek oddechowy', 'Rdzeń przedłużony; reaguje na wzrost CO₂ we krwi.'],
      ['Jak transportowany jest CO₂?', 'Głównie w osoczu jako jony wodorowęglanowe (HCO₃⁻), częściowo przez hemoglobinę.'],
      ['Płaty płuc', 'Prawe — 3 płaty, lewe — 2 płaty.'],
      ['Czad (CO)', 'Wiąże się z hemoglobiną trwalej niż O₂ — niedotlenienie.'],
    ],
  });
})();
