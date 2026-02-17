let notes = [];

function init() {
    checkAuth();
    loadNotes();
    displayNotes();
    applyTheme();
}

function checkAuth() {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
        window.location.href = 'index.html';
    }
}

function loadNotes() {
    notes = JSON.parse(localStorage.getItem('notes') || '[]');
}

function saveNotes() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

function showNoteForm() {
    document.getElementById('noteForm').style.display = 'block';
}

function hideNoteForm() {
    document.getElementById('noteForm').style.display = 'none';
    clearForm();
}

function clearForm() {
    document.getElementById('noteTitle').value = '';
    document.getElementById('noteSubject').value = '';
    document.getElementById('noteContent').value = '';
    document.getElementById('noteFile').value = '';
}

async function saveNote() {
    const title = document.getElementById('noteTitle').value.trim();
    const subject = document.getElementById('noteSubject').value.trim();
    const content = document.getElementById('noteContent').value.trim();
    const fileInput = document.getElementById('noteFile');
    
    if (!title || !subject || !content) {
        alert('Please fill all fields');
        return;
    }
    
    const files = [];
    if (fileInput.files.length > 0) {
        for (let file of fileInput.files) {
            const base64 = await fileToBase64(file);
            files.push({
                name: file.name,
                type: file.type,
                data: base64
            });
        }
    }
    
    const note = {
        id: Date.now(),
        title,
        subject,
        content,
        date: new Date().toLocaleDateString(),
        sharedBy: 'Admin',
        files: files
    };
    
    notes.push(note);
    saveNotes();
    displayNotes();
    hideNoteForm();
    
    logActivity(`shared note: ${title} with all students`);
    alert('Note shared with all students!');
}

function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function deleteNote(id) {
    if (confirm('Delete this note?')) {
        notes = notes.filter(n => n.id !== id);
        saveNotes();
        displayNotes();
    }
}

function displayNotes() {
    const container = document.getElementById('notesList');
    
    if (notes.length === 0) {
        container.innerHTML = '<div class="empty-state">No notes yet. Create one for students! 📓</div>';
        return;
    }
    
    const sorted = [...notes].sort((a, b) => b.id - a.id);
    
    container.innerHTML = sorted.map(note => `
        <div class="note-item">
            <div class="note-header">
                <div class="note-title">${note.title}</div>
                <span class="note-subject">${note.subject}</span>
            </div>
            <div class="note-content">${note.content}</div>
            ${note.files && note.files.length > 0 ? `
                <div style="margin: 1rem 0;">
                    <strong>Attachments:</strong> ${note.files.map(f => f.name).join(', ')}
                </div>
            ` : ''}
            <div style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 0.5rem;">
                Shared: ${note.date}
            </div>
            <div class="note-actions">
                <button class="btn-secondary" onclick="deleteNote(${note.id})">🗑️ Delete</button>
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
