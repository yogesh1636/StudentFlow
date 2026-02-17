let timeLeft = 1500;
let isRunning = false;
let interval = null;
let isBreak = false;
let sessions = 0;

let FOCUS_TIME = 1500;
let BREAK_TIME = 300;

function init() {
    sessions = parseInt(localStorage.getItem('sessions') || '0');
    document.getElementById('sessionCount').textContent = sessions;
    
    const savedFocus = localStorage.getItem('focusTime');
    const savedBreak = localStorage.getItem('breakTime');
    
    if (savedFocus) {
        FOCUS_TIME = parseInt(savedFocus) * 60;
        document.getElementById('focusTime').value = parseInt(savedFocus);
    }
    if (savedBreak) {
        BREAK_TIME = parseInt(savedBreak) * 60;
        document.getElementById('breakTime').value = parseInt(savedBreak);
    }
    
    timeLeft = FOCUS_TIME;
    updateDisplay();
    applyTheme();
}

function updateTimerSettings() {
    if (isRunning) {
        alert('Stop the timer before changing settings');
        return;
    }
    
    const focusMinutes = parseInt(document.getElementById('focusTime').value);
    const breakMinutes = parseInt(document.getElementById('breakTime').value);
    
    FOCUS_TIME = focusMinutes * 60;
    BREAK_TIME = breakMinutes * 60;
    
    localStorage.setItem('focusTime', focusMinutes);
    localStorage.setItem('breakTime', breakMinutes);
    
    timeLeft = isBreak ? BREAK_TIME : FOCUS_TIME;
    updateDisplay();
}

function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    document.getElementById('startBtn').style.display = 'none';
    document.getElementById('pauseBtn').style.display = 'inline-block';
    
    interval = setInterval(() => {
        timeLeft--;
        updateDisplay();
        
        if (timeLeft === 0) {
            completeSession();
        }
    }, 1000);
}

function pauseTimer() {
    isRunning = false;
    clearInterval(interval);
    document.getElementById('startBtn').style.display = 'inline-block';
    document.getElementById('pauseBtn').style.display = 'none';
}

function resetTimer() {
    pauseTimer();
    timeLeft = isBreak ? BREAK_TIME : FOCUS_TIME;
    updateDisplay();
}

function completeSession() {
    pauseTimer();
    
    if (!isBreak) {
        sessions++;
        localStorage.setItem('sessions', sessions);
        document.getElementById('sessionCount').textContent = sessions;
        logActivity('completed a study session');
        alert('Focus session complete! Time for a break! 🎉');
        switchToBreak();
    } else {
        alert('Break complete! Ready for another session? 💪');
        switchToFocus();
    }
}

function switchToBreak() {
    isBreak = true;
    timeLeft = BREAK_TIME;
    document.getElementById('timerMode').textContent = 'Break Time';
    updateDisplay();
}

function switchToFocus() {
    isBreak = false;
    timeLeft = FOCUS_TIME;
    document.getElementById('timerMode').textContent = 'Focus Session';
    updateDisplay();
}

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('timerDisplay').textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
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
    const username = localStorage.getItem('username') || 'Student';
    const activities = JSON.parse(localStorage.getItem('activities') || '[]');
    
    activities.push({
        user: username,
        action: action,
        time: new Date().toLocaleTimeString()
    });
    
    localStorage.setItem('activities', JSON.stringify(activities));
}

init();
