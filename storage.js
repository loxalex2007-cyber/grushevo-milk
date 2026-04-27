// ===== ХРАНИЛИЩЕ ДАННЫХ =====

// Инициализация данных при первой загрузке
(function initStorage() {
    // Новости
    if (!localStorage.getItem('news')) {
        const defaultNews = [
            { id: 1, title: 'Рост производства на 15%', date: '2026-01-15', content: 'По итогам 2025 года предприятие увеличило производство молока на 15%. Достигнут рекордный надой.', icon: 'chart-line' },
            { id: 2, title: 'Инвестиции в модернизацию', date: '2026-02-10', content: 'В 2026 году запланированы инвестиции в размере 3 млн BYN на обновление парка техники.', icon: 'money-bill' },
            { id: 3, title: 'Профсоюзное собрание 2026', date: '2026-03-05', content: 'Состоялось ежегодное профсоюзное собрание. Утвержден коллективный договор на 2026-2029 гг.', icon: 'users' },
            { id: 4, title: 'Новый доильный зал', date: '2026-03-20', content: 'Завершен монтаж нового доильного оборудования. Ожидается рост эффективности доения на 20%.', icon: 'industry' },
            { id: 5, title: 'Экспортные контракты', date: '2026-04-01', content: 'Подписаны новые экспортные контракты с партнерами из России. Расширение географии поставок.', icon: 'globe' }
        ];
        localStorage.setItem('news', JSON.stringify(defaultNews));
    }
    
    // Галерея
    if (!localStorage.getItem('gallery')) {
        const defaultGallery = [
            { id: 1, title: 'Вид на ферму', category: 'farm' },
            { id: 2, title: 'Корпуса', category: 'farm' },
            { id: 3, title: 'Доильный зал', category: 'production' },
            { id: 4, title: 'Лаборатория', category: 'production' },
            { id: 5, title: 'Дойное стадо', category: 'animals' },
            { id: 6, title: 'Тёлочки', category: 'animals' },
            { id: 7, title: 'Кормоцех', category: 'farm' },
            { id: 8, title: 'Танки охлаждения', category: 'production' },
            { id: 9, title: 'На пастбище', category: 'animals' }
        ];
        localStorage.setItem('gallery', JSON.stringify(defaultGallery));
    }
    
    // Статистика посещений
    if (!localStorage.getItem('siteVisits')) {
        localStorage.setItem('siteVisits', JSON.stringify({ total: 0, daily: {} }));
    }
    
    // Сообщения
    if (!localStorage.getItem('contactMessages')) {
        localStorage.setItem('contactMessages', JSON.stringify([]));
    }
})();

// Вспомогательные функции для работы с данными
const Storage = {
    getNews: () => JSON.parse(localStorage.getItem('news') || '[]'),
    saveNews: (news) => localStorage.setItem('news', JSON.stringify(news)),
    
    getGallery: () => JSON.parse(localStorage.getItem('gallery') || '[]'),
    saveGallery: (gallery) => localStorage.setItem('gallery', JSON.stringify(gallery)),
    
    getMessages: () => JSON.parse(localStorage.getItem('contactMessages') || '[]'),
    saveMessages: (messages) => localStorage.setItem('contactMessages', JSON.stringify(messages)),
    addMessage: (message) => {
        const messages = Storage.getMessages();
        messages.push(message);
        Storage.saveMessages(messages);
    },
    
    getVisits: () => JSON.parse(localStorage.getItem('siteVisits') || '{"total":0,"daily":{}}'),
    saveVisits: (visits) => localStorage.setItem('siteVisits', JSON.stringify(visits)),
    
    isAdminLoggedIn: () => localStorage.getItem('isAdminLoggedIn') === 'true'
};