/* ============================================
   ATLAS WEAR – Script
   script.js
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* --- HEADER SCROLL --- */
    var header = document.getElementById('siteHeader');

    function handleHeaderScroll() {
        if (window.scrollY > 80) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    }
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });

    /* --- MOBILE MENU --- */
    var menuToggle = document.getElementById('menuToggle');
    var navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function () {
            var isOpen = navLinks.classList.contains('is-open');
            navLinks.classList.toggle('is-open');
            menuToggle.classList.toggle('is-active');
            menuToggle.setAttribute('aria-expanded', String(!isOpen));
            document.body.style.overflow = isOpen ? '' : 'hidden';
        });

        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('is-open');
                menuToggle.classList.remove('is-active');
                menuToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    /* --- SCROLL ANIMATIONS --- */
    var animatedElements = document.querySelectorAll('[data-animate]');

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

        animatedElements.forEach(function (el) { observer.observe(el); });
    } else {
        animatedElements.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* --- WHATSAPP FLOATING BUTTON --- */
    var whatsappFloat = document.getElementById('whatsappFloat');

    if (whatsappFloat) {
        function showWhatsApp() {
            if (window.scrollY > 400) {
                whatsappFloat.classList.add('is-visible');
            } else {
                whatsappFloat.classList.remove('is-visible');
            }
        }
        window.addEventListener('scroll', showWhatsApp, { passive: true });
        showWhatsApp();
    }

    /* --- TESTIMONIALS SLIDER --- */
    var sliderTrack = document.getElementById('sliderTrack');
    var sliderPrev = document.getElementById('sliderPrev');
    var sliderNext = document.getElementById('sliderNext');
    var sliderDotsContainer = document.getElementById('sliderDots');

    if (sliderTrack && sliderPrev && sliderNext && sliderDotsContainer) {
        var cards = sliderTrack.querySelectorAll('.testimonial-card');
        var currentSlide = 0;
        var slidesPerView = 1;
        var totalSlides = cards.length;
        var maxSlide = 0;
        var isDragging = false;
        var startX = 0;
        var currentX = 0;

        function updateSlidesPerView() {
            var w = window.innerWidth;
            if (w >= 1024) slidesPerView = 3;
            else if (w >= 768) slidesPerView = 2;
            else slidesPerView = 1;
            maxSlide = Math.max(0, totalSlides - slidesPerView);
            if (currentSlide > maxSlide) currentSlide = maxSlide;
        }

        function createDots() {
            sliderDotsContainer.innerHTML = '';
            for (var i = 0; i <= maxSlide; i++) {
                var dot = document.createElement('button');
                dot.classList.add('slider-dot');
                dot.setAttribute('aria-label', 'Ir para depoimento ' + (i + 1));
                if (i === currentSlide) dot.classList.add('is-active');
                (function (idx) {
                    dot.addEventListener('click', function () { goToSlide(idx); });
                })(i);
                sliderDotsContainer.appendChild(dot);
            }
        }

        function updateSlider() {
            var cardWidth = 100 / slidesPerView;
            sliderTrack.style.transform = 'translateX(-' + (currentSlide * cardWidth) + '%)';
            var dots = sliderDotsContainer.querySelectorAll('.slider-dot');
            dots.forEach(function (dot, i) {
                dot.classList.toggle('is-active', i === currentSlide);
            });
        }

        function goToSlide(index) {
            currentSlide = Math.max(0, Math.min(index, maxSlide));
            updateSlider();
        }

        function nextSlide() {
            if (currentSlide >= maxSlide) {
                goToSlide(0);
            } else {
                goToSlide(currentSlide + 1);
            }
        }

        function prevSlide() {
            if (currentSlide <= 0) {
                goToSlide(maxSlide);
            } else {
                goToSlide(currentSlide - 1);
            }
        }

        sliderNext.addEventListener('click', nextSlide);
        sliderPrev.addEventListener('click', prevSlide);

        // Touch support
        sliderTrack.addEventListener('touchstart', function (e) {
            isDragging = true;
            startX = e.touches[0].clientX;
        }, { passive: true });

        sliderTrack.addEventListener('touchmove', function (e) {
            if (!isDragging) return;
            currentX = e.touches[0].clientX;
        }, { passive: true });

        sliderTrack.addEventListener('touchend', function () {
            if (!isDragging) return;
            isDragging = false;
            var diff = startX - currentX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) nextSlide();
                else prevSlide();
            }
        });

        // Mouse drag
        sliderTrack.addEventListener('mousedown', function (e) {
            isDragging = true;
            startX = e.clientX;
            sliderTrack.style.cursor = 'grabbing';
        });

        window.addEventListener('mousemove', function (e) {
            if (!isDragging) return;
            currentX = e.clientX;
        });

        window.addEventListener('mouseup', function () {
            if (!isDragging) return;
            isDragging = false;
            sliderTrack.style.cursor = 'grab';
            var diff = startX - currentX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) nextSlide();
                else prevSlide();
            }
        });

        // Auto-play
        var autoplayInterval = setInterval(nextSlide, 5000);
        sliderTrack.addEventListener('mouseenter', function () { clearInterval(autoplayInterval); });
        sliderTrack.addEventListener('mouseleave', function () {
            autoplayInterval = setInterval(nextSlide, 5000);
        });

        // Init
        function initSlider() {
            updateSlidesPerView();
            createDots();
            updateSlider();
            cards.forEach(function (card) {
                card.style.flex = '0 0 ' + (100 / slidesPerView) + '%';
            });
        }

        initSlider();

        var resizeTimer;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(initSlider, 250);
        });
    }

    /* --- FAQ ACCORDION --- */
    var faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
        var summary = item.querySelector('.faq-question');
        var answer = item.querySelector('.faq-answer');

        // Initialize styles
        answer.style.maxHeight = '0';
        answer.style.opacity = '0';
        answer.style.overflow = 'hidden';
        answer.style.transition = 'max-height 0.35s ease, opacity 0.3s ease';

        summary.addEventListener('click', function (e) {
            e.preventDefault();

            // Close others
            faqItems.forEach(function (other) {
                if (other !== item && other.open) {
                    var otherAnswer = other.querySelector('.faq-answer');
                    otherAnswer.style.maxHeight = '0';
                    otherAnswer.style.opacity = '0';
                    setTimeout(function () { other.removeAttribute('open'); }, 300);
                }
            });

            if (item.open) {
                answer.style.maxHeight = '0';
                answer.style.opacity = '0';
                setTimeout(function () { item.removeAttribute('open'); }, 300);
            } else {
                item.setAttribute('open', '');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                answer.style.opacity = '1';
            }
        });
    });

    /* --- SMOOTH SCROLL --- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;

            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                var headerHeight = header ? header.offsetHeight : 0;
                var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });

    /* --- WHATSAPP LINK TRACKING (UTM-ready) --- */
    document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
        link.addEventListener('click', function () {
            if (typeof gtag === 'function') {
                gtag('event', 'whatsapp_click', {
                    event_category: 'engagement',
                    event_label: this.closest('section') ? this.closest('section').id || 'unknown' : 'float'
                });
            }
        });
    });

});
