(function () {
  'use strict';
  window.App.content.temat('t502', 'd5', {
    lekcja: {
      tytul: 'Dobór naturalny i sztuczny',
      wprowadzenie:
        'Dobór to proces, w którym osobniki o określonych cechach mają większe szanse na przeżycie i wydanie potomstwa niż inne. W doborze naturalnym „selekcjonerem” jest środowisko, a w doborze sztucznym — człowiek. Oba mechanizmy zmieniają częstość alleli w populacji z pokolenia na pokolenie.',
      sekcje: [
        {
          naglowek: 'Założenia doboru naturalnego wg Darwina',
          diagramId: 'd-t502-dobor',
          akapity: [
            'Organizmy wydają więcej potomstwa, niż może przeżyć (nadprodukcja potomstwa), a zasoby środowiska są ograniczone — dochodzi do konkurencji, czyli „walki o byt”. Osobniki w populacji różnią się między sobą (zmienność), a część tych różnic jest dziedziczna.',
            'Przeżywają i rozmnażają się częściej te osobniki, które są lepiej przystosowane do warunków środowiska (przeżywają najlepiej przystosowani — dostosowanie). Przekazują one swoje korzystne cechy potomstwu. Po wielu pokoleniach cechy korzystne stają się w populacji coraz częstsze.',
          ],
        },
        {
          naglowek: 'Przykłady działania doboru naturalnego',
          akapity: [
            'Melanizm przemysłowy u krępaka nabrzozaka (ćmy): przed rewolucją przemysłową przeważały jasne ćmy, niewidoczne na jasnej, porośniętej porostami korze brzóz. Gdy sadza zabrudziła pnie, a porosty wyginęły, jasne ćmy stały się widoczne dla ptaków, a ciemne — lepiej ukryte. W ciągu kilkudziesięciu lat w okolicach przemysłowych zaczęły przeważać ciemne ćmy. Po ograniczeniu zanieczyszczeń proporcje znów się odwróciły.',
            'Oporność bakterii na antybiotyki: w populacji bakterii mogą być pojedyncze osobniki z mutacją dającą oporność. Antybiotyk zabija wrażliwe bakterie, a oporne przeżywają i się namnażają — powstaje populacja oporna. Dlatego nie należy nadużywać antybiotyków i trzeba przyjmować je zgodnie z zaleceniami lekarza. Podobnie powstaje oporność owadów na środki owadobójcze.',
            'Inne przykłady: zięby Darwina z Galapagos o dziobach dostosowanych do rodzaju pokarmu; sierpowatość krwinek a malaria — heterozygoty z allelem anemii sierpowatej są bardziej odporne na malarię, dlatego allel ten jest częsty w Afryce.',
          ],
        },
        {
          naglowek: 'Dobór sztuczny',
          akapity: [
            'W doborze sztucznym człowiek wybiera do rozmnażania osobniki o pożądanych cechach (np. dużej mleczności, smacznych owocach, określonym wyglądzie) i krzyżuje je przez wiele pokoleń. W ten sposób powstały wszystkie rasy zwierząt domowych (np. rasy psów od wilka, rasy bydła od tura) i odmiany roślin uprawnych (np. kapusta, brokuł, kalafior i kalarepa od kapusty dzikiej).',
            'Dobór sztuczny działa szybciej niż naturalny, ale utrwala cechy korzystne dla człowieka, a nie dla organizmu — wiele ras nie przeżyłoby w naturze (np. buldogi mają problemy z oddychaniem). Darwin traktował dobór sztuczny jako model pokazujący, jak dobór może zmieniać cechy organizmów.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Dobór naturalny', definicja: 'Proces, w którym osobniki lepiej przystosowane do środowiska częściej przeżywają i rozmnażają się, przekazując swoje cechy potomstwu.' },
        { termin: 'Dobór sztuczny', definicja: 'Wybieranie przez człowieka do rozrodu osobników o pożądanych cechach; prowadzi do powstania ras i odmian.' },
        { termin: 'Przystosowanie (adaptacja)', definicja: 'Cecha zwiększająca szanse przeżycia i rozrodu w danym środowisku.' },
        { termin: 'Melanizm przemysłowy', definicja: 'Wzrost częstości ciemnych form owadów (np. krępaka nabrzozaka) na terenach zanieczyszczonych sadzą.' },
        { termin: 'Rasa / odmiana', definicja: 'Grupa zwierząt (rasa) lub roślin (odmiana) w obrębie gatunku, o cechach utrwalonych przez dobór sztuczny.' },
      ],
      zapamietajRoznice: [
        { a: 'Dobór naturalny', b: 'Dobór sztuczny', roznica: 'Naturalny — czynnikiem selekcji jest środowisko, utrwala cechy korzystne dla organizmu, działa powoli. Sztuczny — selekcji dokonuje człowiek, utrwala cechy korzystne dla człowieka, działa szybciej.' },
      ],
      uwazajNa: [
        'Antybiotyk NIE wywołuje mutacji oporności — on tylko eliminuje bakterie wrażliwe, a oporne (mające mutację wcześniej) przeżywają.',
        'Ćmy nie „zmieniły koloru” — zmieniła się proporcja jasnych i ciemnych osobników w populacji.',
        '„Przeżywają najlepiej przystosowani”, a nie „najsilniejsi” — liczy się dopasowanie do warunków i liczba potomstwa.',
      ],
      musiszWiedziec: [
        'Dobór naturalny: nadprodukcja potomstwa + zmienność dziedziczna + walka o byt → przeżycie i rozród lepiej przystosowanych.',
        'Przykłady: melanizm przemysłowy, oporność bakterii na antybiotyki i owadów na pestycydy.',
      ],
    },
    diagramy: {
      'd-t502-dobor': function (k, s) {
        return s.przeplyw('Mechanizm doboru naturalnego', [
          ['Nadprodukcja potomstwa', 'rodzi się więcej osobników, niż może przeżyć'],
          ['Zmienność osobników', 'różnice dziedziczne (mutacje, rekombinacja)'],
          ['Walka o byt', 'konkurencja o ograniczone zasoby'],
          ['Przeżycie lepiej przystosowanych', 'częściej się rozmnażają'],
          ['Przekazanie cech potomstwu', 'rośnie częstość korzystnych alleli'],
          ['Zmiana populacji', 'po wielu pokoleniach'],
        ], { naKolumny: 3 });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Co jest czynnikiem selekcji w doborze naturalnym?', opcje: ['Człowiek', 'Środowisko', 'Przypadek', 'Wiek osobnika'], poprawna: 1, wyjasnienie: 'W doborze naturalnym o przetrwaniu decydują warunki środowiska; w sztucznym — człowiek.' },
      { typ: 'ordering', poziom: 'sredni', punkty: 2, tresc: 'Uporządkuj etapy powstawania populacji bakterii opornych na antybiotyk.', elementy: ['W populacji bakterii występują pojedyncze osobniki z mutacją dającą oporność', 'Pacjent przyjmuje antybiotyk', 'Bakterie wrażliwe giną, oporne przeżywają', 'Bakterie oporne namnażają się', 'Powstaje populacja oporna na antybiotyk'], wyjasnienie: 'Mutacja istnieje wcześniej; antybiotyk działa jak czynnik doboru.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Antybiotyk powoduje powstawanie u bakterii mutacji dających oporność.', poprawna: 1, wyjasnienie: 'Fałsz — mutacje powstają losowo; antybiotyk jedynie selekcjonuje bakterie, które już były oporne.' },
      { typ: 'chart', poziom: 'trudny', punkty: 2, tresc: 'Wykres przedstawia odsetek ciemnych krępaków nabrzozaków w okolicach przemysłowego miasta. Wybierz poprawne wyjaśnienie zmian.', wykres: { typ: 'liniowy', tytul: 'Odsetek ciemnych form krępaka nabrzozaka', jednostka: '%', dane: [{ etykieta: '1850', wartosc: 2 }, { etykieta: '1900', wartosc: 80 }, { etykieta: '1950', wartosc: 95 }, { etykieta: '1980', wartosc: 70 }, { etykieta: '2000', wartosc: 15 }] }, opcje: ['Ćmy celowo zmieniały barwę, by się ukryć', 'Zanieczyszczenie sadzą sprzyjało przeżyciu ciemnych ciem; po ograniczeniu zanieczyszczeń przewagę odzyskały jasne', 'Ciemne ćmy były zawsze liczniejsze', 'Zmiany wynikały z doboru sztucznego'], poprawna: 1, wyjasnienie: 'Na okopconych pniach ptaki łatwiej znajdowały jasne ćmy; po oczyszczeniu powietrza sytuacja się odwróciła — dobór naturalny.', umiejetnosci: ['wykres', 'przyczynowo-skutkowe'] },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz przykłady doboru sztucznego.', opcje: ['Wyhodowanie ras psów', 'Powstanie odmian kapusty (brokuł, kalafior, kalarepa)', 'Oporność owadów na środki owadobójcze', 'Selekcja krów o dużej mleczności', 'Melanizm przemysłowy'], poprawna: [0, 1, 3], wyjasnienie: 'Rasy psów, odmiany kapusty i krowy mleczne to efekt wyboru człowieka. Oporność owadów i melanizm to dobór naturalny (wywołany zmianą środowiska).' },
      { typ: 'single', poziom: 'sredni', tresc: 'Dlaczego nie należy przerywać kuracji antybiotykiem przed czasem?', opcje: ['Bo antybiotyk działa tylko ostatniego dnia', 'Bo mogą przeżyć bakterie najbardziej odporne, które namnożą się i dadzą populację trudniejszą do zwalczenia', 'Bo antybiotyk zamienia się w witaminę', 'Bo wirusy staną się bakteriami'], poprawna: 1, wyjasnienie: 'Przerwana kuracja sprzyja przeżyciu bakterii o częściowej oporności — działa jak dobór.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj gatunek dziki do udomowionej formy powstałej w wyniku doboru sztucznego.', dopasowanie: { lewa: ['Wilk', 'Tur', 'Dzik', 'Kapusta dzika'], prawa: ['Świnia domowa', 'Brokuł', 'Pies', 'Bydło domowe'], pary: [2, 3, 0, 1] }, wyjasnienie: 'Pies od wilka, bydło od tura, świnia od dzika, brokuł od kapusty dzikiej.' },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'W doborze naturalnym przeżywają osobniki najlepiej {{luka1}} do warunków środowiska, a w doborze sztucznym o wyborze osobników decyduje {{luka2}}.', odpowiedziLuk: { luka1: ['przystosowane'], luka2: ['człowiek'] }, wyjasnienie: 'Dobór naturalny — przystosowanie do środowiska; sztuczny — wybór człowieka.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 3, tresc: 'Wyjaśnij, posługując się teorią doboru naturalnego, dlaczego w Afryce, gdzie występuje malaria, allel anemii sierpowatej jest częsty, mimo że homozygoty chorują na ciężką anemię. (Heterozygoty są zdrowe i bardziej odporne na malarię).', odpowiedzWzorcowa: 'Na terenach z malarią heterozygoty (nosiciele allelu sierpowatości) częściej przeżywają zakażenie niż homozygoty z prawidłowym allelem, którzy częściej umierają na malarię. Heterozygoty dłużej żyją i mają więcej potomstwa, więc przekazują allel sierpowatości kolejnym pokoleniom. Dobór naturalny utrzymuje ten allel w populacji, mimo że homozygoty recesywne chorują na anemię — korzyść heterozygot przeważa nad stratą.', kryteria: ['Wskazano przewagę heterozygot (odporność na malarię → większa przeżywalność)', 'Wskazano, że częściej się rozmnażają i przekazują allel potomstwu', 'Wyjaśniono, że dobór utrzymuje allel mimo szkodliwości u homozygot'], wyjasnienie: 'Przykład względności przystosowań — cecha jest korzystna tylko w określonym środowisku.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Które stwierdzenie najlepiej opisuje względność przystosowań?', opcje: ['Każda cecha jest korzystna w każdym środowisku', 'Cecha korzystna w jednym środowisku może być niekorzystna w innym', 'Przystosowania nie mają wpływu na przeżycie', 'Przystosowania powstają celowo'], poprawna: 1, wyjasnienie: 'Np. ciemna barwa ćmy jest korzystna na okopconej korze, a niekorzystna na jasnej.' },
    ],
    fiszki: [
      ['Założenia doboru naturalnego', 'Nadprodukcja potomstwa, zmienność dziedziczna, walka o byt, przeżycie lepiej przystosowanych.'],
      ['Dobór naturalny — czynnik selekcji', 'Środowisko.'],
      ['Dobór sztuczny — czynnik selekcji', 'Człowiek.'],
      ['Melanizm przemysłowy', 'Wzrost udziału ciemnych krępaków nabrzozaków na terenach okopconych.'],
      ['Oporność bakterii na antybiotyki', 'Antybiotyk eliminuje bakterie wrażliwe; przeżywają i namnażają się oporne.'],
      ['Przykład doboru sztucznego (rośliny)', 'Brokuł, kalafior, kalarepa, kapusta głowiasta — z kapusty dzikiej.'],
      ['Przodek psa', 'Wilk.'],
      ['Przodek bydła domowego', 'Tur (wymarły w XVII w. — ostatni w Polsce).'],
      ['Względność przystosowań', 'Cecha korzystna w jednych warunkach może szkodzić w innych.'],
    ],
  });
})();
