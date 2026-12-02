// =========================
//    PILIHAN MOOD
// =========================

// Ambil semua tombol emoji
const tombolMood = document.querySelectorAll(".mood");

// Hanya emoji senang yang sudah memiliki halaman lanjutan
function alamatHalaman(mood) {
    if (mood === "senang") {
        return "senang/index.html";
    }
    return null;
}

// Buka halaman buatan teman saat emoji senang diklik
tombolMood.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        const halaman = alamatHalaman(tombol.dataset.mood);
        if (halaman) {
            window.location.href = halaman;
        }
    });
});
