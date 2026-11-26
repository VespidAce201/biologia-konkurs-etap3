(function () {
  'use strict';
  window.App.content.temat('t305', 'd3', {
    lekcja: {
      tytul: 'Układ krążenia — krew, serce i naczynia',
      wprowadzenie:
        'Układ krążenia (krwionośny i limfatyczny) transportuje tlen, składniki odżywcze, hormony i ciepło do wszystkich komórek, a odbiera od nich dwutlenek węgla i inne zbędne produkty. Uczestniczy też w obronie organizmu i w utrzymaniu homeostazy. Układ krwionośny człowieka jest zamknięty: krew płynie wyłącznie w naczyniach.',
      sekcje: [
        {
          naglowek: 'Skład i funkcje krwi',
          akapity: [
            'Krew to tkanka łączna płynna. Ok. 55% jej objętości stanowi osocze (głównie woda z rozpuszczonymi białkami — np. albuminami, fibrynogenem, przeciwciałami — oraz glukozą, solami, hormonami, mocznikiem i CO₂). Pozostałe ok. 45% to elementy morfotyczne.',
            'Erytrocyty (krwinki czerwone) u człowieka nie mają jądra, mają kształt dwuwklęsłego krążka i zawierają hemoglobinę — białko z żelazem, które wiąże tlen. Leukocyty (krwinki białe) mają jądro i bronią organizm (fagocytoza, wytwarzanie przeciwciał). Trombocyty (płytki krwi) to fragmenty komórek biorące udział w krzepnięciu krwi.',
            'Krzepnięcie: po uszkodzeniu naczynia płytki krwi przylegają do rany i uwalniają czynniki krzepnięcia; w obecności jonów wapnia i witaminy K rozpuszczalny fibrynogen przechodzi w nierozpuszczalną fibrynę, której nici zatrzymują krwinki — powstaje skrzep.',
          ],
        },
        {
          naglowek: 'Serce',
          diagramId: 'd-t305-serce',
          akapity: [
            'Serce leży w śródpiersiu, jest otoczone workiem osierdziowym, a jego ściana zbudowana jest z tkanki mięśniowej poprzecznie prążkowanej sercowej. Ma cztery jamy: dwa przedsionki (przyjmują krew) i dwie komory (wypychają krew). Lewa komora ma najgrubszą ścianę, bo tłoczy krew do całego ciała.',
            'Zastawki zapewniają jednokierunkowy przepływ: między prawym przedsionkiem a prawą komorą jest zastawka trójdzielna, między lewym przedsionkiem a lewą komorą — dwudzielna (mitralna); u wyjścia komór do tętnic — zastawki półksiężycowate. Serce ma własny ośrodek bodźcotwórczy (węzeł zatokowo-przedsionkowy), dlatego kurczy się automatycznie, a układ nerwowy tylko przyspiesza lub zwalnia jego pracę. Samo serce odżywiane jest przez naczynia wieńcowe.',
          ],
        },
        {
          naglowek: 'Naczynia i obiegi krwi',
          diagramId: 'd-t305-obiegi',
          akapity: [
            'Tętnice wyprowadzają krew z serca — mają grubą, sprężystą ścianę z mięśniami, krew płynie w nich pod wysokim ciśnieniem. Żyły doprowadzają krew do serca — mają cieńszą ścianę i zastawki zapobiegające cofaniu się krwi. Naczynia włosowate (kapilary) mają ścianę z jednej warstwy komórek — tu zachodzi wymiana substancji między krwią a komórkami.',
            'Obieg duży (ustrojowy): lewa komora → aorta → tętnice → naczynia włosowate narządów (krew oddaje O₂, pobiera CO₂) → żyły → żyły główne → prawy przedsionek. Obieg mały (płucny): prawa komora → pień płucny → tętnice płucne → naczynia włosowate płuc (krew pobiera O₂, oddaje CO₂) → żyły płucne → lewy przedsionek.',
          ],
        },
        {
          naglowek: 'Układ limfatyczny i choroby układu krążenia',
          akapity: [
            'Układ limfatyczny zbiera nadmiar płynu tkankowego (limfę) i odprowadza go do krwi; transportuje produkty trawienia tłuszczów z jelita; w węzłach chłonnych limfa jest filtrowana i dojrzewają limfocyty. Narządy limfatyczne: węzły chłonne, śledziona, grasica, migdałki.',
            'Choroby: miażdżyca (odkładanie złogów cholesterolu w ścianach tętnic, zwężenie ich światła), nadciśnienie, zawał serca (martwica fragmentu mięśnia sercowego z powodu zatkania naczynia wieńcowego), udar mózgu, niedokrwistość, białaczka. Czynniki ryzyka: palenie, brak ruchu, dieta bogata w tłuszcze zwierzęce i sól, otyłość, stres.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Osocze', definicja: 'Płynna część krwi (ok. 55%), głównie woda z białkami, glukozą, solami, hormonami i produktami przemiany materii.' },
        { termin: 'Hemoglobina', definicja: 'Białko erytrocytów zawierające żelazo, wiążące tlen (i częściowo CO₂).' },
        { termin: 'Fibryna', definicja: 'Nierozpuszczalne białko powstające z fibrynogenu podczas krzepnięcia; tworzy sieć skrzepu.' },
        { termin: 'Tętnica', definicja: 'Naczynie wyprowadzające krew Z SERCA; gruba, sprężysta ściana, wysokie ciśnienie.' },
        { termin: 'Żyła', definicja: 'Naczynie doprowadzające krew DO SERCA; cienka ściana, zastawki, niskie ciśnienie.' },
        { termin: 'Obieg mały (płucny)', definicja: 'Droga krwi z prawej komory przez płuca do lewego przedsionka — utlenowanie krwi.' },
      ],
      zapamietajRoznice: [
        { a: 'Tętnica', b: 'Krew utlenowana', roznica: 'Nazwa naczynia zależy od KIERUNKU przepływu, nie od rodzaju krwi. Tętnice płucne niosą krew odtlenowaną, a żyły płucne — utlenowaną.' },
        { a: 'Erytrocyty', b: 'Leukocyty', roznica: 'Erytrocyty — bez jądra, z hemoglobiną, transport gazów, najliczniejsze. Leukocyty — z jądrem, bez hemoglobiny, obrona organizmu, mniej liczne.' },
      ],
      uwazajNa: [
        'Lewa komora ma grubszą ścianę niż prawa, bo pompuje krew do całego obiegu dużego — nie dlatego, że zawiera więcej krwi.',
        'Zastawka dwudzielna jest po LEWEJ stronie serca, trójdzielna po PRAWEJ.',
        'Wymiana gazów i substancji zachodzi tylko w naczyniach włosowatych.',
      ],
      musiszWiedziec: [
        'Obieg duży: lewa komora → aorta → narządy → żyły główne → prawy przedsionek. Obieg mały: prawa komora → płuca → żyły płucne → lewy przedsionek.',
        'Krzepnięcie: płytki krwi + jony Ca²⁺ + witamina K → fibrynogen przechodzi w fibrynę.',
      ],
    },
    diagramy: {
      'd-t305-serce': function (k) {
        var w = 680, h = 420;
        var inner = k.frameTitle(w, 'Budowa serca (schemat, widok od przodu)');
        // Uwaga: na schemacie od przodu prawa strona serca jest po lewej stronie rysunku.
        inner += k.rect(150, 70, 160, 100, { fill: '#e5f0f7', stroke: '#2a6f97' }); // prawy przedsionek
        inner += k.rect(330, 70, 160, 100, { fill: '#fbe8e6', stroke: '#c0392b' }); // lewy przedsionek
        inner += k.rect(150, 180, 160, 150, { fill: '#d6e6f2', stroke: '#2a6f97' }); // prawa komora
        inner += k.rect(330, 180, 160, 150, { fill: '#f6d5d1', stroke: '#c0392b', strokeWidth: 4 }); // lewa komora
        inner += k.line(150, 175, 310, 175, { strokeWidth: 3, stroke: '#8a4fbf' });
        inner += k.line(330, 175, 490, 175, { strokeWidth: 3, stroke: '#8a4fbf' });
        inner += k.text(230, 125, 'prawy przedsionek', { anchor: 'middle', size: 11.5, weight: 700 });
        inner += k.text(410, 125, 'lewy przedsionek', { anchor: 'middle', size: 11.5, weight: 700 });
        inner += k.text(230, 260, 'prawa komora', { anchor: 'middle', size: 11.5, weight: 700 });
        inner += k.text(410, 260, 'lewa komora', { anchor: 'middle', size: 11.5, weight: 700 });
        inner += k.text(410, 278, '(najgrubsza ściana)', { anchor: 'middle', size: 10.5 });
        inner += k.leader(200, 175, 110, 200, 1);
        inner += k.leader(450, 175, 540, 200, 2);
        inner += k.line(320, 180, 320, 330, { strokeWidth: 3, stroke: '#3a4a43' });
        inner += k.leader(320, 330, 320, 352, 3);
        inner += k.multilineText(30, 385, ['1 — zastawka trójdzielna   2 — zastawka dwudzielna (mitralna)', '3 — przegroda międzykomorowa (oddziela krew odtlenowaną od utlenowanej)'], { size: 11.5, lineHeight: 17 });
        inner += k.text(w / 2, 50, 'Niebieski — krew odtlenowana, czerwony — krew utlenowana', { anchor: 'middle', size: 11, fill: '#5b6b64' });
        return k.svg(w, h, inner);
      },
      'd-t305-obiegi': function (k, s) {
        return s.tabela('Obiegi krwi u człowieka', ['', 'Obieg duży (ustrojowy)', 'Obieg mały (płucny)'], [
          ['Początek', 'lewa komora', 'prawa komora'],
          ['Naczynie wychodzące', 'aorta', 'pień płucny → tętnice płucne'],
          ['Gdzie wymiana gazów', 'naczynia włosowate narządów', 'naczynia włosowate pęcherzyków płucnych'],
          ['Co się dzieje z krwią', 'oddaje O₂, pobiera CO₂', 'pobiera O₂, oddaje CO₂'],
          ['Naczynia powrotne', 'żyła główna górna i dolna', 'żyły płucne'],
          ['Koniec', 'prawy przedsionek', 'lewy przedsionek'],
        ], { szerokosci: [150, 245, 245] });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Które elementy krwi biorą udział w krzepnięciu?', opcje: ['Erytrocyty', 'Leukocyty', 'Trombocyty (płytki krwi)', 'Limfocyty'], poprawna: 2, wyjasnienie: 'Płytki krwi uwalniają czynniki krzepnięcia i tworzą czop w miejscu uszkodzenia naczynia.' },
      { typ: 'truefalse', poziom: 'latwy', tresc: 'Dojrzałe erytrocyty człowieka nie mają jądra komórkowego.', poprawna: 0, wyjasnienie: 'Prawda — brak jądra zwiększa miejsce na hemoglobinę, a dwuwklęsły kształt zwiększa powierzchnię wymiany gazów.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Która zastawka oznaczona na schemacie serca leży między lewym przedsionkiem a lewą komorą?', diagramId: 'd-t305-serce', opcje: ['1 — trójdzielna', '2 — dwudzielna', '3 — przegroda', 'Półksiężycowata aorty'], poprawna: 1, wyjasnienie: 'Po lewej stronie serca jest zastawka dwudzielna (mitralna).', umiejetnosci: ['diagram'] },
      { typ: 'ordering', poziom: 'sredni', punkty: 2, tresc: 'Uporządkuj drogę krwi w obiegu małym (płucnym).', elementy: ['Prawa komora', 'Pień płucny i tętnice płucne', 'Naczynia włosowate płuc', 'Żyły płucne', 'Lewy przedsionek'], wyjasnienie: 'Obieg płucny zaczyna się w prawej komorze, a kończy w lewym przedsionku.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz naczynia, w których płynie krew UTLENOWANA.', opcje: ['Aorta', 'Tętnice płucne', 'Żyły płucne', 'Żyła główna dolna', 'Tętnice wieńcowe'], poprawna: [0, 2, 4], wyjasnienie: 'Krew utlenowana płynie w żyłach płucnych, aorcie i tętnicach ustrojowych (też wieńcowych). Tętnice płucne i żyły główne niosą krew odtlenowaną.', umiejetnosci: ['analiza'] },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj typ naczynia do cechy budowy.', dopasowanie: { lewa: ['Tętnica', 'Żyła', 'Naczynie włosowate'], prawa: ['Ściana z jednej warstwy komórek', 'Gruba, sprężysta ściana z mięśniami', 'Cienka ściana i zastawki'], pary: [1, 2, 0] }, wyjasnienie: 'Tętnice wytrzymują wysokie ciśnienie, żyły mają zastawki, a włosowate cienką ścianę umożliwiającą wymianę.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij opis krzepnięcia krwi.', tekstZLuka: 'Podczas krzepnięcia rozpuszczalny {{luka1}} przekształca się w nierozpuszczalną {{luka2}}, która tworzy sieć zatrzymującą krwinki.', odpowiedziLuk: { luka1: ['fibrynogen'], luka2: ['fibrynę'] }, wyjasnienie: 'Fibrynogen (białko osocza) → fibryna; proces wymaga m.in. jonów wapnia i witaminy K.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Dlaczego ściana lewej komory jest grubsza niż ściana prawej?', opcje: ['Bo lewa komora przyjmuje więcej krwi', 'Bo lewa komora tłoczy krew do całego ciała i musi wytworzyć wyższe ciśnienie', 'Bo w lewej komorze płynie krew odtlenowana', 'Bo lewa komora nie ma zastawek'], poprawna: 1, wyjasnienie: 'Obieg duży stawia znacznie większy opór niż obieg płucny, dlatego lewa komora ma silniejsze mięśnie.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'table', poziom: 'trudny', punkty: 2, tresc: 'Na podstawie wyników morfologii krwi wskaż, czy u pacjenta można podejrzewać niedokrwistość.', tabela: { tytul: 'Wyniki badania krwi pacjenta', kolumny: ['Parametr', 'Wynik', 'Norma'], wiersze: [['Erytrocyty', '3,4 mln/mm³', '4,2–5,4 mln/mm³'], ['Hemoglobina', '9,8 g/dl', '12–16 g/dl'], ['Leukocyty', '6 tys./mm³', '4–10 tys./mm³'], ['Płytki krwi', '250 tys./mm³', '150–400 tys./mm³']] }, opcje: ['Tak — liczba erytrocytów i stężenie hemoglobiny są poniżej normy', 'Nie — wszystkie wyniki są w normie', 'Tak — liczba leukocytów jest zbyt wysoka', 'Nie można tego ocenić'], poprawna: 0, wyjasnienie: 'Obniżone erytrocyty i hemoglobina wskazują na niedokrwistość (anemię); leukocyty i płytki są w normie.', umiejetnosci: ['tabela', 'analiza'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Zawał serca jest najczęściej skutkiem:', opcje: ['zatkania naczynia wieńcowego i niedotlenienia fragmentu mięśnia sercowego', 'uszkodzenia zastawki trójdzielnej', 'zbyt dużej liczby erytrocytów', 'zakażenia wirusem grypy'], poprawna: 0, wyjasnienie: 'Zawał to martwica części mięśnia sercowego spowodowana niedokrwieniem — zwykle na skutek miażdżycy i zakrzepu w tętnicy wieńcowej.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Wyjaśnij, w jaki sposób zastawki w żyłach kończyn dolnych i praca mięśni nóg ułatwiają powrót krwi do serca.', odpowiedzWzorcowa: 'W żyłach nóg krew płynie pod małym ciśnieniem i pod górę, wbrew grawitacji. Kurczące się mięśnie nóg uciskają żyły i przesuwają krew. Zastawki żylne otwierają się tylko w kierunku serca, więc krew nie może się cofać — dzięki temu każdy skurcz mięśni przepycha krew w stronę serca.', kryteria: ['Wskazano rolę mięśni: skurcz uciska żyły i przepycha krew', 'Wskazano rolę zastawek: zapobiegają cofaniu się krwi (przepływ tylko w stronę serca)'], wyjasnienie: 'To tzw. pompa mięśniowa. Długie stanie bez ruchu utrudnia powrót krwi (obrzęki, żylaki).', umiejetnosci: ['budowa-funkcja', 'przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Która funkcja NIE jest funkcją układu limfatycznego?', opcje: ['Odprowadzanie nadmiaru płynu tkankowego do krwi', 'Transport produktów trawienia tłuszczów', 'Udział w odporności (węzły chłonne)', 'Wymiana gazowa w płucach'], poprawna: 3, wyjasnienie: 'Wymiana gazowa zachodzi w układzie oddechowym (pęcherzyki płucne i naczynia włosowate krwionośne).' },
      { typ: 'chart', poziom: 'trudny', punkty: 1, tresc: 'Wykres przedstawia tętno ucznia. W którym momencie uczeń najprawdopodobniej wykonywał najintensywniejszy wysiłek?', wykres: { typ: 'slupkowy', tytul: 'Tętno ucznia', jednostka: 'uderzeń/min', dane: [{ etykieta: 'spoczynek', wartosc: 72 }, { etykieta: 'marsz', wartosc: 95 }, { etykieta: 'bieg', wartosc: 160 }, { etykieta: '5 min po biegu', wartosc: 100 }] }, opcje: ['Spoczynek', 'Marsz', 'Bieg', '5 min po biegu'], poprawna: 2, wyjasnienie: 'Najwyższe tętno (160/min) — podczas biegu serce pracuje szybciej, by dostarczyć więcej tlenu mięśniom.', umiejetnosci: ['wykres'] },
    ],
    fiszki: [
      ['Skład krwi', 'Osocze (~55%) + elementy morfotyczne (~45%): erytrocyty, leukocyty, trombocyty.'],
      ['Erytrocyty', 'Bez jądra, dwuwklęsłe, z hemoglobiną — transport tlenu.'],
      ['Leukocyty', 'Z jądrem; obrona organizmu (fagocytoza, przeciwciała).'],
      ['Trombocyty', 'Płytki krwi — fragmenty komórek; krzepnięcie krwi.'],
      ['Krzepnięcie krwi', 'Płytki + Ca²⁺ + wit. K → fibrynogen zamienia się w fibrynę → skrzep.'],
      ['Zastawka trójdzielna', 'Między prawym przedsionkiem a prawą komorą.'],
      ['Zastawka dwudzielna (mitralna)', 'Między lewym przedsionkiem a lewą komorą.'],
      ['Obieg duży', 'Lewa komora → aorta → narządy → żyły główne → prawy przedsionek.'],
      ['Obieg mały', 'Prawa komora → tętnice płucne → płuca → żyły płucne → lewy przedsionek.'],
      ['Tętnica — definicja', 'Naczynie prowadzące krew Z serca (niezależnie od utlenowania).'],
      ['Naczynia wieńcowe', 'Naczynia odżywiające mięsień sercowy.'],
      ['Narządy układu limfatycznego', 'Węzły chłonne, śledziona, grasica, migdałki.'],
      ['Miażdżyca', 'Odkładanie złogów (cholesterol) w ścianach tętnic, zwężenie ich światła.'],
    ],
  });
})();
