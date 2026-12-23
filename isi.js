// ===== EDIT FILE INI SAJA untuk menambah atau mengubah karya =====
const SITUS = {
  nama: "Kisah dari Kota Buku",
  penulis: "Donny Setiawan",
  logo: "", // contoh: "logo.png" jika ingin memakai gambar judul sendiri
  tentang: `Halo, saya Donny Setiawan.

Tulis perkenalan singkat tentang diri Anda di sini.`
};

// Cerita yang tampil di beranda
const BERLANGSUNG = {
  judul: "Mimpi Toko Buku, Setipis Kertas?",
  sinopsis: "Tulis sinopsis singkat cerita di sini.",
  chapter: [
    { judul: "Chapter 1", tanggal: "2026-12-23", isi: `Tulis isi chapter pertama di sini.

Beri satu baris kosong untuk paragraf baru.` }
    // Chapter baru: beri koma di atas, lalu salin blok { ... }
  ]
};

/* Format karya:
   { kategori: "cerpen", judul: "...", tanggal: "2026-12-23", isi: `...` }
   kategori: novel, cerpen, puisi, blog, lukisan, fotografi, kartografi
   Untuk karya seni tambahkan: gambar: "gambar/nama-file.jpg"            */
const KARYA = [
  { kategori: "puisi", judul: "Contoh Puisi", tanggal: "2026-12-20", isi: `Baris pertama
baris kedua` },
  { kategori: "cerpen", judul: "Contoh Cerpen", tanggal: "2026-12-18", isi: `Isi cerpen.` },
  { kategori: "lukisan", judul: "Contoh Lukisan", tanggal: "2026-12-10", isi: "Cat air." }
];
