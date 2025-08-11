document.addEventListener('DOMContentLoaded', function () {
    // Initialize AOS on all pages
    AOS.init({
        duration: 1000,
        once: true,
    });

    // Header Scroll Animation
    const header = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Initialize Swiper only if the container exists on the page
    const swiperContainer = document.querySelector('.swiper-container');
    if (swiperContainer) {
        const swiper = new Swiper(swiperContainer, {
            // Optional parameters
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            
            // If we need pagination
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },

            // Navigation arrows
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            on: {
                slideChangeTransitionStart: function () {
                    const activeSlide = this.slides[this.activeIndex];
                    const animatedElements = activeSlide.querySelectorAll('[data-aos]');
                    animatedElements.forEach(el => {
                        el.classList.remove('aos-animate');
                        el.classList.remove('aos-init');
                    });
                },
                slideChangeTransitionEnd: function () {
                    const activeSlide = this.slides[this.activeIndex];
                    const animatedElements = activeSlide.querySelectorAll('[data-aos]');
                     setTimeout(() => {
                        animatedElements.forEach(el => {
                            el.classList.add('aos-init');
                            el.classList.add('aos-animate');
                        });
                    }, 100);
                },
            }
        });
    }

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileNav.classList.toggle('active');
    });

    // Accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.parentElement;
            const accordionContent = header.nextElementSibling;

            // Toggle active class on header
            header.classList.toggle('active');

            // Toggle content visibility
            if (accordionContent.style.maxHeight) {
                accordionContent.style.maxHeight = null;
                accordionContent.style.padding = "0 20px";
            } else {
                accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
                accordionContent.style.padding = "20px";
            }
        });
    });

    // Lightbox Gallery
    const gallery = document.getElementById('lightgallery');
    if (gallery) {
        lightGallery(gallery, {
            selector: 'a',
            download: false,
            counter: false,
        });
    }

    // Product Search Functionality
    const searchInput = document.getElementById('productSearchInput');
    if (searchInput) {
        const productCards = document.querySelectorAll('.product-showcase-card');
        const noResultsMessage = document.getElementById('noResultsMessage');

        searchInput.addEventListener('keyup', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            let visibleProducts = 0;

            productCards.forEach(card => {
                const productName = card.querySelector('h3').textContent.toLowerCase();
                if (productName.includes(searchTerm)) {
                    card.style.display = 'block';
                    visibleProducts++;
                } else {
                    card.style.display = 'none';
                }
            });

            if (visibleProducts === 0) {
                noResultsMessage.style.display = 'block';
            } else {
                noResultsMessage.style.display = 'none';
            }
        });
    }
}); 