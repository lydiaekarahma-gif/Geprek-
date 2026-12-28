// =====================================================================
//  PENGATURAN  ·  CUKUP EDIT FILE INI
// =====================================================================

// 1) IDENTITAS TOKO (bagian pembuka / hero)
export const TOKO = {
  nama:      "Geprek Sambal Mantap",
  tagline:   "Ayam Geprek & Penyetan, pedasnya bikin nagih",
  deskripsi: "Ayam crispy digeprek bareng sambal bawang segar, plus aneka penyetan lengkap dengan nasi hangat. Pesan langsung dari mejamu.",
  jam:       "Setiap hari, 10.00 - 21.00",
  lokasi:    "Jl. Ampel No. 17, Boyolali",
};

// 2) CONFIG FIREBASE (Firebase Console -> Project Settings -> Web app)
//    GANTI dengan config milikmu sendiri
export const firebaseConfig = {
  apiKey: "AIzaSyA3qpNNpr8kLU1JFaTv-f-jmdyW5ELqGIw",
  authDomain: "geprek123-31d54.firebaseapp.com",
  projectId: "geprek123-31d54",
  storageBucket: "geprek123-31d54.firebasestorage.app",
  messagingSenderId: "280127195615",
  appId: "1:280127195615:web:8196fedb8c6b2204c81c6a"
};

// 3) KATEGORI MENU (urutan tab di halaman)
export const KATEGORI = ["Ayam Geprek", "Penyetan", "Minuman", "Pelengkap"];

// 4) DAFTAR PRODUK
//    - kategori: harus salah satu dari KATEGORI di atas
//    - gambar: "img/namafile.svg" (kalau file belum ada / "" tampil emoji)
export const PRODUK = [
  // --- Ayam Geprek ---
  { nama:"Ayam Geprek Original",   harga:15000, kategori:"Ayam Geprek", gambar:"img/geprek-original.jpg", emoji:"🍗", deskripsi:"Ayam crispy + sambal bawang, nasi putih" },
  { nama:"Ayam Geprek Keju",       harga:20000, kategori:"Ayam Geprek", gambar:"img/geprek-keju.jpg",     emoji:"🧀", deskripsi:"Geprek dengan lelehan keju mozarella" },
  { nama:"Geprek Sambal Matah",    harga:18000, kategori:"Ayam Geprek", gambar:"img/geprek-matah.jpg",    emoji:"🌶️", deskripsi:"Geprek, sambal matah segar khas Bali" },
  { nama:"Geprek Level Neraka",    harga:17000, kategori:"Ayam Geprek", gambar:"img/geprek-neraka.jpg",   emoji:"🔥", deskripsi:"Level pedas 1-5, berani coba?" },
  // --- Penyetan ---
  { nama:"Penyetan Ayam Goreng",   harga:16000, kategori:"Penyetan",    gambar:"img/penyetan-ayam.jpg",   emoji:"🍗", deskripsi:"Ayam goreng, sambal terasi, lalapan" },
  { nama:"Penyetan Lele",          harga:15000, kategori:"Penyetan",    gambar:"img/penyetan-lele.jpg",   emoji:"🐟", deskripsi:"Lele goreng garing, sambal terasi" },
  { nama:"Penyetan Tahu Tempe",    harga:11000, kategori:"Penyetan",    gambar:"img/penyetan-tahutempe.jpg", emoji:"🍢", deskripsi:"Tahu & tempe goreng, sambal terasi" },
  { nama:"Penyetan Telur Dadar",   harga:12000, kategori:"Penyetan",    gambar:"img/penyetan-telur.jpg",  emoji:"🍳", deskripsi:"Telur dadar tebal, sambal, lalapan" },
  // --- Minuman ---
  { nama:"Es Teh Manis",           harga:4000,  kategori:"Minuman",     gambar:"img/es-teh.jpg",          emoji:"🍵", deskripsi:"Segar, pas buat redam pedas" },
  { nama:"Es Jeruk",               harga:6000,  kategori:"Minuman",     gambar:"img/es-jeruk.jpg",        emoji:"🍊", deskripsi:"Jeruk peras asli, dingin" },
  { nama:"Es Matcha",              harga:10000,  kategori:"Minuman",     gambar:"img/es-matcha.jpg",        emoji:"🍊", deskripsi:"creamy, segar,Manisnya Semanis yang beli" },
  { nama:"Es Teler",              harga:12000,  kategori:"Minuman",     gambar:"img/es-teler.jpg",        emoji:"🍊", deskripsi:"memadukan kesegaran es, lembutnya alpukat , harum manis nangka, serta kuah  gurih, ." },
  // --- Pelengkap ---
  { nama:"Nasi Putih",             harga:4000,  kategori:"Pelengkap",   gambar:"img/nasi.jpg",            emoji:"🍚", deskripsi:"Nasi hangat tambahan" },
  { nama:"Kerupuk",                harga:2000,  kategori:"Pelengkap",   gambar:"img/kerupuk.jpg",         emoji:"🥠", deskripsi:"Kerupuk renyah teman makan" },
];
