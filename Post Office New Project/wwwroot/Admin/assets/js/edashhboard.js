        // Toggle sidebar
        function toggleSidebar() {
            const sidebar = document.getElementById('sidebar');
            const mainContent = document.getElementById('mainContent');
            const toggleBtn = document.querySelector('.toggle-sidebar i');
            const toggleText = document.querySelector('.toggle-sidebar span');
            
            sidebar.classList.toggle('collapsed');
            mainContent.classList.toggle('expanded');
            
            if (sidebar.classList.contains('collapsed')) {
                toggleBtn.className = 'fas fa-chevron-right';
                toggleText.textContent = 'Expand';
            } else {
                toggleBtn.className = 'fas fa-chevron-left';
                toggleText.textContent = 'Collapse';
            }
        }

        // Mobile sidebar toggle
        function toggleMobileSidebar() {
            const sidebar = document.getElementById('sidebar');
            sidebar.classList.toggle('active');
        }

        // Open pages based on action
        function openNewDelivery() {
            alert('Opening New Delivery Entry Form...');
            // In real app: window.location.href = 'new-delivery.html';
        }

        function openSearch() {
            alert('Opening Advanced Search...');
            // In real app: window.location.href = 'search-deliverables.html';
        }

        function openCharges() {
            alert('Opening Service Charges Calculator...');
            // In real app: window.location.href = 'service-charges.html';
        }

        // Check service charges
        function checkCharges() {
            const service = document.getElementById('serviceType').value;
            const weight = document.getElementById('weightRange').value;
            const destination = document.getElementById('destinationType').value;
            
            if (!service || !weight || !destination) {
                alert('Please select all filters to check charges');
                return;
            }
            
            // Mock charge calculation
            const charges = {
                'normal': { '0-50': 10, '51-200': 25, '201-500': 40, '501-1000': 60, '1000+': 100 },
                'speed': { '0-50': 30, '51-200': 55, '201-500': 85, '501-1000': 120, '1000+': 200 },
                'courier': { '0-50': 50, '51-200': 85, '201-500': 130, '501-1000': 180, '1000+': 300 },
                'vpp': { '0-50': 25, '51-200': 45, '201-500': 70, '501-1000': 100, '1000+': 150 },
                'money': { '0-50': 15, '51-200': 20, '201-500': 30, '501-1000': 40, '1000+': 50 }
            };
            
            const multiplier = destination === 'local' ? 1 : destination === 'national' ? 1.5 : 3;
            const baseCharge = charges[service][weight];
            const totalCharge = Math.round(baseCharge * multiplier);
            
            // Update result display
            document.getElementById('chargeService').textContent = 
                document.getElementById('serviceType').options[document.getElementById('serviceType').selectedIndex].text;
            document.getElementById('chargeWeight').textContent = weight + ' grams';
            document.getElementById('chargeDest').textContent = 
                document.getElementById('destinationType').options[document.getElementById('destinationType').selectedIndex].text;
            document.getElementById('chargeAmount').textContent = totalCharge;
            
            document.getElementById('chargeResult').style.display = 'block';
        }

        // Table row click handler
        document.querySelectorAll('.table tbody tr').forEach(row => {
            row.addEventListener('click', function(e) {
                if (!e.target.closest('.action-buttons')) {
                    const deliveryNum = this.cells[0].textContent;
                    alert(`Viewing details for delivery: ${deliveryNum}`);
                    // In real app: window.location.href = `delivery-details.html?id=${deliveryNum}`;
                }
            });
        });

        // Notification bell click
        document.querySelector('.notification-bell').addEventListener('click', function() {
            alert('You have 3 notifications:\n1. 5 new deliveries today\n2. 2 VPP payments pending\n3. System maintenance scheduled');
        });

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            // Set current date in stats
            const today = new Date();
            document.querySelector('.page-title p').textContent = 
                `Welcome back, John Smith | ${today.toDateString()} | Manage deliveries and postal services`;
            
            // Auto-collapse sidebar on mobile
            if (window.innerWidth <= 576) {
                toggleSidebar();
            }
        });

        // Responsive sidebar for mobile
        window.addEventListener('resize', function() {
            if (window.innerWidth <= 576) {
                document.getElementById('sidebar').classList.remove('active');
            }
        });