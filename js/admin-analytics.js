function init() {
    checkAuth();
    displayAnalytics();
    applyTheme();
}

function checkAuth() {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
        window.location.href = 'index.html';
    }
}

function displayAnalytics() {
    displaySubjectChart();
    displayWeeklyChart();
}

function displaySubjectChart() {
    const subjects = ['Math', 'Science', 'English', 'History', 'Computer'];
    const data = [85, 92, 78, 88, 95];
    
    const container = document.getElementById('subjectChart');
    container.innerHTML = subjects.map((subject, index) => {
        const percentage = data[index];
        return `
            <div style="margin-bottom: 1rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>${subject}</span>
                    <span style="color: var(--accent); font-weight: bold;">${percentage}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percentage}%;"></div>
                </div>
            </div>
        `;
    }).join('');
}

function displayWeeklyChart() {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const hours = [3, 4, 2, 5, 4, 6, 3];
    const maxHours = Math.max(...hours);
    
    const container = document.getElementById('weeklyChart');
    container.innerHTML = `
        <div style="display: flex; align-items: flex-end; justify-content: space-around; height: 200px; gap: 0.5rem;">
            ${days.map((day, index) => {
                const height = (hours[index] / maxHours) * 100;
                return `
                    <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
                        <div style="width: 100%; background: linear-gradient(135deg, var(--accent), var(--success)); 
                                    height: ${height}%; border-radius: 8px 8px 0 0; position: relative;">
                            <span style="position: absolute; top: -25px; left: 50%; transform: translateX(-50%); 
                                         font-weight: bold; color: var(--text-primary);">${hours[index]}h</span>
                        </div>
                        <span style="color: var(--text-secondary); font-size: 0.85rem;">${day}</span>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function toggleTheme() {
    document.body.classList.toggle('light-mode');
    localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
}

function applyTheme() {
    const theme = localStorage.getItem('theme');
    if (theme === 'light') {
        document.body.classList.add('light-mode');
    }
}

init();
