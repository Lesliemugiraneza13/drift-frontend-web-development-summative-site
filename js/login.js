(function () {
  var MODAL_HTML =
    '<div class="auth-overlay hidden" id="auth-overlay" aria-hidden="true">' +
      '<div class="auth-card">' +
        '<button type="button" class="auth-close" aria-label="Close">&times;</button>' +
        '<button type="button" class="auth-back hidden" aria-label="Back">&larr;</button>' +

        '<div class="auth-panel" id="auth-panel-login">' +
          '<h2>Welcome back</h2>' +
          '<p>Log in to see your saved results.</p>' +
          '<form id="login-form" novalidate>' +
            '<div class="field">' +
              '<label for="login-email">Email</label>' +
              '<input type="email" id="login-email" autocomplete="email" required>' +
              '<span class="error-message"></span>' +
            '</div>' +
            '<div class="field">' +
              '<label for="login-password">Password</label>' +
              '<input type="password" id="login-password" autocomplete="current-password" required>' +
              '<span class="error-message"></span>' +
            '</div>' +
            '<button type="submit" class="btn-primary" disabled>Log in</button>' +
          '</form>' +
          '<div class="auth-divider"><span></span><em>or</em><span></span></div>' +
          '<p class="auth-switch">Don’t have an account? <button type="button" class="auth-link" data-switch="create">Create one</button></p>' +
        '</div>' +

        '<div class="auth-panel hidden" id="auth-panel-create">' +
          '<h2>Create your account</h2>' +
          '<p>Save your results and track your progress.</p>' +
          '<form id="create-form" novalidate>' +
            '<div class="field"><label for="create-first">First name</label><input id="create-first" placeholder="e.g. Leslie" required><span class="error-message"></span></div>' +
            '<div class="field"><label for="create-last">Last name</label><input id="create-last" placeholder="e.g. Mugiraneza" required><span class="error-message"></span></div>' +
            '<div class="field"><label for="create-sid">Student ID</label><input id="create-sid" placeholder="BSE-2025" required><span class="error-message"></span></div>' +
            '<div class="field"><label for="create-email">Email</label><input type="email" id="create-email" placeholder="first.last@yourschool.com" required><span class="error-message"></span></div>' +
            '<div class="field">' +
              '<label for="create-password">Password</label>' +
              '<input type="password" id="create-password" autocomplete="new-password" required>' +
              '<div class="pw-strength" id="pw-strength"><span></span><span></span><span></span><span></span></div>' +
              '<ul class="pw-checklist">' +
                '<li data-check="length">At least 8 characters</li>' +
                '<li data-check="upper">One uppercase letter</li>' +
                '<li data-check="number">One number</li>' +
                '<li data-check="special">One special character</li>' +
              '</ul>' +
              '<span class="error-message"></span>' +
            '</div>' +
            '<div class="field"><label for="create-confirm">Confirm password</label><input type="password" id="create-confirm" autocomplete="new-password" required><span class="error-message"></span></div>' +
            '<label class="auth-checkbox"><input type="checkbox" id="create-terms"><span>I agree to the terms of use</span></label>' +
            '<button type="submit" class="btn-primary" disabled>Create account</button>' +
          '</form>' +
          '<p class="auth-switch">Already have an account? <button type="button" class="auth-link" data-switch="login">Log in</button></p>' +
        '</div>' +

        '<div class="auth-panel auth-success hidden" id="auth-panel-success">' +
          '<div class="auth-success-check">&#10003;</div>' +
          '<h2 id="auth-success-heading">Account created</h2>' +
          '<p id="auth-success-copy">You are ready to take the evaluation.</p>' +
          '<a href="quiz.html" class="btn-solid">Start the evaluation</a>' +
          '<button type="button" class="auth-link" data-close>Close</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  var EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  var STUDENT_EMAIL_RE = /^[a-z]+\.[a-z]+@[a-z0-9-]+\.[a-z]{2,}$/i;
  var SID_RE = /^BSE-\d{4,6}$/;
  // Same structural check as validation.js's name field: must contain a
  // vowel, no run of 4+ consonants (real names cluster 3 — "Christopher" —
  // this only stops what real names never do).
  var NAME_RE = /^(?=.*[aeiouAEIOU])(?!.*[^aeiouAEIOU\-]{4,})[a-zA-Z-]{2,30}$/;
  var PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#]).{8,}$/;

  document.addEventListener('DOMContentLoaded', function () {
    document.body.insertAdjacentHTML('beforeend', MODAL_HTML);

    var overlay = document.getElementById('auth-overlay');
    var panels = {
      login: document.getElementById('auth-panel-login'),
      create: document.getElementById('auth-panel-create'),
      success: document.getElementById('auth-panel-success')
    };
    var backBtn = overlay.querySelector('.auth-back');

    function showPanel(name) {
      Object.keys(panels).forEach(function (key) {
        panels[key].classList.toggle('hidden', key !== name);
      });
      backBtn.classList.toggle('hidden', name !== 'create');
    }

    function openModal() {
      overlay.classList.remove('hidden');
      overlay.setAttribute('aria-hidden', 'false');
      showPanel('login');
    }

    function closeModal() {
      overlay.classList.add('hidden');
      overlay.setAttribute('aria-hidden', 'true');
    }

    // If already logged in, the nav's "Log in" button becomes a link to the
    // profile page instead of opening the login modal — one account system,
    // reachable from anywhere, not two disconnected buttons.
    var loggedInAccount = null;
    try {
      var storedAccount = localStorage.getItem('driftAccount');
      if (storedAccount) loggedInAccount = JSON.parse(storedAccount);
    } catch (e) {}

    document.querySelectorAll('[data-login-trigger]').forEach(function (btn) {
      if (loggedInAccount && btn.closest('.site-nav')) {
        var firstName = (loggedInAccount.fullName || 'Profile').trim().split(/\s+/)[0];
        var label = btn.querySelector('[data-i18n="loginBtn"]') || btn;
        label.removeAttribute('data-i18n');
        label.textContent = firstName;
        btn.addEventListener('click', function () {
          window.location.href = 'profile.html';
        });
      } else {
        btn.addEventListener('click', openModal);
      }
    });

    overlay.querySelector('.auth-close').addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
    overlay.querySelectorAll('[data-close]').forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });
    overlay.querySelectorAll('[data-switch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        showPanel(btn.getAttribute('data-switch'));
      });
    });
    backBtn.addEventListener('click', function () {
      showPanel('login');
    });

    function setFieldState(input, valid) {
      input.classList.toggle('is-valid', valid === true);
      input.classList.toggle('is-invalid', valid === false);
      var msg = input.parentElement.querySelector('.error-message');
      if (msg) msg.style.opacity = valid === false ? '1' : '0';
    }

    // ---- Login form ----
    var loginForm = document.getElementById('login-form');
    var loginEmail = document.getElementById('login-email');
    var loginPassword = document.getElementById('login-password');
    var loginSubmit = loginForm.querySelector('button[type="submit"]');

    function validateLogin() {
      var emailOk = EMAIL_RE.test(loginEmail.value.trim());
      var passOk = loginPassword.value.length >= 8;
      if (loginEmail.value) setFieldState(loginEmail, emailOk);
      if (loginPassword.value) setFieldState(loginPassword, passOk);
      var ready = emailOk && passOk;
      loginSubmit.disabled = !ready;
      loginSubmit.classList.toggle('is-ready', ready);
      return ready;
    }

    loginEmail.addEventListener('input', validateLogin);
    loginPassword.addEventListener('input', validateLogin);
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateLogin()) return;
      var name = loginEmail.value.split('@')[0];
      sessionStorage.setItem('drift-user-name', name);
      // Logging in from the nav also satisfies quiz.html's account gate —
      // same localStorage key app.js's initEvaluationFlow checks — so there's
      // one login, not two disconnected ones.
      if (!localStorage.getItem('driftAccount')) {
        localStorage.setItem('driftAccount', JSON.stringify({
          fullName: name,
          institutionalEmail: loginEmail.value.trim(),
          password: loginPassword.value
        }));
      }
      document.getElementById('auth-success-heading').textContent = 'Welcome back';
      document.getElementById('auth-success-copy').textContent = 'Good to see you again.';
      showPanel('success');
    });

    // ---- Create account form ----
    var createForm = document.getElementById('create-form');
    var first = document.getElementById('create-first');
    var last = document.getElementById('create-last');
    var sid = document.getElementById('create-sid');
    var email = document.getElementById('create-email');
    var password = document.getElementById('create-password');
    var confirm = document.getElementById('create-confirm');
    var terms = document.getElementById('create-terms');
    var createSubmit = createForm.querySelector('button[type="submit"]');
    var strengthBar = document.getElementById('pw-strength');
    var checklist = createForm.querySelectorAll('.pw-checklist li');

    function passwordConditions(value) {
      return {
        length: value.length >= 8,
        upper: /[A-Z]/.test(value),
        number: /\d/.test(value),
        special: /[@$!%*?&#]/.test(value)
      };
    }

    function updateStrength() {
      var conditions = passwordConditions(password.value);
      var score = Object.keys(conditions).filter(function (k) { return conditions[k]; }).length;
      strengthBar.className = 'pw-strength' + (score > 0 ? ' s' + score : '');
      checklist.forEach(function (li) {
        li.classList.toggle('is-met', !!conditions[li.getAttribute('data-check')]);
      });
      return score === 4;
    }

    function emailValid(value) {
      return EMAIL_RE.test(value.trim()) || STUDENT_EMAIL_RE.test(value.trim());
    }

    function validateCreate() {
      var firstOk = NAME_RE.test(first.value.trim());
      var lastOk = NAME_RE.test(last.value.trim());
      var sidOk = SID_RE.test(sid.value.trim());
      var emailOk = emailValid(email.value);
      var passOk = updateStrength() && PASSWORD_RE.test(password.value);
      var confirmOk = confirm.value.length > 0 && confirm.value === password.value;

      if (first.value) setFieldState(first, firstOk);
      if (last.value) setFieldState(last, lastOk);
      if (sid.value) setFieldState(sid, sidOk);
      if (email.value) setFieldState(email, emailOk);
      if (password.value) setFieldState(password, passOk);
      if (confirm.value) setFieldState(confirm, confirmOk);

      var ready = firstOk && lastOk && sidOk && emailOk && passOk && confirmOk && terms.checked;
      createSubmit.disabled = !ready;
      createSubmit.classList.toggle('is-ready', ready);
      return ready;
    }

    [first, last, sid, email, password, confirm].forEach(function (input) {
      input.addEventListener('input', validateCreate);
    });
    terms.addEventListener('change', validateCreate);

    createForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateCreate()) return;
      sessionStorage.setItem('drift-user-name', first.value.trim());
      // Same unification as login: this satisfies quiz.html's account gate too.
      localStorage.setItem('driftAccount', JSON.stringify({
        fullName: first.value.trim() + ' ' + last.value.trim(),
        studentId: sid.value.trim(),
        institutionalEmail: email.value.trim(),
        password: password.value
      }));
      document.getElementById('auth-success-heading').textContent = 'Account created';
      document.getElementById('auth-success-copy').textContent = 'You are ready to take the evaluation.';
      showPanel('success');
    });
  });
})();
