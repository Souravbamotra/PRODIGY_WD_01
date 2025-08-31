// --- SELECTING DOM ELEMENTS ---
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

// --- 1. NAVBAR SCROLL EFFECT ---
// Changes navbar background on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- 2. HAMBURGER MENU ---
// Toggles the 'active' class on the hamburger and nav menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Closes the mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// --- 3. ACTIVE LINK ON SCROLL ---
// Highlights the nav link corresponding to the current section in view
window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop; // Distance from the top of the page to the top of the section
        const sectionHeight = section.clientHeight;

        // Check if the current scroll position is within the bounds of the section
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active-link');
        // Check if the link's href matches the current section's id
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active-link');
        }
    });
});