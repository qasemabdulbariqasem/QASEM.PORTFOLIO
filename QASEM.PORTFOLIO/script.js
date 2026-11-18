// ----------------------------------------------------
// Init Libraries safely
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    // Init AOS Animations
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 50
        });
    }

    // Init Vanilla Tilt 3D Effect
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".js-tilt"), {
            max: 10,
            speed: 300,
            glare: true,
            "max-glare": 0.12
        });
    }
});

// ----------------------------------------------------
// 0. Dark / Light Theme Toggle System
// ----------------------------------------------------
const themeToggleBtn = document.getElementById('themeToggle');
const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
const savedTheme = localStorage.getItem('selectedTheme');

if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    if (themeIcon) {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        
        if (themeIcon) {
            if (isLight) {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            } else {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
        }
        
        localStorage.setItem('selectedTheme', isLight ? 'light' : 'dark');
    });
}

// ----------------------------------------------------
// 1. Custom Cursor & Glow Follower
// ----------------------------------------------------
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
const mouseGlow = document.querySelector('.mouse-glow');

if (window.innerWidth > 768) {
    window.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        if (cursorDot) {
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        }

        if (cursorOutline) {
            cursorOutline.animate(
                { left: `${mouseX}px`, top: `${mouseY}px` },
                { duration: 300, fill: "forwards" }
            );
        }

        if (mouseGlow) {
            mouseGlow.style.left = `${mouseX}px`;
            mouseGlow.style.top = `${mouseY}px`;
        }
    });
}

// ----------------------------------------------------
// 2. Fast Portfolio Filter System
// ----------------------------------------------------
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (filterValue === 'all' || cardCategory === filterValue) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });

        setTimeout(() => {
            if (typeof AOS !== 'undefined') {
                AOS.refresh();
            }
        }, 100);
    });
});

// ----------------------------------------------------
// 3. FAQ Accordion Handler
// ----------------------------------------------------
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
        setTimeout(() => { 
            if (typeof AOS !== 'undefined') AOS.refresh(); 
        }, 300);
    });
});

// ----------------------------------------------------
// 4. Dynamic WhatsApp Form Submission
// ----------------------------------------------------
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('clientName').value;
        const phone = document.getElementById('clientPhone').value;
        const service = document.getElementById('serviceType').value;
        const details = document.getElementById('projectDetails').value;

        const messageText = 
`مرحباً أستاذ قاسم، أريد طلب تصميم جديد:
- الاسم / المتجر: ${name}
- رقم التواصل: ${phone}
- نوع الخدمة المطلوبة: ${service}
- التفاصيل: ${details}`;

        const whatsappUrl = `https://wa.me/967718740462?text=${encodeURIComponent(messageText)}`;
        window.open(whatsappUrl, '_blank');
    });
}

// ----------------------------------------------------
// 5. Hero Counter Numbers Fix
// ----------------------------------------------------
const counters = document.querySelectorAll('.h-stat-num');
const heroSection = document.querySelector('.hero');

if (heroSection && counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counters.forEach(counter => {
                    // استخراج الأرقام فقط وتجاهل الرموز مثل +
                    const rawTarget = counter.getAttribute('data-target') || counter.innerText;
                    const target = parseInt(rawTarget.replace(/[^0-9]/g, ''), 10);

                    if (isNaN(target)) return;

                    let count = 0;
                    const duration = 1500; // زمن الحركة بالكامل بالمللي ثانية
                    const stepTime = 30;
                    const steps = duration / stepTime;
                    const speed = target / steps;

                    const updateCount = () => {
                        count += speed;
                        if (count < target) {
                            counter.innerText = Math.ceil(count) + '+';
                            setTimeout(updateCount, stepTime);
                        } else {
                            counter.innerText = target + '+';
                        }
                    };
                    updateCount();
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    counterObserver.observe(heroSection);
}