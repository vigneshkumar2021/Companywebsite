/* =========================================
   ZENVY — INDEX PAGE JS
   Hero animations and interactions
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ========== HERO BUTTON RIPPLE ==========
    document.querySelectorAll('.hero-buttons .btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255,255,255,0.3);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
                width: 100px;
                height: 100px;
                left: ${e.offsetX - 50}px;
                top: ${e.offsetY - 50}px;
            `;
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ========== FLOATING CARDS PARALLAX (subtle) ==========
    const floatingCards = document.querySelectorAll('.floating-card');
    if (floatingCards.length) {
        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const cx = window.innerWidth / 2;
            const cy = window.innerHeight / 2;
            const dx = (clientX - cx) / cx;
            const dy = (clientY - cy) / cy;

            floatingCards.forEach((card, i) => {
                const factor = i === 0 ? 8 : 12;
                card.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
            });
        });
    }

});
