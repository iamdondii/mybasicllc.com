/**
 * MyBasic LLC - Website JavaScript
 * Modern, interactive features for 2025
 */

// ============================================================================
// Mobile Menu Toggle
// ============================================================================

const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mainNav = document.getElementById('mainNav');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        mainNav.classList.toggle('active');
        document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking nav links
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            mainNav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ============================================================================
// Scroll Effects
// ============================================================================

// Navigation scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        mainNav.classList.add('scrolled');
    } else {
        mainNav.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================================================
// Intersection Observer for Animations
// ============================================================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards, testimonial cards, etc.
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .testimonial-card, .why-feature');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

// ============================================================================
// AI Chatbot Widget
// ============================================================================

const chatbotButton = document.getElementById('chatbotButton');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotBadge = document.querySelector('.chatbot-badge');

// Toggle chatbot window
if (chatbotButton) {
    chatbotButton.addEventListener('click', () => {
        chatbotWindow.classList.toggle('active');
        if (chatbotWindow.classList.contains('active')) {
            chatbotInput.focus();
            // Hide badge when opened
            if (chatbotBadge) {
                chatbotBadge.style.display = 'none';
            }
        }
    });
}

// Close chatbot
if (chatbotClose) {
    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
    });
}

// Chatbot message templates
const chatbotResponses = {
    'mobile app development': {
        message: 'Great choice! We specialize in custom iOS and Android app development. We build native and cross-platform apps for e-commerce, booking systems, and more. Would you like to discuss your project?',
        quickReplies: ['Get a Quote', 'View Portfolio', 'Schedule Call']
    },
    'ai solutions': {
        message: 'Our AI solutions include intelligent chatbots, voice agents, and automation tools. We can help automate customer service, appointment scheduling, and more with 24/7 availability. What specific AI solution interests you?',
        quickReplies: ['AI Chatbot', 'Voice Agent', 'Custom AI Solution']
    },
    'web design': {
        message: 'We create beautiful, responsive websites optimized for performance and user experience. From e-commerce platforms to custom web applications, we\'ve got you covered. What type of website do you need?',
        quickReplies: ['E-commerce', 'Business Website', 'Web Application']
    },
    'digital marketing': {
        message: 'Our digital marketing services include SEO, content marketing, social media management, and PPC campaigns. We drive traffic and convert visitors into customers. Which service interests you most?',
        quickReplies: ['SEO Services', 'Social Media', 'PPC Advertising']
    },
    'get a quote': {
        message: 'Perfect! To provide an accurate quote, I\'ll need some details about your project. Please visit our contact page or call us at (404) 477-4512 to discuss your needs with our team.',
        quickReplies: ['Contact Page', 'Call Now']
    },
    'pricing': {
        message: 'Our pricing varies based on project scope and complexity. We offer competitive rates and flexible payment options. For a detailed quote tailored to your needs, please contact us at (404) 477-4512 or fill out our contact form.',
        quickReplies: ['Contact Us', 'View Services']
    },
    'portfolio': {
        message: 'We\'ve successfully delivered 500+ projects since 2008, working with clients from startups to established businesses. You can see our client testimonials on the homepage. Would you like to discuss your specific project?',
        quickReplies: ['View Testimonials', 'Start Project']
    },
    'default': {
        message: 'I\'m here to help! You can ask me about our services, request a quote, or get in touch with our team. How can I assist you today?',
        quickReplies: ['View Services', 'Get a Quote', 'Contact Us']
    }
};

// Add message to chat
function addMessage(text, isBot = true, quickReplies = []) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${isBot ? 'bot' : 'user'}`;

    if (isBot) {
        messageDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <p>${text}</p>
                ${quickReplies.length > 0 ? `
                    <div class="quick-replies">
                        ${quickReplies.map(reply => `<button class="quick-reply">${reply}</button>`).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${text}</p>
            </div>
        `;
    }

    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    // Add event listeners to quick reply buttons
    if (isBot && quickReplies.length > 0) {
        const buttons = messageDiv.querySelectorAll('.quick-reply');
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                handleUserMessage(button.textContent);
            });
        });
    }
}

// Handle user message
function handleUserMessage(message) {
    // Add user message
    addMessage(message, false);

    // Clear input
    chatbotInput.value = '';

    // Simulate thinking delay
    setTimeout(() => {
        const messageLower = message.toLowerCase();
        let response = chatbotResponses.default;

        // Find matching response
        for (const [key, value] of Object.entries(chatbotResponses)) {
            if (messageLower.includes(key)) {
                response = value;
                break;
            }
        }

        // Handle special actions
        if (messageLower.includes('contact') || messageLower.includes('contact us') || messageLower.includes('contact page')) {
            window.location.href = 'contact.html';
            return;
        }

        if (messageLower.includes('call now') || messageLower.includes('call')) {
            window.location.href = 'tel:404-477-4512';
            return;
        }

        if (messageLower.includes('services') || messageLower.includes('view services')) {
            window.location.href = 'services.html';
            return;
        }

        // Add bot response
        addMessage(response.message, true, response.quickReplies);
    }, 800);
}

// Send message on button click
if (chatbotSend) {
    chatbotSend.addEventListener('click', () => {
        const message = chatbotInput.value.trim();
        if (message) {
            handleUserMessage(message);
        }
    });
}

// Send message on Enter key
if (chatbotInput) {
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const message = chatbotInput.value.trim();
            if (message) {
                handleUserMessage(message);
            }
        }
    });
}

// Handle initial quick replies
document.addEventListener('DOMContentLoaded', () => {
    const initialQuickReplies = document.querySelectorAll('.chatbot-messages .quick-reply');
    initialQuickReplies.forEach(button => {
        button.addEventListener('click', () => {
            handleUserMessage(button.textContent);
        });
    });
});

// ============================================================================
// Form Validation
// ============================================================================

const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', (e) => {
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], textarea[required]');

        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ef4444';

                // Remove error style on input
                input.addEventListener('input', () => {
                    input.style.borderColor = '';
                }, { once: true });
            }
        });

        // Email validation
        const emailInputs = form.querySelectorAll('input[type="email"]');
        emailInputs.forEach(input => {
            if (input.value && !isValidEmail(input.value)) {
                isValid = false;
                input.style.borderColor = '#ef4444';

                input.addEventListener('input', () => {
                    input.style.borderColor = '';
                }, { once: true });
            }
        });

        if (!isValid) {
            e.preventDefault();
            alert('Please fill in all required fields correctly.');
        }
    });
});

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ============================================================================
// Service Card Hover Effects
// ============================================================================

const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        // Add subtle animation or effect
        card.style.transformStyle = 'preserve-3d';
    });
});

// ============================================================================
// Stats Counter Animation
// ============================================================================

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = end > start ? 1 : -1;
    const stepTime = Math.abs(Math.floor(duration / range));
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        element.textContent = current + (element.dataset.suffix || '');
        if (current === end) {
            clearInterval(timer);
        }
    }, stepTime);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const statNumber = entry.target.querySelector('.stat-number, .stats-number');
            if (statNumber) {
                const text = statNumber.textContent;
                const number = parseInt(text);
                if (!isNaN(number)) {
                    statNumber.dataset.suffix = text.replace(number, '');
                    statNumber.textContent = '0' + statNumber.dataset.suffix;
                    animateValue(statNumber, 0, number, 2000);
                    entry.target.dataset.animated = 'true';
                }
            }
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const stats = document.querySelectorAll('.stat, .stats-item');
    stats.forEach(stat => statsObserver.observe(stat));
});

// ============================================================================
// Lazy Loading Images
// ============================================================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================================================
// Performance Optimization
// ============================================================================

// Preload critical resources
function preloadResource(href, as) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = as;
    link.href = href;
    document.head.appendChild(link);
}

// Add external link security
document.addEventListener('DOMContentLoaded', () => {
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        if (!link.hasAttribute('rel')) {
            link.setAttribute('rel', 'noopener noreferrer');
        }
    });
});

// ============================================================================
// Console Easter Egg
// ============================================================================

console.log('%c👋 Hey there, developer!', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cInterested in working with us?', 'font-size: 14px; color: #64748b;');
console.log('%cContact us at info@mybasicllc.com', 'font-size: 14px; color: #6366f1;');

// ============================================================================
// Page Load Performance Tracking
// ============================================================================

window.addEventListener('load', () => {
    // Track page load time
    if ('performance' in window) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page loaded in ${pageLoadTime}ms`);

        // Send to analytics if available
        if (typeof gtag === 'function') {
            gtag('event', 'timing_complete', {
                name: 'load',
                value: pageLoadTime,
                event_category: 'Performance'
            });
        }
    }
});

// ============================================================================
// Accessibility Enhancements
// ============================================================================

// Keyboard navigation for chatbot
document.addEventListener('keydown', (e) => {
    // Toggle chatbot with Ctrl/Cmd + K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (chatbotButton) {
            chatbotButton.click();
        }
    }

    // Close chatbot with Escape
    if (e.key === 'Escape' && chatbotWindow && chatbotWindow.classList.contains('active')) {
        chatbotWindow.classList.remove('active');
    }
});

// Focus management for mobile menu
if (mobileMenuToggle) {
    mainNav.addEventListener('transitionend', () => {
        if (mainNav.classList.contains('active')) {
            const firstLink = mainNav.querySelector('.nav-menu a');
            if (firstLink) firstLink.focus();
        }
    });
}
