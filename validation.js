document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('consultation-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const mobile = document.getElementById('mobile');
            
            // Clear previous error messages
            document.querySelectorAll('.error-msg').forEach(el => el.remove());
            document.querySelectorAll('.invalid').forEach(el => el.style.borderColor = '');

            const showError = (input, message) => {
                isValid = false;
                input.style.borderColor = '#ef4444';
                const error = document.createElement('div');
                error.className = 'error-msg';
                error.style.color = '#ef4444';
                error.style.fontSize = '0.85rem';
                error.style.marginTop = '4px';
                error.innerText = message;
                input.parentElement.appendChild(error);
            };

            if (name.value.trim() === '') {
                showError(name, 'Full name is required.');
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.value.trim() === '' || !emailRegex.test(email.value)) {
                showError(email, 'Please enter a valid email address.');
            }

            const phoneRegex = /^\d{10}$/;
            if (mobile.value.trim() === '' || !phoneRegex.test(mobile.value)) {
                showError(mobile, 'Please enter a valid 10-digit mobile number.');
            }

            if (isValid) {
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
                btn.disabled = true;

                // Simulate API call
                setTimeout(() => {
                    const successMsg = document.createElement('div');
                    successMsg.style.cssText = 'background:#10b981; color:#fff; padding:16px; border-radius:8px; margin-top:20px; text-align:center; font-weight:500;';
                    successMsg.innerText = 'Thank you! Your consultation request has been received securely.';
                    
                    form.appendChild(successMsg);
                    form.reset();
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    
                    setTimeout(() => successMsg.remove(), 5000);
                }, 1500);
            }
        });
    }
});