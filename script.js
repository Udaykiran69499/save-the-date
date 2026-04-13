const openingScreen = document.getElementById("openingScreen");
const experience = document.getElementById("experience");
const openButton = document.getElementById("openButton");
const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const locationsToggle = document.getElementById("locationsToggle");
const locationsPanel = document.getElementById("locationsPanel");
const sparkleOverlay = document.getElementById("sparkleOverlay");
const transitionOverlay = document.getElementById("transitionOverlay");
const slides = Array.from(document.querySelectorAll(".auto-slide"));
const weddingDate = new Date("2026-04-30T19:49:00+05:30");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
let musicPlaying = false;
let currentSlideIndex = 0;
let slideIntervalId;

function setMusicButtonLabel() {
  musicToggle.textContent = musicPlaying ? "Music Off" : "Tap For Music";
}

async function playMusic() {
  if (!backgroundMusic) {
    return;
  }

  try {
    await backgroundMusic.play();
    musicPlaying = true;
  } catch (_error) {
    musicPlaying = false;
  }

  setMusicButtonLabel();
}

function stopMusic() {
  if (!backgroundMusic) {
    return;
  }

  backgroundMusic.pause();
  musicPlaying = false;
  setMusicButtonLabel();
}

function toggleMusic() {
  if (musicPlaying) {
    stopMusic();
  } else {
    playMusic();
  }
}

function openInvitation() {
  openingScreen.classList.add("is-open");
  experience.classList.remove("hidden");
  playMusic();
  startSlideShow();

  window.setTimeout(() => {
    openingScreen.setAttribute("aria-hidden", "true");
  }, 800);
}

openButton.addEventListener("click", openInvitation);
musicToggle.addEventListener("click", toggleMusic);
locationsToggle.addEventListener("click", () => {
  locationsPanel.classList.toggle("hidden-panel");
});
setMusicButtonLabel();

function showSlide(index) {
  triggerSparkle();

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === index);
    slide.classList.remove("is-exiting");
  });
  currentSlideIndex = index;
}

function triggerSparkle() {
  if (!sparkleOverlay) {
    return;
  }

  sparkleOverlay.classList.remove("is-active");
  void sparkleOverlay.offsetWidth;
  sparkleOverlay.classList.add("is-active");
}

function startSlideShow() {
  showSlide(0);

  if (slideIntervalId) {
    window.clearInterval(slideIntervalId);
  }

  slideIntervalId = window.setInterval(() => {
    if (currentSlideIndex >= slides.length - 1) {
      window.clearInterval(slideIntervalId);
      slideIntervalId = null;
      return;
    }

    const nextIndex = currentSlideIndex + 1;
    transitionToSlide(nextIndex);
  }, 5000);
}

function triggerTransitionOverlay() {
  if (!transitionOverlay) {
    return;
  }

  transitionOverlay.classList.remove("is-active");
  void transitionOverlay.offsetWidth;
  transitionOverlay.classList.add("is-active");
}

function transitionToSlide(nextIndex) {
  const currentSlide = slides[currentSlideIndex];
  if (currentSlide) {
    currentSlide.classList.add("is-exiting");
  }

  triggerTransitionOverlay();

  window.setTimeout(() => {
    showSlide(nextIndex);
  }, 420);
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden && slideIntervalId) {
    window.clearInterval(slideIntervalId);
    slideIntervalId = null;
  } else if (
    !document.hidden &&
    !openingScreen.classList.contains("is-open") &&
    currentSlideIndex < slides.length - 1
  ) {
    startSlideShow();
  }
});

function updateCountdown() {
  const now = new Date();
  const distance = weddingDate.getTime() - now.getTime();

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);
