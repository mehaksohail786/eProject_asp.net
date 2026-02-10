        // Multi-step form navigation
        let currentStep = 1;
        const totalSteps = 3;

        function updateStepUI() {
            // Update steps visual
            document.querySelectorAll('.step').forEach(step => {
                step.classList.remove('active');
                if (parseInt(step.dataset.step) === currentStep) {
                    step.classList.add('active');
                }
            });

            // Show/hide form steps
            document.querySelectorAll('.form-step').forEach(step => {
                step.classList.remove('active');
            });
            document.getElementById(`step${currentStep}`).classList.add('active');
        }

        function nextStep() {
            if (validateStep(currentStep)) {
                if (currentStep < totalSteps) {
                    currentStep++;
                    updateStepUI();
                }
            }
        }

        function prevStep() {
            if (currentStep > 1) {
                currentStep--;
                updateStepUI();
            }
        }

        // Step validation
        function validateStep(step) {
            let isValid = true;
            
            // Clear previous errors
            document.querySelectorAll('.validation-error').forEach(el => {
                el.style.display = 'none';
            });
            document.querySelectorAll('.is-invalid').forEach(el => {
                el.classList.remove('is-invalid');
            });

            switch(step) {
                case 1:
                    const name = document.getElementById('fullName').value.trim();
                    const email = document.getElementById('email').value.trim();
                    
                    if (!name) {
                        document.getElementById('nameError').style.display = 'block';
                        document.getElementById('fullName').classList.add('is-invalid');
                        isValid = false;
                    }
                    
                    if (!email || !validateEmail(email)) {
                        document.getElementById('emailError').style.display = 'block';
                        document.getElementById('email').classList.add('is-invalid');
                        isValid = false;
                    }
                    break;
                    
                case 2:
                    const mobile = document.getElementById('mobile').value.trim();
                    if (!mobile || !validateMobile(mobile)) {
                        document.getElementById('mobileError').style.display = 'block';
                        document.getElementById('mobile').classList.add('is-invalid');
                        isValid = false;
                    }
                    break;
            }
            
            return isValid;
        }

        // Password strength checker
        function checkPasswordStrength() {
            const password = document.getElementById('password').value;
            const strengthBar = document.getElementById('passwordStrengthBar');
            const strengthText = document.getElementById('passwordStrengthText');
            
            let strength = 0;
            let color = '';
            let text = '';
            
            // Check password criteria
            if (password.length >= 8) strength++;
            if (password.length >= 12) strength++;
            if (/[A-Z]/.test(password)) strength++;
            if (/[0-9]/.test(password)) strength++;
            if (/[^A-Za-z0-9]/.test(password)) strength++;
            
            // Determine strength level
            if (strength <= 2) {
                color = '#ef4444'; // Red
                text = 'Weak';
            } else if (strength <= 3) {
                color = '#f59e0b'; // Orange
                text = 'Fair';
            } else if (strength <= 4) {
                color = '#10b981'; // Green
                text = 'Good';
            } else {
                color = '#059669'; // Dark Green
                text = 'Strong';
            }
            
            // Update UI
            const percentage = (strength / 5) * 100;
            strengthBar.style.width = `${percentage}%`;
            strengthBar.style.backgroundColor = color;
            strengthText.textContent = `Password strength: ${text}`;
            strengthText.style.color = color;
        }

        // Form submission
        document.getElementById('registerForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!validateStep(3)) return;
            
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                document.getElementById('confirmPasswordError').style.display = 'block';
                document.getElementById('confirmPassword').classList.add('is-invalid');
                return;
            }
            
            if (!document.getElementById('terms').checked) {
                document.getElementById('termsError').style.display = 'block';
                return;
            }
            
            // Show loading
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Creating Account...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Collect form data
                const formData = {
                    fullName: document.getElementById('fullName').value,
                    email: document.getElementById('email').value,
                    mobile: document.getElementById('mobile').value,
                    dob: document.getElementById('dob').value,
                    address: document.getElementById('address').value
                };
                
                // Success message
                alert(`Account created successfully!\nWelcome ${formData.fullName}`);
                
                // Reset form
                this.reset();
                currentStep = 1;
                updateStepUI();
                document.getElementById('passwordStrengthBar').style.width = '0%';
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Redirect to login (in real implementation)
                // window.location.href = 'login.html?registered=true';
            }, 2000);
        });

        // Helper functions
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        function validateMobile(mobile) {
            const re = /^[0-9]{10,15}$/;
            return re.test(mobile);
        }

        function togglePassword(fieldId) {
            const field = document.getElementById(fieldId);
            const icon = event.currentTarget.querySelector('i');
            
            if (field.type === 'password') {
                field.type = 'text';
                icon.className = 'fas fa-eye-slash';
            } else {
                field.type = 'password';
                icon.className = 'fas fa-eye';
            }
        }

        function registerWithGoogle() {
            const btn = event.currentTarget;
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Connecting...';
            btn.disabled = true;
            
            setTimeout(() => {
                // In real implementation, this would connect to Google OAuth
                alert('Google registration would be implemented here with OAuth 2.0');
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 1500);
        }

        function showTerms() {
            alert('Terms & Conditions would be displayed here');
        }

        function showPrivacy() {
            alert('Privacy Policy would be displayed here');
        }