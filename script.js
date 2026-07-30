function bukaKejutan() {
    // 1. Sembunyikan tombol utama agar tidak diklik dua kali
    document.getElementById("btnKejutan").style.display = "none";

    // 2. Munculkan kotak pesan rahasia
    var pesan = document.getElementById("pesanRahasia");
    pesan.style.display = "block";

    // 3. Munculkan tombol tambahan di bawahnya
    document.getElementById("extraButtons").style.display = "block";

    // 4. Memutar Musik Latar (BGM) secara otomatis
    var musik = document.getElementById("bgm");
    if (musik) {
        musik.volume = 0.5; // Mengatur volume 50%
        musik.play().catch(function(error) {
            console.log("Audio diblokir atau gagal diputar oleh browser: ", error);
        });
    }

    // 5. Jalankan efek teks mengetik otomatis
    new Typed('#element-ketik', {
        strings: [
            "Semoga di usia yang baru ini, semua impian dan harapanmu satu persatu bisa terwujud! 🌟",
            "Selalu diberi kesehatan, kebahagiaan yang melimpah, dan dikelilingi orang-orang baik. 💖",
            "Terima kasih sudah menjadi pribadi yang luar biasa. Selamat Ulang Tahun! 🎉🎂"
        ],
        typeSpeed: 40,
        backSpeed: 20,
        loop: false
    });

    // 6. Jalankan efek confetti meriah
    ledakanConfetti();
}

function ledakanConfetti() {
    // Efek tembakan confetti dari kiri dan kanan
    var duration = 2.5 * 1000;
    var end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
}

function terbangkanBalon() {
    // Menentukan jumlah balon yang keluar setiap kali tombol diklik
    var jumlahBalon = 6;

    for (let i = 0; i < jumlahBalon; i++) {
        // Membuat elemen div baru untuk balon
        let balon = document.createElement("div");
        balon.innerHTML = "🎈"; // Ikon balon
        balon.classList.add("balon-terbang");

        // Mengacak posisi horizontal (kiri-kanan) balon
        balon.style.left = Math.random() * 90 + "vw";

        // Mengacak sedikit durasi terbang agar terlihat lebih natural
        let durasiAcak = (Math.random() * 2 + 3); // Antara 3 hingga 5 detik
        balon.style.animationDuration = durasiAcak + "s";

        // Memasukkan balon ke dalam halaman web
        document.body.appendChild(balon);

        // Menghapus elemen balon dari HTML setelah animasinya selesai (agar tidak memberatkan browser)
        setTimeout(() => {
            balon.remove();
        }, durasiAcak * 1000);
    }
}