/* =========================================
   ZENVY SOLUTIONS — INTERNSHIP PAGE JS
   Email sharing & clipboard copy helpers
   ========================================= */

const HR_EMAIL = 'hrzenvy@gmail.com';
const GOOGLE_FORM_URL = 'https://forms.gle/igmJHvd3a2J6MnwH6';

const BROCHURE_TEXT = `Zenvy Solutions – Internship Programs

We currently offer 4 types of Internship Programs based on students' learning requirements and duration.

1. Starter Internship
• Duration: 1.5 Months
• Program Fee: ₹3,000
• Stipend: No Stipend

2. Basic Internship
• Duration: 2 Months
• Program Fee: ₹5,000
• Stipend: Up to ₹2,000 (Performance-Based)

3. Professional Internship
• Duration: 3 Months
• Program Fee: ₹10,000
• Stipend: Up to ₹5,000 (Performance-Based)

4. Career Launch – Course + Internship
• Duration: 6 Months
• Course Fee: ₹25,000 – ₹30,000
• First 3 Months: Professional Training
• Next 3 Months: Live Project Internship
• Stipend: Up to ₹5,000 per month during the final 3 months (Performance-Based)

Important Note:
Stipend eligibility and amount depend on individual performance, technical skills, task completion, and project involvement. Stipend is not guaranteed.

Our goal is to provide students with practical technical knowledge, real-time project experience, and opportunities to improve their career prospects.

Apply via Google Form: ${GOOGLE_FORM_URL}
Apply / Inquiry Email: ${HR_EMAIL}
Website: ${window.location.href}

Regards,
Zenvy Solutions`;

function showAlert(type, title, message) {
    const existing = document.querySelector('.custom-alert');
    if (existing) existing.remove();

    const alertEl = document.createElement('div');
    alertEl.className = `custom-alert alert-${type}`;
    alertEl.innerHTML = `
        <div class="alert-icon">
            <i class="fas fa-${type === 'success' ? 'check' : 'exclamation-triangle'}"></i>
        </div>
        <div class="alert-content">
            <div class="alert-title">${title}</div>
            <div class="alert-message">${message}</div>
        </div>
        <button type="button" class="alert-close" aria-label="Close notification">
            <i class="fas fa-times"></i>
        </button>
    `;

    alertEl.querySelector('.alert-close').addEventListener('click', () => {
        alertEl.classList.add('hide');
        setTimeout(() => alertEl.remove(), 400);
    });

    document.body.appendChild(alertEl);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            alertEl.classList.add('show');
        });
    });

    setTimeout(() => {
        if (alertEl.parentElement) {
            alertEl.classList.add('hide');
            setTimeout(() => alertEl.remove(), 500);
        }
    }, 5000);
}

function copyWithFeedback(text, btn, successLabel, alertTitle, alertMsg) {
    navigator.clipboard.writeText(text).then(() => {
        if (btn) {
            const originalHTML = btn.innerHTML;
            btn.innerHTML = `<i class="fas fa-check"></i> ${successLabel}`;
            setTimeout(() => {
                btn.innerHTML = originalHTML;
            }, 2500);
        }
        if (alertTitle) {
            showAlert('success', alertTitle, alertMsg);
        }
    }).catch(() => {
        showAlert('error', 'Copy Failed', 'Please copy the text manually from the page.');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Copy HR Email button
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            copyWithFeedback(HR_EMAIL, copyEmailBtn, 'Copied!', 'Email Copied', `${HR_EMAIL} copied to clipboard.`);
        });
    }

    // Copy Full Program Brochure buttons
    const copyBrochureBtn = document.getElementById('copyBrochureBtn');
    if (copyBrochureBtn) {
        copyBrochureBtn.addEventListener('click', () => {
            copyWithFeedback(
                BROCHURE_TEXT,
                copyBrochureBtn,
                'Copied!',
                'Program Details Copied',
                'All 4 Zenvy Solutions internship programs are copied and ready to paste in Email or WhatsApp.'
            );
        });
    }

    const copyFullDetailsBtn = document.getElementById('copyFullDetailsBtn');
    if (copyFullDetailsBtn) {
        copyFullDetailsBtn.addEventListener('click', () => {
            copyWithFeedback(
                BROCHURE_TEXT,
                null,
                '',
                'Brochure Copied!',
                'Complete Zenvy Solutions Internship Programs text copied to your clipboard.'
            );
        });
    }

    // Share All Programs via Email buttons
    function openShareProgramsEmail() {
        const subject = encodeURIComponent('Zenvy Solutions – Internship Programs (4 Tracks Available)');
        const body = encodeURIComponent(BROCHURE_TEXT);
        window.location.href = `mailto:?subject=${subject}&body=${body}`;
    }

    const shareAllEmailBtn = document.getElementById('shareAllEmailBtn');
    if (shareAllEmailBtn) {
        shareAllEmailBtn.addEventListener('click', openShareProgramsEmail);
    }

    const shareProgramsMailBtn = document.getElementById('shareProgramsMailBtn');
    if (shareProgramsMailBtn) {
        shareProgramsMailBtn.addEventListener('click', openShareProgramsEmail);
    }
});
