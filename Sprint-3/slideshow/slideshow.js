const images = [
  "./assets/cute-cat-a.png",
  "./assets/cute-cat-b.jpg",
  "./assets/cute-cat-c.jpg",
];

// Write your code here
let currentIndex = 0;
let timerId = null;

const carouselImg = document.getElementById("carousel-img");
const backwardBtn = document.getElementById("backward-btn");
const forwardBtn = document.getElementById("forward-btn");
const autoBackwardBtn = document.getElementById("auto-backward");
const autoForwardBtn = document.getElementById("auto-forward");
const stopBtn = document.getElementById("stop");

function renderImage() {
  carouselImg.src = images[currentIndex];
}

function goForward() {
  currentIndex = (currentIndex + 1) % images.length;
  renderImage();
}

function goBackward() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  renderImage();
}

function startAutoPlay(stepFn) {
  stopAutoPlay();
  autoForwardBtn.disabled = true;
  autoBackwardBtn.disabled = true;
  timerId = setInterval(stepFn, 2000);
}

function stopAutoPlay() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
  autoForwardBtn.disabled = false;
  autoBackwardBtn.disabled = false;
}

forwardBtn.addEventListener("click", goForward);
backwardBtn.addEventListener("click", goBackward);
autoForwardBtn.addEventListener("click", () => startAutoPlay(goForward));
autoBackwardBtn.addEventListener("click", () => startAutoPlay(goBackward));
stopBtn.addEventListener("click", stopAutoPlay);

renderImage();
