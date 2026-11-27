/* =========================================
   ZENVY — CONTACT PAGE JS
   EmailJS form + Alert popup
   ========================================= */

// ========== EMAILJS INIT ==========
(function () {
    emailjs.init('5h1jfSuwF0UxmjC9-');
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

    const phoneEl = document.getElementById('phone');
    const templateParams = {
        from_name:       document.getElementById('name').value.trim(),
        from_email:      document.getElementById('email').value.trim(),
        phone:           phoneEl ? phoneEl.value.trim() : 'Not provided',
        company:         document.getElementById('company').value.trim() || 'Not provided',
        message:         document.getElementById('message').value.trim(),
        to_name:         'Zenvy Solutions Team',
        submission_date: new Date().toLocaleString('en-IN', {
            year: 'numeric', month: 'long', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
        })
    };

    emailjs.send('service_yqsllud', 'template_b9rp25j', templateParams)
        .then(() => {
            showAlert('success', 'Message Sent! 🎉', 'Thank you! We\'ll get back to you within 24 hours.');
            e.target.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalHTML;
        })
        .catch((error) => {
            console.error('EmailJS error:', error);
            showAlert('error', 'Oops! Something went wrong', 'Please try again or email us at hrzenvy@gmail.com');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalHTML;
        });
}

// ========== REAL-TIME FORM VALIDATION ==========
document.addEventListener('DOMContentLoaded', () => {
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
