const popup = document.getElementById("win-popup");
const closeBtn = document.getElementById("close-popup");
const okBtn = document.getElementById("ok-popup");

let dismissCount = 0;

function playErrorBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = "square";
    oscillator.frequency.value = 220;
    gain.gain.value = 0.08;

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.15);
    oscillator.onended = () => ctx.close();
  } catch {
    // Audio not available
  }
}

function showWindowsPrank() {
  dismissCount = 0;
  popup.classList.remove("hidden");
  TabPrank.startNews();
  playErrorBeep();
}

function hideWindowsPrank() {
  dismissCount += 1;

  if (dismissCount < 2) {
    playErrorBeep();
    return;
  }

  popup.classList.add("hidden");
  TabPrank.stop();
}

document.querySelectorAll('[data-prank="news"]').forEach((btn) => {
  btn.addEventListener("click", showWindowsPrank);
});

closeBtn.addEventListener("click", hideWindowsPrank);
okBtn.addEventListener("click", hideWindowsPrank);

popup.addEventListener("click", (event) => {
  if (event.target === popup) {
    hideWindowsPrank();
  }
});
