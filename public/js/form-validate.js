// Task 3: client-side validation before the form is allowed to submit.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('obituary-form');
  const statusBox = document.getElementById('form-status');

  const fields = {
    name: { el: document.getElementById('name'), validate: validateName },
    date_of_birth: { el: document.getElementById('date_of_birth'), validate: validateDOB },
    date_of_death: { el: document.getElementById('date_of_death'), validate: validateDOD },
    content: { el: document.getElementById('content'), validate: validateContent },
    author: { el: document.getElementById('author'), validate: validateAuthor }
  };

  function validateName(value) {
    if (!value.trim()) return 'Name is required.';
    if (value.trim().length > 100) return 'Name must be under 100 characters.';
    return '';
  }

  function validateDOB(value) {
    if (!value) return 'Date of birth is required.';
    if (new Date(value) > new Date()) return 'Date of birth cannot be in the future.';
    return '';
  }

  function validateDOD(value) {
    if (!value) return 'Date of death is required.';
    const dob = fields.date_of_birth.el.value;
    if (dob && new Date(value) < new Date(dob)) {
      return 'Date of death must be after date of birth.';
    }
    if (new Date(value) > new Date()) return 'Date of death cannot be in the future.';
    return '';
  }

  function validateContent(value) {
    if (!value.trim()) return 'Please write the obituary content.';
    if (value.trim().length < 20) return 'Content should be at least 20 characters.';
    return '';
  }

  function validateAuthor(value) {
    if (!value.trim()) return 'Author name is required.';
    if (value.trim().length > 100) return 'Author must be under 100 characters.';
    return '';
  }

  function showError(fieldKey, message) {
    const { el } = fields[fieldKey];
    const group = el.closest('.form-group');
    const errorEl = group.querySelector('.error-message');
    if (message) {
      group.classList.add('field-error');
      errorEl.textContent = message;
    } else {
      group.classList.remove('field-error');
      errorEl.textContent = '';
    }
  }

  function validateField(key) {
    const { el, validate } = fields[key];
    const message = validate(el.value);
    showError(key, message);
    return !message;
  }

  Object.keys(fields).forEach((key) => {
    fields[key].el.addEventListener('blur', () => validateField(key));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusBox.className = 'form-status';
    statusBox.textContent = '';

    let isValid = true;
    Object.keys(fields).forEach((key) => {
      if (!validateField(key)) isValid = false;
    });

    if (!isValid) {
      statusBox.className = 'form-status failure';
      statusBox.textContent = 'Please fix the highlighted fields before submitting.';
      return;
    }

    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new URLSearchParams(formData)
      });
      const result = await response.json();

      if (response.ok && result.success) {
        statusBox.className = 'form-status success';
        statusBox.textContent = result.message || 'Obituary submitted successfully.';
        form.reset();
      } else {
        statusBox.className = 'form-status failure';
        statusBox.textContent = result.message || 'Something went wrong. Please try again.';
      }
    } catch (err) {
      statusBox.className = 'form-status failure';
      statusBox.textContent = 'Network error — please check your connection and try again.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Obituary';
    }
  });
});
