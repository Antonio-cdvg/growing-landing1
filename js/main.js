
import { reload } from "./content.js";
import { loadBlog } from "./blog.js";
import "./api-demo.js";

// Независимый запуск: ошибка внешнего Blog не мешает локальным данным.
async function init() {
    await Promise.allSettled([reload(), loadBlog()]);
}

init();
