import { loadJSON } from "./api.js";

let app = null;
let loading = false;

const sections = [
    {
        status: document.querySelector("#projects-status"),
        content: document.querySelector("#projects-list")
    },
    {
        status: document.querySelector("#services-status"),
        content: document.querySelector("#services-list")
    },
    {
        status: document.querySelector("#reviews-status"),
        content: document.querySelector("#reviews-content")
    }
];

const retryButtons = document.querySelectorAll(".content-retry");

function showContentState(type, message = "") {
    sections.forEach(section => {
        section.status.hidden = !message;
        section.status.textContent = message;
        section.content.hidden = type !== "success";
    });

    retryButtons.forEach(button => {
        button.hidden = type !== "error";
    });
}

export async function reload() {
    if (loading) return;

    loading = true;

    retryButtons.forEach(button => {
        button.disabled = true;
    });

    try {
        showContentState(
            "loading",
            "Загружаем проекты, услуги и отзывы..."
        );

        const [projects, services, reviews] = await Promise.all([
            loadJSON("projects.json"),
            loadJSON("services.json"),
            loadJSON("reviews.json")
        ]);

        if (![projects, services, reviews].every(Array.isArray)) {
            throw new Error("Файлы данных должны содержать массивы.");
        }

        if (app) {
            app.setProjects(projects);
            app.setServices(services);
            app.setReviews(reviews);
        } else {
            const { initLegacy } = await import("./legacy.js");

            app = initLegacy({
                projects,
                services,
                reviews
            });
        }

        showContentState("success");

        if (
            projects.length === 0 ||
            services.length === 0 ||
            reviews.length === 0
        ) {
            const emptyMessage =
                "Данные загружены. Один или несколько разделов пока пусты.";

            sections.forEach(section => {
                section.status.hidden = false;
                section.status.textContent = emptyMessage;
            });
        }

    } catch (error) {
        showContentState(
            "error",
            `Не удалось загрузить локальные данные: ${error.message}`
        );

        console.error(error);

    } finally {
        loading = false;

        retryButtons.forEach(button => {
            button.disabled = false;
        });
    }
}

retryButtons.forEach(button => {
    button.addEventListener("click", reload);
});