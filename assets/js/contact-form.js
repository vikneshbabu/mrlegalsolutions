/**
 * MR Legal Solutions — Contact Form Validation & Backend Integration Handler
 * Note: Enforces strict validation, honeypot spam protection, and truthful delivery reporting.
 * Never claims backend delivery succeeded unless an actual endpoint responds with HTTP 2xx.
 */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('consultation-form');
  if (!form) return;

  const statusBanner = document.getElementById('form-status');
  const submitBtn = document.getElementById('form-submit-btn');
  const formLoadedAt = Date.now();

  const validators = {
    fullName: (val) => {
      if (!val || val.trim().length < 2) return 'Please enter your full name (at least 2 characters).';
      return '';
    },
    email: (val) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!val || !emailRegex.test(val.trim())) return 'Please enter a valid email address.';
      return '';
    },
    phone: (val) => {
      const cleaned = val.replace(/[\s\-().]/g, '');
      const phoneRegex = /^\+?[0-9]{10,15}$/;
      if (!val || !phoneRegex.test(cleaned)) {
        return 'Please enter a valid phone number (10 to 15 digits, with optional country code).';
      }
      return '';
    },
    enquiryType: (val) => {
      if (!val) return 'Please select the nature of your enquiry.';
      return '';
    },
    message: (val) => {
      if (!val || val.trim().length < 15) {
        return 'Please provide a brief overview of your matter (at least 15 characters).';
      }
      return '';
    },
    privacyConsent: (checked) => {
      if (!checked) return 'Please acknowledge the privacy and Bar Council compliance notice before submitting.';
      return '';
    }
  };

  const setFieldError = (fieldEl, errorMsg) => {
    const errorEl = document.getElementById(`${fieldEl.id}-error`);
    if (errorMsg) {
      fieldEl.classList.add('is-invalid');
      fieldEl.setAttribute('aria-invalid', 'true');
      if (errorEl) {
        errorEl.textContent = errorMsg;
        errorEl.classList.add('visible');
      }
    } else {
      fieldEl.classList.remove('is-invalid');
      fieldEl.removeAttribute('aria-invalid');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('visible');
      }
    }
  };

  const showStatus = (type, htmlMessage) => {
    if (!statusBanner) return;
    statusBanner.className = `form-status ${type}`;
    statusBanner.innerHTML = htmlMessage;
    statusBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  // Real-time blur validation
  ['fullName', 'email', 'phone', 'enquiryType', 'message'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('blur', () => {
        const msg = validators[id](el.value);
        setFieldError(el, msg);
      });
      el.addEventListener('input', () => {
        if (el.classList.contains('is-invalid')) {
          setFieldError(el, validators[id](el.value));
        }
      });
    }
  });

  const privacyCheckbox = document.getElementById('privacyConsent');
  if (privacyCheckbox) {
    privacyCheckbox.addEventListener('change', () => {
      setFieldError(privacyCheckbox, validators.privacyConsent(privacyCheckbox.checked));
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Spam Protection: Honeypot & Minimum Time Check
    const honeypot = document.getElementById('website_url');
    if (honeypot && honeypot.value.trim() !== '') {
      // Silently reject automated bot submission
      return;
    }

    if (Date.now() - formLoadedAt < 2000) {
      showStatus('error', 'Submission blocked due to rapid automated input. Please review your details and try again.');
      return;
    }

    // 2. Validate All Fields
    const fields = {
      fullName: document.getElementById('fullName'),
      email: document.getElementById('email'),
      phone: document.getElementById('phone'),
      enquiryType: document.getElementById('enquiryType'),
      message: document.getElementById('message'),
      privacyConsent: document.getElementById('privacyConsent')
    };

    let hasErrors = false;
    let firstInvalid = null;

    Object.keys(fields).forEach((key) => {
      const el = fields[key];
      if (!el) return;
      const value = el.type === 'checkbox' ? el.checked : el.value;
      const errorMsg = validators[key](value);
      setFieldError(el, errorMsg);
      if (errorMsg && !hasErrors) {
        hasErrors = true;
        firstInvalid = el;
      }
    });

    if (hasErrors) {
      showStatus('error', 'Please correct the highlighted fields above before submitting your enquiry.');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // 3. Backend Endpoint Check & Submission
    // Configure your production form handler URL in data-endpoint on the <form> tag.
    const endpoint = (form.getAttribute('data-endpoint') || '').trim();

    if (!endpoint) {
      showStatus(
        'warning',
        '<strong>Validation Complete — Backend Endpoint Not Yet Configured:</strong> Your enquiry details passed all checks, but no live form-processing endpoint has been connected to this static deployment yet. Please configure <code>data-endpoint</code> in <code>contact.html</code> or reach our offices directly via telephone or email.'
      );
      return;
    }

    const payload = {
      fullName: fields.fullName.value.trim(),
      email: fields.email.value.trim(),
      phone: fields.phone.value.trim(),
      enquiryType: fields.enquiryType.value,
      message: fields.message.value.trim(),
      privacyConsent: fields.privacyConsent.checked,
      submittedAt: new Date().toISOString()
    };

    submitBtn.disabled = true;
    const originalBtnHtml = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting Enquiry...';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      showStatus(
        'success',
        '<strong>Enquiry Delivered:</strong> Thank you for contacting MR Legal Solutions. Your consultation request has been transmitted to our office desk. A member of our team will review your message and respond during office hours.'
      );
      form.reset();
    } catch (err) {
      showStatus(
        'error',
        '<strong>Delivery Failed:</strong> We could not transmit your enquiry to the configured server endpoint. Please verify your network connection or contact our Anna Nagar or Nungambakkam office directly by telephone or email.'
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;
    }
  });
});
