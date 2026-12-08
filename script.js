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
        rating: 5, year: 2025, 
    },
    {
        id: 2, title: "Coffee Bloom",
        description: "Одностраничный сайт кофейни: меню, галерея и интерактивная карта зала.",
        category: "landing", technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4, year: 2024, 
    },
    {
        id: 3, title: "Travel Kyrgyzstan",
        description: "Туристический лендинг с маршрутами по Иссык-Кулю и Тянь-Шаню.",
        category: "landing", technologies: ["HTML", "CSS"],
        rating: 4, year: 2026, 
    },
    {
        id: 4, title: "Fitness Pulse",
        description: "Лендинг фитнес-клуба с расписанием тренировок и калькулятором абонемента.",
        category: "landing", technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3, year: 2023, 
    },
    {
        id: 5, title: "Book Corner",
        description: "Интернет-магазин книг с каталогом, карточками товаров и корзиной.",
        category: "shop", technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4, year: 2025, 
    },
    {
        id: 6, title: "Sneaker Drop",
        description: "Магазин кроссовок с фильтрами по размеру и динамическим каталогом.",
        category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5, year: 2026, 
    },
    {
        id: 7, title: "Eco Market",
        description: "Витрина эко-товаров с адаптивной сеткой и страницей оформления заказа.",
        category: "shop", technologies: ["HTML", "CSS"],
        rating: 3, year: 2024, 
    },
    {
        id: 8, title: "Tech Gadgets",
        description: "Магазин электроники со сравнением товаров и избранным.",
        category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4, year: 2025,
    },
    {
        id: 9, title: "Task Planner",
        description: "Планировщик задач с категориями, отметкой выполнения и счётчиком.",
        category: "app", technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5, year: 2025, 
    },
    {
        id: 10, title: "Weather Now",
        description: "Приложение погоды с прогнозом на неделю и переключением единиц.",
        category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4, year: 2026, 
    },
    {
        id: 11, title: "Budget Tracker",
        description: "Трекер личных расходов с диаграммой по категориям и месячным лимитом.",
        category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5, year: 2024, 
    },
    {
        id: 12, title: "Quiz Master",
        description: "Викторина с таймером, подсчётом баллов и итоговой таблицей результатов.",
        category: "app", technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3, year: 2023, 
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

// это для фото в карточках
// Получаем шаблон с изображениями из HTML
const imageSources = document.querySelector("#project-image-sources");

// Функция получения пути к изображению по ID проекта
function getProjectImage(projectId) {
    const imageSource = imageSources.content.querySelector(
        `[data-project-id="${projectId}"]`
    );

    if (imageSource) {
        return imageSource.getAttribute("src");
    }

    return "";
}
// ---------- Задание 07. Одна функция создаёт одну карточку ----------
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const art = document.createElement("div");
    art.classList.add("project-art");

const image = document.createElement("img");

image.src = getProjectImage(project.id);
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

// 2 commit
// =================================
// ЛАБОРАТОРНАЯ №13. REGEXP
// =================================

// Проверка имени
const namePattern = /^[А-ЯЁа-яёA-Za-z\s-]{2,40}$/;

// Проверка email
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Проверка телефона Кыргызстана
const phonePattern = /^\+996\s?\(?\d{3}\)?\s?\d{3}-?\d{3}$/;


// Функция проверки имени
function validateName(name) {
    return namePattern.test(name.trim());
}

// Функция проверки email
function validateEmail(email) {
    return emailPattern.test(email.trim());
}

// Функция проверки телефона
function validatePhone(phone) {
    return phonePattern.test(phone.trim());
}