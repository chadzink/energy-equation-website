// EmailJS Integration for Contact Form
// Note: Replace 'YOUR_PUBLIC_KEY', 'YOUR_SERVICE_ID', and 'YOUR_TEMPLATE_ID' with your actual EmailJS credentials

(function() {
  // Initialize EmailJS with your public key
  emailjs.init('YOUR_PUBLIC_KEY'); // Replace with your EmailJS public key

  // Get form elements
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const formStatus = document.getElementById('form-status');

  if (!contactForm) return;

  // Handle form submission
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    // Disable submit button and show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<svg class="animate-spin h-5 w-5 mx-auto" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>';

    // Prepare form data
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value || 'Not provided',
      project_type: document.getElementById('project-type').value || 'Not specified',
      message: document.getElementById('message').value
    };

    // Send email using EmailJS
    emailjs.send(
      'YOUR_SERVICE_ID',    // Replace with your EmailJS service ID
      'YOUR_TEMPLATE_ID',   // Replace with your EmailJS template ID
      formData
    )
    .then(function(response) {
      // Success
      showMessage('success', 'Thank you for your message! We\'ll get back to you soon.');
      contactForm.reset();
    }, function(error) {
      // Error
      console.error('EmailJS Error:', error);
      showMessage('error', 'Oops! Something went wrong. Please try again or email us directly at energyequationllc@gmail.com');
    })
    .finally(function() {
      // Re-enable submit button
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send Message';
    });
  });

  // Show status message
  function showMessage(type, message) {
    formStatus.classList.remove('hidden');
    
    if (type === 'success') {
      formStatus.className = 'p-4 rounded-lg bg-green-100 border border-green-400 text-green-700';
      formStatus.innerHTML = `
        <div class="flex items-start">
          <svg class="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
          </svg>
          <span>${message}</span>
        </div>
      `;
    } else {
      formStatus.className = 'p-4 rounded-lg bg-red-100 border border-red-400 text-red-700';
      formStatus.innerHTML = `
        <div class="flex items-start">
          <svg class="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
          </svg>
          <span>${message}</span>
        </div>
      `;
    }

    // Auto-hide message after 5 seconds
    setTimeout(() => {
      formStatus.classList.add('hidden');
    }, 5000);
  }

  // Form validation feedback
  const requiredFields = contactForm.querySelectorAll('[required]');
  requiredFields.forEach(field => {
    field.addEventListener('blur', function() {
      if (!this.value.trim()) {
        this.classList.add('border-red-500');
      } else {
        this.classList.remove('border-red-500');
      }
    });

    field.addEventListener('input', function() {
      if (this.value.trim()) {
        this.classList.remove('border-red-500');
      }
    });
  });

  // Email validation
  const emailField = document.getElementById('email');
  if (emailField) {
    emailField.addEventListener('blur', function() {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (this.value && !emailRegex.test(this.value)) {
        this.classList.add('border-red-500');
        showMessage('error', 'Please enter a valid email address.');
      } else {
        this.classList.remove('border-red-500');
      }
    });
  }
})();
