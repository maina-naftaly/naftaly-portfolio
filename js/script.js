// Enhanced Rotating Text Effect
const roles = [
    "Frontend Developer",
    "AI Trainer",
    "Digital Experience Specialist",
    "IT Student",
    "JavaScript Developer",
    "UI/UX Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let isWaiting = false;
const rotatingElement = document.getElementById('rotating-role');

function typeEffect() {
    if (!rotatingElement) return;
    
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        // Deleting text
        rotatingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Typing text
        rotatingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    // If word is complete
    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        isWaiting = true;
        setTimeout(() => {
            isWaiting = false;
            typeEffect();
        }, 2000); // Wait 2 seconds before deleting
        return;
    }

    // If deletion is complete
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length; // Move to next role
    }

    // Don't continue if we're waiting
    if (isWaiting) return;

    // Speed: typing faster, deleting slower
    const speed = isDeleting ? 50 : 100;
    setTimeout(typeEffect, speed);
}

// Start the typing effect when page loads
window.addEventListener('load', typeEffect);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll with blur effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'white';
        navbar.style.backdropFilter = 'none';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('✨ Thank you for your message! I will get back to you soon.');
        this.reset();
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Add a subtle glow to section titles when they appear
            if (entry.target.classList.contains('section-title')) {
                entry.target.style.textShadow = '0 0 20px rgba(9, 132, 227, 0.3)';
            }
        }
    });
}, observerOptions);

// Observe all elements
document.querySelectorAll('section, .project-card, .what-i-do-card, .timeline-item, .section-title').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// Add mouse move effect to hero section (optional)
const hero = document.querySelector('.hero');
if (hero) {
    hero.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        // Subtle parallax effect on the background
        hero.style.backgroundPosition = `${x * 100}% ${y * 100}%`;
    });
}

console.log('✨ Portfolio loaded with live background!');