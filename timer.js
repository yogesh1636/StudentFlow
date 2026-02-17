let timeLeft = 1500;
let isRunning = false;
let interval = null;
let isBreak = false;
let sessions = 0;

const FOCUS_TIME = 1500;
const BREAK_TIME = 300;

function init() {
    sessions = parseInt(localStorage.getItem('sessions') || '0');
    document.getElementById('sessionCount').textContent = sessions;
    applyTheme();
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
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
}

function applyTheme() {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

init();
