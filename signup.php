<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Create Account | College Idea</title>
  <meta name="description" content="Create your College Idea student account to compare campuses, check cut-offs, and get verified answers." />
  <link rel="icon" type="image/png" href="./images/favicon.png" />
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="signup" class="ub-auth-standalone-body">

  <main class="ub-auth-standalone">
    <div class="ub-auth2-card">
      <!-- Left Dark Crimson Bars Panel -->
      <aside class="ub-auth2-left" aria-label="College Idea Highlights">
        <div class="ub-auth2-left-copy">
          <h2 class="ub-auth2-left-title">Begin your academic journey with verified insights.</h2>
          <p class="ub-auth2-left-desc">
            Create your free student profile to save college shortlists, compare fee structures, and receive 1-on-1 counselor support.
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

      <!-- Right White Create Account Form Panel -->
      <section class="ub-auth2-right" aria-labelledby="ubSignupTitle">
        <div class="ub-auth2-head">
          <h1 class="ub-auth2-title" id="ubSignupTitle">Create Account</h1>
          <p class="ub-auth2-subtitle">Register your student profile for personalized college discovery</p>
        </div>

        <form id="ubSignupForm" class="ub-auth2-form" novalidate>
          <div class="ub-auth2-field">
            <label class="ub-auth2-label" for="ubSignupName">Full name</label>
            <input
              class="ub-auth2-input"
              id="ubSignupName"
              name="name"
              type="text"
              autocomplete="name"
              placeholder="e.g. Priya Sharma"
              required
            />
          </div>

          <div class="ub-auth2-field">
            <label class="ub-auth2-label" for="ubSignupEmail">Your email</label>
            <input
              class="ub-auth2-input"
              id="ubSignupEmail"
              name="email"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div class="ub-auth2-two-col">
            <div class="ub-auth2-field">
              <label class="ub-auth2-label" for="ubSignupPassword">Password</label>
              <input
                class="ub-auth2-input"
                id="ubSignupPassword"
                name="password"
                type="password"
                autocomplete="new-password"
                placeholder="Min 6 characters"
                minlength="6"
                required
              />
            </div>

            <div class="ub-auth2-field">
              <label class="ub-auth2-label" for="ubSignupConfirm">Confirm password</label>
              <input
                class="ub-auth2-input"
                id="ubSignupConfirm"
                name="confirm"
                type="password"
                autocomplete="new-password"
                placeholder="Repeat password"
                minlength="6"
                required
              />
            </div>
          </div>

          <button type="submit" class="ub-auth2-submit">Create account</button>

          <div id="ubSignupStatus" class="ub-auth-status hidden" role="status"></div>
        </form>

        <p class="ub-auth2-switch">
          Already have an account? <a href="./login.php">Sign in to account</a>
        </p>
      </section>
    </div>
  </main>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const signupForm = document.getElementById('ubSignupForm');
      const signupStatus = document.getElementById('ubSignupStatus');
      if (signupForm && signupStatus) {
        signupForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = (document.getElementById('ubSignupName')?.value || '').trim();
          const email = (document.getElementById('ubSignupEmail')?.value || '').trim();
          const pass = document.getElementById('ubSignupPassword')?.value || '';
          const confirm = document.getElementById('ubSignupConfirm')?.value || '';

          if (!name || !email.includes('@') || pass.length < 6) {
            signupStatus.textContent = 'Please enter your name, a valid email, and a password of at least 6 characters.';
            signupStatus.classList.remove('hidden', 'is-success');
            signupStatus.classList.add('is-error');
            return;
          }
          if (pass !== confirm) {
            signupStatus.textContent = 'Passwords do not match. Please re-enter to confirm.';
            signupStatus.classList.remove('hidden', 'is-success');
            signupStatus.classList.add('is-error');
            return;
          }

          signupStatus.textContent = `Account created for ${name}! Welcome to College Idea.`;
          signupStatus.classList.remove('hidden', 'is-error');
          signupStatus.classList.add('is-success');
          signupForm.reset();
        });
      }
    });
  </script>
</body>
</html>
