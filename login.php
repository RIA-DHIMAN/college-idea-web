<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sign In | College Idea</title>
  <meta name="description" content="Sign in to College Idea to explore colleges, ask questions, and read verified student insights." />
  <link rel="icon" type="image/png" href="./images/favicon.png" />
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="login" class="ub-auth-standalone-body">

  <main class="ub-auth-standalone">
    <div class="ub-auth2-card">
      <!-- Left Dark Crimson Bars Panel -->
      <aside class="ub-auth2-left" aria-label="College Idea Highlights">
        <div class="ub-auth2-left-copy">
          <h2 class="ub-auth2-left-title">Find the right college, ask real students, decide with confidence.</h2>
          <p class="ub-auth2-left-desc">
            Compare campuses, explore honest placement &amp; hostel reviews, and get verified answers before you apply.
          </p>
        </div>

        <div class="ub-auth2-bars" aria-hidden="true">
          <span class="ub-auth2-bar is-b1"></span>
          <span class="ub-auth2-bar is-b2"></span>
          <span class="ub-auth2-bar is-b3"></span>
          <span class="ub-auth2-bar is-b4"></span>
          <span class="ub-auth2-bar is-b5"></span>
        </div>
      </aside>

      <!-- Right White Sign-In Form Panel -->
      <section class="ub-auth2-right" aria-labelledby="ubLoginTitle">
        <div class="ub-auth2-head">
          <h1 class="ub-auth2-title" id="ubLoginTitle">Welcome Back</h1>
          <p class="ub-auth2-subtitle">Sign in to explore colleges, ask questions &amp; read real student insights</p>
        </div>

        <form id="ubLoginForm" class="ub-auth2-form" novalidate>
          <div class="ub-auth2-field">
            <label class="ub-auth2-label" for="ubLoginEmail">Your email</label>
            <input
              class="ub-auth2-input"
              id="ubLoginEmail"
              name="email"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div class="ub-auth2-field">
            <div class="ub-auth2-label-row">
              <label class="ub-auth2-label" for="ubLoginPassword">Your password</label>
              <button type="button" class="ub-auth2-forgot-link" id="ubForgotPassBtn">Forgot password?</button>
            </div>
            <input
              class="ub-auth2-input"
              id="ubLoginPassword"
              name="password"
              type="password"
              autocomplete="current-password"
              placeholder="••••••••••••"
              minlength="6"
              required
            />
          </div>

          <div class="ub-auth-forgot-box hidden" id="ubForgotPassBox" role="region" aria-label="Password reset">
            <label class="ub-auth2-label" for="ubForgotEmail">Reset link email</label>
            <div class="ub-auth-forgot-row">
              <input class="ub-auth2-input" id="ubForgotEmail" type="email" placeholder="Enter your registered email" />
              <button type="button" class="ub-auth-forgot-send" id="ubForgotSendBtn">Send Link</button>
            </div>
            <p class="ub-auth-inline-note hidden" id="ubForgotMsg"></p>
          </div>

          <button type="submit" class="ub-auth2-submit">Sign in to account</button>

          <div id="ubLoginStatus" class="ub-auth-status hidden" role="status"></div>
        </form>

        <p class="ub-auth2-switch">
          New to College Idea? <a href="./signup.php">Create an account</a>
        </p>
      </section>
    </div>
  </main>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const forgotBtn = document.getElementById('ubForgotPassBtn');
      const forgotBox = document.getElementById('ubForgotPassBox');
      const forgotSend = document.getElementById('ubForgotSendBtn');
      const forgotEmail = document.getElementById('ubForgotEmail');
      const forgotMsg = document.getElementById('ubForgotMsg');

      if (forgotBtn && forgotBox) {
        forgotBtn.addEventListener('click', () => {
          forgotBox.classList.toggle('hidden');
          if (!forgotBox.classList.contains('hidden') && forgotEmail) {
            forgotEmail.focus();
          }
        });
      }

      if (forgotSend && forgotEmail && forgotMsg) {
        forgotSend.addEventListener('click', () => {
          const val = forgotEmail.value.trim();
          if (!val || !val.includes('@')) {
            forgotMsg.textContent = 'Please enter a valid email address.';
            forgotMsg.classList.remove('hidden');
            return;
          }
          forgotMsg.textContent = `Password reset instructions prepared for ${val}.`;
          forgotMsg.classList.remove('hidden');
        });
      }

      const loginForm = document.getElementById('ubLoginForm');
      const loginStatus = document.getElementById('ubLoginStatus');
      if (loginForm && loginStatus) {
        loginForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const emailVal = (document.getElementById('ubLoginEmail')?.value || '').trim();
          const passVal = document.getElementById('ubLoginPassword')?.value || '';
          if (!emailVal.includes('@') || passVal.length < 6) {
            loginStatus.textContent = 'Please enter a valid email and a password of at least 6 characters.';
            loginStatus.classList.remove('hidden', 'is-success');
            loginStatus.classList.add('is-error');
            return;
          }
          loginStatus.textContent = `Signed in as ${emailVal}. Redirecting to your college discovery feed...`;
          loginStatus.classList.remove('hidden', 'is-error');
          loginStatus.classList.add('is-success');
        });
      }
    });
  </script>
</body>
</html>
