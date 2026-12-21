<<<<<<< HEAD

export function initFAQ() {
  document.querySelectorAll(
    ".faq-question"
  ).forEach(button => {

    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");

      const answer = item.querySelector(
        ".faq-answer"
      );

      const open =
        button.getAttribute("aria-expanded") === "true";

      button.setAttribute(
        "aria-expanded",
        String(!open)
      );

      answer.hidden = open;

      const icon = button.querySelector("span");

      if (icon) {
        icon.textContent = open ? "＋" : "−";
      }
    });
  });

  document.querySelectorAll(
    ".faq-answer"
  ).forEach(answer => {
    answer.hidden = true;
  });
}
=======
export function initFAQ() {
    const questions =
        document.querySelectorAll(".faq-question");

    questions.forEach(function (question) {
        const answer = question
            .closest(".faq-item")
            .querySelector(".faq-answer");

        if (answer) {
            answer.hidden = true;
        }

        question.addEventListener("click", function () {
            const currentItem =
                question.closest(".faq-item");

            const wasOpen =
                currentItem.classList.contains("active");

            document.querySelectorAll(".faq-item").forEach(
                function (item) {
                    item.classList.remove("active");

                    const button =
                        item.querySelector(".faq-question");

                    const answer =
                        item.querySelector(".faq-answer");

                    const icon =
                        item.querySelector(
                            ".faq-icon, .faq-question span"
                        );

                    if (button) {
                        button.setAttribute(
                            "aria-expanded",
                            "false"
                        );
                    }

                    if (answer) {
                        answer.hidden = true;
                    }

                    if (icon) {
                        icon.textContent = "＋";
                    }
                }
            );

            if (!wasOpen) {
                currentItem.classList.add("active");

                question.setAttribute(
                    "aria-expanded",
                    "true"
                );

                const answer =
                    currentItem.querySelector(".faq-answer");

                const icon =
                    question.querySelector("span");

                if (answer) {
                    answer.hidden = false;
                }

                if (icon) {
                    icon.textContent = "−";
                }
            }
        });
    });
}
>>>>>>> 6443ede (Добавил 15 лабораторную работу)
