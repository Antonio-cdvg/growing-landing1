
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
