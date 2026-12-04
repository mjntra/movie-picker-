const tombolMood = document.querySelectorAll(".mood");
const daftarMood = ["senang", "kesal", "sedih", "menangis"];

function alamatHalaman(mood) {
    if (!daftarMood.includes(mood)) {
        return null;
    }
    return "senang/index.html?mood=" + mood;
}

tombolMood.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        const halaman = alamatHalaman(tombol.dataset.mood);
        if (halaman) {
            window.location.href = halaman;
        }
    });
});
