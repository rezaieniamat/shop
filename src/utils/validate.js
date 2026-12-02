// Tiny form validation helper. Each rule returns true, or an error message.
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export const rules = {
  required: (label) => (v) => v.trim() !== '' || `${label} is required`,
  email: (v) => isEmail(v) || 'Enter a valid email address',
  phone: (v) => /^\+?[\d\s()-]{7,}$/.test(v.trim()) || 'Enter a valid phone number',
  min: (n) => (v) => v.length >= n || `Use at least ${n} characters`,
};

// schema = { fieldName: [rule, rule] }. Writes messages into <p data-error-for="fieldName">.
export function validateForm(form, schema) {
  let ok = true;
  for (const [name, checks] of Object.entries(schema)) {
    const input = form.elements[name];
    const error = checks.map((check) => check(input.value)).find((res) => res !== true);
    const slot = form.querySelector(`[data-error-for="${name}"]`);
    if (slot) slot.textContent = error || '';
    input.setAttribute('aria-invalid', String(Boolean(error)));
    if (error) ok = false;
  }
  return ok;
}
