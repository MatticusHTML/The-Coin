// The login and create-account pop-up on the home page.

import { SITE_NAME } from './config.js';
import { accountsLive, currentUser, checkSession, register, login, logout } from './api.js';

const $ = (id) => document.getElementById(id);

export function initAccount() {
  const dialog = $('accountDialog');
  const views = { form: $('accForm'), saved: $('accSaved'), off: $('accOff') };
  const form = $('accFormEl');
  const userInput = $('accUser');
  const passInput = $('accPass');
  const errorBox = $('accError');
  const submit = $('accSubmit');

  let mode = 'login';       // 'login' or 'signup'
  let justMade = null;      // the new login, held in memory only so it can be offered as a text file

  function showView(name) {
    for (const [key, el] of Object.entries(views)) el.hidden = key !== name;
  }

  function renderHeader() {
    const user = currentUser();
    $('who').textContent = user ? user.username : 'Guest';
    $('loginLabel').textContent = user ? 'Log out' : 'Log in';
  }

  function setMode(next) {
    mode = next;
    const signup = mode === 'signup';
    $('tabLogin').setAttribute('aria-selected', String(!signup));
    $('tabSignup').setAttribute('aria-selected', String(signup));
    $('accTitle').textContent = signup ? 'Create account' : 'Log in';
    $('accNote').textContent = signup
      ? 'Username: 3 to 20 letters, numbers, spaces or underscores. Password: 8 or more characters. There is no email, so a lost password cannot be reset.'
      : '';
    submit.textContent = signup ? 'Create account' : 'Log in';
    passInput.autocomplete = signup ? 'new-password' : 'current-password';
    errorBox.textContent = '';
  }

  function openDialog() {
    if (!accountsLive()) {
      showView('off');
    } else {
      setMode('login');
      showView('form');
    }
    dialog.showModal();
  }

  function downloadLoginFile(info) {
    const lines = [
      `${SITE_NAME} login`,
      `Site: ${window.location.origin}${window.location.pathname}`,
      `Username: ${info.username}`,
      `Password: ${info.password}`,
      '',
      'Keep this file somewhere safe. We cannot reset passwords or recover accounts, because we do not keep an email.',
    ];
    const blob = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = SITE_NAME.toLowerCase().replace(/\s+/g, '-') + '-login.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // header button: opens the pop-up, or logs out if already logged in
  $('login').addEventListener('click', async () => {
    if (currentUser()) {
      await logout();
      renderHeader();
    } else {
      openDialog();
    }
  });

  $('tabLogin').addEventListener('click', () => setMode('login'));
  $('tabSignup').addEventListener('click', () => setMode('signup'));
  $('accCancel').addEventListener('click', () => dialog.close());
  $('accOffClose').addEventListener('click', () => dialog.close());
  $('accSkip').addEventListener('click', () => dialog.close());

  $('accDownload').addEventListener('click', () => {
    if (justMade) downloadLoginFile(justMade);
    dialog.close();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    errorBox.textContent = '';
    const label = submit.textContent;
    submit.disabled = true;
    submit.textContent = 'One moment...';
    const username = userInput.value.trim();
    const password = passInput.value;
    if (!username || !password) {
      errorBox.textContent = 'Enter a username and a password.';
      submit.disabled = false;
      submit.textContent = label;
      return;
    }
    try {
      if (mode === 'signup') {
        await register(username, password);
        justMade = { username, password };
        renderHeader();
        showView('saved');
        $('accDownload').focus();
      } else {
        await login(username, password);
        renderHeader();
        dialog.close();
      }
      passInput.value = '';
    } catch (error) {
      errorBox.textContent = error.message;
    } finally {
      submit.disabled = false;
      submit.textContent = label;
    }
  });

  // Forget the typed password and the saved-login copy whenever the pop-up closes.
  dialog.addEventListener('close', () => {
    justMade = null;
    passInput.value = '';
    errorBox.textContent = '';
  });

  renderHeader();
  if (accountsLive() && currentUser()) checkSession().then(renderHeader);
}
