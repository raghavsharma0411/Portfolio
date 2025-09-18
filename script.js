// =============================================================================
// PORTFOLIO CONFIGURATION - All settings in one place
// =============================================================================
const PortfolioConfig = {
    // Personal Information
    personal: {
        name: 'Raghav Sharma',
        email: 'raghavsharma0411@gmail.com',
        phone: '+919604504240',
        location: 'Pune, Maharashtra',
        title: 'Software Engineer at Yardi',
        github: 'https://github.com/raghavsharma',
        linkedin: 'https://www.linkedin.com/in/raghav-sharma-137220222/',
        roles: [
            'Software Engineer at Yardi',
            'Full-Stack Developer',
            'Angular & .NET Core Specialist',
            'Machine Learning Enthusiast'
        ]
    },
    
    // EmailJS Configuration
    emailjs: {
        publicKey: 'axBBGTPNeley1K35a',
        serviceId: 'service_1bucbwg',
        templateId: 'template_yl066pp',
        enabled: true
    },
    
    // Animation & Timing Settings
    animations: {
        typingSpeed: {
            normal: 100,
            deleting: 50,
            pauseAtEnd: 2000,
            pauseBetweenRoles: 500
        },
        scrollAnimation: {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px',
            skillItemDelay: 100,
            projectCardDelay: 200
        },
        counterAnimation: {
            duration: 2000,
            frameRate: 16
        },
        notifications: {
            displayTime: 5000,
            mailtoDisplayTime: 10000,
            slideInDelay: 100,
            slideOutDuration: 300
        }
    },
    
    // UI Settings
    ui: {
        navbar: {
            scrollThreshold: 100
        },
        scrollToTop: {
            showThreshold: 500,
            buttonSize: {
                desktop: { width: 50, height: 50 },
                mobile: { width: 45, height: 45 }
            }
        },
        mobileBreakpoint: 768
    },
    
    // File Paths (relative)
    paths: {
        css: './style.css',
        script: './script.js',
        image: './photograph.jpg',
        resume: './resume.pdf'
    },
    
    // SEO & Meta Information
    seo: {
        description: 'Raghav Sharma - Software Engineer at Yardi. Experienced in Angular, .NET Core, Python, and Machine Learning. View my portfolio and get in touch.',
        keywords: 'Raghav Sharma, Software Engineer, Angular, .NET Core, Python, Machine Learning, Portfolio',
        ogTitle: 'Raghav Sharma - Software Engineer Portfolio',
        ogDescription: 'Experienced Software Engineer specializing in Angular, .NET Core, and Machine Learning. Currently working at Yardi.',
        twitterTitle: 'Raghav Sharma - Software Engineer Portfolio',
        twitterDescription: 'Experienced Software Engineer specializing in Angular, .NET Core, and Machine Learning.'
    },
    
    // Development & Debug Settings
    debug: {
        enabled: false, // Set to true for development
        logEmailJS: true,
        logAnimations: false,
        logNavigation: false
    }
};

// =============================================================================
// PORTFOLIO INITIALIZATION
// =============================================================================

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Log configuration if debug enabled
    if (PortfolioConfig.debug.enabled) {
        console.log('Portfolio Configuration:', PortfolioConfig);
    }
    
    // Initialize dynamic paths for deployment
    initDynamicPaths();
    
    // Initialize EmailJS
    initEmailJS();
    
    // Initialize all functionality
    initNavigation();
    initSmoothScrolling();
    initScrollAnimations();
    initContactForm();
    initScrollToTop();
    initTypingAnimation();
});

// Initialize dynamic paths for different deployment environments
function initDynamicPaths() {
    // Update Open Graph URL meta tag with current URL
    const ogUrlMeta = document.querySelector('meta[property="og:url"]');
    if (ogUrlMeta) {
        ogUrlMeta.setAttribute('content', window.location.href);
    }
    
    // Log deployment info
    console.log('Portfolio loaded from:', window.location.origin);
    console.log('Current path:', window.location.pathname);
}

// Initialize EmailJS
function initEmailJS() {
    // Check if EmailJS is enabled and properly configured
    if (!PortfolioConfig.emailjs.enabled) {
        console.warn('EmailJS is disabled in configuration');
        return;
    }
    
    try {
        if (typeof emailjs !== 'undefined') {
            emailjs.init(PortfolioConfig.emailjs.publicKey);
            
            if (PortfolioConfig.debug.logEmailJS) {
                console.log('EmailJS initialized successfully');
                console.log('Service ID:', PortfolioConfig.emailjs.serviceId);
                console.log('Template ID:', PortfolioConfig.emailjs.templateId);
            }
        } else {
            console.warn('EmailJS SDK not loaded. Contact form will show fallback options.');
        }
    } catch (error) {
        console.error('EmailJS initialization failed:', error);
    }
}

// Navigation functionality
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target) || navToggle.contains(event.target);
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > PortfolioConfig.ui.navbar.scrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active nav link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) {
                    navLink.classList.add('active');
                }
            }
        });
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: PortfolioConfig.animations.scrollAnimation.threshold,
        rootMargin: PortfolioConfig.animations.scrollAnimation.rootMargin
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                
                // Animate skill items with delay
                if (entry.target.classList.contains('skill-category')) {
                    const skillItems = entry.target.querySelectorAll('.skill-item');
                    skillItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.animationDelay = `${index * 0.1}s`;
                            item.classList.add('fade-in-up');
                        }, index * PortfolioConfig.animations.scrollAnimation.skillItemDelay);
                    });
                }
                
                // Animate project cards with delay
                if (entry.target.classList.contains('project-card')) {
                    const index = Array.from(entry.target.parentNode.children).indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * (PortfolioConfig.animations.scrollAnimation.projectCardDelay / 1000)}s`;
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.skill-category, .project-card, .about-text, .contact-info, .contact-form');
    animateElements.forEach(element => {
        observer.observe(element);
    });

    // Animate stats counter
    const stats = document.querySelectorAll('.stat h4');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    });

    stats.forEach(stat => {
        statsObserver.observe(stat);
    });
}

// Counter animation for stats
function animateCounter(element) {
    const target = parseInt(element.textContent);
    const duration = PortfolioConfig.animations.counterAnimation.duration;
    const frameRate = PortfolioConfig.animations.counterAnimation.frameRate;
    const increment = target / (duration / frameRate);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + '+';
    }, frameRate);
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // Validate form
        if (!validateForm(data)) {
            return;
        }
        
        // Simulate form submission
        submitForm(data);
    });
}

// Form validation
function validateForm(data) {
    const { name, email, subject, message } = data;
    
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
        showNotification('Please fill in all fields.', 'error');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address.', 'error');
        return false;
    }
    
    return true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Form submission with EmailJS
function submitForm(data) {
    const submitBtn = document.querySelector('.contact-form .btn');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Check if EmailJS is available and configured
    if (typeof emailjs === 'undefined') {
        handleFormFallback(data, submitBtn, originalText);
        return;
    }
    
    // Prepare template parameters for EmailJS (matching your template structure)
    const templateParams = {
        title: data.subject, // Using subject as title
        name: data.name,
        time: new Date().toLocaleString(), // Current timestamp
        subject: data.subject,
        from_name: data.name,
        from_email: data.email,
        message: data.message,
        email: data.email, // Sender's email
        to_email: PortfolioConfig.personal.email // Your email where you'll receive messages
    };
    
    // Send email using EmailJS
    emailjs.send(PortfolioConfig.emailjs.serviceId, PortfolioConfig.emailjs.templateId, templateParams)
        .then(function(response) {
            console.log('Email sent successfully!', response.status, response.text);
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            showNotification(`Thank you! Your message has been sent successfully to ${PortfolioConfig.personal.email}`, 'success');
            
            // Reset form
            document.getElementById('contactForm').reset();
            
        }, function(error) {
            console.error('Failed to send email:', error);
            
            // Reset button and show fallback
            handleFormFallback(data, submitBtn, originalText);
        });
}

// Handle form submission fallback
function handleFormFallback(data, submitBtn, originalText) {
    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
    
    // Create mailto link with form data
    const subject = encodeURIComponent(data.subject);
    const body = encodeURIComponent(`
Hello Raghav,

${data.message}

Best regards,
${data.name}
Email: ${data.email}
    `);
    
    const mailtoLink = `mailto:${PortfolioConfig.personal.email}?subject=${subject}&body=${body}`;
    
    // Show notification with mailto option
    showNotificationWithMailto(
        'Unable to send email automatically. Click below to open your email client:',
        mailtoLink,
        'Click to send email'
    );
    
    // Reset form
    document.getElementById('contactForm').reset();
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                z-index: 10000;
                transform: translateX(400px);
                transition: transform 0.3s ease;
                max-width: 400px;
                border-left: 4px solid #667eea;
            }
            
            .notification-success {
                border-left-color: #10b981;
            }
            
            .notification-error {
                border-left-color: #ef4444;
            }
            
            .notification.show {
                transform: translateX(0);
            }
            
            .notification-content {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 1rem;
            }
            
            .notification-message {
                flex: 1;
                font-weight: 500;
            }
            
            .notification-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #666;
                padding: 0;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .notification-close:hover {
                color: #333;
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after configured time
    setTimeout(() => {
        removeNotification(notification);
    }, PortfolioConfig.animations.notifications.displayTime);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        removeNotification(notification);
    });
}

function removeNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Enhanced notification with mailto link
function showNotificationWithMailto(message, mailtoLink, linkText) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification notification-info';
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-message">
                ${message}
                <br><br>
                <a href="${mailtoLink}" class="mailto-link">${linkText}</a>
            </div>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#mailto-notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'mailto-notification-styles';
        styles.textContent = `
            .mailto-link {
                display: inline-block;
                background: #667eea;
                color: white !important;
                padding: 0.5rem 1rem;
                border-radius: 6px;
                text-decoration: none;
                font-weight: 500;
                margin-top: 0.5rem;
                transition: all 0.3s ease;
            }
            
            .mailto-link:hover {
                background: #5a6fd8;
                transform: translateY(-1px);
            }
            
            .notification-info {
                border-left-color: #667eea;
                max-width: 450px;
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after configured time (longer for mailto)
    setTimeout(() => {
        removeNotification(notification);
    }, PortfolioConfig.animations.notifications.mailtoDisplayTime);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        removeNotification(notification);
    });
}

// Scroll to top functionality
function initScrollToTop() {
    // Create scroll to top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
    
    // Add styles
    if (!document.querySelector('#scroll-top-styles')) {
        const styles = document.createElement('style');
        styles.id = 'scroll-top-styles';
        styles.textContent = `
            .scroll-top-btn {
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                border: none;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.2rem;
                box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
                transition: all 0.3s ease;
                opacity: 0;
                visibility: hidden;
                z-index: 1000;
            }
            
            .scroll-top-btn.show {
                opacity: 1;
                visibility: visible;
            }
            
            .scroll-top-btn:hover {
                transform: translateY(-3px);
                box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
            }
            
            @media (max-width: 768px) {
                .scroll-top-btn {
                    bottom: 20px;
                    right: 20px;
                    width: 45px;
                    height: 45px;
                    font-size: 1rem;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(scrollTopBtn);
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > PortfolioConfig.ui.scrollToTop.showThreshold) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
    
    // Scroll to top functionality
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Typing animation for home section
function initTypingAnimation() {
    const subtitle = document.querySelector('.home-subtitle');
    if (subtitle) {
        const text = subtitle.textContent;
        const roles = PortfolioConfig.personal.roles;
        
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        function typeRole() {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                subtitle.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                subtitle.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }
            
            let typeSpeed = isDeleting ? 
                PortfolioConfig.animations.typingSpeed.deleting : 
                PortfolioConfig.animations.typingSpeed.normal;
            
            if (!isDeleting && charIndex === currentRole.length) {
                typeSpeed = PortfolioConfig.animations.typingSpeed.pauseAtEnd; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typeSpeed = PortfolioConfig.animations.typingSpeed.pauseBetweenRoles; // Pause before next role
            }
            
            setTimeout(typeRole, typeSpeed);
        }
        
        // Start typing animation after a delay
        setTimeout(typeRole, 1000);
    }
}

// Utility functions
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

// Performance optimization
function initPerformanceOptimizations() {
    // Lazy load images when implemented
    const images = document.querySelectorAll('img[data-src]');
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
    
    images.forEach(img => imageObserver.observe(img));
    
    // Preload critical resources
    const criticalLinks = document.querySelectorAll('link[rel="preload"]');
    criticalLinks.forEach(link => {
        if (!link.href) return;
        const preloadLink = document.createElement('link');
        preloadLink.rel = 'preload';
        preloadLink.href = link.href;
        preloadLink.as = link.dataset.as || 'style';
        document.head.appendChild(preloadLink);
    });
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', initPerformanceOptimizations);

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // In production, you might want to send this to an error tracking service
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }
});

// Enhanced accessibility
function initAccessibility() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#home';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    
    // Add skip link styles
    if (!document.querySelector('#accessibility-styles')) {
        const styles = document.createElement('style');
        styles.id = 'accessibility-styles';
        styles.textContent = `
            .skip-link {
                position: absolute;
                top: -40px;
                left: 6px;
                background: #000;
                color: #fff;
                padding: 8px;
                text-decoration: none;
                border-radius: 4px;
                z-index: 10000;
                transition: top 0.3s ease;
            }
            
            .skip-link:focus {
                top: 6px;
            }
            
            @media (prefers-reduced-motion: reduce) {
                * {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
                
                html {
                    scroll-behavior: auto !important;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add ARIA labels where needed
    const navToggle = document.getElementById('nav-toggle');
    if (navToggle && !navToggle.getAttribute('aria-label')) {
        navToggle.setAttribute('aria-label', 'Toggle navigation menu');
        navToggle.setAttribute('aria-expanded', 'false');
    }
}

// Initialize accessibility features
document.addEventListener('DOMContentLoaded', initAccessibility);

console.log('Portfolio JavaScript loaded successfully! 🚀');
