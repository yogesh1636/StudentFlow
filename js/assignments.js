let assignments = [];
let username = '';

function init() {
    username = localStorage.getItem('username');
    if (!username) {
        window.location.href = 'index.html';
        return;
    }
    loadAssignments();
    displayAssignments();
    applyTheme();
}

function loadAssignments() {
    assignments = JSON.parse(localStorage.getItem('assignments') || '[]');
}

function getStatus(assignmentId) {
    const key = `status_${username}_${assignmentId}`;
    return localStorage.getItem(key) || 'Pending';
}

function setStatus(assignmentId, status) {
    const key = `status_${username}_${assignmentId}`;
    localStorage.setItem(key, status);
}

function toggleStatus(assignmentId) {
    const currentStatus = getStatus(assignmentId);
    const newStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';
    setStatus(assignmentId, newStatus);
    
    if (newStatus === 'Completed') {
        const assignment = assignments.find(a => a.id == assignmentId);
        logActivity(`completed assignment: ${assignment?.title}`);
    }
    
    displayAssignments();
}

function filterAssignments() {
    displayAssignments();
}

function displayAssignments() {
    const filterSubject = document.getElementById('filterSubject').value.toLowerCase();
    const filterStatus = document.getElementById('filterStatus').value;
    
    let filtered = assignments;
    
    if (filterSubject) {
        filtered = filtered.filter(a => a.subject.toLowerCase().includes(filterSubject));
    }
    
    if (filterStatus !== 'All') {
        filtered = filtered.filter(a => getStatus(a.id) === filterStatus);
    }
    
    filtered.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    
    const container = document.getElementById('assignmentsList');
    
    if (filtered.length === 0) {
        container.innerHTML = '<div class="empty-state">No assignments yet 📝</div>';
        return;
    }
    
    container.innerHTML = filtered.map(assignment => {
        const status = getStatus(assignment.id);
        const isCompleted = status === 'Completed';
        
        return `
            <div class="assignment-item ${assignment.priority.toLowerCase()} ${isCompleted ? 'completed' : ''}">
                <div class="assignment-info">
                    <h3 style="margin: 0; ${isCompleted ? 'text-decoration: line-through; opacity: 0.6;' : ''}">${assignment.title}</h3>
                    <p class="assignment-meta">
                        ${assignment.subject} • ${assignment.deadline} • ${assignment.priority}
                    </p>
                    ${assignment.files && assignment.files.length > 0 ? `
                        <div style="margin-top: 0.5rem;">
                            <strong>📎 Files:</strong>
                            ${assignment.files.map(f => `
                                <button class="btn-secondary" style="margin: 0.25rem; padding: 0.5rem; font-size: 0.85rem;" 
                                        onclick='downloadFile(${JSON.stringify(f.data)}, "${f.name}")'>
                                    📥 ${f.name}
                                </button>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
                <div style="display: flex; gap: 0.5rem; align-items: center;">
                    <button class="btn-${isCompleted ? 'secondary' : 'primary'}" style="padding: 0.5rem 1rem; font-size: 0.9rem; white-space: nowrap;" 
                            onclick="toggleStatus(${assignment.id})">
                        ${isCompleted ? '↩️ Undo' : '✓ Complete'}
                    </button>
                    <span style="padding: 0.5rem 1rem; border-radius: 8px; background: ${isCompleted ? 'var(--success)' : 'var(--warning)'}; color: white; font-size: 0.85rem; white-space: nowrap;">
                        ${isCompleted ? '✓ Done' : '⏳ Pending'}
                    </span>
                </div>
            </div>
        `;
    }).join('');
}

function downloadFile(fileData, fileName) {
    const link = document.createElement('a');
    link.href = fileData;
    link.download = fileName;
    link.click();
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
    
    alert('Profile updated!');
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

function logActivity(action) {
    const activities = JSON.parse(localStorage.getItem('activities') || '[]');
    activities.push({
        user: username,
        action: action,
        time: new Date().toLocaleTimeString()
    });
    localStorage.setItem('activities', JSON.stringify(activities));
}

init();
