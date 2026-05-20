// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation & Counters
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const runCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            counter.innerText = Math.ceil(current) + "+";
            requestAnimationFrame(updateCounter);
        } else {
            counter.innerText = target + (target === 100 ? "%" : "+");
        }
    };
    updateCounter();
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // If it's a counter, trigger animation
            if(entry.target.classList.contains('stat-item') || entry.target.querySelector('.counter')) {
                const counterElement = entry.target.querySelector('.counter') || entry.target;
                if(counterElement.classList.contains('counter') && !counterElement.classList.contains('counted')) {
                    counterElement.classList.add('counted');
                    runCounter(counterElement);
                }
            }

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-up').forEach(element => {
    observer.observe(element);
});

// Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');

mobileBtn.addEventListener('click', () => {
    alert("Silakan hubungi kami via WhatsApp untuk pemesanan atau konsultasi.");
});
