/* =========================================
   ZENVY — CONTACT PAGE JS
   EmailJS form + Alert popup
   ========================================= */

// ========== EMAILJS INIT ==========
(function () {
    if (typeof emailjs !== 'undefined') {
        emailjs.init({ publicKey: '5h1jfSuwF0UxmjC9-' });
    }
})();

// ========== SHOW ALERT ==========
function showAlert(type, title, message) {
    // Remove any existing alert
    const existing = document.querySelector('.custom-alert');
    if (existing) existing.remove();

    const alert = document.createElement('div');
    alert.className = `custom-alert alert-${type}`;
    alert.innerHTML = `
        <div class="alert-icon">
            <i class="fas fa-${type === 'success' ? 'check' : 'exclamation-triangle'}"></i>
        </div>
        <div class="alert-content">
            <div class="alert-title">${title}</div>
            <div class="alert-message">${message}</div>
        </div>
        <button class="alert-close" onclick="this.parentElement.classList.add('hide'); setTimeout(() => this.parentElement.remove(), 400);">
            <i class="fas fa-times"></i>
        </button>
    `;

    document.body.appendChild(alert);

    // Animate in
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            alert.classList.add('show');
        });
    });

    // Auto-hide after 5s
    setTimeout(() => {
        alert.classList.add('hide');
        setTimeout(() => alert.remove(), 500);
    }, 5000);
}

// ========== FORM SUBMISSION ==========
function handleSubmit(e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const originalHTML = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    const inquiryEl = document.getElementById('inquiryType');
    const companyVal = document.getElementById('company').value.trim() || 'Not provided';
    const inquiryVal = inquiryEl ? inquiryEl.value : 'General Inquiry';
    const rawMessage = document.getElementById('message').value.trim();

    const templateParams = {
        from_name:       document.getElementById('name').value.trim(),
        from_email:      document.getElementById('email').value.trim(),
        phone:           'Not provided',
        company:         `${inquiryVal} — ${companyVal}`,
        message:         `[Inquiry Type: ${inquiryVal}]\n\n${rawMessage}`,
        to_name:         'Zenvy Solutions Team',
        submission_date: new Date().toLocaleString('en-IN', {
            year: 'numeric', month: 'long', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
        })
    };

    const buildMailtoUrl = () => {
        const subject = encodeURIComponent(`[${inquiryVal}] Inquiry from ${templateParams.from_name}`);
        const body = encodeURIComponent(
            `Name: ${templateParams.from_name}\nEmail: ${templateParams.from_email}\nInquiry Type: ${inquiryVal}\nCompany / Course: ${companyVal}\n\nDetails:\n${rawMessage}`
        );
        return `mailto:hrzenvy@gmail.com?subject=${subject}&body=${body}`;
    };

    const showFallbackAlert = (reason) => {
        const mailtoUrl = buildMailtoUrl();
        showAlert(
            'error',
            'Email Service Unavailable',
            `Direct form delivery failed (${reason}). <a href="${mailtoUrl}" style="color:#1d4ed8;font-weight:700;text-decoration:underline;">Click here to send via Email App (hrzenvy@gmail.com)</a>`
        );
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
    };

    if (typeof emailjs === 'undefined') {
        showFallbackAlert('SDK unavailable');
        return;
    }

    emailjs.send('service_yqsllud', 'template_b9rp25j', templateParams)
        .then(() => {
            showAlert('success', 'Message Sent!', 'Thank you! We\'ll get back to you within 24 hours.');
            e.target.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalHTML;
        })
        .catch((error) => {
            console.error('EmailJS error:', error?.status, error?.text || error);
            const statusCode = error && error.status ? String(error.status) : 'network';
            showFallbackAlert(statusCode);
        });
}

// ========== URL QUERY PREFILL & REAL-TIME VALIDATION ==========
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const typeParam = (params.get('type') || '').toLowerCase();
    const courseParam = params.get('course');

    const inquirySelect = document.getElementById('inquiryType');
    const companyInput = document.getElementById('company');

    const typeMap = {
        project:    'Client IT Project / Software',
        course:     'Training Course Enrollment',
        internship: 'Internship & Training Program',
        consulting: 'IT Consulting / General'
    };

    if (inquirySelect && typeMap[typeParam]) {
        inquirySelect.value = typeMap[typeParam];
    }

    if (companyInput && courseParam) {
        companyInput.value = courseParam;
    }

    const inputs = document.querySelectorAll('.form-group input, .form-group textarea');

    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.required && !input.value.trim()) {
                input.style.borderColor = '#ef4444';
            } else {
                input.style.borderColor = '';
            }
        });

        input.addEventListener('input', () => {
            input.style.borderColor = '';
        });
    });
});
