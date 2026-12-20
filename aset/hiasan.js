/* Hiasan hari raya — Business Manager (BM, PayrollKu, Raksa, SO, Invoice, Seller, Hitung).
   Satu berkas untuk semua aplikasi dan semua akun (pemilik maupun sub akun): tag script src="/hiasan.js" (defer).
   - Tema otomatis dari tanggal WIB: Natal, Tahun Baru, Imlek, Ramadan, Lebaran, Paskah, 17 Agustus.
   - Lapisan: untaian & gantungan di bawah bar atas, hiasan di logo, topi Santa di tombol utama (Natal),
     adegan di bawah layar (timbunan salju + manusia salju, pohon jeruk, masjid, ketupat, kelinci, panjat pinang, ...),
     partikel (salju, konfeti, koin, bintang), parade bergilir tiap 2 menit, kartu ucapan sekali sehari.
   - Semua hiasan tidak bisa diklik, tidak ikut tercetak, menyesuaikan mode terang/gelap, memudar saat kursor
     mendekati bagian bawah layar, dan diam bila perangkat meminta "kurangi gerakan".
   - Pratinjau: tambah ?hiasan=natal (tahunbaru, imlek, ramadan, lebaran, paskah, agustus, mati) ke alamat. */
(function () {
  "use strict";
  if (window.HiasanBM) return;

  /* ---------------- Tanggal ---------------- */
  /* Imlek, Ramadan, Idulfitri 2026–2027 dari SKB 3 Menteri; 2028–2030 perkiraan. Paskah dihitung. */
  var TGL = {
    2026: { imlek: "2026-02-17", ramadan: "2026-02-18", fitri: "2026-03-20" },
    2027: { imlek: "2027-02-06", ramadan: "2027-02-08", fitri: "2027-03-10" },
    2028: { imlek: "2028-01-26", ramadan: "2028-01-28", fitri: "2028-02-27" },
    2029: { imlek: "2029-02-13", ramadan: "2029-01-16", fitri: "2029-02-14" },
    2030: { imlek: "2030-02-03", ramadan: "2030-01-05", fitri: "2030-02-04" }
  };
  var HARI = 86400000;
  function iso(d) { return d.toISOString().slice(0, 10); }
  function tgl(s) { return new Date(s + "T00:00:00Z"); }
  function geser(s, n) { return iso(new Date(tgl(s).getTime() + n * HARI)); }
  function selisih(a, b) { return Math.round((tgl(a) - tgl(b)) / HARI); }
  function hariIniWIB() { return iso(new Date(Date.now() + 7 * 3600000)); }
  function paskah(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      n = h + l - 7 * m + 114;
    return y + "-" + String(Math.floor(n / 31)).padStart(2, "0") + "-" + String((n % 31) + 1).padStart(2, "0");
  }
  function tema(hari) {
    hari = hari || hariIniWIB();
    var y = +hari.slice(0, 4), md = hari.slice(5), calon = [];
    function cek(key, dari, sampai, h) { if (hari >= dari && hari <= sampai) calon.push({ key: key, jarak: Math.abs(selisih(hari, h)) }); }
    cek("natal", y + "-12-01", y + "-12-26", y + "-12-25");
    if (md >= "12-27") cek("tahunbaru", y + "-12-27", y + "-12-31", (y + 1) + "-01-01");
    if (md <= "01-03") cek("tahunbaru", y + "-01-01", y + "-01-03", y + "-01-01");
    cek("agustus", y + "-08-01", y + "-08-31", y + "-08-17");
    var p = paskah(y);
    cek("paskah", geser(p, -10), geser(p, 3), p);
    [y, y + 1].forEach(function (th) {
      var t = TGL[th]; if (!t) return;
      cek("imlek", geser(t.imlek, -14), geser(t.imlek, 14), t.imlek);
      cek("ramadan", geser(t.ramadan, -3), geser(t.fitri, -3), t.ramadan);
      cek("lebaran", geser(t.fitri, -2), geser(t.fitri, 10), t.fitri);
    });
    if (!calon.length) return null;
    calon.sort(function (a, b) { return a.jarak - b.jarak; });
    return calon[0].key;
  }


  /* ---------------- Gambar (SVG buatan sendiri) ---------------- */
  function url(s) { return "url(\"data:image/svg+xml;charset=utf-8," + encodeURIComponent(s) + "\")"; }
  function S(w, h, isi) { return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '">' + isi + "</svg>"; }

  var ART = {
    topiSanta: S(30, 24, '<path d="M3 19 C6 8 14 2 22 4 C26 5 27 10 26 14 L19 12 C16 13 12 16 9 19 Z" fill="#d62828"/><path d="M22 4 C27 5 29 9 28 13" fill="none" stroke="#b71c1c" stroke-width="1.2"/><circle cx="27" cy="15" r="3.2" fill="#fff" stroke="#e5e7eb" stroke-width=".6"/><rect x="1" y="17" width="20" height="6" rx="3" fill="#fff" stroke="#e5e7eb" stroke-width=".6" transform="rotate(-8 11 20)"/>'),
    telingaKelinci: S(30, 26, '<ellipse cx="9" cy="12" rx="4.6" ry="11" fill="#fff" stroke="#e9d5ff" stroke-width="1" transform="rotate(-14 9 12)"/><ellipse cx="9" cy="13" rx="2.2" ry="8" fill="#f9a8d4" transform="rotate(-14 9 12)"/><ellipse cx="21" cy="12" rx="4.6" ry="11" fill="#fff" stroke="#e9d5ff" stroke-width="1" transform="rotate(12 21 12)"/><ellipse cx="21" cy="13" rx="2.2" ry="8" fill="#f9a8d4" transform="rotate(12 21 12)"/>'),
    topiPesta: S(24, 26, '<polygon points="12,2 21,23 3,23" fill="#f5c542"/><path d="M7.5 13 L16.5 13 M5.5 18 L18.5 18" stroke="#1e3a8a" stroke-width="2.2"/><circle cx="12" cy="2.6" r="2.6" fill="#ef4444"/>'),
    lampionMini: S(18, 26, '<line x1="9" y1="0" x2="9" y2="5" stroke="#b8860b"/><rect x="6" y="4" width="6" height="2" fill="#d4a017"/><ellipse cx="9" cy="13" rx="7.5" ry="7" fill="#d62d20"/><path d="M9 6 V20" stroke="#9b1c13" stroke-width=".8"/><rect x="6" y="19.5" width="6" height="2" fill="#d4a017"/><path d="M9 21 V26" stroke="#f5c542" stroke-width="1.4"/>'),
    bulanMini: S(22, 22, '<path d="M14 2 A9.5 9.5 0 1 0 14 20 A7.6 7.6 0 1 1 14 2 Z" fill="#f5c542"/><polygon points="16,6 17,8.6 19.7,8.7 17.6,10.4 18.3,13 16,11.5 13.7,13 14.4,10.4 12.3,8.7 15,8.6" fill="#f5c542"/>'),
    ketupatMini: S(20, 26, '<line x1="10" y1="0" x2="10" y2="6" stroke="#a16207"/><g transform="rotate(45 10 14)"><rect x="4.5" y="8.5" width="11" height="11" fill="#65a30d" stroke="#3f6212" stroke-width=".7"/><path d="M4.5 12.2 H15.5 M4.5 15.8 H15.5 M8.2 8.5 V19.5 M11.8 8.5 V19.5" stroke="#d9f99d" stroke-width="1"/></g><path d="M10 21 Q8 24 9 26 M10 21 Q12 24 11 26" stroke="#4d7c0f" fill="none"/>'),
    benderaMini: S(22, 22, '<line x1="3" y1="1" x2="3" y2="22" stroke="#6b7280" stroke-width="1.6"/><path d="M4 2 Q11 0 20 3 V8 Q11 5 4 7 Z" fill="#dc2626"/><path d="M4 7 Q11 5 20 8 V13 Q11 10 4 12 Z" fill="#fff" stroke="#e5e7eb" stroke-width=".4"/>'),
    kepingSalju: S(16, 16, '<g stroke="currentColor" stroke-width="1.4" stroke-linecap="round" fill="none"><path d="M8 1 V15 M1.9 4.5 L14.1 11.5 M1.9 11.5 L14.1 4.5"/><path d="M6 2.5 L8 4.2 L10 2.5 M6 13.5 L8 11.8 L10 13.5"/></g>'),
    kereta: S(150, 44,
      '<g fill="#8b5a2b"><ellipse cx="18" cy="24" rx="11" ry="5"/><path d="M26 21 l5 -7 l2 1 l-4 7z"/></g><path d="M29 16 l-3 -6 M31 15 l2 -7" stroke="#8b5a2b" stroke-width="1.6" fill="none"/><path d="M10 27 l-4 8 M14 28 l0 8 M22 28 l3 8 M26 27 l5 7" stroke="#8b5a2b" stroke-width="1.8"/><circle cx="32.5" cy="15" r="1.6" fill="#ef4444"/>' +
      '<g fill="#a0682e"><ellipse cx="54" cy="25" rx="11" ry="5"/><path d="M62 22 l5 -7 l2 1 l-4 7z"/></g><path d="M65 17 l-3 -6 M67 16 l2 -7" stroke="#a0682e" stroke-width="1.6" fill="none"/><path d="M46 28 l-4 8 M50 29 l0 8 M58 29 l3 8 M62 28 l5 7" stroke="#a0682e" stroke-width="1.8"/>' +
      '<path d="M28 23 Q50 28 84 27 M64 24 Q76 27 84 27" stroke="#b8860b" stroke-width="1" fill="none"/>' +
      '<path d="M84 18 H128 Q136 18 136 26 V30 H90 Q84 30 84 24 Z" fill="#c62828"/><path d="M82 34 H138 Q144 34 144 30" stroke="#d4a017" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M88 30 V34 M130 30 V34" stroke="#d4a017" stroke-width="2"/>' +
      '<circle cx="114" cy="10" r="5" fill="#f2c9a0"/><path d="M108 8 Q114 -2 121 7 Z" fill="#d62828"/><circle cx="121" cy="7" r="1.8" fill="#fff"/><path d="M109 12 Q114 18 119 12 Z" fill="#fff"/><rect x="107" y="14" width="14" height="6" rx="2" fill="#d62828"/>' +
      '<rect x="92" y="10" width="11" height="9" rx="1.5" fill="#2e8b57"/><path d="M92 14 H103 M97.5 10 V19" stroke="#f5c542" stroke-width="1.4"/>'),
    kelinci: S(70, 44,
      '<ellipse cx="30" cy="30" rx="15" ry="10" fill="#fff" stroke="#d6d3e0" stroke-width="1"/><circle cx="15" cy="30" r="4" fill="#fff" stroke="#d6d3e0"/>' +
      '<circle cx="44" cy="21" r="8" fill="#fff" stroke="#d6d3e0"/><ellipse cx="42" cy="7" rx="2.6" ry="8" fill="#fff" stroke="#d6d3e0" transform="rotate(-12 42 7)"/><ellipse cx="48" cy="8" rx="2.6" ry="8" fill="#fff" stroke="#d6d3e0" transform="rotate(14 48 8)"/>' +
      '<ellipse cx="42" cy="8" rx="1.1" ry="5.5" fill="#f9a8d4" transform="rotate(-12 42 7)"/><circle cx="47" cy="20" r="1.3" fill="#1f2937"/><circle cx="51.5" cy="23" r="1.2" fill="#f472b6"/>' +
      '<path d="M22 38 q4 4 10 2 M34 38 q4 4 9 1" stroke="#d6d3e0" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '<path d="M52 28 h14 l-2 10 h-10 z" fill="#c08457"/><path d="M53 28 q6 -9 12 0" stroke="#a16207" stroke-width="1.4" fill="none"/><ellipse cx="56" cy="27" rx="2.6" ry="3.4" fill="#fbcfe8"/><ellipse cx="61" cy="26.5" rx="2.6" ry="3.4" fill="#bfdbfe"/>'),
    naga: S(170, 40,
      '<path d="M18 22 C32 8 46 34 60 20 C74 6 88 34 102 20 C116 6 128 30 138 20" fill="none" stroke="#d62828" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M18 22 C32 8 46 34 60 20 C74 6 88 34 102 20 C116 6 128 30 138 20" fill="none" stroke="#f5c542" stroke-width="2.4" stroke-dasharray="3 5" stroke-linecap="round"/>' +
      '<path d="M10 24 l-8 -6 l3 8 l-4 6 z" fill="#f5c542"/>' +
      '<path d="M136 12 Q150 6 160 14 Q166 20 158 26 L144 28 Q136 26 136 20 Z" fill="#d62828"/><circle cx="152" cy="15" r="2.4" fill="#fff"/><circle cx="152.6" cy="15" r="1.2" fill="#111"/>' +
      '<path d="M142 11 l-4 -8 M148 10 l1 -9" stroke="#f5c542" stroke-width="2" stroke-linecap="round"/><path d="M158 24 q6 2 10 -2 M156 27 q5 5 11 3" stroke="#f5c542" stroke-width="1.4" fill="none"/>'),
    mobil: S(96, 46,
      '<rect x="22" y="2" width="44" height="9" rx="2" fill="#f59e0b"/><rect x="30" y="0" width="12" height="4" rx="1" fill="#16a34a"/><path d="M26 11 V14 M62 11 V14" stroke="#374151" stroke-width="1.5"/>' +
      '<path d="M8 32 V24 Q8 20 12 20 L22 14 H62 L74 22 H84 Q90 22 90 28 V32 Z" fill="#16a34a"/><path d="M26 17 H44 V23 H20 Z M48 17 H60 L68 23 H48 Z" fill="#bae6fd"/>' +
      '<circle cx="26" cy="33" r="7" fill="#1f2937"/><circle cx="26" cy="33" r="2.6" fill="#d1d5db"/><circle cx="72" cy="33" r="7" fill="#1f2937"/><circle cx="72" cy="33" r="2.6" fill="#d1d5db"/>' +
      '<rect x="86" y="25" width="4" height="3" fill="#fde68a"/><g transform="translate(4 18) rotate(45 5 5)"><rect x="1" y="1" width="8" height="8" fill="#65a30d"/></g>'),
    karung: S(46, 52,
      '<circle cx="23" cy="8" r="6" fill="#c68642"/><path d="M17 6 Q23 0 29 6" fill="#1f2937"/><rect x="18" y="13" width="10" height="9" rx="2" fill="#dc2626"/>' +
      '<path d="M12 20 Q23 16 34 20 L36 44 Q23 50 10 44 Z" fill="#c8a165" stroke="#8b6b3d" stroke-width="1"/><path d="M14 26 H32 M13 33 H33" stroke="#a8844c" stroke-width="1"/>' +
      '<path d="M14 21 l-6 -6 M32 21 l6 -6" stroke="#c68642" stroke-width="3" stroke-linecap="round"/>'),
    koin: S(14, 14, '<circle cx="7" cy="7" r="6.2" fill="#f5c542" stroke="#b8860b" stroke-width="1"/><rect x="5" y="5" width="4" height="4" fill="none" stroke="#b8860b" stroke-width="1.2"/>'),
    bintang: S(12, 12, '<path d="M6 0 L7.3 4.7 L12 6 L7.3 7.3 L6 12 L4.7 7.3 L0 6 L4.7 4.7 Z" fill="#facc15"/>')
  };

  function lampu(warna, offset) {
    var b = "";
    for (var i = 0; i < 3; i++) { var x = 12 + i * 24 + (offset ? 12 : 0); b += '<line x1="' + x + '" y1="7" x2="' + x + '" y2="10" stroke="#475569"/><ellipse cx="' + x + '" cy="13.5" rx="3" ry="4.2" fill="' + warna[(i + (offset ? 1 : 0)) % warna.length] + '"/>'; }
    return url(S(72, 20, b));
  }
  function bolaCemara() {
    return url(S(72, 30,
      '<path d="M0 3 Q18 18 36 3 Q54 18 72 3" fill="none" stroke="#14532d" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M0 3 Q18 18 36 3 Q54 18 72 3" fill="none" stroke="#2f855a" stroke-width="5" stroke-dasharray="1.5 2.5" stroke-linecap="round"/>' +
      '<path d="M0 3 Q18 18 36 3 Q54 18 72 3" fill="none" stroke="#86efac" stroke-width="1" stroke-dasharray="1 4" opacity=".7"/>' +
      '<line x1="18" y1="11" x2="18" y2="16" stroke="#b8860b"/><circle cx="18" cy="21" r="5" fill="#c62828"/><path d="M13.4 20 Q18 18 22.6 20" stroke="#fff" stroke-width=".8" opacity=".7" fill="none"/>' +
      '<line x1="54" y1="11" x2="54" y2="14" stroke="#b8860b"/><circle cx="54" cy="18.5" r="4" fill="#1d4ed8"/><circle cx="52.6" cy="17" r="1.1" fill="#fff" opacity=".7"/>'));
  }
  function LAMPION(w) {
    return S(34, 58, '<line x1="17" y1="0" x2="17" y2="10" stroke="#b8860b" stroke-width="1.2"/><rect x="11" y="9" width="12" height="4" rx="1" fill="#d4a017"/><ellipse cx="17" cy="25" rx="14" ry="12.5" fill="' + w + '"/>' +
      '<ellipse cx="17" cy="25" rx="7" ry="12.5" fill="none" stroke="#9b1c13" stroke-width=".9"/><path d="M17 12.5 V37.5" stroke="#9b1c13" stroke-width=".9"/><ellipse cx="11" cy="20" rx="3" ry="5" fill="#fff" opacity=".18"/>' +
      '<rect x="11" y="36.5" width="12" height="4" rx="1" fill="#d4a017"/><path d="M13 40 V54 M17 40 V57 M21 40 V54" stroke="#f5c542" stroke-width="1.2"/><circle cx="17" cy="25" r="4.2" fill="none" stroke="#f5c542" stroke-width="1.4"/><path d="M14.6 25 H19.4 M17 22.6 V27.4" stroke="#f5c542" stroke-width="1.2"/>');
  }
  function FANUS(w, kaca) {
    return S(30, 56, '<line x1="15" y1="0" x2="15" y2="8" stroke="#b8860b"/><path d="M9 8 H21 L23 14 H7 Z" fill="#b8860b"/><path d="M7 14 H23 L25 34 L15 43 L5 34 Z" fill="' + w + '" stroke="#b8860b" stroke-width="1.4"/>' +
      '<path d="M10 17 H20 L21 32 L15 37.5 L9 32 Z" fill="' + kaca + '"/><path d="M15 17 V37" stroke="#b8860b" stroke-width=".8"/><path d="M15 43 V54" stroke="#b8860b" stroke-width="1.6"/><circle cx="15" cy="55" r="1.6" fill="#b8860b"/>');
  }
  function KETUPAT(s) {
    return S(Math.round(34 * s), Math.round(54 * s), '<g transform="scale(' + s + ')"><line x1="17" y1="0" x2="17" y2="12" stroke="#a16207" stroke-width="1.2"/>' +
      '<g transform="rotate(45 17 26)"><rect x="8" y="17" width="18" height="18" fill="#65a30d" stroke="#3f6212" stroke-width=".8"/>' +
      '<path d="M8 23 H26 M8 29 H26 M14 17 V35 M20 17 V35" stroke="#d9f99d" stroke-width="1.4"/></g>' +
      '<path d="M17 38 Q13 45 15 52 M17 38 Q21 45 19 52" stroke="#4d7c0f" stroke-width="1.5" fill="none"/></g>');
  }
  var nTelur = 0;
  function TELUR(dasar, garis, pola) {
    var id = "hbt" + (nTelur++);
    var p = pola === 1 ? '<path d="M4 18 Q14 13 24 18 M4.5 25 Q14 30 23.5 25" stroke="' + garis + '" stroke-width="2.2" fill="none"/><path d="M6 21.5 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2" stroke="#fff" stroke-width="1.2" fill="none"/>'
      : pola === 2 ? '<circle cx="9" cy="16" r="1.8" fill="' + garis + '"/><circle cx="18" cy="14" r="1.8" fill="' + garis + '"/><circle cx="14" cy="22" r="2" fill="#fff"/><circle cx="8" cy="27" r="1.8" fill="' + garis + '"/><circle cx="20" cy="26" r="1.8" fill="' + garis + '"/>'
        : '<path d="M4 20 Q9 15 14 20 Q19 25 24 20" stroke="' + garis + '" stroke-width="2" fill="none"/><path d="M5 27 Q9.5 23 14 27 Q18.5 31 23 27" stroke="#fff" stroke-width="1.6" fill="none"/><circle cx="14" cy="11" r="1.6" fill="#fff"/>';
    var bentuk = "M14 6 C22 6 26 18 26 25 C26 33 20 38 14 38 C8 38 2 33 2 25 C2 18 6 6 14 6 Z";
    return S(28, 42, '<line x1="14" y1="0" x2="14" y2="6" stroke="#a8a29e"/><path d="' + bentuk + '" fill="' + dasar + '"/>' +
      '<clipPath id="' + id + '"><path d="' + bentuk + '"/></clipPath><g clip-path="url(#' + id + ')">' + p + "</g>" +
      '<ellipse cx="9.5" cy="15" rx="2.4" ry="4" fill="#fff" opacity=".35"/>');
  }
  function BENDERA() {
    return S(36, 40, '<line x1="4" y1="0" x2="4" y2="40" stroke="#6b7280" stroke-width="2"/><path d="M5 3 Q19 0 34 5 V13 Q19 9 5 12 Z" fill="#dc2626"/><path d="M5 12 Q19 9 34 13 V21 Q19 17 5 20 Z" fill="#fff" stroke="#e5e7eb" stroke-width=".5"/>');
  }

  /* ---------------- Gambar tambahan v3: adegan bawah & parade ---------------- */
  /* Kaki/tangan berayun: kelas hb-k1 / hb-k2 (berputar dari pangkalnya). Salju: kelas hb-sj (warna ikut mode terang/gelap). */
  function skala(f, svg) { return svg.replace(/width="(\d+)" height="(\d+)"/, function (m, w, h) { return 'width="' + Math.round(w * f) + '" height="' + Math.round(h * f) + '"'; }); }
  function ORANG(x, y, o) {
    o = o || {};
    var k = o.kulit || "#e0ac69", b = o.baju || "#dc2626", c = o.celana || "#1f2937", r = o.rambut || "#1f2937";
    var s = '<g transform="translate(' + x + " " + y + ')' + (o.miring ? " rotate(" + o.miring + " 16 44)" : "") + '">';
    var kk1 = o.diam ? "" : ' class="hb-k1"', kk2 = o.diam ? "" : ' class="hb-k2"';
    s += '<line' + kk1 + ' x1="13" y1="30" x2="13" y2="44" stroke="' + c + '" stroke-width="4.2" stroke-linecap="round"/>';
    s += '<line' + kk2 + ' x1="18" y1="30" x2="18" y2="44" stroke="' + c + '" stroke-width="4.2" stroke-linecap="round"/>';
    s += '<rect x="8" y="17" width="15" height="15" rx="4.5" fill="' + b + '"/>';
    if (o.garisBaju) s += '<path d="M8 24 H23" stroke="' + o.garisBaju + '" stroke-width="2"/>';
    s += '<circle cx="16" cy="10" r="8" fill="' + k + '"/>';
    if (o.topi === "hijab") s += '<path d="M6.5 12 Q6 1 16 1 Q26 1 25.5 12 L26 21 Q16 25 6 21 Z" fill="' + (o.hijab || "#7c3aed") + '"/><ellipse cx="17.5" cy="11" rx="5.6" ry="6.2" fill="' + k + '"/>';
    else if (o.topi === "peci") s += '<path d="M8.5 6.5 Q16 1.5 23.5 6.5 V9.5 H8.5 Z" fill="#111827"/><path d="M8 9 Q8.5 12 10 13" stroke="' + r + '" stroke-width="2" fill="none"/>';
    else if (o.topi === "helm") s += '<path d="M6.5 11 Q7 0 17 0 Q26 1 25.5 10 H20 Q18 6 12 7 Z" fill="' + (o.helm || "#2563eb") + '"/><rect x="19" y="6" width="7" height="3" rx="1" fill="#bae6fd"/>';
    else if (o.topi === "caping") s += '<path d="M3 8 L16 -1 L29 8 Z" fill="#d6a756" stroke="#a16207" stroke-width=".8"/>';
    else s += '<path d="M8 9.5 Q8.5 1 17 1 Q25 1.5 24 9 Q20 5 15 6 Q11 6.5 8 9.5 Z" fill="' + r + '"/>';
    if (o.ikat) s += '<rect x="8" y="5" width="16" height="2.6" fill="' + o.ikat + '"/><path d="M8.5 6 l-4 3 M8.5 6 l-3.5 -2" stroke="' + o.ikat + '" stroke-width="1.6"/>';
    s += '<circle cx="20.5" cy="10" r="1.25" fill="#1f2937"/><path d="M19 14 Q21 15.2 23 14" stroke="#7c2d12" stroke-width=".9" fill="none"/><circle cx="22.5" cy="12.4" r="1.2" fill="#f87171" opacity=".45"/>';
    if (o.tangan) s += o.tangan; else s += '<line' + kk1 + ' x1="15.5" y1="19" x2="15.5" y2="30" stroke="' + k + '" stroke-width="3.2" stroke-linecap="round"/>';
    return s + "</g>";
  }
  function RODA(cx, cy, r, warna) {
    return '<g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#1f2937" stroke-width="3.4"/><g class="hb-putar"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 1.6) + '" fill="none" stroke="transparent"/>' +
      '<path d="M' + (cx - r + 2) + " " + cy + " H" + (cx + r - 2) + " M" + cx + " " + (cy - r + 2) + " V" + (cy + r - 2) + '" stroke="' + (warna || "#9ca3af") + '" stroke-width="1.3"/></g><circle cx="' + cx + '" cy="' + cy + '" r="2" fill="#6b7280"/></g>';
  }
  function KADO(x, y, w, h, isi, pita) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="1.5" fill="' + isi + '"/><rect x="' + (x + w / 2 - 2) + '" y="' + y + '" width="4" height="' + h + '" fill="' + pita + '"/>' +
      '<rect x="' + x + '" y="' + (y + h * 0.38) + '" width="' + w + '" height="3.4" fill="' + pita + '"/><path d="M' + (x + w / 2) + " " + y + " q-6 -6 -8 -1 q2 3 8 1 q6 -6 8 -1 q-2 3 -8 1" + '" fill="' + pita + '"/>';
  }
  function TELURD(x, y, s, dasar, garis) {
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><path d="M8 0 C13 0 16 8 16 13 C16 18 12.5 21 8 21 C3.5 21 0 18 0 13 C0 8 3 0 8 0Z" fill="' + dasar + '"/>' +
      '<path d="M1 10 Q8 6 15 10 M1.2 15 Q8 19 14.8 15" stroke="' + garis + '" stroke-width="1.8" fill="none"/><circle cx="5" cy="6" r="1.6" fill="#fff" opacity=".5"/></g>';
  }
  function BEDUG(x, y) {
    return '<g transform="translate(' + x + " " + y + ')"><path d="M14 52 L6 78 M66 52 L74 78 M10 66 H70" stroke="#57331a" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="12" y="8" width="56" height="46" rx="6" fill="#9a3412"/><path d="M12 18 H68 M12 44 H68" stroke="#7c2d12" stroke-width="2"/>' +
      '<g fill="#fde68a">' + [16, 24, 32, 40, 48, 56, 64].map(function (a) { return '<circle cx="' + a + '" cy="13" r="1.4"/><circle cx="' + a + '" cy="49" r="1.4"/>'; }).join("") + "</g>" +
      '<ellipse cx="12" cy="31" rx="12" ry="24" fill="#fef3c7" stroke="#78350f" stroke-width="3"/><ellipse cx="12" cy="31" rx="7" ry="16" fill="none" stroke="#e7d3a2" stroke-width="1"/>' +
      '<path d="M74 4 L90 30" stroke="#78350f" stroke-width="4" stroke-linecap="round"/><circle cx="72" cy="2" r="4" fill="#78350f"/></g>';
  }
  function OBOR(x, y) {
    return '<g transform="translate(' + x + " " + y + ')"><rect x="6" y="18" width="6" height="62" rx="2" fill="#a3a34a"/><path d="M6 34 H12 M6 52 H12 M6 70 H12" stroke="#65662a" stroke-width="1.2"/>' +
      '<rect x="4" y="13" width="10" height="8" rx="2" fill="#57331a"/><g class="hb-api"><path d="M9 -6 Q18 4 13 12 Q9 16 5 12 Q0 5 9 -6Z" fill="#f97316"/><path d="M9 1 Q13 6 11 11 Q9 13 7 11 Q5 7 9 1Z" fill="#fde047"/></g></g>';
  }

  var SENI = {
    /* ---- Natal ---- */
    natalKiri: S(214, 120,
      '<path class="hb-sj" d="M0 120 V96 C28 84 64 82 104 88 C146 94 178 96 214 104 V120 Z"/>' +
      '<g><rect x="23" y="86" width="7" height="10" fill="#7c4a1e"/><polygon points="26.5,34 45,62 8,62" fill="#166534"/><polygon points="26.5,48 49,78 4,78" fill="#15803d"/><polygon points="26.5,62 52,90 1,90" fill="#166534"/>' +
      '<path class="hb-sj" d="M19 45 L26.5 34 L34 45 Q30 42 26.5 46 Q23 42 19 45Z M14 64 Q20 58 26.5 62 Q33 57 39 64 Q32 61 26.5 65 Q21 61 14 64Z"/>' +
      '<circle class="hb-kd" cx="20" cy="70" r="2" fill="#facc15"/><circle class="hb-kd2" cx="34" cy="76" r="2" fill="#f87171"/><circle class="hb-kd" cx="27" cy="54" r="1.8" fill="#60a5fa"/></g>' +
      '<g><circle class="hb-sj" cx="98" cy="86" r="23"/><circle class="hb-sj" cx="98" cy="54" r="16.5"/><circle class="hb-sj" cx="98" cy="29" r="12.5"/>' +
      '<path class="hb-lambai" d="M112 50 L134 36 M126 41 L131 33" stroke="#6b3f1d" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
      '<path d="M84 51 L62 41 M70 44 L64 37" stroke="#6b3f1d" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
      '<rect x="85" y="16" width="26" height="4.5" rx="1.5" fill="#1f2937"/><rect x="90" y="0" width="16" height="18" rx="2" fill="#1f2937"/><rect x="90" y="12" width="16" height="3.4" fill="#dc2626"/>' +
      '<circle cx="93.5" cy="27" r="1.7" fill="#1f2937"/><circle cx="102" cy="27" r="1.7" fill="#1f2937"/><path d="M98 30.5 L111 33 L98 34.4Z" fill="#f97316"/>' +
      '<path d="M92 36.5 Q97 39.5 103 36.5" stroke="#1f2937" stroke-width="1.4" stroke-dasharray=".1 2.6" stroke-linecap="round" fill="none"/>' +
      '<rect x="84.5" y="39.5" width="27" height="7" rx="3.5" fill="#dc2626"/><path d="M102 45 L106 63 L112.5 61.5 L108 44Z" fill="#b91c1c"/><path d="M104 52 H109.5 M105 57 H110.5" stroke="#fff" stroke-width="1.3"/>' +
      '<circle cx="98" cy="52" r="2" fill="#1f2937"/><circle cx="98" cy="60" r="2" fill="#1f2937"/><circle cx="98" cy="80" r="2.2" fill="#1f2937"/><circle cx="98" cy="90" r="2.2" fill="#1f2937"/></g>' +
      KADO(140, 84, 27, 22, "#2563eb", "#fde047") + KADO(170, 92, 22, 16, "#dc2626", "#fff") + KADO(146, 68, 16, 14, "#16a34a", "#fde047") +
      '<path class="hb-sj" d="M140 84 Q153 79 167 84 Z M170 92 Q181 88 192 92Z"/>'),
    natalKanan: S(206, 132,
      '<path class="hb-sj" d="M0 132 V112 C40 102 90 100 130 104 C164 107 188 104 206 100 V132 Z"/>' +
      '<rect x="116" y="102" width="14" height="14" fill="#7c4a1e"/>' +
      '<polygon points="123,14 152,52 94,52" fill="#166534"/><polygon points="123,32 162,78 84,78" fill="#15803d"/><polygon points="123,54 174,108 72,108" fill="#166534"/>' +
      '<path class="hb-sj" d="M110 31 L123 14 L136 31 Q130 27 123 32 Q116 27 110 31Z M98 55 Q110 47 123 52 Q136 47 148 55 Q136 51 123 56 Q110 51 98 55Z M88 82 Q104 73 123 78 Q142 73 158 82 Q142 78 123 83 Q104 78 88 82Z"/>' +
      '<path d="M102 44 Q123 54 146 42 M92 68 Q123 82 156 66 M82 94 Q123 108 166 92" stroke="#fbbf24" stroke-width="1.6" fill="none" stroke-dasharray="3 3"/>' +
      '<g><circle class="hb-kd" cx="112" cy="48" r="3.4" fill="#ef4444"/><circle class="hb-kd2" cx="134" cy="46" r="3.4" fill="#3b82f6"/><circle class="hb-kd2" cx="104" cy="72" r="3.6" fill="#facc15"/>' +
      '<circle class="hb-kd" cx="124" cy="76" r="3.8" fill="#a855f7"/><circle class="hb-kd2" cx="146" cy="70" r="3.6" fill="#ef4444"/><circle class="hb-kd" cx="92" cy="98" r="3.8" fill="#3b82f6"/>' +
      '<circle class="hb-kd2" cx="116" cy="100" r="3.8" fill="#ef4444"/><circle class="hb-kd" cx="140" cy="100" r="3.8" fill="#facc15"/><circle class="hb-kd2" cx="160" cy="94" r="3.4" fill="#22c55e"/></g>' +
      '<polygon class="hb-kelip" points="123,1 126.6,9.5 135.5,10 128.6,15.8 130.8,24.6 123,19.8 115.2,24.6 117.4,15.8 110.5,10 119.4,9.5" fill="#facc15" stroke="#ca8a04" stroke-width=".8"/>' +
      KADO(56, 98, 26, 20, "#be123c", "#fde047") + KADO(84, 106, 20, 14, "#7c3aed", "#fff") + KADO(150, 104, 24, 16, "#0ea5e9", "#fff") + KADO(176, 96, 20, 22, "#16a34a", "#fecaca")),
    natalAlasT: S(140, 30, '<path d="M0 30 V16 C14 9 26 9 38 14 C52 20 62 8 80 10 C96 12 104 18 118 14 C128 11 134 13 140 16 V30 Z" fill="#e6eef8"/><path d="M0 16 C14 9 26 9 38 14 C52 20 62 8 80 10 C96 12 104 18 118 14 C128 11 134 13 140 16" fill="none" stroke="#8fb0d1" stroke-width="1.5"/><circle cx="30" cy="22" r="1" fill="#b6cbe0"/><circle cx="96" cy="24" r="1" fill="#b6cbe0"/>'),
    natalAlasG: S(140, 30, '<path d="M0 30 V16 C14 9 26 9 38 14 C52 20 62 8 80 10 C96 12 104 18 118 14 C128 11 134 13 140 16 V30 Z" fill="#f1f5f9"/><path d="M0 16 C14 9 26 9 38 14 C52 20 62 8 80 10 C96 12 104 18 118 14 C128 11 134 13 140 16" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="30" cy="22" r="1" fill="#cbd5e1"/><circle cx="96" cy="24" r="1" fill="#cbd5e1"/>'),

    /* ---- Tahun Baru ---- */
    tbKiri: S(150, 150,
      '<rect x="44" y="44" width="50" height="106" fill="#334155"/><polygon points="40,46 69,12 98,46" fill="#1e293b"/><circle cx="69" cy="9" r="3" fill="#f5c542"/>' +
      '<circle cx="69" cy="70" r="19" fill="#fef3c7" stroke="#f5c542" stroke-width="3"/>' +
      '<g stroke="#334155" stroke-width="1.6">' + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(function (a) { return '<line x1="69" y1="55" x2="69" y2="58.5" transform="rotate(' + a + ' 69 70)"/>'; }).join("") + "</g>" +
      '<path d="M69 70 V57 M69 70 V60" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/><circle cx="69" cy="70" r="2.2" fill="#dc2626"/>' +
      '<g fill="#fde68a"><rect x="52" y="100" width="7" height="10" rx="1"/><rect x="79" y="100" width="7" height="10" rx="1"/><rect x="52" y="120" width="7" height="10" rx="1"/><rect x="79" y="120" width="7" height="10" rx="1" class="hb-kd"/></g>' +
      '<rect x="62" y="132" width="14" height="18" rx="7" fill="#1e293b"/>' +
      '<g class="hb-bob"><path d="M100 150 L132 118 L140 126Z" fill="#f5c542"/><path d="M110 140 L120 130 M118 146 L128 136" stroke="#1d4ed8" stroke-width="3"/><circle cx="138" cy="120" r="5" fill="#ef4444"/><path d="M138 120 q8 -6 6 -14" stroke="#ef4444" stroke-width="1.6" fill="none"/></g>'),
    tbKanan: S(160, 150,
      '<g class="hb-bob"><path d="M70 64 Q76 100 96 146 M94 62 Q92 100 96 146 M118 66 Q108 104 96 146 M46 76 Q66 110 96 146" stroke="#94a3b8" stroke-width="1" fill="none"/>' +
      '<ellipse cx="70" cy="40" rx="17" ry="21" fill="#ef4444"/><ellipse cx="94" cy="34" rx="17" ry="21" fill="#f5c542"/><ellipse cx="118" cy="44" rx="16" ry="20" fill="#3b82f6"/><ellipse cx="46" cy="58" rx="15" ry="19" fill="#a855f7"/>' +
      '<g fill="#fff" opacity=".4"><ellipse cx="64" cy="32" rx="4" ry="7"/><ellipse cx="88" cy="26" rx="4" ry="7"/><ellipse cx="112" cy="36" rx="4" ry="7"/><ellipse cx="41" cy="51" rx="3.6" ry="6"/></g>' +
      '<g fill="#475569"><path d="M68 61 l2 3 l2 -3z"/><path d="M92 55 l2 3 l2 -3z"/><path d="M116 64 l2 3 l2 -3z"/><path d="M44 77 l2 3 l2 -3z"/></g></g>' +
      KADO(118, 128, 24, 20, "#f5c542", "#1d4ed8") +
      '<g><rect x="20" y="140" width="5" height="3" fill="#ef4444" transform="rotate(20 22 141)"/><rect x="40" y="144" width="5" height="3" fill="#3b82f6" transform="rotate(-30 42 145)"/><rect x="60" y="141" width="5" height="3" fill="#22c55e"/><rect x="150" y="144" width="5" height="3" fill="#f5c542" transform="rotate(40 152 145)"/></g>'),
    tbAlas: (function () {
      var b = '<rect x="0" y="30" width="180" height="12" fill="#1e293b"/>', x = 0, h = [22, 14, 28, 18, 34, 12, 24, 16, 30, 20], w = [16, 20, 14, 22, 16, 18, 14, 20, 16, 24];
      for (var i = 0; i < h.length && x < 180; i++) {
        b += '<rect x="' + x + '" y="' + (42 - h[i]) + '" width="' + w[i] + '" height="' + h[i] + '" fill="' + (i % 2 ? "#1e293b" : "#273449") + '"/>';
        for (var yy = 42 - h[i] + 4; yy < 38; yy += 6) for (var xx = x + 3; xx < x + w[i] - 3; xx += 5) if ((xx + yy + i) % 3) b += '<rect x="' + xx + '" y="' + yy + '" width="2" height="2.4" fill="#fde68a" opacity="' + ((xx * yy) % 5 ? ".85" : ".35") + '"/>';
        x += w[i];
      }
      return S(180, 42, b);
    })(),

    /* ---- Imlek ---- */
    imlekKiri: S(184, 124,
      '<path d="M44 98 H104 L96 124 H52Z" fill="#b91c1c"/><rect x="40" y="94" width="68" height="7" rx="2" fill="#d4a017"/><rect x="66" y="104" width="16" height="14" rx="2" fill="#f5c542"/><path d="M70 108 h8 M74 105 v10 M70 113 h8" stroke="#b91c1c" stroke-width="1.4"/>' +
      '<path d="M74 94 V60" stroke="#57331a" stroke-width="4"/>' +
      '<g class="hb-ayunb"><circle cx="74" cy="52" r="30" fill="#15803d"/><circle cx="52" cy="62" r="18" fill="#166534"/><circle cx="96" cy="62" r="18" fill="#166534"/><circle cx="74" cy="30" r="18" fill="#16a34a"/>' +
      '<g fill="#fb923c">' + [[56, 40], [86, 34], [70, 56], [96, 54], [48, 62], [80, 70], [62, 26], [100, 68]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.4"/>'; }).join("") + "</g>" +
      '<g><rect x="60" y="62" width="9" height="13" rx="1.5" fill="#dc2626" stroke="#f5c542" stroke-width=".8"/><rect x="90" y="42" width="9" height="13" rx="1.5" fill="#dc2626" stroke="#f5c542" stroke-width=".8"/><circle cx="64.5" cy="68" r="2" fill="#f5c542"/><circle cx="94.5" cy="48" r="2" fill="#f5c542"/></g></g>' +
      '<ellipse cx="150" cy="118" rx="30" ry="6" fill="#d4a017"/><ellipse cx="150" cy="115" rx="27" ry="4.5" fill="#f5c542"/>' +
      '<g fill="#f97316" stroke="#c2410c" stroke-width=".8"><circle cx="134" cy="108" r="8"/><circle cx="150" cy="108" r="8"/><circle cx="166" cy="108" r="8"/><circle cx="142" cy="96" r="8"/><circle cx="158" cy="96" r="8"/><circle cx="150" cy="84" r="8"/></g>' +
      '<path d="M150 76 q6 -6 10 -2 q-4 4 -10 2" fill="#16a34a"/>'),
    imlekKanan: S(196, 140,
      '<path d="M196 140 Q170 110 160 80 Q150 50 120 30 M160 80 Q130 74 104 82 M170 106 Q190 80 186 50 M128 36 Q120 18 128 4" stroke="#4a2c17" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      [[120, 30], [104, 82], [186, 50], [128, 6], [150, 56], [140, 78], [176, 78], [114, 46], [180, 30], [160, 98]].map(function (p, i) {
        return '<g class="' + (i % 3 ? "hb-kelip2" : "hb-kelip") + '" transform="translate(' + p[0] + " " + p[1] + ')"><g fill="' + (i % 2 ? "#f9a8d4" : "#fbcfe8") + '"><circle cx="0" cy="-4" r="3.6"/><circle cx="3.8" cy="-1.2" r="3.6"/><circle cx="2.4" cy="3.3" r="3.6"/><circle cx="-2.4" cy="3.3" r="3.6"/><circle cx="-3.8" cy="-1.2" r="3.6"/></g><circle r="1.8" fill="#facc15"/></g>';
      }).join("") +
      '<path d="M20 132 Q40 144 60 132 L56 124 Q40 116 24 124Z" fill="#f5c542" stroke="#b8860b" stroke-width="1.2"/><ellipse cx="40" cy="122" rx="10" ry="6" fill="#facc15" stroke="#b8860b"/><ellipse cx="35" cy="120" rx="3" ry="2" fill="#fff" opacity=".6"/>' +
      '<g transform="rotate(-10 80 124)"><rect x="66" y="110" width="22" height="30" rx="2" fill="#dc2626"/><rect x="66" y="110" width="22" height="9" fill="#b91c1c"/><circle cx="77" cy="128" r="5" fill="none" stroke="#f5c542" stroke-width="1.6"/><path d="M74 128 h6 M77 125 v6" stroke="#f5c542" stroke-width="1.3"/></g>'),
    imlekAlas: S(80, 22, '<rect y="8" width="80" height="14" fill="#b91c1c"/><path d="M0 9 H80" stroke="#f5c542" stroke-width="2"/><g fill="none" stroke="#f5c542" stroke-width="1.2"><circle cx="20" cy="15.5" r="4.4"/><rect x="18" y="13.5" width="4" height="4"/><path d="M52 18 q4 -8 8 0 q4 -8 8 0"/></g>'),

    /* ---- Ramadan ---- */
    ramKiri: S(176, 124, BEDUG(14, 44) +
      '<g transform="translate(134 52)"><path d="M14 0 V10" stroke="#b8860b"/><path d="M6 10 H22 L25 18 H3Z" fill="#b8860b"/><path d="M3 18 H25 L27 46 L14 58 L1 46Z" fill="#0f766e" stroke="#b8860b" stroke-width="1.4"/>' +
      '<path class="hb-nyala" d="M7 22 H21 L22 44 L14 51 L6 44Z" fill="#fde68a"/><path d="M14 22 V50" stroke="#b8860b" stroke-width=".8"/><rect x="6" y="58" width="16" height="4" fill="#b8860b"/><rect x="4" y="62" width="20" height="10" rx="2" fill="#78350f"/></g>'),
    ramKanan: S(214, 136,
      '<path d="M34 18 A13 13 0 1 0 34 44 A10.4 10.4 0 1 1 34 18Z" fill="#facc15" class="hb-kelip2"/><polygon class="hb-kelip" points="44,24 45.6,28.3 50,28.5 46.6,31.3 47.8,35.6 44,33.1 40.2,35.6 41.4,31.3 38,28.5 42.4,28.3" fill="#facc15"/>' +
      '<rect x="52" y="84" width="124" height="52" fill="#0f766e"/><rect x="52" y="80" width="124" height="6" fill="#134e4a"/>' +
      '<path d="M72 82 Q114 16 156 82Z" fill="#f5c542" stroke="#ca8a04" stroke-width="2"/><path d="M86 76 Q114 40 142 76" stroke="#fde68a" stroke-width="2" fill="none" opacity=".7"/>' +
      '<path d="M114 38 V26" stroke="#ca8a04" stroke-width="2"/><path d="M118 18 A6 6 0 1 0 118 28 A4.6 4.6 0 1 1 118 18Z" fill="#facc15"/>' +
      '<g class="hb-nyala" fill="#fde68a"><path d="M66 128 V104 Q72 96 78 104 V128Z"/><path d="M150 128 V104 Q156 96 162 104 V128Z"/><path d="M90 102 Q95 95 100 102 V112 H90Z"/><path d="M128 102 Q133 95 138 102 V112 H128Z"/></g>' +
      '<path d="M104 136 V112 Q114 100 124 112 V136Z" fill="#134e4a"/>' +
      '<rect x="184" y="30" width="16" height="106" fill="#0f766e"/><rect x="180" y="60" width="24" height="5" fill="#134e4a"/><path d="M182 32 Q192 6 202 32Z" fill="#f5c542" stroke="#ca8a04"/><path d="M192 12 V4" stroke="#ca8a04" stroke-width="1.6"/>' +
      '<g class="hb-nyala" fill="#fde68a"><rect x="189" y="42" width="6" height="10" rx="3"/><rect x="189" y="76" width="6" height="12" rx="3"/><rect x="189" y="100" width="6" height="12" rx="3"/></g>'),
    ramAlas: S(96, 22, '<rect y="8" width="96" height="14" fill="#115e59"/><path d="M0 8.5 H96" stroke="#d4a017" stroke-width="1.6"/>' +
      '<g fill="#facc15"><path d="M24 15 l2 -4 l2 4 l4 -1.5 l-2 4 l2 3.5 l-4 -1 l-2 4 l-2 -4 l-4 1 l2 -3.5 l-2 -4z" transform="translate(0 -1.5)"/><path d="M72 15 l2 -4 l2 4 l4 -1.5 l-2 4 l2 3.5 l-4 -1 l-2 4 l-2 -4 l-4 1 l2 -3.5 l-2 -4z" transform="translate(0 -1.5)"/></g><g fill="#5eead4" opacity=".6"><circle cx="48" cy="15" r="1.6"/><circle cx="0" cy="15" r="1.6"/><circle cx="96" cy="15" r="1.6"/></g>'),

    /* ---- Lebaran ---- */
    lebKiri: S(180, 126, BEDUG(10, 46) + OBOR(128, 44) + OBOR(152, 52) +
      '<g transform="translate(104 98)"><g transform="rotate(45 9 9)"><rect x="2" y="2" width="14" height="14" fill="#65a30d" stroke="#3f6212" stroke-width=".8"/><path d="M2 7 H16 M2 11 H16 M7 2 V16 M11 2 V16" stroke="#d9f99d" stroke-width="1.1"/></g></g>'),
    lebKanan: S(210, 124,
      '<rect x="20" y="92" width="176" height="8" rx="2" fill="#92400e"/><path d="M32 100 V124 M184 100 V124" stroke="#78350f" stroke-width="6"/><rect x="20" y="88" width="176" height="5" fill="#fef3c7"/><path d="M20 93 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6" stroke="#fde68a" stroke-width="1" fill="none"/>' +
      [[34, "#dc2626"], [82, "#16a34a"]].map(function (t) {
        var x = t[0], c = "";
        for (var i = 0; i < 9; i++) c += '<circle cx="' + (x + 8 + (i % 3) * 9) + '" cy="' + (80 - Math.floor(i / 3) * 9) + '" r="4.2" fill="#f59e0b" stroke="#b45309" stroke-width=".8"/>';
        return '<rect x="' + x + '" y="50" width="38" height="38" rx="7" fill="#fff" fill-opacity=".55" stroke="#cbd5e1" stroke-width="1.4"/>' + c +
          '<rect x="' + (x - 2) + '" y="42" width="42" height="9" rx="3" fill="' + t[1] + '"/><rect x="' + (x + 14) + '" y="37" width="10" height="6" rx="2" fill="' + t[1] + '"/>';
      }).join("") +
      '<ellipse cx="160" cy="86" rx="30" ry="5" fill="#e5e7eb" stroke="#cbd5e1"/>' +
      [[140, 70], [160, 70], [180, 70]].map(function (p, i) {
        return '<g transform="translate(' + p[0] + " " + p[1] + ') rotate(45)"><rect x="-8" y="-8" width="16" height="16" fill="' + (i % 2 ? "#4d7c0f" : "#65a30d") + '" stroke="#3f6212" stroke-width=".8"/><path d="M-8 -3 H8 M-8 3 H8 M-3 -8 V8 M3 -8 V8" stroke="#d9f99d" stroke-width="1.1"/></g>';
      }).join("")),
    lebAlas: S(90, 22, '<rect y="10" width="90" height="12" fill="#15803d"/><path d="M0 10.5 H90" stroke="#4d7c0f" stroke-width="1.6"/><path d="M0 10 q3 -6 4 0 q3 -7 5 0 q2 -5 4 0" fill="#22c55e"/><path d="M50 10 q3 -6 4 0 q3 -7 5 0 q2 -5 4 0" fill="#22c55e"/>' +
      '<g transform="translate(30 15) rotate(45)"><rect x="-3.5" y="-3.5" width="7" height="7" fill="#a3e635" stroke="#3f6212" stroke-width=".6"/></g><g transform="translate(75 15) rotate(45)"><rect x="-3.5" y="-3.5" width="7" height="7" fill="#a3e635" stroke="#3f6212" stroke-width=".6"/></g>'),

    /* ---- Paskah ---- */
    paskahKiri: S(184, 112,
      '<path d="M44 66 Q82 8 120 66" stroke="#92400e" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      TELURD(50, 48, 1.1, "#fbcfe8", "#db2777") + TELURD(68, 44, 1.15, "#bfdbfe", "#2563eb") + TELURD(88, 46, 1.1, "#fde68a", "#d97706") + TELURD(104, 50, 1, "#ddd6fe", "#7c3aed") +
      '<path d="M34 64 H130 L120 104 H44Z" fill="#b45309"/><path d="M36 72 H128 M39 82 H125 M42 92 H122" stroke="#92400e" stroke-width="2"/><path d="M50 64 V104 M66 64 V104 M82 64 V104 M98 64 V104 M114 64 V104" stroke="#d97706" stroke-width="1.4" opacity=".7"/><rect x="32" y="60" width="100" height="7" rx="3" fill="#92400e"/>' +
      '<g class="hb-bob"><ellipse cx="150" cy="94" rx="14" ry="11" fill="#fde047"/><circle cx="160" cy="80" r="9" fill="#fde047"/><circle cx="163" cy="78" r="1.6" fill="#1f2937"/><path d="M168 80 l6 2 l-6 2z" fill="#f97316"/><path d="M140 90 q-6 -4 -2 4" fill="#facc15"/><path d="M146 104 v6 M154 104 v6" stroke="#f97316" stroke-width="1.6"/></g>' +
      '<path d="M0 112 V104 Q30 96 60 104 T120 102 T184 104 V112Z" fill="#65a30d"/>' + TELURD(10, 90, 0.9, "#bbf7d0", "#16a34a") + TELURD(170, 92, 0.7, "#fecaca", "#dc2626")),
    paskahKanan: S(196, 120,
      [[24, "#f472b6"], [44, "#facc15"], [64, "#a78bfa"]].map(function (t, i) {
        return '<g class="hb-ayunb" style="animation-delay:-' + i + 's"><path d="M' + t[0] + ' 118 Q' + (t[0] - 2) + ' 90 ' + t[0] + ' 64" stroke="#15803d" stroke-width="2.4" fill="none"/><path d="M' + t[0] + ' 100 q-10 -6 -10 -16 q8 4 10 12" fill="#22c55e"/>' +
          '<path d="M' + (t[0] - 8) + ' 52 Q' + (t[0] - 9) + ' 68 ' + t[0] + ' 68 Q' + (t[0] + 9) + ' 68 ' + (t[0] + 8) + ' 52 L' + (t[0] + 4) + ' 58 L' + t[0] + ' 50 L' + (t[0] - 4) + ' 58Z" fill="' + t[1] + '"/></g>';
      }).join("") +
      '<g><ellipse cx="128" cy="94" rx="28" ry="22" fill="#fff" stroke="#d6d3e0" stroke-width="1.2"/><circle cx="101" cy="100" r="7" fill="#fff" stroke="#d6d3e0"/>' +
      '<g class="hb-telinga"><ellipse cx="140" cy="30" rx="5.6" ry="17" fill="#fff" stroke="#d6d3e0" transform="rotate(-10 140 30)"/><ellipse cx="140" cy="31" rx="2.6" ry="12" fill="#f9a8d4" transform="rotate(-10 140 30)"/></g>' +
      '<ellipse cx="154" cy="32" rx="5.6" ry="17" fill="#fff" stroke="#d6d3e0" transform="rotate(14 154 32)"/><ellipse cx="154" cy="33" rx="2.6" ry="12" fill="#f9a8d4" transform="rotate(14 154 32)"/>' +
      '<circle cx="148" cy="62" r="17" fill="#fff" stroke="#d6d3e0" stroke-width="1.2"/><circle cx="154" cy="58" r="2.2" fill="#1f2937"/><circle cx="154.8" cy="57.2" r=".7" fill="#fff"/><path d="M162 64 l3 2 l-3 2z" fill="#f472b6"/><circle cx="156" cy="68" r="3" fill="#fbcfe8" opacity=".8"/>' +
      '<ellipse cx="146" cy="112" rx="9" ry="5" fill="#fff" stroke="#d6d3e0"/><ellipse cx="118" cy="113" rx="9" ry="5" fill="#fff" stroke="#d6d3e0"/></g>' +
      TELURD(168, 98, 0.95, "#fde68a", "#ea580c") + TELURD(84, 102, 0.75, "#bfdbfe", "#1d4ed8") +
      '<path d="M0 120 V112 Q40 104 80 112 T196 110 V120Z" fill="#65a30d"/>'),
    paskahAlas: S(100, 24, '<rect y="14" width="100" height="10" fill="#65a30d"/><path d="M0 15 q3 -9 5 0 q2 -7 4 0 q3 -10 6 0 q2 -6 4 0 q3 -8 5 0 q2 -9 5 0 q3 -6 4 0 q2 -9 5 0 q3 -7 5 0 q2 -8 4 0 q3 -6 5 0 q2 -9 5 0 q3 -7 4 0 q2 -9 5 0 q3 -6 5 0 q2 -8 4 0 q3 -7 5 0 q2 -9 5 0 q3 -6 5 0 q2 -8 4 0 q3 -7 5 0" fill="#84cc16"/>' +
      '<g transform="translate(26 10)"><circle cy="-2.4" r="2.2" fill="#fff"/><circle cx="2.4" r="2.2" fill="#fff"/><circle cy="2.4" r="2.2" fill="#fff"/><circle cx="-2.4" r="2.2" fill="#fff"/><circle r="1.4" fill="#facc15"/></g><g transform="translate(72 12)"><circle cy="-2.2" r="2" fill="#f9a8d4"/><circle cx="2.2" r="2" fill="#f9a8d4"/><circle cy="2.2" r="2" fill="#f9a8d4"/><circle cx="-2.2" r="2" fill="#f9a8d4"/><circle r="1.3" fill="#facc15"/></g>'),

    /* ---- 17 Agustus ---- */
    agKiri: skala(0.78, S(150, 176,
      '<rect x="58" y="34" width="9" height="142" rx="3" fill="#7c4a1e"/><rect x="60" y="34" width="2.4" height="142" fill="#c08457" opacity=".7"/>' +
      '<ellipse cx="62.5" cy="34" rx="44" ry="8" fill="none" stroke="#a16207" stroke-width="4"/>' +
      '<g class="hb-ayun-p"><path d="M26 36 V48 M46 40 V52 M80 40 V52 M100 36 V48" stroke="#78716c"/>' + KADO(19, 48, 14, 12, "#2563eb", "#fde047") +
      '<path d="M41 52 H51 L50 64 H42Z" fill="#f97316"/><path d="M41 52 Q46 46 51 52" stroke="#78716c" fill="none"/><circle cx="80" cy="58" r="7" fill="#fff" stroke="#1f2937"/><path d="M76 55 l4 3 l4 -3 M80 58 v6" stroke="#1f2937" stroke-width="1"/>' +
      '<g transform="translate(92 48)"><circle cx="3" cy="11" r="4" fill="none" stroke="#1f2937" stroke-width="1.6"/><circle cx="15" cy="11" r="4" fill="none" stroke="#1f2937" stroke-width="1.6"/><path d="M3 11 L8 4 H14 L15 11 M8 4 L9 11" stroke="#dc2626" stroke-width="1.6" fill="none"/></g></g>' +
      '<path d="M62 30 V4" stroke="#6b7280" stroke-width="1.6"/><g class="hb-kibar2"><path d="M63 5 Q72 3 82 6 V11 Q72 8 63 10Z" fill="#dc2626"/><path d="M63 10 Q72 8 82 11 V16 Q72 13 63 15Z" fill="#fff" stroke="#e5e7eb" stroke-width=".4"/></g>' +
      '<g class="hb-panjat">' + ORANG(47, 0, { baju: "#dc2626", celana: "#f8fafc", kulit: "#c68642", diam: true, tangan: '<path d="M14 18 L23 13 M18 22 L24 22" stroke="#c68642" stroke-width="3.2" stroke-linecap="round"/>' }) + "</g>" +
      '<path d="M0 176 V168 Q40 160 75 166 T150 166 V176Z" fill="#65a30d"/>')),
    agKanan: function (h) {
      var ke = +h.slice(0, 4) - 1945;
      var tiang = function (x) {
        var s = '<rect x="' + x + '" y="40" width="20" height="96" fill="#fff" stroke="#e5e7eb"/>';
        for (var y = 40; y < 136; y += 16) s += '<rect x="' + x + '" y="' + y + '" width="20" height="8" fill="#dc2626"/>';
        return s + '<rect x="' + (x - 3) + '" y="34" width="26" height="7" rx="2" fill="#7f1d1d"/>';
      };
      return S(210, 136, tiang(20) + tiang(170) +
        '<rect x="14" y="16" width="182" height="22" rx="4" fill="#dc2626"/><rect x="14" y="27" width="182" height="11" fill="#fff"/><rect x="14" y="16" width="182" height="22" rx="4" fill="none" stroke="#7f1d1d" stroke-width="1.4"/>' +
        '<text x="105" y="25.5" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="8.5" font-weight="800" fill="#fff" letter-spacing=".6">DIRGAHAYU RI</text>' +
        '<text x="105" y="36" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="8.5" font-weight="800" fill="#b91c1c">KE-' + ke + "</text>" +
        [30, 180].map(function (x, i) { return '<path d="M' + x + ' 16 V-0" stroke="#6b7280" stroke-width="1.4"/><g class="' + (i ? "hb-kibar2" : "hb-kibar3") + '"><path d="M' + (x + 1) + ' 1 Q' + (x + 9) + ' -1 ' + (x + 17) + ' 2 V6 Q' + (x + 9) + ' 3 ' + (x + 1) + ' 5Z" fill="#dc2626"/><path d="M' + (x + 1) + ' 5 Q' + (x + 9) + ' 3 ' + (x + 17) + ' 6 V10 Q' + (x + 9) + ' 7 ' + (x + 1) + ' 9Z" fill="#fff" stroke="#e5e7eb" stroke-width=".4"/></g>'; }).join("") +
        '<path d="M40 50 Q105 70 170 50" stroke="#9ca3af" fill="none"/>' + [56, 76, 96, 116, 136, 154].map(function (x, i) { var d = [0, 3, 5, 5, 3, 0][i] + 52; return '<polygon points="' + (x - 6) + "," + d + " " + (x + 6) + "," + d + " " + x + "," + (d + 13) + '" fill="' + (i % 2 ? "#fff" : "#dc2626") + '" stroke="#d1d5db" stroke-width=".5"/>'; }).join(""));
    },
    agAlas: S(64, 26, '<rect y="16" width="64" height="10" fill="#65a30d"/><path d="M0 17 q3 -7 5 0 q2 -6 4 0 q3 -8 6 0 q2 -5 4 0 q3 -7 5 0 q2 -8 5 0 q3 -5 4 0 q2 -8 5 0 q3 -6 5 0 q2 -7 4 0 q3 -5 5 0 q2 -8 5 0 q3 -6 4 0" fill="#84cc16"/>' +
      '<path d="M14 17 V4" stroke="#78716c" stroke-width="1.2"/><path d="M15 4 h9 v3 h-9z" fill="#dc2626"/><path d="M15 7 h9 v3 h-9z" fill="#fff" stroke="#e5e7eb" stroke-width=".4"/><circle cx="46" cy="14" r="1.6" fill="#fde047"/><circle cx="50" cy="15" r="1.3" fill="#fff"/>'),

    /* ---- Parade tambahan ---- */
    santaJalan: S(78, 66,
      '<line class="hb-k1" x1="34" y1="48" x2="34" y2="62" stroke="#1f2937" stroke-width="5.5" stroke-linecap="round"/><line class="hb-k2" x1="42" y1="48" x2="42" y2="62" stroke="#1f2937" stroke-width="5.5" stroke-linecap="round"/>' +
      '<circle cx="18" cy="26" r="15" fill="#a16207"/><path d="M10 14 Q18 8 26 14" stroke="#78350f" stroke-width="2" fill="none"/>' + KADO(12, 2, 10, 9, "#16a34a", "#fde047") +
      '<ellipse cx="39" cy="38" rx="16" ry="14" fill="#d62828"/><rect x="23" y="36" width="32" height="4.4" fill="#1f2937"/><rect x="36" y="35" width="6" height="6.4" rx="1" fill="none" stroke="#facc15" stroke-width="1.6"/><path d="M24 48 Q39 54 54 48" stroke="#fff" stroke-width="3" fill="none"/>' +
      '<circle cx="43" cy="16" r="9" fill="#f2c9a0"/><path d="M34 18 Q43 34 52 18 Q48 22 43 21 Q38 22 34 18Z" fill="#fff"/><circle cx="47" cy="14" r="1.3" fill="#1f2937"/><circle cx="50" cy="17" r="2" fill="#fca5a5"/>' +
      '<path d="M33 12 Q40 -2 52 7 L52 11 Z" fill="#d62828"/><circle cx="53" cy="8" r="2.6" fill="#fff"/><rect x="32" y="9" width="21" height="5" rx="2.5" fill="#fff"/>' +
      '<path d="M28 30 L20 22" stroke="#d62828" stroke-width="5" stroke-linecap="round"/><circle cx="19" cy="21" r="3" fill="#fff"/>'),
    rusa: S(84, 58,
      '<line class="hb-k1" x1="24" y1="32" x2="20" y2="52" stroke="#7c4a1e" stroke-width="3.4" stroke-linecap="round"/><line class="hb-k2" x1="30" y1="32" x2="32" y2="52" stroke="#7c4a1e" stroke-width="3.4" stroke-linecap="round"/>' +
      '<line class="hb-k2" x1="50" y1="32" x2="48" y2="52" stroke="#7c4a1e" stroke-width="3.4" stroke-linecap="round"/><line class="hb-k1" x1="56" y1="32" x2="60" y2="52" stroke="#7c4a1e" stroke-width="3.4" stroke-linecap="round"/>' +
      '<ellipse cx="40" cy="28" rx="22" ry="11" fill="#a0682e"/><ellipse cx="40" cy="31" rx="14" ry="5" fill="#d6a76c"/><path d="M18 24 q-6 -2 -6 4" stroke="#a0682e" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M56 22 L64 10" stroke="#a0682e" stroke-width="8" stroke-linecap="round"/><ellipse cx="68" cy="10" rx="9" ry="6.6" fill="#a0682e"/><circle cx="70" cy="7" r="1.4" fill="#1f2937"/>' +
      '<circle class="hb-kelip" cx="77" cy="11" r="3.4" fill="#ef4444"/><path d="M62 4 L58 -4 M60 0 L54 -2 M66 3 L68 -6 M67 -2 L73 -4" stroke="#78350f" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M54 20 Q58 26 62 20" stroke="#dc2626" stroke-width="2.4" fill="none"/><circle cx="58" cy="25" r="2.4" fill="#facc15"/>'),
    barongsai: (function () {
      function lingkar(cx, cy, rx, ry, n, r, a0, a1, w1, w2, st) {
        var s = ""; for (var i = 0; i < n; i++) { var a = a0 + (a1 - a0) * i / (n - 1), x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
          s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + (i % 2 ? w2 : w1) + '"' + (st ? ' stroke="' + st + '" stroke-width="1"' : "") + "/>"; }
        return s;
      }
      function rumbai(y, x0, x1, isi, tepi) {
        var d = "M" + x0 + " " + (y - 8), x; for (x = x0; x < x1; x += 10) d += " q5 11 10 0";
        return '<path d="' + d + ' V' + (y - 14) + ' H' + x0 + 'Z" fill="' + isi + '" stroke="' + tepi + '" stroke-width="2" stroke-linejoin="round"/>';
      }
      function singa(id, w) {
        var s = "";
        /* ekor */
        s += '<g class="hb-ekor">' + lingkar(110, 104, 6, 10, 5, 6.5, -1.2, 1.4, "#fff", w.u) + "</g>";
        /* kaki */
        [[42, "hb-k1"], [68, "hb-k2"]].forEach(function (k) {
          s += '<g class="' + k[1] + '"><rect x="' + k[0] + '" y="118" width="12" height="17" rx="4" fill="' + w.u + '"/>' +
            '<path d="M' + (k[0] - 2) + ' 131 q4 -5 8 0 q4 -5 8 0" fill="#fff" stroke="#e5e7eb"/><ellipse cx="' + (k[0] + 6) + '" cy="138" rx="9" ry="4" fill="#3f1d0b"/></g>';
        });
        /* badan berumbai */
        s += '<path d="M26 92 Q60 84 94 92 L108 126 Q60 134 12 126Z" fill="' + w.u + '"/>';
        s += rumbai(108, 24, 96, w.u, w.t) + rumbai(118, 18, 102, w.g, w.t) + rumbai(128, 12, 108, w.u, w.t);
        /* kepala */
        s += '<g class="hb-brs-kepala">';
        s += lingkar(60, 46, 55, 44, 16, 10, Math.PI * 0.92, Math.PI * 2.08, "#fff", w.g);
        s += '<ellipse cx="13" cy="22" rx="9" ry="12" fill="' + w.u + '" stroke="' + w.t + '" stroke-width="2" transform="rotate(-25 13 22)"/><ellipse cx="13" cy="23" rx="4" ry="7" fill="#fff" transform="rotate(-25 13 22)"/>';
        s += '<ellipse cx="107" cy="22" rx="9" ry="12" fill="' + w.u + '" stroke="' + w.t + '" stroke-width="2" transform="rotate(25 107 22)"/><ellipse cx="107" cy="23" rx="4" ry="7" fill="#fff" transform="rotate(25 107 22)"/>';
        s += '<rect x="10" y="8" width="100" height="74" rx="34" fill="' + w.u + '" stroke="' + w.t + '" stroke-width="3"/>';
        s += '<path d="M22 30 Q60 2 98 30" stroke="' + w.t + '" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M28 34 Q60 12 92 34" stroke="' + w.g + '" stroke-width="2" fill="none" stroke-dasharray="2 3"/>';
        s += '<path d="M54 9 Q60 -10 66 9Z" fill="' + w.t + '"/><circle cx="60" cy="-9" r="6" fill="' + w.g + '" stroke="#fff" stroke-width="2"/>';
        s += '<circle cx="60" cy="18" r="7.5" fill="url(#' + id + 'c)" stroke="' + w.t + '" stroke-width="2.4"/>';
        /* mata */
        [38, 82].forEach(function (x, i) {
          s += '<circle cx="' + x + '" cy="44" r="14.5" fill="#fff" stroke="#3b0a0a" stroke-width="1.6"/><circle cx="' + (x + (i ? -1.5 : 1.5)) + '" cy="45" r="9.5" fill="' + w.m + '"/><circle cx="' + (x + (i ? -1.5 : 1.5)) + '" cy="45" r="5.6" fill="#111"/>' +
            '<circle cx="' + (x + (i ? -4 : -1)) + '" cy="41.5" r="2.8" fill="#fff"/><circle cx="' + (x + (i ? 1 : 4)) + '" cy="48" r="1.3" fill="#fff"/>' +
            '<path class="hb-kelopak" d="M' + (x - 15) + ' 44 A15 15 0 0 1 ' + (x + 15) + ' 44Z" fill="' + w.u + '" stroke="#3b0a0a" stroke-width="1.2"/>';
          s += lingkar(x, 38, 15, 13, 6, 6.2, Math.PI * 1.1, Math.PI * 1.9, "#fff", "#fff");
        });
        /* pipi & hidung */
        s += '<circle cx="20" cy="62" r="6" fill="none" stroke="' + w.t + '" stroke-width="2.2"/><path d="M20 62 m-3 0 a3 3 0 1 1 3 3" stroke="' + w.t + '" stroke-width="1.6" fill="none"/>';
        s += '<circle cx="100" cy="62" r="6" fill="none" stroke="' + w.t + '" stroke-width="2.2"/><path d="M100 62 m-3 0 a3 3 0 1 1 3 3" stroke="' + w.t + '" stroke-width="1.6" fill="none"/>';
        /* mulut */
        s += '<path d="M24 67 Q60 112 96 67Z" fill="#5b0b14"/><ellipse cx="60" cy="90" rx="15" ry="7" fill="#f472b6"/>';
        s += '<path d="M27 68 l5.5 8 l5.5 -8 l5.5 8 l5.5 -8 l5.5 8 l5.5 -8 l5.5 8 l5.5 -8 l5.5 8 l5.5 -8 l5.5 8Z" fill="#fff"/>';
        s += '<path d="M24 66 Q60 78 96 66" stroke="' + w.t + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
        s += '<ellipse cx="60" cy="60" rx="12" ry="8.5" fill="' + w.h + '" stroke="#3b0a0a" stroke-width="1.2"/><ellipse cx="55" cy="62" rx="2.4" ry="1.6" fill="#3b0a0a"/><ellipse cx="65" cy="62" rx="2.4" ry="1.6" fill="#3b0a0a"/><ellipse cx="57" cy="56.5" rx="3.5" ry="2" fill="#fff" opacity=".7"/>';
        /* rahang bawah berjenggot */
        s += '<g class="hb-rahang"><path d="M30 92 Q60 106 90 92" stroke="' + w.t + '" stroke-width="4" fill="none" stroke-linecap="round"/>' + lingkar(60, 93, 31, 12, 10, 7, Math.PI * 0.08, Math.PI * 0.92, "#fff", "#fff") + "</g>";
        s += "</g>";
        return '<defs><radialGradient id="' + id + 'c"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/></radialGradient></defs>' + s;
      }
      var merah = { u: "#dc2626", g: "#f59e0b", t: "#fbbf24", m: "#d97706", h: "#fbbf24" };
      var emas = { u: "#f5b301", g: "#dc2626", t: "#b91c1c", m: "#b91c1c", h: "#ef4444" };
      return '<svg xmlns="http://www.w3.org/2000/svg" width="250" height="152" viewBox="-6 -18 252 162">' +
        '<g transform="translate(126 0)"><g class="hb-brs-loncat" style="animation-delay:-.35s">' + singa("hbBrsB", emas) + "</g></g>" +
        '<g transform="translate(0 2)"><g class="hb-brs-loncat">' + singa("hbBrsA", merah) + "</g></g></svg>";
    })(),
    sepeda: S(96, 68, RODA(22, 54, 13) + RODA(74, 54, 13) +
      '<path d="M22 54 L40 34 L66 34 L74 54 M40 34 L50 54 L66 34 M40 34 L36 26 M66 34 L64 24 L70 24" stroke="#0ea5e9" stroke-width="3" fill="none" stroke-linejoin="round"/><rect x="31" y="23" width="12" height="4" rx="2" fill="#1f2937"/>' +
      '<path d="M70 26 H84 L82 34 H72Z" fill="#a16207"/><circle cx="75" cy="24" r="3" fill="#f97316"/><circle cx="80" cy="24" r="3" fill="#22c55e"/>' +
      ORANG(24, -8, { topi: "peci", baju: "#16a34a", celana: "#1e293b", kulit: "#c68642", tangan: '<path d="M18 21 L36 30" stroke="#c68642" stroke-width="3.2" stroke-linecap="round"/>' })),
    gerobak: S(140, 72, RODA(70, 60, 10) + RODA(116, 60, 10) +
      '<rect x="56" y="26" width="76" height="30" rx="3" fill="#f59e0b"/><rect x="56" y="26" width="76" height="6" fill="#b45309"/><path d="M60 14 H128 V26 H60Z" fill="#fff" stroke="#e5e7eb"/><path d="M60 14 H70 V26 H60Z M80 14 H90 V26 H80Z M100 14 H110 V26 H100Z M120 14 H128 V26 H120Z" fill="#ef4444"/>' +
      '<text x="94" y="49" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="11" font-weight="800" fill="#fff">TAKJIL</text>' +
      '<rect x="64" y="6" width="8" height="10" rx="2" fill="#fb7185" opacity=".85"/><rect x="76" y="6" width="8" height="10" rx="2" fill="#86efac" opacity=".85"/><rect x="88" y="6" width="8" height="10" rx="2" fill="#fde047" opacity=".85"/>' +
      '<path d="M56 40 H40" stroke="#78350f" stroke-width="3"/>' +
      ORANG(10, 16, { topi: "caping", baju: "#2563eb", celana: "#374151", kulit: "#a86b3c", tangan: '<path d="M17 21 L32 24" stroke="#a86b3c" stroke-width="3.2" stroke-linecap="round"/>' })),
    patroli: S(150, 72,
      ORANG(4, 22, { topi: "peci", baju: "#0ea5e9", celana: "#1e293b", tangan: '<path d="M18 22 L28 16" stroke="#e0ac69" stroke-width="3.2" stroke-linecap="round"/><rect x="26" y="4" width="7" height="20" rx="3" fill="#ca8a04" transform="rotate(25 29 14)"/>' }) +
      ORANG(40, 22, { baju: "#f97316", celana: "#1e293b", kulit: "#c68642", tangan: '<path d="M18 21 L34 28" stroke="#c68642" stroke-width="3.2" stroke-linecap="round"/>' }) +
      '<path d="M72 50 H82" stroke="#78350f" stroke-width="3"/>' + RODA(96, 62, 8) + RODA(132, 62, 8) +
      '<rect x="82" y="44" width="62" height="12" rx="2" fill="#92400e"/><g transform="translate(88 6) scale(.6)">' + '<rect x="12" y="8" width="56" height="46" rx="6" fill="#9a3412"/><ellipse cx="12" cy="31" rx="12" ry="24" fill="#fef3c7" stroke="#78350f" stroke-width="3"/>' + "</g>"),
    motor: S(118, 70, RODA(24, 56, 12) + RODA(94, 56, 12) +
      '<path d="M24 56 L46 38 H80 L94 56" stroke="#374151" stroke-width="3" fill="none"/><path d="M36 40 Q50 30 70 34 L86 40 Q92 46 84 48 H40Z" fill="#dc2626"/><rect x="44" y="30" width="30" height="6" rx="3" fill="#1f2937"/><path d="M86 40 L92 22 L100 22" stroke="#374151" stroke-width="3" fill="none"/><circle cx="100" cy="34" r="3" fill="#fde68a"/>' +
      '<rect x="2" y="22" width="26" height="22" rx="2" fill="#c8a165" stroke="#8b6b3d"/><path d="M2 32 H28 M15 22 V44" stroke="#8b6b3d" stroke-width="1.6"/><text x="15" y="20" text-anchor="middle" font-size="6" font-weight="700" font-family="Inter,sans-serif" fill="#8b6b3d">MUDIK</text>' +
      ORANG(36, -8, { topi: "hijab", hijab: "#db2777", baju: "#f472b6", celana: "#1e293b", diam: true, tangan: '<path d="M18 21 L28 26" stroke="#e0ac69" stroke-width="3" stroke-linecap="round"/>' }) +
      ORANG(56, -10, { topi: "helm", helm: "#2563eb", baju: "#16a34a", celana: "#1e293b", diam: true, tangan: '<path d="M18 21 L36 30" stroke="#e0ac69" stroke-width="3" stroke-linecap="round"/>' })),
    takbiran: S(150, 92,
      '<g transform="translate(0 20)">' + ORANG(4, 22, { topi: "peci", baju: "#fff", celana: "#1e293b", garisBaju: "#16a34a", tangan: '<path d="M18 21 L26 14" stroke="#e0ac69" stroke-width="3.2" stroke-linecap="round"/>' }) + "</g>" + OBOR(22, -2) +
      '<g transform="translate(0 20)">' + ORANG(44, 22, { topi: "hijab", hijab: "#16a34a", baju: "#86efac", celana: "#1e293b", tangan: '<path d="M18 21 L26 14" stroke="#e0ac69" stroke-width="3.2" stroke-linecap="round"/>' }) + "</g>" + OBOR(62, 2) +
      '<g transform="translate(0 20)">' + ORANG(84, 22, { topi: "peci", baju: "#facc15", celana: "#1e293b", kulit: "#c68642", tangan: '<path d="M18 21 L36 28" stroke="#c68642" stroke-width="3.2" stroke-linecap="round"/>' }) + "</g>" +
      RODA(118, 84, 7) + RODA(142, 84, 7) + '<rect x="110" y="68" width="40" height="10" rx="2" fill="#92400e"/><g transform="translate(112 34) scale(.5)"><rect x="12" y="8" width="56" height="46" rx="6" fill="#9a3412"/><ellipse cx="12" cy="31" rx="12" ry="24" fill="#fef3c7" stroke="#78350f" stroke-width="3"/></g>'),
    silaturahmi: S(220, 78,
      '<g class="hb-sowan-kiri">' + ORANG(0, 28, { topi: "peci", baju: "#fff", garisBaju: "#16a34a", celana: "#166534", tangan: '<path d="M18 21 L30 24" stroke="#e0ac69" stroke-width="3.2" stroke-linecap="round"/>' }) + "</g>" +
      '<g class="hb-sowan-kanan"><g transform="translate(220 0) scale(-1 1)">' + ORANG(0, 28, { topi: "hijab", hijab: "#7c3aed", baju: "#c4b5fd", celana: "#4c1d95", kulit: "#c68642", tangan: '<path d="M18 21 L30 24" stroke="#c68642" stroke-width="3.2" stroke-linecap="round"/>' }) + "</g></g>" +
      '<g class="hb-hati"><path d="M110 22 C106 14 96 16 98 24 C100 30 110 34 110 34 C110 34 120 30 122 24 C124 16 114 14 110 22Z" fill="#f43f5e"/></g>'),
    ayam: S(150, 58,
      [8, 34, 58].map(function (x, i) {
        return '<g transform="translate(' + x + ' 30)"><g class="hb-bob" style="animation-delay:-' + i * 0.2 + 's"><ellipse cx="10" cy="14" rx="9" ry="7.5" fill="#fde047"/><circle cx="16" cy="6" r="5.6" fill="#fde047"/><circle cx="18" cy="5" r="1" fill="#1f2937"/><path d="M21 6 l4 1.4 l-4 1.4z" fill="#f97316"/></g>' +
          '<line class="hb-k1" x1="8" y1="20" x2="8" y2="27" stroke="#f97316" stroke-width="1.6"/><line class="hb-k2" x1="12" y1="20" x2="12" y2="27" stroke="#f97316" stroke-width="1.6"/></g>';
      }).join("") +
      '<g transform="translate(86 0)"><line class="hb-k1" x1="22" y1="40" x2="22" y2="56" stroke="#f59e0b" stroke-width="2.4"/><line class="hb-k2" x1="30" y1="40" x2="30" y2="56" stroke="#f59e0b" stroke-width="2.4"/>' +
      '<path d="M4 20 Q0 4 12 12 Q6 22 10 28" fill="#7c2d12"/><ellipse cx="26" cy="30" rx="20" ry="14" fill="#c2410c"/><path d="M14 30 Q24 38 36 30" stroke="#9a3412" stroke-width="2" fill="none"/>' +
      '<circle cx="44" cy="16" r="9" fill="#c2410c"/><path d="M38 8 q2 -6 5 -2 q2 -6 5 -1 q3 -4 4 2" fill="#dc2626"/><circle cx="47" cy="14" r="1.4" fill="#1f2937"/><path d="M52 16 l7 2 l-7 2z" fill="#facc15"/><path d="M50 22 q2 5 -2 6" fill="#dc2626"/></g>'),
    duaKelinci: S(120, 50,
      [0, 56].map(function (x, i) {
        return '<g transform="translate(' + x + " " + (i ? 4 : 0) + ') scale(.82)"><ellipse cx="30" cy="34" rx="16" ry="10" fill="#fff" stroke="#d6d3e0"/><circle cx="14" cy="32" r="4.4" fill="#fff" stroke="#d6d3e0"/>' +
          '<circle cx="46" cy="24" r="9" fill="#fff" stroke="#d6d3e0"/><ellipse cx="42" cy="9" rx="2.8" ry="9" fill="#fff" stroke="#d6d3e0" transform="rotate(-30 42 9)"/><ellipse cx="48" cy="9" rx="2.8" ry="9" fill="#fff" stroke="#d6d3e0" transform="rotate(-10 48 9)"/>' +
          '<circle cx="50" cy="22" r="1.4" fill="#1f2937"/><circle cx="54" cy="26" r="1.3" fill="#f472b6"/><path d="M22 42 q-6 6 -12 4 M38 42 q8 4 14 0" stroke="#d6d3e0" stroke-width="3.4" stroke-linecap="round" fill="none"/></g>';
      }).join("")),
    pawai: S(130, 84,
      [0, 40, 80].map(function (x, i) {
        var c = ["#dc2626", "#fff", "#dc2626"][i];
        return '<g transform="translate(' + x + ' 0)"><path d="M24 34 V4" stroke="#78350f" stroke-width="1.6"/><g class="hb-kibar2" style="animation-delay:-' + i * 0.4 + 's"><path d="M25 5 Q33 3 42 6 V11 Q33 8 25 10Z" fill="#dc2626"/><path d="M25 10 Q33 8 42 11 V16 Q33 13 25 15Z" fill="#fff" stroke="#e5e7eb" stroke-width=".4"/></g>' +
          ORANG(2, 38, { baju: c, celana: i === 1 ? "#dc2626" : "#f8fafc", garisBaju: i === 1 ? "#dc2626" : "#fff", ikat: "#dc2626", kulit: ["#e0ac69", "#c68642", "#a86b3c"][i], tangan: '<path d="M18 21 L23 -2" stroke="' + ["#e0ac69", "#c68642", "#a86b3c"][i] + '" stroke-width="3" stroke-linecap="round"/>' }) + "</g>";
      }).join("")),
    kelereng: S(46, 52, ORANG(2, 6, { baju: "#fff", celana: "#dc2626", ikat: "#dc2626", tangan: '<path d="M16 20 L12 28" stroke="#e0ac69" stroke-width="3.2" stroke-linecap="round"/>' }) +
      '<path d="M23 20 L38 18" stroke="#9ca3af" stroke-width="2" stroke-linecap="round"/><ellipse cx="40" cy="17.5" rx="4" ry="2.4" fill="#9ca3af"/><circle class="hb-goyah" cx="40" cy="14.5" r="3" fill="#38bdf8" stroke="#0369a1" stroke-width=".6"/>'),
    tambang: S(230, 74,
      '<g class="hb-tarik"><path d="M14 38 Q115 44 216 38" stroke="#a16207" stroke-width="3.4" fill="none"/><path d="M114 42 V28" stroke="#6b7280" stroke-width="1.2"/><path d="M115 28 h9 v3 h-9z" fill="#dc2626"/><path d="M115 31 h9 v3 h-9z" fill="#fff" stroke="#e5e7eb" stroke-width=".4"/>' +
      ORANG(10, 26, { miring: -16, baju: "#dc2626", celana: "#1f2937", ikat: "#fff", diam: true, tangan: '<path d="M18 22 L30 14" stroke="#e0ac69" stroke-width="3.2" stroke-linecap="round"/>' }) +
      ORANG(40, 26, { miring: -16, baju: "#dc2626", celana: "#1f2937", ikat: "#fff", kulit: "#c68642", diam: true, tangan: '<path d="M18 22 L30 14" stroke="#c68642" stroke-width="3.2" stroke-linecap="round"/>' }) +
      '<g transform="translate(230 0) scale(-1 1)">' +
      ORANG(10, 26, { miring: -16, baju: "#fff", celana: "#dc2626", ikat: "#dc2626", kulit: "#a86b3c", diam: true, tangan: '<path d="M18 22 L30 14" stroke="#a86b3c" stroke-width="3.2" stroke-linecap="round"/>' }) +
      ORANG(40, 26, { miring: -16, baju: "#fff", celana: "#dc2626", ikat: "#dc2626", diam: true, tangan: '<path d="M18 22 L30 14" stroke="#e0ac69" stroke-width="3.2" stroke-linecap="round"/>' }) + "</g></g>"),
    kerupuk: S(210, 96,
      '<path d="M0 6 H210" stroke="#78716c" stroke-width="2"/><path d="M4 0 V96 M206 0 V96" stroke="#a16207" stroke-width="4"/>' +
      [50, 105, 160].map(function (x, i) {
        return '<g class="hb-ayun" style="transform-box:view-box;transform-origin:' + x + 'px 6px;animation-delay:-' + i * 0.8 + 's"><path d="M' + x + ' 6 V22" stroke="#78716c"/><circle cx="' + x + '" cy="31" r="10" fill="#fde68a" stroke="#d6a756" stroke-width="1.4"/><circle cx="' + x + '" cy="31" r="6" fill="none" stroke="#f87171" stroke-width="1" stroke-dasharray="2 2"/></g>' +
          '<g class="hb-loncat" style="animation-delay:-' + i * 0.3 + 's">' + ORANG(x - 16, 44, { baju: ["#dc2626", "#fff", "#dc2626"][i], celana: "#1f2937", ikat: i === 1 ? "#dc2626" : "#fff", kulit: ["#e0ac69", "#c68642", "#a86b3c"][i], diam: true, tangan: '<path d="M8 22 L4 30 M24 22 L28 30" stroke="#1f2937" stroke-width="1.4"/>' }) + "</g>";
      }).join("")),
    balon: '<svg xmlns="http://www.w3.org/2000/svg" width="30" height="70" viewBox="0 0 30 70"><path d="M15 38 Q10 52 16 70" stroke="#94a3b8" fill="none"/><ellipse cx="15" cy="19" rx="13" ry="17" fill="currentColor"/><ellipse cx="10" cy="12" rx="3.4" ry="6" fill="#fff" opacity=".4"/><path d="M13 36 l2 3 l2 -3z" fill="currentColor"/></svg>'
  };

  /* Shio: hewan dan unsur tahun Imlek. */
  var SHIO = ["Tikus", "Kerbau", "Macan", "Kelinci", "Naga", "Ular", "Kuda", "Kambing", "Monyet", "Ayam", "Anjing", "Babi"];
  var UNSUR = [["Kayu", "#15803d"], ["Api", "#dc2626"], ["Tanah", "#a16207"], ["Logam", "#64748b"], ["Air", "#2563eb"]];
  function shio(y) { var u = UNSUR[Math.floor(((y - 4) % 10) / 2)]; return { hewan: SHIO[(y - 4) % 12], unsur: u[0], warna: u[1] }; }
  function hewanKaki(x, w) { return [x, x + 6, x + w - 6, x + w].map(function (a, i) { return '<line class="' + (i % 2 ? "hb-k2" : "hb-k1") + '" x1="' + a + '" y1="34" x2="' + a + '" y2="50" stroke="' + "#57534e" + '" stroke-width="3" stroke-linecap="round"/>'; }).join(""); }
  var HEWAN = {
    Kambing: S(86, 54, hewanKaki(24, 30) + '<ellipse cx="40" cy="28" rx="22" ry="12" fill="#f5f5f4" stroke="#a8a29e" stroke-width="1.2"/><path d="M22 22 q-4 -6 -8 -2" stroke="#a8a29e" stroke-width="3" fill="none"/>' +
      '<path d="M58 22 L64 14" stroke="#f5f5f4" stroke-width="9" stroke-linecap="round"/><ellipse cx="68" cy="13" rx="10" ry="7" fill="#f5f5f4" stroke="#a8a29e"/><path d="M62 8 Q58 -2 66 0 Q62 2 64 8 M68 7 Q68 -3 76 1 Q70 2 70 7" fill="#78716c"/><circle cx="71" cy="11" r="1.4" fill="#1f2937"/><path d="M74 18 l-1 8 l-3 -6z" fill="#d6d3d1"/><ellipse cx="60" cy="13" rx="4" ry="2" fill="#e7e5e4" stroke="#a8a29e" transform="rotate(30 60 13)"/>'),
    Kuda: S(90, 56, hewanKaki(22, 34) + '<ellipse cx="40" cy="28" rx="24" ry="11" fill="#a16207"/><path d="M16 24 q-10 4 -8 16" stroke="#57331a" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M58 24 L68 8" stroke="#a16207" stroke-width="11" stroke-linecap="round"/><path d="M66 4 L82 12 Q84 18 78 18 L66 14Z" fill="#a16207"/><path d="M60 22 Q62 6 70 2" stroke="#57331a" stroke-width="4" fill="none"/><circle cx="72" cy="9" r="1.4" fill="#1f2937"/>'),
    Monyet: S(80, 58, hewanKaki(26, 22) + '<path d="M22 26 Q6 24 8 10 Q10 2 16 6" stroke="#92400e" stroke-width="3.4" fill="none" stroke-linecap="round"/><ellipse cx="38" cy="28" rx="16" ry="11" fill="#92400e"/>' +
      '<circle cx="56" cy="16" r="11" fill="#92400e"/><circle cx="46" cy="12" r="4" fill="#fcd9b6"/><ellipse cx="58" cy="18" rx="7.5" ry="7" fill="#fcd9b6"/><circle cx="56" cy="15" r="1.3" fill="#1f2937"/><circle cx="61" cy="15" r="1.3" fill="#1f2937"/><path d="M56 21 q3 2 6 0" stroke="#7c2d12" fill="none"/>' +
      '<path d="M70 26 l6 -10" stroke="#92400e" stroke-width="3" stroke-linecap="round"/><path d="M74 12 q4 -6 8 0 q-4 6 -8 0" fill="#facc15"/>'),
    Ayam: S(70, 58, '<line class="hb-k1" x1="28" y1="40" x2="28" y2="56" stroke="#f59e0b" stroke-width="2.4"/><line class="hb-k2" x1="36" y1="40" x2="36" y2="56" stroke="#f59e0b" stroke-width="2.4"/>' +
      '<path d="M14 30 Q0 10 10 2 Q14 16 22 20 Q16 6 24 0 Q24 16 28 22Z" fill="#065f46"/><ellipse cx="32" cy="30" rx="18" ry="13" fill="#f97316"/><path d="M22 30 Q32 40 42 30" stroke="#c2410c" stroke-width="2" fill="none"/>' +
      '<circle cx="48" cy="14" r="9" fill="#f97316"/><path d="M42 6 q2 -6 5 -2 q2 -7 6 -1 q3 -4 4 2" fill="#dc2626"/><circle cx="51" cy="12" r="1.4" fill="#1f2937"/><path d="M56 14 l7 2 l-7 2z" fill="#facc15"/><path d="M54 20 q2 6 -2 7" fill="#dc2626"/>'),
    Anjing: S(84, 56, hewanKaki(24, 30) + '<path d="M20 24 Q10 14 14 6" stroke="#d97706" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="40" cy="28" rx="22" ry="11" fill="#d97706"/><ellipse cx="34" cy="24" rx="6" ry="4" fill="#92400e"/>' +
      '<circle cx="64" cy="14" r="11" fill="#d97706"/><ellipse cx="72" cy="18" rx="7" ry="5" fill="#fcd34d"/><circle cx="78" cy="16" r="2" fill="#1f2937"/><circle cx="66" cy="11" r="1.4" fill="#1f2937"/><path d="M58 6 Q52 8 54 20 Q60 16 60 8Z" fill="#92400e"/><path d="M72 22 q2 4 0 6" stroke="#f472b6" stroke-width="2"/>')
  };

  /* ---------------- Tema ---------------- */
  /* parade: daftar bergilir, satu lewat tiap 2 menit. jenis: udara (di bawah bar atas), darat (di tanah bawah),
     pentas (muncul di tengah bawah lalu hilang), teks (kembang api bertulisan), balon (balon naik). */
  function tahunBaruKe(h) { var y = +h.slice(0, 4); return h.slice(5, 7) === "12" ? y + 1 : y; }
  var NATAL_LAMPU = ["#fde047", "#f87171", "#60a5fa", "#86efac"];
  var T = {
    natal: {
      latar: "linear-gradient(135deg,#7f1d1d,#b91c1c 55%,#166534)",
      pita: [{ bg: bolaCemara(), h: 30 }, { bg: lampu(NATAL_LAMPU, false), h: 20, kedip: 1 }, { bg: lampu(NATAL_LAMPU, true), h: 20, kedip: 2 }],
      gantung: [{ x: "6%", g: S(26, 40, '<line x1="13" y1="0" x2="13" y2="12" stroke="#b8860b"/><polygon points="13,11 16,18.6 24,19.2 18,24.4 19.8,32 13,27.8 6.2,32 8,24.4 2,19.2 10,18.6" fill="#facc15" stroke="#ca8a04" stroke-width=".8"/>'), k: "ayun" },
        { x: "94%", g: S(26, 46, '<line x1="13" y1="0" x2="13" y2="16" stroke="#b8860b"/><rect x="10" y="15" width="6" height="4" rx="1" fill="#b8860b"/><circle cx="13" cy="30" r="11" fill="#c62828"/><path d="M3 29 Q13 24 23 29 M3 33 Q13 38 23 33" stroke="#facc15" stroke-width="1.3" fill="none"/><circle cx="9" cy="26" r="2.4" fill="#fff" opacity=".5"/>'), k: "ayun tunda" }],
      tanah: { alasT: SENI.natalAlasT, alasG: SENI.natalAlasG, h: 30, kiri: SENI.natalKiri, kanan: SENI.natalKanan },
      logo: ART.topiSanta, logoPos: { x: -10, y: -13, w: 26 },
      tombol: true, partikel: "salju",
      parade: [{ g: ART.kereta, dur: 16, jenis: "udara", gerak: "terbang" },
        { g: SENI.santaJalan, dur: 20, jenis: "darat", gerak: "jalan", jatuh: "kado", label: "Ho ho ho! Ada kado" },
        { g: SENI.rusa, dur: 12, jenis: "darat", gerak: "lari" }],
      judul: function () { return "Selamat Natal"; }, sub: function () { return "Damai dan sukacita untuk kita semua"; }, ikon: ART.topiSanta
    },
    tahunbaru: {
      latar: "linear-gradient(135deg,#0f172a,#1e3a8a 60%,#a16207)",
      pita: [{ bg: url(S(72, 24, '<path d="M0 3 Q18 11 36 3 Q54 11 72 3" fill="none" stroke="#d4a017" stroke-width="1.4"/><polygon points="4,5 14,6 9,20" fill="#f5c542"/><polygon points="22,7 32,7 27,19" fill="#cbd5e1"/><polygon points="40,7 50,6 45,20" fill="#1e40af"/><polygon points="58,6 68,5 63,19" fill="#f5c542"/><circle cx="9" cy="9" r="1" fill="#fff"/><circle cx="45" cy="10" r="1" fill="#fff"/>')), h: 24 }],
      gantung: [{ x: "5%", g: ART.topiPesta, k: "ayun" }, { x: "95%", g: ART.topiPesta, k: "ayun tunda" }],
      tanah: { alasT: SENI.tbAlas, h: 42, kiri: SENI.tbKiri, kanan: SENI.tbKanan },
      logo: ART.topiPesta, logoPos: { x: -6, y: -15, w: 20 },
      partikel: "konfeti", kembangApi: true,
      parade: [{ jenis: "teks", teks: function (h) { return String(tahunBaruKe(h)); } },
        { jenis: "balon" },
        { jenis: "teks", teks: function () { return "SELAMAT|TAHUN BARU"; } }],
      judul: function (h) { return "Selamat Tahun Baru " + tahunBaruKe(h); },
      sub: function () { return "Semoga tahun ini penuh berkah dan pencapaian"; }, ikon: ART.topiPesta
    },
    imlek: {
      latar: "linear-gradient(135deg,#7f1d1d,#b91c1c 60%,#b45309)",
      pita: [{ bg: url(S(40, 16, '<path d="M0 0 H40 V6 Q30 15 20 6 Q10 15 0 6 Z" fill="#b91c1c"/><path d="M0 6 Q10 15 20 6 Q30 15 40 6" fill="none" stroke="#facc15" stroke-width="1.4"/><path d="M16 1.5 h8 M20 0 v4" stroke="#facc15" stroke-width="1"/>')), h: 16 }],
      gantung: [{ x: "10%", g: LAMPION("#d62d20"), k: "ayun" }, { x: "30%", g: LAMPION("#e23b2e"), k: "ayun tunda", kecil: 1 }, { x: "70%", g: LAMPION("#e23b2e"), k: "ayun", kecil: 1 }, { x: "90%", g: LAMPION("#d62d20"), k: "ayun tunda" }],
      tanah: { alasT: SENI.imlekAlas, h: 22, kiri: SENI.imlekKiri, kanan: SENI.imlekKanan },
      logo: ART.lampionMini, logoPos: { x: -4, y: -2, w: 16, kanan: true },
      partikel: "koin",
      parade: [{ g: ART.naga, dur: 15, jenis: "udara", gerak: "ombak" },
        { g: SENI.barongsai, dur: 20, jenis: "darat", gerak: "jalan", label: "Gong Xi Fa Cai!" },
        { jenis: "darat", dur: 18, gerak: "jalan", shio: true }],
      judul: function () { return "Selamat Tahun Baru Imlek"; }, sub: function () { return "Gong Xi Fa Cai — semoga rezeki melimpah"; }, ikon: ART.lampionMini
    },
    ramadan: {
      latar: "linear-gradient(135deg,#042f2e,#115e59 55%,#1e3a8a)",
      pita: [{ bg: url(S(60, 18, '<path d="M0 2 Q15 11 30 2 Q45 11 60 2" fill="none" stroke="#a16207" stroke-width="1"/><path d="M7 5 l1.5 4 l-1.5 4 l-1.5 -4 z M22 8 l1.5 4 l-1.5 4 l-1.5 -4 z M38 8 l1.5 4 l-1.5 4 l-1.5 -4 z M53 5 l1.5 4 l-1.5 4 l-1.5 -4 z" fill="#facc15"/>')), h: 18 },
        { bg: lampu(["#fbbf24", "#fde68a"], false), h: 20, kedip: 1 }],
      gantung: [{ x: "7%", g: FANUS("#0f766e", "#fde68a"), k: "ayun" }, { x: "25%", g: FANUS("#1e3a8a", "#fcd34d"), k: "ayun tunda", kecil: 1 },
        { x: "75%", g: FANUS("#7c2d12", "#fde68a"), k: "ayun", kecil: 1 }, { x: "93%", g: S(40, 52, '<line x1="20" y1="0" x2="20" y2="13" stroke="#b8860b"/><path d="M28 15 A15 15 0 1 0 28 45 A12 12 0 1 1 28 15 Z" fill="#facc15"/><polygon points="30,24 31.5,28 35.6,28.2 32.4,30.8 33.6,35 30,32.6 26.4,35 27.6,30.8 24.4,28.2 28.5,28" fill="#facc15"/>'), k: "ayun tunda" }],
      tanah: { alasT: SENI.ramAlas, h: 22, kiri: SENI.ramKiri, kanan: SENI.ramKanan },
      logo: ART.bulanMini, logoPos: { x: -2, y: -8, w: 16, kanan: true },
      partikel: "bintang",
      parade: [{ g: SENI.sepeda, dur: 14, jenis: "darat", gerak: "jalan", label: "Ngabuburit dulu~" },
        { g: SENI.gerobak, dur: 22, jenis: "darat", gerak: "jalan" },
        { g: SENI.patroli, dur: 20, jenis: "darat", gerak: "jalan", label: "Sahur… sahur!" }],
      judul: function () { return "Marhaban ya Ramadan"; }, sub: function () { return "Selamat menunaikan ibadah puasa"; }, ikon: ART.bulanMini
    },
    lebaran: {
      latar: "linear-gradient(135deg,#14532d,#15803d 55%,#a16207)",
      pita: [{ bg: url(S(48, 20, '<path d="M0 2 Q12 10 24 2 Q36 10 48 2" fill="none" stroke="#a16207" stroke-width="1"/><g transform="translate(12 8) rotate(45)"><rect x="-3.5" y="-3.5" width="7" height="7" fill="#65a30d"/><path d="M-3.5 0 H3.5 M0 -3.5 V3.5" stroke="#d9f99d" stroke-width=".9"/></g><g transform="translate(36 8) rotate(45)"><rect x="-3.5" y="-3.5" width="7" height="7" fill="#4d7c0f"/><path d="M-3.5 0 H3.5 M0 -3.5 V3.5" stroke="#d9f99d" stroke-width=".9"/></g><circle cx="24" cy="3" r="2" fill="#facc15"/>')), h: 20 }],
      gantung: [{ x: "6%", g: KETUPAT(1), k: "ayun" }, { x: "22%", g: KETUPAT(0.8), k: "ayun tunda" }, { x: "78%", g: KETUPAT(0.8), k: "ayun" }, { x: "94%", g: KETUPAT(1), k: "ayun tunda" }],
      tanah: { alasT: SENI.lebAlas, h: 22, kiri: SENI.lebKiri, kanan: SENI.lebKanan },
      logo: ART.ketupatMini, logoPos: { x: -2, y: -2, w: 15, kanan: true },
      partikel: "bintang",
      parade: [{ g: ART.mobil, dur: 13, jenis: "darat", gerak: "jalan", label: "Mudik dulu!" },
        { g: SENI.motor, dur: 11, jenis: "darat", gerak: "jalan" },
        { g: SENI.silaturahmi, jenis: "pentas", label: "Mohon maaf lahir & batin", labelTunda: 2.4 },
        { g: SENI.takbiran, dur: 22, jenis: "darat", gerak: "jalan", label: "Takbir keliling" }],
      judul: function () { return "Selamat Hari Raya Idulfitri"; }, sub: function () { return "Mohon maaf lahir dan batin"; }, ikon: ART.ketupatMini
    },
    paskah: {
      latar: "linear-gradient(135deg,#6d28d9,#db2777 60%,#f59e0b)",
      pita: [{ bg: url(S(64, 16, '<path d="M0 2 Q16 10 32 2 Q48 10 64 2" fill="none" stroke="#c4b5a5" stroke-width="1"/><g fill="#fff" stroke="#f9a8d4" stroke-width=".6"><circle cx="16" cy="7" r="2"/><circle cx="19" cy="8.5" r="2"/><circle cx="16" cy="10" r="2"/><circle cx="13" cy="8.5" r="2"/></g><circle cx="16" cy="8.5" r="1.4" fill="#facc15"/><g fill="#e9d5ff"><circle cx="48" cy="7" r="2"/><circle cx="51" cy="8.5" r="2"/><circle cx="48" cy="10" r="2"/><circle cx="45" cy="8.5" r="2"/></g><circle cx="48" cy="8.5" r="1.4" fill="#facc15"/>')), h: 16 }],
      gantung: [{ x: "5%", g: TELUR("#fbcfe8", "#db2777", 1), k: "ayun" }, { x: "15%", g: TELUR("#bfdbfe", "#2563eb", 2), k: "ayun tunda", kecil: 1 },
        { x: "28%", g: TELUR("#fde68a", "#d97706", 3), k: "ayun" }, { x: "72%", g: TELUR("#ddd6fe", "#7c3aed", 1), k: "ayun tunda" },
        { x: "85%", g: TELUR("#bbf7d0", "#16a34a", 3), k: "ayun", kecil: 1 }, { x: "95%", g: TELUR("#fecaca", "#dc2626", 2), k: "ayun tunda" }],
      tanah: { alasT: SENI.paskahAlas, h: 24, kiri: SENI.paskahKiri, kanan: SENI.paskahKanan },
      logo: ART.telingaKelinci, logoPos: { x: -3, y: -16, w: 20 },
      parade: [{ g: ART.kelinci, dur: 15, jenis: "darat", gerak: "lompat", jatuh: "telur" },
        { g: SENI.ayam, dur: 22, jenis: "darat", gerak: "jalan" },
        { g: SENI.duaKelinci, dur: 8, jenis: "darat", gerak: "lompat-cepat" }],
      judul: function () { return "Selamat Paskah"; }, sub: function () { return "Damai dan sukacita kebangkitan-Nya"; }, ikon: ART.telingaKelinci
    },
    agustus: {
      latar: "linear-gradient(160deg,#b91c1c 0%,#dc2626 50%,#f1f5f9 50%,#fff 100%)",
      pita: [{ bg: url(S(40, 22, '<path d="M0 1.5 Q20 5 40 1.5" fill="none" stroke="#9ca3af" stroke-width="1"/><polygon points="2,2.5 18,3.3 10,19" fill="#dc2626"/><polygon points="22,3.3 38,2.5 30,19" fill="#ffffff" stroke="#d1d5db" stroke-width=".8"/>')), h: 22 }],
      gantung: [{ x: "6%", g: BENDERA(), k: "kibar" }, { x: "94%", g: BENDERA(), k: "kibar tunda" }],
      tanah: { alasT: SENI.agAlas, h: 26, kiri: SENI.agKiri, kanan: SENI.agKanan },
      logo: ART.benderaMini, logoPos: { x: -2, y: -10, w: 16, kanan: true },
      parade: [{ g: ART.karung, dur: 15, jenis: "darat", gerak: "lompat", label: "Balap karung!" },
        { g: SENI.tambang, jenis: "pentas", label: "Tarik tambang — tarik!" },
        { g: SENI.pawai, dur: 22, jenis: "darat", gerak: "jalan", label: "Merdeka!" },
        { g: SENI.kerupuk, jenis: "pentas", label: "Lomba makan kerupuk" },
        { g: SENI.kelereng, dur: 26, jenis: "darat", gerak: "hati-hati", label: "Pelan-pelan…" }],
      partikelTgl: { "08-17": "merahputih" },
      judul: function (h) { return "Dirgahayu Republik Indonesia ke-" + (+h.slice(0, 4) - 1945); }, sub: function () { return "Merdeka! Terus melaju untuk Indonesia maju"; }, ikon: ART.benderaMini
    }
  };

  /* ---------------- Gaya ---------------- */
  var CSS =
    ":root{--hb-bg:#fff;--hb-fg:#0f172a;--hb-garis:#e2e8f0;--hb-redup:#64748b;--hb-salju:#6f97c2;--hb-salju-op:.8;--hb-bawah:0px}" +
    "html.hb-gelap{--hb-bg:#1e293b;--hb-fg:#f1f5f9;--hb-garis:#334155;--hb-redup:#94a3b8;--hb-salju:#ffffff;--hb-salju-op:.9}" +
    "#hb-root{position:fixed;left:0;right:0;z-index:40;pointer-events:none;height:70px}" +
    "#hb-root .p{position:absolute;left:0;right:0;top:0;background-repeat:repeat-x}" +
    "#hb-root .p.k1{animation:hbKedip 2.4s steps(1) infinite}#hb-root .p.k2{animation:hbKedip 2.4s steps(1) -1.2s infinite}" +
    "@keyframes hbKedip{0%{opacity:1}50%{opacity:.25}}" +
    "#hb-root .g{position:absolute;top:0;transform-origin:50% 0;translate:-50% 0;filter:drop-shadow(0 2px 2px rgba(0,0,0,.22))}" +
    "#hb-root .g.kecil{scale:.78}" +
    ".hb-ayun{animation:hbAyun 4.6s ease-in-out infinite}.hb-kibar{animation:hbKibar 2.6s ease-in-out infinite}.hb-tunda{animation-delay:-2.3s}" +
    "@keyframes hbAyun{0%,100%{rotate:-5deg}50%{rotate:5deg}}@keyframes hbKibar{0%,100%{transform:skewY(0)}50%{transform:skewY(-5deg)}}" +
    "#hb-logo{position:fixed;z-index:41;pointer-events:none;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}" +
    "#hb-logo svg{width:100%;height:auto;display:block}" +
    ".hb-topi{position:relative}" +
    ".hb-topi::before{content:'';position:absolute;left:-9px;top:-12px;width:22px;height:18px;background:var(--hb-topi) no-repeat center/contain;rotate:-18deg;pointer-events:none;z-index:2;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25))}" +
    /* tanah (adegan bawah) */
    "#hb-tanah{position:fixed;left:0;right:0;bottom:var(--hb-bawah);height:0;z-index:38;pointer-events:none;transition:opacity .35s ease}" +
    "#hb-tanah .alas{position:absolute;left:0;right:0;bottom:0;background-repeat:repeat-x;background-position:0 100%}" +
    "#hb-tanah .alas.gl{display:none}html.hb-gelap #hb-tanah.dua .alas.tr{display:none}html.hb-gelap #hb-tanah.dua .alas.gl{display:block}" +
    "#hb-tanah .sisi{position:absolute;bottom:0;transform-origin:0 100%;filter:drop-shadow(0 2px 3px rgba(15,23,42,.16))}#hb-tanah .sisi.kanan{right:0;transform-origin:100% 100%}#hb-tanah .sisi.kiri{left:0}" +
    "#hb-tanah svg,#hb-parade svg{display:block;overflow:visible}" +
    ".hb-sj{fill:#e6eef8;stroke:#8fb0d1;stroke-width:1.3}html.hb-gelap .hb-sj{fill:#f8fafc;stroke:#cbd5e1;stroke-width:.6}" +
    "html.hb-dekat #hb-tanah{opacity:.12}html.hb-dekat #hb-parade.darat,html.hb-dekat #hb-parade.pentas,html.hb-dekat .hb-jatuh{opacity:.2}" +
    /* gerak kecil di dalam gambar */
    ".hb-k1,.hb-k2{transform-box:fill-box;transform-origin:50% 0;animation:hbKaki .45s ease-in-out infinite alternate}.hb-k2{animation-direction:alternate-reverse}" +
    "@keyframes hbKaki{from{rotate:-24deg}to{rotate:24deg}}" +
    ".hb-kd{animation:hbKedip 1.6s steps(1) infinite}.hb-kd2{animation:hbKedip 1.6s steps(1) -.8s infinite}" +
    ".hb-kelip{transform-box:fill-box;transform-origin:center;animation:hbKelipB 2.4s ease-in-out infinite}.hb-kelip2{transform-box:fill-box;transform-origin:center;animation:hbKelipB 3.2s ease-in-out -1.2s infinite}" +
    "@keyframes hbKelipB{0%,100%{opacity:1;scale:1}50%{opacity:.55;scale:.86}}" +
    ".hb-bob{animation:hbBob 1.2s ease-in-out infinite}@keyframes hbBob{0%,100%{translate:0 0}50%{translate:0 -3px}}" +
    ".hb-ayunb{transform-box:fill-box;transform-origin:50% 100%;animation:hbAyunB 4s ease-in-out infinite}@keyframes hbAyunB{0%,100%{rotate:-2.5deg}50%{rotate:2.5deg}}" +
    ".hb-lambai{transform-box:fill-box;transform-origin:0 100%;animation:hbLambai 1.4s ease-in-out infinite}@keyframes hbLambai{0%,100%{rotate:0deg}50%{rotate:-22deg}}" +
    ".hb-telinga{transform-box:fill-box;transform-origin:50% 100%;animation:hbTelinga 3.6s ease-in-out infinite}@keyframes hbTelinga{0%,80%,100%{rotate:0deg}85%{rotate:-14deg}90%{rotate:4deg}}" +
    ".hb-api{transform-box:fill-box;transform-origin:50% 100%;animation:hbApi .35s ease-in-out infinite alternate}@keyframes hbApi{from{scale:1 1}to{scale:.88 1.12}}" +
    ".hb-nyala{animation:hbNyala 3s ease-in-out infinite}@keyframes hbNyala{0%,100%{opacity:1}50%{opacity:.6}}" +
    ".hb-putar{transform-box:fill-box;transform-origin:center;animation:hbPutar .6s linear infinite}@keyframes hbPutar{to{rotate:360deg}}" +
    ".hb-panjat{animation:hbPanjat 7s ease-in-out infinite}@keyframes hbPanjat{0%{translate:0 118px}40%{translate:0 70px}48%{translate:0 92px}80%{translate:0 50px}86%{translate:0 50px}100%{translate:0 118px}}" +
    ".hb-ayun-p{transform-box:fill-box;transform-origin:50% 0;animation:hbAyunB 5s ease-in-out infinite}" +
    ".hb-kibar2,.hb-kibar3{transform-box:fill-box;transform-origin:0 50%;animation:hbKibar2 1.4s ease-in-out infinite}.hb-kibar3{animation-delay:-.7s}@keyframes hbKibar2{0%,100%{transform:skewY(0) scaleX(1)}50%{transform:skewY(-6deg) scaleX(.9)}}" +
    ".hb-rahang{animation:hbRahang2 .8s ease-in-out infinite}@keyframes hbRahang2{0%,100%{translate:0 0}50%{translate:0 5px}}" +
    ".hb-brs-kepala{transform-box:fill-box;transform-origin:50% 90%;animation:hbKepalaB 1.6s ease-in-out infinite}@keyframes hbKepalaB{0%,100%{rotate:-5deg}50%{rotate:5deg}}" +
    ".hb-kelopak{transform-box:fill-box;transform-origin:50% 0;scale:1 .32;animation:hbKelopak 3.8s ease-in-out infinite}@keyframes hbKelopak{0%,90%,100%{scale:1 .32}94%{scale:1 1}}" +
    ".hb-brs-loncat{animation:hbBrsLoncat .55s ease-in-out infinite alternate}@keyframes hbBrsLoncat{from{translate:0 0}to{translate:0 -7px}}" +
    ".hb-kedipm{transform-box:fill-box;transform-origin:50% 0;animation:hbKedipM 3.4s ease-in-out infinite}@keyframes hbKedipM{0%,88%,100%{scale:1 1}93%{scale:1 2.6}}" +
    ".hb-ekor{animation:hbBob .6s ease-in-out infinite}" +
    ".hb-goyah{animation:hbGoyah .9s ease-in-out infinite}@keyframes hbGoyah{0%,100%{translate:-.8px 0}50%{translate:.8px 0}}" +
    ".hb-tarik{animation:hbTarik 1.6s ease-in-out infinite}@keyframes hbTarik{0%,100%{translate:-9px 0}50%{translate:9px 0}}" +
    ".hb-loncat{animation:hbLoncat .9s ease-in-out infinite}@keyframes hbLoncat{0%,100%{translate:0 0}40%{translate:0 -9px}}" +
    ".hb-sowan-kiri{animation:hbSowanKiri 2.2s cubic-bezier(.3,.7,.4,1) both}.hb-sowan-kanan{animation:hbSowanKanan 2.2s cubic-bezier(.3,.7,.4,1) both}" +
    "@keyframes hbSowanKiri{from{translate:-30px 0}to{translate:70px 0}}@keyframes hbSowanKanan{from{translate:30px 0}to{translate:-70px 0}}" +
    ".hb-hati{opacity:0;transform-box:fill-box;transform-origin:center;animation:hbHati 1.6s ease-out 2.2s both}@keyframes hbHati{0%{opacity:0;scale:.3}40%{opacity:1;scale:1.25}100%{opacity:1;scale:1;translate:0 -6px}}" +
    "#hb-fx{position:fixed;inset:0;pointer-events:none;z-index:39;overflow:hidden}" +
    "#hb-fx i{position:absolute;top:-16px;display:block;animation:hbJatuh linear infinite;will-change:transform}" +
    "@keyframes hbJatuh{0%{transform:translate3d(0,-16px,0) rotate(0)}100%{transform:translate3d(var(--dx,20px),106vh,0) rotate(var(--r,360deg))}}" +
    "#hb-fx i.salju{color:var(--hb-salju);opacity:var(--hb-salju-op)}#hb-fx i svg{width:100%;height:100%;display:block}" +
    "#hb-fx i.titik{border-radius:50%;background:var(--hb-salju);opacity:var(--hb-salju-op)}" +
    "#hb-fx i.kf{border-radius:1px}" +
    "#hb-fx i.bt{animation:hbKelip 3s ease-in-out infinite}" +
    "@keyframes hbKelip{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:.95;transform:scale(1)}}" +
    "#hb-fx .kembang{position:absolute;width:2px;height:2px}" +
    "#hb-fx .kembang b{position:absolute;left:0;top:0;width:3.5px;height:3.5px;border-radius:50%;animation:hbPercik 1.5s cubic-bezier(.1,.7,.3,1) forwards}" +
    "@keyframes hbPercik{0%{transform:translate(0,0);opacity:1}75%{opacity:1}100%{transform:translate(var(--x),calc(var(--y) + 10px));opacity:0}}" +
    /* parade */
    "#hb-parade{position:fixed;left:0;z-index:41;pointer-events:none;will-change:transform;filter:drop-shadow(0 3px 3px rgba(0,0,0,.18));transition:opacity .35s}" +
    "#hb-parade.udara,#hb-parade.darat{animation:hbLewat var(--d) linear forwards}" +
    "#hb-parade.darat{top:auto;bottom:calc(var(--hb-bawah) + 4px)}" +
    "#hb-parade .isi{display:block;position:relative}" +
    "#hb-parade.terbang .isi{animation:hbMelayang 2.2s ease-in-out infinite}#hb-parade.ombak .isi{animation:hbMelayang 1.6s ease-in-out infinite}" +
    "#hb-parade.jalan .isi{animation:hbGoyang .45s ease-in-out infinite}#hb-parade.lari .isi{animation:hbLompat .38s ease-in-out infinite;--tinggi:-5px}" +
    "#hb-parade.lompat .isi{animation:hbLompat .7s cubic-bezier(.3,0,.5,1) infinite}#hb-parade.lompat-cepat .isi{animation:hbLompat .42s cubic-bezier(.3,0,.5,1) infinite;--tinggi:-12px}" +
    "#hb-parade.hati-hati .isi{animation:hbGoyang 1s ease-in-out infinite}" +
    "@keyframes hbLewat{0%{transform:translateX(-240px)}100%{transform:translateX(calc(100vw + 40px))}}" +
    "@keyframes hbMelayang{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-10px) rotate(2deg)}}" +
    "@keyframes hbGoyang{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.8px)}}" +
    "@keyframes hbLompat{0%,100%{transform:translateY(0)}45%{transform:translateY(var(--tinggi,-16px))}}" +
    "#hb-parade.pentas{left:50%;bottom:calc(var(--hb-bawah) + 4px);translate:-50% 0;animation:hbPentas 10s ease both}" +
    "@keyframes hbPentas{0%{opacity:0;transform:translateY(14px)}7%{opacity:1;transform:none}90%{opacity:1;transform:none}100%{opacity:0;transform:translateY(8px)}}" +
    ".hb-label{position:absolute;left:50%;bottom:100%;translate:-50% -6px;white-space:nowrap;background:#fff;color:#0f172a;border:1px solid #e2e8f0;border-radius:999px;padding:3px 10px;font:700 12px/1.3 Inter,system-ui,-apple-system,'Segoe UI',sans-serif;box-shadow:0 4px 12px rgba(15,23,42,.14)}" +
    "html.hb-gelap .hb-label{background:#1e293b;color:#f1f5f9;border-color:#334155}" +
    ".hb-label.tunda{opacity:0;animation:hbMuncul .5s ease var(--lt,2.4s) forwards}" +
    ".hb-jatuh{position:fixed;z-index:39;pointer-events:none;animation:hbKado 6s ease forwards;transition:opacity .35s}" +
    "@keyframes hbKado{0%{transform:translateY(-26px) rotate(-20deg);opacity:0}12%{transform:translateY(0) rotate(0);opacity:1}80%{opacity:1}100%{opacity:0}}" +
    /* kembang api bertulisan & balon */
    "#hb-parade.teks{left:50%;translate:-50% 0;filter:none}" +
    "#hb-parade.teks b{position:absolute;left:0;top:0;width:var(--s);height:var(--s);border-radius:50%;background:var(--c);box-shadow:0 0 6px var(--c),0 0 12px var(--c);opacity:0;" +
    "transform:translate(var(--ox),var(--oy));animation:hbMekar 1.1s cubic-bezier(.15,.85,.3,1) var(--t) forwards,hbKerlip .7s ease-in-out calc(var(--t) + 1.1s) infinite alternate}" +
    "#hb-parade.teks.pudar b{transition:transform 1.4s ease-in,opacity 1.4s ease-in;transform:translate(var(--x),calc(var(--y) + 40px))!important;opacity:0!important;animation:none}" +
    "@keyframes hbMekar{0%{opacity:1;transform:translate(var(--ox),var(--oy)) scale(.4)}100%{opacity:1;transform:translate(var(--x),var(--y))}}" +
    "@keyframes hbKerlip{from{opacity:1;transform:translate(var(--x),var(--y))}to{opacity:.55;transform:translate(var(--x),var(--y)) scale(.8)}}" +
    "#hb-parade.teks i{position:absolute;width:3px;height:16px;border-radius:2px;background:linear-gradient(#fde68a,transparent);left:var(--ox);top:0;opacity:0;animation:hbRoket .6s ease-out forwards}" +
    "@keyframes hbRoket{0%{opacity:1;transform:translateY(70vh)}100%{opacity:0;transform:translateY(var(--oy))}}" +
    ".hb-balon{position:fixed;bottom:-80px;z-index:41;pointer-events:none;animation:hbBalon var(--d) ease-in forwards;filter:drop-shadow(0 3px 3px rgba(0,0,0,.15))}" +
    ".hb-balon svg{display:block;animation:hbAyun 3s ease-in-out infinite;transform-origin:50% 100%}" +
    "@keyframes hbBalon{to{transform:translateY(calc(-100vh - 140px))}}" +
    /* kartu ucapan */
    "#hb-kartu{position:fixed;left:14px;bottom:calc(var(--hb-bawah) + 150px);z-index:45;display:flex;align-items:stretch;max-width:min(360px,calc(100vw - 28px));" +
    "border-radius:14px;overflow:hidden;background:var(--hb-bg);color:var(--hb-fg);border:1px solid var(--hb-garis);" +
    "box-shadow:0 10px 30px rgba(15,23,42,.2);font:500 13px/1.35 Inter,system-ui,-apple-system,'Segoe UI',sans-serif;animation:hbMuncul .6s cubic-bezier(.2,.9,.3,1.2)}" +
    "#hb-kartu .seni{width:64px;flex:none;display:grid;place-items:center}" +
    "#hb-kartu .seni svg{width:36px;height:auto;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35));animation:hbAyun 3.2s ease-in-out infinite}" +
    "#hb-kartu .teks{padding:10px 8px 9px 12px;flex:1}#hb-kartu b{display:block;font-size:13.5px;font-weight:700}" +
    "#hb-kartu small{display:block;color:var(--hb-redup);font-size:12px;font-weight:400;margin-top:1px}" +
    "#hb-kartu button{all:unset;cursor:pointer;color:var(--hb-redup);font-size:18px;line-height:1;width:28px;display:grid;place-items:center;flex:none}" +
    "#hb-kartu button:hover,#hb-kartu button:focus-visible{background:rgba(100,116,139,.14);color:var(--hb-fg)}" +
    "@keyframes hbMuncul{from{transform:translateY(16px) scale(.96);opacity:0}to{transform:none;opacity:1}}" +
    "@media print{#hb-root,#hb-fx,#hb-kartu,#hb-logo,#hb-parade,#hb-tanah,.hb-jatuh,.hb-balon{display:none!important}.hb-topi::before{display:none!important}}" +
    "@media (prefers-reduced-motion:reduce){#hb-root *,#hb-kartu *,#hb-kartu,#hb-root .p,#hb-tanah *{animation:none!important}#hb-fx,#hb-parade,.hb-jatuh,.hb-balon{display:none!important}}" +
    "@media (min-width:1100px){#hb-tanah .sisi{scale:1.15}}" +
    "@media (max-width:720px){#hb-root{height:12px!important}#hb-root .p{display:none}#hb-root .p:first-child{display:block;height:12px!important;background-size:auto 12px}#hb-root .g{display:none!important}#hb-logo{display:none}}" +
    "@media (max-width:640px){#hb-root .g{display:none}#hb-root .g:first-of-type,#hb-root .g:last-of-type{display:block}#hb-parade.udara,#hb-parade.darat,#hb-parade.pentas{scale:.72;transform-origin:0 100%}#hb-parade.pentas{transform-origin:50% 100%}#hb-tanah .sisi{scale:.5}.hb-label{font-size:13px}}";

  /* ---------------- Penyimpanan per tab / pengguna ---------------- */
  var K_KARTU = "hiasan_bm_kartu", K_PARADE = "hiasan_bm_parade", K_URUT = "hiasan_bm_urut_";
  function baca(k, s) { try { return (s ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } }
  function tulis(k, v, s) { try { var st = s ? sessionStorage : localStorage; if (v === null) st.removeItem(k); else st.setItem(k, v); } catch (e) { /* abaikan */ } }

  /* ---------------- Bantu tata letak ---------------- */
  function gerakDikurangi() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function bar() {
    var c = document.querySelectorAll("header, nav, [data-topbar]");
    for (var i = 0; i < c.length; i++) {
      var r = c[i].getBoundingClientRect();
      if (r.top <= 1 && r.height >= 28 && r.height <= 90 && r.width >= window.innerWidth * 0.6) return c[i];
    }
    return null;
  }
  function tinggiBar() { var b = bar(); return b ? Math.round(b.getBoundingClientRect().bottom) : 48; }
  /* Bar bawah yang menempel (mis. tombol Submit di HP): adegan tanah duduk di atasnya. */
  function tinggiBarBawah() {
    var el = document.elementFromPoint(window.innerWidth / 2, window.innerHeight - 3);
    for (var n = 0; el && el !== document.body && n < 8; el = el.parentElement, n++) {
      var cs = getComputedStyle(el);
      if (cs.position === "fixed" || cs.position === "sticky") {
        var r = el.getBoundingClientRect();
        if (r.bottom >= window.innerHeight - 2 && r.height < 140 && r.width > window.innerWidth * 0.5) return Math.round(r.height);
      }
    }
    return 0;
  }
  function logoBar() {
    var b = bar(); if (!b) return null;
    var c = b.querySelectorAll("svg, img, [data-logo]");
    for (var i = 0; i < c.length; i++) {
      var r = c[i].getBoundingClientRect();
      if (r.left < 120 && r.width >= 14 && r.width <= 48 && r.height >= 14 && r.height <= 48) return c[i];
    }
    return null;
  }
  function gelap() {
    var h = document.documentElement, b = document.body;
    if (h.classList.contains("dark") || h.dataset.theme === "dark" || (b && (b.classList.contains("dark") || b.dataset.theme === "dark"))) return true;
    if (h.classList.contains("light") || h.dataset.theme === "light") return false;
    var bg = getComputedStyle(b || h).backgroundColor.match(/[\d.]+/g);
    if (bg && bg.length >= 3 && (bg[3] === undefined || +bg[3] > 0)) return (+bg[0] * 0.299 + +bg[1] * 0.587 + +bg[2] * 0.114) < 110;
    return false;
  }
  function segarMode() { document.documentElement.classList.toggle("hb-gelap", gelap()); }
  function segarBawah() { document.documentElement.style.setProperty("--hb-bawah", tinggiBarBawah() + "px"); }

  /* ---------------- Lapisan ---------------- */
  var aktif = null, hariAktif = null, pengamat = null, pengamatMode = null, waktuTombol = 0, timerKembang = null, timerParade = null, timerJatuh = null;
  function lepas() {
    ["hb-root", "hb-fx", "hb-kartu", "hb-logo", "hb-parade", "hb-tanah"].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });
    document.querySelectorAll(".hb-topi").forEach(function (e) { e.classList.remove("hb-topi"); });
    document.querySelectorAll(".hb-jatuh, .hb-balon").forEach(function (e) { e.remove(); });
    if (pengamat) { pengamat.disconnect(); pengamat = null; }
    if (pengamatMode) { pengamatMode.disconnect(); pengamatMode = null; }
    clearInterval(timerKembang); clearTimeout(timerParade); clearInterval(timerJatuh); timerKembang = timerParade = timerJatuh = null;
    document.documentElement.classList.remove("hb-dekat");
    aktif = null;
  }
  function wadahFx() {
    var w = document.getElementById("hb-fx");
    if (!w) { w = document.createElement("div"); w.id = "hb-fx"; w.setAttribute("aria-hidden", "true"); document.body.appendChild(w); }
    return w;
  }

  function buatPartikel(jenis) {
    if (gerakDikurangi()) return;
    var w = wadahFx(), kecil = window.innerWidth < 640, i, p, s;
    if (jenis === "bintang") {
      var top = tinggiBar();
      for (i = 0; i < (kecil ? 6 : 12); i++) {
        p = document.createElement("i"); p.className = "bt"; s = 7 + Math.random() * 6;
        p.style.cssText = "width:" + s + "px;height:" + s + "px;left:" + (Math.random() * 100) + "vw;top:" + (top + 18 + Math.random() * 46) + "px;animation-delay:" + (-Math.random() * 3) + "s;animation-duration:" + (2.4 + Math.random() * 2) + "s";
        p.innerHTML = ART.bintang; w.appendChild(p);
      }
      return;
    }
    var n = kecil ? 12 : (jenis === "salju" ? 34 : 22);
    for (i = 0; i < n; i++) {
      p = document.createElement("i");
      if (jenis === "salju") {
        if (i % 3 === 0) { p.className = "titik"; s = 3 + Math.random() * 3; } else { p.className = "salju"; s = 7 + Math.random() * 9; p.innerHTML = ART.kepingSalju; }
        p.style.animationDuration = (12 + Math.random() * 10) + "s";
      } else if (jenis === "koin") {
        if (i % 2) continue;
        s = 10 + Math.random() * 5; p.innerHTML = ART.koin; p.style.animationDuration = (10 + Math.random() * 8) + "s";
      } else {
        var warna = jenis === "merahputih" ? ["#dc2626", "#ffffff", "#dc2626", "#f1f5f9"] : ["#f5c542", "#ef4444", "#3b82f6", "#22c55e", "#a855f7", "#cbd5e1"];
        var c = warna[i % warna.length];
        s = 6 + Math.random() * 4; p.className = "kf"; p.style.background = c; p.style.height = (s * 0.45) + "px";
        if (c === "#ffffff" || c === "#f1f5f9") p.style.boxShadow = "0 0 0 1px #d1d5db";
        p.style.animationDuration = (8 + Math.random() * 6) + "s";
      }
      p.style.width = s + "px"; if (p.className !== "kf") p.style.height = s + "px";
      p.style.left = (Math.random() * 100) + "vw";
      p.style.setProperty("--dx", (Math.random() * 80 - 40) + "px");
      p.style.setProperty("--r", (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360) + "deg");
      p.style.animationDelay = (-Math.random() * 20) + "s";
      w.appendChild(p);
    }
  }

  function kembangApi() {
    if (gerakDikurangi()) return;
    var w = wadahFx(), warna = ["#f5c542", "#ef4444", "#3b82f6", "#22c55e", "#e879f9", "#f97316"], top = tinggiBar();
    function ledak(x, y) {
      var k = document.createElement("div"); k.className = "kembang"; k.style.left = x + "px"; k.style.top = y + "px";
      var c = warna[Math.floor(Math.random() * warna.length)];
      for (var i = 0; i < 16; i++) {
        var b = document.createElement("b"), a = (i / 16) * Math.PI * 2, r = 26 + Math.random() * 16;
        b.style.background = i % 3 === 0 ? "#fde68a" : c; b.style.setProperty("--x", (Math.cos(a) * r) + "px"); b.style.setProperty("--y", (Math.sin(a) * r) + "px");
        k.appendChild(b);
      }
      w.appendChild(k); setTimeout(function () { k.remove(); }, 1600);
    }
    [[0.12, 42], [0.88, 36]].forEach(function (u, i) {
      setTimeout(function () { if (aktif) ledak(window.innerWidth * u[0], top + u[1]); }, 500 + i * 650);
    });
    timerKembang = setInterval(function () {
      if (document.hidden || !aktif) return;
      ledak(window.innerWidth * (Math.random() < 0.5 ? 0.05 + Math.random() * 0.12 : 0.83 + Math.random() * 0.12), top + 34 + Math.random() * 26);
    }, 9000);
  }

  /* Huruf titik 5x7 untuk kembang api bertulisan. */
  var HURUF = {
    "0": "01110100011001110101110011000101110", "1": "00100011000010000100001000010001110", "2": "01110100010000100010001000100011111",
    "3": "11110000010000101110000010000111110", "4": "00010001100101010010111110001000010", "5": "11111100001111000001000011000101110",
    "6": "00110010001000011110100011000101110", "7": "11111000010001000100010000100001000", "8": "01110100011000101110100011000101110",
    "9": "01110100011000101111000010001001100", S: "01111100001000001110000010000111110", E: "11111100001000011110100001000011111",
    L: "10000100001000010000100001000011111", A: "01110100011000111111100011000110001", M: "10001110111010110101100011000110001",
    T: "11111001000010000100001000010000100", H: "10001100011000111111100011000110001", U: "10001100011000110001100011000101110",
    N: "10001110011010110011100011000110001", B: "11110100011000111110100011000111110", R: "11110100011000111110101001001010001", " ": "00000000000000000000000000000000000"
  };
  function teksKembang(teks) {
    var baris = teks.split("|"), kecil = window.innerWidth < 640;
    var maks = Math.max.apply(null, baris.map(function (b) { return b.length; }));
    var sp = Math.max(4, Math.min(baris.length > 1 ? 9 : 14, Math.floor((window.innerWidth * 0.8) / (maks * 6))));
    var ukuran = Math.max(3, sp * 0.62), lebar = maks * 6 * sp, tinggi = baris.length * 9 * sp;
    var d = document.createElement("div"); d.id = "hb-parade"; d.className = "teks"; d.setAttribute("aria-hidden", "true");
    d.style.cssText = "top:" + (tinggiBar() + (kecil ? 70 : 90)) + "px;width:" + lebar + "px;height:" + tinggi + "px";
    var warna = document.documentElement.classList.contains("hb-gelap") ? [["#fde047", "#f97316"], ["#f472b6", "#a855f7"], ["#60a5fa", "#22d3ee"]] : [["#f59e0b", "#ef4444"], ["#db2777", "#7c3aed"], ["#2563eb", "#0891b2"]], html = "";
    baris.forEach(function (b, bi) {
      var ox = lebar / 2 + (bi - (baris.length - 1) / 2) * 60, oy = bi * 9 * sp + 3 * sp, mulai = 0.55 + bi * 0.9;
      html += '<i style="--ox:' + ox + "px;--oy:" + oy + "px;animation-delay:" + (mulai - 0.55) + 's"></i>';
      var x0 = (maks - b.length) * 3 * sp;
      for (var c = 0; c < b.length; c++) {
        var g = HURUF[b[c]] || HURUF[" "];
        for (var k = 0; k < 35; k++) if (g[k] === "1") {
          var x = x0 + (c * 6 + (k % 5)) * sp, y = (bi * 9 + Math.floor(k / 5)) * sp, cc = warna[bi % 3][(c + k) % 2];
          html += '<b style="--s:' + ukuran + "px;--c:" + cc + ";--ox:" + ox + "px;--oy:" + oy + "px;--x:" + x + "px;--y:" + y + "px;--t:" + (mulai + Math.random() * 0.15).toFixed(2) + 's"></b>';
        }
      }
    });
    d.innerHTML = html; document.body.appendChild(d);
    setTimeout(function () { d.classList.add("pudar"); }, 5200 + baris.length * 900);
    setTimeout(function () { d.remove(); }, 7000 + baris.length * 900);
  }
  function balonNaik() {
    var warna = ["#ef4444", "#f5c542", "#3b82f6", "#22c55e", "#a855f7", "#f472b6", "#f97316"], n = window.innerWidth < 640 ? 6 : 11;
    for (var i = 0; i < n; i++) (function (i) {
      setTimeout(function () {
        if (!aktif) return;
        var b = document.createElement("div"); b.className = "hb-balon"; b.setAttribute("aria-hidden", "true");
        b.style.left = (4 + Math.random() * 92) + "vw"; b.style.color = warna[i % warna.length];
        b.style.setProperty("--d", (9 + Math.random() * 5) + "s"); b.style.scale = (0.8 + Math.random() * 0.5).toFixed(2);
        b.innerHTML = SENI.balon; document.body.appendChild(b);
        b.addEventListener("animationend", function (e) { if (e.target === b) b.remove(); });
      }, i * 450);
    })(i);
  }

  /* Satu parade. Urutan bergilir per tab; berikutnya 2 menit kemudian. */
  var JEDA_PARADE = 2 * 60000;
  function paradeSatu(G, key) {
    var daftar = G.parade || []; if (!daftar.length || gerakDikurangi()) return;
    var i = (+baca(K_URUT + key, true) || 0) % daftar.length;
    tulis(K_URUT + key, String(i + 1), true);
    tulis(K_PARADE, String(Date.now()), true);
    var P = daftar[i], lama = document.getElementById("hb-parade"); if (lama) lama.remove();
    clearInterval(timerJatuh);
    if (P.jenis === "teks") return teksKembang(P.teks(hariAktif));
    if (P.jenis === "balon") return balonNaik();
    var g = P.g, label = P.label;
    if (P.shio) {
      var y = +hariAktif.slice(0, 4) + (hariAktif.slice(5, 7) === "12" ? 1 : 0), sh = shio(y);
      g = HEWAN[sh.hewan] || HEWAN.Kambing; label = "Tahun " + sh.hewan + " " + sh.unsur;
    }
    var d = document.createElement("div"); d.id = "hb-parade"; d.setAttribute("aria-hidden", "true");
    d.className = P.jenis + " " + (P.gerak || "");
    var kecil = window.innerWidth < 640;
    if (P.jenis === "udara") d.style.top = (tinggiBar() + 24) + "px";
    if (P.dur) d.style.setProperty("--d", (kecil ? P.dur * 0.7 : P.dur) + "s");
    d.innerHTML = '<span class="isi">' + g + "</span>";
    if (label) {
      var l = document.createElement("span"); l.className = "hb-label" + (P.labelTunda ? " tunda" : ""); l.textContent = label;
      if (P.shio) { l.style.background = sh.warna; l.style.color = "#fff"; l.style.borderColor = sh.warna; }
      if (P.labelTunda) l.style.setProperty("--lt", P.labelTunda + "s");
      d.querySelector(".isi").appendChild(l);
    }
    document.body.appendChild(d);
    d.addEventListener("animationend", function (e) { if (e.target === d) { d.remove(); clearInterval(timerJatuh); } });
    if (P.jatuh) {
      timerJatuh = setInterval(function () {
        if (!d.isConnected) return clearInterval(timerJatuh);
        var r = d.getBoundingClientRect(); if (r.left < 20 || r.left > window.innerWidth - 60) return;
        var j = document.createElement("div"); j.className = "hb-jatuh"; j.setAttribute("aria-hidden", "true");
        j.style.left = (r.left + 8) + "px"; j.style.bottom = "calc(var(--hb-bawah) + 6px)";
        j.innerHTML = P.jatuh === "kado" ? S(22, 22, KADO(3, 6, 16, 14, ["#2563eb", "#16a34a", "#dc2626", "#7c3aed"][Math.floor(Math.random() * 4)], "#fde047"))
          : S(18, 24, TELURD(1, 1, 1, ["#fbcfe8", "#bfdbfe", "#fde68a", "#bbf7d0"][Math.floor(Math.random() * 4)], ["#db2777", "#2563eb", "#d97706", "#16a34a"][Math.floor(Math.random() * 4)]));
        document.body.appendChild(j);
        setTimeout(function () { j.remove(); }, 6100);
      }, P.jatuh === "kado" ? 2600 : 2000);
    }
  }
  function jadwalParade(G, key, segera) {
    clearTimeout(timerParade);
    if (!G.parade || gerakDikurangi()) return;
    var lalu = Date.now() - (+baca(K_PARADE, true) || 0);
    var tunggu = segera ? 1800 : Math.max(2500, JEDA_PARADE - lalu);
    timerParade = setTimeout(function jalan() {
      if (!aktif) return;
      if (!document.hidden) paradeSatu(T[aktif], aktif);
      timerParade = setTimeout(jalan, JEDA_PARADE);
    }, tunggu);
  }

  function pasangTanah(G, h) {
    if (!G.tanah) return;
    var t = G.tanah, w = document.createElement("div"); w.id = "hb-tanah"; w.setAttribute("aria-hidden", "true");
    var html = '<div class="alas tr" style="height:' + t.h + "px;background-image:" + url(t.alasT).replace(/"/g, "&quot;") + '"></div>';
    if (t.alasG) { w.className = "dua"; html += '<div class="alas gl" style="height:' + t.h + "px;background-image:" + url(t.alasG).replace(/"/g, "&quot;") + '"></div>'; }
    html += '<div class="sisi kiri">' + (typeof t.kiri === "function" ? t.kiri(h) : t.kiri) + '</div><div class="sisi kanan">' + (typeof t.kanan === "function" ? t.kanan(h) : t.kanan) + "</div>";
    w.innerHTML = html; document.body.appendChild(w);
  }

  /* Saat kursor/jari mendekati bagian bawah layar, adegan bawah memudar supaya isi halaman terbaca jelas. */
  var dekatTimer = null;
  function pantauDekat() {
    if (window.__hbDekat) return; window.__hbDekat = true;
    var raf = 0;
    document.addEventListener("mousemove", function (e) {
      if (raf || !aktif) return;
      raf = requestAnimationFrame(function () { raf = 0; document.documentElement.classList.toggle("hb-dekat", e.clientY > window.innerHeight - 150); });
    }, { passive: true });
    document.addEventListener("mouseleave", function () { document.documentElement.classList.remove("hb-dekat"); });
    document.addEventListener("touchstart", function (e) {
      if (!aktif || !e.touches[0]) return;
      if (e.touches[0].clientY > window.innerHeight - 170) {
        document.documentElement.classList.add("hb-dekat"); clearTimeout(dekatTimer);
        dekatTimer = setTimeout(function () { document.documentElement.classList.remove("hb-dekat"); }, 5000);
      }
    }, { passive: true });
  }

  function pasangLogo(G) {
    if (!G.logo) return;
    var el = logoBar(), lama = document.getElementById("hb-logo");
    if (!el) { if (lama) lama.remove(); return; }
    var r = el.getBoundingClientRect(), P = G.logoPos, d = lama || document.createElement("div");
    d.id = "hb-logo"; d.setAttribute("aria-hidden", "true");
    d.style.width = P.w + "px";
    d.style.left = (P.kanan ? r.right + P.x - P.w / 2 : r.left + P.x) + "px";
    d.style.top = (r.top + P.y) + "px";
    if (!lama) { d.innerHTML = G.logo; document.body.appendChild(d); }
  }

  /* Topi Santa di tombol utama yang terlihat (maks. 6). Tombol di tabel, dialog, menu, dan bar atas dilewati. */
  function warnaKuat(el) {
    var c = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
    if (!c || (c[3] !== undefined && +c[3] < 0.6)) return false;
    var r = +c[0], g = +c[1], b = +c[2], mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    return (mx - mn) > 60 || mx < 70;
  }
  function pasangTopi(G) {
    if (!G.tombol) return;
    var now = Date.now(); if (now - waktuTombol < 800) return; waktuTombol = now;
    var b = bar(), pakai = document.querySelectorAll(".hb-topi").length;
    var calon = document.querySelectorAll("button, a[class*='btn'], a[class*='button'], [role=button]");
    for (var i = 0; i < calon.length && pakai < 6; i++) {
      var el = calon[i];
      if (el.classList.contains("hb-topi") || (b && b.contains(el)) || el.closest("#hb-kartu, [role=dialog], dialog, table, nav, aside")) continue;
      var r = el.getBoundingClientRect();
      if (r.width < 56 || r.height < 30 || r.height > 64 || r.top < 0 || r.top > window.innerHeight) continue;
      var cs = getComputedStyle(el);
      if (cs.overflow === "hidden" || cs.visibility === "hidden" || +cs.opacity < 0.5 || cs.position === "fixed" || !warnaKuat(el)) continue;
      el.classList.add("hb-topi"); pakai++;
    }
  }

  /* Kartu ucapan: sekali sehari, hilang sendiri setelah 12 detik. Bisa ditutup dengan ×. */
  function kartu(G, key, h, paksa) {
    var kunci = key + ":" + h;
    if (!paksa && baca(K_KARTU) === kunci) return;
    var k = document.createElement("div"); k.id = "hb-kartu"; k.setAttribute("role", "status");
    k.innerHTML = '<span class="seni">' + G.ikon + '</span><span class="teks"><b></b><small></small></span><button type="button" aria-label="Tutup ucapan">×</button>';
    k.querySelector(".seni").style.background = G.latar;
    k.querySelector("b").textContent = G.judul(h);
    k.querySelector("small").textContent = G.sub(h);
    k.querySelector("button").addEventListener("click", function () { tulis(K_KARTU, kunci); k.remove(); });
    document.body.appendChild(k);
    if (!paksa) tulis(K_KARTU, kunci);
    setTimeout(function () {
      if (!k.isConnected || k.matches(":hover")) return;
      k.style.transition = "opacity .5s, transform .5s"; k.style.opacity = "0"; k.style.transform = "translateY(10px)";
      setTimeout(function () { k.remove(); }, 520);
    }, 12000);
  }

  function pasang(opsi) {
    opsi = opsi || {};
    lepas();
    var h = opsi.tanggal || hariIniWIB();
    var key = opsi.tema !== undefined ? opsi.tema : tema(h);
    if (!key || !T[key]) return null;
    var G = T[key]; aktif = key; hariAktif = h;
    if (!document.getElementById("hb-css")) { var st = document.createElement("style"); st.id = "hb-css"; st.textContent = CSS; document.head.appendChild(st); }
    document.documentElement.style.setProperty("--hb-topi", url(ART.topiSanta));
    segarMode(); segarBawah();

    var top = opsi.top != null ? opsi.top : tinggiBar();
    var w = document.createElement("div"); w.id = "hb-root"; w.setAttribute("aria-hidden", "true"); w.style.top = top + "px"; w.dataset.tema = key;
    G.pita.forEach(function (p) {
      var d = document.createElement("div"); d.className = "p" + (p.kedip ? " k" + p.kedip : "");
      d.style.height = p.h + "px"; d.style.backgroundImage = p.bg; w.appendChild(d);
    });
    G.gantung.forEach(function (o) {
      var d = document.createElement("div");
      d.className = "g" + (o.k || "").split(" ").map(function (c) { return c ? " hb-" + c : ""; }).join("") + (o.kecil ? " kecil" : "");
      d.style.left = o.x; d.innerHTML = o.g; w.appendChild(d);
    });
    document.body.appendChild(w);
    pasangTanah(G, h);
    pantauDekat();

    var jenis = (G.partikelTgl && G.partikelTgl[h.slice(5)]) || G.partikel;
    if (jenis) buatPartikel(jenis);
    if (G.kembangApi) kembangApi();
    jadwalParade(G, key, opsi.paksa);
    pasangLogo(G);
    pasangTopi(G);
    kartu(G, key, h, opsi.paksa);

    /* Ikuti perubahan halaman (aplikasi satu halaman), tema terang/gelap, dan ukuran layar. */
    var tunda = null;
    pengamat = new MutationObserver(function () {
      clearTimeout(tunda);
      tunda = setTimeout(function () { if (aktif) { segarMode(); segarBawah(); pasangLogo(G); pasangTopi(G); } }, 500);
    });
    pengamat.observe(document.body, { childList: true, subtree: true });
    pengamatMode = new MutationObserver(segarMode);
    pengamatMode.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
    if (!window.__hbUkur) {
      window.__hbUkur = true;
      window.addEventListener("resize", function () {
        var e = document.getElementById("hb-root"); if (e && opsi.top == null) e.style.top = tinggiBar() + "px";
        if (aktif) { pasangLogo(T[aktif]); segarBawah(); }
      });
    }
    return key;
  }

  function mulai() {
    try { if (window.top !== window.self) return; } catch (e) { return; } /* tidak dobel di dalam bingkai */
    var q = (location.search.match(/[?&]hiasan=([a-z]+)/) || [])[1];
    if (q === "mati") return lepas();
    var sc = document.currentScript || document.querySelector('script[src*="hiasan.js"]');
    var top = sc && sc.dataset && sc.dataset.top ? +sc.dataset.top : null;
    setTimeout(function () { pasang(q && T[q] ? { tema: q, paksa: true, top: top } : { top: top }); }, 700);
  }

  window.HiasanBM = {
    tema: tema, pasang: pasang, lepas: lepas, daftar: Object.keys(T), paskah: paskah, shio: shio,
    paradeBerikut: function () { if (aktif) { paradeSatu(T[aktif], aktif); jadwalParade(T[aktif], aktif); } }
  };
  if (!window.HIASAN_BM_MANUAL) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mulai); else mulai();
  }
})();
