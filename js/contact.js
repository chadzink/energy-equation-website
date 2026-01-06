// Contact Form with EmailJS
// To use this form:
// 1. Sign up at https://www.emailjs.com/
// 2. Create an email service
// 3. Create an email template
// 4. Replace the credentials below with your own

(function() {
  // Initialize EmailJS with your public key
  // Replace 'YOUR_PUBLIC_KEY' with your actual EmailJS public key
  emailjs.init('YOUR_PUBLIC_KEY');
})();

document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const submitText = document.getElementById('submitText');
  const submitSpinner = document.getElementById('submitSpinner');
  const successMessage = document.getElementById('successMessage');
  const errorMessage = document.getElementById('errorMessage');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Hide any previous messages
      successMessage.classList.add('d-none');
      errorMessage.classList.add('d-none');

      // Show loading state
      submitBtn.disabled = true;
      submitText.textContent = 'Sending...';
      submitSpinner.classList.remove('d-none');

      // Prepare form data
      const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value || 'Not provided',
        company: document.getElementById('company').value || 'Not provided',
        projectType: document.getElementById('projectType').value || 'Not specified',
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
      };

      // Send email using EmailJS
      // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual IDs
      emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
        .then(function(response) {
          console.log('SUCCESS!', response.status, response.text);
          
          // Show success message
          successMessage.classList.remove('d-none');
          
          // Reset form
          contactForm.reset();
          
          // Scroll to success message
          successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          
          // Reset button state
          submitBtn.disabled = false;
          submitText.textContent = 'Send Message';
          submitSpinner.classList.add('d-none');
        }, function(error) {
          console.log('FAILED...', error);
          
          // Show error message
          errorMessage.classList.remove('d-none');
          
          // Scroll to error message
          errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          
          // Reset button state
          submitBtn.disabled = false;
          submitText.textContent = 'Send Message';
          submitSpinner.classList.add('d-none');
        });
    });
  }
});
