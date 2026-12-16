let countdownInterval = null;

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function setAlarm() {
  const alarmInput = document.getElementById("alarmSet");
  const timeRemaining = document.getElementById("timeRemaining");
  let secondsLeft = Number(alarmInput.value);

  if (!Number.isFinite(secondsLeft) || secondsLeft <= 0) {
    return;
  }

  clearInterval(countdownInterval);
  document.body.style.backgroundColor = "";
  timeRemaining.textContent = `Time Remaining: ${formatTime(secondsLeft)}`;

  countdownInterval = setInterval(() => {
    secondsLeft -= 1;
    timeRemaining.textContent = `Time Remaining: ${formatTime(secondsLeft)}`;

    if (secondsLeft <= 0) {
      clearInterval(countdownInterval);
      document.body.style.backgroundColor = "#f8d7da";
      playAlarm();
    }
  }, 1000);
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
