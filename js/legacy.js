import { initProjects } from "./projects.js";
import { initServices } from "./services.js";
import { initReviews } from "./reviews.js";
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { VISITS_KEY } from "./storage.js";

export function initLegacy(initialData) {
    const developer = {
        name: "Муладжанов Тимур",
        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "Git",
            "Figma"
        ],
        learning: true,
        next: "React",
        projectCount: 11,
        monthsLearning: 6,
        services: []
    };

    const projectsController =
        initProjects(initialData.projects);

    const servicesController =
        initServices(
            developer.skills,
            initialData.services
        );

    const reviewsController =
        initReviews(initialData.reviews);

    // Function Declaration
    function sayHello() {
        console.log("ПАПАПАМ");
    }

    sayHello();
    sayHello();

    // Function Expression
    const greet = function (name) {
        const message = `Привет, ${name}!`;
        console.log(message);
    };

    greet("Айбек");
    greet("Алина");

    // Arrow Function
    const calculateTotal = (price, quantity) =>
        price * quantity;

    const total = calculateTotal(500, 3);

    console.log("Итого:", total);

    // Возврат значения
    const calculateDiscount = function (price, percent) {
        return price - price * percent / 100;
    };

    const finalPrice = calculateDiscount(1000, 15);

    console.log("Цена со скидкой:", finalPrice);

    // Разница между console.log() и return
    const printNumber = function () {
        console.log(10);
    };

    const returnNumber = function () {
        return 10;
    };

    const a = printNumber();
    const b = returnNumber();

    console.log(a);
    console.log(b);

    // Function Expression
    const getProjectCount = function () {
        return developer.projectCount;
    };

    console.log("Проектов:", getProjectCount());

    // Arrow Function
    const getExperience = () =>
        developer.monthsLearning;

    console.log("Месяцев обучения:", getExperience());

    // Три способа объявления функций
    function first() {
        return "JavaScript";
    }

    const second = function () {
        return "JavaScript";
    };

    const third = () => "JavaScript";

    console.log(first(), second(), third());

    // Массив как аргумент функции
    function showSkills(skills) {
        console.log("Навыки разработчика:");

        for (let i = 0; i < skills.length; i++) {
            console.log("- " + skills[i]);
        }
    }

    showSkills(developer.skills);

    // Статистика на странице
    function showStats() {
        document.querySelector("#stat-projects").textContent =
            getProjectCount();

        document.querySelector("#stat-experience").textContent =
            getExperience();

        document.querySelector("#stat-skills").textContent =
            developer.skills.length;
    }

    // Счётчик посещений в SessionStorage
    function showVisitCounter() {
        const visitCount =
            document.querySelector("#visit-count");

        if (!visitCount) return;

        let visits = 1;

        try {
            const previous = Number(
                sessionStorage.getItem(VISITS_KEY) ?? 0
            );

            visits =
                (Number.isFinite(previous) ? previous : 0) + 1;

            sessionStorage.setItem(
                VISITS_KEY,
                String(visits)
            );

        } catch (error) {
            console.warn("SessionStorage недоступен.");
        }

        visitCount.textContent = visits;
    }

    // Приветствие посетителя
    function setupGreeting() {
        const nameInput =
            document.querySelector("#visitor-name");

        const greetButton =
            document.querySelector("#greet-button");

        const greetingMessage =
            document.querySelector("#greeting-message");

        greetButton.addEventListener("click", function () {
            const name = nameInput.value.trim();

            if (name === "") {
                greetingMessage.textContent =
                    "Пожалуйста, введите своё имя.";

                nameInput.focus();
                return;
            }

            greetingMessage.textContent =
                `Привет, ${name}! Рад видеть тебя👋`;

            nameInput.value = "";
        });
    }

    // Запуск функций
    showStats();
    initTheme();
    initFAQ();
    initForm();
    showVisitCounter();
    setupGreeting();

    const button =
        document.querySelectorAll(".my-button");

    console.log(button);

    return {
        setProjects: projectsController.setProjects,
        setServices: servicesController.setServices,
        setReviews: reviewsController.setReviews
    };
}