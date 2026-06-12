/**
 * Portfolio Website JavaScript
 * Form validation, animations, and accessibility features
 */

// ==================== Mobile Menu Toggle ====================

document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      nav.classList.toggle('active');
      const isExpanded = nav.classList.contains('active');
      menuToggle.setAttribute('aria-expanded', isExpanded);
    });
  }
  
  // ==================== Active Navigation Link ====================
  
  const currentPage = window.location.pathname;
  const navLinks = document.querySelectorAll('nav a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (
      (currentPage === '/' && href === '/') ||
      (currentPage !== '/' && href !== '/' && currentPage.includes(href))
    ) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
  
  // ==================== Smooth Scroll for Hash Links ====================
  
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        target.focus();
      }
    });
  });
  
  // ==================== Skill Bar Animation ====================
  
  const skillBars = document.querySelectorAll('.skill-progress');
  
  const animateSkills = () => {
    skillBars.forEach(bar => {
      const percentage = bar.getAttribute('data-percentage');
      if (percentage) {
        bar.style.width = percentage + '%';
      }
    });
  };
  
  // Intersection Observer for skill animation
  if (skillBars.length > 0) {
    const skillSection = document.querySelector('.skills-container');
    if (skillSection) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateSkills();
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      
      observer.observe(skillSection);
    }
  }
  
  // ==================== Lazy Loading Images ====================
  
  const images = document.querySelectorAll('img[loading="lazy"]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });
    
    images.forEach(img => imageObserver.observe(img));
  } else {
    // Fallback for browsers that don't support IntersectionObserver
    images.forEach(img => {
      img.src = img.dataset.src || img.src;
    });
  }
});

// ==================== Contact Form Validation & Submission ====================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Clear previous messages
    clearMessages();
    
    // Get form data
    const formData = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      subject: document.getElementById('subject').value.trim(),
      message: document.getElementById('message').value.trim()
    };
    
    // Frontend validation
    let isValid = true;
    
    // Name validation
    if (formData.name.length < 2 || formData.name.length > 100) {
      showError('name', 'Name must be between 2 and 100 characters');
      isValid = false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      showError('email', 'Please enter a valid email address');
      isValid = false;
    }
    
    // Subject validation
    if (formData.subject.length < 5 || formData.subject.length > 200) {
      showError('subject', 'Subject must be between 5 and 200 characters');
      isValid = false;
    }
    
    // Message validation
    if (formData.message.length < 10 || formData.message.length > 1000) {
      showError('message', 'Message must be between 10 and 1000 characters');
      isValid = false;
    }
    
    if (!isValid) {
      return;
    }
    
    // Show loading spinner
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    try {
      // Submit to backend API
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        // Show success message
        showSuccessMessage(result.message);
        
        // Reset form
        contactForm.reset();
        
        // Announce to screen readers
        announceToScreenReader('Form submitted successfully');
      } else {
        // Show error message
        const errorMsg = result.message || 'Failed to send message. Please try again.';
        showErrorAlert(errorMsg);
        
        // Display individual field errors if available
        if (result.errors) {
          result.errors.forEach(error => {
            showError(error.param || error.path, error.msg);
          });
        }
      }
    } catch (error) {
      console.error('Form submission error:', error);
      showErrorAlert('Network error. Please check your connection and try again.');
    } finally {
      // Reset button
      submitButton.textContent = originalButtonText;
      submitButton.disabled = false;
    }
  });
  
  // Real-time validation on blur
  const formInputs = contactForm.querySelectorAll('input, textarea');
  formInputs.forEach(input => {
    input.addEventListener('blur', function() {
      validateField(this);
    });
    
    // Clear error on input
    input.addEventListener('input', function() {
      clearFieldError(this.id);
    });
  });
}

// ==================== Validation Helper Functions ====================

function validateField(field) {
  const value = field.value.trim();
  const fieldName = field.id;
  
  switch(fieldName) {
    case 'name':
      if (value.length < 2 || value.length > 100) {
        showError(fieldName, 'Name must be between 2 and 100 characters');
        return false;
      }
      break;
      
    case 'email':
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        showError(fieldName, 'Please enter a valid email address');
        return false;
      }
      break;
      
    case 'subject':
      if (value.length < 5 || value.length > 200) {
        showError(fieldName, 'Subject must be between 5 and 200 characters');
        return false;
      }
      break;
      
    case 'message':
      if (value.length < 10 || value.length > 1000) {
        showError(fieldName, 'Message must be between 10 and 1000 characters');
        return false;
      }
      break;
  }
  
  clearFieldError(fieldName);
  return true;
}

function showError(fieldName, message) {
  const field = document.getElementById(fieldName);
  const errorElement = document.getElementById(`${fieldName}-error`);
  
  if (field && errorElement) {
    field.setAttribute('aria-invalid', 'true');
    field.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
  }
}

function clearFieldError(fieldName) {
  const field = document.getElementById(fieldName);
  const errorElement = document.getElementById(`${fieldName}-error`);
  
  if (field && errorElement) {
    field.setAttribute('aria-invalid', 'false');
    field.classList.remove('error');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
  }
}

function clearMessages() {
  // Clear field errors
  const errorElements = document.querySelectorAll('.error-message');
  errorElements.forEach(el => {
    el.classList.remove('show');
    el.textContent = '';
  });
  
  // Clear form inputs error state
  const inputs = document.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.setAttribute('aria-invalid', 'false');
    input.classList.remove('error');
  });
  
  // Hide success/error alerts
  const successMessage = document.querySelector('.success-message');
  const errorAlert = document.querySelector('.error-alert');
  
  if (successMessage) successMessage.classList.remove('show');
  if (errorAlert) errorAlert.classList.remove('show');
}

function showSuccessMessage(message) {
  const successElement = document.querySelector('.success-message');
  if (successElement) {
    successElement.textContent = message;
    successElement.classList.add('show');
    successElement.setAttribute('role', 'status');
    successElement.setAttribute('aria-live', 'polite');
    
    // Scroll to message
    successElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
      successElement.classList.remove('show');
    }, 5000);
  }
}

function showErrorAlert(message) {
  const errorElement = document.querySelector('.error-alert');
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
    errorElement.setAttribute('role', 'alert');
    errorElement.setAttribute('aria-live', 'assertive');
    
    // Scroll to message
    errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function announceToScreenReader(message) {
  const announcement = document.createElement('div');
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-live', 'polite');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  document.body.appendChild(announcement);
  
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
}

// ==================== Keyboard Navigation Enhancement ====================

// Trap focus in modal if needed
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
  );
  
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];
  
  element.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  });
}

// ==================== Performance Monitoring ====================

// Log performance metrics (optional)
if ('performance' in window) {
  window.addEventListener('load', () => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`Page load time: ${pageLoadTime}ms`);
  });
}

// ==================== Service Worker Registration (Optional) ====================

if ('serviceWorker' in navigator) {
  // Uncomment to enable service worker for offline support
  // navigator.serviceWorker.register('/sw.js')
  //   .then(reg => console.log('Service Worker registered'))
  //   .catch(err => console.log('Service Worker registration failed'));
}
