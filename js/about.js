/* =========================================
   ZENVY — ABOUT PAGE JS
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ========== ANIMATED STAT COUNTERS ==========
    function animateCounter(el) {
        const target = el.dataset.target || el.textContent;
        const isSpecial = target.includes('/') || target === '24/7'; // skip 24/7
        if (isSpecial) return;

        const isPercent = target.includes('%');
        const isPlus = target.includes('+');
        const numeric = parseInt(target.replace(/\D/g, ''));
        if (isNaN(numeric)) return;

        const duration = 1500;
        const steps = 50;
        const increment = numeric / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= numeric) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current) + (isPercent ? '%' : isPlus ? '+' : '');
            }
        }, duration / steps);
    }

    // Trigger counters when stats strip enters view
    const statsStrip = document.querySelector('.stats-strip');
    if (statsStrip) {
        const statNums = statsStrip.querySelectorAll('.stat-num');
        // Store original targets
        statNums.forEach(el => {
            el.dataset.target = el.textContent.trim();
        });

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                statNums.forEach(animateCounter);
                observer.unobserve(entry.target);
            }
        }, { threshold: 0.4 });

        observer.observe(statsStrip);
    }

    // ========== LOGO TRACK PAUSE ON HOVER ==========
    const logoTrack = document.querySelector('.logo-track');
    if (logoTrack) {
        logoTrack.addEventListener('mouseenter', () => {
            logoTrack.style.animationPlayState = 'paused';
        });
        logoTrack.addEventListener('mouseleave', () => {
            logoTrack.style.animationPlayState = 'running';
        });
    }

});
