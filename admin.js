// ===== АДМИН-ПАНЕЛЬ =====

let newsData = [];
let galleryData = [];

// Инициализация админ-панели
function initAdminPanel() {
    loadNewsData();
    loadGalleryData();
    initTabs();
    initNewsForm();
    initGalleryForm();
    loadMessages();
    initAdminStats();
    
    // ВОТ СЮДА ДОБАВЛЯЕТСЯ ВЫЗОВ ОБНОВЛЕНИЯ СЧЕТЧИКОВ
    updateStatsCounters();
}

// Функция обновления счетчиков в шапке админ-панели
function updateStatsCounters() {
    const news = JSON.parse(localStorage.getItem('news') || '[]');
    const gallery = JSON.parse(localStorage.getItem('gallery') || '[]');
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    const visits = JSON.parse(localStorage.getItem('siteVisits') || '{"total":0}');
    
    const newsCount = document.getElementById('newsCount');
    const galleryCount = document.getElementById('galleryCount');
    const messagesCount = document.getElementById('messagesCount');
    const visitsCount = document.getElementById('visitsCount');
    
    if (newsCount) newsCount.textContent = news.length;
    if (galleryCount) galleryCount.textContent = gallery.length;
    if (messagesCount) messagesCount.textContent = messages.length;
    if (visitsCount) visitsCount.textContent = visits.total || 0;
}

// Табы
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabs = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            
            tabBtns.forEach(b => b.classList.remove('active'));
            tabs.forEach(t => t.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(`tab-${tabId}`).classList.add('active');
        });
    });
}

// Работа с новостями
function loadNewsData() {
    const stored = localStorage.getItem('news');
    if (stored) {
        newsData = JSON.parse(stored);
    } else {
        newsData = [
            { id: 1, title: 'Рост производства на 15%', date: '2026-01-15', content: 'По итогам 2025 года предприятие увеличило производство молока на 15%.' },
            { id: 2, title: 'Инвестиции в модернизацию', date: '2026-02-10', content: 'В 2026 году запланированы инвестиции в размере 3 млн BYN.' },
            { id: 3, title: 'Профсоюзное собрание 2026', date: '2026-03-05', content: 'Состоялось ежегодное профсоюзное собрание.' }
        ];
        saveNewsData();
    }
    renderNewsList();
}

function saveNewsData() {
    localStorage.setItem('news', JSON.stringify(newsData));
    updateStatsCounters(); // Обновляем счетчики после сохранения
}

function renderNewsList() {
    const container = document.getElementById('newsList');
    if (!container) return;
    
    container.innerHTML = newsData.map(item => `
        <div class="admin-item">
            <div>
                <strong>${item.title}</strong><br>
                <small>${item.date}</small>
            </div>
            <div class="admin-item-actions">
                <button class="btn-edit" onclick="editNews(${item.id})"><i class="fas fa-edit"></i></button>
                <button class="btn-delete" onclick="deleteNews(${item.id})"><i class="fas fa-trash"></i></button>
            </div>
        </div>
    `).join('');
}

function initNewsForm() {
    const form = document.getElementById('newsForm');
    if (!form) return;
    
    const cancelBtn = document.getElementById('cancelNews');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const id = document.getElementById('newsId').value;
        const title = document.getElementById('newsTitle').value;
        const date = document.getElementById('newsDate').value;
        const content = document.getElementById('newsContent').value;
        
        if (id) {
            // Редактирование
            const index = newsData.findIndex(n => n.id == id);
            if (index !== -1) {
                newsData[index] = { ...newsData[index], title, date, content };
            }
        } else {
            // Добавление
            const newId = Math.max(...newsData.map(n => n.id), 0) + 1;
            newsData.push({ id: newId, title, date, content });
        }
        
        saveNewsData();
        renderNewsList();
        form.reset();
        document.getElementById('newsId').value = '';
        if (cancelBtn) cancelBtn.style.display = 'none';
    });
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            form.reset();
            document.getElementById('newsId').value = '';
            cancelBtn.style.display = 'none';
        });
    }
}

function editNews(id) {
    const news = newsData.find(n => n.id === id);
    if (news) {
        document.getElementById('newsId').value = news.id;
        document.getElementById('newsTitle').value = news.title;
        document.getElementById('newsDate').value = news.date;
        document.getElementById('newsContent').value = news.content;
        const cancelBtn = document.getElementById('cancelNews');
        if (cancelBtn) cancelBtn.style.display = 'inline-block';
    }
}

function deleteNews(id) {
    if (confirm('Удалить новость?')) {
        newsData = newsData.filter(n => n.id !== id);
        saveNewsData();
        renderNewsList();
    }
}

// Работа с галереей
function loadGalleryData() {
    const stored = localStorage.getItem('gallery');
    if (stored) {
        galleryData = JSON.parse(stored);
    } else {
        galleryData = [
            { id: 1, title: 'Вид на ферму', category: 'farm' },
            { id: 2, title: 'Доильный зал', category: 'production' },
            { id: 3, title: 'Дойное стадо', category: 'animals' }
        ];
        saveGalleryData();
    }
    renderGalleryList();
}

function saveGalleryData() {
    localStorage.setItem('gallery', JSON.stringify(galleryData));
    updateStatsCounters(); // Обновляем счетчики после сохранения
}

function renderGalleryList() {
    const container = document.getElementById('galleryList');
    if (!container) return;
    
    container.innerHTML = galleryData.map(item => `
        <div class="admin-item">
            <div>
                <strong>${item.title}</strong><br>
                <small>${item.category}</small>
            </div>
            <div class="admin-item-actions">
                <button class="btn-delete" onclick="deleteGalleryItem(${item.id})"><i class="fas fa-trash"></i></button>
            </div>
        </div>
    `).join('');
}

function initGalleryForm() {
    const form = document.getElementById('galleryForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('galleryTitle').value;
        const category = document.getElementById('galleryCategory').value;
        
        const newId = Math.max(...galleryData.map(g => g.id), 0) + 1;
        galleryData.push({ id: newId, title, category });
        
        saveGalleryData();
        renderGalleryList();
        form.reset();
    });
}

function deleteGalleryItem(id) {
    if (confirm('Удалить изображение?')) {
        galleryData = galleryData.filter(g => g.id !== id);
        saveGalleryData();
        renderGalleryList();
    }
}

// Сообщения
function loadMessages() {
    const container = document.getElementById('messagesList');
    if (!container) return;
    
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    
    if (messages.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #78909c; padding: 40px;"><i class="fas fa-inbox" style="font-size: 3rem; margin-bottom: 16px;"></i><br>Нет новых сообщений</p>';
        return;
    }
    
    container.innerHTML = messages.reverse().map(msg => `
        <div class="message-item">
            <div class="message-header">
                <span><strong>${msg.firstName} ${msg.lastName}</strong> ${msg.company ? '(' + msg.company + ')' : ''}</span>
                <span class="message-date">${new Date(msg.date).toLocaleString('ru-RU')}</span>
            </div>
            <p style="margin: 10px 0;"><i class="fas fa-envelope"></i> ${msg.email} ${msg.phone ? '| <i class="fas fa-phone"></i> ' + msg.phone : ''}</p>
            <p style="background: rgba(0,0,0,0.02); padding: 15px; border-radius: 12px;">${msg.message}</p>
        </div>
    `).join('');
}

// Статистика
function initAdminStats() {
    const visits = JSON.parse(localStorage.getItem('siteVisits') || '{"total":0,"daily":{}}');
    const today = new Date().toLocaleDateString();
    
    const totalVisitsEl = document.getElementById('totalVisits');
    const todayVisitsEl = document.getElementById('todayVisits');
    
    if (totalVisitsEl) totalVisitsEl.textContent = visits.total || 0;
    if (todayVisitsEl) todayVisitsEl.textContent = visits.daily[today] || 0;
    
    // График
    const ctx = document.getElementById('adminStatsChart')?.getContext('2d');
    if (ctx) {
        const dates = Object.keys(visits.daily).slice(-7);
        const values = dates.map(d => visits.daily[d]);
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: dates,
                datasets: [{
                    label: 'Посещения',
                    data: values,
                    borderColor: '#2e7d32',
                    backgroundColor: 'rgba(46, 125, 50, 0.1)',
                    tension: 0.3,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
}

// Глобальные функции для onclick
window.editNews = editNews;
window.deleteNews = deleteNews;
window.deleteGalleryItem = deleteGalleryItem;