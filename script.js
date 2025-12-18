/**
 * =====================================================
 * VOLTA LABS - Services Configuration
 * =====================================================
 * 
 * HOW TO ADD A NEW SERVICE:
 * 
 * Simply add a new object to the 'services' array below with:
 * - name: The display name of your service
 * - description: A short description (1-2 sentences)
 * - url: The URL to the service's landing page
 * - icon: An emoji or text icon for the service card
 * 
 * Example:
 * {
 *     name: "NewService",
 *     description: "Description of what it does.",
 *     url: "https://newservice.voltalabs.com",
 *     icon: "🔥"
 * }
 * 
 * The page will automatically render the new service card
 * in the services section and footer.
 * =====================================================
 */

const services = [
    {
        name: "GridPilot",
        description: "Powerful grid management and data visualization tool for modern teams. Streamline your workflows with intelligent automation.",
        url: "https://gridpilot.voltalabs.com",
        icon: "📊"
    },
    {
        name: "Unriddle",
        description: "AI-powered document intelligence platform. Understand complex documents, research papers, and data with ease.",
        url: "https://unriddle.voltalabs.com",
        icon: "🧩"
    }
    // Add more services here following the same format
];

// =====================================================
// DOM Elements
// =====================================================
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const servicesGrid = document.getElementById('services-grid');
const footerProducts = document.getElementById('footer-products');
const contactForm = document.getElementById('contact-form');

// =====================================================
// Render Services
// =====================================================
function renderServices() {
    // Render service cards
    servicesGrid.innerHTML = services.map(service => `
        <a href="${service.url}" class="service-card fade-in" target="_blank" rel="noopener noreferrer">
            <div class="service-icon">${service.icon}</div>
            <h3 class="service-name">${service.name}</h3>
            <p class="service-description">${service.description}</p>
            <span class="service-link">
                Learn more <span>→</span>
            </span>
        </a>
    `).join('');

    // Render footer links
    footerProducts.innerHTML = services.map(service => `
        <li><a href="${service.url}" target="_blank" rel="noopener noreferrer">${service.name}</a></li>
    `).join('');
}

// =====================================================
// Mobile Menu Toggle
// =====================================================
function initMobileMenu() {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// =====================================================
// Scroll Animations
// =====================================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// =====================================================
// Contact Form Handling
// =====================================================
function initContactForm() {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message')
        };

        // Remove any existing messages
        const existingMessage = contactForm.querySelector('.form-success, .form-error');
        if (existingMessage) {
            existingMessage.remove();
        }

        // For now, show success message (you can integrate with your backend later)
        const successDiv = document.createElement('div');
        successDiv.className = 'form-success';
        successDiv.textContent = '✓ Thank you for your message! We\'ll get back to you soon.';
        contactForm.appendChild(successDiv);

        // Reset form
        contactForm.reset();

        // Log form data (for development)
        console.log('Form submitted:', data);

        // Remove success message after 5 seconds
        setTimeout(() => {
            successDiv.remove();
        }, 5000);
    });
}

// =====================================================
// Smooth Scroll for Anchor Links
// =====================================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// =====================================================
// Navbar Background on Scroll
// =====================================================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.8)';
        }
    });
}

// =====================================================
// Initialize Everything
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    initMobileMenu();
    initScrollAnimations();
    initContactForm();
    initSmoothScroll();
    initNavbarScroll();
});
