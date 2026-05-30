/* ============================================================
   KIT PAUSA — MAIN JAVASCRIPT
   Landing Page Interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {
    initHeaderScroll();
    initMobileNav();
    initSmoothScroll();
    initFAQAccordion();
    initDepoimentosCarousel();
    initLeadForm();
    initScrollReveal();
    initParallax();
});

/* -------------------- HEADER SCROLL -------------------- */
function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });
}

/* -------------------- MOBILE NAVIGATION -------------------- */
function initMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const navMobile = document.getElementById('navMobile');
    if (!navToggle || !navMobile) return;

    navToggle.addEventListener('click', function() {
        navMobile.classList.toggle('active');
        document.body.style.overflow = navMobile.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile nav when clicking a link
    const mobileLinks = navMobile.querySelectorAll('a');
    mobileLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navMobile.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* -------------------- SMOOTH SCROLL -------------------- */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* -------------------- FAQ ACCORDION -------------------- */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function(item) {
        const question = item.querySelector('.faq-question');
        if (!question) return;

        question.addEventListener('click', function() {
            const isOpen = item.classList.contains('open');

            // Close all other items
            faqItems.forEach(function(otherItem) {
                if (otherItem !== item) {
                    otherItem.classList.remove('open');
                    otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                }
            });

            // Toggle current item
            item.classList.toggle('open');
            question.setAttribute('aria-expanded', !isOpen);
        });
    });
}

/* -------------------- DEPOIMENTOS CAROUSEL -------------------- */
function initDepoimentosCarousel() {
    const carousel = document.getElementById('depoimentosCarousel');
    if (!carousel) return;

    const cards = carousel.querySelectorAll('.depoimento-card');
    const dots = carousel.querySelectorAll('.dot');
    let currentIndex = 0;
    let autoPlayInterval;

    function showCard(index) {
        cards.forEach(function(card, i) {
            card.classList.toggle('active', i === index);
        });
        dots.forEach(function(dot, i) {
            dot.classList.toggle('active', i === index);
        });
        currentIndex = index;
    }

    function nextCard() {
        const next = (currentIndex + 1) % cards.length;
        showCard(next);
    }

    // Dot clicks
    dots.forEach(function(dot, index) {
        dot.addEventListener('click', function() {
            showCard(index);
            resetAutoPlay();
        });
    });

    // Auto-play
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextCard, 5000);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    startAutoPlay();

    // Pause on hover
    carousel.addEventListener('mouseenter', function() {
        clearInterval(autoPlayInterval);
    });

    carousel.addEventListener('mouseleave', function() {
        startAutoPlay();
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                // Swipe left - next
                nextCard();
            } else {
                // Swipe right - previous
                const prev = (currentIndex - 1 + cards.length) % cards.length;
                showCard(prev);
            }
            resetAutoPlay();
        }
    }
}

/* -------------------- LEAD FORM -------------------- */
function initLeadForm() {
    const form = document.getElementById('leadForm');
    const success = document.getElementById('formSuccess');
    if (!form || !success) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('leadEmail').value.trim();
        if (!email || !isValidEmail(email)) {
            showFormError('Por favor, insira um e-mail válido.');
            return;
        }

        // Simulate form submission
        // In production, replace with actual Supabase/EmailJS integration
        submitLead(email);
    });

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showFormError(message) {
        const emailInput = document.getElementById('leadEmail');
        emailInput.style.borderColor = '#e74c3c';
        emailInput.setAttribute('placeholder', message);

        setTimeout(function() {
            emailInput.style.borderColor = '';
            emailInput.setAttribute('placeholder', 'Seu melhor e-mail');
        }, 3000);
    }

    function submitLead(email) {
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(function() {
            // Hide form, show success
            form.style.display = 'none';
            success.classList.add('active');

            // Log lead (replace with actual API call)
            console.log('Lead capturado:', {
                email: email,
                source: 'lead_magnet_pausa',
                product_interest: 'kit_pausa',
                created_at: new Date().toISOString()
            });

            // TODO: Integrate with Supabase
            // const supabase = createClient('URL', 'ANON_KEY');
            // await supabase.from('leads_pausa').insert([{
            //   email,
            //   source: 'lead_magnet_pausa',
            //   product_interest: 'kit_pausa',
            //   created_at: new Date()
            // }]);
        }, 1500);
    }
}

/* -------------------- SCROLL REVEAL (AOS-like) -------------------- */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('[data-aos]');
    if (!revealElements.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                // Add delay if specified
                const delay = entry.target.getAttribute('data-aos-delay');
                if (delay) {
                    setTimeout(function() {
                        entry.target.classList.add('aos-animate');
                    }, parseInt(delay));
                } else {
                    entry.target.classList.add('aos-animate');
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(function(el) {
        observer.observe(el);
    });
}

/* -------------------- PARALLAX HERO -------------------- */
function initParallax() {
    const hero = document.querySelector('.hero');
    const lavenderElements = document.querySelectorAll('.lavender-decor');
    if (!hero || !lavenderElements.length) return;

    // Skip on mobile
    if (window.innerWidth < 768) return;

    window.addEventListener('scroll', function() {
        const scrollY = window.pageYOffset;
        const heroHeight = hero.offsetHeight;

        if (scrollY < heroHeight) {
            const parallaxValue = scrollY * 0.3;
            lavenderElements.forEach(function(el, index) {
                const direction = index % 2 === 0 ? 1 : -1;
                el.style.transform = 'translateY(' + (parallaxValue * direction) + 'px)';
            });
        }
    }, { passive: true });
}

/* -------------------- UTILITY FUNCTIONS -------------------- */

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            func.apply(context, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(function() {
                inThrottle = false;
            }, limit);
        }
    };
}
