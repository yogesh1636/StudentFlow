let assignments = [];

function init() {
    checkAuth();
    loadAssignments();
    displayAssignments();
    applyTheme();
}

function checkAuth() {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
        window.location.href = 'index.html';
    }
}

function loadAssignments() {
    assignments = JSON.parse(localStorage.getItem('assignments') || '[]');
}

function saveAssignments() {
    try {
        localStorage.setItem('assignments', JSON.stringify(assignments));
    } catch (error) {
        if (error.name === 'QuotaExceededError') {
            alert('Storage quota exceeded! Files are too large. Try smaller files.');
            console.error('localStorage quota exceeded:', error);
        } else {
            alert('Error saving assignment: ' + error.message);
            console.error('Error saving assignments:', error);
        }
        throw error;
    }
}

function showAddForm() {
    document.getElementById('addForm').style.display = 'block';
    document.getElementById('deadline').valueAsDate = new Date();
}

function hideAddForm() {
    document.getElementById('addForm').style.display = 'none';
    clearForm();
}

function clearForm() {
    document.getElementById('title').value = '';
    document.getElementById('subject').value = '';
    document.getElementById('priority').value = 'Low';
    document.getElementById('assignmentFile').value = '';
}

async function addAssignment() {
    const title = document.getElementById('title').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const deadline = document.getElementById('deadline').value;
    const priority = document.getElementById('priority').value;
    const fileInput = document.getElementById('assignmentFile');
    
    if (!title || !subject || !deadline) {
        alert('Please fill all fields');
        return;
    }
    
    try {
        const files = [];
        const maxFileSize = 20 * 1024 * 1024; // 20MB per file
        
        if (fileInput.files.length > 0) {
            // Validate file sizes first
            for (let file of fileInput.files) {
                if (file.size > maxFileSize) {
                    alert(`File "${file.name}" is too large (${(file.size / 1024 / 1024).toFixed(2)}MB). Maximum size is 5MB.`);
                    return;
                }
            }
            
            // Convert files to Base64
            for (let file of fileInput.files) {
                const base64 = await fileToBase64(file);
                files.push({
                    name: file.name,
                    type: file.type,
                    data: base64
                });
            }
        }
        
        const assignment = {
            id: Date.now(),
            title,
            subject,
            deadline,
            priority,
            status: 'Pending',
            assignedBy: 'Admin',
            files: files
        };
        
        assignments.push(assignment);
        saveAssignments();
        displayAssignments();
        hideAddForm();
        
        logActivity(`assigned: ${title} to all students`);
        alert('Assignment assigned to all students!');
    } catch (error) {
        console.error('Error adding assignment:', error);
        if (!error.message.includes('Storage quota')) {
            alert('Failed to save assignment. Please try with smaller files.');
        }
    }
}

function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function deleteAssignment(id) {
    if (confirm('Delete this assignment?')) {
        assignments = assignments.filter(a => a.id !== id);
        saveAssignments();
        displayAssignments();
    }
}

function displayAssignments() {
    const container = document.getElementById('assignmentsList');
    
    if (assignments.length === 0) {
        container.innerHTML = '<div class="empty-state">No assignments yet. Create one for students! 📝</div>';
        return;
    }
    
    const sorted = [...assignments].sort((a, b) => b.id - a.id);
    
    container.innerHTML = sorted.map(assignment => `
        <div class="assignment-item ${assignment.priority.toLowerCase()}">
            <div class="assignment-info">
                <h3>${assignment.title}</h3>
                <p class="assignment-meta">
                    ${assignment.subject} • ${assignment.deadline} • ${assignment.priority} Priority
                </p>
                ${assignment.files && assignment.files.length > 0 ? `
                    <div style="margin-top: 0.5rem;">
                        <strong>Attachments:</strong> ${assignment.files.map(f => f.name).join(', ')}
                    </div>
                ` : ''}
            </div>
            <div class="assignment-actions">
                <button class="btn-secondary" onclick="deleteAssignment(${assignment.id})">🗑️</button>
            </div>
        </div>
    `).join('');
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
    const username = localStorage.getItem('username') || 'Admin';
    const activities = JSON.parse(localStorage.getItem('activities') || '[]');
    
    activities.push({
        user: username,
        action: action,
        time: new Date().toLocaleTimeString()
    });
    
    localStorage.setItem('activities', JSON.stringify(activities));
}

init();
