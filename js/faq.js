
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
