// ===== ГРАФИКИ CHART.JS =====

// График экспорта
function initExportChart(canvasId) {
    const ctx = document.getElementById(canvasId)?.getContext('2d');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Сухое молоко', 'Сыры', 'Масло', 'Другое'],
            datasets: [{
                data: [40, 25, 20, 15],
                backgroundColor: ['#4CAF50', '#2196F3', '#FFC107', '#9C27B0'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            cutout: '60%'
        }
    });
}

// Графики аналитики
function initAnalyticsCharts(milkId, growthId, visitorsId) {
    // Производство молока
    const milkCtx = document.getElementById(milkId)?.getContext('2d');
    if (milkCtx) {
        new Chart(milkCtx, {
            type: 'line',
            data: {
                labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн'],
                datasets: [{
                    label: 'Тонн/день',
                    data: [42, 45, 48, 50, 52, 55],
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    tension: 0.3,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
    
    // Рост поголовья
    const growthCtx = document.getElementById(growthId)?.getContext('2d');
    if (growthCtx) {
        new Chart(growthCtx, {
            type: 'bar',
            data: {
                labels: ['2021', '2022', '2023', '2024', '2025', '2026'],
                datasets: [{
                    label: 'Поголовье',
                    data: [1200, 1450, 1680, 1850, 2100, 2350],
                    backgroundColor: '#2196F3'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
    
    // Посещаемость сайта
    const visitorsCtx = document.getElementById(visitorsId)?.getContext('2d');
    if (visitorsCtx) {
        new Chart(visitorsCtx, {
            type: 'line',
            data: {
                labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
                datasets: [{
                    label: 'Посетители',
                    data: [120, 135, 158, 142, 189, 210, 195],
                    borderColor: '#FF9800',
                    backgroundColor: 'rgba(255, 152, 0, 0.1)',
                    tension: 0.3,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
}