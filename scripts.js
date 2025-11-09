// scripts.js

// DOM ready helper
document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !expanded);
      mainNav.style.display = expanded ? '' : 'block';
    });
    // Close nav on link click (mobile)
    mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if (window.innerWidth <= 800) {
        mainNav.style.display = '';
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }));
  }

  // Year in footer(s)
  const yrs = new Date().getFullYear();
  ['year','year-2','year-3','year-4','year-5','year-6'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = yrs;
  });

  // IntersectionObserver for scroll animations
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        // Optionally unobserve for performance
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.animate').forEach(el => observer.observe(el));

  // BMI Calculator
  const bmiForm = document.getElementById('bmi-form');
  if (bmiForm) {
    bmiForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const heightInput = document.getElementById('height').value.trim();
      const weightInput = document.getElementById('weight').value.trim();
      const resultDiv = document.getElementById('bmi-result');

      // Accept height in cm or m: if value > 3 assume cm
      let height = parseFloat(heightInput.replace(',', '.'));
      const weight = parseFloat(weightInput.replace(',', '.'));
      if (!height || !weight || height <= 0 || weight <= 0) {
        resultDiv.textContent = 'Please enter valid height and weight values.';
        return;
      }
      if (height > 3) { // likely cm
        height = height / 100;
      }
      const bmi = weight / (height * height);
      const bmiRounded = Math.round(bmi * 10) / 10;

      let category = '';
      if (bmi < 18.5) category = 'Underweight';
      else if (bmi < 25) category = 'Normal';
      else if (bmi < 30) category = 'Overweight';
      else category = 'Obese';

      resultDiv.textContent = `Your BMI is ${bmiRounded} — ${category}`;
    });
  }

  // Appointment form (client-side validation + mock send)
  const appointmentForm = document.getElementById('appointment-form');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const status = document.getElementById('appointment-message');
      status.textContent = '';

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const date = document.getElementById('date').value;

      if (!name || !email || !phone || !date) {
        status.textContent = 'Please fill in all required fields.';
        return;
      }

      // In a production app you'd POST to your server here.
      // For this assignment we display confirmation and optionally send via EmailJS or a backend.
      status.textContent = 'Request submitted. We will contact you to confirm the appointment.';
      appointmentForm.reset();
    });
  }

  // Contact form — attempts to send using EmailJS (client-side) if configured,
  // otherwise falls back to mailto link.
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const status = document.getElementById('contact-status');
      status.textContent = '';

      const name = document.getElementById('c-name').value.trim();
      const email = document.getElementById('c-email').value.trim();
      const message = document.getElementById('c-message').value.trim();

      if (!name || !email || !message) {
        status.textContent = 'Please complete all fields.';
        return;
      }

      // ---- EMAIL SENDING OPTIONS ----
      // Option A (recommended for no-backend): EmailJS (https://www.emailjs.com)
      // 1. Create a free EmailJS account
      // 2. Create an email service, template and note your serviceID, templateID and userID
      // 3. Uncomment the block below and replace SERVICE_ID, TEMPLATE_ID, USER_ID

      /*
      // Example EmailJS usage:
      // <script src="https://cdn.emailjs.com/sdk/3.2.0/email.min.js"></script>
      (function(){
        emailjs.init('USER_ID'); // replace with your user id
      })();

      const templateParams = {
        from_name: name,
        from_email: email,
        message: message
      };

      emailjs.send('SERVICE_ID','TEMPLATE_ID', templateParams)
        .then(function(response) {
           status.textContent = 'Message sent. Thank you!';
           contactForm.reset();
        }, function(error) {
           status.textContent = 'There was an error sending your message. Please try again later.';
        });
      return;
      */

      // Option B (simple fallback) - open user's mail client with prefilled email:
      const mailto = `mailto:info@wellspringclinic.example?subject=${encodeURIComponent('Website message from ' + name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')')}`;
      window.location.href = mailto;
    });
  }
});
