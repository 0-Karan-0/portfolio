gsap.registerPlugin(ScrollTrigger);

const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    const speed = 0.15;

    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;

    if (cursorDot && cursorOutline) {
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;

        cursorOutline.style.left = `${cursorX}px`;
        cursorOutline.style.top = `${cursorY}px`;
    }

    requestAnimationFrame(animateCursor);
}

animateCursor();

let isHovering = false;
document.querySelectorAll('a, button').forEach(element => {
    element.addEventListener('mouseenter', () => {
        if (!isHovering) {
            isHovering = true;
            gsap.to([cursorDot, cursorOutline], {
                scale: 1.5,
                duration: 0.3,
                ease: "power2.out"
            });
        }
    });
    element.addEventListener('mouseleave', () => {
        if (isHovering) {
            isHovering = false;
            gsap.to([cursorDot, cursorOutline], {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        }
    });
});

const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle?.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
});

gsap.from('.hero-greeting', {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.2,
    ease: "power3.out"
});

gsap.from('.hero-name', {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.4,
    ease: "power3.out"
});

gsap.from('.hero-role', {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.6,
    ease: "power3.out"
});

gsap.from('.hero-description', {
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 0.8,
    ease: "power2.out"
});

gsap.from('.hero-cta', {
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 1,
    ease: "power2.out"
});

gsap.from('.hero-tag', {
    opacity: 0,
    scale: 0.8,
    duration: 0.8,
    delay: 0.1,
    ease: "back.out(1.7)"
});

gsap.from('.floating-card', {
    opacity: 0,
    scale: 0,
    rotation: -180,
    duration: 1,
    stagger: 0.2,
    delay: 1.2,
    ease: "back.out(1.7)"
});

gsap.from('.code-display', {
    opacity: 0,
    x: 100,
    rotation: 10,
    duration: 1,
    delay: 1.5,
    ease: "power3.out"
});

gsap.from('.stat-item', {
    scrollTrigger: {
        trigger: '.hero-stats',
        start: 'top 80%',
        toggleActions: "play none none reverse"
    },
    opacity: 0,
    scale: 0.5,
    y: 50,
    duration: 0.8,
    stagger: 0.2,
    ease: "back.out(1.7)"
});

const counters = document.querySelectorAll('.stat-number');
counters.forEach(counter => {
    const target = counter.innerText;
    const isPercent = target.includes('%');
    const isPlus = target.includes('+');
    const numericValue = parseFloat(target);

    ScrollTrigger.create({
        trigger: counter,
        start: 'top 80%',
        onEnter: () => {
            let current = 0;
            const increment = numericValue / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= numericValue) {
                    counter.innerText = target;
                    clearInterval(timer);
                } else {
                    counter.innerText = Math.floor(current) + (isPercent ? '%' : isPlus ? '+' : '');
                }
            }, 30);
        },
        once: true
    });
});

gsap.utils.toArray('.section-header').forEach(header => {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            toggleActions: "play none none reverse"
        }
    });

    tl.from(header.querySelector('.section-number'), {
        opacity: 0,
        x: -100,
        rotation: -45,
        duration: 1,
        ease: "power3.out"
    })
    .from(header.querySelector('.section-title'), {
        opacity: 0,
        x: 50,
        duration: 1,
        ease: "power3.out"
    }, "-=0.7");
});

const aboutTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: '.about-content',
        start: 'top 70%',
        toggleActions: "play none none reverse"
    }
});

aboutTimeline
    .from('.about-text', {
        opacity: 0,
        x: -100,
        duration: 1,
        ease: "power3.out"
    })
    .from('.about-education', {
        opacity: 0,
        x: 100,
        duration: 1,
        ease: "power3.out"
    }, "-=0.7");

gsap.utils.toArray('.education-item').forEach((item, index) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: -50,
        rotation: -5,
        duration: 0.8,
        delay: index * 0.1,
        ease: "power2.out"
    });
});

gsap.utils.toArray('.skill-category').forEach((category, index) => {
    gsap.from(category, {
        scrollTrigger: {
            trigger: category,
            start: 'top 85%',
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 80,
        scale: 0.9,
        duration: 0.8,
        delay: index * 0.1,
        ease: "back.out(1.7)"
    });
});

gsap.utils.toArray('.timeline-item').forEach((item) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        start: 'top 90%',
        toggleActions: "play none none reverse",
      }
    });

    tl.from(item.querySelector('.timeline-marker'), {
      scale: 0,
      duration: 0.5,
      ease: "back.out(3)"
    })
    .from(item.querySelector('.timeline-content'), {
      opacity: 1,
      x: -30,
      duration: 1,
      ease: "power3.out"
    }, "-=0.3");
  });

gsap.utils.toArray('.project-card').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 100,
        rotation: 5,
        scale: 0.9,
        duration: 1,
        delay: index * 0.1,
        ease: "power3.out"
    });
});

gsap.utils.toArray('.contact-method').forEach((method, index) => {
    gsap.from(method, {
        scrollTrigger: {
            trigger: method,
            start: 'top 85%',
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: -80,
        duration: 0.8,
        delay: index * 0.15,
        ease: "power3.out"
    });
});

gsap.from('.footer-content', {
    scrollTrigger: {
        trigger: '.footer',
        start: 'top 90%',
        toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 50,
    duration: 1,
    ease: "power2.out"
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                duration: 1.2,
                scrollTo: {
                    y: target,
                    offsetY: 80
                },
                ease: "power3.inOut"
            });
        }
    });
});

ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1,
    onUpdate: (self) => {
        gsap.to('.hero-visual', {
            y: self.progress * 150,
            opacity: 1 - self.progress * 0.5,
            duration: 0
        });
    }
});

gsap.to('.floating-card', {
    y: "random(-20, 20)",
    x: "random(-10, 10)",
    rotation: "random(-5, 5)",
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: {
        each: 0.3,
        repeat: -1,
        yoyo: true
    }
});

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        gsap.to(navbar, {
            background: 'rgba(10, 10, 10, 0.95)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            duration: 0.3
        });
    } else {
        gsap.to(navbar, {
            background: 'rgba(10, 10, 10, 0.8)',
            boxShadow: 'none',
            duration: 0.3
        });
    }
});

document.querySelectorAll('.skill-category').forEach(category => {
    category.addEventListener('mouseenter', () => {
        gsap.to(category, {
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out"
        });
        gsap.to(category.querySelector('.category-icon'), {
            rotation: 360,
            duration: 0.6,
            ease: "power2.out"
        });
    });

    category.addEventListener('mouseleave', () => {
        gsap.to(category, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
        });
    });
});

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            y: -10,
            duration: 0.3,
            ease: "power2.out"
        });
        gsap.to(card.querySelector('.project-image'), {
            scale: 1.05,
            duration: 0.5,
            ease: "power2.out"
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            y: 0,
            duration: 0.3,
            ease: "power2.out"
        });
        gsap.to(card.querySelector('.project-image'), {
            scale: 1,
            duration: 0.5,
            ease: "power2.out"
        });
    });
});

document.querySelectorAll('.education-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        gsap.to(item, {
            x: 10,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    item.addEventListener('mouseleave', () => {
        gsap.to(item, {
            x: 0,
            duration: 0.3,
            ease: "power2.out"
        });
    });
});

document.querySelectorAll('.timeline-content').forEach(content => {
    content.addEventListener('mouseenter', () => {
        gsap.to(content, {
            x: 10,
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    content.addEventListener('mouseleave', () => {
        gsap.to(content, {
            x: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
        });
    });
});

gsap.utils.toArray('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', () => {
        gsap.to(tag, {
            scale: 1.1,
            duration: 0.2,
            ease: "back.out(2)"
        });
    });

    tag.addEventListener('mouseleave', () => {
        gsap.to(tag, {
            scale: 1,
            duration: 0.2,
            ease: "power2.out"
        });
    });
});

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= (sectionTop - 200)) {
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

gsap.to('.code-line', {
    opacity: 0.5,
    duration: 0.8,
    stagger: {
        each: 0.5,
        repeat: -1,
        yoyo: true
    },
    ease: "power1.inOut"
});

const createParticles = () => {
    const hero = document.querySelector('.hero');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: rgba(0, 255, 136, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        hero.appendChild(particle);

        gsap.to(particle, {
            y: `+=${Math.random() * 300 - 150}`,
            x: `+=${Math.random() * 300 - 150}`,
            opacity: 0,
            duration: Math.random() * 4 + 2,
            repeat: -1,
            ease: "sine.inOut",
            delay: Math.random() * 2
        });
    }
};

createParticles();

gsap.to('.status-dot', {
    scale: 1.3,
    opacity: 0.5,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        gsap.to(btn, {
            scale: 1.05,
            duration: 0.3,
            ease: "back.out(2)"
        });
    });

    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
        });
    });
});

gsap.to('.logo-bracket', {
    color: '#00ccff',
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});

console.log('%c Portfolio Loaded Successfully! ', 'background: linear-gradient(135deg, #00ff88, #00ccff); color: #000; padding: 10px 20px; font-size: 16px; font-weight: bold;');
console.log('%c Built with GSAP & Modern Web Technologies', 'color: #00ff88; font-size: 12px;');
