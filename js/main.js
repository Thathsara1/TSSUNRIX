// ============================================
// TSSUNRIX WEBSITE - COMPLETE JAVASCRIPT
// Developed by Pasindu Thathsara
// Version: 2.0 - Fixed Image Visibility
// ============================================

// ============================================
// LOAD EMAILJS SCRIPT
// ============================================
// Add EmailJS SDK
const emailJSScript = document.createElement('script');
emailJSScript.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
emailJSScript.onload = function() {
    // Load EmailJS config after SDK loads
    const configScript = document.createElement('script');
    configScript.src = 'js/emailjs-config.js';
    document.body.appendChild(configScript);
};
document.head.appendChild(emailJSScript);

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // 1. MOBILE NAVIGATION TOGGLE
    // ============================================
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Animate hamburger menu
            const bars = document.querySelectorAll('.nav-toggle .bar');
            if (navMenu.classList.contains('active')) {
                if (bars[0]) bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (bars[1]) bars[1].style.opacity = '0';
                if (bars[2]) bars[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                if (bars[0]) bars[0].style.transform = 'none';
                if (bars[1]) bars[1].style.opacity = '1';
                if (bars[2]) bars[2].style.transform = 'none';
            }
        });
    }
    
    // ============================================
    // 2. SMOOTH SCROLLING FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    // Close mobile menu if open
                    if (navMenu && navMenu.classList.contains('active')) {
                        navMenu.classList.remove('active');
                        // Reset hamburger icon
                        const bars = document.querySelectorAll('.nav-toggle .bar');
                        if (bars[0]) bars[0].style.transform = 'none';
                        if (bars[1]) bars[1].style.opacity = '1';
                        if (bars[2]) bars[2].style.transform = 'none';
                    }
                }
            }
        });
    });
    
    // ============================================
    // 3. NAVBAR SCROLL EFFECT
    // ============================================
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    
    // ============================================
    // 4. SET ACTIVE NAV LINK BASED ON CURRENT PAGE
    // ============================================
    const currentPage = window.location.pathname.split('/').pop() || 'index.php';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (currentPage === linkPage || 
            (currentPage === 'index.php' && linkPage === 'index.php') ||
            (currentPage === '' && linkPage === 'index.php')) {
            link.classList.add('active');
        }
    });
    
    // ============================================
    // 5. TYPING ANIMATION FOR HERO SECTION
    // ============================================
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && !heroTitle.hasAttribute('data-typed')) {
        const originalText = heroTitle.innerText;
        heroTitle.setAttribute('data-typed', 'true');
        heroTitle.innerText = '';
        let index = 0;
        
        function typeWriter() {
            if (index < originalText.length) {
                heroTitle.innerHTML += originalText.charAt(index);
                index++;
                setTimeout(typeWriter, 80);
            }
        }
        
        // Start typing animation only on homepage
        if (window.location.pathname.includes('index.php') || window.location.pathname === '/' || window.location.pathname === '') {
            typeWriter();
        } else {
            heroTitle.innerText = originalText;
        }
    }
    
    // ============================================
    // 6. COUNTER ANIMATION FUNCTION
    // ============================================
    function animateCounter(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentValue = Math.floor(progress * (end - start) + start);
            element.innerText = currentValue;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // Start counters when in view
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stats = document.querySelectorAll('.metric-num, .stat-number');
                stats.forEach(stat => {
                    const value = parseInt(stat.innerText);
                    if (!isNaN(value) && !stat.hasAttribute('data-animated')) {
                        stat.setAttribute('data-animated', 'true');
                        animateCounter(stat, 0, value, 2000);
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const heroMetrics = document.querySelector('.hero-metrics');
    if (heroMetrics) statsObserver.observe(heroMetrics);
    
    // ============================================
    // 7. SCROLL REVEAL ANIMATIONS (FIXED - NO IMAGES AFFECTED)
    // ============================================
    const revealOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);
    
    // Elements to reveal on scroll (EXCLUDING images)
    const revealElements = document.querySelectorAll(
        '.service-neo-card, .value-neo-box, .executive-glass-card, ' +
        '.step-card-wrapper, .portfolio-card-secure, .service-detailed-item, ' +
        '.mv-glass-tile, .founder-card-layout, .tech-pill'
    );
    
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });
    
    // Add revealed class styles
    const revealStyles = document.createElement('style');
    revealStyles.textContent = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(revealStyles);
    
    // ============================================
    // 8. PORTFOLIO FILTER - FULLY FUNCTIONAL
    // ============================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    let portfolioItems = document.querySelectorAll('.portfolio-matrix-item, .portfolio-item');
    
    if (filterButtons.length > 0 && portfolioItems.length > 0) {
        console.log('✅ Portfolio filter initialized with', portfolioItems.length, 'items');
        
        // Store original display state
        portfolioItems.forEach(item => {
            item.style.display = 'block';
            item.style.opacity = '1';
            item.style.visibility = 'visible';
            item.style.transform = 'scale(1)';
        });
        
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                console.log('🔍 Filtering by:', filterValue);
                
                let visibleCount = 0;
                const itemsArray = Array.from(portfolioItems);
                
                itemsArray.forEach((item, index) => {
                    const itemCategory = item.getAttribute('data-category');
                    
                    if (filterValue === 'all' || itemCategory === filterValue) {
                        // Show matching items
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                            item.style.visibility = 'visible';
                        }, 50 * visibleCount);
                        visibleCount++;
                    } else {
                        // Hide non-matching items
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        item.style.visibility = 'hidden';
                        setTimeout(() => {
                            if (item.getAttribute('data-category') !== filterValue && filterValue !== 'all') {
                                item.style.display = 'none';
                            }
                        }, 300);
                    }
                });
                
                console.log(`✅ Showing ${visibleCount} out of ${portfolioItems.length} items`);
            });
        });
    } else {
        console.log('Portfolio filter not needed on this page');
    }
    
    // Watch for dynamically added portfolio items
    const portfolioObserver = new MutationObserver(() => {
        portfolioItems = document.querySelectorAll('.portfolio-matrix-item, .portfolio-item');
        console.log('🔄 Portfolio items updated:', portfolioItems.length);
    });
    
    if (portfolioItems.length > 0) {
        portfolioObserver.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
    
    // ============================================
    // 9. FORM VALIDATION
    // ============================================
    const contactForm = document.querySelector('.cyber-form-secure');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = contactForm.querySelector('input[name="name"]');
            const email = contactForm.querySelector('input[name="email"]');
            const phone = contactForm.querySelector('input[name="phone"]');
            const service = contactForm.querySelector('select[name="service"]');
            const message = contactForm.querySelector('textarea[name="message"]');
            
            let hasError = false;
            
            // Validate name
            if (!name.value.trim()) {
                showError(name, 'Please enter your name');
                hasError = true;
            } else {
                clearError(name);
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                showError(email, 'Please enter a valid email address');
                hasError = true;
            } else {
                clearError(email);
            }
            
            // Validate phone (optional)
            if (phone && phone.value.trim() && !/^[\d\s\+\(\)\-]{10,}$/.test(phone.value)) {
                showError(phone, 'Please enter a valid phone number');
                hasError = true;
            } else if (phone) {
                clearError(phone);
            }
            
            // Validate service
            if (service && !service.value) {
                showError(service, 'Please select a service');
                hasError = true;
            } else if (service) {
                clearError(service);
            }
            
            // Validate message
            if (!message.value.trim()) {
                showError(message, 'Please enter your message');
                hasError = true;
            } else {
                clearError(message);
            }
            
            if (!hasError) {
                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'cyber-alert alert-success';
                successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! We\'ll get back to you soon.';
                contactForm.insertBefore(successMsg, contactForm.firstChild);
                
                // Reset form
                contactForm.reset();
                
                // Remove success message after 5 seconds
                setTimeout(() => {
                    if (successMsg && successMsg.remove) {
                        successMsg.remove();
                    }
                }, 5000);
                
                console.log('Form submitted successfully');
            }
        });
    }
    
    // Helper functions for form validation
    function showError(field, message) {
        if (!field) return;
        field.style.borderColor = '#dc3545';
        let error = field.parentElement.querySelector('.error-message');
        if (!error) {
            error = document.createElement('small');
            error.className = 'error-message';
            error.style.color = '#dc3545';
            error.style.fontSize = '0.75rem';
            error.style.marginTop = '0.25rem';
            error.style.display = 'block';
            field.parentElement.appendChild(error);
        }
        error.textContent = message;
    }
    
    function clearError(field) {
        if (!field) return;
        field.style.borderColor = '';
        const error = field.parentElement.querySelector('.error-message');
        if (error) {
            error.remove();
        }
    }
    
    // ============================================
    // 10. IMAGE HANDLING - FIXED FOR VISIBILITY
    // ============================================
    
    // Make sure all images are visible immediately
    const allImages = document.querySelectorAll('img');
    allImages.forEach(img => {
        img.style.opacity = '1';
        img.style.visibility = 'visible';
        img.classList.add('loaded');
        
        // Handle any images that might not have loaded yet
        if (!img.complete) {
            img.addEventListener('load', function() {
                this.style.opacity = '1';
                this.classList.add('loaded');
            });
        }
    });
    
    // Handle hero background images
    const heroBgImages = document.querySelectorAll('.hero-mesh-bg, .hero-main-img, .portfolio-display-img');
    heroBgImages.forEach(img => {
        img.style.opacity = '1';
        img.style.display = 'block';
        img.style.visibility = 'visible';
    });
    
    // Lazy loading for images with data-src attribute
    const lazyImages = document.querySelectorAll('img[data-src]');
    if (lazyImages.length > 0) {
        const lazyImageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        img.classList.add('loaded');
                        img.style.opacity = '1';
                    }
                    lazyImageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            lazyImageObserver.observe(img);
        });
    }
    
    // ============================================
    // 11. DYNAMIC YEAR IN FOOTER
    // ============================================
    const footerYear = document.querySelector('.footer-bottom-bar p, .footer-bottom p');
    if (footerYear) {
        const year = new Date().getFullYear();
        footerYear.innerHTML = footerYear.innerHTML.replace(/202[4-5]/g, year);
    }
    
    // ============================================
    // 12. BACK TO TOP BUTTON
    // ============================================
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.classList.add('back-to-top');
    document.body.appendChild(backToTop);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ============================================
    // 13. ADDITIONAL CSS STYLES
    // ============================================
    const additionalStyles = document.createElement('style');
    additionalStyles.textContent = `
        /* Back to Top Button */
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: linear-gradient(135deg, #ff3333 0%, #cc0000 100%);
            border: none;
            color: white;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            z-index: 1000;
            box-shadow: 0 4px 15px rgba(255, 51, 51, 0.3);
            font-size: 1.2rem;
        }
        
        .back-to-top.show {
            opacity: 1;
            visibility: visible;
        }
        
        .back-to-top:hover {
            transform: translateY(-5px) scale(1.05);
            box-shadow: 0 8px 25px rgba(255, 51, 51, 0.5);
        }
        
        /* Image Loading - FIXED: Images visible by default */
        img {
            opacity: 1 !important;
            transition: opacity 0.3s ease;
            max-width: 100%;
            height: auto;
        }
        
        img.loaded {
            opacity: 1 !important;
        }
        
        /* Hero images specific */
        .hero-main-img,
        .hero-mesh-bg,
        .portfolio-display-img,
        .executive-avatar {
            opacity: 1 !important;
            visibility: visible !important;
            display: block;
        }
        
        /* Portfolio Filter Animations */
        .portfolio-matrix-item, .portfolio-item {
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        /* Portfolio Grid Layout */
        .portfolio-matrix-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
            gap: 2rem;
            min-height: 400px;
        }
        
        /* Form Input Focus Effects */
        .cyber-form-input:focus,
        .cyber-form-textarea:focus,
        .cyber-form-select:focus {
            border-color: #ff3333;
            box-shadow: 0 0 0 3px rgba(255, 51, 51, 0.1);
            outline: none;
        }
        
        /* Hover Effects */
        .service-neo-card,
        .portfolio-card-secure,
        .executive-glass-card {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .service-neo-card:hover,
        .portfolio-card-secure:hover,
        .executive-glass-card:hover {
            transform: translateY(-8px);
        }
        
        /* Mobile Menu Animation */
        .nav-menu {
            transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .nav-toggle .bar {
            transition: all 0.3s ease;
        }
        
        /* Scrollbar Styling */
        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }
        
        ::-webkit-scrollbar-track {
            background: #1a1a20;
        }
        
        ::-webkit-scrollbar-thumb {
            background: #ff3333;
            border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
            background: #ff4d4d;
        }
        
        /* Selection Color */
        ::selection {
            background: rgba(255, 51, 51, 0.3);
            color: #ffffff;
        }
        
        ::-moz-selection {
            background: rgba(255, 51, 51, 0.3);
            color: #ffffff;
        }
        
        /* Smooth Page Transitions */
        main {
            animation: fadeInPage 0.5s ease;
        }
        
        @keyframes fadeInPage {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        /* Alert Messages */
        .cyber-alert {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 1rem 1.25rem;
            border-radius: 12px;
            font-size: 0.95rem;
            font-weight: 600;
            margin-bottom: 1.5rem;
            border: 1px solid transparent;
        }
        
        .cyber-alert.alert-success {
            background-color: rgba(40, 167, 69, 0.1);
            border-color: rgba(40, 167, 69, 0.3);
            color: #28a745;
        }
        
        .cyber-alert.alert-error {
            background-color: rgba(220, 53, 69, 0.1);
            border-color: rgba(220, 53, 69, 0.3);
            color: #dc3545;
        }
        
        /* Error message styling */
        .error-message {
            color: #dc3545;
            font-size: 0.75rem;
            margin-top: 0.25rem;
            display: block;
        }
        
        /* Responsive fixes */
        @media (max-width: 768px) {
            .portfolio-matrix-grid {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            
            .back-to-top {
                bottom: 20px;
                right: 20px;
                width: 40px;
                height: 40px;
                font-size: 1rem;
            }
        }
        
        /* Loading animation for lazy images */
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        img[data-src] {
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        img[data-src].loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(additionalStyles);
    
    // ============================================
    // 14. PRELOADER
    // ============================================
    const preloader = document.createElement('div');
    preloader.classList.add('preloader');
    preloader.innerHTML = `
        <div class="preloader-content">
            <div class="preloader-logo">TSS<span>UNRIX</span></div>
            <div class="loader"></div>
            <div class="preloader-text">Loading innovative solutions...</div>
        </div>
    `;
    document.body.appendChild(preloader);
    
    // Add preloader styles
    const preloaderStyles = document.createElement('style');
    preloaderStyles.textContent = `
        .preloader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: #0a0a0c;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease, visibility 0.5s ease;
        }
        
        .preloader-content {
            text-align: center;
        }
        
        .preloader-logo {
            font-size: 2rem;
            font-weight: 800;
            margin-bottom: 1.5rem;
            background: linear-gradient(135deg, #ffffff 0%, #ff3333 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .preloader-logo span {
            background: linear-gradient(135deg, #ff3333 0%, #ff6666 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .loader {
            width: 50px;
            height: 50px;
            border: 3px solid rgba(255, 51, 51, 0.2);
            border-top-color: #ff3333;
            border-radius: 50%;
            margin: 0 auto 1rem;
            animation: spin 1s linear infinite;
        }
        
        .preloader-text {
            color: #9ca3af;
            font-size: 0.85rem;
            letter-spacing: 1px;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(preloaderStyles);
    
    // Remove preloader after page load
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            setTimeout(() => {
                if (preloader && preloader.remove) {
                    preloader.remove();
                }
            }, 500);
        }, 800);
    });
    
    // ============================================
    // 15. INTERSECTION OBSERVER FOR STATISTICS
    // ============================================
    const statNumbers = document.querySelectorAll('.stat-number, .metric-num, .counter');
    const statObserver2 = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const targetValue = parseInt(element.innerText);
                if (!isNaN(targetValue) && !element.hasAttribute('data-counted')) {
                    element.setAttribute('data-counted', 'true');
                    animateCounter(element, 0, targetValue, 2000);
                }
                statObserver2.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        if (stat && !stat.hasAttribute('data-counted')) {
            statObserver2.observe(stat);
        }
    });
    
    // ============================================
    // 16. CONSOLE LOG FOR DEVELOPER
    // ============================================
    console.log('%c TSSUNRIX Website | Developed by Pasindu Thathsara ', 
                'background: #ff3333; color: #ffffff; font-size: 14px; font-weight: bold; padding: 10px 15px; border-radius: 5px; font-family: monospace;');
    
    console.log('%c Website Features:', 
                'color: #ff3333; font-size: 12px; font-weight: bold;');
    console.log('✓ Modern responsive design');
    console.log('✓ Portfolio filtering system');
    console.log('✓ Smooth scroll animations');
    console.log('✓ Form validation');
    console.log('✓ Lazy loading images');
    console.log('✓ Interactive UI components');
    console.log('✓ All images visible by default');
    
    // ============================================
    // 17. FIX FOR MISSING DATA-CATEGORY ATTRIBUTES
    // ============================================
    const portfolioItemsWithMissingAttr = document.querySelectorAll('.portfolio-matrix-item, .portfolio-item');
    portfolioItemsWithMissingAttr.forEach(item => {
        if (!item.hasAttribute('data-category')) {
            // Set default category based on content
            const tag = item.querySelector('.project-mini-tag');
            if (tag) {
                const tagText = tag.innerText.toLowerCase();
                if (tagText.includes('web')) item.setAttribute('data-category', 'web');
                else if (tagText.includes('mobile')) item.setAttribute('data-category', 'mobile');
                else if (tagText.includes('software')) item.setAttribute('data-category', 'software');
                else item.setAttribute('data-category', 'all');
            } else {
                item.setAttribute('data-category', 'all');
            }
        }
    });
    
    // ============================================
    // 18. RESIZE HANDLER FOR MOBILE MENU
    // ============================================
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > 1024 && navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                // Reset hamburger icon
                const bars = document.querySelectorAll('.nav-toggle .bar');
                if (bars[0]) bars[0].style.transform = 'none';
                if (bars[1]) bars[1].style.opacity = '1';
                if (bars[2]) bars[2].style.transform = 'none';
            }
        }, 250);
    });
    
    // ============================================
    // 19. ENSURE ALL HERO IMAGES ARE VISIBLE
    // ============================================
    const ensureImagesVisible = () => {
        const heroImages = document.querySelectorAll('.hero-section img, .hero-image img, .hero-mesh-bg, .hero-main-img');
        heroImages.forEach(img => {
            img.style.opacity = '1';
            img.style.visibility = 'visible';
            img.style.display = 'block';
        });
    };
    
    // Run immediately and after a short delay
    ensureImagesVisible();
    setTimeout(ensureImagesVisible, 100);
    setTimeout(ensureImagesVisible, 500);
    
    // ============================================
    // 20. ADD HOVER EFFECTS FOR BETTER UX
    // ============================================
    const allCards = document.querySelectorAll('.service-neo-card, .portfolio-card-secure, .executive-glass-card');
    allCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
    
}); // End of DOMContentLoaded

// ============================================
// 21. EXPORT FUNCTIONS FOR GLOBAL USE
// ============================================
window.TSSUNRIX = {
    filterPortfolio: (category) => {
        const buttons = document.querySelectorAll('.filter-btn');
        buttons.forEach(btn => {
            if (btn.getAttribute('data-filter') === category) {
                btn.click();
            }
        });
    },
    scrollToSection: (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    },
    showNotification: (message, type = 'success') => {
        const notification = document.createElement('div');
        notification.className = `cyber-alert alert-${type}`;
        notification.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.zIndex = '10000';
        notification.style.maxWidth = '300px';
        document.body.appendChild(notification);
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification && notification.remove) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
    },
    refreshImages: () => {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.style.opacity = '1';
            img.style.visibility = 'visible';
        });
    }
};

// ============================================
// 22. ADDITIONAL SAFETY FOR IMAGES ON PAGE LOAD
// ============================================
window.addEventListener('load', function() {
    // Final check to ensure all images are visible
    const allImagesOnPage = document.querySelectorAll('img');
    allImagesOnPage.forEach(img => {
        img.style.opacity = '1';
        img.style.visibility = 'visible';
        if (!img.complete) {
            img.onload = function() {
                this.style.opacity = '1';
            };
        }
    });
    
    // Remove any inline styles that might hide images
    const styleSheets = document.styleSheets;
    for (let i = 0; i < styleSheets.length; i++) {
        try {
            const rules = styleSheets[i].cssRules || styleSheets[i].rules;
            for (let j = 0; j < rules.length; j++) {
                if (rules[j].selectorText && rules[j].selectorText.includes('img')) {
                    if (rules[j].style.opacity === '0') {
                        rules[j].style.opacity = '1';
                    }
                }
            }
        } catch(e) {
            // Cross-origin stylesheet access error, ignore
        }
    }
});