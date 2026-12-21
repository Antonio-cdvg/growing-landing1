<<<<<<< HEAD

import { readJSON, writeJSON } from "./storage.js";

let projects = [];

const PAGE_SIZE = 4;

let category = "all";
let technology = "all";
let sortBy = "default";
let query = "";
let limit = PAGE_SIZE;
let onlyFavorites = false;

let favorites = readJSON("favorites", []);

const list = document.querySelector("#projects-list");
const status = document.querySelector("#projects-status");
const empty = document.querySelector("#empty-state");
const more = document.querySelector("#show-more");
const count = document.querySelector("#count");

const categoryButtons = [
  ...document.querySelectorAll(".category")
];

const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const searchInput = document.querySelector("#project-search");
const searchClear = document.querySelector("#search-clear");
const favToggle = document.querySelector("#favorites-toggle");
const favCount = document.querySelector("#favorites-count");

let debounceTimer;

function makeCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.dataset.projectId = project.id;

  const art = document.createElement("div");
  art.className = "project-art";

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = "Превью проекта " + project.title;
  img.loading = "lazy";

  const heart = document.createElement("button");
  heart.type = "button";
  heart.className = "favorite-btn";

  const selected = favorites.includes(project.id);

  heart.textContent = selected ? "♥" : "♡";
  heart.setAttribute("aria-pressed", String(selected));
  heart.setAttribute(
    "aria-label",
    "Избранное: " + project.title
  );

  heart.addEventListener("click", () => {
    favorites = favorites.includes(project.id)
      ? favorites.filter(id => id !== project.id)
      : [...favorites, project.id];

    writeJSON("favorites", favorites);
    render();
  });

  art.append(img, heart);

  const body = document.createElement("div");
  body.className = "project-body";

  const title = document.createElement("h3");
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.className = "project-description";
  desc.textContent = project.description;

  const tags = document.createElement("div");
  tags.className = "project-tags";

  project.technologies.forEach(tech => {
    const tag = document.createElement("span");
    tag.className = "project-tag";
    tag.textContent = tech;
    tags.append(tag);
  });

  const footer = document.createElement("div");
  footer.className = "project-footer";

  const rating = document.createElement("span");
  rating.className = "project-rating";
  rating.textContent =
    "★".repeat(project.rating) +
    "☆".repeat(5 - project.rating);

  const year = document.createElement("span");
  year.textContent = project.year + " год";

  footer.append(rating, year);

  body.append(title, desc, tags, footer);
  card.append(art, body);

  return card;
}

function filtered() {
  const q = query.trim().toLowerCase();

  let result = projects.filter(project =>
    (
      project.title + " " +
      project.description + " " +
      project.technologies.join(" ")
    ).toLowerCase().includes(q)
  );

  if (category !== "all") {
    result = result.filter(
      project => project.category === category
    );
  }

  if (technology !== "all") {
    result = result.filter(
      project => project.technologies.includes(technology)
    );
  }

  if (onlyFavorites) {
    result = result.filter(
      project => favorites.includes(project.id)
    );
  }

  if (sortBy === "name-asc") {
    result.sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  if (sortBy === "name-desc") {
    result.sort((a, b) =>
      b.title.localeCompare(a.title)
    );
  }

  if (sortBy === "rating") {
    result.sort((a, b) =>
      b.rating - a.rating
    );
  }

  if (sortBy === "year") {
    result.sort((a, b) =>
      b.year - a.year
    );
  }

  return result;
}

function render() {
  const result = filtered();

  list.replaceChildren();

  result.slice(0, limit).forEach(project => {
    list.append(makeCard(project));
  });

  count.textContent =
    `Показано ${Math.min(limit, result.length)} из ${result.length} проектов`;

  empty.classList.toggle(
    "hidden",
    result.length !== 0
  );

  more.hidden = limit >= result.length;

  favCount.textContent = favorites.length;

  categoryButtons.forEach(button => {
    const active =
      button.dataset.category === category;

    button.classList.toggle("active", active);

    button.setAttribute(
      "aria-pressed",
      String(active)
    );
  });

  favToggle.classList.toggle(
    "active",
    onlyFavorites
  );

  favToggle.setAttribute(
    "aria-pressed",
    String(onlyFavorites)
  );
}

function saveFilters() {
  writeJSON("filters", {
    category,
    technology,
    sortBy
  });
}

function restoreFilters() {
  const saved = readJSON("filters", {});

  if (
    categoryButtons.some(
      button => button.dataset.category === saved.category
    )
  ) {
    category = saved.category;
  }

  if (
    [...techSelect.options].some(
      option => option.value === saved.technology
    )
  ) {
    technology = saved.technology;
  }

  if (
    [...sortSelect.options].some(
      option => option.value === saved.sortBy
    )
  ) {
    sortBy = saved.sortBy;
  }

  techSelect.value = technology;
  sortSelect.value = sortBy;
}

export function setProjects(data) {
  projects = Array.isArray(data) ? data : [];

  list.hidden = false;

  document.querySelector(
    "#content-retry"
  ).hidden = true;

  favorites = favorites.filter(id =>
    projects.some(project => project.id === id)
  );

  writeJSON("favorites", favorites);

  status.hidden = true;

  restoreFilters();
  render();
}

export function initProjects() {
  categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
      category = button.dataset.category;
      limit = PAGE_SIZE;

      saveFilters();
      render();
    });
  });

  techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = PAGE_SIZE;

    saveFilters();
    render();
  });

  sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = PAGE_SIZE;

    saveFilters();
    render();
  });

  favToggle.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    limit = PAGE_SIZE;
    render();
  });

  more.addEventListener("click", () => {
    limit += PAGE_SIZE;
    render();
  });

  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = PAGE_SIZE;

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(render, 250);
  });

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = PAGE_SIZE;

    render();
    searchInput.focus();
  });
}

export function showProjectState(type, message = "") {
  status.hidden = type === "success";
  status.textContent = message;

  list.hidden =
    type === "loading" || type === "error";

  document.querySelector(
    "#content-retry"
  ).hidden = type !== "error";

  if (type === "loading") {
    status.textContent = "Загружаем проекты…";
  }

  if (type === "empty") {
    status.textContent = "Проекты пока отсутствуют.";
  }
}
=======
import {
    FILTERS_KEY,
    FAVORITES_KEY,
    loadJSON,
    saveJSON
} from "./storage.js";

export function initProjects(initialProjects) {
    let projects = initialProjects;

    // ЛАБОРАТОРНАЯ №12. Методы массивов и динамическое портфолио

    const projectTitles = projects.map(project => project.title);
    console.log("Названия проектов:", projectTitles);
    console.log(
        "Длина совпадает с projects.length:",
        projectTitles.length === projects.length
    );

    function findProjectById(id) {
        return projects.find(project => project.id === id);
    }

    const foundProject = findProjectById(3);
    const missingProject = findProjectById(999);

    console.log("Проект с ID 3:", foundProject);
    console.log("Проект с ID 999:", missingProject);

    if (missingProject) {
        console.log(missingProject.title);
    } else {
        console.log(
            "Проект с таким ID не найден — обращение к свойствам пропущено."
        );
    }

    function hasTechnology(technology) {
        return projects.some(project =>
            project.technologies.includes(technology)
        );
    }

    console.log("Есть проект с React:", hasTechnology("React"));
    console.log("Есть проект с Angular:", hasTechnology("Angular"));

    const jsonProjects = JSON.stringify(projects);
    const restoredProjects = JSON.parse(jsonProjects);

    console.log("Тип jsonProjects:", typeof jsonProjects);
    console.log(
        "Тип restoredProjects:",
        typeof restoredProjects,
        Array.isArray(restoredProjects)
    );
    console.log(
        "Проектов до и после:",
        projects.length,
        restoredProjects.length
    );

    const PAGE_SIZE = 4;

    let category = "all";
    let technology = "all";
    let sortBy = "default";
    let limit = PAGE_SIZE;
    let query = "";

    const projectsList = document.querySelector("#projects-list");
    const categoryButtons = document.querySelectorAll(".category");
    const techSelect = document.querySelector("#tech");
    const sortSelect = document.querySelector("#sort");
    const countElement = document.querySelector("#count");
    const emptyState = document.querySelector("#empty-state");
    const showMoreButton = document.querySelector("#show-more");
    const favoritesToggle = document.querySelector("#favorites-toggle");
    const favoritesCountElement =
        document.querySelector("#favorites-count");

    const savedFavorites = loadJSON(FAVORITES_KEY, []);

    let favorites = Array.isArray(savedFavorites)
        ? savedFavorites.filter(id =>
            projects.some(project => project.id === id)
        )
        : [];

    let onlyFavorites = false;

    // Создание карточки проекта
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

        const isFav = favorites.includes(project.id);

        const heart = document.createElement("button");
        heart.type = "button";
        heart.classList.add("favorite-btn");
        heart.textContent = isFav ? "♥" : "♡";
        heart.setAttribute("aria-pressed", String(isFav));
        heart.setAttribute(
            "aria-label",
            `Избранное: ${project.title}`
        );

        heart.addEventListener("click", () => {
            toggleFavorite(project.id);
        });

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
        rating.textContent =
            "★".repeat(project.rating) +
            "☆".repeat(5 - project.rating);

        rating.setAttribute(
            "aria-label",
            `Рейтинг: ${project.rating} из 5`
        );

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

    // Вывод карточек
    function renderProjects(projectsToRender, limit = PAGE_SIZE) {
        projectsList.textContent = "";

        projectsToRender.slice(0, limit).forEach(project => {
            projectsList.appendChild(createProjectCard(project));
        });
    }

    // Фильтр категорий
    function filterProjects(
        projectsToFilter,
        selectedCategory = "all"
    ) {
        if (selectedCategory === "all") {
            return projectsToFilter;
        }

        return projectsToFilter.filter(
            project => project.category === selectedCategory
        );
    }

    // Фильтр технологий
    function filterByTechnology(
        projectsToFilter,
        selectedTechnology = "all"
    ) {
        if (selectedTechnology === "all") {
            return projectsToFilter;
        }

        return projectsToFilter.filter(project =>
            project.technologies.includes(selectedTechnology)
        );
    }

    // Сортировка
    function sortProjects(
        projectsToSort,
        selectedSort = "default"
    ) {
        const copy = [...projectsToSort];

        switch (selectedSort) {
            case "name-asc":
                copy.sort((a, b) =>
                    a.title.localeCompare(b.title)
                );
                break;

            case "name-desc":
                copy.sort((a, b) =>
                    b.title.localeCompare(a.title)
                );
                break;

            case "rating":
                copy.sort((a, b) => b.rating - a.rating);
                break;

            case "year":
                copy.sort((a, b) => b.year - a.year);
                break;
        }

        return copy;
    }

    // Счётчик проектов
    function updateCounter(count) {
        const shown = Math.min(count, limit);

        countElement.textContent =
            `Найдено: ${count} из ${projects.length} · Показано: ${shown}`;
    }

    // Пустое состояние
    function updateEmptyState(filteredProjects) {
        emptyState.classList.toggle(
            "hidden",
            filteredProjects.length !== 0
        );

        showMoreButton.classList.toggle(
            "hidden",
            limit >= filteredProjects.length
        );
    }

    // Избранное
    function toggleFavorite(id) {
        if (favorites.includes(id)) {
            favorites = favorites.filter(item => item !== id);
        } else {
            favorites.push(id);
        }

        saveJSON(FAVORITES_KEY, favorites);
        updateProjects();

        const heart = projectsList.querySelector(
            `[data-project-id="${id}"] .favorite-btn`
        );

        if (heart) {
            heart.focus();
        }
    }

    function filterFavorites(items) {
        return onlyFavorites
            ? items.filter(project => favorites.includes(project.id))
            : items;
    }

    function updateFavoritesCount() {
        favoritesCountElement.textContent = favorites.length;
    }

    // Сохранение фильтров
    function saveFilters() {
        saveJSON(FILTERS_KEY, {
            category,
            technology,
            sortBy
        });
    }

    function updateCategoryButtons() {
        categoryButtons.forEach(item => {
            const isActive = item.dataset.category === category;

            item.classList.toggle("active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });
    }

    // Восстановление фильтров
    function restoreFilters() {
        const saved = loadJSON(FILTERS_KEY, {}) ?? {};

        const hasCategory = [...categoryButtons].some(
            button => button.dataset.category === saved.category
        );

        const hasTechnology = [...techSelect.options].some(
            option => option.value === saved.technology
        );

        const hasSort = [...sortSelect.options].some(
            option => option.value === saved.sortBy
        );

        category = hasCategory ? saved.category : category;
        technology = hasTechnology ? saved.technology : technology;
        sortBy = hasSort ? saved.sortBy : sortBy;

        updateCategoryButtons();

        techSelect.value = technology;
        sortSelect.value = sortBy;
    }

    // Поиск проектов
    function searchProjects(projects, query = "") {
        query = query.trim().toLowerCase();

        return projects.filter(project =>
            project.title.toLowerCase().includes(query) ||
            project.description.toLowerCase().includes(query) ||
            project.technologies.some(tech =>
                tech.toLowerCase().includes(query)
            )
        );
    }

    // Обновление интерфейса
    function updateProjects() {
        const bySearch = searchProjects(projects, query);
        const byCategory = filterProjects(bySearch, category);
        const byTechnology =
            filterByTechnology(byCategory, technology);
        const byFavorites = filterFavorites(byTechnology);
        const sorted = sortProjects(byFavorites, sortBy);

        renderProjects(sorted, limit);
        updateCounter(sorted.length);
        updateEmptyState(sorted);
        updateFavoritesCount();
    }

    // Показать ещё
    function showMore() {
        limit += PAGE_SIZE;
        updateProjects();
    }

    // Обработчики категорий
    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {
            category = button.dataset.category;
            limit = PAGE_SIZE;

            updateCategoryButtons();
            saveFilters();
            updateProjects();
        });
    });

    // Обработчик технологий
    techSelect.addEventListener("change", () => {
        technology = techSelect.value;
        limit = PAGE_SIZE;

        saveFilters();
        updateProjects();
    });

    // Обработчик сортировки
    sortSelect.addEventListener("change", () => {
        sortBy = sortSelect.value;
        limit = PAGE_SIZE;

        saveFilters();
        updateProjects();
    });

    // Только избранное
    favoritesToggle.addEventListener("click", () => {
        onlyFavorites = !onlyFavorites;
        limit = PAGE_SIZE;

        favoritesToggle.classList.toggle("active", onlyFavorites);
        favoritesToggle.setAttribute(
            "aria-pressed",
            String(onlyFavorites)
        );

        updateProjects();
    });

    showMoreButton.addEventListener("click", showMore);

    // Поиск с задержкой
    const searchInput = document.querySelector("#project-search");
    const searchClear = document.querySelector("#search-clear");

    function debounce(fn, delay = 300) {
        let timerId;

        return (...args) => {
            clearTimeout(timerId);

            timerId = setTimeout(() => {
                fn(...args);
            }, delay);
        };
    }

    const delayedUpdate = debounce(updateProjects, 300);

    searchInput.addEventListener("input", () => {
        query = searchInput.value;
        limit = PAGE_SIZE;

        if (query.trim() === "") {
            updateProjects();
        } else {
            delayedUpdate();
        }
    });

    searchClear.addEventListener("click", () => {
        searchInput.value = "";
        query = "";
        limit = PAGE_SIZE;

        updateProjects();
        searchInput.focus();
    });

    // Начальная загрузка
    restoreFilters();
    updateProjects();

    return {
        setProjects(newProjects) {
            projects = newProjects;

            favorites = favorites.filter(id =>
                projects.some(project => project.id === id)
            );

            updateProjects();
        }
    };
}
>>>>>>> 6443ede (Добавил 15 лабораторную работу)
