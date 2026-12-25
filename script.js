/* -------------------------------------------------------------
   B K R CONVENTION HALL - INTERACTIVE ACTIONS & ANIMATIONS
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Navigation Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    // 2. Mobile Menu Toggle
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburgerMenu.addEventListener('click', () => {
        hamburgerMenu.classList.toggle('active');
        navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerMenu.classList.remove('active');
            navMenu.classList.remove('open');
            
            // Set active class visually
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });


    // 3. Scroll-Triggered Animations (Intersection Observer)
    const animateElements = document.querySelectorAll('.animate-scroll');
    
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add class to trigger CSS transition
                entry.target.classList.add('animated');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12, // Trigger when 12% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Offset trigger point slightly
    });

    animateElements.forEach(element => {
        // Set fallback classes for older browsers
        if (!element.classList.contains('fade-up') && 
            !element.classList.contains('slide-right') && 
            !element.classList.contains('slide-left')) {
            element.classList.add('fade-up');
        }
        animationObserver.observe(element);
    });


    // 4. Interactive Gallery Filtering (Masonry)
    const galleryTabs = document.querySelectorAll('#gallery-tabs .tab-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filterValue = tab.getAttribute('data-filter');

            // Toggle active class on tabs
            galleryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            galleryItems.forEach(item => {
                // Check if element contains the filtered category
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    // Show item
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    // Hide item with transition
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 400);
                }
            });
        });
    });


    // 5. Events filtering
    const eventTabs = document.querySelectorAll('#event-tabs .tab-btn');
    const eventCards = document.querySelectorAll('.event-card');

    eventTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filterValue = tab.getAttribute('data-filter');

            eventTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            eventCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 400);
                }
            });
        });
    });


    // 6. Testimonials Slider
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    let currentSlide = 0;
    let autoSlideInterval;

    function showSlide(index) {
        // Handle overflow loops
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        // Toggle slides
        slides.forEach(slide => slide.classList.remove('active'));
        slides[currentSlide].classList.add('active');

        // Toggle dots
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentSlide].classList.add('active');
    }

    function startAutoSlide() {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 7000); // Shift slide every 7 seconds
    }

    // Carousel button click actions
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            showSlide(currentSlide + 1);
            startAutoSlide(); // Reset timer on click
        });

        prevBtn.addEventListener('click', () => {
            showSlide(currentSlide - 1);
            startAutoSlide(); // Reset timer on click
        });

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'));
                showSlide(index);
                startAutoSlide();
            });
        });

        // Initialize Carousel Auto-run
        startAutoSlide();
    }


    // 7. FAQ Accordion Action
    const faqTriggers = document.querySelectorAll('.faq-trigger');

    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const parent = trigger.parentElement;
            const content = parent.querySelector('.faq-content');
            const isOpen = parent.classList.contains('active');

            // Close all other open accordion panels (optional but clean)
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== parent && item.classList.contains('active')) {
                    item.classList.remove('active');
                    item.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
                    item.querySelector('.faq-content').style.maxHeight = '0';
                }
            });

            // Toggle selected panel
            if (isOpen) {
                parent.classList.remove('active');
                trigger.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = '0';
            } else {
                parent.classList.add('active');
                trigger.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });


    // 8. Premium Booking Enquiry Form & WhatsApp Handler
    const bookingForm = document.getElementById('booking-enquiry-form');
    const submitBtn = document.getElementById('submit-btn');
    const formSpinner = document.getElementById('form-spinner');
    const successOverlay = document.getElementById('form-success-overlay');
    const successPhoneSpan = document.getElementById('success-phone');
    const successCloseBtn = document.getElementById('success-close-btn');

    // Setup date restriction (prevent past booking dates)
    const dateInput = document.getElementById('form-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop native postbacks
            
            // Collect Form Values
            const nameVal = document.getElementById('form-name').value.trim();
            const phoneVal = document.getElementById('form-phone').value.trim();
            const dateVal = document.getElementById('form-date').value;
            const eventVal = document.getElementById('form-event-type').value;
            const guestsVal = document.getElementById('form-guests').value;
            const msgVal = document.getElementById('form-message').value.trim();

            let isValid = true;

            // Name Validation
            const nameGroup = document.getElementById('form-name').parentElement;
            if (!nameVal) {
                nameGroup.classList.add('invalid');
                isValid = false;
            } else {
                nameGroup.classList.remove('invalid');
            }

            // Phone Validation (simple 10-digit check)
            const phoneGroup = document.getElementById('form-phone').parentElement;
            const phonePattern = /^[6-9]\d{9}$/; // Indian standard phones
            if (!phoneVal || !phonePattern.test(phoneVal)) {
                phoneGroup.classList.add('invalid');
                isValid = false;
            } else {
                phoneGroup.classList.remove('invalid');
            }

            // Date Validation
            const dateGroup = document.getElementById('form-date').parentElement;
            if (!dateVal) {
                dateGroup.classList.add('invalid');
                isValid = false;
            } else {
                dateGroup.classList.remove('invalid');
            }

            // Event Type Validation
            const eventGroup = document.getElementById('form-event-type').parentElement;
            if (!eventVal) {
                eventGroup.classList.add('invalid');
                isValid = false;
            } else {
                eventGroup.classList.remove('invalid');
            }

            // Submit If Valid
            if (isValid) {
                // Trigger Button loading state
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;

                // Simulate luxurious API callback latency (1.5 seconds)
                setTimeout(() => {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;

                    // Display success modal
                    successPhoneSpan.textContent = phoneVal;
                    successOverlay.classList.add('show');
                    
                    // Reset Form controls
                    bookingForm.reset();

                    // Optional: Auto redirect to WhatsApp API for instant delivery
                    // We build a elegant message template for the user
                    const eventText = document.querySelector(`#form-event-type option[value="${eventVal}"]`).textContent;
                    const guestsText = document.querySelector(`#form-guests option[value="${guestsVal}"]`).textContent;
                    
                    const waMessage = encodeURIComponent(
                        `*New Hall Booking Inquiry*\n\n` +
                        `*Name:* ${nameVal}\n` +
                        `*Phone:* ${phoneVal}\n` +
                        `*Event:* ${eventText}\n` +
                        `*Date:* ${dateVal}\n` +
                        `*Guests:* ${guestsText}\n` +
                        `*Message:* ${msgVal || 'None'}`
                    );
                    
                    // After a short delay, open the WhatsApp link in a new tab so user gets immediate response
                    setTimeout(() => {
                        window.open(`https://wa.me/919629526645?text=${waMessage}`, '_blank');
                    }, 1200);

                }, 1500);
            }
        });

        // Close Success Modal Button
        if (successCloseBtn) {
            successCloseBtn.addEventListener('click', () => {
                successOverlay.classList.remove('show');
            });
        }

        // Live input cleaning to remove error states while typing
        const inputs = bookingForm.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                const group = input.parentElement;
                if (group.classList.contains('invalid')) {
                    group.classList.remove('invalid');
                }
            });
        });
    }

});
