const RICK_ROLL_URL = "https://www.youtube.com/embed/QDia3e12czc?autoplay=1";

const form = document.getElementById("guesser-form");
const overlay = document.getElementById("rick-overlay");
const iframe = document.getElementById("rick-video");
const closeRick = document.getElementById("close-rick");
const submitBtn = form.querySelector('button[type="submit"]');

function playTrollChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523, 659, 784, 1047];

    notes.forEach((freq, index) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = freq;
      gain.gain.value = 0.06;

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      const start = ctx.currentTime + index * 0.12;
      oscillator.start(start);
      oscillator.stop(start + 0.18);
    });

    setTimeout(() => ctx.close(), 800);
  } catch {
    // Audio not available
  }
}

function spawnConfetti() {
  for (let i = 0; i < 45; i += 1) {
    const el = document.createElement("div");
    el.className = "confetti";
    el.style.left = `${Math.random() * 100}vw`;
    el.style.background = `hsl(${Math.random() * 360}, 90%, 60%)`;
    el.style.animationDuration = `${2 + Math.random() * 2}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4500);
  }
}

function triggerRickRoll() {
  submitBtn.textContent = "Analyzing your marks...";
  submitBtn.disabled = true;
  TabPrank.startRick();
  playTrollChime();

  setTimeout(() => {
    iframe.src = RICK_ROLL_URL;
    overlay.classList.remove("hidden");
    document.body.classList.add("shake-screen");
    spawnConfetti();

    submitBtn.textContent = "Predict My Result";
    submitBtn.disabled = false;
  }, 2000);
}

function closeRickOverlay() {
  overlay.classList.add("hidden");
  iframe.src = "";
  document.body.classList.remove("shake-screen");
  TabPrank.stop();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  triggerRickRoll();
});

closeRick.addEventListener("click", closeRickOverlay);
