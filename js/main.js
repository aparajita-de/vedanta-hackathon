// Vedanta - Main JavaScript
// Interactive features for the landing page

document.addEventListener('DOMContentLoaded', () => {
    
    // Smooth scroll for anchor links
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
    
    // Parallax effect on rings
    const ringsContainer = document.querySelector('.rings-container');
    if (ringsContainer) {
        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            const moveX = (clientX - innerWidth / 2) / 50;
            const moveY = (clientY - innerHeight / 2) / 50;
            
            ringsContainer.style.transform = `translate(${moveX}px, ${moveY}px)`;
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
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    document.querySelectorAll('.animate-slide-up, .animate-slide-left, .animate-slide-right, .animate-scale-in').forEach(el => {
        observer.observe(el);
    });
    
    // Rank card hover effects
    const rankCards = document.querySelectorAll('.rank-card');
    rankCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // Counter animation for stats
    const stats = document.querySelectorAll('.stat-number');
    const animateCounter = (element, target) => {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 20);
    };
    
    // Stats observer
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statElements = entry.target.querySelectorAll('[data-count]');
                statElements.forEach(el => {
                    const target = parseInt(el.getAttribute('data-count'));
                    animateCounter(el, target);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
    
    // Glitch effect on hover for title
    const glitchTitle = document.querySelector('.gradient-text');
    if (glitchTitle) {
        glitchTitle.addEventListener('mouseenter', function() {
            this.classList.add('animate-glitch');
            setTimeout(() => {
                this.classList.remove('animate-glitch');
            }, 300);
        });
    }
    
    // Particle generation (subtle background effect)
    const createParticle = () => {
        const particle = document.createElement('div');
        particle.className = 'absolute w-1 h-1 bg-purple-400/20 rounded-full pointer-events-none';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `particle-${Math.floor(Math.random() * 3) + 1} ${3 + Math.random() * 4}s ease-out infinite`;
        document.querySelector('.fixed.inset-0.pointer-events-none').appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 7000);
    };
    
    // Generate particles periodically
    setInterval(createParticle, 2000);
    
    // Navbar scroll effect
    let lastScroll = 0;
    const navbar = document.querySelector('nav');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('glass-card-heavy');
        } else {
            navbar.classList.remove('glass-card-heavy');
        }
        
        lastScroll = currentScroll;
    });
    
    // Reveal text animation
    const revealText = () => {
        const elements = document.querySelectorAll('.text-reveal');
        elements.forEach(el => {
            el.classList.add('animate-text-reveal');
        });
    };
    
    // Mobile menu toggle (if needed)
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Tooltip initialization
    const tooltips = document.querySelectorAll('[data-tooltip]');
    tooltips.forEach(tooltip => {
        tooltip.classList.add('tooltip');
    });
    
    // Loading animation
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        revealText();
    });
    
    console.log('%c Vedanta · Preserving Institutional Memory ', 'background: linear-gradient(135deg, #8b5cf6, #ec4899); color: white; font-size: 14px; padding: 4px 8px; border-radius: 4px;');
    console.log('%c Hackathon 2026 · CEMK · Team IGNITE ', 'background: #0a0a0f; color: #a78bfa; font-size: 12px; padding: 2px 6px; border-radius: 2px;');
});

// Handle image lazy loading
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// Smooth parallax for background elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach(el => {
        const speed = el.dataset.speed || 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        init: () => console.log('Vedanta initialized')
    };
}