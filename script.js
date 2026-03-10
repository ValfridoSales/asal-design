// Typing animation (Homepage only)
if (document.getElementById('typed-text')) {
    const text = "That's not all I do. Let me walk you through my work";
    const typingSpeed = 80;
    const deletingSpeed = 50;
    const pauseBeforeDelete = 2000;
    const pauseBeforeType = 500;
    
    let charIndex = 0;
    let isDeleting = false;
    const typedTextElement = document.getElementById('typed-text');

    function type() {
        if (!isDeleting && charIndex < text.length) {
            typedTextElement.textContent += text.charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else if (!isDeleting && charIndex === text.length) {
            setTimeout(() => {
                isDeleting = true;
                type();
            }, pauseBeforeDelete);
        } else if (isDeleting && charIndex > 0) {
            typedTextElement.textContent = text.substring(0, charIndex - 1);
            charIndex--;
            setTimeout(type, deletingSpeed);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            setTimeout(type, pauseBeforeType);
        }
    }

    setTimeout(type, 500);
}

// Background color transition on scroll (Homepage only)
if (document.querySelector('.hero')) {
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        const heroHeight = document.querySelector('.hero').offsetHeight;
        const projectsSection = document.querySelector('.projects-section');
        const projectsEnd = projectsSection.offsetTop + projectsSection.offsetHeight;
        const navbar = document.getElementById('navbar');
        
        // Change background color smoothly
        if (scrollPosition > heroHeight * 0.5 && scrollPosition < projectsEnd - 200) {
            document.body.style.backgroundColor = '#3B39FF';
            navbar.classList.add('scrolled');
        } else {
            document.body.style.backgroundColor = '#080808';
            navbar.classList.remove('scrolled');
        }
    });
}

// Testimonials rotation (Homepage only)
if (document.getElementById('testimonial-content')) {
    const testimonials = [
        {
            text: "Asal did a great job taking careful notes of the details we asked and provided many variation. She turned my thoughts into the interface and even suggested new features",
            name: "Valfrido Sales",
            role: "IT Analyst"
        },
        {
            text: "Working with Asal was an absolute pleasure. Her attention to detail and creative problem-solving made our project a huge success.",
            name: "Sarah Johnson",
            role: "Product Manager"
        },
        {
            text: "Asal's ability to translate complex requirements into intuitive designs is exceptional. She consistently exceeded our expectations.",
            name: "Michael Chen",
            role: "Tech Lead"
        }
    ];

    let currentTestimonial = 0;
    const testimonialContent = document.getElementById('testimonial-content');
    const testimonialText = document.getElementById('testimonial-text');
    const testimonialName = document.getElementById('testimonial-name');
    const testimonialRole = document.getElementById('testimonial-role');

    function updateTestimonial() {
        testimonialContent.classList.add('fade-out');
        
        setTimeout(() => {
            testimonialText.textContent = testimonials[currentTestimonial].text;
            testimonialName.textContent = testimonials[currentTestimonial].name;
            testimonialRole.textContent = testimonials[currentTestimonial].role;
            testimonialContent.classList.remove('fade-out');
            
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        }, 500);
    }

    // Initialize first testimonial
    updateTestimonial();
    
    // Rotate testimonials every 6 seconds
    setInterval(updateTestimonial, 12000);
}

// Contact form validation (Homepage only)
if (document.getElementById('contactForm')) {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    function checkFormValidity() {
        if (nameInput.value.trim() && emailInput.value.trim() && messageInput.value.trim()) {
            submitBtn.classList.add('active');
        } else {
            submitBtn.classList.remove('active');
        }
    }

    nameInput.addEventListener('input', checkFormValidity);
    emailInput.addEventListener('input', checkFormValidity);
    messageInput.addEventListener('input', checkFormValidity);

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (submitBtn.classList.contains('active')) {
            alert('Thank you for your message! I\'ll get back to you soon.');
            contactForm.reset();
            checkFormValidity();
        }
    });
}
// Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}