        // Initialize Charts
        let deliveryChart, serviceChart;
        
        document.addEventListener('DOMContentLoaded', function() {
            initializeCharts();
            updateDateTime();
            setInterval(updateDateTime, 60000); // Update time every minute
        });

        function initializeCharts() {
            // Delivery Trends Chart
            const deliveryCtx = document.getElementById('deliveryChart').getContext('2d');
            deliveryChart = new Chart(deliveryCtx, {
                type: 'line',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    datasets: [{
                        label: 'Deliveries',
                        data: [120, 150, 180, 160, 200, 90, 110],
                        borderColor: '#2563eb',
                        backgroundColor: 'rgba(37, 99, 235, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                drawBorder: false
                            }
                        },
                        x: {
                            grid: {
                                display: false
                            }
                        }
                    }
                }
            });

            // Service Distribution Chart
            const serviceCtx = document.getElementById('serviceChart').getContext('2d');
            serviceChart = new Chart(serviceCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Normal Post', 'Speed Post', 'Courier', 'VPP', 'Money Order'],
                    datasets: [{
                        data: [35, 25, 20, 12, 8],
                        backgroundColor: [
                            '#2563eb',
                            '#10b981',
                            '#f59e0b',
                            '#8b5cf6',
                            '#ec4899'
                        ],
                        borderWidth: 2,
                        borderColor: '#ffffff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                padding: 20,
                                usePointStyle: true
                            }
                        }
                    }
                }
            });
        }

        // Switch between tables
        function switchTable(tableName) {
            // Update tabs
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            event.currentTarget.classList.add('active');
            
            // Show selected table
            document.getElementById('employeesTable').style.display = 'none';
            document.getElementById('chargesTable').style.display = 'none';
            document.getElementById('pendingTable').style.display = 'none';
            document.getElementById(tableName + 'Table').style.display = 'block';
        }

        // Modal functions
        function openCreateEmployee() {
            document.getElementById('createEmployeeModal').classList.add('active');
        }

        function openManageCharges() {
            document.getElementById('editChargesModal').classList.add('active');
        }

        function openProfileApprovals() {
            switchTable('pending');
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
        }

        function submitEmployeeForm() {
            const form = document.getElementById('createEmployeeForm');
            if (form.checkValidity()) {
                alert('Employee account created successfully!\nLogin credentials have been sent to the employee.');
                closeModal('createEmployeeModal');
                form.reset();
            } else {
                form.reportValidity();
            }
        }

        function generatePassword() {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$';
            let password = '';
            for (let i = 0; i < 12; i++) {
                password += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            document.getElementById('empPassword').value = password;
        }

        function updateCharges() {
            const form = document.getElementById('editChargesForm');
            if (form.checkValidity()) {
                if (confirm('Are you sure you want to update service charges? This will affect all future deliveries.')) {
                    alert('Service charges updated successfully!\nThe new rates will be effective from the specified date.');
                    closeModal('editChargesModal');
                    form.reset();
                }
            } else {
                form.reportValidity();
            }
        }

        // Employee management functions
        function editEmployee(empId) {
            alert(`Editing employee: ${empId}\nThis would open the employee edit form.`);
        }

        function resetPassword(empId) {
            if (confirm(`Reset password for employee ${empId}?\nA temporary password will be generated and emailed.`)) {
                alert(`Password reset initiated for ${empId}\nTemporary password has been emailed.`);
            }
        }

        function approveProfile(empId) {
            if (confirm(`Approve profile update for ${empId}?`)) {
                alert(`Profile approved for ${empId}\nChanges have been applied.`);
            }
        }

        // Navigation functions
        function showNotifications() {
            const notifications = [
                'New: 5 employee profile updates pending approval',
                'Alert: Courier service charges need review',
                'Info: System maintenance scheduled for Sunday',
                'Update: 3 new employees added this week',
                'Reminder: Monthly revenue report due tomorrow'
            ];
            alert('Notifications:\n\n' + notifications.join('\n'));
        }

        function openSettings() {
            alert('Opening System Settings...');
        }

        function openHelp() {
            alert('Opening Admin Help Documentation...');
        }

        function logout() {
            if (confirm('Are you sure you want to logout?')) {
                alert('Logged out successfully!');
                // In real app: window.location.href = 'login.html';
            }
        }

        // Update date and time
        function updateDateTime() {
            const now = new Date();
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            };
            const dateTime = now.toLocaleDateString('en-US', options);
            document.querySelector('.page-title p').textContent = 
                `Complete system control and management | Organization Head Access | ${dateTime}`;
        }

        // Close modals when clicking outside
        document.querySelectorAll('.modal-overlay').forEach(modal => {
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    this.classList.remove('active');
                }
            });
        });