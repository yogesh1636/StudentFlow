let students = [];

function init() {
    checkAuth();
    loadStudents();
    displayStudents();
    applyTheme();
    setInterval(displayStudents, 10000);
}

function checkAuth() {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
        window.location.href = 'index.html';
    }
}

function loadStudents() {
    students = JSON.parse(localStorage.getItem('students') || '[]');
}

function saveStudents() {
    localStorage.setItem('students', JSON.stringify(students));
}

function showAddStudent() {
    document.getElementById('addStudentForm').style.display = 'block';
}

function hideAddStudent() {
    document.getElementById('addStudentForm').style.display = 'none';
    clearForm();
}

function clearForm() {
    document.getElementById('studentName').value = '';
    document.getElementById('studentEmail').value = '';
    document.getElementById('studentClass').value = '';
    document.getElementById('studentImage').value = '';
}

async function addStudent() {
    const name = document.getElementById('studentName').value.trim();
    const email = document.getElementById('studentEmail').value.trim();
    const studentClass = document.getElementById('studentClass').value.trim();
    const fileInput = document.getElementById('studentImage');
    
    if (!name || !email || !studentClass) {
        alert('Please fill all fields');
        return;
    }
    
    let imageData = null;
    
    // Handle image upload
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        
        // Validate file size (max 2MB)
        if (file.size > 2 * 1024 * 1024) {
            alert('Image is too large. Maximum size is 2MB.');
            return;
        }
        
        // Convert image to base64
        imageData = await fileToBase64(file);
    }
    
    const student = {
        id: Date.now(),
        name,
        email,
        class: studentClass,
        joinDate: new Date().toLocaleDateString(),
        image: imageData
    };
    
    students.push(student);
    saveStudents();
    displayStudents();
    hideAddStudent();
}

function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function deleteStudent(id) {
    if (confirm('Delete this student?')) {
        students = students.filter(s => s.id !== id);
        saveStudents();
        displayStudents();
    }
}

function displayStudents() {
    loadStudents();
    
    const container = document.getElementById('studentsList');
    
    if (students.length === 0) {
        container.innerHTML = '<div class="empty-state">No students yet. Students will appear here when they login! 👥</div>';
        return;
    }
    
    container.innerHTML = students.map(student => `
        <div class="student-card">
            <div class="student-avatar" style="${student.image ? `background-image: url('${student.image}'); background-size: cover; background-position: center;` : ''} font-size: ${student.image ? '0' : '2rem'};">
                ${student.image ? '' : student.name.charAt(0).toUpperCase()}
            </div>
            <h3 style="text-align: center; margin-bottom: 0.5rem;">${student.name}</h3>
            <p style="color: var(--text-secondary); text-align: center; font-size: 0.9rem;">
                ${student.email}<br>
                Class: ${student.class}<br>
                Joined: ${student.joinDate}
            </p>
            <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
                <button class="btn-primary" style="flex: 1;" onclick="viewStudentProfile(${student.id})">View Profile</button>
                <button class="btn-secondary" onclick="deleteStudent(${student.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function viewStudentProfile(studentId) {
    const student = students.find(s => s.id === studentId);
    
    if (!student) {
        alert('Student not found');
        return;
    }
    
    // Populate modal with student details
    document.getElementById('profileName').value = student.name;
    document.getElementById('profileEmail').value = student.email;
    document.getElementById('profileClass').value = student.class;
    document.getElementById('profileJoinDate').value = student.joinDate;
    
    // Display student image
    const profileImageDiv = document.getElementById('profileImage');
    if (student.image) {
        profileImageDiv.style.backgroundImage = `url('${student.image}')`;
        profileImageDiv.style.backgroundSize = 'cover';
        profileImageDiv.style.backgroundPosition = 'center';
        profileImageDiv.textContent = '';
    } else {
        profileImageDiv.style.backgroundImage = 'none';
        profileImageDiv.textContent = student.name.charAt(0).toUpperCase();
        profileImageDiv.style.fontSize = '3rem';
    }
    
    // Show modal
    document.getElementById('profileModal').style.display = 'flex';
}

function closeProfileModal() {
    document.getElementById('profileModal').style.display = 'none';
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
