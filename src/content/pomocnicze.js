/**
 * Pomocnicze funkcje dla treści III etapu: pozwalają zapisać cały temat (lekcja, pytania,
 * fiszki, diagramy) w JEDNYM pliku, np. src/content/dzial3/t302.js, bez powtarzania
 * dzialId/tematId w każdym obiekcie.
 *
 *   App.content.temat('t302', 'd3', {
 *     lekcja: { tytul, wprowadzenie, sekcje, pojecia, zapamietajRoznice, uwazajNa, musiszWiedziec },
 *     pytania: [ { typ, poziom, punkty, tresc, ... } ],      // id nadawane automatycznie: p-t302-01, 02, ...
 *     fiszki: [ ['przód', 'tył'], ... ],                     // id: f-t302-01, ...
 *     diagramy: { 'd-t302-skora': function (k) { return k.svg(...); } },
 *   });
 *
 * Pytania kontrolne lekcji = dwa pierwsze pytania (chyba że lekcja ma własne pytaniaKontrolne).
 * Lista diagramów lekcji = wszystkie diagramy tematu (chyba że podano własną).
 *
 * Dodatkowe gotowe szablony diagramów (App.content.schemat.*):
 *   schemat.przeplyw(tytul, kroki[], opcje)   — bloki połączone strzałkami (np. droga pokarmu)
 *   schemat.karty(tytul, [[naglowek, opis]], opcje) — siatka kart (np. porównanie, funkcje)
 *   schemat.tabela(tytul, kolumny[], wiersze[][], opcje) — tabela porównawcza jako SVG
 */
(function () {
  'use strict';
  var C = window.App.content;
  var register = C.register;
  var k = C.svgKit;

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  C.temat = function (tematId, dzialId, def) {
    var diagramIds = [];
    if (def.diagramy) {
      Object.keys(def.diagramy).forEach(function (id) {
        var fn = def.diagramy[id];
        register.diagram(id, function () { return fn(k, C.schemat); });
        diagramIds.push(id);
      });
    }

    var pytaniaIds = [];
    if (def.pytania) {
      register.pytania(
        def.pytania.map(function (p, i) {
          var q = {};
          Object.keys(p).forEach(function (key) { q[key] = p[key]; });
          q.id = p.id || 'p-' + tematId + '-' + pad(i + 1);
          q.dzialId = dzialId;
          q.tematId = tematId;
          if (q.typ === 'truefalse' && !q.opcje) q.opcje = ['Prawda', 'Fałsz'];
          if (!q.punkty) q.punkty = 1;
          if (!q.umiejetnosci) q.umiejetnosci = ['wiedza'];
          pytaniaIds.push(q.id);
          return q;
        })
      );
    }

    if (def.fiszki) {
      register.fiszki(
        def.fiszki.map(function (f, i) {
          return { id: 'f-' + tematId + '-' + pad(i + 1), dzialId: dzialId, tematId: tematId, przod: f[0], tyl: f[1] };
        })
      );
    }

    if (def.lekcja) {
      var l = def.lekcja;
      register.lekcja({
        id: l.id || 'l-' + tematId + '-01',
        tematId: tematId,
        kolejnosc: l.kolejnosc || 1,
        tytul: l.tytul,
        wprowadzenie: l.wprowadzenie,
        sekcje: l.sekcje || [],
        pojecia: l.pojecia || [],
        zapamietajRoznice: l.zapamietajRoznice || [],
        uwazajNa: l.uwazajNa || [],
        musiszWiedziec: l.musiszWiedziec || [],
        diagramy: l.diagramy || diagramIds,
        pytaniaKontrolne: l.pytaniaKontrolne || pytaniaIds.slice(0, 2),
      });
    }
  };

  // ---------- Szablony diagramów ----------

  /** Łamie tekst na linie o maks. długości (w znakach). */
  function zawin(tekst, maks) {
    var slowa = String(tekst).split(' ');
    var linie = [];
    var biezaca = '';
    slowa.forEach(function (s) {
      if ((biezaca + ' ' + s).trim().length > maks && biezaca) {
        linie.push(biezaca);
        biezaca = s;
      } else {
        biezaca = (biezaca + ' ' + s).trim();
      }
    });
    if (biezaca) linie.push(biezaca);
    return linie;
  }

  var KOLORY = [
    ['#e5f0f7', '#2a6f97'],
    ['#e4f5ec', '#4a9c2f'],
    ['#fbf1dc', '#b8860b'],
    ['#fcece1', '#d9622b'],
    ['#f1e9fb', '#8a4fbf'],
    ['#fbe8e6', '#c0392b'],
  ];

  /**
   * Bloki ze strzałkami, układane w wierszach (wąż: kolejny wiersz od lewej).
   * kroki: string albo [naglowek, opis]. opcje: { naKolumny: 4, numeruj: true, dol: 'podpis' }
   */
  function przeplyw(tytul, kroki, opcje) {
    opcje = opcje || {};
    var w = 680;
    var kol = opcje.naKolumny || Math.min(4, kroki.length);
    var gap = 34;
    var boxW = Math.floor((w - 40 - gap * (kol - 1)) / kol);
    var bloki = kroki.map(function (kr) {
      var nag = Array.isArray(kr) ? kr[0] : kr;
      var opis = Array.isArray(kr) ? kr[1] : '';
      var ln = zawin(nag, Math.floor((boxW - (opcje.numeruj !== false ? 40 : 16)) / 7.2));
      var lo = opis ? zawin(opis, Math.floor((boxW - 12) / 5.9)) : [];
      return { nag: ln, opis: lo, h: 18 + ln.length * 16 + lo.length * 14 + 10 };
    });
    var wiersze = Math.ceil(bloki.length / kol);
    var rowH = [];
    for (var r = 0; r < wiersze; r++) {
      var m = 0;
      for (var c = 0; c < kol; c++) {
        var b = bloki[r * kol + c];
        if (b && b.h > m) m = b.h;
      }
      rowH.push(m);
    }
    var gapY = 36;
    var y0 = 44;
    var inner = k.frameTitle(w, tytul);
    var y = y0;
    var pozycje = [];
    for (r = 0; r < wiersze; r++) {
      for (c = 0; c < kol; c++) {
        var i = r * kol + c;
        if (i >= bloki.length) break;
        var x = 20 + c * (boxW + gap);
        var kolor = KOLORY[(opcje.jedenKolor ? 0 : i) % KOLORY.length];
        inner += k.rect(x, y, boxW, rowH[r], { fill: kolor[0], stroke: kolor[1] });
        var ty = y + 20;
        if (opcje.numeruj !== false) inner += k.text(x + 8, ty, String(i + 1) + '.', { weight: 800, size: 12, fill: kolor[1] });
        bloki[i].nag.forEach(function (ln, j) {
          inner += k.text(x + boxW / 2 + (opcje.numeruj !== false ? 8 : 0), ty + j * 16, ln, { anchor: 'middle', weight: 700, size: 12.5 });
        });
        ty += bloki[i].nag.length * 16;
        bloki[i].opis.forEach(function (ln, j) {
          inner += k.text(x + boxW / 2, ty + j * 14, ln, { anchor: 'middle', size: 10.5, fill: '#4b5a54' });
        });
        pozycje.push({ x: x, y: y, h: rowH[r] });
      }
      y += rowH[r] + gapY;
    }
    for (i = 0; i < pozycje.length - 1; i++) {
      var a = pozycje[i], b2 = pozycje[i + 1];
      if (b2.y === a.y) {
        inner += k.line(a.x + boxW + 3, a.y + a.h / 2, b2.x - 5, a.y + a.h / 2, { arrow: true });
      } else {
        var sx = a.x + boxW / 2, sy = a.y + a.h + 3, ex = b2.x + boxW / 2, ey = b2.y - 5;
        inner += k.path('M' + sx + ',' + sy + ' L' + sx + ',' + (sy + gapY / 2 - 3) + ' L' + ex + ',' + (sy + gapY / 2 - 3) + ' L' + ex + ',' + ey, { arrow: true });
      }
    }
    var h = y - gapY + 20;
    if (opcje.dol) {
      zawin(opcje.dol, 100).forEach(function (ln, j) {
        inner += k.text(w / 2, h + 6 + j * 15, ln, { anchor: 'middle', size: 11.5, fill: '#5b6b64' });
      });
      h += 14 + zawin(opcje.dol, 100).length * 15;
    }
    return k.svg(w, h, inner);
  }

  /** Siatka kart [naglowek, opis]. opcje: { kolumny: 2, numeruj: false, dol: 'podpis' } */
  function karty(tytul, elementy, opcje) {
    opcje = opcje || {};
    var w = 680;
    var kol = opcje.kolumny || 2;
    var gap = 16;
    var boxW = Math.floor((w - 40 - gap * (kol - 1)) / kol);
    var znakow = Math.floor(boxW / 6.2);
    var bloki = elementy.map(function (e) {
      var ln = zawin((opcje.numeruj ? '' : '') + e[0], znakow - 4);
      var lo = zawin(e[1] || '', znakow);
      return { nag: ln, opis: lo, h: 14 + ln.length * 16 + lo.length * 14 + 8 };
    });
    var inner = k.frameTitle(w, tytul);
    var y = 42;
    for (var r = 0; r < Math.ceil(bloki.length / kol); r++) {
      var m = 0, c, i;
      for (c = 0; c < kol; c++) { i = r * kol + c; if (bloki[i] && bloki[i].h > m) m = bloki[i].h; }
      for (c = 0; c < kol; c++) {
        i = r * kol + c;
        if (!bloki[i]) break;
        var x = 20 + c * (boxW + gap);
        var kolor = KOLORY[i % KOLORY.length];
        inner += k.rect(x, y, boxW, m, { fill: kolor[0], stroke: kolor[1] });
        var ty = y + 19;
        if (opcje.numeruj) inner += k.numberLabel(x + 14, y + 15, i + 1, { r: 9 });
        bloki[i].nag.forEach(function (ln, j) {
          inner += k.text(x + (opcje.numeruj ? 30 : 10), ty + j * 16, ln, { weight: 700, size: 12.5 });
        });
        ty += bloki[i].nag.length * 16;
        bloki[i].opis.forEach(function (ln, j) {
          inner += k.text(x + 10, ty + j * 14, ln, { size: 10.8, fill: '#3f4d47' });
        });
      }
      y += m + gap;
    }
    var h = y + 4;
    if (opcje.dol) {
      var lines = zawin(opcje.dol, 100);
      lines.forEach(function (ln, j) { inner += k.text(w / 2, h + 8 + j * 15, ln, { anchor: 'middle', size: 11.5, fill: '#5b6b64' }); });
      h += 16 + lines.length * 15;
    }
    return k.svg(w, h, inner);
  }

  /** Tabela porównawcza jako SVG. */
  function tabela(tytul, kolumny, wiersze, opcje) {
    opcje = opcje || {};
    var w = 680;
    var n = kolumny.length;
    var szer = opcje.szerokosci || kolumny.map(function () { return (w - 40) / n; });
    var xs = [20];
    szer.forEach(function (s, i) { xs.push(xs[i] + s); });
    var inner = k.frameTitle(w, tytul);
    var y = 40;
    function wiersz(komorki, naglowek, idx) {
      var linie = komorki.map(function (t, i) { return zawin(String(t), Math.floor(szer[i] / 6.4)); });
      var hh = 10 + Math.max.apply(null, linie.map(function (l) { return l.length; })) * 14 + 4;
      komorki.forEach(function (t, i) {
        inner += k.rect(xs[i], y, szer[i], hh, { rx: 0, strokeWidth: 1, fill: naglowek ? '#dfe9e4' : (idx % 2 ? '#f7faf8' : '#ffffff') });
        linie[i].forEach(function (ln, j) {
          inner += k.text(xs[i] + 6, y + 17 + j * 14, ln, { size: naglowek ? 12 : 11, weight: naglowek || (i === 0 && opcje.pierwszaPogrubiona !== false) ? 700 : 400 });
        });
      });
      y += hh;
    }
    wiersz(kolumny, true, 0);
    wiersze.forEach(function (wr, i) { wiersz(wr, false, i); });
    return k.svg(w, y + 16, inner);
  }

  C.schemat = { przeplyw: przeplyw, karty: karty, tabela: tabela, zawin: zawin };
})();
