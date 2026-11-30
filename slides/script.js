
const slides = Array.from(document.querySelectorAll(".slide"));
const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");
const counter = document.getElementById("slide-counter");
const progressFill = document.getElementById("progress-fill");

let currentSlide = 0;

function showSlide(index) {
  currentSlide = Math.max(0, Math.min(index, slides.length - 1));

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentSlide);
  });

  const currentNumber = String(currentSlide + 1).padStart(2, "0");
  const totalNumber = String(slides.length).padStart(2, "0");

  counter.textContent = `${currentNumber} / ${totalNumber}`;
  progressFill.style.width =
    `${((currentSlide + 1) / slides.length) * 100}%`;

  prevButton.disabled = currentSlide === 0;
  nextButton.disabled = currentSlide === slides.length - 1;

  window.location.hash = `slide-${currentSlide + 1}`;
}

prevButton.addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

nextButton.addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === " ") {
    event.preventDefault();
    showSlide(currentSlide + 1);
  }

  if (event.key === "ArrowLeft") {
    showSlide(currentSlide - 1);
  }

  if (event.key === "Home") {
    showSlide(0);
  }

  if (event.key === "End") {
    showSlide(slides.length - 1);
  }
});

const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);

if (hashMatch) {
  showSlide(Number(hashMatch[1]) - 1);
} else {
  showSlide(0);
}
