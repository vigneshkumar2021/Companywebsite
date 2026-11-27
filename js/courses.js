/* =========================================
   ZENVY — COURSES PAGE JS
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ========== COURSE FILTER (optional) ==========
    // Cards are already visible — no filter needed currently.

    // ========== HOVER SHIMMER ON COURSE CTA BUTTONS ==========
    document.querySelectorAll('.course-cta').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.letterSpacing = '0.5px';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.letterSpacing = '';
        });
    });

});
