// GDG RCOEM Website JavaScript - Complete Version with Fixed FAQ

class GDGWebsite {
    constructor() {
        this.currentTheme = 'light';
        this.init();
    }

    init() {
        this.setupThemeToggle();
        this.setupMobileMenu();
        this.setupSmoothScrolling();
        this.setupScrollAnimations();
        this.setupButtonInteractions();
        this.setupFAQAccordion();
    }

    // Theme Toggle Functionality
    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = themeToggle.querySelector('.theme-toggle__icon');
        
        // Set initial theme
        this.setTheme('light');

        themeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
            this.setTheme(newTheme);
        });
    }

    setTheme(theme) {
        this.currentTheme = theme;
        document.documentElement.setAttribute('data-color-scheme', theme);
        const themeIcon = document.querySelector('.theme-toggle__icon');
        
        if (theme === 'dark') {
            themeIcon.textContent = '☀️';
        } else {
            themeIcon.textContent = '🌙';
        }
        
        // Force a repaint
        document.body.style.transition = 'background-color 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    }

    // Mobile Menu Functionality
    setupMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');

        hamburger.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.toggleMobileMenu();
        });

        // Close menu when clicking on nav links
        const navLinks = navMenu.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                this.closeMobileMenu();
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                this.closeMobileMenu();
            }
        });
    }

    toggleMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    }

    closeMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }

    // Smooth Scrolling for Navigation Links
    setupSmoothScrolling() {
        const navLinks = document.querySelectorAll('.nav__link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const href = link.getAttribute('href');
                
                if (href === '#home') {
                    // Scroll to top for home
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                } else if (href === '#events') {
                    // Scroll to community section for events
                    const eventsSection = document.querySelector('.community-section');
                    if (eventsSection) {
                        this.scrollToSection(eventsSection);
                    }
                } else if (href === '#contact') {
                    // Scroll to footer for contact
                    const footerSection = document.querySelector('.comprehensive-footer');
                    if (footerSection) {
                        this.scrollToSection(footerSection);
                    }
                } else {
                    // For other navigation items, scroll to about section
                    const aboutSection = document.getElementById('about') || document.querySelector('.about');
                    if (aboutSection) {
                        this.scrollToSection(aboutSection);
                    }
                }
            });
        });

        // Handle scroll arrow click
        const scrollArrow = document.querySelector('.scroll-arrow');
        if (scrollArrow) {
            scrollArrow.addEventListener('click', (e) => {
                e.preventDefault();
                const aboutSection = document.getElementById('about') || document.querySelector('.about');
                if (aboutSection) {
                    this.scrollToSection(aboutSection);
                }
            });
            
            scrollArrow.style.cursor = 'pointer';
        }
    }

    scrollToSection(section) {
        const headerHeight = 70;
        const targetPosition = section.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }

    // Scroll Animations
    setupScrollAnimations() {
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

        // Animate various elements
        const animatedElements = [
            '.feature',
            '.about__content',
            '.section-content',
            '.stat-item',
            '.tech-card',
            '.event-card',
            '.faq-item'
        ];

        animatedElements.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach((element, index) => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                element.style.transition = `all 0.6s ease ${index * 0.1}s`;
                observer.observe(element);
            });
        });
    }

    // FAQ Accordion Functionality - FIXED
    setupFAQAccordion() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            
            if (question && answer) {
                // Set initial state
                answer.style.maxHeight = '0px';
                answer.style.overflow = 'hidden';
                answer.style.transition = 'max-height 0.3s ease';
                
                question.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const isActive = item.classList.contains('active');
                    
                    // Close all other FAQ items first
                    faqItems.forEach(otherItem => {
                        if (otherItem !== item) {
                            otherItem.classList.remove('active');
                            const otherAnswer = otherItem.querySelector('.faq-answer');
                            if (otherAnswer) {
                                otherAnswer.style.maxHeight = '0px';
                            }
                        }
                    });
                    
                    // Toggle current item
                    if (isActive) {
                        // Close current item
                        item.classList.remove('active');
                        answer.style.maxHeight = '0px';
                    } else {
                        // Open current item
                        item.classList.add('active');
                        answer.style.maxHeight = answer.scrollHeight + 20 + 'px'; // Add some padding
                    }
                });

                // Make it accessible via keyboard
                question.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        question.click();
                    }
                });

                // Ensure button is focusable
                question.setAttribute('tabindex', '0');
                question.style.cursor = 'pointer';
            }
        });
    }

    // Button Interactions
    setupButtonInteractions() {
        const joinButton = document.querySelector('.hero__cta');
        
        if (joinButton) {
            joinButton.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Add click animation
                joinButton.style.transform = 'translateY(-2px) scale(0.98)';
                
                setTimeout(() => {
                    joinButton.style.transform = 'translateY(-2px) scale(1)';
                }, 150);

                // Show engagement message
                this.showJoinMessage();
            });
            
            joinButton.style.cursor = 'pointer';
        }

        // Add hover effects to cards
        const cards = document.querySelectorAll('.tech-card, .event-card, .stat-item');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-4px)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
            });
        });

        // Add hover effects to illustration icons
        const icons = document.querySelectorAll('.icon');
        icons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                icon.style.transform = 'scale(1.2) translateY(-5px)';
                icon.style.transition = 'all 0.3s ease';
            });

            icon.addEventListener('mouseleave', () => {
                icon.style.transform = 'scale(1) translateY(0)';
            });
        });

        // Add click effects to social links
        const socialLinks = document.querySelectorAll('.social-link');
        socialLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Add click animation
                link.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    link.style.transform = 'scale(1)';
                }, 150);

                // Show placeholder message for social links
                this.showSocialMessage(link.querySelector('.social-text').textContent);
            });
        });
    }

    showJoinMessage() {
        // Remove any existing message
        const existingMessage = document.querySelector('.join-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create and show a temporary message
        const message = document.createElement('div');
        message.className = 'join-message';
        message.innerHTML = `
            <div class="join-message__content">
                <h3>Thanks for your interest! 🎉</h3>
                <p>We'll be in touch with more information about joining GDG RCOEM.</p>
                <button class="join-message__close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;
        
        this.showModal(message, '#4285F4');

        // Remove after 4 seconds
        setTimeout(() => {
            if (document.body.contains(message)) {
                this.hideModal(message);
            }
        }, 4000);
    }

    showSocialMessage(platform) {
        // Remove any existing message
        const existingMessage = document.querySelector('.social-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create and show a temporary message
        const message = document.createElement('div');
        message.className = 'social-message';
        message.innerHTML = `
            <div class="social-message__content">
                <h3>Follow us on ${platform}! 📱</h3>
                <p>Our ${platform} page will be available soon. Stay tuned for updates!</p>
                <button class="social-message__close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;
        
        this.showModal(message, '#34A853');

        // Remove after 3 seconds
        setTimeout(() => {
            if (document.body.contains(message)) {
                this.hideModal(message);
            }
        }, 3000);
    }

    showModal(modal, borderColor) {
        // Style the modal
        modal.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0);
            background: var(--color-surface);
            border: 2px solid ${borderColor};
            border-radius: 12px;
            padding: 24px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            z-index: 1001;
            text-align: center;
            max-width: 400px;
            min-width: 300px;
            transition: all 0.3s ease;
            color: var(--color-text);
            backdrop-filter: blur(4px);
        `;

        // Style the close button
        const closeButtonStyle = `
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: var(--color-text-secondary);
            transition: all 0.2s ease;
        `;

        document.body.appendChild(modal);
        
        const closeButton = modal.querySelector('[class$="__close"]');
        if (closeButton) {
            closeButton.style.cssText = closeButtonStyle;
            closeButton.addEventListener('mouseenter', () => {
                closeButton.style.backgroundColor = 'var(--color-secondary)';
                closeButton.style.borderRadius = '50%';
            });
            closeButton.addEventListener('mouseleave', () => {
                closeButton.style.backgroundColor = 'transparent';
            });
        }
        
        // Animate in
        setTimeout(() => {
            modal.style.transform = 'translate(-50%, -50%) scale(1)';
        }, 10);

        // Allow clicking outside to close
        setTimeout(() => {
            const closeHandler = (e) => {
                if (!modal.contains(e.target)) {
                    this.hideModal(modal);
                    document.removeEventListener('click', closeHandler);
                }
            };
            document.addEventListener('click', closeHandler);
        }, 100);
    }

    hideModal(modal) {
        modal.style.transform = 'translate(-50%, -50%) scale(0)';
        setTimeout(() => {
            if (document.body.contains(modal)) {
                modal.remove();
            }
        }, 300);
    }

    // Counter animation for statistics
    animateCounters() {
        const counters = document.querySelectorAll('.stat-value');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const originalText = counter.textContent;
                    const target = parseInt(originalText.replace(/\D/g, ''));
                    let count = 0;
                    const increment = target / 50;
                    
                    const updateCounter = () => {
                        if (count < target) {
                            count += increment;
                            const suffix = originalText.includes('+') ? '+' : '';
                            const prefix = originalText.includes('K') ? 'K' : '';
                            counter.textContent = Math.ceil(count) + prefix + suffix;
                            setTimeout(updateCounter, 40);
                        } else {
                            counter.textContent = originalText; // Keep original format
                        }
                    };
                    
                    updateCounter();
                    observer.unobserve(counter);
                }
            });
        });

        counters.forEach(counter => observer.observe(counter));
    }
}

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const website = new GDGWebsite();
    
    // Additional initialization
    setTimeout(() => {
        website.animateCounters();
    }, 500);
});

// Handle page visibility change for animations
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        // Re-trigger animations when page becomes visible
        const animatedElements = document.querySelectorAll('.feature, .tech-card, .event-card');
        animatedElements.forEach(element => {
            element.style.animation = 'none';
            element.offsetHeight; // Trigger reflow
            element.style.animation = null;
        });
    }
});

// Smooth scroll behavior for hash links
window.addEventListener('hashchange', () => {
    const hash = window.location.hash;
    if (hash) {
        const element = document.querySelector(hash);
        if (element) {
            const headerHeight = 70;
            const targetPosition = element.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }
});

// Easter egg functionality
let clickCount = 0;
const initEasterEgg = () => {
    const logo = document.querySelector('.nav__logo');

    if (logo) {
        logo.addEventListener('click', () => {
            clickCount++;
            
            if (clickCount === 5) {
                // Easter egg: Google colors animation
                logo.style.background = 'linear-gradient(45deg, #4285F4, #EA4335, #FBBC05, #34A853)';
                logo.style.webkitBackgroundClip = 'text';
                logo.style.webkitTextFillColor = 'transparent';
                logo.style.backgroundClip = 'text';
                logo.style.animation = 'rainbow 2s infinite';
                
                // Add rainbow animation
                if (!document.querySelector('#rainbow-style')) {
                    const style = document.createElement('style');
                    style.id = 'rainbow-style';
                    style.textContent = `
                        @keyframes rainbow {
                            0% { filter: hue-rotate(0deg); }
                            100% { filter: hue-rotate(360deg); }
                        }
                    `;
                    document.head.appendChild(style);
                }
                
                // Show easter egg message
                const message = document.createElement('div');
                message.innerHTML = `
                    <div style="text-align: center;">
                        <h3>🎉 Easter Egg Found! 🎉</h3>
                        <p>You discovered our hidden Google rainbow! 🌈</p>
                        <button onclick="this.parentElement.parentElement.remove()" style="
                            background: #4285F4;
                            color: white;
                            border: none;
                            padding: 8px 16px;
                            border-radius: 6px;
                            cursor: pointer;
                            margin-top: 12px;
                        ">Cool!</button>
                    </div>
                `;
                
                const website = new GDGWebsite();
                website.showModal(message, '#4285F4');
                
                setTimeout(() => {
                    logo.style.background = '';
                    logo.style.webkitBackgroundClip = '';
                    logo.style.webkitTextFillColor = '';
                    logo.style.backgroundClip = '';
                    logo.style.animation = '';
                    logo.style.color = '#4285F4';
                    clickCount = 0;
                }, 4000);
            }
        });
    }
};

// Initialize easter egg when DOM is ready
document.addEventListener('DOMContentLoaded', initEasterEgg);

// Keyboard accessibility
document.addEventListener('keydown', (e) => {
    // Close modals on Escape key
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('[class$="-message"]');
        modals.forEach(modal => modal.remove());
    }
});

// Performance optimization: Disable animations for users who prefer reduced motion
const optimizeAnimations = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (reducedMotion) {
        // Disable animations for users who prefer reduced motion
        const style = document.createElement('style');
        style.textContent = `
            *, *::before, *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        `;
        document.head.appendChild(style);
    }
};

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', optimizeAnimations);