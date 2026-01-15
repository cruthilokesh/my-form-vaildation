/**
 * Form Validation Project
 * This script handles all form validation logic
 * Meets all specified requirements from guidelines
 */

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const form = document.getElementById('registrationForm');
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const termsCheckbox = document.getElementById('terms');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const resetBtn = form.querySelector('button[type="reset"]');

    // Store validation results
    const validationResults = {
        name: false,
        email: false,
        phone: false,
        password: false,
        confirmPassword: false,
        terms: false
    };

    /**
     * EVENT LISTENERS
     */

    // Form submit event
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        event.stopPropagation();
        
        // Validate all fields
        const isFormValid = validateAllFields();
        
        if (isFormValid) {
            // Show success message
            showSuccessMessage();
            // Reset form after 3 seconds
            setTimeout(() => {
                form.reset();
                resetValidation();
            }, 3000);
        } else {
            // Show error messages
            highlightInvalidFields();
        }
        
        form.classList.add('was-validated');
    });

    // Real-time validation on input change
    fullNameInput.addEventListener('input', () => validateName());
    emailInput.addEventListener('input', () => validateEmail());
    phoneInput.addEventListener('input', () => validatePhone());
    passwordInput.addEventListener('input', () => {
        validatePassword();
        // Update password strength
        updatePasswordStrength(passwordInput.value);
    });
    confirmPasswordInput.addEventListener('input', () => validateConfirmPassword());
    termsCheckbox.addEventListener('change', () => validateTerms());

    // Reset form event
    resetBtn.addEventListener('click', function() {
        setTimeout(() => {
            resetValidation();
        }, 100);
    });

    // Toggle password visibility
    togglePasswordBtn.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.innerHTML = type === 'password' 
            ? '<i class="fas fa-eye"></i>' 
            : '<i class="fas fa-eye-slash"></i>';
    });

    // Phone number input restriction (only numbers)
    phoneInput.addEventListener('keypress', function(event) {
        const charCode = event.which ? event.which : event.keyCode;
        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            event.preventDefault();
            return false;
        }
        return true;
    });

    /**
     * VALIDATION FUNCTIONS
     */

    // Function to validate all fields at once
    function validateAllFields() {
        const nameValid = validateName();
        const emailValid = validateEmail();
        const phoneValid = validatePhone();
        const passwordValid = validatePassword();
        const confirmPasswordValid = validateConfirmPassword();
        const termsValid = validateTerms();

        return nameValid && emailValid && phoneValid && 
               passwordValid && confirmPasswordValid && termsValid;
    }

    // Function 1: Validate Full Name
    function validateName() {
        const name = fullNameInput.value.trim();
        const minLength = 5;
        
        if (name.length < minLength) {
            showError(fullNameInput, `Name must be at least ${minLength} characters`);
            validationResults.name = false;
            return false;
        }
        
        // Check if name contains only letters and spaces
        if (!/^[A-Za-z\s]+$/.test(name)) {
            showError(fullNameInput, 'Name can only contain letters and spaces');
            validationResults.name = false;
            return false;
        }
        
        showSuccess(fullNameInput);
        validationResults.name = true;
        return true;
    }

    // Function 2: Validate Email
    function validateEmail() {
        const email = emailInput.value.trim();
        
        if (!email.includes('@')) {
            showError(emailInput, 'Email must contain @ symbol');
            validationResults.email = false;
            return false;
        }
        
        // Enhanced email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError(emailInput, 'Please enter a valid email address');
            validationResults.email = false;
            return false;
        }
        
        showSuccess(emailInput);
        validationResults.email = true;
        return true;
    }

    // Function 3: Validate Phone Number
    function validatePhone() {
        const phone = phoneInput.value.trim();
        
        // Check if phone is exactly 10 digits
        if (!/^\d{10}$/.test(phone)) {
            showError(phoneInput, 'Phone number must be exactly 10 digits');
            validationResults.phone = false;
            return false;
        }
        
        // Check if phone is not 123456789
        if (phone === '123456789') {
            showError(phoneInput, 'Phone number cannot be 123456789');
            validationResults.phone = false;
            return false;
        }
        
        showSuccess(phoneInput);
        validationResults.phone = true;
        return true;
    }

    // Function 4: Validate Password
    function validatePassword() {
        const password = passwordInput.value;
        const userName = fullNameInput.value.trim().toLowerCase();
        
        // Check minimum length
        if (password.length < 8) {
            showError(passwordInput, 'Password must be at least 8 characters long');
            validationResults.password = false;
            return false;
        }
        
        // Check if password is not "password"
        if (password.toLowerCase() === 'password') {
            showError(passwordInput, 'Password cannot be "password"');
            validationResults.password = false;
            return false;
        }
        
        // Check if password contains username
        if (userName && password.toLowerCase().includes(userName)) {
            showError(passwordInput, 'Password cannot contain your name');
            validationResults.password = false;
            return false;
        }
        
        // Additional security checks
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumbers = /\d/.test(password);
        const hasSpecialChars = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
        
        let strengthMessage = '';
        if (!hasUpperCase) strengthMessage += 'Add uppercase letters. ';
        if (!hasLowerCase) strengthMessage += 'Add lowercase letters. ';
        if (!hasNumbers) strengthMessage += 'Add numbers. ';
        if (!hasSpecialChars) strengthMessage += 'Add special characters. ';
        
        if (strengthMessage) {
            showError(passwordInput, 'Password is weak: ' + strengthMessage);
            validationResults.password = false;
            return false;
        }
        
        showSuccess(passwordInput);
        validationResults.password = true;
        return true;
    }

    // Function 5: Validate Confirm Password
    function validateConfirmPassword() {
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        
        if (password !== confirmPassword) {
            showError(confirmPasswordInput, 'Passwords do not match');
            validationResults.confirmPassword = false;
            return false;
        }
        
        if (confirmPassword === '') {
            showError(confirmPasswordInput, 'Please confirm your password');
            validationResults.confirmPassword = false;
            return false;
        }
        
        showSuccess(confirmPasswordInput);
        validationResults.confirmPassword = true;
        return true;
    }

    // Function 6: Validate Terms and Conditions
    function validateTerms() {
        if (!termsCheckbox.checked) {
            showError(termsCheckbox, 'You must agree to the terms and conditions');
            validationResults.terms = false;
            return false;
        }
        
        showSuccess(termsCheckbox);
        validationResults.terms = true;
        return true;
    }

    /**
     * HELPER FUNCTIONS
     */

    // Function to show error for an input
    function showError(inputElement, message) {
        inputElement.classList.remove('is-valid');
        inputElement.classList.add('is-invalid', 'shake');
        
        // Remove shake animation after it completes
        setTimeout(() => {
            inputElement.classList.remove('shake');
        }, 500);
        
        const errorElement = document.getElementById(inputElement.id + 'Error');
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    }

    // Function to show success for an input
    function showSuccess(inputElement) {
        inputElement.classList.remove('is-invalid');
        inputElement.classList.add('is-valid');
        
        const errorElement = document.getElementById(inputElement.id + 'Error');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }

    // Function to reset validation
    function resetValidation() {
        // Reset all inputs
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.classList.remove('is-valid', 'is-invalid');
        });
        
        // Reset validation results
        Object.keys(validationResults).forEach(key => {
            validationResults[key] = false;
        });
        
        // Remove was-validated class
        form.classList.remove('was-validated');
        
        // Hide all error messages
        const errorElements = form.querySelectorAll('.invalid-feedback');
        errorElements.forEach(element => {
            element.style.display = 'none';
        });
        
        // Remove password strength indicator if exists
        const strengthElement = document.getElementById('passwordStrengthContainer');
        if (strengthElement) {
            strengthElement.remove();
        }
    }

    // Function to highlight invalid fields
    function highlightInvalidFields() {
        const fields = [
            { element: fullNameInput, isValid: validationResults.name },
            { element: emailInput, isValid: validationResults.email },
            { element: phoneInput, isValid: validationResults.phone },
            { element: passwordInput, isValid: validationResults.password },
            { element: confirmPasswordInput, isValid: validationResults.confirmPassword },
            { element: termsCheckbox, isValid: validationResults.terms }
        ];
        
        fields.forEach(field => {
            if (!field.isValid) {
                field.element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }

    // Function to update password strength indicator
    function updatePasswordStrength(password) {
        let strength = 0;
        
        if (password.length >= 8) strength += 25;
        if (/[A-Z]/.test(password)) strength += 25;
        if (/[a-z]/.test(password)) strength += 25;
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength += 25;
        
        const strengthElement = document.getElementById('passwordStrength') || createPasswordStrengthElement();
        strengthElement.style.width = strength + '%';
        
        // Change color based on strength
        if (strength < 50) {
            strengthElement.style.backgroundColor = '#e74a3b';
        } else if (strength < 75) {
            strengthElement.style.backgroundColor = '#f6c23e';
        } else {
            strengthElement.style.backgroundColor = '#1cc88a';
        }
    }

    // Function to create password strength element
    function createPasswordStrengthElement() {
        const container = document.createElement('div');
        container.className = 'password-strength mt-2';
        container.id = 'passwordStrengthContainer';
        
        const bar = document.createElement('div');
        bar.className = 'strength-bar';
        bar.id = 'passwordStrength';
        
        container.appendChild(bar);
        passwordInput.parentNode.appendChild(container);
        return bar;
    }

    // Function to show success message
    function showSuccessMessage() {
        // Remove existing success message
        const existingMessage = document.querySelector('.success-message');
        if (existingMessage) existingMessage.remove();
        
        // Create success message
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = `
            <h4><i class="fas fa-check-circle me-2"></i>Registration Successful!</h4>
            <p class="mb-0">Your account has been created successfully. Redirecting...</p>
        `;
        
        form.parentNode.insertBefore(successDiv, form.nextSibling);
        successDiv.style.display = 'block';
        
        // Animate success
        successDiv.style.animation = 'fadeIn 0.5s ease';
    }

    /**
     * INITIAL VALIDATION
     */
    
    // Perform initial validation on page load
    setTimeout(() => {
        validateAllFields();
    }, 100);
});