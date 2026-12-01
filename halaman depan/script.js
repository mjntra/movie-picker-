const tombolMood = document.querySelectorAll(".mood");

function alamatHalaman(mood) {
    if (mood === "senang") {
        return "senang/index.html";
    }
    return null;
}

tombolMood.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        const halaman = alamatHalaman(tombol.dataset.mood);
        if (halaman) {
            window.location.href = halaman;
        }
    });
});
