document.addEventListener('DOMContentLoaded', () => {
    // --- Dark Mode Logic ---
    const themeCheckbox = document.getElementById('checkbox');
    const body = document.body;

    // Check for saved theme preference
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        themeCheckbox.checked = true;
    }

    // Toggle theme
    themeCheckbox.addEventListener('change', () => {
        if (themeCheckbox.checked) {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            body.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    });

    // --- Sticky Navbar ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.height = '70px';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.height = '80px';
            navbar.style.boxShadow = 'var(--shadow)';
        }
    });

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealFunc = () => {
        revealElements.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealFunc);
    revealFunc(); // Run once on load

    // --- Testimonial Slider ---
    const track = document.getElementById('testimonialTrack');
    const slides = document.querySelectorAll('.testimonial-card');
    let currentSlide = 0;

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % slides.length;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    };

    setInterval(nextSlide, 5000); // Auto slide every 5s

    // --- Form Validation & Submission (Demo) ---
    const agentForm = document.getElementById('agentForm');
    const contactForm = document.getElementById('contactForm');

    const handleFormSubmit = (e, formName) => {
        e.preventDefault();
        alert(`Thank you! Your ${formName} submission has been received. (This is a demo)`);
        e.target.reset();
    };

    if (agentForm) agentForm.addEventListener('submit', (e) => handleFormSubmit(e, 'Agent Registration'));
    if (contactForm) contactForm.addEventListener('submit', (e) => handleFormSubmit(e, 'Contact'));

    // --- Smooth Scroll for Nav Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Dynamic Highest Rate Highlighting ---
    // (In a real app, this would process data from an API)
    const highlightHighest = () => {
        const cards = document.querySelectorAll('.rate-card');
        let maxRate = 0;
        let highestCard = null;

        cards.forEach(card => {
            card.classList.remove('highest');
            const priceText = card.querySelector('.price').innerText;
            const rate = parseFloat(priceText.replace('₹', '').split('/')[0]);
            if (rate > maxRate) {
                maxRate = rate;
                highestCard = card;
            }
        });

        if (highestCard) {
            highestCard.classList.add('highest');
            if (!highestCard.querySelector('.badge')) {
                const badge = document.createElement('div');
                badge.className = 'badge';
                badge.innerText = 'Highest Rate';
                highestCard.prepend(badge);
            }
        }
    };

    // --- Global contactAgent function ---
    window.contactAgent = (name) => {
        alert(`Connecting you to ${name}...`);
    };
});
