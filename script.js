// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.scrollY > 50 ? navbar.classList.add('scrolled') : navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Function to scroll to a specific section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Slider functionality
const sliderTrack = document.getElementById('sliderTrack'),
      slides = sliderTrack ? Array.from(sliderTrack.children) : [],
      indicatorsContainer = document.getElementById('indicators');

let currentIndex = 0,
    autoPlayInterval;

// Create slide indicators
function createIndicators() {
    if (!indicatorsContainer || !slides.length) return;
    const fragment = document.createDocumentFragment();
    slides.forEach((slide, index) => {
        const indicator = document.createElement('div');
        indicator.classList.add('indicator');
        if (index === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => {
            goToSlide(index);
            stopAutoPlay();
            startAutoPlay();
        });
        fragment.appendChild(indicator);
    });
    indicatorsContainer.appendChild(fragment);
}

// Update active indicator
function updateIndicators() {
    if (!indicatorsContainer) return;
    Array.from(indicatorsContainer.children).forEach((indicator, index) => {
        index === currentIndex ? indicator.classList.add('active') : indicator.classList.remove('active');
    });
}

// Go to specific slide
function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    slides[currentIndex].classList.remove('active');
    currentIndex = index;
    sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    slides[currentIndex].classList.add('active');
    updateIndicators();
}

// Next slide
function nextSlide() {
    const nextIndex = (currentIndex + 1) % slides.length;
    goToSlide(nextIndex);
}

// Previous slide
function prevSlide() {
    const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
    goToSlide(prevIndex);
}

// Start auto-play
function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(nextSlide, 7000);
}

// Stop auto-play
function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

// Initialize slider
if (sliderTrack && indicatorsContainer) {
    createIndicators();
    startAutoPlay();
}

// Pause auto-play on hover
const sliderContainer = document.querySelector('.slider-container');
if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopAutoPlay);
    sliderContainer.addEventListener('mouseleave', startAutoPlay);
}

// chuyển đổi menu Hamburger 
const hamburgerMenu = document.getElementById('hamburgerMenu'),
      navLinks = document.getElementById('navLinks');

if (hamburgerMenu && navLinks) {
    hamburgerMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close menu function
function closeMenu() {
    if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }
}

// Intersection Observer for visibility animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
},
observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('visible')) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.container, .card, .experience-item, .gallery-item, .faq-item, .contact-form, .contact-info').forEach(el => {
    observer.observe(el);
});

// Animation Observer for slides
const animationObserverOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
},
animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.classList.contains('slide') && !entry.target.classList.contains('active')) {
            entry.target.classList.add('active');
        } else if (!entry.isIntersecting && entry.target.classList.contains('active')) {
            entry.target.classList.remove('active');
        }
    });
}, animationObserverOptions);

document.querySelectorAll('.slide').forEach(slide => {
    animationObserver.observe(slide);
});

// Touch events for slider
let touchStartX = 0,
    touchStartY = 0;

if (sliderContainer) {
    sliderContainer.addEventListener('touchstart', e => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        stopAutoPlay();
    }, { passive: true });
    sliderContainer.addEventListener('touchend', e => {
        const touchEndX = e.changedTouches[0].clientX,
              touchEndY = e.changedTouches[0].clientY,
              deltaX = touchStartX - touchEndX,
              deltaY = touchStartY - touchEndY;
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 30) {
            deltaX > 0 ? nextSlide() : prevSlide();
        }
        startAutoPlay();
    }, { passive: true });
}

// FAQ toggle
document.querySelectorAll('.faq-item h3').forEach((header) => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        item.classList.toggle('active');
    });
});

// Navbar active link on scroll
const navLinkAnchors = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

const navObserverOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
};

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinkAnchors.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, navObserverOptions);

sections.forEach(section => {
    navObserver.observe(section);
});
