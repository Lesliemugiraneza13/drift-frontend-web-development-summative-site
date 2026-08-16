/* ==========================================================================
   DRIFT — Validation Engine
   Shared by quiz.html (account-creation gate) and contact.html (feedback
   form). Sections: regex/error data, core validators, field wiring,
   form-level readiness, per-page bootstrapping.
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. REGEX PATTERNS — one source of truth for every field format in the app
   -------------------------------------------------------------------------- */
const REGEX = {
  // Letters, spaces, hyphens, apostrophes, 2-50 characters, must contain a
  // vowel, and no run of 4+ consonants — filters obvious keyboard-mash
  // input (e.g. "cnrnfrb") without a name database, which would either be
  // too small to be useful or reject real uncommon/non-Western names.
  // (4, not 3, because real names legitimately cluster 3 — "Christopher",
  // "Bryant" — this only stops what those never do.)
  name: /^(?=.*[aeiouAEIOU])(?!.*[^aeiouAEIOU\s'\-]{4,})[a-zA-Z\s'\-]{2,50}$/,

  // BSE- followed by 4-6 digits
  studentId: /^BSE-\d{4,6}$/,

  // Institutional email, first.last@anyschool.tld — e.g. l.mugiranez@alustudent.com
  // or leslie.mugiraneza@frontiertech.edu. Domain isn't locked to one school.
  institutionalEmail: /^[a-z]+\.[a-z]+@[a-z0-9-]+\.[a-z]{2,}$/i,

  // Standard email format
  personalEmail: /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/,

  // Mauritian phone: +230 followed by 8 digits (with optional spaces)
  phone: /^\+230\s?\d{4}\s?\d{4}$/,

  // Message: 10-500 characters (any character including newlines)
  message: /^[\s\S]{10,500}$/,

  // Password: 8-32 characters, at least one letter and one digit
  password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*_\-]{8,32}$/
};

const ERRORS = {
  name: "Enter a real name, e.g. Leslie or Mugiraneza (letters only, 2-50 characters)",
  studentId: "Must follow format BSE-XXXX (e.g. BSE-2025)",
  institutionalEmail: "Use your school email in first.last@domain format (any domain is fine)",
  personalEmail: "Enter a valid email address",
  phone: "Mauritian format required: +230 XXXX XXXX",
  message: "Message must be between 10 and 500 characters",
  password: "Password must be 8-32 characters and include at least one letter and one number"
};

/* --------------------------------------------------------------------------
   2. CORE VALIDATORS
   -------------------------------------------------------------------------- */

// Tests a regex-backed field and toggles is-valid / is-invalid + inline error.
// Relies on the field anatomy from the spec: <input> is immediately followed
// by <span class="error-message">, so nextElementSibling is always the target.
function validateField(input, regexKey) {
  const value = input.value.trim();
  const isValid = REGEX[regexKey].test(value);
  const errorSpan = input.nextElementSibling;

  input.classList.toggle('is-valid', isValid && value.length > 0);
  input.classList.toggle('is-invalid', !isValid && value.length > 0);
  errorSpan.textContent = isValid || value.length === 0 ? '' : ERRORS[regexKey];
  errorSpan.style.opacity = isValid || value.length === 0 ? '0' : '1';

  return isValid;
}

// Dropdowns (e.g. Programme Year, Subject) have no regex — just "was something picked".
// Only flips to is-invalid once the user has interacted with the field, so a
// fresh page doesn't greet them with red borders before they've done anything.
function validateRequiredSelect(select) {
  const value = select.value.trim();
  const isValid = value.length > 0;
  const errorSpan = select.nextElementSibling;
  const touched = select.dataset.touched === 'true';

  select.classList.toggle('is-valid', isValid);
  select.classList.toggle('is-invalid', !isValid && touched);
  if (errorSpan) {
    errorSpan.textContent = isValid || !touched ? '' : 'Please select an option';
    errorSpan.style.opacity = isValid || !touched ? '0' : '1';
  }

  return isValid;
}

/* --------------------------------------------------------------------------
   3. FIELD WIRING — attaches real-time validation to a form's fields and
   keeps its submit button's ready/disabled state in sync on every change
   -------------------------------------------------------------------------- */

// fields: array of { input, regexKey } for regex fields
// selects: array of <select> elements that are required-only
function wireForm(form, fields, selects, submitBtn, onValid) {
  function refreshButtonState() {
    const fieldsValid = fields.every(f => REGEX[f.regexKey].test(f.input.value.trim()));
    const selectsValid = selects.every(s => s.value.trim().length > 0);
    const allValid = fieldsValid && selectsValid;

    submitBtn.disabled = !allValid;
    submitBtn.classList.toggle('is-ready', allValid);
  }

  fields.forEach(({ input, regexKey }) => {
    input.addEventListener('input', () => {
      validateField(input, regexKey);
      refreshButtonState();
    });
    input.addEventListener('blur', () => {
      validateField(input, regexKey);
    });
  });

  selects.forEach(select => {
    select.addEventListener('change', () => {
      select.dataset.touched = 'true';
      validateRequiredSelect(select);
      refreshButtonState();
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();

    // Final full-form check in case JS state and DOM ever drift apart
    const fieldsValid = fields.map(f => validateField(f.input, f.regexKey)).every(Boolean);
    selects.forEach(s => { s.dataset.touched = 'true'; });
    const selectsValid = selects.map(validateRequiredSelect).every(Boolean);

    if (fieldsValid && selectsValid) {
      onValid();
    }
  });

  refreshButtonState();
}

/* --------------------------------------------------------------------------
   4. PAGE BOOTSTRAP — quiz.html's account-creation gate lives in app.js
   (wireAccountForm), since it's tied to the evaluation flow, not just field
   validation. This file only owns the reusable REGEX/wireForm machinery
   that page uses, plus the contact form bootstrap below.
   -------------------------------------------------------------------------- */

/* --------------------------------------------------------------------------
   5. PAGE BOOTSTRAP — contact.html feedback form
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const messageInput = document.getElementById('contactMessage');
  const subjectSelect = document.getElementById('contactSubject');
  const submitBtn = document.getElementById('contactSubmitBtn');
  const charCounter = document.getElementById('charCounter');

  const fields = [
    { input: nameInput, regexKey: 'name' },
    { input: emailInput, regexKey: 'personalEmail' },
    { input: messageInput, regexKey: 'message' }
  ];
  const selects = [subjectSelect];

  // Character counter: 0/500 by default, ambers at 450+, reds at 490+
  messageInput.addEventListener('input', () => {
    const length = messageInput.value.length;
    charCounter.textContent = `${length} / 500`;
    charCounter.classList.toggle('is-warning', length >= 450 && length < 490);
    charCounter.classList.toggle('is-danger', length >= 490);
  });

  wireForm(contactForm, fields, selects, submitBtn, () => {
    // Success state: button fills in, label swaps, locked for 3s, then resets
    // so the student could send a second message without reloading the page.
    submitBtn.textContent = 'Sent ✓';
    submitBtn.classList.add('is-success');
    submitBtn.style.pointerEvents = 'none';

    setTimeout(() => {
      contactForm.reset();
      charCounter.textContent = '0 / 500';
      charCounter.classList.remove('is-warning', 'is-danger');
      [...fields, ...selects.map(s => ({ input: s }))].forEach(f => {
        f.input.classList.remove('is-valid', 'is-invalid');
        const errorSpan = f.input.nextElementSibling;
        if (errorSpan && errorSpan.classList.contains('error-message')) {
          errorSpan.textContent = '';
          errorSpan.style.opacity = '0';
        }
      });
      subjectSelect.dataset.touched = 'false';
      submitBtn.textContent = 'Send';
      submitBtn.classList.remove('is-success', 'is-ready');
      submitBtn.style.pointerEvents = '';
      submitBtn.disabled = true;
    }, 3000);
  });
});
