 // ============ NAVBAR SCROLL EFFECT ============
        const navbar = document.getElementById("mainNavbar");
        const navLinks = document.querySelectorAll(".nav-link");

        window.addEventListener("scroll", () => {
            if (window.scrollY > 80) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }

            revealOnScroll();
        });

        // ============ SMOOTH SCROLL ============
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener("click", function (e) {
                e.preventDefault();

                const target = document.querySelector(this.getAttribute("href"));
                if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                }

                // Update active nav link
                navLinks.forEach(l => l.classList.remove("active"));
                this.classList.add("active");
            });
        });

        // ============ SCROLL REVEAL EFFECT ============
        const revealElements = document.querySelectorAll(".reveal");

        function revealOnScroll() {
            const windowHeight = window.innerHeight;
            const revealPoint = 100;

            revealElements.forEach(el => {
                const elementTop = el.getBoundingClientRect().top;

                if (elementTop < windowHeight - revealPoint) {
                    el.classList.add("active");
                }
            });
        }

        // Initial trigger
        revealOnScroll();

        // ============ TRACKING RESULT ============
        function showTrackingResult() {
            const trackingResult = document.getElementById("trackingResult");
            trackingResult.style.display = "block";
            trackingResult.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        // ============ CHARGE CALCULATION ============
        function calculateCharges() {
            const service = document.getElementById("serviceType").value;
            const weight = parseFloat(document.getElementById("weight").value);
            const distance = document.getElementById("distance").value;
            const insurance = document.getElementById("insurance").checked;
            const signature = document.getElementById("signature").checked;

            if (!service || !weight) {
                alert("Please fill all required fields");
                return;
            }

            let baseRate = 0;
            let serviceName = "";

            switch (service) {
                case "normal":
                    baseRate = 5;
                    serviceName = "Normal Post";
                    break;
                case "speed":
                    baseRate = 10;
                    serviceName = "Speed Post";
                    break;
                case "courier":
                    baseRate = 15;
                    serviceName = "Express Courier";
                    break;
                case "vpp":
                    baseRate = 12;
                    serviceName = "Value Payable Post";
                    break;
                case "money":
                    baseRate = 8;
                    serviceName = "Money Order";
                    break;
            }

            let distanceMultiplier = 1;
            if (distance === "national") distanceMultiplier = 1.5;
            if (distance === "international") distanceMultiplier = 3;

            let weightCharge = Math.max(50, Math.ceil(weight / 100) * baseRate);
            let distanceCharge = distance === "local" ? 0 : 20 * distanceMultiplier;
            let additionalCharges = (insurance ? 50 : 0) + (signature ? 30 : 0);

            let total = weightCharge + distanceCharge + additionalCharges;

            // Update UI
            document.getElementById("baseAmount").innerText = "Rs. " + baseRate * 10;
            document.getElementById("weightAmount").innerText = "Rs. " + weightCharge;
            document.getElementById("distanceAmount").innerText = "Rs. " + distanceCharge;
            document.getElementById("amount").innerText = "Rs. " + total;
            
            document.getElementById("chargeResult").classList.remove("d-none");

            const note = document.getElementById("paymentNote");
            if (service === "vpp") {
                note.innerText = `Note: For ${serviceName}, payment will be collected at the time of delivery (VPP service). Additional charges may apply for insurance and signature confirmation.`;
            } else {
                note.innerText = `Note: For ${serviceName}, payment is required at the time of submission. Includes tracking and basic insurance up to Rs. 1000.`;
            }
        }

        // ============ BRANCH SEARCH ============
        const mockBranches = [
            { city: "Karachi", pin: "74200", contact: "021-12345678", hours: "9AM-6PM" },
            { city: "Lahore", pin: "54000", contact: "042-87654321", hours: "9AM-7PM" },
            { city: "Islamabad", pin: "44000", contact: "051-11223344", hours: "8AM-8PM" },
            { city: "Faisalabad", pin: "38000", contact: "041-99887766", hours: "9AM-6PM" },
            { city: "Rawalpindi", pin: "46000", contact: "051-55443322", hours: "9AM-6PM" },
            { city: "Multan", pin: "60000", contact: "061-77889900", hours: "9AM-5PM" },
        ];

        function searchBranch() {
            const city = document.getElementById("searchCity").value.toLowerCase();
            const pin = document.getElementById("searchPin").value;
            
            const results = mockBranches.filter(b => {
                return (city && b.city.toLowerCase().includes(city)) ||
                       (pin && b.pin.includes(pin));
            });

            const branchList = document.getElementById("branchList");
            branchList.innerHTML = "";

            if (results.length === 0) {
                branchList.innerHTML = `<tr><td colspan="4" class="text-center py-4">No branches found matching your search</td></tr>`;
            } else {
                results.forEach(b => {
                    branchList.innerHTML += `<tr>
                        <td><strong>${b.city}</strong></td>
                        <td>${b.pin}</td>
                        <td>${b.contact}</td>
                        <td>${b.hours}</td>
                    </tr>`;
                });
            }

            document.getElementById("searchResults").classList.remove("d-none");
        }