
<<<<<<< HEAD
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";

import { initProjects } from "./projects.js";
import { initServices } from "./services.js";
import { initReviews } from "./reviews.js";

import {
  initBlog,
  loadBlog
} from "./blog.js";

import {
  initContent,
  reload
} from "./content.js";

function initGreeting() {
  const input = document.querySelector(
    "#visitor-name"
  );

  const button = document.querySelector(
    "#greet-button"
  );

  button.addEventListener("click", () => {
    const name = input.value.trim();

    document.querySelector(
      "#greeting-message"
    ).textContent = name
      ? `Привет, ${name}! Рад знакомству.`
      : "Пожалуйста, введите имя.";
  });
}

function initVisitCounter() {
  const key = "growing-landing-visits";

  let count = Number(
    sessionStorage.getItem(key) || 0
  ) + 1;

  sessionStorage.setItem(key, count);

  document.querySelector(
    "#visit-count"
  ).textContent = count;
}

function initSkills() {
  const box = document.querySelector(
    "#skills-list"
  );

  [
    "HTML",
    "CSS",
    "JavaScript",
    "Git",
    "Figma"
  ].forEach(skill => {
    const tag = document.createElement("span");

    tag.textContent = skill;

    box.append(tag);
  });
}

function initStats() {
  document.querySelector(
    "#stat-projects"
  ).textContent = "12";

  document.querySelector(
    "#stat-experience"
  ).textContent = "6";

  document.querySelector(
    "#stat-skills"
  ).textContent = "5";
}

async function init() {
  initTheme();
  initFAQ();
  initForm();

  initProjects();
  initServices();
  initReviews();

  initBlog();
  initContent();

  initGreeting();
  initVisitCounter();
  initStats();
  initSkills();

  await Promise.allSettled([
    reload(),
    loadBlog()
  ]);
}

init().catch(error => {
  console.error(
    "Ошибка инициализации:",
    error
  );
});
=======
import { reload } from "./content.js";
import { loadBlog } from "./blog.js";
import "./api-demo.js";

// Независимый запуск: ошибка внешнего Blog не мешает локальным данным.
async function init() {
    await Promise.allSettled([reload(), loadBlog()]);
}

init();
>>>>>>> 6443ede (Добавил 15 лабораторную работу)
