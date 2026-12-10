/* =========================================
   ZENVY SOLUTIONS — CAREERS PAGE JS
   Program selection, EmailJS application & Email sharing
   ========================================= */

(function () {
    if (typeof emailjs !== 'undefined') {
        emailjs.init({ publicKey: '5h1jfSuwF0UxmjC9-' });
    }
})();

const HR_EMAIL = 'hrzenvy@gmail.com';

const PROGRAMS = {
    starter: {
        id: 'starter',
        title: '1. Starter Internship',
        name: 'Starter Internship',
        duration: '1.5 Months',
        fee: '₹3,000',
        stipend: 'No Stipend'
    },
    basic: {
        id: 'basic',
        title: '2. Basic Internship',
        name: 'Basic Internship',
        duration: '2 Months',
        fee: '₹5,000',
        stipend: 'Up to ₹2,000 (Performance-Based)'
    },
    professional: {
        id: 'professional',
        title: '3. Professional Internship',
        name: 'Professional Internship',
        duration: '3 Months',
        fee: '₹10,000',
        stipend: 'Up to ₹5,000 (Performance-Based)'
    },
    'career-launch': {
        id: 'career-launch',
        title: '4. Career Launch – Course + Internship',
        name: 'Career Launch – Course + Internship',
        duration: '6 Months (3M Training + 3M Live Project)',
        fee: '₹25,000 – ₹30,000',
        stipend: 'Up to ₹5,000/month in final 3 months (Performance-Based)'
    }
};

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

Apply / Inquiry Email: ${HR_EMAIL}
Website: ${window.location.href}

Regards,
Vigneshkumar
CEO & MD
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
    }, 6000);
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
    const programSelect = document.getElementById('programSelect');
    const previewTitle = document.getElementById('previewTitle');
    const previewDuration = document.getElementById('previewDuration');
    const previewFee = document.getElementById('previewFee');
    const previewStipend = document.getElementById('previewStipend');
    const openMailClientBtn = document.getElementById('openMailClientBtn');
    const internshipForm = document.getElementById('internshipForm');
    const applySection = document.getElementById('apply-section');
    const cards = document.querySelectorAll('.internship-card');

    function getFormValues() {
        const programKey = programSelect ? programSelect.value : 'professional';
        const prog = PROGRAMS[programKey] || PROGRAMS.professional;
        return {
            program: prog,
            name: (document.getElementById('applicantName')?.value || '').trim(),
            email: (document.getElementById('applicantEmail')?.value || '').trim(),
            phone: (document.getElementById('applicantPhone')?.value || '').trim(),
            college: (document.getElementById('applicantCollege')?.value || '').trim(),
            domain: (document.getElementById('applicantDomain')?.value || '').trim(),
            message: (document.getElementById('applicantMessage')?.value || '').trim()
        };
    }

    function buildApplicantMailtoUrl() {
        const vals = getFormValues();
        const prog = vals.program;
        const subject = encodeURIComponent(`Internship Application: ${prog.name} (${prog.duration}) — Zenvy Solutions`);
        const body = encodeURIComponent(
            `Hello Zenvy Solutions Team,\n\n` +
            `I am interested in applying for the ${prog.name}.\n\n` +
            `Selected Program Details:\n` +
            `• Program: ${prog.name}\n` +
            `• Duration: ${prog.duration}\n` +
            `• Fee: ${prog.fee}\n` +
            `• Stipend: ${prog.stipend}\n\n` +
            `Applicant Details:\n` +
            `• Full Name: ${vals.name || '[Your Name]'}\n` +
            `• Email: ${vals.email || '[Your Email]'}\n` +
            `• Phone / WhatsApp: ${vals.phone || '[Your Phone Number]'}\n` +
            `• College / Degree & Year: ${vals.college || '[Your College / Degree]'}\n` +
            `• Preferred Domain / Skills: ${vals.domain || '[e.g. Web Development, Full Stack]'}\n\n` +
            `Message / Resume Link:\n${vals.message || 'Please find my resume attached / let me know the enrollment steps.'}\n\n` +
            `Thank you!`
        );
        return `mailto:${HR_EMAIL}?subject=${subject}&body=${body}`;
    }

    function syncSelectedProgram(programKey) {
        const prog = PROGRAMS[programKey] || PROGRAMS.professional;
        if (programSelect && programSelect.value !== prog.id) {
            programSelect.value = prog.id;
        }
        if (previewTitle) previewTitle.textContent = prog.title;
        if (previewDuration) previewDuration.textContent = prog.duration;
        if (previewFee) previewFee.textContent = prog.fee;
        if (previewStipend) previewStipend.textContent = prog.stipend;

        cards.forEach(card => {
            const cardBtn = card.querySelector('.select-program-btn');
            const isMatch = cardBtn && cardBtn.getAttribute('data-program-id') === prog.id;
            card.classList.toggle('is-selected', Boolean(isMatch));
        });

        if (openMailClientBtn) {
            openMailClientBtn.href = buildApplicantMailtoUrl();
        }
    }

    // Bind card & table "Apply / I'm Interested" buttons
    document.querySelectorAll('.select-program-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const programId = btn.getAttribute('data-program-id');
            syncSelectedProgram(programId);
            if (applySection) {
                applySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            setTimeout(() => {
                const nameInput = document.getElementById('applicantName');
                if (nameInput) nameInput.focus({ preventScroll: true });
            }, 450);
        });
    });

    if (programSelect) {
        programSelect.addEventListener('change', (e) => {
            syncSelectedProgram(e.target.value);
        });
    }

    // Update dynamic mailto link as user types
    if (internshipForm) {
        internshipForm.querySelectorAll('input, textarea, select').forEach(field => {
            field.addEventListener('input', () => {
                field.style.borderColor = '';
                if (openMailClientBtn) {
                    openMailClientBtn.href = buildApplicantMailtoUrl();
                }
            });
            field.addEventListener('blur', () => {
                if (field.required && !field.value.trim()) {
                    field.style.borderColor = '#ef4444';
                }
            });
        });

        internshipForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('internshipSubmitBtn');
            const originalHTML = submitBtn.innerHTML;
            const vals = getFormValues();
            const prog = vals.program;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

            const templateParams = {
                from_name: vals.name,
                from_email: vals.email,
                phone: vals.phone || 'Not provided',
                company: `${prog.name} (${prog.duration} | ${prog.fee})`,
                message:
                    `[Internship Application — ${prog.name}]\n` +
                    `Duration: ${prog.duration}\n` +
                    `Fee: ${prog.fee}\n` +
                    `Stipend: ${prog.stipend}\n` +
                    `Phone / WhatsApp: ${vals.phone}\n` +
                    `College / Degree: ${vals.college || 'Not provided'}\n` +
                    `Preferred Domain / Skills: ${vals.domain || 'Not provided'}\n\n` +
                    `Applicant Note:\n${vals.message || 'Interested in enrolling. Please share next steps.'}`,
                to_name: 'Zenvy Solutions HR Team',
                submission_date: new Date().toLocaleString('en-IN', {
                    year: 'numeric', month: 'long', day: 'numeric',
                    hour: '2-digit', minute: '2-digit'
                })
            };

            const fallbackMailto = buildApplicantMailtoUrl();
            const showFallback = (reason) => {
                showAlert(
                    'error',
                    'Opening Email Option',
                    `Direct web send failed (${reason}). <a href="${fallbackMailto}" style="color:#1d4ed8;font-weight:700;text-decoration:underline;">Click here to send via your Email App (${HR_EMAIL})</a>`
                );
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalHTML;
            };

            if (typeof emailjs === 'undefined') {
                showFallback('Email service offline');
                return;
            }

            emailjs.send('service_yqsllud', 'template_b9rp25j', templateParams)
                .then(() => {
                    showAlert(
                        'success',
                        'Application Sent!',
                        `Your interest for ${prog.name} has been emailed to Zenvy Solutions. We'll reply within 24–48 hours.`
                    );
                    internshipForm.reset();
                    syncSelectedProgram(prog.id);
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalHTML;
                })
                .catch((error) => {
                    console.error('EmailJS error:', error?.status, error?.text || error);
                    const statusCode = error && error.status ? String(error.status) : 'network';
                    showFallback(statusCode);
                });
        });
    }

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

    // Initial state (also supports ?program=starter|basic|professional|career-launch)
    const params = new URLSearchParams(window.location.search);
    const initialProgram = params.get('program');
    syncSelectedProgram(PROGRAMS[initialProgram] ? initialProgram : 'professional');
});
