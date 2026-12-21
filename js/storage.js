<<<<<<< HEAD

const PREFIX = "growing-landing-";

export function readJSON(key, fallback) {
  try {
    const value = localStorage.getItem(PREFIX + key);

    return value === null ? fallback : JSON.parse(value);

  } catch (error) {
    console.warn("Не удалось прочитать localStorage:", error);
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(
      PREFIX + key,
      JSON.stringify(value)
    );

  } catch (error) {
    console.warn("Не удалось сохранить localStorage:", error);
  }
}
=======
export const THEME_KEY = "theme";
export const FILTERS_KEY = "filters";
export const FAVORITES_KEY = "favorites";
export const DRAFT_KEY = "draft";
export const VISITS_KEY = "visits";

export function readStorage(key) {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        return null;
    }
}

export function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.warn(
            `Не удалось сохранить «${key}» в LocalStorage.`
        );
    }
}

export function removeStorage(key) {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.warn(
            `Не удалось удалить «${key}» из LocalStorage.`
        );
    }
}

// Объекты и массивы хранятся строкой.
export function saveJSON(key, value) {
    writeStorage(key, JSON.stringify(value));
}

export function loadJSON(key, fallback) {
    try {
        return JSON.parse(
            readStorage(key) ?? JSON.stringify(fallback)
        );
    } catch (error) {
        return fallback;
    }
}
>>>>>>> 6443ede (Добавил 15 лабораторную работу)
