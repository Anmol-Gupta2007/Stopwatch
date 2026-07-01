// State variables
let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
let lapCount = 1;

// DOM Elements
const display = document.getElementById('display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const lapBtn = document.getElementById('lap-btn');
const lapsList = document.getElementById('laps-list');

// Format time into MM:SS.ms
function formatTime(time) {
    let date = new Date(time);
    let minutes = date.getUTCMinutes().toString().padStart(2, '0');
    let seconds = date.getUTCSeconds().toString().padStart(2, '0');
    let milliseconds = Math.floor(date.getUTCMilliseconds() / 10).toString().padStart(2, '0');
    return `${minutes}:${seconds}.${milliseconds}`;
}

// Update the main display
function updateDisplay() {
    display.textContent = formatTime(elapsedTime);
}

// Start Timer
startBtn.addEventListener('click', () => {
    if (!isRunning) {
        // Calculate when we started, accounting for previously elapsed time
        startTime = Date.now() - elapsedTime;
        
        // Update display every 10 milliseconds
        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();
        }, 10);
        
        isRunning = true;
    }
});

// Pause Timer
pauseBtn.addEventListener('click', () => {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
    }
});

// Reset Timer
resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    isRunning = false;
    elapsedTime = 0;
    lapCount = 1;
    updateDisplay();
    lapsList.innerHTML = ''; // Clear lap history
});

// Record a Lap
lapBtn.addEventListener('click', () => {
    if (isRunning) {
        const lapItem = document.createElement('li');
        
        const lapNumber = document.createElement('span');
        lapNumber.textContent = `Lap ${lapCount}`;
        
        const lapTime = document.createElement('span');
        lapTime.textContent = formatTime(elapsedTime);
        
        lapItem.appendChild(lapNumber);
        lapItem.appendChild(lapTime);
        
        // Prepend so the newest lap shows at the top of the list
        lapsList.prepend(lapItem);
        lapCount++;
    }
});
