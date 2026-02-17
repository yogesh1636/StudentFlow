let resources = [];

function init() {
    checkAuth();
    loadResources();
    displayResources();
    applyTheme();
}

function checkAuth() {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
        window.location.href = 'index.html';
    }
}

function loadResources() {
    resources = JSON.parse(localStorage.getItem('resources') || '[]');
}

function saveResources() {
    localStorage.setItem('resources', JSON.stringify(resources));
}

function showAddResource() {
    document.getElementById('addResourceForm').style.display = 'block';
}

function hideAddResource() {
    document.getElementById('addResourceForm').style.display = 'none';
    clearForm();
}

function clearForm() {
    document.getElementById('resourceTitle').value = '';
    document.getElementById('resourceSubject').value = 'Math';
    document.getElementById('resourceUrl').value = '';
    document.getElementById('resourceDesc').value = '';
}

function addResource() {
    const title = document.getElementById('resourceTitle').value.trim();
    const subject = document.getElementById('resourceSubject').value;
    const url = document.getElementById('resourceUrl').value.trim();
    const description = document.getElementById('resourceDesc').value.trim();
    
    if (!title || !url || !description) {
        alert('Please fill all fields');
        return;
    }
    
    const resource = {
        id: Date.now(),
        title,
        subject,
        url,
        description,
        addedDate: new Date().toLocaleDateString()
    };
    
    resources.push(resource);
    saveResources();
    displayResources();
    hideAddResource();
}

function deleteResource(id) {
    if (confirm('Delete this resource?')) {
        resources = resources.filter(r => r.id !== id);
        saveResources();
        displayResources();
    }
}

function displayResources() {
    const container = document.getElementById('resourcesList');
    
    if (resources.length === 0) {
        container.innerHTML = '<div class="empty-state">No resources yet. Add your first resource! 📚</div>';
        return;
    }
    
    container.innerHTML = resources.map(resource => `
        <div class="resource-item">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                <div>
                    <h3>${resource.title}</h3>
                    <span class="note-subject">${resource.subject}</span>
                </div>
                <button class="btn-secondary" onclick="deleteResource(${resource.id})">🗑️</button>
            </div>
            <p style="color: var(--text-secondary); margin: 0.5rem 0;">${resource.description}</p>
            <a href="${resource.url}" target="_blank" style="color: var(--accent); text-decoration: none;">
                🔗 Open Resource
            </a>
            <div style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 0.5rem;">
                Added: ${resource.addedDate}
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

init();
