export function initReviews(initialReviews) {
    let reviews = initialReviews;
    let currentReview = 0;

    function renderReview(index) {
        const review = reviews[index];

        if (!review) return;

        document.querySelector("#review-text").textContent =
            review.text;

        document.querySelector("#review-author").textContent =
            review.author;

        document.querySelector("#review-role").textContent =
            review.role;

        document.querySelector(".review-avatar").textContent =
            review.avatar;

        document.querySelector("#review-counter").textContent =
            String(index + 1).padStart(2, "0") +
            " / " +
            String(reviews.length).padStart(2, "0");
    }

    function nextSlide() {
        currentReview++;

        if (currentReview >= reviews.length) {
            currentReview = 0;
        }

        renderReview(currentReview);
    }

    function previousSlide() {
        currentReview--;

        if (currentReview < 0) {
            currentReview = reviews.length - 1;
        }

        renderReview(currentReview);
    }

    function setupReviewSlider() {
        const previousButton =
            document.querySelector("#prev-review");

        const nextButton =
            document.querySelector("#next-review");

        if (previousButton) {
            previousButton.addEventListener(
                "click",
                previousSlide
            );
        }

        if (nextButton) {
            nextButton.addEventListener(
                "click",
                nextSlide
            );
        }

        if (reviews.length) {
            renderReview(currentReview);
        }
    }

    const SLIDE_DELAY = 5000;
    let intervalId = null;

    function startSlider() {
        if (intervalId !== null || reviews.length === 0) {
            return;
        }

        intervalId = setInterval(nextSlide, SLIDE_DELAY);
    }

    function stopSlider() {
        clearInterval(intervalId);
        intervalId = null;
    }

    function setupAutoSlider() {
        const slider = document.querySelector(".reviews-slider");

        if (!slider) return;

        slider.addEventListener("mouseenter", stopSlider);
        slider.addEventListener("mouseleave", startSlider);
        slider.addEventListener("focusin", stopSlider);
        slider.addEventListener("focusout", startSlider);

        startSlider();
    }

    setupReviewSlider();
    setupAutoSlider();

    return {
        setReviews(newReviews) {
            reviews = newReviews;
            currentReview = 0;

            if (reviews.length) {
                renderReview(currentReview);
                startSlider();
            } else {
                stopSlider();

                document.querySelector("#review-text").textContent =
                    "Пока нет отзывов.";

                document.querySelector("#review-author").textContent = "";
                document.querySelector("#review-role").textContent = "";
                document.querySelector(".review-avatar").textContent = "";

                document.querySelector("#review-counter").textContent =
                    "00 / 00";
            }
        }
    };
}