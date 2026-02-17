const quotes = [
    "Success is the sum of small efforts repeated day in and day out.",
    "The expert in anything was once a beginner.",
    "Study while others are sleeping; work while others are loafing.",
    "Education is the passport to the future.",
    "The beautiful thing about learning is that no one can take it away from you."
];

let username = '';

function init() {
    checkAuth();
    username = localStorage.getItem('username');
    if (!username) {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('username').textContent = username;
    document.getElementById('quote').textContent = quotes[Math.floor(Math.random() * quotes.length)];
    
    loadDashboardData();
    applyTheme();
    setInterval(loadDashboardData, 3000);
}

function checkAuth() {
    const role = localStorage.getItem('role');
    if (role !== 'student') {
        window.location.href = 'index.html';
    }
}

function getStatus(assignmentId) {
    const key = `status_${username}_${assignmentId}`;
    return localStorage.getItem(key) || 'Pending';
}

function loadDashboardData() {
    const assignments = JSON.parse(localStorage.getItem('assignments') || '[]');
    
    const total = assignments.length;
    const completed = assignments.filter(a => getStatus(a.id) === 'Completed').length;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    const streak = localStorage.getItem('streak') || 0;
    
    document.getElementById('streak').textContent = streak;
    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('progress').textContent = progress + '%';
    document.getElementById('progressBar').style.width = progress + '%';
    
    displayTodayTasks(assignments);
    displayUpcomingDeadlines(assignments);
}

function displayTodayTasks(assignments) {
    const today = new Date().toISOString().split('T')[0];
    const todayTasks = assignments.filter(a => a.deadline === today);
    
    const container = document.getElementById('todayTasks');
    if (todayTasks.length === 0) {
        container.innerHTML = '<p class="empty-state">No tasks due today! 🎉</p>';
        return;
    }
    
    container.innerHTML = todayTasks.map(task => {
        const status = getStatus(task.id);
        return `
            <div class="assignment-item ${task.priority.toLowerCase()} ${status === 'Completed' ? 'completed' : ''}">
                <div>
                    <h4 style="${status === 'Completed' ? 'text-decoration: line-through; opacity: 0.6;' : ''}">${task.title}</h4>
                    <p class="assignment-meta">${task.subject} • ${task.priority}</p>
                </div>
                <span style="padding: 0.5rem 1rem; border-radius: 8px; background: ${status === 'Completed' ? 'var(--success)' : 'var(--warning)'}; color: white; font-size: 0.85rem;">
                    ${status === 'Completed' ? '✓' : '⏳'}
                </span>
            </div>
        `;
    }).join('');
}

function displayUpcomingDeadlines(assignments) {
    const today = new Date();
    const upcoming = assignments
        .filter(a => new Date(a.deadline) > today)
        .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
        .slice(0, 5);
    
    const container = document.getElementById('upcomingDeadlines');
    if (upcoming.length === 0) {
        container.innerHTML = '<p class="empty-state">No upcoming deadlines! ✨</p>';
        return;
    }
    
    container.innerHTML = upcoming.map(task => {
        const status = getStatus(task.id);
        const daysLeft = Math.ceil((new Date(task.deadline) - today) / (1000 * 60 * 60 * 24));
        return `
            <div class="assignment-item ${task.priority.toLowerCase()} ${status === 'Completed' ? 'completed' : ''}">
                <div>
                    <h4 style="${status === 'Completed' ? 'text-decoration: line-through; opacity: 0.6;' : ''}">${task.title}</h4>
                    <p class="assignment-meta">${task.subject} • ${daysLeft} days left</p>
                </div>
                <span style="padding: 0.5rem 1rem; border-radius: 8px; background: ${status === 'Completed' ? 'var(--success)' : 'var(--warning)'}; color: white; font-size: 0.85rem;">
                    ${status === 'Completed' ? '✓' : '⏳'}
                </span>
            </div>
        `;
    }).join('');
}

function showProfile() {
    const email = localStorage.getItem('email');
    const studentClass = localStorage.getItem('studentClass');
    const phone = localStorage.getItem('phone') || '';
    const address = localStorage.getItem('address') || '';
    const guardian = localStorage.getItem('guardian') || '';
    
    document.getElementById('profileName').value = username || '';
    document.getElementById('profileEmail').value = email || '';
    document.getElementById('profileClass').value = studentClass || '';
    document.getElementById('profilePhone').value = phone;
    document.getElementById('profileAddress').value = address;
    document.getElementById('profileGuardian').value = guardian;
    document.getElementById('profileModal').style.display = 'flex';
}

function closeProfile() {
    document.getElementById('profileModal').style.display = 'none';
}

function updateProfile() {
    const name = document.getElementById('profileName').value.trim();
    const email = document.getElementById('profileEmail').value.trim();
    const studentClass = document.getElementById('profileClass').value.trim();
    const phone = document.getElementById('profilePhone').value.trim();
    const address = document.getElementById('profileAddress').value.trim();
    const guardian = document.getElementById('profileGuardian').value.trim();
    
    if (!name || !email || !studentClass) {
        alert('Name, Email, and Class are required');
        return;
    }
    
    localStorage.setItem('username', name);
    localStorage.setItem('email', email);
    localStorage.setItem('studentClass', studentClass);
    localStorage.setItem('phone', phone);
    localStorage.setItem('address', address);
    localStorage.setItem('guardian', guardian);
    
    alert('Profile updated successfully!');
    closeProfile();
    location.reload();
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('username');
        localStorage.removeItem('email');
        localStorage.removeItem('studentClass');
        localStorage.removeItem('phone');
        localStorage.removeItem('address');
        localStorage.removeItem('guardian');
        localStorage.removeItem('role');
        window.location.href = 'index.html';
    }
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
