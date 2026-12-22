// The login and create-account pop-up. Every page gets it through initSite() in site.js.

import { SITE_NAME, PASSWORD_NOTICE, PASSWORD_NOTICE_IMAGE } from './config.js';
import { accountsLive, currentUser, checkSession, register, login, logout } from './api.js';

const $ = (id) => document.getElementById(id);
const ROOT = new URL('../', import.meta.url).href;

const POPUP = `
<dialog id="accountDialog" class="account" aria-labelledby="accTitle">
  <div id="accForm" class="acc-form">
    <div class="notice" id="accNotice" hidden>
      <img id="accNoticeImg" alt="Byte the robot and Dan the Frog hiding their passwords from each other" width="1200" height="625">
      <p id="accNoticeText"></p>
    </div>
    <div class="acc-main">
      <h2 id="accTitle">Log in</h2>
      <form id="accFormEl" novalidate>
        <label class="field">Username
          <input id="accUser" name="username" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20" required>
        </label>
        <label class="field">Password
          <input id="accPass" name="password" type="password" autocomplete="current-password" maxlength="128" required>
        </label>
        <p class="small" id="accNote"></p>
        <p class="form-error" id="accError" role="alert"></p>
        <div class="dialog-actions">
          <button class="btn btn--red" id="accSubmit" type="submit">Log in</button>
          <button class="btn" id="accCancel" type="button">Cancel</button>
        </div>
      </form>
      <p class="acc-switch"><span id="accSwitchText"></span> <button class="link" id="accSwitch" type="button"></button></p>
    </div>
  </div>

  <div id="accSaved" class="acc-main" hidden>
    <h2>Account created</h2>
    <p>Want a text file of your login to keep somewhere safe? There is no email on file, so if the password is lost we cannot recover your account.</p>
    <div class="dialog-actions">
      <button class="btn btn--red" id="accDownload" type="button">Download login file</button>
      <button class="btn" id="accSkip" type="button">No thanks</button>
    </div>
  </div>

  <div id="accOff" class="acc-main" hidden>
    <h2>Log in</h2>
    <p>Accounts are not switched on yet. Everything here is free to play without one.</p>
    <div class="dialog-actions">
      <button class="btn" id="accOffClose" type="button">Close</button>
    </div>
  </div>
</dialog>`;

export function initAccount() {
  document.body.insertAdjacentHTML('beforeend', POPUP);
  $('accNoticeText').textContent = PASSWORD_NOTICE;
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
    $('who').hidden = !user;
    $('who').textContent = user ? user.username : '';
    if (user && user.role === 'admin') {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = 'Admin';
      $('who').append(' ', badge);
    }
    $('login').textContent = user ? 'Log out' : 'Log in';
  }

  function setMode(next) {
    mode = next;
    const signup = mode === 'signup';
    dialog.classList.toggle('account--signup', signup);
    $('accNotice').hidden = !signup;
    if (signup && !$('accNoticeImg').src) $('accNoticeImg').src = new URL(PASSWORD_NOTICE_IMAGE, ROOT).href;
    $('accSwitchText').textContent = signup ? 'Already have an account?' : 'New here?';
    $('accSwitch').textContent = signup ? 'Log in' : 'Create an account';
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
      `Site: ${ROOT}`,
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

  $('accSwitch').addEventListener('click', () => {
    setMode(mode === 'signup' ? 'login' : 'signup');
    userInput.focus();
  });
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
