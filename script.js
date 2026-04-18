// Initialize Lucide Icons (after DOM is ready)
document.addEventListener('DOMContentLoaded', () => lucide.createIcons());

// --- Typewriter Effect ---
const roleText = document.getElementById('role-text');
const roles = [
    'WordPress Developer',
    'Shopify Expert',
    'Wix & Squarespace Pro',
    'CRM Specialist',
    'eCommerce Strategist'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        roleText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        roleText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// Start typewriter when DOM loaded
document.addEventListener('DOMContentLoaded', type);


// --- Scroll Animations (Fade In) ---
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
            
            // If it's a skill bar, fill it
            const skillFill = entry.target.querySelector('.skill-fill');
            if (skillFill) {
                skillFill.style.width = getComputedStyle(skillFill).getPropertyValue('--pct').trim();
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in, .skill-item').forEach(el => observer.observe(el));


// --- Navbar Scroll Effect ---
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});


// --- Mobile Menu Toggle ---
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');

navToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    // Basic toggle animation for hamburger
    navToggle.classList.toggle('open');
});

// Close menu when clicking a link
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});


// --- Form Submission (Prevent Default) ---
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message, Hitesh will get back to you soon!');
        contactForm.reset();
    });
}
