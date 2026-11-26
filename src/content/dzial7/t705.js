(function () {
  'use strict';
  window.App.content.temat('t705', 'd7', {
    lekcja: {
      tytul: 'Mitochondria i chloroplasty — współpraca i półautonomiczność',
      wprowadzenie:
        'Mitochondria i chloroplasty to organelle odpowiedzialne za przemiany energii w komórce. Chloroplasty przekształcają energię światła w energię wiązań chemicznych glukozy (fotosynteza), a mitochondria uwalniają tę energię w oddychaniu komórkowym, zamieniając ją na ATP. Oba organella mają też niezwykłą cechę — częściową niezależność od jądra komórkowego.',
      sekcje: [
        {
          naglowek: 'Budowa mitochondriów i chloroplastów',
          diagramId: 'd-t705-porownanie',
          akapity: [
            'Mitochondrium ma dwie błony; wewnętrzna tworzy grzebienie, na których zachodzi łańcuch oddechowy. Wnętrze wypełnia macierz z enzymami cyklu Krebsa. Występuje w komórkach niemal wszystkich eukariontów — roślin, zwierząt, grzybów i protistów.',
            'Chloroplast również ma dwie błony. Wewnątrz znajduje się system błon — tylakoidy, ułożone w stosy (grana). W błonach tylakoidów są barwniki (chlorofil, karotenoidy) — tam zachodzi faza zależna od światła fotosyntezy, w której powstają ATP i NADPH, a z rozkładu wody uwalnia się tlen. Przestrzeń wokół tylakoidów to stroma, w której zachodzi faza niezależna od światła (cykl Calvina) — z CO₂ powstaje glukoza. Chloroplasty występują u roślin i glonów.',
          ],
        },
        {
          naglowek: 'Współpraca w przetwarzaniu energii',
          diagramId: 'd-t705-wspolpraca',
          akapity: [
            'W komórce roślinnej oba organella działają jak połączone ogniwa. Chloroplasty wykorzystują energię światła, CO₂ i wodę do wytworzenia glukozy, uwalniając tlen. Mitochondria zużywają glukozę i tlen w oddychaniu komórkowym, wytwarzając ATP i uwalniając CO₂ oraz wodę — które z kolei mogą być ponownie wykorzystane w fotosyntezie.',
            'ATP powstające w chloroplastach jest zużywane głównie wewnątrz nich (do syntezy glukozy w cyklu Calvina). ATP do pozostałych procesów komórki (np. transportu, syntez, podziałów) dostarczają przede wszystkim mitochondria — dlatego rośliny oddychają przez całą dobę, także w dzień, a nocą, gdy fotosynteza nie zachodzi, korzystają z glukozy i skrobi zmagazynowanej w dzień.',
          ],
        },
        {
          naglowek: 'Półautonomiczność i pochodzenie (teoria endosymbiozy)',
          akapity: [
            'Mitochondria i chloroplasty są półautonomiczne — częściowo niezależne od jądra komórkowego. Dowody: mają własny, kolisty DNA (podobny do bakteryjnego), własne rybosomy typu bakteryjnego (70S, mniejsze niż rybosomy w cytoplazmie eukariontów), syntetyzują część własnych białek, powstają tylko z już istniejących mitochondriów/chloroplastów przez podział (podobny do podziału bakterii), mają dwie błony. „Pół” — bo większość ich białek jest jednak kodowana przez geny jądrowe i importowana z cytoplazmy.',
            'Cechy te wyjaśnia teoria endosymbiozy (Lynn Margulis): przodkowie mitochondriów byli bakteriami tlenowymi, a przodkowie chloroplastów — sinicami, które zostały pochłonięte przez większą komórkę, ale nie strawione. Zaczęły żyć wewnątrz niej we wzajemnie korzystnym układzie (endosymbioza) i z czasem stały się organellami. Wewnętrzna błona organellum pochodzi od błony bakterii, a zewnętrzna — od błony pęcherzyka komórki gospodarza.',
            'Ciekawostka genetyczna: mitochondria dziedziczymy wyłącznie od matki (plemnik nie wnosi swoich mitochondriów do zygoty) — wykorzystuje się to w badaniach pochodzenia ludzi.',
          ],
        },
      ],
      pojecia: [
        { termin: 'Półautonomiczność', definicja: 'Częściowa niezależność organellum od jądra: własne DNA, rybosomy i synteza części białek, podział niezależny od podziału komórki.' },
        { termin: 'Teoria endosymbiozy', definicja: 'Teoria, według której mitochondria pochodzą od bakterii tlenowych, a chloroplasty — od sinic, wchłoniętych przez komórkę gospodarza.' },
        { termin: 'Tylakoidy', definicja: 'Błoniaste struktury wewnątrz chloroplastu z barwnikami fotosyntetycznymi; ułożone w stosy (grana).' },
        { termin: 'Stroma', definicja: 'Wnętrze chloroplastu wokół tylakoidów; miejsce cyklu Calvina (syntezy glukozy).' },
        { termin: 'Macierz mitochondrialna', definicja: 'Wnętrze mitochondrium; miejsce cyklu Krebsa; zawiera DNA i rybosomy organellum.' },
      ],
      zapamietajRoznice: [
        { a: 'Chloroplast', b: 'Mitochondrium', roznica: 'Chloroplast: fotosynteza, zużywa CO₂ i H₂O, wytwarza glukozę i O₂; tylakoidy z chlorofilem; tylko rośliny i glony. Mitochondrium: oddychanie komórkowe, zużywa glukozę i O₂, wytwarza ATP, CO₂ i H₂O; grzebienie; prawie wszystkie eukarionty.' },
      ],
      uwazajNa: [
        'Rośliny mają ZARÓWNO chloroplasty, jak i mitochondria — oddychają przez całą dobę.',
        'Komórki zwierzęce nie mają chloroplastów, ale mają mitochondria.',
        '„Półautonomiczne” nie znaczy „w pełni niezależne” — większość białek tych organelli koduje jądro komórkowe.',
      ],
      musiszWiedziec: [
        'Dowody półautonomiczności: własny kolisty DNA, rybosomy typu bakteryjnego, synteza części białek, podział, dwie błony.',
        'Produkty fotosyntezy (glukoza, O₂) są substratami oddychania, a produkty oddychania (CO₂, H₂O) — substratami fotosyntezy.',
      ],
    },
    diagramy: {
      'd-t705-porownanie': function (k, s) {
        return s.tabela('Porównanie mitochondrium i chloroplastu', ['Cecha', 'Mitochondrium', 'Chloroplast'], [
          ['Proces', 'oddychanie komórkowe', 'fotosynteza'],
          ['Błony', '2; wewnętrzna tworzy grzebienie', '2; wewnątrz tylakoidy (grana)'],
          ['Wnętrze', 'macierz (cykl Krebsa)', 'stroma (cykl Calvina)'],
          ['Substraty', 'glukoza, O₂', 'CO₂, H₂O, energia światła'],
          ['Produkty', 'ATP, CO₂, H₂O', 'glukoza, O₂ (i ATP na własne potrzeby)'],
          ['Występowanie', 'prawie wszystkie eukarionty', 'rośliny, glony'],
          ['Własny DNA i rybosomy', 'tak (kolisty DNA, rybosomy 70S)', 'tak (kolisty DNA, rybosomy 70S)'],
          ['Przodek wg endosymbiozy', 'bakteria tlenowa', 'sinica'],
        ], { szerokosci: [170, 235, 235] });
      },
      'd-t705-wspolpraca': function (k) {
        var w = 680, h = 280;
        var inner = k.frameTitle(w, 'Współpraca chloroplastu i mitochondrium w komórce roślinnej');
        inner += k.ellipse(170, 150, 120, 60, { fill: '#e4f5ec', stroke: '#4a9c2f', strokeWidth: 2 });
        inner += k.text(170, 145, 'CHLOROPLAST', { anchor: 'middle', weight: 800, size: 13 });
        inner += k.text(170, 163, 'fotosynteza', { anchor: 'middle', size: 11.5 });
        inner += k.ellipse(510, 150, 120, 60, { fill: '#fcece1', stroke: '#d9622b', strokeWidth: 2 });
        inner += k.text(510, 145, 'MITOCHONDRIUM', { anchor: 'middle', weight: 800, size: 13 });
        inner += k.text(510, 163, 'oddychanie komórkowe', { anchor: 'middle', size: 11.5 });
        inner += k.path('M290,125 Q340,90 390,125', { arrow: true, strokeWidth: 2, stroke: '#4a9c2f' });
        inner += k.text(340, 92, 'glukoza + O₂', { anchor: 'middle', weight: 700, size: 12, fill: '#4a9c2f' });
        inner += k.path('M390,178 Q340,212 290,178', { arrow: true, strokeWidth: 2, stroke: '#d9622b' });
        inner += k.text(340, 222, 'CO₂ + H₂O', { anchor: 'middle', weight: 700, size: 12, fill: '#d9622b' });
        inner += k.line(80, 50, 120, 100, { arrow: true, stroke: '#b8860b', strokeWidth: 2 });
        inner += k.text(60, 45, 'energia światła', { size: 11.5, fill: '#b8860b', weight: 700 });
        inner += k.line(600, 190, 640, 240, { arrow: true, stroke: '#8a4fbf', strokeWidth: 2 });
        inner += k.text(560, 258, 'ATP → praca komórki', { size: 11.5, fill: '#8a4fbf', weight: 700 });
        return k.svg(w, h, inner);
      },
    },
    pytania: [
      { typ: 'multiple', poziom: 'sredni', punkty: 2, tresc: 'Zaznacz cechy świadczące o półautonomiczności mitochondriów i chloroplastów.', opcje: ['Własny, kolisty DNA', 'Rybosomy typu bakteryjnego', 'Powstawanie przez podział istniejących organelli', 'Brak jakichkolwiek błon', 'Wszystkie ich białka są kodowane przez jądro'], poprawna: [0, 1, 2], wyjasnienie: 'Organella mają dwie błony, a część (nie wszystkie) ich białek kodują własne geny.' },
      { typ: 'single', poziom: 'latwy', tresc: 'Od jakich organizmów, według teorii endosymbiozy, pochodzą chloroplasty?', opcje: ['Od wirusów', 'Od sinic', 'Od grzybów', 'Od pierwotniaków'], poprawna: 1, wyjasnienie: 'Chloroplasty — od sinic (fotosyntetyzujących bakterii); mitochondria — od bakterii tlenowych.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie schematu wskaż, które substancje przekazywane są z mitochondrium do chloroplastu.', diagramId: 'd-t705-wspolpraca', opcje: ['Glukoza i tlen', 'CO₂ i woda', 'ATP i glukoza', 'Chlorofil'], poprawna: 1, wyjasnienie: 'Produkty oddychania (CO₂, H₂O) są substratami fotosyntezy.', umiejetnosci: ['diagram'] },
      { typ: 'matching', poziom: 'sredni', punkty: 2, tresc: 'Dopasuj strukturę do procesu, który w niej zachodzi.', dopasowanie: { lewa: ['Błony tylakoidów', 'Stroma chloroplastu', 'Macierz mitochondrium', 'Grzebienie mitochondrialne'], prawa: ['Cykl Krebsa', 'Łańcuch oddechowy', 'Faza zależna od światła', 'Cykl Calvina (synteza glukozy)'], pary: [2, 3, 0, 1] }, wyjasnienie: 'Tylakoidy — faza jasna; stroma — cykl Calvina; macierz — cykl Krebsa; grzebienie — łańcuch oddechowy.' },
      { typ: 'truefalse', poziom: 'sredni', tresc: 'Rośliny oddychają tylko w nocy, gdy nie zachodzi fotosynteza.', poprawna: 1, wyjasnienie: 'Fałsz — rośliny oddychają przez całą dobę; w dzień fotosynteza zwykle przewyższa oddychanie.' },
      { typ: 'diagram', poziom: 'sredni', tresc: 'Na podstawie tabeli porównawczej wskaż cechę wspólną mitochondriów i chloroplastów.', diagramId: 'd-t705-porownanie', opcje: ['Obecność chlorofilu', 'Dwie błony i własny DNA', 'Przeprowadzanie cyklu Calvina', 'Występowanie wyłącznie u roślin'], poprawna: 1, wyjasnienie: 'Oba organella mają dwie błony, kolisty DNA i rybosomy typu bakteryjnego.', umiejetnosci: ['diagram'] },
      { typ: 'single', poziom: 'trudny', punkty: 2, tresc: 'Dlaczego DNA mitochondrialne człowieka dziedziczymy wyłącznie po matce?', opcje: ['Bo plemniki nie mają DNA', 'Bo mitochondria zygoty pochodzą z komórki jajowej — plemnik nie wnosi swoich mitochondriów', 'Bo mitochondria powstają w jądrze', 'Bo DNA mitochondrialne jest na chromosomie X'], poprawna: 1, wyjasnienie: 'Cytoplazma zygoty (z mitochondriami) pochodzi z komórki jajowej.', umiejetnosci: ['przyczynowo-skutkowe'] },
      { typ: 'otwarte', poziom: 'konkursowy', punkty: 3, tresc: 'Podaj trzy dowody na to, że mitochondria i chloroplasty pochodzą od organizmów prokariotycznych (teoria endosymbiozy), i wyjaśnij, dlaczego organella te nazywamy półautonomicznymi.', odpowiedzWzorcowa: 'Dowody: 1) mają własny, kolisty DNA, podobny do bakteryjnego; 2) mają rybosomy typu bakteryjnego (70S); 3) powstają przez podział, podobnie jak bakterie; 4) mają dwie błony — wewnętrzna podobna do błony bakterii, zewnętrzna pochodzi od komórki gospodarza. Są półautonomiczne, bo samodzielnie syntetyzują część białek i dzielą się, ale większość ich białek kodowana jest przez geny jądrowe i importowana z cytoplazmy.', kryteria: ['Podano trzy poprawne dowody (np. kolisty DNA, rybosomy 70S, podział, dwie błony)', 'Wskazano, że organella samodzielnie wytwarzają część białek/dzielą się', 'Wskazano, że większość ich białek zależy od jądra — dlatego „pół”'], wyjasnienie: 'Regulamin wymaga dowodów półautonomiczności.', umiejetnosci: ['analiza'] },
      { typ: 'gapfill', poziom: 'sredni', punkty: 2, tresc: 'Uzupełnij zdanie.', tekstZLuka: 'Stosy tylakoidów w chloroplaście to {{luka1}}, a wnętrze chloroplastu wokół nich to {{luka2}}.', odpowiedziLuk: { luka1: ['grana'], luka2: ['stroma'] }, wyjasnienie: 'Grana (stosy tylakoidów) i stroma.' },
      { typ: 'single', poziom: 'trudny', punkty: 1, tresc: 'Antybiotyki działające na rybosomy bakterii mogą w niewielkim stopniu zaburzać syntezę białek w mitochondriach człowieka. Jak to wyjaśnić?', opcje: ['Mitochondria mają rybosomy podobne do bakteryjnych', 'Mitochondria są wirusami', 'Antybiotyki niszczą jądro komórkowe', 'Mitochondria nie mają rybosomów'], poprawna: 0, wyjasnienie: 'Podobieństwo rybosomów mitochondrialnych do bakteryjnych to kolejny dowód teorii endosymbiozy.', umiejetnosci: ['przyczynowo-skutkowe'] },
    ],
    fiszki: [
      ['Tylakoidy i grana', 'Błony z chlorofilem; stosy tylakoidów = grana; faza jasna fotosyntezy.'],
      ['Stroma', 'Wnętrze chloroplastu; cykl Calvina (synteza glukozy z CO₂).'],
      ['Faza zależna od światła — produkty', 'ATP, NADPH, O₂ (z rozkładu wody).'],
      ['Współpraca organelli', 'Chloroplast: glukoza + O₂ → mitochondrium; mitochondrium: CO₂ + H₂O → chloroplast.'],
      ['Półautonomiczność — dowody', 'Własny kolisty DNA, rybosomy 70S, synteza części białek, podział, dwie błony.'],
      ['Teoria endosymbiozy', 'Mitochondria — od bakterii tlenowych; chloroplasty — od sinic (L. Margulis).'],
      ['DNA mitochondrialne — dziedziczenie', 'Tylko po matce.'],
      ['Czy rośliny mają mitochondria?', 'Tak — oddychają przez całą dobę.'],
    ],
  });
})();
