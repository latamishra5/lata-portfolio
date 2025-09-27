// Mobile Navigation Toggle
function toggleNav() {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navMenu = document.getElementById('nav-menu');
                const navToggle = document.getElementById('nav-toggle');
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });
}

// Update Active Navigation Link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const sectionHeight = section.offsetHeight;
            
            if (sectionTop <= 100 && sectionTop + sectionHeight > 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Scroll to Contact Section
function scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Download CV Function
function downloadCV() {
    // Create a mock CV download
    const link = document.createElement('a');
    link.href = 'Resume Lata.pdf'; // Replace with actual CV file path
    link.download = 'Resume Lata.pdf';
    link.click();
    
    // Show notification
    alert('CV download would start here. Please replace with actual CV file path.');
}

// Contact Form Handling
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Here you would typically send the form data to a server
            console.log('Form submitted:', { name, email, subject, message });
            
            // Show success message
            alert('Thank you for your message! I will get back to you soon.');
            
            // Reset form
            this.reset();
        });
    }
}

// Animate Skill Bars on Scroll
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 200);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => observer.observe(bar));
}

// Certificate Verification
function verifyCertificate(button) {
    const certificateCard = button.closest('.certificate-card');
    const certificateTitle = certificateCard.querySelector('.certificate-title').textContent;
    
    // Mock verification - in real implementation, this would open the verification URL
    alert(`Redirecting to verification page for: ${certificateTitle}`);
}

// Project Demo and Source Code Links
function openProjectDemo(button) {
    const projectCard = button.closest('.project-card');
    const projectTitle = projectCard.querySelector('.project-title').textContent;
    
    alert(`Opening demo for: ${projectTitle}`);
}

function openProjectSource(button) {
    const projectCard = button.closest('.project-card');
    const projectTitle = projectCard.querySelector('.project-title').textContent;
    
    alert(`Opening source code for: ${projectTitle}`);
}

// Initialize Lucide Icons
function initLucideIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Add scroll animations to cards
function initScrollAnimations() {
    const cards = document.querySelectorAll('.project-card, .certificate-card, .experience-content, .internship-content, .education-content');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
}

// Mobile Menu Styles
function addMobileMenuStyles() {
    const styleElement = document.createElement('style');
    styleElement.textContent = `
        @media (max-width: 768px) {
            .nav-menu {
                position: fixed;
                top: 70px;
                right: -100%;
                width: 100%;
                height: calc(100vh - 70px);
                background: var(--bg-primary);
                flex-direction: column;
                justify-content: flex-start;
                align-items: center;
                padding-top: 2rem;
                transition: right 0.3s ease;
                border-top: 1px solid var(--border-color);
                z-index: 999;
            }
            
            .nav-menu.active {
                right: 0;
            }
            
            .nav-menu .nav-link {
                font-size: 1.2rem;
                margin: 1rem 0;
            }
            
            .nav-toggle.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .nav-toggle.active span:nth-child(2) {
                opacity: 0;
            }
            
            .nav-toggle.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        }
    `;
    document.head.appendChild(styleElement);
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initSmoothScrolling();
    updateActiveNavLink();
    initContactForm();
    animateSkillBars();
    initScrollAnimations();
    initLucideIcons();
    addMobileMenuStyles();
    
    // Add click event to nav toggle
    const navToggle = document.getElementById('nav-toggle');
    if (navToggle) {
        navToggle.addEventListener('click', toggleNav);
    }
    
    // Add click events to certificate verify buttons
    document.querySelectorAll('.btn-verify').forEach(button => {
        button.addEventListener('click', () => verifyCertificate(button));
    });
    
    // Add click events to project buttons
    document.querySelectorAll('.project-card .btn-dark').forEach(button => {
        button.addEventListener('click', () => openProjectDemo(button));
    });
    
    document.querySelectorAll('.project-card .btn-secondary').forEach(button => {
        button.addEventListener('click', () => openProjectSource(button));
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});