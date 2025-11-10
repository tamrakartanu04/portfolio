// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

const music = document.getElementById("bg-music");
  let musicStarted = false;

  // Function to start playing
  function startMusic() {
    if (!musicStarted) {
      music.play()
        .then(() => {
          musicStarted = true;
          console.log("🎵 Music started!");
        })
        .catch(err => {
          console.warn("Autoplay blocked:", err);
        });
    }
  }

  // ✅ Detect various user interactions
  window.addEventListener("scroll", startMusic);
  window.addEventListener("click", startMusic);
  window.addEventListener("keydown", startMusic);
  window.addEventListener("touchstart", startMusic);

// Create Floating Dots Background - Very Subtle
function createFloatingDots() {
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'floating-dots';
    document.body.appendChild(dotsContainer);
    
    // Reduced number of dots for a cleaner look
    for (let i = 0; i < 15; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        dot.style.left = Math.random() * 100 + '%';
        dot.style.top = Math.random() * 100 + '%';
        dot.style.animationDelay = Math.random() * 20 + 's';
        dot.style.animationDuration = (Math.random() * 10 + 15) + 's';
        dotsContainer.appendChild(dot);
    }
}

// Initialize Floating Dots
createFloatingDots();

// Initialize Particles.js - Minimal and Subtle
particlesJS('particles-js', {
    particles: {
        number: {
            value: 20,
            density: {
                enable: true,
                value_area: 1200
            }
        },
        color: {
            value: "#888888"
        },
        shape: {
            type: "circle",
            stroke: {
                width: 0,
                color: "#000000"
            }
        },
        opacity: {
            value: 0.2,
            random: true,
            anim: {
                enable: false,
                speed: 1,
                opacity_min: 0.1,
                sync: false
            }
        },
        size: {
            value: 2,
            random: true,
            anim: {
                enable: false,
                speed: 40,
                size_min: 0.1,
                sync: false
            }
        },
        line_linked: {
            enable: false,
            distance: 150,
            color: "#888888",
            opacity: 0.1,
            width: 1
        },
        move: {
            enable: true,
            speed: 0.5,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false,
            attract: {
                enable: false,
                rotateX: 600,
                rotateY: 1200
            }
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: {
                enable: false
            },
            onclick: {
                enable: false
            },
            resize: true
        }
    },
    retina_detect: true
});

// Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Active Navigation Link
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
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

// Initialize Typed.js for Hero Section
window.addEventListener('load', () => {
    const typedElement = document.getElementById('typed-text');
    
    if (typedElement && typeof Typed !== 'undefined') {
        // Wait a bit after greeting appears
        setTimeout(() => {
            new Typed('#typed-text', {
                strings: [
                    "So let's start — I'm Tanu Tamrakar 👩‍💻",
                    "I'm a passionate Computer Science student",
                    "A problem solver",
                    "And a creative web developer."
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 1000,
                loop: false,
                showCursor: true,
                cursorChar: '|',
                fadeOut: false
            });
        }, 1500);
    }
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Smooth scroll animations with GSAP
gsap.utils.toArray('.section').forEach((section, i) => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power2.out'
    });
});

// Skill Category Filtering
const categoryButtons = document.querySelectorAll('.category-btn');
const skillCards = document.querySelectorAll('.skill-card');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const category = button.getAttribute('data-category');
        
        skillCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (category === 'all' || cardCategory === category) {
                gsap.to(card, {
                    opacity: 1,
                    scale: 1,
                    display: 'block',
                    duration: 0.3,
                    ease: 'power2.out'
                });
            } else {
                gsap.to(card, {
                    opacity: 0,
                    scale: 0.8,
                    display: 'none',
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });
    });
});

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };
        
        // Show success message (you can integrate with a backend service)
        alert('Thank you for your message! I will get back to you soon.');
        
        // Reset form
        contactForm.reset();
        
        // Optional: Send to backend
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(formData)
        // });
    });
}

// Animated input borders
const formGroups = document.querySelectorAll('.form-group');

formGroups.forEach(group => {
    const input = group.querySelector('input, textarea');
    const border = group.querySelector('.input-border');
    
    if (input && border) {
        input.addEventListener('focus', () => {
            gsap.to(border, {
                width: '100%',
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                gsap.to(border, {
                    width: '0%',
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });
    }
});

// Project Card Flip Animation
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card.querySelector('.project-front'), {
            rotationY: 180,
            duration: 0.6,
            ease: 'power2.inOut'
        });
        gsap.to(card.querySelector('.project-back'), {
            rotationY: 0,
            duration: 0.6,
            ease: 'power2.inOut'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card.querySelector('.project-front'), {
            rotationY: 0,
            duration: 0.6,
            ease: 'power2.inOut'
        });
        gsap.to(card.querySelector('.project-back'), {
            rotationY: -180,
            duration: 0.6,
            ease: 'power2.inOut'
        });
    });
});

// Social Links Hover Animation
const socialLinks = document.querySelectorAll('.social-link');

socialLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        gsap.to(link, {
            scale: 1.1,
            rotation: 360,
            duration: 0.5,
            ease: 'power2.out'
        });
    });
    
    link.addEventListener('mouseleave', () => {
        gsap.to(link, {
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: 'power2.out'
        });
    });
});

// Parallax effect for hero section
gsap.to('.hero-left', {
    scrollTrigger: {
        trigger: '.home-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    },
    y: 50,
    ease: 'none'
});

// Add scroll-based animations
gsap.utils.toArray('.skill-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        scale: 0.8,
        rotation: -10,
        duration: 0.6,
        delay: i * 0.1,
        ease: 'back.out(1.7)'
    });
});

// Achievement items animation
gsap.utils.toArray('.achievement-item').forEach((item, i) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        x: i % 2 === 0 ? -100 : 100,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power2.out'
    });
});

// Initialize page load animation
window.addEventListener('load', () => {
    gsap.from('.hero-left', {
        opacity: 0,
        x: -50,
        duration: 1,
        ease: 'power2.out'
    });
    
    gsap.from('.hero-right', {
        opacity: 0,
        x: 50,
        duration: 1,
        ease: 'power2.out',
        delay: 0.3
    });
});

