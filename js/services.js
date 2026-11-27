/* =========================================
   ZENVY — SERVICES PAGE JS
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ========== SERVICE CARD HOVER TILT ==========
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const tiltX = (y - cy) / 15;
            const tiltY = (cx - x) / 15;
            card.style.transform = `translateY(-8px) perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

});
