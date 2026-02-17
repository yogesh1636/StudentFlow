function init() {
    checkAuth();
    displayTracking();
    applyTheme();
    setInterval(displayTracking, 3000);
}

function checkAuth() {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
        window.location.href = 'index.html';
    }
}

function filterStudents() {
    displayTracking();
}

function displayTracking() {
    const students = JSON.parse(localStorage.getItem('students') || '[]');
    const assignments = JSON.parse(localStorage.getItem('assignments') || '[]');
    const searchTerm = document.getElementById('searchStudent').value.toLowerCase();
    
    let filtered = students;
    if (searchTerm) {
        filtered = students.filter(s => s.name.toLowerCase().includes(searchTerm) || s.email.toLowerCase().includes(searchTerm));
    }
    
    const container = document.getElementById('trackingList');
    
    if (filtered.length === 0) {
        container.innerHTML = '<div class="empty-state">No students found</div>';
        return;
    }
    
    container.innerHTML = filtered.map(student => {
        const userAssignments = JSON.parse(localStorage.getItem(`userAssignments_${student.name}`) || '{}');
        const completed = Object.values(userAssignments).filter(s => s === 'Completed').length;
        const total = assignments.length;
        const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
        
        const completedAssignments = assignments.filter(a => userAssignments[a.id] === 'Completed');
        const pendingAssignments = assignments.filter(a => userAssignments[a.id] === 'Pending');
        
        return `
            <div class="card" style="margin-bottom: 1.5rem;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                    <div>
                        <h3>${student.name}</h3>
                        <p style="color: var(--text-secondary); font-size: 0.9rem;">
                            📧 ${student.email} • 📚 ${student.class} • 📅 Joined: ${student.joinDate}
                        </p>
                    </div>
                    <div style="text-align: right;">
                        <div style="font-size: 2rem; font-weight: bold; color: var(--accent);">${progress}%</div>
                        <div style="color: var(--text-secondary); font-size: 0.85rem;">Progress</div>
                    </div>
                </div>
                
                <div class="progress-bar" style="margin-bottom: 1rem;">
                    <div class="progress-fill" style="width: ${progress}%;"></div>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1rem;">
                    <div style="background: var(--bg-card); padding: 1rem; border-radius: 8px; text-align: center;">
                        <div style="font-size: 1.5rem; font-weight: bold; color: var(--success);">${completed}</div>
                        <div style="color: var(--text-secondary); font-size: 0.85rem;">Completed</div>
                    </div>
                    <div style="background: var(--bg-card); padding: 1rem; border-radius: 8px; text-align: center;">
                        <div style="font-size: 1.5rem; font-weight: bold; color: var(--warning);">${pendingAssignments.length}</div>
                        <div style="color: var(--text-secondary); font-size: 0.85rem;">Pending</div>
                    </div>
                    <div style="background: var(--bg-card); padding: 1rem; border-radius: 8px; text-align: center;">
                        <div style="font-size: 1.5rem; font-weight: bold; color: var(--accent);">${total}</div>
                        <div style="color: var(--text-secondary); font-size: 0.85rem;">Total</div>
                    </div>
                </div>
                
                <div style="border-top: 1px solid var(--border); padding-top: 1rem;">
                    <strong>Recent Assignments:</strong>
                    <div style="margin-top: 0.5rem;">
                        ${completedAssignments.slice(-3).map(a => `
                            <div style="padding: 0.5rem; background: var(--bg-card); border-radius: 6px; margin-bottom: 0.5rem; font-size: 0.9rem;">
                                ✓ ${a.title} <span style="color: var(--text-secondary);">(${a.subject})</span>
                            </div>
                        `).join('')}
                        ${completedAssignments.length === 0 ? '<p style="color: var(--text-secondary); font-size: 0.9rem;">No completed assignments yet</p>' : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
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

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('username');
        localStorage.removeItem('role');
        window.location.href = 'index.html';
    }
}

init();
