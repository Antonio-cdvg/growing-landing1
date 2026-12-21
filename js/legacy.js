<<<<<<< HEAD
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


// ЛАБОРАТОРНАЯ №14. Ключи хранилища и вспомогательные функции

const THEME_KEY = "theme";
const FILTERS_KEY = "filters";
const FAVORITES_KEY = "favorites";
const DRAFT_KEY = "draft";
const VISITS_KEY = "visits";

function readStorage(key) {
    try {
        return localStorage.getItem(key); // null, если ключа нет
    } catch (error) {
        return null;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.warn(`Не удалось сохранить «${key}» в LocalStorage.`);
    }
}

function removeStorage(key) {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.warn(`Не удалось удалить «${key}» из LocalStorage.`);
    }
}

// Объекты и массивы хранятся строкой: stringify при записи, parse при чтении.
function saveJSON(key, value) {
    writeStorage(key, JSON.stringify(value));
}

function loadJSON(key, fallback) {
    try {
        // ?? подставляет запасное значение только для null и undefined
        return JSON.parse(readStorage(key) ?? JSON.stringify(fallback));
    } catch (error) {
        return fallback; // повреждённый JSON вызывает SyntaxError
    }
}

// Задание 02. Демонстрация методов LocalStorage.
function testLocalStorageMethods() {
    try {
        console.group("Проверка методов LocalStorage");

        // Получаем количество сохранённых ключей
        console.log("Количество ключей:", localStorage.length);

        // Перебираем все ключи
        for (let index = 0; index < localStorage.length; index++) {
            console.log(
                `Ключ №${index + 1}:`,
                localStorage.key(index)
            );
        }

        // Получаем значение по ключу
        console.log(
            "Текущая тема:",
            localStorage.getItem(THEME_KEY)
        );

        console.groupEnd();

    } catch (error) {
        console.warn("Ошибка LocalStorage:", error);
    }
}

// Задание 03 Тема сохраняется в LocalStorage и восстанавливается при загрузке.
function setupTheme() {
    const themeButton = document.querySelector("#theme-toggle");
    if (!themeButton) return;

    function applyTheme(isDark) {
        document.body.classList.toggle("dark-theme", isDark);

        themeButton.textContent = isDark ? "☀" : "☾";
        themeButton.setAttribute("aria-pressed", String(isDark));
        themeButton.setAttribute(
            "aria-label",
            isDark ? "Включить светлую тему" : "Включить тёмную тему"
        );
        themeButton.title = isDark ? "Светлая тема" : "Тёмная тема";
    }

    applyTheme(readStorage(THEME_KEY) === "dark");

    themeButton.addEventListener("click", function () {
        const isDark = !document.body.classList.contains("dark-theme");
        applyTheme(isDark);
        writeStorage(THEME_KEY, isDark ? "dark" : "light");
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

// Переключение отзывов (nextSlide вынесен из прежнего обработчика кнопки «→»).
function nextSlide() {
    currentReview++;

    if (currentReview >= reviews.length) {
        currentReview = 0; // после последнего отзыва снова первый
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
    const previousButton = document.querySelector("#prev-review");
    const nextButton = document.querySelector("#next-review");

    previousButton.addEventListener("click", previousSlide);
    nextButton.addEventListener("click", nextSlide);

    renderReview(currentReview);
}

// Задание 09. Автоматическая смена отзывов каждые 5 секунд.
// Задание 10. ID интервала хранится в intervalId: по нему интервал останавливают,
// а проверка !== null не даёт создать второй таймер.
const SLIDE_DELAY = 5000;
let intervalId = null;

function startSlider() {
    if (intervalId !== null) return;
    intervalId = setInterval(nextSlide, SLIDE_DELAY);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null; // clearInterval сам переменную не сбрасывает
}

function setupAutoSlider() {
    const slider = document.querySelector(".reviews-slider");
    if (!slider) return;

    slider.addEventListener("mouseenter", stopSlider); // наведение: пауза
    slider.addEventListener("mouseleave", startSlider); // курсор ушёл: продолжаем
    slider.addEventListener("focusin", stopSlider);     // то же для клавиатуры
    slider.addEventListener("focusout", startSlider);

    startSlider();
}

// Задание 06. SessionStorage: счётчик загрузок страницы в текущей вкладке.
// В отличие от LocalStorage, значение живёт до закрытия вкладки: F5 его не сбрасывает,
// а новая вкладка начнёт счёт заново.
function showVisitCounter() {
    const visitCount = document.querySelector("#visit-count");
    if (!visitCount) return;

    let visits = 1;
    try {
        const previous = Number(sessionStorage.getItem(VISITS_KEY) ?? 0);
        visits = (Number.isFinite(previous) ? previous : 0) + 1;
        sessionStorage.setItem(VISITS_KEY, String(visits));
    } catch (error) {
        console.warn("SessionStorage недоступен.");
    }

    visitCount.textContent = visits;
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
testLocalStorageMethods();
setupFAQ();
setupReviewSlider();
setupAutoSlider();
showVisitCounter();
setupGreeting();




const button = document.querySelectorAll(".my-button");
console.log(button);


// ЛАБОРАТОРНАЯ №12. Методы массивов и динамическое портфолио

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


// Берём изображения из HTML
const projectImageTemplate = document.querySelector("#project-image-sources");

if (projectImageTemplate) {
    const projectImageElements =
        projectImageTemplate.content.querySelectorAll("img[data-project-id]");

    projectImageElements.forEach(imageElement => {
        const projectId = Number(imageElement.dataset.projectId);

        const project = projects.find(item => item.id === projectId);

        if (project) {
            project.image = imageElement.getAttribute("src");
        }
    });
}


//Методы массивов вывод в консоль
//map(): новый массив названий; исходные объекты не меняются.
const projectTitles = projects.map(project => project.title);
console.log("Названия проектов:", projectTitles);
console.log("Длина совпадает с projects.length:", projectTitles.length === projects.length);

//find(): объект по ID или undefined, если такого ID нет.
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

//some() + includes(): есть ли хотя бы один проект с технологией.
function hasTechnology(technology) {
    return projects.some(project => project.technologies.includes(technology));
}

console.log("Есть проект с React:", hasTechnology("React"));       // true
console.log("Есть проект с Angular:", hasTechnology("Angular"));   // false

//JSON
const jsonProjects = JSON.stringify(projects);      // массив → строка
const restoredProjects = JSON.parse(jsonProjects);  // строка → массив
console.log("Тип jsonProjects:", typeof jsonProjects); // string
console.log("Тип restoredProjects:", typeof restoredProjects, Array.isArray(restoredProjects)); // object true
console.log("Проектов до и после:", projects.length, restoredProjects.length);

//(состояние) + (limit)
const PAGE_SIZE = 4;
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = PAGE_SIZE;
let query = ""; // текст поиска

const projectsList = document.querySelector("#projects-list");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countElement = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");
const favoritesToggle = document.querySelector("#favorites-toggle");
const favoritesCountElement = document.querySelector("#favorites-count");

//Избранное: храним только ID проектов.
// ID, которых нет в массиве projects, отбрасываем.
const savedFavorites = loadJSON(FAVORITES_KEY, []);
let favorites = Array.isArray(savedFavorites)
    ? savedFavorites.filter(id => projects.some(project => project.id === id))
    : [];
let onlyFavorites = false;

//Одна функция создаёт одну карточку
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");
    card.dataset.projectId = project.id;

    const art = document.createElement("div");
    art.classList.add("project-art");

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = `Превью проекта «${project.title}»`;
    image.loading = "lazy";
    art.appendChild(image);

    //Кнопка «Избранное»: aria-pressed показывает состояние.
    const isFav = favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-btn");
    heart.textContent = isFav ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFav));
    heart.setAttribute("aria-label", `Избранное: ${project.title}`);
    heart.addEventListener("click", () => toggleFavorite(project.id));
    art.appendChild(heart);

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

//Динамический вывод
function renderProjects(projectsToRender, limit = PAGE_SIZE) {
    projectsList.textContent = ""; // очистка контейнера через textContent
    projectsToRender.slice(0, limit).forEach(project => {
        projectsList.appendChild(createProjectCard(project));
    });
}

//Категории
function filterProjects(projectsToFilter, selectedCategory = "all") {
    if (selectedCategory === "all") {
        return projectsToFilter;
    }
    return projectsToFilter.filter(project => project.category === selectedCategory);
}

//Технологии
function filterByTechnology(projectsToFilter, selectedTechnology = "all") {
    if (selectedTechnology === "all") {
        return projectsToFilter;
    }
    return projectsToFilter.filter(project => project.technologies.includes(selectedTechnology));
}

//Сортировка (на копии массива)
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

//Счётчик
function updateCounter(count) {
    const shown = Math.min(count, limit);
    countElement.textContent =
        `Найдено: ${count} из ${projects.length} · Показано: ${shown}`;
}

//Empty State и кнопка «Показать ещё»
function updateEmptyState(filteredProjects) {
    emptyState.classList.toggle("hidden", filteredProjects.length !== 0);
    showMoreButton.classList.toggle("hidden", limit >= filteredProjects.length);
}

//задания 07–08: избранное
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id); // удаляем ID
    } else {
        favorites.push(id); // добавляем ID
    }

    saveJSON(FAVORITES_KEY, favorites);
    updateProjects();

    // Карточки перерисованы: возвращаем фокус на сердечко этого проекта.
    const heart = projectsList.querySelector(`[data-project-id="${id}"] .favorite-btn`);
    if (heart) heart.focus();
}

function filterFavorites(items) {
    return onlyFavorites
        ? items.filter(project => favorites.includes(project.id))
        : items;
}

function updateFavoritesCount() {
    favoritesCountElement.textContent = favorites.length; // все избранные ID
}

//сохранение и восстановление фильтров
function saveFilters() {
    saveJSON(FILTERS_KEY, { category, technology, sortBy });
}

function updateCategoryButtons() {
    categoryButtons.forEach(item => {
        const isActive = item.dataset.category === category;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
    });
}

function restoreFilters() {
    const saved = loadJSON(FILTERS_KEY, {}) ?? {};

    // Принимаем только допустимые значения, которые есть в разметке.
    const hasCategory = [...categoryButtons].some(button => button.dataset.category === saved.category);
    const hasTechnology = [...techSelect.options].some(option => option.value === saved.technology);
    const hasSort = [...sortSelect.options].some(option => option.value === saved.sortBy);

    category = hasCategory ? saved.category : category;
    technology = hasTechnology ? saved.technology : technology;
    sortBy = hasSort ? saved.sortBy : sortBy;

    // Кнопки и select должны совпадать с переменными состояния.
    updateCategoryButtons();
    techSelect.value = technology;
    sortSelect.value = sortBy;
}

//Единое обновление интерфейса
function updateProjects() {
    const bySearch = searchProjects(projects, query);
    const byCategory = filterProjects(bySearch, category);
    const byTechnology = filterByTechnology(byCategory, technology);
    const byFavorites = filterFavorites(byTechnology); //до подсчёта и renderProjects()
    const sorted = sortProjects(byFavorites, sortBy);

    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
    updateFavoritesCount();
}

//«Показать ещё»
function showMore() {
    limit += PAGE_SIZE;
    updateProjects();
}

//Обработчики: все вызывают updateProjects()
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        category = button.dataset.category;
        limit = PAGE_SIZE; // при смене фильтра лимит сбрасывается

        updateCategoryButtons();
        saveFilters();
        updateProjects();
    });
});

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = PAGE_SIZE;
    saveFilters();
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = PAGE_SIZE;
    saveFilters();
    updateProjects();
});

//Режим «только избранное».
favoritesToggle.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    limit = PAGE_SIZE; // при смене режима лимит сбрасывается

    favoritesToggle.classList.toggle("active", onlyFavorites);
    favoritesToggle.setAttribute("aria-pressed", String(onlyFavorites));
    updateProjects();
});

showMoreButton.addEventListener("click", showMore);

// Начальный вызов: сначала восстанавливаем сохранённые фильтры, потом рисуем.
restoreFilters();
updateProjects();

//Формы, RegExp, валидация, поиск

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

//Универсальный debounce: каждый вызов отменяет прежний таймер.
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

// Создаём один раз, а не при каждом input.
const delayedUpdate = debounce(updateProjects, 300);

// Любое изменение запроса сбрасывает limit до 4.
searchInput.addEventListener("input", () => {
    query = searchInput.value; // State обновляется сразу
    limit = PAGE_SIZE;

    if (query.trim() === "") {
        updateProjects(); // очистка поля: результаты сразу
    } else {
        delayedUpdate();  // ввод: один отложенный рендер через 300 мс
    }
});

searchClear.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = PAGE_SIZE;
    updateProjects();
    searchInput.focus();
});

//Ссылки на элементы формы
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

//блок статуса формы
// (не называем переменную status: это уже есть в window)
const formStatus = document.querySelector("#form-status");
const statusSpinner = formStatus.querySelector(".spinner");
const statusText = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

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

//Валидация имени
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

//Валидация email 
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

//Валидация телефона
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

//Маска телефона
function formatPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, "");

    // Если пользователь вводит +996 постепенно
    if (rawValue.trim().startsWith("+") && digits.length <= 3) {
        return "+" + digits;
    }

    // Убираем код страны, если он уже введён
    if (digits.startsWith("996")) {
        digits = digits.slice(3);
    }

    // Убираем начальный 0 у 10-значного местного номера
    if (digits.length === 10 && digits.startsWith("0")) {
        digits = digits.slice(1);
    }

    digits = digits.slice(0, 9);

    if (digits.length === 0) {
        return "";
    }

    let result = `+996 (${digits.slice(0, 3)}`;

    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;

    return result;
}
phoneField.addEventListener("input", () => {
    phoneField.value = formatPhone(phoneField.value);
});
//Остальные поля и счётчик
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

//Черновик: сохраняем только текст сообщения.
function saveDraft() {
    writeStorage(DRAFT_KEY, messageField.value);
}

messageField.value = readStorage(DRAFT_KEY) ?? "";
updateMessageCounter(); // счётчик показывает восстановленный текст
messageField.addEventListener("input", saveDraft);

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
//Promise: имитация отправки на сервер (2 секунды).
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) resolve("Заявка принята!");
            else reject(new Error("Ошибка отправки"));
        }, 2000);
    });
}

// Проверка обоих сценариев цепочкой then/catch/finally (результат в консоли).
function testSendForm() {
    [true, false].forEach(success => {
        sendForm(success)
            .then(message => console.log(`sendForm(${success}): ${message}`))
            .catch(error => console.log(`sendForm(${success}): ${error.message}`))
            .finally(() => console.log(`sendForm(${success}): завершено`));
    });
}
testSendForm();

//Состояния интерфейса: loading, success, error.
function setState(type, message = "") {
    formStatus.classList.remove("loading", "success", "error");
    formStatus.classList.add(type);
    formStatus.hidden = false;
    statusSpinner.hidden = type !== "loading"; // спиннер только при загрузке
    statusText.textContent = message;
    sendBtn.disabled = type === "loading";
}

// Блокировка всех полей формы на время отправки.
function setFormLocked(locked) {
    Array.from(contactForm.elements).forEach(element => {
        element.disabled = locked;
    });
    contactForm.setAttribute("aria-busy", String(locked));
}

// true - всегда успех, false — всегда ошибка,
// null - случайный результат (70% успеха примерно).
const FORCED_RESULT = null;
let sending = false; // флаг: пока идёт отправка, повторный submit игнорируется

// Один обработчик submit: async/await + try/catch/finally.
contactForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (sending) return;

    // Шесть проверок из лабораторной №13: каждая вызывается отдельно,
    // чтобы все ошибки были видны сразу.
    const checks = [
        validateName(), validateEmail(), validatePhone(),
        validateService(), validateMessage(), validateAgreement()
    ];

    if (!checks.every(Boolean)) {
        setState("error", "Исправьте ошибки в форме.");
        contactForm.querySelector(".invalid").focus();
        return; // форму при ошибке не очищаем
    }

    // FormData собираем ДО блокировки: заблокированные поля в неё не попадают.
    const data = Object.fromEntries(new FormData(contactForm));
    console.log("Данные формы (локальная обработка):", data);

    sending = true;
    setFormLocked(true);
    setState("loading", "Отправляем данные...");

    try {
        const result = await sendForm(FORCED_RESULT ?? (Math.random() > 0.3));

        contactForm.reset();  // значения полей
        resetFormState();     // стили, ошибки, счётчик
        removeStorage(DRAFT_KEY); // при успехе черновик больше не нужен
        setState("success", `${result} Спасибо, ${data.name}!`);
    } catch (error) {
        // При ошибке данные и черновик остаются, повторная отправка доступна.
        setState("error", `${error.message}. Данные сохранены, попробуйте ещё раз.`);
    } finally {
        sending = false;
        setFormLocked(false);

        if (document.activeElement === document.body) {
            sendBtn.focus({ preventScroll: true }); // блокировка сбросила фокус
        }
    }
});

// Связь карточек услуг с формой
const servicesList = document.querySelector("#services-list");

servicesList.addEventListener("click", event => {
    const orderButton = event.target.closest(".order-btn");
    if (!orderButton || sending) return;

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

    // Обновляем счётчик символов и черновик (поле изменено программно)
    updateMessageCounter();
    saveDraft();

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
=======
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
>>>>>>> 6443ede (Добавил 15 лабораторную работу)
