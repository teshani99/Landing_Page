document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Hamburger Menu Toggle using ES6
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navbarNav = document.getElementById('navbarNav');

    if (mobileMenuBtn && navbarNav) {
        mobileMenuBtn.addEventListener('click', () => {
            // Toggle Bootstrap's 'show' class
            navbarNav.classList.toggle('show');
        });
    }

    // Helper function to scroll to a section by ID
    const scrollToSection = (sectionId) => {
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            const navbarHeight = 80;
            const targetPosition = targetSection.offsetTop - navbarHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    };

    // Nav links: smooth scroll
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Only hijack the click if it's an anchor link on the same page
            if (href.startsWith('#')) {
                e.preventDefault();

                // Close mobile menu if open
                if (navbarNav && navbarNav.classList.contains('show')) {
                    navbarNav.classList.remove('show');
                }

                const targetId = href.replace('#', '');
                scrollToSection(targetId);

                // Update URL safely with hash
                history.pushState(null, null, href);
            }
        });
    });

    // Company Logo: click to scroll to top
    const brandLink = document.querySelector('.navbar-brand');
    if (brandLink) {
        brandLink.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            history.pushState(null, null, window.location.pathname);
        });
    }

    // Handle browser back/forward buttons with hashes
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.replace('#', '');
        if (hash) {
            scrollToSection(hash);
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    // On page load, if there's a hash, scroll to it
    if (window.location.hash) {
        const hash = window.location.hash.replace('#', '');
        setTimeout(() => scrollToSection(hash), 300);
    }

    // 2. Language Switcher Dropdown Interaction
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            langToggle.classList.toggle('open');
            // In a real app, this would show a dropdown menu
            // For now, it just rotates the arrow as visual feedback
        });
    }

    // 3. Swiper Initialization - Latest News
    const newsSwiper = new Swiper('.news-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            // when window width is >= 768px
            768: {
                slidesPerView: 2,
            },
            // when window width is >= 992px
            992: {
                slidesPerView: 3,
            }
        }
    });

    // 4. Swiper Initialization - Testimonials
    const testimonialSwiper = new Swiper('.testimonial-slider', {
        slidesPerView: 1,
        navigation: {
            nextEl: '.testimonials .swiper-button-next',
            prevEl: '.testimonials .swiper-button-prev',
        },
    });

    // 5. Sticky Navbar - Add dark background when scrolling past hero
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

});
