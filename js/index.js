/* =========================================
   ZENVY SOLUTIONS — INDEX PAGE JS
   Interactive Project Category Filters
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.projects-filter-bar .filter-btn');
    const projectCards = document.querySelectorAll('.projects-grid .project-card');

    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            projectCards.forEach((card) => {
                const match = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('hidden-card', !match);
                if (match) {
                    card.classList.add('visible');
                }
            });
        });
    });
});
