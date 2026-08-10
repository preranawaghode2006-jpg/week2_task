// ================= Live digital clock =================
const clockEl = document.getElementById('clock');
const dateEl = document.getElementById('date');

function updateClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${hh}:${mm}:${ss}`;

  dateEl.textContent = now.toLocaleDateString(undefined, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

updateClock();
setInterval(updateClock, 1000);

// ================= Countdown timer =================
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const targetLabel = document.getElementById('targetLabel');
const doneMsg = document.getElementById('doneMsg');
const countdownBox = document.getElementById('countdown');
const customDateForm = document.getElementById('customDateForm');
const customDateInput = document.getElementById('customDate');

// Default target: next New Year (Jan 1, 00:00 of the coming year)
function getNextNewYear() {
  const now = new Date();
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
}

let targetDate = getNextNewYear();
let countdownTimer = null;

function renderTarget() {
  targetLabel.textContent = targetDate.toLocaleString(undefined, {
    dateStyle: 'medium', timeStyle: 'short'
  });
}

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    daysEl.textContent = '00';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    countdownBox.hidden = true;
    doneMsg.hidden = false;
    clearInterval(countdownTimer);
    return;
  }

  countdownBox.hidden = false;
  doneMsg.hidden = true;

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = String(days).padStart(2, '0');
  hoursEl.textContent = String(hours).padStart(2, '0');
  minutesEl.textContent = String(minutes).padStart(2, '0');
  secondsEl.textContent = String(seconds).padStart(2, '0');
}

function startCountdown() {
  renderTarget();
  updateCountdown();
  if (countdownTimer) clearInterval(countdownTimer);
  countdownTimer = setInterval(updateCountdown, 1000);
}

// Let the user set their own target date/time
customDateForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!customDateInput.value) return;
  targetDate = new Date(customDateInput.value);
  startCountdown();
});

startCountdown();
