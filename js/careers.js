/* =========================================
   ZENVY SOLUTIONS — CAREERS PAGE JS
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ========== COPY EMAIL CLIPBOARD HELPER ==========
    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const email = 'hrzenvy@gmail.com';
            navigator.clipboard.writeText(email).then(() => {
                const originalText = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
                copyBtn.style.background = 'rgba(16, 185, 129, 0.2)';
                copyBtn.style.borderColor = 'rgba(16, 185, 129, 0.4)';
                copyBtn.style.color = '#34d399';

                setTimeout(() => {
                    copyBtn.innerHTML = originalText;
                    copyBtn.style.background = '';
                    copyBtn.style.borderColor = '';
                    copyBtn.style.color = '';
                }, 2500);
            }).catch(err => {
                console.error('Copy failed:', err);
            });
        });
    }

});
