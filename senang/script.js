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

// =========================
//  DAFTAR FILM UNTUK SETIAP MOOD
//  Film pertama tampil di tiket besar,
//  empat film berikutnya tampil di kartu kecil.
//  (poster selain mood senang masih sementara)
// =========================
const daftarFilm = {
    senang: [
        {
            judul: "Paddington",
            tahun: 2014,
            poster: "images/paddington-poster.jpe",
            sinopsis: "berkisah tentang seekor beruang cerdas dan sopan asal hutan Peru yang pergi ke London untuk mencari rumah baru. Di sana, ia tersesat di Stasiun Paddington sebelum akhirnya ditampung oleh keluarga Brown yang hangat.",
            platform: ["primevideo", "netflix"]
        },
        {
            judul: "About Time",
            tahun: 2013,
            poster: "images/abouttime-poster.jpe",
            sinopsis: "berkisah tentang Tim, pemuda yang bisa kembali ke masa lalu. Ia memakai kemampuannya untuk mencari cinta, lalu belajar menikmati setiap hari yang biasa.",
            platform: ["netflix"]
        },
        {
            judul: "Coco",
            tahun: 2017,
            poster: "images/coco-poster.jpe",
            sinopsis: "berkisah tentang Miguel, anak yang bermimpi menjadi musisi. Ia tersesat ke Negeri Orang Mati dan menemukan rahasia keluarganya.",
            platform: ["primevideo"]
        },
        {
            judul: "Wonder",
            tahun: 2017,
            poster: "images/wonder-poster.jpe",
            sinopsis: "berkisah tentang Auggie, anak dengan wajah yang berbeda, yang untuk pertama kalinya masuk sekolah umum dan mengajarkan arti kebaikan kepada sekitarnya.",
            platform: ["netflix"]
        },
        {
            judul: "Green Book",
            tahun: 2018,
            poster: "images/greenbook-poster.jpe",
            sinopsis: "berkisah tentang persahabatan seorang pianis kulit hitam dan sopirnya selama tur konser keliling Amerika bagian selatan pada tahun 1960-an.",
            platform: ["primevideo", "netflix"]
        }
    ],

    kesal: [
        {
            judul: "Kung Fu Panda",
            tahun: 2008,
            poster: "images/kungfupanda-poster.jpe",
            sinopsis: "berkisah tentang Po, panda gemuk penjual mi yang tiba-tiba terpilih menjadi Pendekar Naga dan harus belajar kung fu untuk melindungi lembahnya.",
            platform: ["netflix"]
        },
        {
            judul: "School of Rock",
            tahun: 2003,
            poster: "images/schoolofrock-poster.jpe",
            sinopsis: "berkisah tentang gitaris gagal yang menyamar menjadi guru pengganti, lalu diam-diam membentuk band rock bersama murid-muridnya.",
            platform: ["primevideo"]
        },
        {
            judul: "Legally Blonde",
            tahun: 2001,
            poster: "images/legallyblonde-poster.jpe",
            sinopsis: "berkisah tentang Elle Woods yang diremehkan semua orang, lalu membuktikan dirinya di sekolah hukum Harvard.",
            platform: ["primevideo"]
        },
        {
            judul: "Mean Girls",
            tahun: 2004,
            poster: "images/meangirls-poster.jpe",
            sinopsis: "berkisah tentang Cady, murid baru yang masuk ke geng paling populer di sekolah dan terjebak dalam permainan mereka.",
            platform: ["netflix"]
        },
        {
            judul: "The Devil Wears Prada",
            tahun: 2006,
            poster: "images/devilwearsprada-poster.jpe",
            sinopsis: "berkisah tentang Andy, lulusan baru yang bekerja sebagai asisten editor majalah mode yang sangat galak.",
            platform: ["primevideo", "netflix"]
        }
    ],

    sedih: [
        {
            judul: "Inside Out",
            tahun: 2015,
            poster: "images/insideout-poster.jpe",
            sinopsis: "berkisah tentang lima emosi di kepala Riley, anak 11 tahun yang harus pindah kota, dan bagaimana rasa sedih ternyata juga penting.",
            platform: ["primevideo"]
        },
        {
            judul: "Up",
            tahun: 2009,
            poster: "images/up-poster.jpe",
            sinopsis: "berkisah tentang Carl, kakek yang menerbangkan rumahnya dengan ribuan balon untuk menepati janji kepada mendiang istrinya.",
            platform: ["primevideo"]
        },
        {
            judul: "Soul",
            tahun: 2020,
            poster: "images/soul-poster.jpe",
            sinopsis: "berkisah tentang Joe, guru musik yang jiwanya terpisah dari tubuh tepat sebelum mimpi besarnya terwujud.",
            platform: ["netflix"]
        },
        {
            judul: "Forrest Gump",
            tahun: 1994,
            poster: "images/forrestgump-poster.jpe",
            sinopsis: "berkisah tentang Forrest, pria polos berhati tulus yang tanpa sengaja ikut dalam banyak peristiwa besar di Amerika.",
            platform: ["netflix"]
        },
        {
            judul: "The Pursuit of Happyness",
            tahun: 2006,
            poster: "images/pursuitofhappyness-poster.jpe",
            sinopsis: "berkisah tentang Chris Gardner, ayah yang kehilangan rumah tetapi terus berjuang demi masa depan anaknya.",
            platform: ["primevideo", "netflix"]
        }
    ],

    menangis: [
        {
            judul: "Hachi: A Dog's Tale",
            tahun: 2009,
            poster: "images/hachi-poster.jpe",
            sinopsis: "berkisah tentang Hachi, anjing setia yang setiap hari menunggu pemiliknya pulang di stasiun kereta.",
            platform: ["primevideo"]
        },
        {
            judul: "Miracle in Cell No. 7",
            tahun: 2019,
            poster: "images/miracleincell7-poster.jpe",
            sinopsis: "berkisah tentang seorang ayah yang dipenjara atas tuduhan yang tidak ia lakukan dan putri kecil yang tidak mau berpisah darinya.",
            platform: ["netflix"]
        },
        {
            judul: "The Fault in Our Stars",
            tahun: 2014,
            poster: "images/faultinourstars-poster.jpe",
            sinopsis: "berkisah tentang Hazel dan Gus, dua remaja yang saling jatuh cinta setelah bertemu di kelompok pendukung pasien kanker.",
            platform: ["primevideo"]
        },
        {
            judul: "A Walk to Remember",
            tahun: 2002,
            poster: "images/walktoremember-poster.jpe",
            sinopsis: "berkisah tentang Landon, remaja nakal yang berubah setelah jatuh cinta kepada Jamie, gadis sederhana yang menyimpan rahasia.",
            platform: ["netflix"]
        },
        {
            judul: "Me Before You",
            tahun: 2016,
            poster: "images/mebeforeyou-poster.jpe",
            sinopsis: "berkisah tentang Lou, gadis ceria yang merawat Will, pria lumpuh yang sudah kehilangan semangat hidup.",
            platform: ["primevideo", "netflix"]
        }
    ]
};

// =========================
//  MEMBACA MOOD DARI ALAMAT
//  contoh alamat: index.html?mood=sedih
// =========================
const alamat = new URLSearchParams(window.location.search);
let mood = alamat.get("mood");

// Jika mood tidak ada atau tidak dikenal, pakai senang
if (!daftarFilm[mood]) {
    mood = "senang";
}

const film = daftarFilm[mood];

// =========================
//  TIKET BESAR
// =========================
const judulUtama = document.getElementById("main-title");
const posterUtama = document.getElementById("main-poster");
const sinopsisUtama = document.getElementById("main-synopsis");
const kotakLogo = document.getElementById("platform-icons");

// Menampilkan satu film di tiket besar
function tampilkanFilmUtama(f) {
    judulUtama.textContent = f.judul;
    posterUtama.src = f.poster;
    posterUtama.alt = "Poster " + f.judul;

    // Judul bergaris bawah di awal sinopsis, seperti contoh dari teman
    const judulSinopsis = document.createElement("strong");
    judulSinopsis.style.textDecoration = "underline";
    judulSinopsis.textContent = f.judul;

    sinopsisUtama.textContent = "";
    sinopsisUtama.appendChild(judulSinopsis);
    sinopsisUtama.append(" " + f.sinopsis);

    // Logo tempat menonton
    kotakLogo.innerHTML = "";

    f.platform.forEach(function (nama) {
        const gambarLogo = document.createElement("img");
        gambarLogo.src = "images/" + nama + "-logo.jpe";
        gambarLogo.alt = nama;
        gambarLogo.className = "platform-img";
        kotakLogo.appendChild(gambarLogo);
    });
}

// Menampilkan satu film di kartu kecil
function tampilkanKartu(kartu, f) {
    kartu.querySelector("img").src = f.poster;
    kartu.querySelector("img").alt = f.judul;
    kartu.querySelector("h4").textContent = f.judul;
    kartu.querySelector("span").textContent = "-" + f.tahun + "-";
}

// =========================
//  KARTU KECIL
// =========================
const semuaKartu = document.querySelectorAll(".mini-ticket-card");

// Film yang sedang tampil di tiket besar
let filmUtama = film[0];
tampilkanFilmUtama(filmUtama);

semuaKartu.forEach(function (kartu, urutan) {
    // Film di kartu ini (film ke-2 sampai ke-5)
    let filmKartu = film[urutan + 1];
    tampilkanKartu(kartu, filmKartu);

    // Kartu diklik: film di kartu bertukar tempat dengan film di tiket besar
    kartu.addEventListener("click", function () {
        const filmLama = filmUtama;

        filmUtama = filmKartu;
        filmKartu = filmLama;

        tampilkanFilmUtama(filmUtama);
        tampilkanKartu(kartu, filmKartu);
    });
});
