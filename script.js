// --- 1. THE DOCTOR REVEAL & CONFETTI ---
const gradBtn = document.getElementById('graduate-btn');
const titleText = document.getElementById('title-text');

gradBtn.addEventListener('click', () => {
    titleText.innerText = "Dr. Rares Timar"; // Edit this!
    titleText.style.color = "#f1c40f"; // Turns gold
    gradBtn.style.display = "none"; // Hides the button after clicking
    
    // Fire confetti!
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });
});

// --- 2. COUNTDOWN CLOCKS ---
// Set your exact dates here (Year, Month - 1, Day). Note: Months are 0-indexed in JS (0=Jan, 11=Dec)
const gradDate = new Date(2026, 5, 15).getTime(); // Example: June 15, 2026
const examDate = new Date(2026, 10, 20).getTime(); // Example: Nov 20, 2026

function updateCountdowns() {
    const now = new Date().getTime();

    // Calculate time left
    const gradTimeLeft = gradDate - now;
    const examTimeLeft = examDate - now;

    // Math for days
    const daysToGrad = Math.floor(gradTimeLeft / (1000 * 60 * 60 * 24));
    const daysToExam = Math.floor(examTimeLeft / (1000 * 60 * 60 * 24));

    // Update the HTML
    document.getElementById('grad-countdown').innerText = daysToGrad > 0 ? `${daysToGrad} Days` : "IT'S GRADUATION DAY!";
    document.getElementById('exam-countdown').innerText = daysToExam > 0 ? `${daysToExam} Days` : "EXAM DAY. YOU GOT THIS.";
}
// Run once immediately, then update every day (or second, but days is fine here)
updateCountdowns();
setInterval(updateCountdowns, 86400000); 


// --- 3. POMODORO TIMER ---
let timerInterval;
let timeLeft = 25 * 60; // 25 minutes in seconds
let isRunning = false;

const timerDisplay = document.getElementById('timer-display');

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.innerText = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

document.getElementById('start-timer').addEventListener('click', () => {
    if (!isRunning) {
        isRunning = true;
        timerInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateDisplay();
            } else {
                clearInterval(timerInterval);
                isRunning = false;
                alert("Time's up! Take a break.");
            }
        }, 1000);
    }
});

document.getElementById('pause-timer').addEventListener('click', () => {
    clearInterval(timerInterval);
    isRunning = false;
});

document.getElementById('break-timer').addEventListener('click', () => {
    clearInterval(timerInterval);
    isRunning = false;
    timeLeft = 5 * 60; // Set to 5 minutes
    updateDisplay();
});


// --- 4. EMERGENCY MOTIVATION BUTTON ---
const motivations = [
    "You survived Anatomy, you can survive this.",
    "Remember why you started. You are going to save lives.",
    "Take a deep breath. Drink some water. You are brilliant.",
    "I am so incredibly proud of you! Keep pushing.",
    "Think of how good it will feel to walk out of that exam in November.",
    "Just one more block of questions. You got this!",
    "Dr. Rares Timar has a nice ring to it, doesn't it?"
];

document.getElementById('motivation-btn').addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * motivations.length);
    document.getElementById('motivation-text').innerText = motivations[randomIndex];
});