 
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.querySelector('.primary-nav');

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

 
const form = document.querySelector('#contact-form');

if (form) {
  const statusBox = document.querySelector('#form-status');

  const fields = [
    {
      input: form.querySelector('#name'),
      error: form.querySelector('#name-error'),
      validate: (v) => v.trim().length > 0,
      message: 'Please enter your name.',
    },
    {
      input: form.querySelector('#email'),
      error: form.querySelector('#email-error'),
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      message: 'Please enter a valid email address, like name@example.com.',
    },
    {
      input: form.querySelector('#message'),
      error: form.querySelector('#message-error'),
      validate: (v) => v.trim().length >= 10,
      message: 'Message should be at least 10 characters.',
    },
  ];

  function validateField(field) {
    const value = field.input.value;
    const valid = field.validate(value);
    field.input.setAttribute('aria-invalid', String(!valid));
    field.error.textContent = valid ? '' : field.message;
    return valid;
  }

  fields.forEach((field) => {
    field.input.addEventListener('blur', () => validateField(field));
    field.input.addEventListener('input', () => {
      if (field.input.getAttribute('aria-invalid') === 'true') {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const results = fields.map(validateField);
    const allValid = results.every(Boolean);

    statusBox.classList.remove('success', 'failure');
    statusBox.classList.add('is-visible');

    if (allValid) {
      statusBox.classList.add('success');
      statusBox.textContent = 'Thanks — your message was sent. I\u2019ll reply within a couple of days.';
      form.reset();
      fields.forEach((f) => f.input.removeAttribute('aria-invalid'));
    } else {
      statusBox.classList.add('failure');
      statusBox.textContent = 'Please fix the highlighted fields and try again.';
      const firstInvalid = fields.find((f) => f.input.getAttribute('aria-invalid') === 'true');
      if (firstInvalid) firstInvalid.input.focus();
    }
  });
}
