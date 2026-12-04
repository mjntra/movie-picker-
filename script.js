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

const starButtons = document.querySelectorAll('.star-btn');
const ratingBubble = document.getElementById('rating-bubble');
const ratingResponse = document.getElementById('rating-response');

const ratingMessages = {
    1: 'Makasih ratingnya! Masih banyak film yang bakal ditambahin nih.',
    2: 'Noted! Semoga next pick bisa lebih pas sama mood kamu.',
    3: 'Lumayan juga ya! Makasih udah nyobain Movie Picker.',
    4: 'Asik, makin seru! Makasih atas bintang empatnya.',
    5: 'Yay, 5 bintang! Seneng banget kalau rekomendasinya pas!'
};

let selectedRating = 0;

function paintStars(limit, className) {
    starButtons.forEach((btn) => {
        const val = Number(btn.dataset.value);
        btn.classList.toggle(className, val <= limit);
    });
}

starButtons.forEach((btn) => {
    const value = Number(btn.dataset.value);

    btn.addEventListener('mouseenter', () => {
        paintStars(value, 'hovered');
    });

    btn.addEventListener('mouseleave', () => {
        paintStars(0, 'hovered');
    });

    btn.addEventListener('click', () => {
        selectedRating = value;
        paintStars(selectedRating, 'active');
        ratingResponse.textContent = ratingMessages[selectedRating] || '';
        ratingBubble.classList.add('show');
    });
});

const revealItems = document.querySelectorAll('.reveal-item');

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            } else {
                entry.target.classList.remove('is-visible');
            }
        });
    },
    {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px'
    }
);

revealItems.forEach((item) => {
    revealObserver.observe(item);
});
