/* =============================================
   WanderVista Travel Agency — script.js
   ============================================= */

// ─────────────────────────────────────────
// 1. NAVBAR — mobile toggle
// ─────────────────────────────────────────
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('open');
}

// Close nav when a link is clicked (mobile)
document.addEventListener('DOMContentLoaded', function () {
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('.nav-links').classList.remove('open');
    });
  });

  // Navbar scroll effect
  window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 60) {
      navbar.style.background = 'rgba(22, 33, 62, 1)';
    } else {
      navbar.style.background = 'rgba(22, 33, 62, 0.95)';
    }
  });

  // Animate elements on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.feature-card, .dest-card, .pkg-card, .testi-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});

// ─────────────────────────────────────────
// 2. DESTINATION CLICK ALERT
// ─────────────────────────────────────────
function showDestAlert(destination) {
  const confirmed = confirm(
    `🌍 Interested in: ${destination}\n\nWould you like to view our packages for this destination?`
  );
  if (confirmed) {
    window.location.href = 'packages.html';
  }
}

// ─────────────────────────────────────────
// 3. PACKAGE BOOKING BUTTON
// ─────────────────────────────────────────
function bookPackage(packageName) {
  alert(`✈️ Great choice!\n\nYou've selected: "${packageName}"\n\nRedirecting you to our booking form. Fill in your details and our travel expert will contact you within 24 hours!`);
  window.location.href = 'contact.html';
}

// ─────────────────────────────────────────
// 4. TERMS & CONDITIONS
// ─────────────────────────────────────────
function showTerms() {
  alert(
    "📋 TERMS & CONDITIONS — WanderVista Travel Agency\n\n" +
    "1. Bookings are subject to availability.\n" +
    "2. A 25% deposit is required to confirm your booking.\n" +
    "3. Free cancellation available up to 15 days before travel.\n" +
    "4. Travel insurance is recommended for all trips.\n" +
    "5. WanderVista is not liable for force majeure events.\n" +
    "6. Passport validity of at least 6 months is required.\n\n" +
    "For full T&Cs, contact us at info@wandervista.com"
  );
}

// ─────────────────────────────────────────
// 5. BOOKING FORM VALIDATION
// ─────────────────────────────────────────
function validateForm(event) {
  event.preventDefault();

  // Clear previous errors
  const errorFields = document.querySelectorAll('.err');
  errorFields.forEach(el => { el.textContent = ''; });

  let isValid = true;

  // --- Full Name ---
  const fullName = document.getElementById('fullName');
  if (!fullName || fullName.value.trim().length < 2) {
    document.getElementById('nameErr').textContent = '⚠ Please enter your full name (min 2 characters).';
    isValid = false;
  }

  // --- Email ---
  const email = document.getElementById('email');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email.value.trim())) {
    document.getElementById('emailErr').textContent = '⚠ Please enter a valid email address.';
    isValid = false;
  }

  // --- Phone ---
  const phone = document.getElementById('phone');
  const phoneDigits = phone ? phone.value.replace(/\D/g, '') : '';
  if (phoneDigits.length < 10) {
    document.getElementById('phoneErr').textContent = '⚠ Please enter a valid 10-digit phone number.';
    isValid = false;
  }

  // --- Travellers ---
  const travellers = document.getElementById('travellers');
  if (!travellers || travellers.value === '' || parseInt(travellers.value) < 1) {
    document.getElementById('travErr').textContent = '⚠ Please enter the number of travellers (min 1).';
    isValid = false;
  }

  // --- Travel Date ---
  const travelDate = document.getElementById('travelDate');
  const today = new Date().toISOString().split('T')[0];
  if (!travelDate || travelDate.value === '') {
    document.getElementById('dateErr').textContent = '⚠ Please select a travel date.';
    isValid = false;
  } else if (travelDate.value < today) {
    document.getElementById('dateErr').textContent = '⚠ Travel date cannot be in the past.';
    isValid = false;
  }

  // --- Agreement Checkbox ---
  const agree = document.getElementById('agree');
  if (!agree || !agree.checked) {
    document.getElementById('agreeErr').textContent = '⚠ You must agree to the Terms & Conditions.';
    isValid = false;
  }

  // --- If all valid, show success ---
  if (isValid) {
    const name = fullName.value.trim().split(' ')[0];
    alert(
      `🎉 Thank You, ${name}!\n\n` +
      "Your booking enquiry has been submitted successfully.\n\n" +
      "✅ Booking Reference: WV-" + Math.floor(100000 + Math.random() * 900000) + "\n\n" +
      "Our travel expert will contact you within 24 hours.\n" +
      "Check your email for confirmation.\n\n" +
      "Happy Travels! ✈️🌍"
    );

    // Reset the form
    document.getElementById('bookingForm').reset();
    return false;
  }

  return false;
}
