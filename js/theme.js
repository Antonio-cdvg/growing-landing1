
import {
  readJSON,
  writeJSON
} from "./storage.js";

export function initTheme() {
  const button = document.querySelector(
    "#theme-toggle"
  );

  const apply = dark => {
    document.body.classList.toggle(
      "dark-theme",
      dark
    );

    button.textContent = dark ? "☀" : "☾";

    button.setAttribute(
      "aria-pressed",
      String(dark)
    );
  };

  apply(readJSON("darkTheme", false));

  button.addEventListener("click", () => {
    const dark =
      !document.body.classList.contains("dark-theme");

    apply(dark);

    writeJSON("darkTheme", dark);
  });
}
