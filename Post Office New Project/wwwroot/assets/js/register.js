let currentStep = 1;
const totalSteps = 3;

function updateStepUI() {
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
        if (parseInt(step.dataset.step) === currentStep) {
            step.classList.add('active');
        }
    });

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

function validateStep(step) {
    let isValid = true;

    switch (step) {
        case 1:
            const name = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            if (!name || !validateEmail(email)) {
                isValid = false;
            }
            break;

        case 2:
            const mobile = document.getElementById('mobile').value.trim();
            if (!mobile || !validateMobile(mobile)) {
                isValid = false;
            }
            break;
    }

    return isValid;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateMobile(mobile) {
    const re = /^[0-9]{10,15}$/;
    return re.test(mobile);
}

// Submit form normally (no preventDefault)
document.getElementById('registerForm').addEventListener('submit', function (e) {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        e.preventDefault();
        alert("Passwords do not match");
    }

    if (!document.getElementById('terms').checked) {
        e.preventDefault();
        alert("Please accept terms & conditions");
    }
});
