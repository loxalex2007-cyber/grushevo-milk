// ===== АНИМАЦИИ =====

// Intersection Observer для анимаций при скролле
const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Для элементов с задержкой
            if (entry.target.classList.contains('stagger')) {
                const children = entry.target.children;
                Array.from(children).forEach((child, index) => {
                    child.style.transitionDelay = `${index * 0.1}s`;
                });
            }
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

// Наблюдаем за всеми анимируемыми элементами
document.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right, .stagger').forEach(el => {
    animationObserver.observe(el);
});

// Параллакс эффект
const parallaxElements = document.querySelectorAll('.parallax');
window.addEventListener('scroll', () => {
    parallaxElements.forEach(el => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        el.style.backgroundPositionY = `${rate}px`;
    });
});

// Анимация при наведении на карточки
document.querySelectorAll('.hover-lift').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Плавное появление элементов при загрузке
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});