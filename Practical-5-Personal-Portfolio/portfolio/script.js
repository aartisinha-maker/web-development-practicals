/* Practical 5: Personal Portfolio Interactive Features */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 2. Interactive Greeting Button
    const greetingBtn = document.getElementById('greeting-btn');
    const greetingOutput = document.getElementById('greeting-output');

    if (greetingBtn && greetingOutput) {
        greetingBtn.addEventListener('click', () => {
            const hour = new Date().getHours();
            let timeGreeting = 'Hello';
            if (hour < 12) {
                timeGreeting = 'Good Morning';
            } else if (hour < 17) {
                timeGreeting = 'Good Afternoon';
            } else {
                timeGreeting = 'Good Evening';
            }

            greetingOutput.textContent =
                `${timeGreeting}! Thank you for visiting Aarti's Data Science & Web Development Portfolio.`;
        });
    }

    // 3. Contact Form Validation & Success Message
    const contactForm = document.getElementById('contact-form');
    const contactFeedback = document.getElementById('contact-feedback');

    if (contactForm && contactFeedback) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            if (!name || !email || !message) {
                contactFeedback.textContent = 'Please fill in your name, email, and message.';
                contactFeedback.className = 'contact-feedback error';
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                contactFeedback.textContent = 'Please enter a valid email address.';
                contactFeedback.className = 'contact-feedback error';
                return;
            }

            contactFeedback.textContent =
                `Thank you, ${name}! Your message has been received successfully.`;
            contactFeedback.className = 'contact-feedback success';
            contactForm.reset();
        });
    }
});
