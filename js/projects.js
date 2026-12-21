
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
