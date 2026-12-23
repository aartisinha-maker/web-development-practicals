/* Practical 2: Student Registration Form Validation & Submission */
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registration-form');
    const feedback = document.getElementById('form-feedback');

    function showFeedback(message, type) {
        feedback.textContent = message;
        feedback.className = `feedback ${type}`;
    }

    form.addEventListener('submit', (event) => {
        // Prevent default browser submission so we can validate with JavaScript
        event.preventDefault();

        const fullName = document.getElementById('full-name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const dob = document.getElementById('dob').value;
        const selectedGender = document.querySelector('input[name="gender"]:checked');
        const course = document.getElementById('course').value;

        // Validate that no required field is empty
        if (!fullName || !email || !phone || !dob || !selectedGender || !course) {
            showFeedback('Error: Please fill in all required fields before submitting.', 'error');
            return;
        }

        // Basic email format validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showFeedback('Error: Please enter a valid email address.', 'error');
            return;
        }

        // Basic phone digit validation (at least 10 digits)
        const digitsOnly = phone.replace(/\D/g, '');
        if (digitsOnly.length < 10) {
            showFeedback('Error: Please enter a valid 10-digit phone number.', 'error');
            return;
        }

        // Show registration confirmation message
        showFeedback(
            `Registration Successful! Welcome, ${fullName}. You are registered for ${course}.`,
            'success'
        );

        // Reset form fields after successful submission
        form.reset();
    });
});
