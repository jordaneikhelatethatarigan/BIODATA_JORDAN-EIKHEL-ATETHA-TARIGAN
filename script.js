// --- Konfigurasi Terjemahan ---
const translations = {
    id: {
        "header-subtitle": "Mahasiswa Ilmu Komputer",
        "about-title": "Tentang Saya",
        "lang-text": "English",
        "footer-text": "Tugas Teknologi Web",
        "greeting": "Halo! Nama saya Jordan. Senang bertemu dengan Anda!"
    },
    en: {
        "header-subtitle": "Computer Science Student",
        "about-title": "About Me",
        "lang-text": "Indonesia",
        "footer-text": "Web Technology Assignment",
        "greeting": "Hello! My name is Jordan. Nice to meet you!"
    }
};

let currentLang = 'id';

// --- Elemen DOM ---
const btnTema = document.getElementById('tombol-tema');
const btnBahasa = document.getElementById('tombol-terjemahan');
const btnSalam = document.getElementById('tombol-salam');
const body = document.body;

// --- 1. Fungsi Dark Mode ---
btnTema.addEventListener('click', () => {
    // Toggle class dark-theme (pastikan di CSS sudah ada atau tambahkan manual)
    body.classList.toggle('dark-theme');
    
    // Ganti Icon
    const icon = btnTema.querySelector('i');
    if (body.classList.contains('dark-theme')) {
        icon.classList.replace('fa-moon', 'fa-sun');
        body.style.setProperty('--bg-light', '#1a1a2e');
        body.style.setProperty('--card-light', 'rgba(30, 30, 50, 0.8)');
        body.style.setProperty('--text-main', '#ffffff');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
        body.style.setProperty('--bg-light', '#f0f2f5');
        body.style.setProperty('--card-light', 'rgba(255, 255, 255, 0.8)');
        body.style.setProperty('--text-main', '#2d3436');
    }
});

// --- 2. Fungsi Ganti Bahasa ---
btnBahasa.addEventListener('click', () => {
    currentLang = currentLang === 'id' ? 'en' : 'id';
    
    // Update semua elemen yang memiliki atribut [data-key]
    document.querySelectorAll('[data-key]').forEach(elem => {
        const key = elem.getAttribute('data-key');
        if (translations[currentLang][key]) {
            elem.innerText = translations[currentLang][key];
        }
    });

    // Update teks pada tombol bahasa itu sendiri
    document.getElementById('lang-text').innerText = translations[currentLang]['lang-text'];
});

// --- 3. Fungsi Tombol Salam Interaktif ---
btnSalam.addEventListener('click', () => {
    // Efek confetti sederhana atau Alert
    alert(translations[currentLang]['greeting']);
    
    // Tambahkan animasi klik pada tombol
    btnSalam.style.transform = "scale(0.95)";
    setTimeout(() => {
        btnSalam.style.transform = "scale(1)";
    }, 100);
});

// --- 4. Animasi Fade-In Saat Load ---
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease forwards';
        card.style.transitionDelay = `${index * 0.1}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    });
});