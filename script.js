// ========================================
// Intersection Observer for Scroll Animations
// ========================================

/**
 * Creates an intersection observer to animate elements when they come into view
 * @param {string} selector - CSS selector for elements to observe
 * @param {string} animationClass - Class to add when element is visible
 * @param {number} threshold - Percentage of element that must be visible (0-1)
 */
function observeElements(selector, animationClass, threshold = 0.2) {
    const elements = document.querySelectorAll(selector);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add(animationClass);
                // Optional: Stop observing after animation
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: threshold,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(element => observer.observe(element));
}

// ========================================
// Initialize Animations on Page Load
// ========================================

document.addEventListener('DOMContentLoaded', function() {

    // Animate step cards when they come into view
    observeElements('.step-card', 'visible', 0.3);

    // Animate feature cards when they come into view
    observeElements('.feature-card', 'visible', 0.3);

    // Animate screenshot items with scale effect
    observeElements('.screenshot-item', 'scale-in', 0.2);

    // Animate phone mockup (slide up from below)
    observeElements('.phone-mockup', 'slide-up', 0.5);

});

// ========================================
// Smooth Scroll for Navigation Links
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');

        if (targetId !== '#') {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================================
// Navbar Scroll Effect (Optional Enhancement)
// ========================================

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow when scrolled
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }

    lastScroll = currentScroll;
});

// ========================================
// Stats Counter Animation (Optional)
// ========================================

/**
 * Animates numbers counting up from 0 to target value
 * @param {HTMLElement} element - The element containing the number
 * @param {number} target - Target number to count to
 * @param {number} duration - Animation duration in milliseconds
 */
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16); // 60fps
    const isDecimal = target.toString().includes('.');

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = isDecimal ? target.toFixed(1) : target + '+';
            clearInterval(timer);
        } else {
            element.textContent = isDecimal ? current.toFixed(1) : Math.floor(current) + '+';
        }
    }, 16);
}

// Initialize counter animation when stats come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseFloat(text.replace('+', ''));
                animateCounter(stat, number);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ========================================
// Add Stagger Effect to Cards
// ========================================

/**
 * Adds staggered animation delays to a collection of elements
 * @param {string} selector - CSS selector for elements
 * @param {number} delayIncrement - Delay increment in ms for each item
 */
function addStaggerDelay(selector, delayIncrement = 100) {
    const elements = document.querySelectorAll(selector);
    elements.forEach((element, index) => {
        element.style.transitionDelay = `${index * delayIncrement}ms`;
    });
}

// Apply stagger effect to step cards and feature cards
addStaggerDelay('.step-card', 150);
addStaggerDelay('.feature-card', 100);

// ========================================
// Utility Functions (for future use)
// ========================================

/**
 * Debounce function to limit how often a function can fire
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 */
function debounce(func, wait = 100) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========================================
// Console Message
// ========================================

console.log('%cRCD-RYK Landing Page', 'font-size: 20px; font-weight: bold; color: #2d2d2d;');
console.log('%cBuilt with HTML, CSS, and Vanilla JavaScript', 'font-size: 12px; color: #666;');
