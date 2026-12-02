// =========================
//  TAMBAHAN DARI HALAMAN AWAL
//  (file ini sebelumnya kosong karena script teman belum ada)
// =========================

// Ketika logo diklik, kembali ke halaman awal
const logo = document.querySelector(".nav-logo");

logo.addEventListener("click", function (event) {
    // Mencegah link "#" bawaan agar tidak tetap di halaman ini
    event.preventDefault();

    // Pindah ke halaman awal
    window.location.href = "../index.html";
});
