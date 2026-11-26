(function () {
  'use strict';
  window.App.content.temat('t702', 'd7', {
    lekcja: {
      tytul: 'Transport substancji przez błony',
      wprowadzenie:
        'Błona komórkowa jest półprzepuszczalna (wybiórczo przepuszczalna): jedne substancje przechodzą przez nią swobodnie, inne tylko z pomocą białek, a jeszcze inne wcale. Zbudowana jest z dwuwarstwy fosfolipidów, w którą wbudowane są białka (model płynnej mozaiki). Sposób transportu zależy od wielkości cząsteczki, jej ładunku i od tego, czy substancja przemieszcza się zgodnie z gradientem stężeń, czy wbrew niemu.',
      sekcje: [
        {
          naglowek: 'Transport bierny — bez nakładu energii',
          diagramId: 'd-t702-rodzaje',
          akapity: [
            'Transport bierny zachodzi zgodnie z gradientem stężeń — od stężenia wyższego do niższego — i nie wymaga energii z ATP. Dyfuzja prosta: małe cząsteczki niepolarne (O₂, CO₂) i substancje rozpuszczalne w tłuszczach przenikają bezpośrednio przez dwuwarstwę lipidową. Przykład: wymiana gazowa w pęcherzykach płucnych.',
            'Dyfuzja wspomagana (ułatwiona): cząsteczki polarne lub naładowane (jony, glukoza, aminokwasy) przechodzą przez błonę z pomocą białek — kanałów białkowych (np. kanały jonowe, akwaporyny dla wody) lub białek nośnikowych (przenośników). Też zachodzi zgodnie z gradientem stężeń i bez ATP, ale jej szybkość jest ograniczona liczbą białek transportujących.',
            'Osmoza to dyfuzja wody przez błonę półprzepuszczalną z roztworu o mniejszym stężeniu substancji rozpuszczonych (hipotonicznego) do roztworu o większym stężeniu (hipertonicznego). Erytrocyt w wodzie destylowanej pęcznieje i pęka (hemoliza), a w stężonym roztworze soli kurczy się. Komórka roślinna w roztworze hipertonicznym ulega plazmolizie (protoplast odstaje od ściany komórkowej).',
          ],
        },
        {
          naglowek: 'Transport aktywny — z nakładem energii',
          akapity: [
            'Transport aktywny przenosi substancje WBREW gradientowi stężeń — od stężenia niższego do wyższego — przy udziale białek nośnikowych (pomp) i z wykorzystaniem energii z ATP. Przykład: pompa sodowo-potasowa w błonach komórek nerwowych wypompowuje jony Na⁺ z komórki i wpompowuje K⁺ do komórki; dzięki temu utrzymuje się różnica stężeń niezbędna do przewodzenia impulsów. Inne przykłady: pobieranie jonów soli mineralnych przez komórki włośnikowe korzenia, wchłanianie glukozy w jelicie, wchłanianie zwrotne w kanalikach nerkowych.',
          ],
        },
        {
          naglowek: 'Endocytoza i egzocytoza',
          diagramId: 'd-t702-endo',
          akapity: [
            'Duże cząsteczki i cząstki (białka, bakterie) nie przechodzą przez białka transportowe — są przenoszone w pęcherzykach błonowych, co wymaga energii. Endocytoza to pobieranie substancji do komórki: błona otacza substancję, wpukla się i odrywa jako pęcherzyk. Fagocytoza („jedzenie komórkowe”) — pobieranie dużych cząstek, np. bakterii przez makrofagi, pokarmu przez pantofelka. Pinocytoza („picie komórkowe”) — pobieranie kropelek płynu z rozpuszczonymi substancjami.',
            'Egzocytoza to wydzielanie substancji na zewnątrz: pęcherzyk (np. z aparatu Golgiego) zlewa się z błoną komórkową i uwalnia zawartość. Tak wydzielane są enzymy trawienne, hormony (np. insulina), neuroprzekaźniki w synapsach, śluz.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Gradient stężeń', definicja: 'Różnica stężeń substancji między dwoma obszarami (np. po obu stronach błony).' },
        { termin: 'Dyfuzja prosta', definicja: 'Bierne przenikanie małych, niepolarnych cząsteczek przez dwuwarstwę lipidową zgodnie z gradientem stężeń.' },
        { termin: 'Dyfuzja wspomagana', definicja: 'Bierny transport zgodnie z gradientem stężeń, z udziałem białek kanałowych lub nośnikowych, bez ATP.' },
        { termin: 'Transport aktywny', definicja: 'Transport wbrew gradientowi stężeń z udziałem białek nośnikowych (pomp) i energii z ATP.' },
        { termin: 'Osmoza', definicja: 'Dyfuzja wody przez błonę półprzepuszczalną z roztworu hipotonicznego do hipertonicznego.' },
        { termin: 'Endocytoza', definicja: 'Pobieranie substancji do komórki w pęcherzykach powstałych z błony (fagocytoza, pinocytoza).' },
        { termin: 'Egzocytoza', definicja: 'Wydzielanie substancji z komórki przez zlanie się pęcherzyka z błoną komórkową.' },
      ],
      zapamietajRoznice: [
        { a: 'Dyfuzja wspomagana', b: 'Transport aktywny', roznica: 'Obie wymagają białek błonowych. Dyfuzja wspomagana — zgodnie z gradientem, bez ATP. Transport aktywny — wbrew gradientowi, z ATP.' },
        { a: 'Fagocytoza', b: 'Pinocytoza', roznica: 'Fagocytoza — pobieranie dużych cząstek stałych (bakterie, pokarm). Pinocytoza — pobieranie kropelek płynu.' },
      ],
      uwazajNa: [
        'Woda przechodzi przez błonę głównie przez akwaporyny (dyfuzja wspomagana), choć w małym stopniu także przez dwuwarstwę.',
        'Endocytoza i egzocytoza wymagają energii, choć nie są „pompami” — to też transport aktywny w szerokim sensie.',
        'W osmozie woda płynie DO roztworu o WIĘKSZYM stężeniu substancji rozpuszczonych.',
      ],
      musiszWiedziec: [
        'Bierny (bez ATP, zgodnie z gradientem): dyfuzja prosta, dyfuzja wspomagana, osmoza. Aktywny (ATP, wbrew gradientowi): pompy białkowe; pęcherzykowy: endo- i egzocytoza.',
        'Pompa sodowo-potasowa: Na⁺ na zewnątrz, K⁺ do wnętrza komórki, zużywa ATP.',
      ],
    },
    diagramy: {
      'd-t702-rodzaje': function (k, s) {
        return s.tabela('Rodzaje transportu przez błonę komórkową', ['Rodzaj', 'Kierunek względem gradientu', 'Białka', 'ATP', 'Przykłady'], [
          ['Dyfuzja prosta', 'zgodnie', 'nie', 'nie', 'O₂, CO₂'],
          ['Dyfuzja wspomagana', 'zgodnie', 'kanały lub nośniki', 'nie', 'glukoza do erytrocytu, jony, woda (akwaporyny)'],
          ['Osmoza', 'woda: do roztworu hipertonicznego', 'akwaporyny (częściowo)', 'nie', 'pobieranie wody przez korzeń'],
          ['Transport aktywny', 'wbrew', 'pompy (nośniki)', 'tak', 'pompa Na⁺/K⁺, pobieranie jonów przez korzeń'],
          ['Endocytoza / egzocytoza', '—', 'pęcherzyki błonowe', 'tak', 'fagocytoza bakterii, wydzielanie hormonów'],
        ], { szerokosci: [140, 140, 120, 50, 190] });
      },
      'd-t702-endo': function (k, s) {
        return s.przeplyw('Endocytoza (fagocytoza) i egzocytoza', [
          ['Błona otacza cząstkę', 'np. bakterię'],
          ['Wpuklenie błony', ''],
          ['Pęcherzyk wewnątrz komórki', 'łączy się z lizosomem — trawienie'],
          ['Pęcherzyk z wydzieliną', 'np. z aparatu Golgiego'],
          ['Zlanie z błoną komórkową', ''],
          ['Uwolnienie zawartości na zewnątrz', 'egzocytoza'],
        ], { naKolumny: 3, dol: 'Górny rząd — endocytoza, dolny — egzocytoza. Oba procesy wymagają energii.' });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Który rodzaj transportu wymaga energii z ATP?', opcje: ['Dyfuzja prosta', 'Dyfuzja wspomagana', 'Transport aktywny', 'Osmoza'], poprawna: 2, wyjasnienie: 'Transport aktywny przenosi substancje wbrew gradientowi stężeń i zużywa ATP.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie tabeli wskaż cechę wspólną dyfuzji wspomaganej i transportu aktywnego.', diagramId: 'd-t702-rodzaje', opcje: ['Oba zachodzą wbrew gradientowi', 'Oba wymagają ATP', 'Oba wymagają udziału białek błonowych', 'Oba dotyczą tylko O₂ i CO₂'], poprawna: 2, wyjasnienie: 'Oba korzystają z białek (kanałów/nośników), ale tylko transport aktywny wymaga ATP i zachodzi wbrew gradientowi.', umiejetnosci: ['diagram'] },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj przykład do rodzaju transportu.', dopasowanie: { lewa: ['Przenikanie O₂ z pęcherzyka płucnego do krwi', 'Wypompowywanie Na⁺ z neuronu', 'Pochłanianie bakterii przez makrofaga', 'Wydzielanie insuliny przez komórki trzustki'], prawa: ['Egzocytoza', 'Fagocytoza', 'Dyfuzja prosta', 'Transport aktywny'], pary: [2, 3, 1, 0] }, wyjasnienie: 'O₂ — dyfuzja prosta; Na⁺ — pompa (transport aktywny); bakteria — fagocytoza; insulina — egzocytoza.' },
      { typ: 'single', poziom: 'sredni', tresc: 'Co stanie się z erytrocytem umieszczonym w wodzie destylowanej?', opcje: ['Skurczy się', 'Napęcznieje i pęknie', 'Nie zmieni się', 'Ulegnie plazmolizie'], poprawna: 1, wyjasnienie: 'Woda destylowana jest hipotoniczna względem wnętrza erytrocytu — woda napływa przez osmozę, komórka pęka (hemoliza). Plazmoliza dotyczy komórek roślinnych.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Dyfuzja wspomagana zachodzi wbrew gradientowi stężeń.', poprawna: 1, wyjasnienie: 'Fałsz — dyfuzja wspomagana jest transportem biernym, zgodnym z gradientem stężeń; białka jedynie ją umożliwiają.' },
      { typ: 'chart', poziom: 'trudny', punkty: 2, tresc: 'Wykres przedstawia szybkość pobierania jonów potasu przez korzenie w zależności od zawartości tlenu w podłożu. Jaki wniosek można wyciągnąć?', wykres: { typ: 'slupkowy', tytul: 'Pobieranie K⁺ przez korzenie', jednostka: 'jednostki umowne', dane: [{ etykieta: '0% O₂', wartosc: 5 }, { etykieta: '5% O₂', wartosc: 35 }, { etykieta: '10% O₂', wartosc: 60 }, { etykieta: '21% O₂', wartosc: 80 }] }, opcje: ['Jony potasu są pobierane przez dyfuzję prostą', 'Pobieranie jonów zależy od oddychania tlenowego, więc jest to transport aktywny wymagający ATP', 'Tlen hamuje pobieranie jonów', 'Pobieranie jonów nie zależy od tlenu'], poprawna: 1, wyjasnienie: 'Im więcej tlenu, tym intensywniejsze oddychanie komórkowe i więcej ATP — a więc szybszy transport aktywny jonów.', umiejetnosci: ['wykres', 'przyczynowo-skutkowe'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Pobieranie przez komórkę kropelek płynu to {{luka1}}, a pobieranie dużych cząstek stałych to {{luka2}}.', odpowiedziLuk: { luka1: ['pinocytoza'], luka2: ['fagocytoza'] }, wyjasnienie: 'Pinocytoza — „picie”, fagocytoza — „jedzenie” komórkowe.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz rodzaje transportu biernego.', opcje: ['Dyfuzja prosta', 'Osmoza', 'Pompa sodowo-potasowa', 'Dyfuzja wspomagana', 'Egzocytoza'], poprawna: [0, 1, 3], wyjasnienie: 'Pompa Na⁺/K⁺ i egzocytoza wymagają energii.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Zaplanuj doświadczenie wykazujące, że w roztworze soli kuchennej komórki roślinne tracą wodę. Podaj materiał, próbę kontrolną i oczekiwany wynik obserwowany pod mikroskopem.', odpowiedzWzorcowa: 'Materiał: skórka z czerwonej cebuli (lub liść moczarki). Próba badawcza: preparat w stężonym roztworze NaCl (np. 10%). Próba kontrolna: identyczny preparat w wodzie. Obserwacja pod mikroskopem po kilku minutach: w roztworze soli protoplast (barwna wakuola) kurczy się i odstaje od ściany komórkowej — plazmoliza; w wodzie komórki pozostają jędrne. Po przeniesieniu do wody można zaobserwować deplazmolizę.', kryteria: ['Podano odpowiedni materiał oraz próbę badawczą (roztwór soli) i kontrolną (woda)', 'Podano oczekiwany wynik: plazmoliza w roztworze soli, brak zmian w wodzie'], wyjasnienie: 'Klasyczne doświadczenie na osmozę.', umiejetnosci: ['doswiadczenie'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Dlaczego tlen i dwutlenek węgla mogą przechodzić przez błonę bez udziału białek?', opcje: ['Bo są dużymi cząsteczkami', 'Bo są małymi, niepolarnymi cząsteczkami rozpuszczalnymi w lipidach', 'Bo mają ładunek elektryczny', 'Bo przechodzą tylko przez endocytozę'], poprawna: 1, wyjasnienie: 'Małe cząsteczki niepolarne swobodnie przenikają przez hydrofobowe wnętrze dwuwarstwy lipidowej.' },
    ],
    fiszki: [
      ['Model płynnej mozaiki', 'Błona = dwuwarstwa fosfolipidów z wbudowanymi białkami.'],
      ['Dyfuzja prosta', 'Bez białek i ATP, zgodnie z gradientem (O₂, CO₂).'],
      ['Dyfuzja wspomagana', 'Przez kanały/nośniki, zgodnie z gradientem, bez ATP (glukoza, jony, woda).'],
      ['Transport aktywny', 'Wbrew gradientowi, pompy białkowe, ATP.'],
      ['Pompa sodowo-potasowa', 'Na⁺ na zewnątrz, K⁺ do środka; zużywa ATP.'],
      ['Osmoza', 'Dyfuzja wody z roztworu hipotonicznego do hipertonicznego.'],
      ['Hemoliza', 'Pęknięcie erytrocytu w roztworze hipotonicznym.'],
      ['Plazmoliza', 'Odstawanie protoplastu od ściany w roztworze hipertonicznym (komórka roślinna).'],
      ['Fagocytoza', 'Pobieranie dużych cząstek (np. bakterii) w pęcherzykach.'],
      ['Pinocytoza', 'Pobieranie kropelek płynu.'],
      ['Egzocytoza', 'Wydzielanie przez zlanie pęcherzyka z błoną (hormony, enzymy, neuroprzekaźniki).'],
      ['Akwaporyny', 'Białkowe kanały wodne w błonie.'],
    ],
  });
})();
