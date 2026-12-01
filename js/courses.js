/* =========================================
   ZENVY SOLUTIONS — COURSES PAGE JS
   Interactive Course Track Filters
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.courses-filter-bar .filter-btn');
    const courseCards = document.querySelectorAll('.courses-grid .course-card');

    if (!filterButtons.length || !courseCards.length) return;

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const track = btn.dataset.filter;

            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            courseCards.forEach((card) => {
                const match = track === 'all' || card.dataset.track === track;
                card.classList.toggle('hidden-card', !match);
                if (match) {
                    card.classList.add('visible');
                }
            });
        });
    });
});
