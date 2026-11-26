(function () {
  'use strict';
  window.App.content.temat('t503', 'd5', {
    lekcja: {
      tytul: 'Człowiek a małpy człekokształtne',
      wprowadzenie:
        'Człowiek (Homo sapiens) należy do rzędu naczelnych, a w jego obrębie do rodziny człowiekowatych, razem z małpami człekokształtnymi: szympansem, bonobo, gorylem i orangutanem. Człowiek nie pochodzi od żadnej z żyjących dziś małp — ma z nimi wspólnych przodków. Najbliżej spokrewnione z nami są szympans i bonobo (różnica w DNA to zaledwie ok. 1–2%); nasze linie rozdzieliły się ok. 6–7 mln lat temu w Afryce.',
      sekcje: [
        {
          naglowek: 'Podobieństwa człowieka i małp człekokształtnych',
          akapity: [
            'Cechy wspólne: brak ogona, chwytne dłonie z przeciwstawnym kciukiem i paznokciami zamiast pazurów, oczy skierowane do przodu (widzenie przestrzenne, trójwymiarowe), widzenie barwne, duży mózg w stosunku do masy ciała, długi okres opieki nad potomstwem, rodzenie zwykle jednego młodego, podobne grupy krwi, bardzo podobny kariotyp i sekwencje DNA, zdolność uczenia się i używania prostych narzędzi (szympansy używają patyków do wyciągania termitów, kamieni do rozłupywania orzechów).',
          ],
        },
        {
          naglowek: 'Cechy odróżniające człowieka',
          diagramId: 'd-t503-roznice',
          akapity: [
            'Najważniejsze różnice wiążą się z dwunożnością (pionową postawą ciała): kręgosłup człowieka ma kształt litery S (cztery krzywizny), miednica jest szeroka i niska (podtrzymuje narządy wewnętrzne), otwór wielki potyliczny leży u podstawy czaszki (głowa „balansuje” na kręgosłupie), kończyny dolne są dłuższe od górnych, a stopa jest wysklepiona, z paluchem nieprzeciwstawnym — pełni funkcję podporową.',
            'Człowiek ma też znacznie większą mózgoczaszkę (objętość mózgu ok. 1300–1400 cm³, u szympansa ok. 400 cm³), płaską twarz z wydatnym podbródkiem, mniejsze zęby i szczęki, bardzo sprawną dłoń z długim kciukiem (precyzyjny chwyt), słabe owłosienie ciała. W zachowaniu: mowa artykułowana, myślenie abstrakcyjne, wytwarzanie złożonych narzędzi, kultura i przekazywanie wiedzy.',
          ],
        },
        {
          naglowek: 'Etapy ewolucji człowieka (w skrócie)',
          akapity: [
            'Australopiteki (ok. 4–2 mln lat temu, Afryka) — chodziły na dwóch nogach, ale miały mały mózg (np. „Lucy”). Człowiek zręczny (Homo habilis) — pierwsze proste narzędzia kamienne. Człowiek wyprostowany (Homo erectus) — posługiwał się ogniem i jako pierwszy wywędrował z Afryki. Człowiek neandertalski — żył w Europie w epoce lodowcowej, grzebał zmarłych; wymarł ok. 40 tys. lat temu. Człowiek rozumny (Homo sapiens) — pojawił się w Afryce ok. 300 tys. lat temu i zasiedlił cały świat.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Naczelne', definicja: 'Rząd ssaków obejmujący m.in. małpy i człowieka; chwytne kończyny, przednie położenie oczu, duży mózg.' },
        { termin: 'Małpy człekokształtne', definicja: 'Szympans, bonobo, goryl, orangutan (i gibony) — małpy bez ogona, najbliżej spokrewnione z człowiekiem.' },
        { termin: 'Dwunożność', definicja: 'Poruszanie się na dwóch kończynach dolnych w postawie wyprostowanej — cecha charakterystyczna człowieka.' },
        { termin: 'Otwór wielki potyliczny', definicja: 'Otwór w podstawie czaszki, przez który rdzeń kręgowy łączy się z mózgowiem; u człowieka leży centralnie u podstawy czaszki.' },
        { termin: 'Wspólny przodek', definicja: 'Gatunek, od którego wywodzą się dwie lub więcej linii ewolucyjnych (np. człowieka i szympansa).' },
      ],
      zapamietajRoznice: [
        { a: 'Człowiek', b: 'Szympans', roznica: 'Człowiek: kręgosłup w kształcie litery S, szeroka niska miednica, wysklepiona stopa z nieprzeciwstawnym paluchem, duża mózgoczaszka, podbródek, mowa. Szympans: kręgosłup łukowaty, wąska wysoka miednica, chwytna stopa z przeciwstawnym paluchem, dłuższe kończyny górne, wydatne łuki brwiowe i szczęki.' },
      ],
      uwazajNa: [
        'Człowiek NIE pochodzi od szympansa — oba gatunki mają wspólnego przodka.',
        'Neandertalczyk nie był przodkiem człowieka rozumnego, lecz spokrewnioną, równoległą linią (choć doszło do krzyżowania się).',
        'Przeciwstawny kciuk mają także małpy człekokształtne — wyjątkowa u człowieka jest jego długość i precyzja chwytu.',
      ],
      musiszWiedziec: [
        'Najbliżsi krewni człowieka: szympans i bonobo (różnica DNA ok. 1–2%).',
        'Cechy związane z dwunożnością: kręgosłup S, szeroka miednica, wysklepiona stopa, otwór potyliczny u podstawy czaszki, dłuższe kończyny dolne.',
      ],
    },
    diagramy: {
      'd-t503-roznice': function (k, s) {
        return s.tabela('Porównanie człowieka i szympansa', ['Cecha', 'Człowiek', 'Szympans'], [
          ['Postawa i lokomocja', 'dwunożna, wyprostowana', 'czworonożna (na knykciach), okresowo dwunożna'],
          ['Kręgosłup', 'kształt litery S (4 krzywizny)', 'łukowaty, bez wyraźnych krzywizn'],
          ['Miednica', 'szeroka i niska', 'wąska i wysoka'],
          ['Stopa', 'wysklepiona, paluch nieprzeciwstawny', 'chwytna, paluch przeciwstawny'],
          ['Kończyny', 'dolne dłuższe od górnych', 'górne dłuższe od dolnych'],
          ['Objętość mózgu', 'ok. 1300–1400 cm³', 'ok. 400 cm³'],
          ['Twarz i czaszka', 'płaska twarz, podbródek, otwór potyliczny centralnie', 'wysunięte szczęki, łuki brwiowe, otwór przesunięty do tyłu'],
          ['Komunikacja', 'mowa artykułowana', 'gesty, dźwięki, mimika'],
        ], { szerokosci: [160, 240, 240] });
      },
    },
    pytania: [
      { typ: 'single', poziom: 'latwy', tresc: 'Który gatunek jest najbliżej spokrewniony z człowiekiem?', opcje: ['Goryl', 'Orangutan', 'Szympans', 'Makak'], poprawna: 2, wyjasnienie: 'Szympans (i bonobo) — różnica w DNA ok. 1–2%.' },
      { typ: 'truefalse', poziom: 'latwy', tresc: 'Człowiek pochodzi od szympansa.', poprawna: 1, wyjasnienie: 'Fałsz — człowiek i szympans mają wspólnego przodka, a ich linie rozdzieliły się ok. 6–7 mln lat temu.' },
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz cechy wspólne człowieka i małp człekokształtnych.', opcje: ['Brak ogona', 'Przeciwstawny kciuk', 'Paznokcie zamiast pazurów', 'Wysklepiona stopa z nieprzeciwstawnym paluchem', 'Widzenie przestrzenne'], poprawna: [0, 1, 2, 4], wyjasnienie: 'Wysklepiona stopa z nieprzeciwstawnym paluchem to cecha wyłącznie człowieka — przystosowanie do dwunożności.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie tabeli wskaż cechę miednicy człowieka związaną z pionową postawą.', diagramId: 'd-t503-roznice', opcje: ['Wąska i wysoka', 'Szeroka i niska', 'Taka sama jak u szympansa', 'Zrośnięta z kręgosłupem szyjnym'], poprawna: 1, wyjasnienie: 'Szeroka, niska miednica podtrzymuje narządy jamy brzusznej i stanowi oparcie dla mięśni przy chodzie dwunożnym.', umiejetnosci: ['diagram', 'budowa-funkcja'] },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj cechę budowy człowieka do jej znaczenia.', dopasowanie: { lewa: ['Kręgosłup w kształcie litery S', 'Wysklepiona stopa', 'Otwór wielki potyliczny u podstawy czaszki', 'Długi kciuk'], prawa: ['Precyzyjny chwyt i posługiwanie się narzędziami', 'Utrzymanie głowy w równowadze na pionowym kręgosłupie', 'Amortyzacja wstrząsów podczas chodzenia', 'Sprężyste podparcie ciała, amortyzacja kroku'], pary: [2, 3, 1, 0] }, wyjasnienie: 'Krzywizny kręgosłupa i sklepienie stopy amortyzują, położenie otworu potylicznego równoważy głowę, długi kciuk umożliwia precyzyjny chwyt.', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'ordering', poziom: 'trudny', punkty: 2, tresc: 'Uporządkuj przedstawicieli linii ewolucyjnej człowieka od najdawniejszego.', elementy: ['Australopitek', 'Człowiek zręczny (Homo habilis)', 'Człowiek wyprostowany (Homo erectus)', 'Człowiek rozumny (Homo sapiens)'], wyjasnienie: 'Australopiteki → Homo habilis → Homo erectus → Homo sapiens (uproszczony schemat).' },
      { typ: 'single', poziom: 'sredni', tresc: 'Który przedstawiciel rodzaju Homo jako pierwszy posługiwał się ogniem i wywędrował z Afryki?', opcje: ['Australopitek', 'Człowiek zręczny', 'Człowiek wyprostowany', 'Człowiek neandertalski'], poprawna: 2, wyjasnienie: 'Homo erectus — ogień i pierwsze migracje poza Afrykę.' },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Objętość mózgu człowieka wynosi ok. {{luka1}} cm³, a linie człowieka i szympansa rozdzieliły się ok. {{luka2}} mln lat temu.', odpowiedziLuk: { luka1: ['1300', '1400', '1300–1400', '1350'], luka2: ['6', '7', '6–7', '6-7'] }, wyjasnienie: 'Ok. 1300–1400 cm³; rozdzielenie ok. 6–7 mln lat temu.' },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 2, tresc: 'Na podstawie szkieletu znalezionego przez paleontologów stwierdzono, że jego właściciel chodził na dwóch nogach. Podaj dwie cechy szkieletu, które mogły na to wskazywać, i wyjaśnij jedną z nich.', odpowiedzWzorcowa: 'Np.: 1) otwór wielki potyliczny położony centralnie u podstawy czaszki — głowa była osadzona na pionowym kręgosłupie; 2) szeroka, niska miednica — podtrzymywała narządy jamy brzusznej przy wyprostowanej postawie; inne: kręgosłup z krzywiznami (litera S), kości kończyn dolnych dłuższe od górnych, wysklepiona stopa z nieprzeciwstawnym paluchem.', kryteria: ['Podano dwie poprawne cechy szkieletu związane z dwunożnością', 'Poprawnie wyjaśniono znaczenie jednej z nich'], wyjasnienie: 'Tak paleoantropolodzy ustalili dwunożność australopiteków (np. „Lucy”).', umiejetnosci: ['budowa-funkcja'] },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Co świadczy o tym, że neandertalczycy i ludzie rozumni się krzyżowali?', opcje: ['Podobny kształt zębów', 'Obecność niewielkiej ilości DNA neandertalskiego w genomie współczesnych ludzi spoza Afryki', 'Wspólne malowidła naskalne', 'Podobna grupa krwi'], poprawna: 1, wyjasnienie: 'Badania genetyczne wykazały ok. 1–2% DNA neandertalskiego u ludzi pochodzących spoza Afryki.' },
    ],
    fiszki: [
      ['Małpy człekokształtne', 'Szympans, bonobo, goryl, orangutan (i gibony).'],
      ['Najbliższy krewny człowieka', 'Szympans i bonobo — różnica DNA ok. 1–2%.'],
      ['Kiedy rozdzieliły się linie człowieka i szympansa?', 'Ok. 6–7 mln lat temu, w Afryce.'],
      ['Cechy wspólne z małpami', 'Brak ogona, przeciwstawny kciuk, paznokcie, widzenie przestrzenne i barwne, duży mózg.'],
      ['Cechy związane z dwunożnością', 'Kręgosłup S, szeroka miednica, wysklepiona stopa, otwór potyliczny u podstawy czaszki.'],
      ['Objętość mózgu człowieka i szympansa', 'Ok. 1300–1400 cm³ i ok. 400 cm³.'],
      ['Australopiteki', 'Dwunożne, mały mózg; „Lucy”.'],
      ['Homo erectus', 'Ogień, pierwsze wędrówki poza Afrykę.'],
      ['Homo sapiens', 'Pojawił się w Afryce ok. 300 tys. lat temu.'],
    ],
  });
})();
