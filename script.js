// Данные разработчика. Массивы и объекты используются для наполнения страницы.
const developer = {
    name: "Муладжанов Тимур",
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
    learning: true,
    next: "React",
    projectCount: 11,
    monthsLearning: 6,
    services: [
        {
            icon: "◈",
            value: "landing",
            title: "Лендинги",
            description: "Современные одностраничные сайты с понятной структурой."
        },
        {
            icon: "▦",
            value: "responsive",
            title: "Адаптивная вёрстка",
            description: "Аккуратные интерфейсы для телефона, планшета и компьютера."
        },
        {
            icon: "⌘",
            value: "interactive",
            title: "Интерактивность",
            description: "Кнопки, формы и динамические элементы на JavaScript."
        }
    ]
};

// Массив объектов с отзывами.
const reviews = [
    {
        text: "Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа",
        author: "Маша.К",
        role: "отзыв",
        avatar: "MK"
    },
    {
        text: "Страница выглядит аккуратно, а разделы удобно расположены. Хорошая работа",
        author: "Antonio.b",
        role: "отзыв",
        avatar: "Ab"
    },
    {
        text: "Самый лучший сайт который я видел в своей жизни",
        author: "Аскаров.И",
        role: "отзыв",
        avatar: "АИ"
    }
];

// Задание 1. Function Declaration.
function sayHello() {
    console.log("ПАПАПАМ");
}
sayHello();
sayHello();

// Задание 2. Function Expression.
const greet = function (name) {
    const message = `Привет, ${name}!`;
    console.log(message);
};
greet("Айбек");
greet("Алина");

// Задание 3. Arrow Function.
const calculateTotal = (price, quantity) => price * quantity;
const total = calculateTotal(500, 3);
console.log("Итого:", total);

// Задание 4. Возврат значения.
const calculateDiscount = function (price, percent) {
    return price - price * percent / 100;
};
const finalPrice = calculateDiscount(1000, 15);
console.log("Цена со скидкой:", finalPrice);

// Задание 5. Разница между console.log() и return.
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

// Задание 7. Function Expression.
const getProjectCount = function () {
    return developer.projectCount;
};
console.log("Проектов:", getProjectCount());

// Задание 8. Arrow Function.
const getExperience = () => developer.monthsLearning;
console.log("Месяцев обучения:", getExperience());

// Задание 9. Сравнение трёх способов объявления функций.
function first() {
    return "JavaScript";
}
const second = function () {
    return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());

// Задание 10. Массив как аргумент функции.
function showSkills(skills) {
    console.log("Навыки разработчика:");
    for (let i = 0; i < skills.length; i++) {
        console.log("- " + skills[i]);
    }
}
showSkills(developer.skills);

// Задание 11. Создание HTML-элемента.
function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-tag");
    tag.textContent = skill;
    return tag;
}

// Задание 12. Вывод массива навыков на страницу.
function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    if (!container) return;

    container.replaceChildren();

    for (let i = 0; i < skills.length; i++) {
        const tag = createSkillTag(skills[i]);
        container.appendChild(tag);
    }
}

// Задание 13. Создание карточки услуги.
function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    // Лаб. №13, задание 14: кнопка «Заказать», услуга передаётся через data-service.
    const orderButton = document.createElement("button");
    orderButton.type = "button";
    orderButton.classList.add("order-btn");
    orderButton.dataset.service = service.value;
    orderButton.textContent = "Заказать";

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.append(icon, number, title, description, orderButton, arrow);
    return card;
}

// Задание 14. Вывод массива услуг на страницу.
function renderServices(services) {
    const container = document.querySelector("#services-list");
    if (!container) return;

    container.replaceChildren();

    for (let i = 0; i < services.length; i++) {
        const card = createServiceCard(services[i], i);
        container.appendChild(card);
    }
}

// Задание 15. Добавление нового элемента в массив.
developer.services.push({
    icon: "⚙",
    value: "webapp",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});
developer.services[1].title = "Адаптивная вёрстка сайтов";





// Функция отображения статистики.
function showStats() {
    document.querySelector("#stat-projects").textContent = getProjectCount();
    document.querySelector("#stat-experience").textContent = getExperience();
    document.querySelector("#stat-skills").textContent = developer.skills.length;
}




// Смена светлой и тёмной темы.
function setupTheme() {
    const themeButton = document.querySelector("#theme-toggle");
    if (!themeButton) return;

    themeButton.addEventListener("click", function () {
        const isDark = document.body.classList.toggle("dark-theme");

        themeButton.textContent = isDark ? "☀" : "☾";
        themeButton.setAttribute("aria-pressed", String(isDark));
        themeButton.setAttribute(
            "aria-label",
            isDark ? "Включить светлую тему" : "Включить тёмную тему"
        );
        themeButton.title = isDark ? "Светлая тема" : "Тёмная тема";
    });
}

// Аккордеон: открываем выбранный вопрос и закрываем остальные.
function setupFAQ() {
    const questions = document.querySelectorAll(".faq-question");

    questions.forEach(function (question) {
        const answer = question.closest(".faq-item").querySelector(".faq-answer");
        if (answer) answer.hidden = true;

        question.addEventListener("click", function () {
            const currentItem = question.closest(".faq-item");
            const wasOpen = currentItem.classList.contains("active");

            document.querySelectorAll(".faq-item").forEach(function (item) {
                item.classList.remove("active");

                const button = item.querySelector(".faq-question");
                const answer = item.querySelector(".faq-answer");
                const icon = item.querySelector(".faq-icon, .faq-question span");

                if (button) button.setAttribute("aria-expanded", "false");
                if (answer) answer.hidden = true;
                if (icon) icon.textContent = "＋";
            });

            if (!wasOpen) {
                currentItem.classList.add("active");
                question.setAttribute("aria-expanded", "true");

                const answer = currentItem.querySelector(".faq-answer");
                const icon = question.querySelector("span");

                if (answer) answer.hidden = false;
                if (icon) icon.textContent = "−";
            }
        });
    });
}

// Вывод одного отзыва из массива.
let currentReview = 0;

function renderReview(index) {
    const review = reviews[index];
    if (!review) return;

    document.querySelector("#review-text").textContent = review.text;
    document.querySelector("#review-author").textContent = review.author;
    document.querySelector("#review-role").textContent = review.role;
    document.querySelector(".review-avatar").textContent = review.avatar;

    document.querySelector("#review-counter").textContent =
        String(index + 1).padStart(2, "0") + " / " +
        String(reviews.length).padStart(2, "0");
}

// Переключение отзывов кнопками.
function setupReviewSlider() {
    const previousButton = document.querySelector("#prev-review");
    const nextButton = document.querySelector("#next-review");

    previousButton.addEventListener("click", function () {
        currentReview--;

        if (currentReview < 0) {
            currentReview = reviews.length - 1;
        }

        renderReview(currentReview);
    });

    nextButton.addEventListener("click", function () {
        currentReview++;

        if (currentReview >= reviews.length) {
            currentReview = 0;
        }

        renderReview(currentReview);
    });

    renderReview(currentReview);
}

// Функция приветствия посетителя.
function setupGreeting() {
    const nameInput = document.querySelector("#visitor-name");
    const greetButton = document.querySelector("#greet-button");
    const greetingMessage = document.querySelector("#greeting-message");

    greetButton.addEventListener("click", function () {
        const name = nameInput.value.trim();

        if (name === "") {
            greetingMessage.textContent = "Пожалуйста, введите своё имя.";
            nameInput.focus();
            return;
        }

        greetingMessage.textContent =
            `Привет, ${name}! Рад видеть тебя👋`;

        nameInput.value = "";
    });
}


// Запуск функций
renderSkills(developer.skills);
renderServices(developer.services);
showStats();
setupTheme();
setupFAQ();
setupReviewSlider();
setupGreeting();




const button = document.querySelectorAll(".my-button");
console.log(button);


// =========================================================
// ЛАБОРАТОРНАЯ №12. Методы массивов и динамическое портфолио
// =========================================================

// ---------- Задание 01. Массив проектов (12 объектов) ----------
// Учебные вымышленные проекты: по 4 лендинга, магазина и приложения.
// React есть только у магазинов и приложений — лендинги + React дают пустое состояние.
const projects = [
    {
        id: 1, title: "Creative Studio",
        description: "Лендинг креативного агентства с крупным hero-блоком и портфолио команды.",
        category: "landing", technologies: ["HTML", "CSS"],
        rating: 5, year: 2025, image: "images/project-01.svg"
    },
    {
        id: 2, title: "Coffee Bloom",
        description: "Одностраничный сайт кофейни: меню, галерея и интерактивная карта зала.",
        category: "landing", technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4, year: 2024, image: "images/project-02.svg"
    },
    {
        id: 3, title: "Travel Kyrgyzstan",
        description: "Туристический лендинг с маршрутами по Иссык-Кулю и Тянь-Шаню.",
        category: "landing", technologies: ["HTML", "CSS"],
        rating: 4, year: 2026, image: "images/project-03.svg"
    },
    {
        id: 4, title: "Fitness Pulse",
        description: "Лендинг фитнес-клуба с расписанием тренировок и калькулятором абонемента.",
        category: "landing", technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3, year: 2023, image: "images/project-04.svg"
    },
    {
        id: 5, title: "Book Corner",
        description: "Интернет-магазин книг с каталогом, карточками товаров и корзиной.",
        category: "shop", technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4, year: 2025, image: "images/project-05.svg"
    },
    {
        id: 6, title: "Sneaker Drop",
        description: "Магазин кроссовок с фильтрами по размеру и динамическим каталогом.",
        category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5, year: 2026, image: "images/project-06.svg"
    },
    {
        id: 7, title: "Eco Market",
        description: "Витрина эко-товаров с адаптивной сеткой и страницей оформления заказа.",
        category: "shop", technologies: ["HTML", "CSS"],
        rating: 3, year: 2024, image: "images/project-07.svg"
    },
    {
        id: 8, title: "Tech Gadgets",
        description: "Магазин электроники со сравнением товаров и избранным.",
        category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4, year: 2025, image: "images/project-08.svg"
    },
    {
        id: 9, title: "Task Planner",
        description: "Планировщик задач с категориями, отметкой выполнения и счётчиком.",
        category: "app", technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5, year: 2025, image: "images/project-09.svg"
    },
    {
        id: 10, title: "Weather Now",
        description: "Приложение погоды с прогнозом на неделю и переключением единиц.",
        category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4, year: 2026, image: "images/project-10.svg"
    },
    {
        id: 11, title: "Budget Tracker",
        description: "Трекер личных расходов с диаграммой по категориям и месячным лимитом.",
        category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5, year: 2024, image: "images/project-11.svg"
    },
    {
        id: 12, title: "Quiz Master",
        description: "Викторина с таймером, подсчётом баллов и итоговой таблицей результатов.",
        category: "app", technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3, year: 2023, image: "images/project-12.svg"
    }
];

// ---------- Задания 04–06. Методы массивов (вывод в консоль) ----------
// Задание 04. map(): новый массив названий; исходные объекты не меняются.
const projectTitles = projects.map(project => project.title);
console.log("Названия проектов:", projectTitles);
console.log("Длина совпадает с projects.length:", projectTitles.length === projects.length);

// Задание 05. find(): объект по ID или undefined, если такого ID нет.
function findProjectById(id) {
    return projects.find(project => project.id === id);
}

const foundProject = findProjectById(3);
const missingProject = findProjectById(999);
console.log("Проект с ID 3:", foundProject);
console.log("Проект с ID 999:", missingProject); // undefined
// К свойствам нельзя обращаться сразу: missingProject.title вызвал бы TypeError,
// потому что у undefined нет свойств. Сначала проверяем результат условием.
if (missingProject) {
    console.log(missingProject.title);
} else {
    console.log("Проект с таким ID не найден — обращение к свойствам пропущено.");
}

// Задание 06. some() + includes(): есть ли хотя бы один проект с технологией.
function hasTechnology(technology) {
    return projects.some(project => project.technologies.includes(technology));
}

console.log("Есть проект с React:", hasTechnology("React"));       // true
console.log("Есть проект с Angular:", hasTechnology("Angular"));   // false

// ---------- Задание 15 (состояние) + задание 13 (limit) ----------
const PAGE_SIZE = 4;
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = PAGE_SIZE;
let query = ""; // лаб. №13: текст поиска

const projectsList = document.querySelector("#projects-list");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countElement = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");

// ---------- Задание 07. Одна функция создаёт одну карточку ----------
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const art = document.createElement("div");
    art.classList.add("project-art");

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = `Превью проекта «${project.title}»`;
    image.loading = "lazy";
    art.appendChild(image);

    const body = document.createElement("div");
    body.classList.add("project-body");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.classList.add("project-description");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.classList.add("project-tags");
    project.technologies.forEach(tech => {
        const tag = document.createElement("span");
        tag.classList.add("project-tag");
        tag.textContent = tech;
        tags.appendChild(tag);
    });

    const footer = document.createElement("div");
    footer.classList.add("project-footer");

    const rating = document.createElement("span");
    rating.classList.add("project-rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
    rating.setAttribute("aria-label", `Рейтинг: ${project.rating} из 5`);

    const year = document.createElement("span");
    year.classList.add("project-year");
    year.textContent = `${project.year} год`;

    footer.appendChild(rating);
    footer.appendChild(year);

    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(tags);
    body.appendChild(footer);

    card.appendChild(art);
    card.appendChild(body);

    return card;
}

// ---------- Задание 08. Динамический вывод ----------
function renderProjects(projectsToRender, limit = PAGE_SIZE) {
    projectsList.textContent = ""; // очистка контейнера через textContent
    projectsToRender.slice(0, limit).forEach(project => {
        projectsList.appendChild(createProjectCard(project));
    });
}

// ---------- Задание 09. Категории ----------
function filterProjects(projectsToFilter, selectedCategory = "all") {
    if (selectedCategory === "all") {
        return projectsToFilter;
    }
    return projectsToFilter.filter(project => project.category === selectedCategory);
}

// ---------- Задание 10. Технологии ----------
function filterByTechnology(projectsToFilter, selectedTechnology = "all") {
    if (selectedTechnology === "all") {
        return projectsToFilter;
    }
    return projectsToFilter.filter(project => project.technologies.includes(selectedTechnology));
}

// ---------- Задание 11. Сортировка (на копии массива) ----------
function sortProjects(projectsToSort, selectedSort = "default") {
    const copy = [...projectsToSort];

    switch (selectedSort) {
        case "name-asc":
            copy.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "name-desc":
            copy.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating":
            copy.sort((a, b) => b.rating - a.rating);
            break;
        case "year":
            copy.sort((a, b) => b.year - a.year);
            break;
        default:
            // исходный порядок: копия уже в порядке массива
            break;
    }

    return copy;
}

// ---------- Задание 12. Счётчик ----------
function updateCounter(count) {
    const shown = Math.min(count, limit);
    countElement.textContent =
        `Найдено: ${count} из ${projects.length} · Показано: ${shown}`;
}

// ---------- Задание 14. Empty State и кнопка «Показать ещё» ----------
function updateEmptyState(filteredProjects) {
    emptyState.classList.toggle("hidden", filteredProjects.length !== 0);
    showMoreButton.classList.toggle("hidden", limit >= filteredProjects.length);
}

// ---------- Задание 15. Единое обновление интерфейса ----------
function updateProjects() {
    const bySearch = searchProjects(projects, query);
    const byCategory = filterProjects(bySearch, category);
    const byTechnology = filterByTechnology(byCategory, technology);
    const sorted = sortProjects(byTechnology, sortBy);

    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}

// ---------- Задание 13. «Показать ещё» ----------
function showMore() {
    limit += PAGE_SIZE;
    updateProjects();
}

// ---------- Обработчики: все вызывают updateProjects() ----------
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        category = button.dataset.category;
        limit = PAGE_SIZE; // при смене фильтра лимит сбрасывается

        categoryButtons.forEach(item => {
            const isActive = item === button;
            item.classList.toggle("active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });

        updateProjects();
    });
});

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = PAGE_SIZE;
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = PAGE_SIZE;
    updateProjects();
});

showMoreButton.addEventListener("click", showMore);

// Начальный вызов после подключения событий.
updateProjects();

// ЛАБОРАТОРНАЯ №13. Формы, RegExp, валидация, поиск

//  02–04 Поиск по title description и technologies
const searchInput = document.querySelector("#project-search");
const searchClear = document.querySelector("#search-clear");

function searchProjects(projects, query = "") {
    query = query.trim().toLowerCase();

    // Пустой запрос: includes("") всегда true — возвращаются все проекты.
    // filter() создаёт новый массив, исходный не меняется.
    return projects.filter(project =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some(tech => tech.toLowerCase().includes(query))
    );
}

// Задание 5. Любое изменение запроса сбрасывает limit до 4.
searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = PAGE_SIZE;
    updateProjects();
});

searchClear.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = PAGE_SIZE;
    updateProjects();
    searchInput.focus();
});

// Задание 06. Ссылки на элементы формы
const contactForm = document.querySelector("#contact-form");
const nameField = document.querySelector("#contact-name");
const emailField = document.querySelector("#contact-email");
const phoneField = document.querySelector("#contact-phone");
const serviceField = document.querySelector("#contact-service");
const messageField = document.querySelector("#contact-message");
const agreeField = document.querySelector("#contact-agree");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreeError = document.querySelector("#agree-error");

const messageCount = document.querySelector("#message-count");
const formFeedback = document.querySelector("#form-feedback");

// Регулярные выражения без флага g, чтобы test() не менял lastIndex.
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// Показ результата проверки: текст ошибки, классы invalid/valid, aria-invalid.
function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

// Задание 08 Валидация имени
function validateName() {
    const value = nameField.value.trim();
    let message = "";

    if (value === "") {
        message = "Введите имя";
    } else if (value.length < 2) {
        message = "Имя должно содержать минимум 2 символа";
    } else if (value.length > 50) {
        message = "Имя не должно превышать 50 символов";
    } else if (!nameRe.test(value)) {
        message = "Допустимы только буквы, пробел и дефис";
    }

    return showResult(nameField, nameError, message);
}

// Задание 09 Валидация email 
function validateEmail() {
    const value = emailField.value.trim();
    let message = "";

    if (value === "") {
        message = "Введите email";
    } else if (!emailRe.test(value)) {
        message = "Введите корректный email";
    }

    return showResult(emailField, emailError, message);
}

// Задание 10 Валидация телефона
function validatePhone() {
    // Убираем пробелы, скобки и дефисы, затем проверяем +996 и ровно 9 цифр.
    const phone = phoneField.value.trim().replace(/[\s()-]/g, "");
    let message = "";

    if (phone === "") {
        message = "Введите номер телефона";
    } else if (!phoneRe.test(phone)) {
        message = "Введите номер в формате +996 (700) 123-456";
    }

    return showResult(phoneField, phoneError, message);
}

// Задание 11. Маска телефона
function formatPhone(rawValue) {
    // 1. Оставляем только цифры (в том числе из вставленного текста).
    let digits = rawValue.replace(/\D/g, "");

    // 2. Если есть код страны 996 - отделяем его, чтобы не дублировать.
    if (digits.startsWith("996")) {
        digits = digits.slice(3);
    }

    // 3. Национальная часть - не больше 9 цифр.
    digits = digits.slice(0, 9);

    // 4. Очистка поля: нет цифр - нет и префикса.
    if (digits === "") {
        return "";
    }

    // 5. Формируем строку по мере ввода: удаление работает, т.к разделители
    //    добавляются только тогда, когда за ними уже есть цифры
    let result = `+996 (${digits.slice(0, 3)}`;
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;

    return result;
}

phoneField.addEventListener("input", () => {
    phoneField.value = formatPhone(phoneField.value);
});

// Задание 12. Остальные поля и счётчик
function validateService() {
    const message = serviceField.value === "" ? "Выберите услугу" : "";
    return showResult(serviceField, serviceError, message);
}

function validateMessage() {
    const length = messageField.value.trim().length;
    let message = "";

    if (length === 0) {
        message = "Введите сообщение";
    } else if (length < 10) {
        message = "Сообщение должно содержать минимум 10 символов";
    } else if (length > 500) {
        message = "Сообщение не должно превышать 500 символов";
    }

    return showResult(messageField, messageError, message);
}

function validateAgreement() {
    const message = agreeField.checked ? "" : "Необходимо согласие на обработку данных";
    return showResult(agreeField, agreeError, message);
}

function updateMessageCounter() {
    messageCount.textContent = messageField.value.length; // фактическая длина
}

messageField.addEventListener("input", updateMessageCounter);

// Поле уже помечено ошибкой - перепроверяем его по мере исправления.
function revalidateOnInput(field, validate, eventName = "input") {
    field.addEventListener(eventName, () => {
        if (field.classList.contains("invalid")) {
            validate();
        }
    });
}

revalidateOnInput(nameField, validateName);
revalidateOnInput(emailField, validateEmail);
revalidateOnInput(phoneField, validatePhone);
revalidateOnInput(messageField, validateMessage);
revalidateOnInput(serviceField, validateService, "change");
revalidateOnInput(agreeField, validateAgreement, "change");

// Очистка стилей, ошибок и счётчика после успешной отправки.
function resetFormState() {
    const fields = [nameField, emailField, phoneField, serviceField, messageField, agreeField];
    const errors = [nameError, emailError, phoneError, serviceError, messageError, agreeError];

    fields.forEach(field => {
        field.classList.remove("valid", "invalid");
        field.removeAttribute("aria-invalid");
    });
    errors.forEach(error => {
        error.textContent = "";
    });

    updateMessageCounter();
}
//Задания 07 и 13. Один обработчик submit
contactForm.addEventListener("submit", event => {
    event.preventDefault();
    formFeedback.textContent = "";
    formFeedback.classList.remove("is-error", "is-success");

    // Каждая проверка вызывается отдельно, чтобы все ошибки были видны сразу.
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isServiceValid = validateService();
    const isMessageValid = validateMessage();
    const isAgreeValid = validateAgreement();

    const isFormValid = isNameValid && isEmailValid && isPhoneValid &&
        isServiceValid && isMessageValid && isAgreeValid;

    if (!isFormValid) {
        formFeedback.textContent = "Исправьте ошибки в форме.";
        formFeedback.classList.add("is-error");
        contactForm.querySelector(".invalid").focus();
        return; // форму при ошибке не очищаем
    }

    // Сбор данных: ключи совпадают с атрибутами name (только тестовые данные).
    const data = Object.fromEntries(new FormData(contactForm));
    console.log("Данные формы (локальная обработка):", data);

    formFeedback.textContent =
        `Спасибо, ${data.name}! Заявка принята и обработана локально, без сервера.`;
    formFeedback.classList.add("is-success");

    contactForm.reset();   // значения полей
    resetFormState();      // стили, ошибки, счётчик
});


// Задание 14. Связь карточек услуг с формой
const servicesList = document.querySelector("#services-list");

servicesList.addEventListener("click", event => {
    const orderButton = event.target.closest(".order-btn");
    if (!orderButton) return;

    // Выбираем услугу
    serviceField.value = orderButton.dataset.service;

    // Автоматически заполняем сообщение
    const serviceMessages = {
        landing: "Здравствуйте! Я хочу создать сайт в формате лендинга.",
        responsive: "Здравствуйте! Мне нужна адаптивная вёрстка сайта.",
        interactive: "Здравствуйте! Я хочу добавить интерактивность на сайт.",
        webapp: "Здравствуйте! Я хочу создать веб-приложение."
    };

    messageField.value = serviceMessages[serviceField.value] || "";

    // Обновляем счётчик символов
    updateMessageCounter();

    // Проверяем заполненные поля, если ранее были ошибки
    if (serviceField.classList.contains("invalid")) {
        validateService();
    }

    if (messageField.classList.contains("invalid")) {
        validateMessage();
    }

    // Переходим к контактной форме
    contactForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    nameField.focus({ preventScroll: true });
});
