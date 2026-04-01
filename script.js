function celebrate() {
    // Efek Konfeti
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff']
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    // Opsional: Ubah teks tombol setelah diklik
    const btn = document.querySelector('.btn');
    btn.innerHTML = "Yeay! 🎉";
    btn.style.backgroundColor = "#4caf50";
}