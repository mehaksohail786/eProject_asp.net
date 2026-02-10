    // Dashboard interactions
    document.addEventListener('DOMContentLoaded', function() {
        // Action buttons click handlers
        const actionButtons = document.querySelectorAll('.action-btn');
        actionButtons.forEach(button => {
            button.addEventListener('click', function() {
                const cardTitle = this.closest('.action-card').querySelector('h5').textContent;
                
                // Show loading effect
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i>Loading...';
                this.disabled = true;
                
                // Simulate navigation delay
                setTimeout(() => {
                    alert(`Redirecting to ${cardTitle} service...`);
                    this.innerHTML = originalText;
                    this.disabled = false;
                    
                    // In real implementation:
                    // window.location.href = getServiceUrl(cardTitle);
                }, 1000);
            });
        });
        
        // Logout confirmation
        const logoutBtn = document.querySelector('.btn-logout');
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (confirm('Are you sure you want to logout?')) {
                // Show loading
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i>Logging out...';
                
                // Simulate logout process
                setTimeout(() => {
                    alert('Logged out successfully!');
                    window.location.href = 'login.html';
                }, 1500);
            }
        });
        
        // Animate stats on scroll
        const observerOptions = {
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        // Observe all stat cards
        document.querySelectorAll('.stat-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
        
        // Update current time in welcome message
        const hours = new Date().getHours();
        let greeting = 'Welcome';
        
        if (hours < 12) greeting = 'Good Morning';
        else if (hours < 18) greeting = 'Good Afternoon';
        else greeting = 'Good Evening';
        
        // Update greeting in welcome banner
        const welcomeTitle = document.querySelector('.welcome-banner h1');
        welcomeTitle.textContent = `${greeting}, John!`;
    });