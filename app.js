/* ============================================
   PortfolioNG — Global JavaScript
   Handles: Nav, scroll effects, forms, toasts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- NAVIGATION ---
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const navbar = document.getElementById('navbar');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // Nav scroll effect
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // --- SCROLL REVEAL ANIMATIONS ---
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // --- Add reveal class to animatable elements ---
  const animatableSelectors = [
    '.feature-card',
    '.analytics-content',
    '.analytics-chart-card',
    '.pricing-card',
    '.pricing-card-wrapper',
    '.cta-card',
    '.section-header',
    '.social-proof .proof-content'
  ];

  animatableSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      if (i <= 3) el.classList.add(`reveal-delay-${i}`);
    });
  });

  // Re-observe after adding classes
  const allReveal = document.querySelectorAll('.reveal');
  if (allReveal.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    allReveal.forEach(el => observer.observe(el));
  }

  // --- TOAST SYSTEM ---
  window.showToast = function(message, type = 'success', duration = 3000) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.className = `toast ${type}`;
    
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
    }, duration);
  };

  // --- NEWSLETTER FORM ---
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput && emailInput.value) {
        showToast('🎉 Welcome aboard! Check your inbox for weekly tips.', 'success');
        emailInput.value = '';
      }
    });
  }

  // --- AUTH FORM HANDLING ---
  // Password visibility toggle
  document.querySelectorAll('.password-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.parentElement.querySelector('input');
      const icon = btn.querySelector('.material-symbols-outlined');
      if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = 'visibility_off';
      } else {
        input.type = 'password';
        icon.textContent = 'visibility';
      }
    });
  });

  // Auth form submission (mock)
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = loginForm.querySelector('.auth-submit-btn');
      const originalContent = btn.innerHTML;
      btn.innerHTML = '<span class="material-symbols-outlined">sync</span>';
      btn.disabled = true;
      btn.style.opacity = '0.7';

      setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.disabled = false;
        btn.style.opacity = '1';
        showToast('✅ Login successful! Redirecting...', 'success');
      }, 1500);
    });
  }

  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const termsCheckbox = document.getElementById('terms');
      if (termsCheckbox && !termsCheckbox.checked) {
        showToast('Please agree to the Terms of Service and Privacy Policy.', 'error');
        return;
      }
      const btn = signupForm.querySelector('.auth-submit-btn');
      const originalContent = btn.innerHTML;
      btn.innerHTML = '<span class="material-symbols-outlined">sync</span>';
      btn.disabled = true;
      btn.style.opacity = '0.7';

      setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.disabled = false;
        btn.style.opacity = '1';
        showToast('🎉 Account created! Welcome to PortfolioNG.', 'success');
      }, 1500);
    });
  }

  // Focus label color change for auth pages
  document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('focus', () => {
      const label = input.closest('.form-group')?.querySelector('.form-label');
      if (label) label.style.color = 'var(--primary)';
    });
    input.addEventListener('blur', () => {
      const label = input.closest('.form-group')?.querySelector('.form-label');
      if (label) label.style.color = '';
    });
  });

  // --- HERO USERNAME INPUT ---
  const usernameInput = document.getElementById('usernameInput');
  if (usernameInput) {
    usernameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (usernameInput.value.trim()) {
          showToast(`🔗 portfoliong.com/${usernameInput.value.trim()} is available! Sign up to claim it.`, 'success', 4000);
        }
      }
    });
  }

  // --- SMOOTH SCROLL FOR ANCHOR LINKS ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = navbar ? navbar.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

});
