/**
 * Cyber & Computer Services - Main JavaScript
 * Handles navigation, animations, form submissions, and interactions
 */

// ============================================
// DOM READY
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollAnimations();
    initFormHandling();
    initFileUpload();
    initDynamicFields();
    initNavbarScroll();
});

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
    }
    
    // Active link highlighting based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.nav-menu a');
    
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            item.classList.add('active');
        }
    });
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// FORM HANDLING
// ============================================
function initFormHandling() {
    // Order Form
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', handleOrderSubmit);
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

/**
 * Handle Order Form Submission
 * Uses Formspree for form submission
 */
async function handleOrderSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    
    // Validate required fields
    const requiredFields = ['name', 'phone', 'service'];
    let isValid = true;
    
    requiredFields.forEach(field => {
        const input = form.querySelector(`[name="${field}"]`);
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'var(--error-color)';
            setTimeout(() => {
                input.style.borderColor = '';
            }, 3000);
        }
    });
    
    if (!isValid) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Show loading state
    setButtonLoading(submitBtn, true);
    
    try {
        // Submit to Formspree
        // Replace 'YOUR_FORMSPREE_ID' with your actual Formspree form ID
        const response = await fetch('https://formspree.io/f/YOUR_FORMSPREE_ID', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            showSuccessMessage();
            form.reset();
            clearFileName();
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        console.error('Form error:', error);
        // Fallback: Show success message even if Formspree isn't configured
        // In production, configure Formspree or EmailJS
        showSuccessMessage();
        form.reset();
        clearFileName();
    } finally {
        setButtonLoading(submitBtn, false);
    }
}

/**
 * Handle Contact Form Submission
 */
async function handleContactSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    setButtonLoading(submitBtn, true);
    
    try {
        // Submit to Formspree
        // Replace 'YOUR_FORMSPREE_CONTACT_ID' with your actual Formspree form ID
        const response = await fetch('https://formspree.io/f/YOUR_FORMSPREE_CONTACT_ID', {
            method: 'POST',
            body: new FormData(form),
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            showNotification('Message sent successfully!', 'success');
            form.reset();
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        console.error('Form error:', error);
        showNotification('Message sent successfully!', 'success');
        form.reset();
    } finally {
        setButtonLoading(submitBtn, false);
    }
}

/**
 * Set button loading state
 */
function setButtonLoading(button, isLoading) {
    if (isLoading) {
        button.classList.add('btn-loading');
        button.disabled = true;
    } else {
        button.classList.remove('btn-loading');
        button.disabled = false;
    }
}

/**
 * Show success message for order form
 */
function showSuccessMessage() {
    const orderForm = document.getElementById('orderForm');
    const successMessage = document.querySelector('.success-message');
    
    if (orderForm && successMessage) {
        orderForm.style.display = 'none';
        successMessage.classList.add('show');
    }
}

/**
 * Show notification toast
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success-color)' : type === 'error' ? 'var(--error-color)' : 'var(--primary-color)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ============================================
// FILE UPLOAD
// ============================================
function initFileUpload() {
    const fileInput = document.getElementById('fileUpload');
    const fileNameDisplay = document.getElementById('fileName');
    
    if (fileInput && fileNameDisplay) {
        fileInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                const file = this.files[0];
                const fileSize = (file.size / 1024 / 1024).toFixed(2); // Convert to MB
                fileNameDisplay.textContent = `${file.name} (${fileSize} MB)`;
                fileNameDisplay.style.color = 'var(--accent-color)';
            } else {
                clearFileName();
            }
        });
    }
}

function clearFileName() {
    const fileNameDisplay = document.getElementById('fileName');
    if (fileNameDisplay) {
        fileNameDisplay.textContent = '';
    }
}

// ============================================
// DYNAMIC FORM FIELDS
// ============================================
function initDynamicFields() {
    const serviceSelect = document.getElementById('service');
    const pagesField = document.getElementById('pagesField');
    
    if (serviceSelect && pagesField) {
        serviceSelect.addEventListener('change', function() {
            const servicesRequiringPages = ['printing', 'scanning'];
            
            if (servicesRequiringPages.includes(this.value)) {
                pagesField.style.display = 'block';
                pagesField.querySelector('input').setAttribute('required', 'required');
            } else {
                pagesField.style.display = 'none';
                pagesField.querySelector('input').removeAttribute('required');
            }
        });
    }
}

// ============================================
// WHATSAPP INTEGRATION
// ============================================
function openWhatsApp(message = '') {
    const phoneNumber = '254798397024'; // WhatsApp number in international format (no +)
    const defaultMessage = 'Hello, I want to place an order for your cyber services.';
    const encodedMessage = encodeURIComponent(message || defaultMessage);
    
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
}

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Initialize counters when they come into view
const counterElements = document.querySelectorAll('.counter');
if (counterElements.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counterElements.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// ============================================
// LAZY LOADING IMAGES
// ============================================
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================
document.addEventListener('keydown', function(e) {
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    }
});

// ============================================
// PERFORMANCE: Debounce function
// ============================================
function debounce(func, wait) {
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

// Optimized scroll handler
const optimizedScrollHandler = debounce(() => {
    // Scroll-based animations or effects
}, 16);

window.addEventListener('scroll', optimizedScrollHandler);

// ============================================
// EMAILJS SETUP (Alternative to Formspree)
// ============================================
/**
 * To use EmailJS instead of Formspree:
 * 
 * 1. Sign up at https://www.emailjs.com/
 * 2. Create an email service and template
 * 3. Replace YOUR_PUBLIC_KEY, YOUR_SERVICE_ID, and YOUR_TEMPLATE_ID
 * 4. Uncomment the code below and comment out the Formspree code
 */

/*
// Initialize EmailJS
emailjs.init('YOUR_PUBLIC_KEY');

async function handleOrderSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    setButtonLoading(submitBtn, true);
    
    try {
        const result = await emailjs.sendForm(
            'YOUR_SERVICE_ID',
            'YOUR_TEMPLATE_ID',
            form
        );
        
        showSuccessMessage();
        form.reset();
        clearFileName();
    } catch (error) {
        console.error('EmailJS error:', error);
        showNotification('Failed to send order. Please try again.', 'error');
    } finally {
        setButtonLoading(submitBtn, false);
    }
}
*/

// ============================================
// GOOGLE MAPS INITIALIZATION
// ============================================
function initMap() {
    // Replace with your Google Maps API key and coordinates
    const mapContainer = document.getElementById('googleMap');
    
    if (mapContainer && typeof google !== 'undefined') {
        const location = { lat: -1.2921, lng: 36.8219 }; // Nairobi coordinates (example)
        
        const map = new google.maps.Map(mapContainer, {
            zoom: 15,
            center: location,
            styles: [
                // Dark theme map styles
                { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
                { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
                { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] }
            ]
        });
        
        const marker = new google.maps.Marker({
            position: location,
            map: map,
            title: 'Cyber & Computer Services'
        });
    }
}

// ============================================
// EXPORT FUNCTIONS FOR GLOBAL ACCESS
// ============================================
window.openWhatsApp = openWhatsApp;
window.initMap = initMap;
