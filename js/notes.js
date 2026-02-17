let notes = [];

function init() {
    loadNotes();
    displayNotes();
    applyTheme();
}

function loadNotes() {
    notes = JSON.parse(localStorage.getItem('notes') || '[]');
}

function downloadFile(fileData, fileName) {
    const link = document.createElement('a');
    link.href = fileData;
    link.download = fileName;
    link.click();
}

function searchNotes() {
    displayNotes();
}

function displayNotes() {
    const searchTerm = document.getElementById('searchNotes').value.toLowerCase();
    
    let filtered = notes;
    
    if (searchTerm) {
        filtered = notes.filter(note => 
            note.title.toLowerCase().includes(searchTerm) ||
            note.content.toLowerCase().includes(searchTerm) ||
            note.subject.toLowerCase().includes(searchTerm)
        );
    }
    
    filtered.sort((a, b) => b.id - a.id);
    
    const container = document.getElementById('notesList');
    
    if (filtered.length === 0) {
        container.innerHTML = '<div class="empty-state">No notes found. Check admin panel for shared notes! 📓</div>';
        return;
    }
    
    container.innerHTML = filtered.map(note => `
        <div class="note-item">
            <div class="note-header">
                <div class="note-title">${note.title}</div>
                <span class="note-subject">${note.subject}</span>
            </div>
            <div class="note-content">${note.content}</div>
            ${note.files && note.files.length > 0 ? `
                <div style="margin: 1rem 0;">
                    <strong>📎 Attachments:</strong><br>
                    ${note.files.map((f, i) => `
                        <button class="btn-secondary" style="margin: 0.25rem; padding: 0.5rem;" 
                                onclick='downloadFile(${JSON.stringify(f.data)}, "${f.name}")'>
                            📥 ${f.name}
                        </button>
                    `).join('')}
                </div>
            ` : ''}
            <div style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 0.5rem;">
                ${note.date} ${note.sharedBy ? ' • Shared by ' + note.sharedBy : ''}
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
