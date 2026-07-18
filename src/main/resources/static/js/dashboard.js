// Common Auth Check and UI Setup
function checkAuth() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || !user.id) {
        window.location.href = '/';
        return null;
    }

    const userNameDisplay = document.getElementById('userNameDisplay');
    if (userNameDisplay) {
        userNameDisplay.textContent = `Welcome, ${user.name}`;
    }

    return user;
}

// Common Logout
function setupLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('user');
            window.location.href = '/';
        });
    }
}

// Common Sidebar Toggle
function setupSidebar() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');

    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('show');
        });
    }
}

const CHART_COLORS = [
    '#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
    '#06B6D4', '#F97316', '#84CC16', '#EC4899', '#14B8A6'
];

function renderDepartmentChart(deptCounts) {
    const chartCard = document.getElementById('deptChart').parentElement;
    const labels = Object.keys(deptCounts);
    const values = Object.values(deptCounts);
    const total = values.reduce((a, b) => a + b, 0);

    if (labels.length === 0) {
        // Show empty state
        document.getElementById('deptChart').style.display = 'none';
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'chart-empty-state';
        emptyDiv.innerHTML = `
            <i class="fas fa-chart-pie"></i>
            <p>No visitor data yet. Add a visitor to see the chart.</p>
        `;
        chartCard.appendChild(emptyDiv);
        return;
    }

    // Render doughnut chart
    const ctx = document.getElementById('deptChart');
    ctx.style.display = 'block';

    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: labels.map((_, i) => CHART_COLORS[i % CHART_COLORS.length]),
                borderWidth: 2,
                borderColor: '#fff',
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 16,
                        font: { size: 13 }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const val = context.parsed;
                            const pct = ((val / total) * 100).toFixed(1);
                            return ` ${context.label}: ${val} visitor${val !== 1 ? 's' : ''} (${pct}%)`;
                        }
                    }
                }
            }
        }
    });

    // Render department breakdown bars below chart
    const breakdownEl = document.getElementById('deptBreakdown');
    if (breakdownEl) {
        breakdownEl.innerHTML = '';
        labels.forEach((dept, i) => {
            const count = values[i];
            const pct = ((count / total) * 100).toFixed(0);
            const color = CHART_COLORS[i % CHART_COLORS.length];
            breakdownEl.innerHTML += `
                <div class="dept-row">
                    <span class="dept-dot" style="background:${color}"></span>
                    <span class="dept-name">${dept}</span>
                    <div class="dept-bar-wrap">
                        <div class="dept-bar" style="width:${pct}%;background:${color}"></div>
                    </div>
                    <span class="dept-count">${count}</span>
                </div>
            `;
        });
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    const user = checkAuth();
    if (!user) return;

    setupLogout();
    setupSidebar();

    try {
        const response = await fetch('/api/visitors');
        if (!response.ok) throw new Error('Failed to fetch data');

        const visitors = await response.json();

        // Calculate stats
        const total = visitors.length;
        const checkedIn  = visitors.filter(v => v.status === 'Checked In').length;
        const checkedOut = visitors.filter(v => v.status === 'Checked Out').length;

        const todayStr = new Date().toISOString().split('T')[0];
        const today = visitors.filter(v => v.visitDate === todayStr).length;

        // Update stat cards
        document.getElementById('totalVisitors').textContent    = total;
        document.getElementById('checkedInVisitors').textContent  = checkedIn;
        document.getElementById('checkedOutVisitors').textContent = checkedOut;
        document.getElementById('todayVisitors').textContent    = today;

        // Build department counts
        const deptCounts = {};
        visitors.forEach(v => {
            const dept = (v.department || 'Unknown').trim();
            deptCounts[dept] = (deptCounts[dept] || 0) + 1;
        });

        renderDepartmentChart(deptCounts);

    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
});
