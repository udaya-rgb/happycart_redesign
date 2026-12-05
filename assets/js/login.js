// =========================================================================
// HAPPYCART — AUTH EXPERIENCE (login.html)
// Standalone auth logic: theme sync, view switching, validation, password
// strength and a client-side demo sign-in / sign-up / reset flow.
// =========================================================================
(function () {
  'use strict';

  const THEME_KEY = 'happycart_theme';
  const USER_KEY = 'happycart_user';
  const REMEMBER_KEY = 'happycart_remember_email';

  const root = document.documentElement;
  const card = document.getElementById('authCard');
  const toastContainer = document.getElementById('toastContainer');

  // -----------------------------------------------------------------------
  // Toasts (safe text only)
  // -----------------------------------------------------------------------
  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    const text = document.createElement('span');
    text.textContent = message;
    toast.appendChild(text);
    toastContainer.appendChild(toast);
    window.setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 220ms ease';
      window.setTimeout(function () {
        toast.remove();
      }, 230);
    }, 3200);
  }

  // -----------------------------------------------------------------------
  // Theme toggle (shared key with the storefront)
  // -----------------------------------------------------------------------
  const themeToggle = document.getElementById('themeToggle');

  function syncThemeUI(theme) {
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
  }

  syncThemeUI(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {}
      syncThemeUI(next);
      showToast(next === 'dark' ? 'Obsidian dark mode on' : 'Crisp light mode on');
    });
  }

  // -----------------------------------------------------------------------
  // View switching (sign in / create account / forgot password)
  // -----------------------------------------------------------------------
  const views = Array.prototype.slice.call(document.querySelectorAll('[data-auth-view]'));
  const tabs = Array.prototype.slice.call(document.querySelectorAll('[data-auth-tab]'));

  function showView(name, shouldFocus) {
    views.forEach(function (view) {
      const isActive = view.getAttribute('data-auth-view') === name;
      view.hidden = !isActive;
      view.classList.toggle('is-active', isActive);
    });

    tabs.forEach(function (tab) {
      const isActive = tab.getAttribute('data-auth-tab') === name;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      tab.tabIndex = isActive ? 0 : -1;
    });

    if (card) card.classList.toggle('is-subview', name === 'forgot');

    if (shouldFocus) {
      const activeView = views.filter(function (view) {
        return view.getAttribute('data-auth-view') === name;
      })[0];
      const input = activeView && activeView.querySelector('.field-input');
      if (input) {
        window.setTimeout(function () {
          input.focus({ preventScroll: true });
        }, 60);
      }
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      showView(tab.getAttribute('data-auth-tab'));
    });

    tab.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const index = tabs.indexOf(tab);
      const offset = event.key === 'ArrowRight' ? 1 : -1;
      const next = tabs[(index + offset + tabs.length) % tabs.length];
      next.focus();
      showView(next.getAttribute('data-auth-tab'));
    });
  });

  document.querySelectorAll('[data-goto-view]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      showView(trigger.getAttribute('data-goto-view'), true);
    });
  });

  // -----------------------------------------------------------------------
  // Password visibility
  // -----------------------------------------------------------------------
  document.querySelectorAll('[data-toggle-password]').forEach(function (button) {
    button.addEventListener('click', function () {
      const input = document.getElementById(button.getAttribute('data-toggle-password'));
      if (!input) return;
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      button.classList.toggle('is-visible', isHidden);
      button.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
      button.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
      input.focus({ preventScroll: true });
    });
  });

  // -----------------------------------------------------------------------
  // Caps lock hint
  // -----------------------------------------------------------------------
  document.querySelectorAll('.field-input--password').forEach(function (input) {
    const field = input.closest('.field');
    const hint = field && field.querySelector('[data-caps]');
    if (!hint) return;

    function update(event) {
      let isOn = false;
      try {
        isOn = typeof event.getModifierState === 'function' && event.getModifierState('CapsLock');
      } catch (error) {
        isOn = false;
      }
      hint.classList.toggle('is-on', Boolean(isOn));
    }

    input.addEventListener('keydown', update);
    input.addEventListener('keyup', update);
    input.addEventListener('blur', function () {
      hint.classList.remove('is-on');
    });
  });

  // -----------------------------------------------------------------------
  // Validation helpers
  // -----------------------------------------------------------------------
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function isValidIdentifier(value) {
    const trimmed = value.trim();
    if (EMAIL_RE.test(trimmed)) return true;
    const digits = trimmed.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 13;
  }

  function setFieldError(input, message) {
    const field = input.closest('.field');
    if (!field) return;
    field.classList.add('invalid');
    const error = field.querySelector('[data-error]');
    if (error) error.textContent = message;
    input.setAttribute('aria-invalid', 'true');
  }

  function clearFieldError(input) {
    const field = input.closest('.field');
    if (!field) return;
    field.classList.remove('invalid');
    const error = field.querySelector('[data-error]');
    if (error) error.textContent = '';
    input.removeAttribute('aria-invalid');
  }

  document.querySelectorAll('.field-input').forEach(function (input) {
    input.addEventListener('input', function () {
      clearFieldError(input);
    });
  });

  function shakeCard() {
    let target = card && card.querySelector('.auth-view:not([hidden]) .auth-form');
    if (!target) target = card && card.querySelector('.auth-form');
    if (!target) return;
    target.classList.remove('is-shake');
    void target.offsetWidth;
    target.classList.add('is-shake');
    window.setTimeout(function () {
      target.classList.remove('is-shake');
    }, 420);
  }

  function runSubmit(button, onDone) {
    if (!button) {
      onDone();
      return;
    }
    const label = button.querySelector('.auth-submit-label');
    if (!label.dataset.original) label.dataset.original = label.textContent;
    button.classList.add('is-loading');
    button.disabled = true;
    label.textContent = 'Please wait…';
    window.setTimeout(function () {
      button.classList.remove('is-loading');
      button.disabled = false;
      label.textContent = label.dataset.original;
      onDone();
    }, 950);
  }

  function targetUrl() {
    let redirect = null;
    try {
      redirect = new URLSearchParams(window.location.search).get('redirect');
    } catch (error) {
      redirect = null;
    }
    if (!redirect) return 'profile.html';
    const isRelative = !/^(?:[a-z]+:)?\/\//i.test(redirect) && redirect.indexOf('..') !== 0;
    return isRelative ? redirect : 'profile.html';
  }

  function saveUser(name, identifier) {
    try {
      localStorage.setItem(
        USER_KEY,
        JSON.stringify({ name: name, email: identifier, loggedIn: true, at: Date.now() })
      );
    } catch (error) {}
  }

  function redirectSoon() {
    window.setTimeout(function () {
      window.location.href = targetUrl();
    }, 1150);
  }

  function displayNameFrom(identifier) {
    if (identifier.indexOf('@') > -1) {
      const handle = identifier.split('@')[0].replace(/[._-]+/g, ' ').trim();
      if (handle) return handle.replace(/\b\w/g, function (c) { return c.toUpperCase(); });
    }
    return 'HappyCart Shopper';
  }

  // -----------------------------------------------------------------------
  // Sign in
  // -----------------------------------------------------------------------
  const signinForm = document.getElementById('signinForm');
  const signinId = document.getElementById('signinId');
  const signinPassword = document.getElementById('signinPassword');
  const rememberMe = document.getElementById('rememberMe');

  try {
    const savedEmail = localStorage.getItem(REMEMBER_KEY);
    if (savedEmail && signinId) {
      signinId.value = savedEmail;
      if (rememberMe) rememberMe.checked = true;
    }
  } catch (error) {}

  if (signinForm) {
    signinForm.addEventListener('submit', function (event) {
      event.preventDefault();
      let valid = true;

      if (!isValidIdentifier(signinId.value)) {
        setFieldError(signinId, 'Enter a valid email or 10-digit mobile number.');
        valid = false;
      }
      if (signinPassword.value.length < 6) {
        setFieldError(signinPassword, 'Password must be at least 6 characters.');
        valid = false;
      }

      if (!valid) {
        shakeCard();
        return;
      }

      const identifier = signinId.value.trim();

      try {
        if (rememberMe && rememberMe.checked) {
          localStorage.setItem(REMEMBER_KEY, identifier);
        } else {
          localStorage.removeItem(REMEMBER_KEY);
        }
      } catch (error) {}

      runSubmit(signinForm.querySelector('.auth-submit'), function () {
        saveUser(displayNameFrom(identifier), identifier);
        showToast('Welcome back! Signing you in…');
        redirectSoon();
      });
    });
  }

  // -----------------------------------------------------------------------
  // Create account
  // -----------------------------------------------------------------------
  const signupForm = document.getElementById('signupForm');
  const signupName = document.getElementById('signupName');
  const signupId = document.getElementById('signupId');
  const signupPassword = document.getElementById('signupPassword');
  const signupConfirm = document.getElementById('signupConfirm');
  const signupTerms = document.getElementById('signupTerms');

  function scorePassword(value) {
    if (!value) return 0;
    let score = 0;
    if (value.length >= 8) score += 1;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
    if (/\d/.test(value)) score += 1;
    if (/[^A-Za-z0-9]/.test(value)) score += 1;
    return score;
  }

  function updateStrength(value) {
    const field = signupPassword && signupPassword.closest('.field');
    if (!field) return;
    const fill = field.querySelector('[data-strength-fill]');
    const label = field.querySelector('[data-strength-label]');
    if (!fill || !label) return;

    fill.classList.remove('is-weak', 'is-fair', 'is-good', 'is-strong');

    if (!value) {
      label.textContent = 'Strength';
      return;
    }

    const score = value.length < 6 ? 1 : scorePassword(value);
    if (score <= 1) {
      fill.classList.add('is-weak');
      label.textContent = 'Weak';
    } else if (score === 2) {
      fill.classList.add('is-fair');
      label.textContent = 'Fair';
    } else if (score === 3) {
      fill.classList.add('is-good');
      label.textContent = 'Good';
    } else {
      fill.classList.add('is-strong');
      label.textContent = 'Strong';
    }
  }

  if (signupPassword) {
    signupPassword.addEventListener('input', function () {
      updateStrength(signupPassword.value);
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', function (event) {
      event.preventDefault();
      let valid = true;

      if (signupName.value.trim().length < 2) {
        setFieldError(signupName, 'Please enter your full name.');
        valid = false;
      }
      if (!isValidIdentifier(signupId.value)) {
        setFieldError(signupId, 'Enter a valid email or 10-digit mobile number.');
        valid = false;
      }
      if (signupPassword.value.length < 6) {
        setFieldError(signupPassword, 'Use at least 6 characters for your password.');
        valid = false;
      }
      if (signupConfirm.value !== signupPassword.value || !signupConfirm.value) {
        setFieldError(signupConfirm, 'Passwords do not match.');
        valid = false;
      }
      if (signupTerms && !signupTerms.checked) {
        showToast('Please accept the Terms & Privacy Policy to continue.');
        valid = false;
      }

      if (!valid) {
        shakeCard();
        return;
      }

      const identifier = signupId.value.trim();
      const name = signupName.value.trim();

      runSubmit(signupForm.querySelector('.auth-submit'), function () {
        saveUser(name, identifier);
        showToast('Account created! Welcome to HappyCart.');
        redirectSoon();
      });
    });
  }

  // -----------------------------------------------------------------------
  // Forgot password
  // -----------------------------------------------------------------------
  const forgotForm = document.getElementById('forgotForm');
  const forgotId = document.getElementById('forgotId');

  if (forgotForm) {
    forgotForm.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!isValidIdentifier(forgotId.value)) {
        setFieldError(forgotId, 'Enter a valid email or 10-digit mobile number.');
        shakeCard();
        return;
      }

      const identifier = forgotId.value.trim();

      runSubmit(forgotForm.querySelector('.auth-submit'), function () {
        showToast('If an account exists for ' + identifier + ', a secure reset link is on its way.');
        showView('signin');
      });
    });
  }

  // -----------------------------------------------------------------------
  // Social buttons (demo)
  // -----------------------------------------------------------------------
  document.querySelectorAll('[data-social]').forEach(function (button) {
    button.addEventListener('click', function () {
      const provider = button.getAttribute('data-social');
      showToast(provider + ' sign-in is a demo — please use the email form for now.');
    });
  });

  // -----------------------------------------------------------------------
  // Boot view state
  // -----------------------------------------------------------------------
  showView('signin');
})();
