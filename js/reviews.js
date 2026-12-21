
let reviews = [];
let currentIndex = 0;
let sliderTimer = null;

function renderReview() {
  if (!reviews.length) return;

  const review = reviews[currentIndex];

  document.querySelector("#review-text").textContent =
    "«" + review.text + "»";

  document.querySelector("#review-author").textContent =
    review.author;

  document.querySelector("#review-role").textContent =
    review.role;

  document.querySelector(".review-avatar").textContent =
    review.avatar;

  document.querySelector("#review-counter").textContent =
    String(currentIndex + 1).padStart(2, "0") +
    " / " +
    String(reviews.length).padStart(2, "0");
}

export function setReviews(data) {
  reviews = Array.isArray(data) ? data : [];
  currentIndex = 0;

  const status = document.querySelector(
    "#reviews-status"
  );

  const slider = document.querySelector(
    "#reviews-slider"
  );

  if (!reviews.length) {
    status.hidden = false;
    status.textContent = "Отзывы пока отсутствуют.";

    slider.hidden = true;
    stopSlider();
    return;
  }

  status.hidden = true;
  slider.hidden = false;

  renderReview();
  startSlider();
}

function next() {
  if (!reviews.length) return;

  currentIndex =
    (currentIndex + 1) % reviews.length;

  renderReview();
}

function previous() {
  if (!reviews.length) return;

  currentIndex =
    (currentIndex - 1 + reviews.length) %
    reviews.length;

  renderReview();
}

function startSlider() {
  stopSlider();

  if (reviews.length > 1) {
    sliderTimer = setInterval(next, 5000);
  }
}

function stopSlider() {
  if (sliderTimer) {
    clearInterval(sliderTimer);
  }

  sliderTimer = null;
}

export function initReviews() {
  document.querySelector(
    "#next-review"
  ).addEventListener("click", next);

  document.querySelector(
    "#prev-review"
  ).addEventListener("click", previous);

  const slider = document.querySelector(
    "#reviews-slider"
  );

  slider.addEventListener("mouseenter", stopSlider);
  slider.addEventListener("mouseleave", startSlider);

  slider.addEventListener("focusin", stopSlider);
  slider.addEventListener("focusout", startSlider);
}
