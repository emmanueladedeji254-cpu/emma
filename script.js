// ===== MOBILE MENU (SIMPLE) =====
// Get the hamburger button and the menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// When user clicks hamburger, show/hide the menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// When user clicks a link in the menu, close the menu
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ===== SMOOTH SCROLLING (SIMPLE) =====
// Make all links with # in them scroll smoothly
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (targetId !== '#') {
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ===== CONTACT FORM (SIMPLE) =====
// Get the contact form
const contactForm = document.querySelector('.contact-form');

// When form is submitted
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        // Don't reload the page
        e.preventDefault();
        
        // Get what the user typed
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Check if all fields have text
        if (!name || !email || !message) {
            alert('Please fill in all fields!');
            return;
        }
        
        // Show thank you message
        alert(`Thank you, ${name}! I received your message.`);
        
        // Clear the form
        contactForm.reset();
    });
}
