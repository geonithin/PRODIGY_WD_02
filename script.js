document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const minutesDisplay = document.getElementById('minutes');
    const secondsDisplay = document.getElementById('seconds');
    const millisecondsDisplay = document.getElementById('milliseconds');
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const resetBtn = document.getElementById('resetBtn');
    const lapBtn = document.getElementById('lapBtn');
    const lapsList = document.getElementById('lapsList');

    // State Variables
    let startTime = 0;
    let elapsedTime = 0;
    let timerInterval;
    let lapCount = 0;

    // Helper: Format time to mm:ss.ms
    function formatTime(time) {
        const date = new Date(time);
        const minutes = String(date.getUTCMinutes()).padStart(2, '0');
        const seconds = String(date.getUTCSeconds()).padStart(2, '0');
        const milliseconds = String(Math.floor(date.getUTCMilliseconds() / 10)).padStart(2, '0');

        return {
            minutes,
            seconds,
            milliseconds
        };
    }

    // Update Display
    function updateDisplay() {
        const { minutes, seconds, milliseconds } = formatTime(elapsedTime);
        minutesDisplay.textContent = minutes;
        secondsDisplay.textContent = seconds;
        millisecondsDisplay.textContent = milliseconds;
    }

    // Start Timer
    function startTimer() {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();
        }, 10); // Update every 10ms

        toggleControls('running');
    }

    // Pause Timer
    function pauseTimer() {
        clearInterval(timerInterval);
        toggleControls('paused');
    }

    // Reset Timer
    function resetTimer() {
        clearInterval(timerInterval);
        elapsedTime = 0;
        lapCount = 0;
        updateDisplay();
        lapsList.innerHTML = ''; // Clear laps
        toggleControls('stopped');
    }

    const lapsCount = document.getElementById('lapsCount');
    const mainDisplay = document.getElementById('mainDisplay');

    // Record Lap
    function recordLap() {
        lapCount++;
        lapsCount.textContent = lapCount;

        const { minutes, seconds, milliseconds } = formatTime(elapsedTime);
        const formattedTime = `${minutes}:${seconds}.${milliseconds}`;

        const li = document.createElement('li');
        li.className = 'lap-item';
        li.innerHTML = `
            <span>Lap ${String(lapCount).padStart(2, '0')}</span>
            <span>${formattedTime}</span>
        `;

        // Prepend to show latest lap at top
        lapsList.insertBefore(li, lapsList.firstChild);

        // Flash feedback
        mainDisplay.style.color = '#10b981';
        setTimeout(() => {
            mainDisplay.style.color = '#ffffff';
        }, 100);
    }

    // Toggle Button States
    function toggleControls(state) {
        const btnText = startBtn.querySelector('.btn-text');

        if (state === 'running') {
            startBtn.disabled = true;
            btnText.textContent = 'Running...';

            pauseBtn.disabled = false;
            resetBtn.disabled = true;
            lapBtn.disabled = false;
        } else if (state === 'paused') {
            startBtn.disabled = false;
            btnText.textContent = 'Resume';

            pauseBtn.disabled = true;
            resetBtn.disabled = false;
            lapBtn.disabled = true;
        } else if (state === 'stopped') {
            startBtn.disabled = false;
            btnText.textContent = 'Start';
            lapsCount.textContent = '0';

            pauseBtn.disabled = true;
            resetBtn.disabled = true;
            lapBtn.disabled = true;
        }
    }

    // Event Listeners
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);
    lapBtn.addEventListener('click', recordLap);

    // Initial State
    updateDisplay(); // Show 00:00.00
});
