// =========================
//    PILIHAN MOOD
// =========================

// Ambil semua tombol emoji
const tombolMood = document.querySelectorAll(".mood");

// Semua mood membuka halaman hasil yang sama (buatan teman).
// Nama mood dikirim lewat alamat, contoh: senang/index.html?mood=sedih
const daftarMood = ["senang", "kesal", "sedih", "menangis"];

function alamatHalaman(mood) {
    // Mood yang tidak dikenal tidak membuka halaman apa pun
    if (!daftarMood.includes(mood)) {
        return null;
    }
    return "senang/index.html?mood=" + mood;
}

// Buka halaman hasil saat emoji diklik
tombolMood.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        const halaman = alamatHalaman(tombol.dataset.mood);
        if (halaman) {
            window.location.href = halaman;
        }
    });
});
