// Data configurations
const datasets = {
    designer: { data: [2, 4, 6, 8, 12, 15], peak: 15, growth: '650%', label: 'Designers' },
    developer: { data: [1, 3, 5, 10, 14, 18], peak: 18, growth: '1700%', label: 'Developers' }
};

const ctx = document.getElementById('productivityChart').getContext('2d');

function createGradient(ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 360);
    gradient.addColorStop(0, 'rgba(79, 70, 229, 0.25)');
    gradient.addColorStop(0.6, 'rgba(79, 70, 229, 0.08)');
    gradient.addColorStop(1, 'rgba(79, 70, 229, 0)');
    return gradient;
}

let myChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
        datasets: [{
            label: 'Hours Saved per Week',
            data: datasets.designer.data,
            borderColor: '#4f46e5',
            backgroundColor: createGradient(ctx),
            borderWidth: 2.5,
            pointBackgroundColor: '#ffffff',
            pointBorderColor: '#4f46e5',
            pointBorderWidth: 2.5,
            pointRadius: 5,
            pointHoverRadius: 8,
            pointHoverBackgroundColor: '#4f46e5',
            pointHoverBorderColor: '#ffffff',
            pointHoverBorderWidth: 2,
            fill: true,
            tension: 0.45
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#18181b',
                padding: { top: 10, bottom: 10, left: 14, right: 14 },
                titleFont: { family: 'Inter', size: 11, weight: '500' },
                titleColor: '#a1a1aa',
                bodyFont: { family: 'Inter', size: 16, weight: '700' },
                bodyColor: '#ffffff',
                displayColors: false,
                cornerRadius: 10,
                caretSize: 6,
                callbacks: {
                    title: (items) => items[0].label,
                    label: (context) => `  ${context.parsed.y} hrs saved`
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                border: { display: false },
                grid: { color: '#f1f5f9', lineWidth: 1 },
                ticks: {
                    font: { family: 'Inter', size: 11 },
                    color: '#94a3b8',
                    padding: 8,
                    callback: (val) => val + 'h'
                }
            },
            x: {
                border: { display: false },
                grid: { display: false },
                ticks: {
                    font: { family: 'Inter', size: 11 },
                    color: '#94a3b8',
                    padding: 8
                }
            }
        }
    }
});

window.updateChartData = function(role) {
    const d = datasets[role];
    myChart.data.datasets[0].data = d.data;
    myChart.data.datasets[0].backgroundColor = createGradient(ctx);
    myChart.update('active');

    document.getElementById('statPeak').textContent = d.peak;
    document.getElementById('chartRoleLabel').textContent = d.label;
    document.querySelector('.chart-badge').textContent = `↑ ${d.growth} over 6 weeks`;

    const btnDesigner = document.getElementById('btn-designer');
    const btnDeveloper = document.getElementById('btn-developer');
    if (role === 'designer') {
        btnDesigner.className = 'chart-toggle-btn active-toggle';
        btnDeveloper.className = 'chart-toggle-btn inactive-toggle';
    } else {
        btnDeveloper.className = 'chart-toggle-btn active-toggle';
        btnDesigner.className = 'chart-toggle-btn inactive-toggle';
    }
};
