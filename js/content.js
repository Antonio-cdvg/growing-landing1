
import { loadJSON } from "./api.js";

import {
  setProjects,
  showProjectState
} from "./projects.js";

import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

let loading = false;

const retry = document.querySelector(
  "#content-retry"
);

export async function reload() {
  if (loading) return;

  loading = true;
  retry.disabled = true;

  showProjectState("loading");

  document.querySelector(
    "#services-status"
  ).hidden = false;

  document.querySelector(
    "#services-status"
  ).textContent = "Загружаем услуги…";

  document.querySelector(
    "#reviews-status"
  ).hidden = false;

  document.querySelector(
    "#reviews-status"
  ).textContent = "Загружаем отзывы…";

  try {
    const [projects, services, reviews] =
      await Promise.all([
        loadJSON("projects.json"),
        loadJSON("services.json"),
        loadJSON("reviews.json")
      ]);

    setProjects(projects);
    setServices(services);
    setReviews(reviews);

    if (!projects.length) {
      showProjectState("empty");
    }

  } catch (error) {
    showProjectState(
      "error",
      "Ошибка загрузки локальных данных: " +
      error.message
    );

    document.querySelector(
      "#services-list"
    ).hidden = true;

    document.querySelector(
      "#reviews-slider"
    ).hidden = true;

    document.querySelector(
      "#services-status"
    ).hidden = false;

    document.querySelector(
      "#services-status"
    ).textContent = "Не удалось загрузить услуги.";

    document.querySelector(
      "#reviews-status"
    ).hidden = false;

    document.querySelector(
      "#reviews-status"
    ).textContent = "Не удалось загрузить отзывы.";

  } finally {
    loading = false;
    retry.disabled = false;
  }
}

export function initContent() {
  retry.addEventListener("click", reload);
}
