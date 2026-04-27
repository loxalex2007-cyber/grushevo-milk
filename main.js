// ===== ОСНОВНОЙ JS =====

// Переключение темы
const themeToggle = document.getElementById('themeToggle');
const themeStyle = document.getElementById('theme-style');

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        if (themeStyle.disabled) {
            themeStyle.disabled = false;
            document.body.classList.add('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            themeStyle.disabled = true;
            document.body.classList.remove('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });

    // Проверка сохраненной темы
    if (localStorage.getItem('theme') === 'dark') {
        themeStyle.disabled = false;
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

// Версия для слабовидящих (ИСПРАВЛЕНО)
const accessibilityToggle = document.getElementById('accessibilityToggle');
const accessibilityStyle = document.getElementById('accessibility-style');

if (accessibilityToggle) {
    // Функция переключения
    function toggleAccessibility() {
        if (accessibilityStyle.disabled) {
            // Включаем
            accessibilityStyle.disabled = false;
            document.body.classList.add('accessibility-mode');
            accessibilityToggle.innerHTML = '<i class="fas fa-eye-slash"></i>';
            accessibilityToggle.setAttribute('aria-label', 'Выключить версию для слабовидящих');
            localStorage.setItem('accessibility', 'on');
        } else {
            // ВЫКЛЮЧАЕМ (исправлено)
            accessibilityStyle.disabled = true;
            document.body.classList.remove('accessibility-mode');
            accessibilityToggle.innerHTML = '<i class="fas fa-eye"></i>';
            accessibilityToggle.setAttribute('aria-label', 'Включить версию для слабовидящих');
            localStorage.setItem('accessibility', 'off');
        }
    }
    
    // Назначаем обработчик
    accessibilityToggle.addEventListener('click', toggleAccessibility);
    
    // Восстанавливаем состояние при загрузке
    const savedState = localStorage.getItem('accessibility');
    if (savedState === 'on') {
        accessibilityStyle.disabled = false;
        document.body.classList.add('accessibility-mode');
        accessibilityToggle.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        accessibilityStyle.disabled = true;
        document.body.classList.remove('accessibility-mode');
        accessibilityToggle.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

// Мобильное меню
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        nav.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Анимация гамбургера
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Закрытие мобильного меню при клике на ссылку
document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
        if (nav.classList.contains('active')) {
            nav.classList.remove('active');
            hamburger.classList.remove('active');
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// Скролл хедера
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Счетчики
function animateNumbers() {
    const numbers = document.querySelectorAll('.stat-number');
    numbers.forEach(num => {
        const target = parseInt(num.dataset.target);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                num.textContent = target;
                clearInterval(timer);
            } else {
                num.textContent = Math.ceil(current);
            }
        }, 20);
    });
}

// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Загрузка статистики посещений
function trackVisit() {
    let visits = JSON.parse(localStorage.getItem('siteVisits') || '{"total":0,"daily":{}}');
    const today = new Date().toLocaleDateString();
    
    visits.total++;
    visits.daily[today] = (visits.daily[today] || 0) + 1;
    
    localStorage.setItem('siteVisits', JSON.stringify(visits));
}

// Определение мобильного устройства
function isMobile() {
    return window.innerWidth <= 768;
}

// Адаптация для мобильных
function handleMobileAdaptation() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
    
    // Закрываем меню при ресайзе если ширина больше 768
    if (!isMobile() && nav && nav.classList.contains('active')) {
        nav.classList.remove('active');
        hamburger.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    trackVisit();
    handleMobileAdaptation();
    
    // Запуск анимации счетчиков при видимости
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('stat-card')) {
                    animateNumbers();
                }
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    document.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right').forEach(el => {
        observer.observe(el);
    });
    document.querySelectorAll('.stat-card').forEach(el => observer.observe(el));
});

// Обработка ресайза
window.addEventListener('resize', () => {
    handleMobileAdaptation();
});

// Исправление для iOS Safari
window.addEventListener('orientationchange', () => {
    setTimeout(handleMobileAdaptation, 100);
});
// ===== ОБРАБОТКА ВЫПАДАЮЩЕГО МЕНЮ НА МОБИЛЬНЫХ =====
document.addEventListener('DOMContentLoaded', () => {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        // ИСПРАВЛЕНО: убран '>'
        const link = dropdown.querySelector('a');
        
        if (link) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    dropdown.classList.toggle('active');
                    
                    // Закрываем другие dropdown
                    dropdowns.forEach(other => {
                        if (other !== dropdown) {
                            other.classList.remove('active');
                        }
                    });
                }
            });
        }
    });
    
    // Закрытие dropdown при клике вне
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!e.target.closest('.dropdown')) {
                dropdowns.forEach(d => d.classList.remove('active'));
            }
        }
    });
});

// ===== ПОДСВЕТКА АКТИВНОЙ СТРАНИЦЫ =====
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Убираем все активные классы
    document.querySelectorAll('.nav-list a').forEach(link => {
        link.classList.remove('active');
    });
    
    // Подсвечиваем текущую страницу
    document.querySelectorAll('.nav-list a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
            
            // Если в dropdown - подсвечиваем родителя
            const dropdown = link.closest('.dropdown');
            if (dropdown) {
                // ИСПРАВЛЕНО: убран '>'
                const parentLink = dropdown.querySelector('a');
                if (parentLink) parentLink.classList.add('active');
            }
        }
    });
    
    // Для страниц внутри "О ферме"
    if (['farm.html', 'production.html', 'export.html', 'quality.html'].includes(currentPage)) {
        const firstDropdown = document.querySelector('.dropdown');
        if (firstDropdown) {
            const link = firstDropdown.querySelector('a');
            if (link) link.classList.add('active');
        }
    }
    
    // Для страниц внутри "Партнеры"
    if (['partners.html', 'analytics.html'].includes(currentPage)) {
        const dropdowns = document.querySelectorAll('.dropdown');
        if (dropdowns.length > 1) {
            const link = dropdowns[1].querySelector('a');
            if (link) link.classList.add('active');
        }
    }
});