import {
    THEME_KEY,
    readStorage,
    writeStorage
} from "./storage.js";

export function initTheme() {
    const themeButton = document.querySelector("#theme-toggle");

    if (!themeButton) return;

    function applyTheme(isDark) {
        document.body.classList.toggle("dark-theme", isDark);

        themeButton.textContent = isDark ? "☀" : "☾";

        themeButton.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        themeButton.setAttribute(
            "aria-label",
            isDark
                ? "Включить светлую тему"
                : "Включить тёмную тему"
        );

        themeButton.title = isDark
            ? "Светлая тема"
            : "Тёмная тема";
    }

    applyTheme(readStorage(THEME_KEY) === "dark");

    themeButton.addEventListener("click", function () {
        const isDark =
            !document.body.classList.contains("dark-theme");

        applyTheme(isDark);

        writeStorage(
            THEME_KEY,
            isDark ? "dark" : "light"
        );
    });
}