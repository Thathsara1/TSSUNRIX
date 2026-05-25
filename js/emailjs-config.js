// ============================================
// EMAILJS CONFIGURATION FOR TSSUNRIX
// Replace these with your actual EmailJS credentials
// ============================================

// Initialize EmailJS with your Public Key
(function() {
    // REPLACE THESE WITH YOUR ACTUAL CREDENTIALS:
    const PUBLIC_KEY = '8xizMl1KezpSUIn37';  // Get from EmailJS Account → API Keys
    const SERVICE_ID = 'service_a8uwhhb';  // Get from EmailJS Email Services
    const TEMPLATE_ID = 'template_7n4t2ue'; // Get from EmailJS Email Templates
    
    // Initialize EmailJS
    emailjs.init(PUBLIC_KEY);
    
    // Get the contact form
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Change button state to loading
            const originalButtonText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value;
            
            // Prepare template parameters
            const templateParams = {
                name: name,
                email: email,
                phone: phone || 'Not provided',
                service: service,
                message: message,
                to_email: 'tssunrix.power@gmail.com', // Your email address
                reply_to: email
            };
            
            // Send email using EmailJS
            emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
                .then(function(response) {
                    console.log('SUCCESS!', response.status, response.text);
                    
                    // Show success message
                    formStatus.innerHTML = `
                        <div class="cyber-alert alert-success">
                            <i class="fas fa-check-circle"></i> 
                            Transmission successful! Secure link established, we will respond within 24 hours.
                        </div>
                    `;
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Reset button
                    submitBtn.innerHTML = originalButtonText;
                    submitBtn.disabled = false;
                    
                    // Scroll to success message
                    formStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    // Remove success message after 10 seconds
                    setTimeout(() => {
                        const alert = document.querySelector('.cyber-alert');
                        if (alert) {
                            alert.style.opacity = '0';
                            setTimeout(() => {
                                if (alert && alert.remove) {
                                    alert.remove();
                                }
                            }, 300);
                        }
                    }, 10000);
                })
                .catch(function(error) {
                    console.log('FAILED...', error);
                    
                    // Show error message
                    formStatus.innerHTML = `
                        <div class="cyber-alert alert-error">
                            <i class="fas fa-exclamation-triangle"></i> 
                            Transmission failed: ${error.text || 'Please verify your connection fields and retry.'}
                        </div>
                    `;
                    
                    // Reset button
                    submitBtn.innerHTML = originalButtonText;
                    submitBtn.disabled = false;
                    
                    // Scroll to error message
                    formStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    // Remove error message after 8 seconds
                    setTimeout(() => {
                        const alert = document.querySelector('.cyber-alert');
                        if (alert && alert.classList.contains('alert-error')) {
                            alert.style.opacity = '0';
                            setTimeout(() => {
                                if (alert && alert.remove) {
                                    alert.remove();
                                }
                            }, 300);
                        }
                    }, 8000);
                });
        });
    }
})();