(function () {
  'use strict';
  window.App.content.temat('t301', 'd3', {
    lekcja: {
      tytul: 'Hierarchiczna budowa organizmu człowieka',
      wprowadzenie:
        'Organizm człowieka jest zbudowany hierarchicznie: z prostszych elementów powstają coraz bardziej złożone struktury. Każdy wyższy poziom ma nowe właściwości, których nie mają poziomy niższe — pojedyncza komórka mięśniowa się kurczy, ale dopiero mięsień połączony ze szkieletem umożliwia ruch. Ten temat jest wymieniony w regulaminie lubelskim jako treść poszerzona na etapie wojewódzkim.',
      sekcje: [
        {
          naglowek: 'Poziomy organizacji: od komórki do organizmu',
          diagramId: 'd-t301-poziomy',
          akapity: [
            'Najmniejszą jednostką zdolną do samodzielnego życia jest komórka. Komórki o podobnej budowie i wspólnym pochodzeniu, pełniące te same funkcje, tworzą tkankę (np. tkanka nabłonkowa, łączna, mięśniowa, nerwowa).',
            'Różne tkanki współpracujące ze sobą tworzą narząd, np. żołądek zbudowany jest z nabłonka, tkanki mięśniowej gładkiej, tkanki łącznej i nerwowej. Narządy współdziałające w realizacji wspólnej funkcji tworzą układ narządów (np. układ pokarmowy). Wszystkie układy razem tworzą organizm.',
            'Poniżej poziomu komórki wyróżnia się jeszcze poziom chemiczny (atomy, cząsteczki, makrocząsteczki — białka, kwasy nukleinowe) oraz poziom organelli.',
          ],
        },
        {
          naglowek: 'Tkanki budujące narządy człowieka',
          akapity: [
            'Tkanka nabłonkowa pokrywa powierzchnię ciała i wyściela narządy wewnętrzne — chroni, wchłania, wydziela (nabłonek gruczołowy). Tkanka łączna (kostna, chrzęstna, tłuszczowa, krew, tkanka łączna właściwa) łączy i podpiera inne tkanki, transportuje substancje, magazynuje tłuszcz.',
            'Tkanka mięśniowa (szkieletowa poprzecznie prążkowana, sercowa, gładka) odpowiada za ruch, a tkanka nerwowa odbiera bodźce, przewodzi impulsy i koordynuje pracę organizmu.',
          ],
        },
        {
          naglowek: 'Układy narządów i ich współpraca',
          diagramId: 'd-t301-uklady',
          akapity: [
            'W organizmie człowieka wyróżniamy m.in.: powłokę wspólną (skóra), układ ruchu (szkielet i mięśnie), układ pokarmowy, oddechowy, krwionośny, limfatyczny, odpornościowy, moczowy, nerwowy, dokrewny i rozrodczy oraz narządy zmysłów (omawiane zwykle razem z układem nerwowym).',
            'Układy nie działają w izolacji. Przykład: tlen pobrany przez układ oddechowy jest rozprowadzany przez układ krwionośny do komórek mięśni, a mięśnie mogą wykonać ruch dopiero na sygnał układu nerwowego. Ta współpraca pozwala utrzymać homeostazę — stałość środowiska wewnętrznego.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Tkanka', definicja: 'Zespół komórek o podobnej budowie, wspólnym pochodzeniu i tych samych funkcjach, wraz z substancją międzykomórkową.' },
        { termin: 'Narząd', definicja: 'Część organizmu zbudowana z kilku rodzajów tkanek, mająca określony kształt i pełniąca określone funkcje (np. serce, żołądek, płuco).' },
        { termin: 'Układ narządów', definicja: 'Zespół narządów współdziałających w realizacji wspólnej funkcji życiowej (np. układ pokarmowy).' },
        { termin: 'Organizm', definicja: 'Najwyższy poziom organizacji osobnika — wszystkie układy narządów współpracujące jako jedna całość.' },
        { termin: 'Homeostaza', definicja: 'Utrzymywanie względnie stałych warunków środowiska wewnętrznego organizmu dzięki współpracy układów.' },
      ],
      zapamietajRoznice: [
        { a: 'Tkanka', b: 'Narząd', roznica: 'Tkanka to zespół podobnych komórek (jeden rodzaj). Narząd jest zbudowany z kilku różnych tkanek i ma określony kształt i funkcję.' },
        { a: 'Narząd', b: 'Układ narządów', roznica: 'Narząd to pojedyncza struktura (np. żołądek), układ to zespół wielu narządów współpracujących dla jednej funkcji (np. cały układ pokarmowy).' },
      ],
      uwazajNa: [
        'Krew jest tkanką (łączną płynną), a nie narządem ani układem — to częsty błąd w zadaniach na porządkowanie poziomów organizacji.',
        'Kolejność poziomów: komórka → tkanka → narząd → układ narządów → organizm. Nie myl jej z poziomami ekologicznymi (osobnik → populacja → biocenoza → ekosystem).',
      ],
      musiszWiedziec: [
        'Każdy wyższy poziom organizacji ma właściwości, których nie ma żaden z poziomów niższych.',
        'Narządy są zbudowane z różnych tkanek; jeden narząd może należeć funkcjonalnie do dwóch układów (np. trzustka — pokarmowy i dokrewny).',
      ],
    },
    diagramy: {
      'd-t301-poziomy': function (k, s) {
        return s.przeplyw('Hierarchiczna budowa organizmu człowieka', [
          ['Komórka', 'np. komórka mięśnia gładkiego'],
          ['Tkanka', 'np. tkanka mięśniowa gładka'],
          ['Narząd', 'np. żołądek'],
          ['Układ narządów', 'np. układ pokarmowy'],
          ['Organizm', 'człowiek'],
        ], { naKolumny: 5, dol: 'Każdy kolejny poziom jest bardziej złożony i ma nowe właściwości.' });
      },
      'd-t301-uklady': function (k, s) {
        return s.karty('Układy narządów człowieka i ich główne funkcje', [
          ['Skóra (powłoka wspólna)', 'ochrona, termoregulacja, odbiór bodźców'],
          ['Układ ruchu', 'podpora ciała, ruch, ochrona narządów'],
          ['Układ pokarmowy', 'trawienie pokarmu i wchłanianie składników'],
          ['Układ oddechowy', 'wymiana gazowa: pobieranie O₂, usuwanie CO₂'],
          ['Układ krwionośny i limfatyczny', 'transport substancji, udział w odporności'],
          ['Układ moczowy', 'wydalanie zbędnych produktów przemiany materii'],
          ['Układ nerwowy i narządy zmysłów', 'odbiór bodźców, koordynacja pracy organizmu'],
          ['Układ dokrewny', 'regulacja hormonalna'],
          ['Układ rozrodczy', 'wytwarzanie gamet, rozmnażanie'],
          ['Układ odpornościowy', 'obrona przed patogenami'],
        ], { kolumny: 2 });
      },
    },
    pytania: [
      { typ: 'ordering', poziom: 'latwy', punkty: 1, tresc: 'Uporządkuj poziomy organizacji organizmu człowieka od najprostszego do najbardziej złożonego.', elementy: ['Komórka', 'Tkanka', 'Narząd', 'Układ narządów', 'Organizm'], wyjasnienie: 'Komórki tworzą tkanki, tkanki — narządy, narządy — układy narządów, a układy — organizm.' },
      { typ: 'single', poziom: 'latwy', tresc: 'Który przykład jest narządem?', opcje: ['Krew', 'Nabłonek wielowarstwowy płaski', 'Żołądek', 'Neuron'], poprawna: 2, wyjasnienie: 'Żołądek jest narządem zbudowanym z kilku tkanek. Krew i nabłonek to tkanki, a neuron to komórka.' },
      { typ: 'truefalse', poziom: 'latwy', tresc: 'Krew jest tkanką łączną płynną.', poprawna: 0, wyjasnienie: 'Prawda — krew zalicza się do tkanek łącznych; ma płynną substancję międzykomórkową (osocze).' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj przykład do poziomu organizacji.', dopasowanie: { lewa: ['Erytrocyt', 'Tkanka chrzęstna', 'Serce', 'Układ oddechowy'], prawa: ['Narząd', 'Komórka', 'Układ narządów', 'Tkanka'], pary: [1, 3, 0, 2] }, wyjasnienie: 'Erytrocyt to komórka, chrząstka to tkanka, serce to narząd, a układ oddechowy to układ narządów.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz wszystkie tkanki, które budują ścianę żołądka.', opcje: ['Nabłonek', 'Tkanka mięśniowa gładka', 'Tkanka mięśniowa poprzecznie prążkowana szkieletowa', 'Tkanka łączna', 'Tkanka nerwowa'], poprawna: [0, 1, 3, 4], wyjasnienie: 'Ściana żołądka zawiera nabłonek (śluzówka), mięśnie gładkie, tkankę łączną i włókna/komórki nerwowe. Mięśni szkieletowych w ścianie żołądka nie ma.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Który narząd należy jednocześnie do dwóch układów: pokarmowego i dokrewnego?', opcje: ['Wątroba', 'Trzustka', 'Śledziona', 'Nerka'], poprawna: 1, wyjasnienie: 'Trzustka wydziela sok trzustkowy (układ pokarmowy) oraz hormony insulinę i glukagon (układ dokrewny).' },
      { typ: 'gapfill', poziom: 'latwy', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Zespół komórek o podobnej budowie i funkcji to {{luka1}}, a zespół narządów współpracujących dla jednej funkcji to {{luka2}} narządów.', odpowiedziLuk: { luka1: ['tkanka'], luka2: ['układ'] }, wyjasnienie: 'Tkanka — zespół podobnych komórek; układ narządów — zespół współpracujących narządów.' },
      { typ: 'diagram', poziom: 'latwy', tresc: 'Na schemacie przedstawiono poziomy organizacji. Który poziom jest bezpośrednio wyższy od tkanki?', diagramId: 'd-t301-poziomy', opcje: ['Komórka', 'Narząd', 'Układ narządów', 'Organizm'], poprawna: 1, wyjasnienie: 'Tkanki budują narządy.' },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Które stwierdzenie najlepiej opisuje zasadę hierarchicznej budowy organizmu?', opcje: ['Każdy poziom ma te same właściwości co poziom niższy, tylko w większej skali', 'Na każdym wyższym poziomie pojawiają się nowe właściwości, których nie mają poziomy niższe', 'Komórki mogą pełnić funkcje narządów bez tworzenia tkanek', 'Układy narządów działają całkowicie niezależnie od siebie'], poprawna: 1, wyjasnienie: 'To tzw. właściwości emergentne — np. dopiero serce jako narząd pompuje krew, czego nie potrafi pojedyncza komórka mięśnia sercowego.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Układy narządów człowieka działają niezależnie od siebie.', poprawna: 1, wyjasnienie: 'Fałsz — układy ściśle współpracują, np. oddechowy z krwionośnym przy transporcie tlenu, a nerwowy i dokrewny koordynują pracę pozostałych.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Na przykładzie wysiłku fizycznego (biegu) wyjaśnij, jak współpracują ze sobą układ oddechowy, krwionośny i ruchu. Podaj rolę każdego z nich.', odpowiedzWzorcowa: 'Podczas biegu mięśnie (układ ruchu) potrzebują więcej energii, więc zużywają więcej tlenu. Układ oddechowy pobiera tlen z powietrza i usuwa dwutlenek węgla — oddechy są szybsze i głębsze. Układ krwionośny transportuje tlen z płuc do pracujących mięśni, a CO₂ z mięśni do płuc — serce bije szybciej.', kryteria: ['Podano rolę układu ruchu (praca mięśni wymaga energii/tlenu) oraz rolę układu oddechowego (wymiana gazowa, częstsze oddechy)', 'Podano rolę układu krwionośnego (transport O₂ do mięśni i CO₂ do płuc, szybsza praca serca)'], wyjasnienie: 'Zadanie sprawdza rozumienie współpracy układów — kluczowe na etapie wojewódzkim.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Który zestaw zawiera wyłącznie tkanki łączne?', opcje: ['Krew, kość, chrząstka, tkanka tłuszczowa', 'Krew, nabłonek, kość, chrząstka', 'Mięsień gładki, kość, krew', 'Neuron, kość, tkanka tłuszczowa'], poprawna: 0, wyjasnienie: 'Krew, tkanka kostna, chrzęstna i tłuszczowa to tkanki łączne. Nabłonek, tkanka mięśniowa i nerwowa to inne grupy tkanek.' },
    ],
    fiszki: [
      ['Kolejność poziomów organizacji organizmu', 'Komórka → tkanka → narząd → układ narządów → organizm.'],
      ['Tkanka', 'Zespół komórek o podobnej budowie, pochodzeniu i funkcji (+ substancja międzykomórkowa).'],
      ['Narząd', 'Struktura zbudowana z kilku rodzajów tkanek, o określonym kształcie i funkcji.'],
      ['Układ narządów', 'Zespół narządów współpracujących przy wspólnej funkcji.'],
      ['4 główne grupy tkanek zwierzęcych', 'Nabłonkowa, łączna, mięśniowa, nerwowa.'],
      ['Narząd należący do układu pokarmowego i dokrewnego', 'Trzustka (sok trzustkowy + insulina i glukagon).'],
      ['Czy krew jest narządem?', 'Nie — krew to tkanka łączna płynna.'],
      ['Właściwości emergentne', 'Nowe cechy pojawiające się na wyższym poziomie organizacji, których nie mają poziomy niższe.'],
    ],
  });
})();
