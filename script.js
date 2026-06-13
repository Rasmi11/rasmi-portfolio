document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle?.addEventListener('click', () => {
        navLinks?.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link, .nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks?.classList.remove('active');
        });
    });

    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('✅ تم استلام طلبك! سأتواصل معك خلال 24 ساعة.');
            form.reset();
        });
    }

    const metrics = document.querySelectorAll('.metric-num');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                let current = 0;
                const step = Math.ceil(target / 30);
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    entry.target.textContent = target > 99 ? current + '+' : current;
                }, 30);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    metrics.forEach(m => observer.observe(m));

    document.addEventListener('mousemove', (e) => {
        const glow = document.querySelector('.cursor-glow');
        if (glow) {
            glow.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
        }
    });
});
