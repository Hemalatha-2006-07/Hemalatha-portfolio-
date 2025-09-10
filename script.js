// Burger Menu Toggle

const burger = document.querySelector('.burger');

const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {

    navLinks.classList.toggle('active');

});

// Simple Contact Form Submission

const form = document.getElementById('contact-form');

const formMessage = document.getElementById('form-message');

form.addEventListener('submit', (e) => {

    e.preventDefault();

    formMessage.textContent = "Thank you! Your message has been sent.";

    form.reset();

});