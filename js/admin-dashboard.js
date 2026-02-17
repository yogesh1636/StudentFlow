function init() {
    checkAuth();
    loadAdminData();
    applyTheme();
    setInterval(loadAdminData, 2000);
}

function checkAuth() {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
        window.location.href = 'index.html';
    }
}

function loadAdminData() {
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    const assignments = JSON.parse(localStorage.getItem('assignments') || '[]');
    
    const totalStudents = students.length;
    const activeAssignments = assignments.filter(a => a.status === 'Pending').length;
    const completedAssignments = assignments.filter(a => a.status === 'Completed').length;
    const completionRate = assignments.length > 0 ? Math.round((completedAssignments / assignments.length) * 100) : 0;
    const studyHours = parseInt(localStorage.getItem('sessions') || 0) * 0.5;
    
    document.getElementById('totalStudents').textContent = totalStudents;
    document.getElementById('activeAssignments').textContent = activeAssignments;
    document.getElementById('completionRate').textContent = completionRate + '%';
    document.getElementById('studyHours').textContent = studyHours.toFixed(1);
    
    displayRecentActivity();
    displayTopPerformers(students);
}

function displayRecentActivity() {
    const activities = JSON.parse(localStorage.getItem('activities') || '[]').slice(-10).reverse();
    
    const container = document.getElementById('recentActivity');
    if (activities.length === 0) {
        container.innerHTML = '<p class="empty-state">No recent activity</p>';
        return;
    }
    
    container.innerHTML = activities.map(activity => `
        <div style="padding: 0.75rem; border-bottom: 1px solid var(--border);">
            <strong>${activity.user}</strong> ${activity.action}
            <div style="color: var(--text-secondary); font-size: 0.85rem;">${activity.time}</div>
        </div>
    `).join('');
}

function displayTopPerformers(students) {
    const container = document.getElementById('topPerformers');
    if (students.length === 0) {
        container.innerHTML = '<p class="empty-state">No students yet</p>';
        return;
    }
    
    container.innerHTML = students.slice(0, 5).map((student, index) => `
        <div style="padding: 0.75rem; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between;">
            <div>
                <strong>${index + 1}. ${student.name}</strong>
                <div style="color: var(--text-secondary); font-size: 0.85rem;">${student.class}</div>
            </div>
            <div style="color: var(--success); font-weight: bold;">95%</div>
        </div>
    `).join('');
}

function showProfile() {
    document.getElementById('profileName').value = localStorage.getItem('username') || '';
    document.getElementById('profileModal').style.display = 'flex';
}

function closeProfile() {
    document.getElementById('profileModal').style.display = 'none';
}

function updateProfile() {
    const name = document.getElementById('profileName').value.trim();
    if (!name) {
        alert('Name cannot be empty');
        return;
    }
    localStorage.setItem('username', name);
    alert('Profile updated!');
    closeProfile();
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('username');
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
