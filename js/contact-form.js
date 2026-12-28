/* =====================================================================
   contact-form.js — client-side validation for the pickup order form.
   No backend: submitting shows a confirmation message instead.
   ===================================================================== */

const MESSAGES = {
  name: 'Please tell us your name.',
  email: 'Please enter a valid email address, e.g. you@example.com.',
  order: 'Please tell us what you would like to order.',
};

export function initOrderForm() {
  const form = document.querySelector('#order-form');
  const status = document.querySelector('#form-status');

  if (!form || !status) return;

  const fields = ['name', 'email', 'order']
    .map((id) => form.elements.namedItem(id))
    .filter(Boolean);

  const setError = (field, message) => {
    const error = document.querySelector(`#${field.id}-error`);
    field.setAttribute('aria-invalid', 'true');
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
  };

  const clearError = (field) => {
    const error = document.querySelector(`#${field.id}-error`);
    field.removeAttribute('aria-invalid');
    if (error) {
      error.textContent = '';
      error.hidden = true;
    }
  };

  const isValid = (field) => {
    if (field.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
    return field.value.trim().length > 0;
  };

  // Clear the error as soon as the visitor starts fixing it
  fields.forEach((field) => {
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true' && isValid(field)) clearError(field);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalid = null;

    fields.forEach((field) => {
      if (isValid(field)) {
        clearError(field);
      } else {
        setError(field, MESSAGES[field.id] || 'This field is required.');
        if (!firstInvalid) firstInvalid = field;
      }
    });

    if (firstInvalid) {
      status.dataset.state = 'error';
      status.textContent = 'Please fix the highlighted fields and try again.';
      firstInvalid.focus();
      return;
    }

    status.dataset.state = 'success';
    status.textContent =
      `Thanks, ${form.elements.namedItem('name').value.trim()}! ` +
      'We’ve received your request and will confirm by email within one working day.';

    form.reset();
  });
}
