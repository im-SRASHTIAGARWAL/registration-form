const STORAGE_KEY = 'smart_registration_demo_profile';

const form = document.getElementById('registration-form');
const steps = Array.from(document.querySelectorAll('.form-step'));
const stepItems = Array.from(document.querySelectorAll('.step-item'));
const progressFill = document.getElementById('progress-fill');
const successScreen = document.getElementById('success-screen');
const summaryList = document.getElementById('summary-list');

const fullNameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');
const ageInput = document.getElementById('age');
const termsInput = document.getElementById('terms-and-conditions');
const avatarInput = document.getElementById('profile-picture');
const avatarPreview = document.getElementById('avatar-preview');

const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('password-strength-text');

let currentStep = 1;

function setError(input, errorId, message) {
  const errEl = document.getElementById(errorId);
  if (errEl) errEl.textContent = message;
  if (input) {
    input.classList.toggle('invalid', Boolean(message));
    input.classList.toggle('valid', !message && input.value.trim().length > 0);
  }
  return !message;
}

function validateFullName() {
  const val = fullNameInput.value.trim();
  if (!val) return setError(fullNameInput, 'full-name-error', 'Full name is required.');
  if (val.length < 2) return setError(fullNameInput, 'full-name-error', 'Please enter at least 2 characters.');
  return setError(fullNameInput, 'full-name-error', '');
}

function validateEmail() {
  const val = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!val) return setError(emailInput, 'email-error', 'Email address is required.');
  if (!emailRegex.test(val)) return setError(emailInput, 'email-error', 'Enter a valid email address.');
  return setError(emailInput, 'email-error', '');
}

function validatePhone() {
  const val = phoneInput.value.trim();
  const digits = val.replace(/\D/g, '');
  if (!val) return setError(phoneInput, 'phone-error', 'Phone number is required.');
  if (digits.length < 7 || digits.length > 15) {
    return setError(phoneInput, 'phone-error', 'Enter a valid phone number (7–15 digits).');
  }
  return setError(phoneInput, 'phone-error', '');
}

function evaluatePasswordStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;

  const levels = [
    { width: '0%', color: '#e2e8f0', text: 'Strength: Enter a password' },
    { width: '25%', color: '#dc2626', text: 'Strength: Weak (add length, numbers, or symbols)' },
    { width: '50%', color: '#d97706', text: 'Strength: Fair (add uppercase or symbols)' },
    { width: '75%', color: '#0284c7', text: 'Strength: Good' },
    { width: '100%', color: '#059669', text: 'Strength: Strong' },
  ];

  const idx = pw.length === 0 ? 0 : Math.max(1, score);
  strengthBar.style.width = levels[idx].width;
  strengthBar.style.backgroundColor = levels[idx].color;
  strengthText.textContent = levels[idx].text;
}

function validatePassword() {
  const val = passwordInput.value;
  evaluatePasswordStrength(val);
  if (!val) return setError(passwordInput, 'password-error', 'Password is required.');
  if (val.length < 8) return setError(passwordInput, 'password-error', 'Password must be at least 8 characters.');
  return setError(passwordInput, 'password-error', '');
}

function validateConfirmPassword() {
  const val = confirmPasswordInput.value;
  if (!val) return setError(confirmPasswordInput, 'confirm-password-error', 'Please confirm your password.');
  if (val !== passwordInput.value) {
    return setError(confirmPasswordInput, 'confirm-password-error', 'Passwords do not match.');
  }
  return setError(confirmPasswordInput, 'confirm-password-error', '');
}

function validateAge() {
  const val = ageInput.value.trim();
  if (!val) return setError(ageInput, 'age-error', '');
  const num = Number(val);
  if (Number.isNaN(num) || num < 13 || num > 120) {
    return setError(ageInput, 'age-error', 'Age must be between 13 and 120.');
  }
  return setError(ageInput, 'age-error', '');
}

function validateTerms() {
  if (!termsInput.checked) {
    document.getElementById('terms-error').textContent = 'You must accept the demo terms to continue.';
    return false;
  }
  document.getElementById('terms-error').textContent = '';
  return true;
}

function validateStep(stepNum) {
  if (stepNum === 1) {
    return [validateFullName(), validateEmail(), validatePhone()].every(Boolean);
  }
  if (stepNum === 2) {
    return [validatePassword(), validateConfirmPassword()].every(Boolean);
  }
  if (stepNum === 3) {
    return [validateAge(), validateTerms()].every(Boolean);
  }
  return true;
}

function goToStep(stepNum) {
  currentStep = stepNum;
  steps.forEach((sec) => {
    const isTarget = Number(sec.dataset.step) === stepNum;
    sec.hidden = !isTarget;
    sec.classList.toggle('active', isTarget);
  });

  stepItems.forEach((item) => {
    const s = Number(item.dataset.step);
    item.classList.toggle('active', s === stepNum);
    item.classList.toggle('completed', s < stepNum);
  });

  progressFill.style.width = `${((stepNum - 1) / (steps.length - 1)) * 100}%`;
}

// Real-time listeners
fullNameInput.addEventListener('input', validateFullName);
emailInput.addEventListener('input', validateEmail);
phoneInput.addEventListener('input', validatePhone);
passwordInput.addEventListener('input', () => {
  validatePassword();
  if (confirmPasswordInput.value) validateConfirmPassword();
});
confirmPasswordInput.addEventListener('input', validateConfirmPassword);
ageInput.addEventListener('input', validateAge);
termsInput.addEventListener('change', validateTerms);

// Show / hide password toggles
document.querySelectorAll('.toggle-pw').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.target);
    const isHidden = target.type === 'password';
    target.type = isHidden ? 'text' : 'password';
    btn.textContent = isHidden ? 'Hide' : 'Show';
    btn.setAttribute('aria-pressed', String(isHidden));
  });
});

// Profile picture preview
avatarInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) {
    avatarPreview.hidden = true;
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    avatarPreview.src = reader.result;
    avatarPreview.hidden = false;
  };
  reader.readAsDataURL(file);
});

// Step navigation buttons
document.querySelectorAll('[data-next]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (validateStep(currentStep)) {
      goToStep(Number(btn.dataset.next));
    }
  });
});

document.querySelectorAll('[data-prev]').forEach((btn) => {
  btn.addEventListener('click', () => {
    goToStep(Number(btn.dataset.prev));
  });
});

function renderSummary(profile) {
  const rows = [
    ['Full Name', profile.fullName],
    ['Email', profile.email],
    ['Phone', profile.phone],
    ['Account Type', profile.accountType],
    ['Age', profile.age || 'Not provided'],
    ['Referrer', profile.referrer || 'Not specified'],
    ['Registered At', new Date(profile.submittedAt).toLocaleString()],
  ];

  summaryList.innerHTML = rows
    .map(([k, v]) => `<div class="summary-row"><dt>${k}</dt><dd>${v}</dd></div>`)
    .join('');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validateStep(3)) return;

  const accountType = document.querySelector('input[name="accountType"]:checked')?.value || 'Personal';

  // Store ONLY non-sensitive demo fields (never store passwords)
  const demoProfile = {
    fullName: fullNameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    accountType,
    age: ageInput.value.trim(),
    referrer: document.getElementById('referrer').value,
    submittedAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(demoProfile));
  form.hidden = true;
  successScreen.hidden = false;
  renderSummary(demoProfile);
});

document.getElementById('new-reg-btn').addEventListener('click', () => {
  form.reset();
  avatarPreview.hidden = true;
  evaluatePasswordStrength('');
  document.querySelectorAll('.error-msg').forEach((el) => (el.textContent = ''));
  document.querySelectorAll('input').forEach((el) => el.classList.remove('valid', 'invalid'));
  successScreen.hidden = true;
  form.hidden = false;
  goToStep(1);
});

document.getElementById('clear-demo-btn').addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  document.getElementById('clear-demo-btn').textContent = 'Demo Data Cleared';
});
