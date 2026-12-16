<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Contact Us | College Idea</title>
  <meta name="description" content="Contact College Idea for university and program guidance, admissions questions, and student support." />
  <link rel="icon" type="image/png" href="./images/favicon.png" />
  <?php require __DIR__ . '/components/head-assets.php'; ?>
</head>
<body data-ub-page="contact">
  <?php require __DIR__ . '/components/header-mount.php'; ?>

  <main class="ub-contact-page">
    <section class="ub-detail-hero-section ub-contact-hero" aria-labelledby="ubContactTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto" style="max-width:1320px;">
        <div class="ub-detail-hero-banner ub-contact-hero-card">
          <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&amp;fit=crop&amp;w=1800&amp;q=85" alt="Students talking on campus" class="ub-detail-hero-bg" />
          <div class="ub-detail-hero-scrim" aria-hidden="true"></div>
          <div class="ub-detail-hero-copy ub-contact-hero-copy">
            <span class="ub-detail-hero-eyebrow">We’re here to help</span>
            <h1 class="ub-detail-title" id="ubContactTitle">Let’s talk about your next step.</h1>
            <p class="ub-detail-subline">Ask us about universities, programs, or admissions. Our team will help you find the right place to start.</p>
          </div>
        <nav class="ub-detail-breadcrumb ub-hero-breadcrumb" aria-label="Breadcrumb"><a href="./index.php">Home</a><span aria-hidden="true">/</span><span class="is-current">Contact Us</span></nav>
        </div>
      </div></div>
    </section>

    <section class="ub-contact-details" aria-labelledby="ubContactDetailsTitle">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto ub-contact-container">
        <div class="ub-contact-section-intro"><span class="ub-about-kicker">Get in touch</span><h2 class="ub-about-section-title" id="ubContactDetailsTitle">A real person is ready to help.</h2><p>Choose the way that works best for you, or send us a note using the enquiry form.</p></div>
        <div class="ub-contact-info-grid">
          <article class="ub-contact-info-card"><span class="ub-contact-info-label">Email Support</span><h3>Questions are welcome.</h3><p>Write to our team about programs, fees, admissions, or anything you’re comparing.</p><a href="mailto:hello@collegeidea.in">hello@collegeidea.in <span aria-hidden="true">&#8599;</span></a></article>
          <article class="ub-contact-info-card"><span class="ub-contact-info-label">Call Us</span><h3>Talk it through.</h3><p>Speak with our team for help finding a university or understanding your options.</p><a href="tel:+911800123456">+91 1800 123 456 <span aria-hidden="true">&#8599;</span></a></article>
          <article class="ub-contact-info-card"><span class="ub-contact-info-label">Working Hours</span><h3>Our support hours.</h3><p>Our student support team is available during the following hours.</p><div class="ub-contact-hours">9:00 AM – 6:00 PM <span>IST</span></div></article>
        </div>
      </div></div>
    </section>

    <section class="ub-contact-form-location" aria-label="Send an enquiry or find us">
      <div class="w-full px-4 md:px-6 xl:px-12"><div class="mx-auto ub-contact-container ub-contact-columns">
        <section class="ub-contact-form-card" aria-labelledby="ubContactFormTitle">
          <span class="ub-about-kicker">Send an enquiry</span>
          <h2 class="ub-about-section-title" id="ubContactFormTitle">What can we help you with?</h2>
          <p class="ub-contact-form-intro">Share a few details and we’ll help you understand the next steps.</p>
          <form id="ubContactEnquiryForm" class="ub-enquire-grid">
            <div class="ub-enquire-field"><label class="ub-enquire-label" for="ubContactName">Your name</label><input class="ub-enquire-input" id="ubContactName" name="name" type="text" autocomplete="name" required /></div>
            <div class="ub-enquire-field"><label class="ub-enquire-label" for="ubContactEmail">Email address</label><input class="ub-enquire-input" id="ubContactEmail" name="email" type="email" autocomplete="email" required /></div>
            <div class="ub-enquire-field"><label class="ub-enquire-label" for="ubContactPhone">Mobile number</label><input class="ub-enquire-input" id="ubContactPhone" name="phone" type="tel" autocomplete="tel" /></div>
            <div class="ub-enquire-field"><label class="ub-enquire-label" for="ubContactTopic">I’m interested in</label><select class="ub-enquire-input" id="ubContactTopic" name="topic" required><option value="" selected disabled>Select a topic</option><option>University admissions</option><option>Online programs</option><option>Campus programs</option><option>Fees and scholarships</option><option>Other question</option></select></div>
            <div class="ub-enquire-field ub-enquire-field--full"><label class="ub-enquire-label" for="ubContactMessage">Your message</label><textarea class="ub-enquire-input ub-contact-message" id="ubContactMessage" name="message" rows="4" required placeholder="Tell us what you’d like help with"></textarea></div>
            <div class="ub-enquire-field ub-enquire-field--full"><button class="ub-enquire-submit" type="submit">Prepare enquiry email <span aria-hidden="true">&#8594;</span></button><p class="ub-contact-form-note" id="ubContactFormNote" role="status">Your email app will open with your enquiry details so you can review and send them.</p></div>
          </form>
        </section>

        <section class="ub-contact-location-card" aria-labelledby="ubContactLocationTitle">
          <div class="ub-contact-location-copy"><span class="ub-about-kicker">Our location</span><h2 class="ub-about-section-title" id="ubContactLocationTitle">Delhi, India</h2><p>Connect with College Idea from Delhi or anywhere across India. We’re here to help you explore your education options.</p><a href="https://www.google.com/maps/search/?api=1&amp;query=Delhi%2C%20India" target="_blank" rel="noopener noreferrer">Open Delhi in Maps <span aria-hidden="true">&#8599;</span></a></div>
          <iframe class="ub-contact-map" title="Map showing Delhi, India" src="https://maps.google.com/maps?q=Delhi%2C%20India&amp;z=11&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </section>
      </div></div>
    </section>
  </main>

  <?php require __DIR__ . '/components/footer-mount.php'; ?>
  <script src="./components/header.js?v=10"></script>
  <script src="./components/footer.js?v=5"></script>
  <script src="./assets/js/layout-interactions.js?v=2"></script>
  <script>
    document.getElementById('ubContactEnquiryForm')?.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const values = new FormData(form);
      const body = [
        `Name: ${values.get('name')}`,
        `Email: ${values.get('email')}`,
        `Mobile: ${values.get('phone') || 'Not provided'}`,
        `Topic: ${values.get('topic')}`,
        '',
        'Message:',
        values.get('message')
      ].join('\n');
      const subject = encodeURIComponent(`College Idea enquiry: ${values.get('topic')}`);
      window.location.href = `mailto:hello@collegeidea.in?subject=${subject}&body=${encodeURIComponent(body)}`;
    });
  </script>
</body>
</html>