'use strict';
const login = document.querySelector('#login');
const register = document.querySelector('#register');
function renderRoute() {
  const signingUp = location.hash === '#register';
  login.hidden = signingUp;
  register.hidden = !signingUp;
  document.querySelector('#login-tab').setAttribute('aria-current', signingUp ? 'false' : 'page');
  document.querySelector('#register-tab').setAttribute('aria-current', signingUp ? 'page' : 'false');
  document.title = `Auth Portal — ${signingUp ? 'Register' : 'Sign in'}`;
}
window.addEventListener('hashchange', renderRoute);
renderRoute();
document.querySelectorAll('.reveal').forEach(button => {
  button.addEventListener('click', () => {
    const field = document.getElementById(button.dataset.target);
    const visible = field.type === 'password';
    field.type = visible ? 'text' : 'password';
    button.textContent = visible ? 'Hide' : 'Show';
    button.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
    button.setAttribute('aria-pressed', String(visible));
  });
});
const password = document.querySelector('#register-password');
const confirm = document.querySelector('#confirm');
function checkMatch() {
  confirm.setCustomValidity(confirm.value && confirm.value !== password.value ? 'Passwords must match.' : '');
}
password.addEventListener('input', checkMatch);
confirm.addEventListener('input', checkMatch);
const nameField = document.querySelector('#name');
nameField.addEventListener('input', () => nameField.setCustomValidity(nameField.value && !nameField.value.trim() ? 'Enter your full name.' : ''));
for (const form of document.querySelectorAll('form')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    form.querySelector('.notice').textContent = 'Form validated. This is a UI preview; connect an authentication service to continue.';
    form.querySelectorAll('.password input').forEach(input => { input.value = ''; input.type = 'password'; });
    form.querySelectorAll('.reveal').forEach(button => { button.textContent = 'Show'; button.setAttribute('aria-pressed', 'false'); button.setAttribute('aria-label', 'Show password'); });
    checkMatch();
  });
  form.addEventListener('input', () => { form.querySelector('.notice').textContent = ''; });
}
