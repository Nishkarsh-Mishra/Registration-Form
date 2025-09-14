document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('registrationForm');

    // Helper function to show error message
    function showError(input, message) {
        const formGroup = input.parentElement;
        formGroup.classList.add('error');
        const errorElement = formGroup.querySelector('.error-message');
        errorElement.innerText = message;
    }

    // Helper function to remove error message
    function showSuccess(input) {
        const formGroup = input.parentElement;
        formGroup.classList.remove('error');
        const errorElement = formGroup.querySelector('.error-message');
        errorElement.innerText = '';
    }

    // Function to validate email format
    function isValidEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // Main validation function
    function validateForm() {
        let isValid = true;

        const firstName = document.getElementById('firstName');
        const lastName = document.getElementById('lastName');
        const email = document.getElementById('email');
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');
        const terms = document.getElementById('terms');

        // Reset all fields
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
            const errorElement = group.querySelector('.error-message');
            if (errorElement) errorElement.innerText = '';
        });

        // First Name validation
        if (firstName.value.trim() === '') {
            showError(firstName, 'First name is required');
            isValid = false;
        } else {
            showSuccess(firstName);
        }

        // Last Name validation
        if (lastName.value.trim() === '') {
            showError(lastName, 'Last name is required');
            isValid = false;
        } else {
            showSuccess(lastName);
        }

        // Email validation
        if (email.value.trim() === '') {
            showError(email, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email.value.trim())) {
            showError(email, 'Email is not valid');
            isValid = false;
        } else {
            showSuccess(email);
        }

        // Password validation
        if (password.value.trim() === '') {
            showError(password, 'Password is required');
            isValid = false;
        } else if (password.value.length < 8) {
            showError(password, 'Password must be at least 8 characters');
            isValid = false;
        } else {
            showSuccess(password);
        }

        // Confirm Password validation
        if (confirmPassword.value.trim() === '') {
            showError(confirmPassword, 'Please confirm your password');
            isValid = false;
        } else if (password.value !== confirmPassword.value) {
            showError(confirmPassword, 'Passwords do not match');
            isValid = false;
        } else {
            showSuccess(confirmPassword);
        }
        
        // Terms checkbox validation
        if (!terms.checked) {
            // The terms checkbox error message is a bit different
            const termsGroup = terms.parentElement;
            const errorElement = termsGroup.querySelector('.error-message');
            termsGroup.classList.add('error');
            errorElement.innerText = 'You must accept the terms and conditions.';
            isValid = false;
        } else {
            const termsGroup = terms.parentElement;
            const errorElement = termsGroup.querySelector('.error-message');
            termsGroup.classList.remove('error');
            errorElement.innerText = '';
        }

        return isValid;
    }


    form.addEventListener('submit', function (e) {
        e.preventDefault(); // Stop the form from submitting

        if (validateForm()) {
            // If the form is valid, you can submit it or show a success message
            alert('Registration successful!');
            form.reset(); // Optionally, reset the form
        }
    });
});