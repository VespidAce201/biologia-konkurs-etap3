(function () {
  'use strict';
  window.App.content.temat('t708', 'd7', {
    lekcja: {
      tytul: 'Porosty — organizmy wskaźnikowe',
      wprowadzenie:
        'Porosty to organizmy złożone z dwóch partnerów żyjących w ścisłej symbiozie (mutualizmie): grzyba i glonu (zielenicy) lub sinicy. Dzięki temu połączeniu mogą zasiedlać miejsca niedostępne dla wielu innych organizmów — nagie skały, korę drzew, tundrę — a jednocześnie są bardzo wrażliwe na zanieczyszczenie powietrza, co czyni je doskonałymi organizmami wskaźnikowymi.',
      sekcje: [
        {
          naglowek: 'Budowa porostu i współpraca partnerów',
          akapity: [
            'Ciało porostu to plecha. Jej główną masę tworzą strzępki grzyba, a między nimi rozmieszczone są komórki glonu lub sinicy. Grzyb chroni partnera przed wysychaniem i silnym światłem, pobiera i magazynuje wodę oraz sole mineralne, umożliwia przyczepienie do podłoża. Glon lub sinica przeprowadza fotosyntezę i dostarcza grzybowi związków organicznych (cukrów). Sinice mogą dodatkowo wiązać azot atmosferyczny.',
            'Porosty rozmnażają się głównie wegetatywnie — przez fragmenty plechy lub specjalne twory (urwistki, wyrostki), zawierające oba komponenty.',
          ],
        },
        {
          naglowek: 'Formy plech porostów',
          diagramId: 'd-t708-formy',
          akapity: [
            'Porosty skorupiaste — plecha ściśle przylega do podłoża (skały, kory), tworząc cienką skorupkę; trudno ją oderwać. Są najbardziej odporne na zanieczyszczenia (np. misecznica). Porosty listkowate — plecha w postaci płatów przypominających listki, przyczepiona do podłoża w kilku miejscach (np. tarczownica, złotorost ścienny). Porosty krzaczkowate — plecha rozgałęziona, krzaczkowata, zwisająca lub wzniesiona, przyczepiona w jednym miejscu (np. brodaczka, chrobotek, płucnica islandzka). Są najbardziej wrażliwe na zanieczyszczenia.',
          ],
        },
        {
          naglowek: 'Porosty jako bioindykatory — skala porostowa',
          akapity: [
            'Porosty pobierają wodę i substancje mineralne całą powierzchnią plechy, bezpośrednio z opadów i powietrza, nie mają tkanek okrywających ani mechanizmów usuwania toksyn. Dlatego gromadzą zanieczyszczenia, szczególnie dwutlenek siarki (SO₂), który niszczy chlorofil glonu. Są też długowieczne i rosną bardzo wolno, więc ich obecność odzwierciedla stan powietrza w dłuższym okresie.',
            'Na tej podstawie opracowano skalę porostową: im czystsze powietrze, tym więcej gatunków porostów i tym więcej form wrażliwych. W centrach miast i okręgach przemysłowych często występuje „pustynia porostowa” (brak porostów) lub tylko porosty skorupiaste; dalej pojawiają się listkowate, a w czystym powietrzu (np. w lasach Roztocza, Puszczy Białowieskiej) — także krzaczkowate, np. brodaczki. Badanie porostów (lichenoindykacja) to tania metoda oceny jakości powietrza.',
          ],
        },
        {
          naglowek: 'Znaczenie porostów',
          akapity: [
            'Porosty są organizmami pionierskimi — jako pierwsze zasiedlają nagie skały, a wydzielane przez nie kwasy przyczyniają się do wietrzenia skał i powstawania gleby. Stanowią pokarm dla zwierząt (chrobotek reniferowy — pokarm reniferów w tundrze), dają schronienie bezkręgowcom. Człowiek wykorzystuje je do produkcji barwników (np. lakmus), w przemyśle perfumeryjnym i w medycynie (płucnica islandzka). Wiele gatunków porostów w Polsce jest objętych ochroną.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Porost', definicja: 'Organizm złożony z grzyba i glonu lub sinicy, żyjących w mutualistycznej symbiozie.' },
        { termin: 'Plecha', definicja: 'Ciało porostu (i glonów) nierozróżnicowane na korzeń, łodygę i liście.' },
        { termin: 'Organizm wskaźnikowy (bioindykator)', definicja: 'Organizm, którego obecność, brak lub stan informuje o warunkach środowiska.' },
        { termin: 'Skala porostowa', definicja: 'Metoda oceny czystości powietrza na podstawie występowania gatunków i form porostów.' },
        { termin: 'Pustynia porostowa', definicja: 'Obszar silnie zanieczyszczony (zwłaszcza SO₂), na którym nie występują porosty.' },
        { termin: 'Organizmy pionierskie', definicja: 'Organizmy jako pierwsze zasiedlające nowe, nieżyzne siedliska (np. nagie skały).' },
      ],
      zapamietajRoznice: [
        { a: 'Porosty skorupiaste', b: 'Porosty krzaczkowate', roznica: 'Skorupiaste — ściśle przylegają do podłoża, najbardziej odporne na zanieczyszczenia, występują nawet w miastach. Krzaczkowate — rozgałęzione, przyczepione w jednym miejscu, najbardziej wrażliwe, rosną tylko przy czystym powietrzu.' },
      ],
      uwazajNa: [
        'Porost to NIE jeden organizm, ale związek dwóch partnerów (grzyb + glon lub sinica).',
        'Duża liczba porostów krzaczkowatych świadczy o CZYSTYM powietrzu, a ich brak — o zanieczyszczeniu.',
        'Główną szkodliwą substancją dla porostów jest dwutlenek siarki (SO₂).',
      ],
      musiszWiedziec: [
        'Rola partnerów: grzyb — woda, sole, ochrona; glon/sinica — fotosynteza (cukry).',
        'Wrażliwość na zanieczyszczenia: krzaczkowate > listkowate > skorupiaste.',
      ],
    },
    diagramy: {
      'd-t708-formy': function (k, s) {
        return s.tabela('Formy plech porostów a czystość powietrza', ['Forma plechy', 'Budowa', 'Przykłady', 'Wrażliwość na SO₂'], [
          ['Skorupiasta', 'cienka skorupka ściśle zrośnięta z podłożem', 'misecznica', 'najmniejsza (rosną nawet w miastach)'],
          ['Listkowata', 'płaty podobne do listków, przyczepione w kilku miejscach', 'tarczownica, złotorost ścienny', 'średnia'],
          ['Krzaczkowata', 'rozgałęziona, przyczepiona w jednym miejscu', 'brodaczka, chrobotek, płucnica', 'największa (tylko czyste powietrze)'],
        ], { szerokosci: [120, 210, 150, 160] });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Z jakich partnerów zbudowany jest porost?', opcje: ['Z grzyba i glonu lub sinicy', 'Z dwóch gatunków roślin', 'Z bakterii i wirusa', 'Z mchu i paproci'], poprawna: 0, wyjasnienie: 'Porost to symbioza grzyba i fotosyntetyzującego partnera (zielenicy lub sinicy).' },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj partnera porostu do jego funkcji.', dopasowanie: { lewa: ['Grzyb', 'Glon (zielenica)'], prawa: ['Fotosynteza — dostarczanie cukrów', 'Pobieranie wody i soli, ochrona przed wysychaniem'], pary: [1, 0] }, wyjasnienie: 'Grzyb — woda, sole, ochrona i przyczepienie; glon — fotosynteza.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie tabeli wskaż formę porostów najbardziej wrażliwą na zanieczyszczenie powietrza.', diagramId: 'd-t708-formy', opcje: ['Skorupiasta', 'Listkowata', 'Krzaczkowata', 'Wszystkie są tak samo wrażliwe'], poprawna: 2, wyjasnienie: 'Porosty krzaczkowate (np. brodaczka) rosną tylko w czystym powietrzu.', umiejetnosci: ['diagram'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Która substancja w powietrzu jest najgroźniejsza dla porostów?', opcje: ['Tlen', 'Dwutlenek siarki (SO₂)', 'Azot cząsteczkowy', 'Para wodna'], poprawna: 1, wyjasnienie: 'SO₂ niszczy chlorofil partnera fotosyntetyzującego.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Obecność licznych porostów krzaczkowatych na drzewach świadczy o czystym powietrzu.', poprawna: 0, wyjasnienie: 'Prawda — porosty krzaczkowate są najbardziej wrażliwe na zanieczyszczenia.' },
      { typ: 'table', poziom: 'trudny', punkty: 2, tresc: 'Uczniowie zbadali porosty na pniach drzew w czterech miejscach. W którym miejscu powietrze jest najczystsze?', tabela: { tytul: 'Wyniki obserwacji porostów', kolumny: ['Miejsce', 'Porosty skorupiaste', 'Porosty listkowate', 'Porosty krzaczkowate'], wiersze: [['A — centrum miasta', 'brak', 'brak', 'brak'], ['B — osiedle', 'liczne', 'nieliczne', 'brak'], ['C — park podmiejski', 'liczne', 'liczne', 'nieliczne'], ['D — las na Roztoczu', 'liczne', 'liczne', 'liczne (w tym brodaczki)']] }, opcje: ['A', 'B', 'C', 'D'], poprawna: 3, wyjasnienie: 'W miejscu D występują wszystkie formy, w tym najwrażliwsze krzaczkowate — najczystsze powietrze. W A jest „pustynia porostowa”.', umiejetnosci: ['tabela', 'analiza'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Obszar silnie zanieczyszczony, na którym nie rosną porosty, to {{luka1}} porostowa, a ocena jakości powietrza na podstawie porostów to {{luka2}}.', odpowiedziLuk: { luka1: ['pustynia'], luka2: ['lichenoindykacja', 'skala porostowa'] }, wyjasnienie: 'Pustynia porostowa; lichenoindykacja (skala porostowa).' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Wyjaśnij, dlaczego porosty są szczególnie wrażliwe na zanieczyszczenia powietrza. Podaj dwie cechy budowy lub fizjologii porostów.', odpowiedzWzorcowa: '1) Pobierają wodę i substancje mineralne całą powierzchnią plechy bezpośrednio z opadów i powietrza — razem z nimi wchłaniają zanieczyszczenia. 2) Nie mają tkanki okrywającej (np. skórki z kutykulą) ani mechanizmów usuwania toksyn, więc gromadzą szkodliwe substancje (np. SO₂, metale ciężkie), które niszczą chlorofil glonu. Dodatkowo rosną bardzo wolno i żyją długo, więc są narażone na zanieczyszczenia przez wiele lat.', kryteria: ['Podano cechę: pobieranie wody i substancji całą powierzchnią z powietrza/opadów', 'Podano cechę: brak ochrony (tkanki okrywającej) i gromadzenie toksyn / niszczenie chlorofilu przez SO₂'], wyjasnienie: 'Właśnie dlatego porosty są wymieniane w regulaminie jako organizmy wskaźnikowe.', umiejetnosci: ['budowa-funkcja', 'przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'sredni', tresc: 'Dlaczego porosty nazywa się organizmami pionierskimi?', opcje: ['Bo żyją najdłużej', 'Bo jako pierwsze zasiedlają nagie skały i przyczyniają się do tworzenia gleby', 'Bo są największymi organizmami', 'Bo wytwarzają nasiona'], poprawna: 1, wyjasnienie: 'Kwasy wydzielane przez porosty powodują wietrzenie skał; po nich mogą wkroczyć mchy i rośliny.' },
    ],
    fiszki: [
      ['Porost', 'Symbioza (mutualizm) grzyba i glonu lub sinicy.'],
      ['Rola grzyba w poroście', 'Pobieranie wody i soli, ochrona przed wysychaniem, przyczepienie.'],
      ['Rola glonu/sinicy w poroście', 'Fotosynteza — dostarcza cukrów.'],
      ['Formy plech', 'Skorupiaste, listkowate, krzaczkowate.'],
      ['Najbardziej wrażliwe porosty', 'Krzaczkowate (np. brodaczka).'],
      ['Najbardziej odporne porosty', 'Skorupiaste.'],
      ['Pustynia porostowa', 'Obszar bez porostów — silne zanieczyszczenie (SO₂).'],
      ['Lichenoindykacja', 'Ocena czystości powietrza na podstawie porostów (skala porostowa).'],
      ['Porosty jako pionierzy', 'Zasiedlają nagie skały, przyczyniają się do powstawania gleby.'],
    ],
  });
})();
