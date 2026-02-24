/**
 * Velvet Chord - Event Management Website
 * Interactive functionality
 */

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initScrollEffects();
    initContactForm();
    initCurrentYear();
});

/**
 * Navigation - scroll effect and mobile toggle
 */
function initNav() {
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');

    // Scroll effect - add/remove scrolled class
    const handleScroll = () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    // Mobile menu toggle
    navToggle?.addEventListener('click', () => {
        navLinks?.classList.toggle('open');
        navToggle?.setAttribute(
            'aria-expanded',
            navLinks?.classList.contains('open') ? 'true' : 'false'
        );
    });

    // Close mobile menu when clicking a link
    navLinks?.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks?.classList.remove('open');
        });
    });

    // Close mobile menu on escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') navLinks?.classList.remove('open');
    });
}

/**
 * Smooth scroll and scroll-triggered animations
 */
function initScrollEffects() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Fade-in on scroll (optional enhancement)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card').forEach((el) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}

// Scroll-triggered fade-in styles
(function injectScrollStyles() {
    const style = document.createElement('style');
    style.textContent = `
    .service-card.visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
    document.head.appendChild(style);
})();

/**
 * Contact form handling – submits to FormSubmit and returns to this page
 */
function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    const emailInput = form.querySelector('input[name="email"]');
    const replyToField = form.querySelector('input[name="_replyto"]');
    const nextField = form.querySelector('input[name="_next"]');

    if (emailInput && replyToField) {
        emailInput.addEventListener('input', () => {
            replyToField.value = emailInput.value;
        });
    }

    form.addEventListener('submit', () => {
        if (emailInput && replyToField) {
            replyToField.value = emailInput.value;
        }
        if (nextField) {
            const url = window.location.origin + window.location.pathname + '#contact';
            nextField.value = url;
        }
        // No preventDefault: let the browser POST to FormSubmit and redirect back
    });
}

/**
 * Dynamic year in footer
 */
function initCurrentYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}
