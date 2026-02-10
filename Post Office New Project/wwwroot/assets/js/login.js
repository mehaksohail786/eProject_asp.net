        // Role selection
        function selectRole(role) {
            document.querySelectorAll('.role-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            event.currentTarget.classList.add('active');
            
            // Update form based on role
            const usernameInput = document.getElementById('username');
            const usernameIcon = usernameInput.parentElement.querySelector('.input-group-text i');
            
            switch(role) {
                case 'employee':
                    usernameInput.placeholder = "Enter employee ID";
                    usernameIcon.className = "fa-solid fa-id-card";
                    break;
                case 'admin':
                    usernameInput.placeholder = "Enter admin username";
                    usernameIcon.className = "fa-solid fa-user-shield";
                    break;
                default:
                    usernameInput.placeholder = "Enter registered email or mobile";
                    usernameIcon.className = "fa-solid fa-envelope";
            }
        }

        // Password visibility toggle
        function togglePassword() {
            const passwordInput = document.getElementById('password');
            const toggleIcon = event.currentTarget.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                toggleIcon.className = 'fa-solid fa-eye-slash';
            } else {
                passwordInput.type = 'password';
                toggleIcon.className = 'fa-solid fa-eye';
            }
        }

        // Form submission
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const role = document.querySelector('.role-btn.active').dataset.role;
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Simulate login process
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Authenticating...';
            submitBtn.disabled = true;
            
            // Simulate API call delay
            setTimeout(() => {
                alert(`Login successful! Welcome, ${role} ${username}`);
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // In real implementation, redirect to dashboard
                // window.location.href = `${role}-dashboard.html`;
            }, 1500);
        });

        // Input focus effects
        document.querySelectorAll('.form-control').forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.style.borderColor = 'var(--primary-blue)';
                this.parentElement.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.borderColor = '#e5e7eb';
                this.parentElement.style.boxShadow = 'none';
            });
        });