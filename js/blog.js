
import { requestJSON } from "./api.js";

const base = "https://jsonplaceholder.typicode.com";

let posts = [];
let users = [];
let limit = 6;
let loading = false;

const list = document.querySelector("#blog-list");
const status = document.querySelector("#blog-status");
const retry = document.querySelector("#blog-retry");

const search = document.querySelector("#blog-search");
const authorSelect = document.querySelector("#blog-author");
const more = document.querySelector("#blog-more");

function setState(type, message = "") {
  status.hidden = type === "success";
  status.textContent = message;

  retry.hidden = type !== "error";

  list.hidden =
    type === "loading" || type === "error";

  if (type === "loading") {
    status.textContent =
      "Загружаем публикации и авторов…";
  }

  if (type === "error") {
    status.textContent =
      "Не удалось загрузить Blog: " + message;
  }

  if (type === "empty") {
    status.textContent =
      "По запросу ничего не найдено.";
  }
}

function authorFor(post) {
  return users.find(
    user => user.id === post.userId
  );
}

function makeCard(post) {
  const card = document.createElement("article");
  card.className = "blog-card";

  const title = document.createElement("h3");
  title.textContent = post.title;

  const body = document.createElement("p");
  body.textContent = post.body;

  const author = document.createElement("p");
  author.className = "blog-author-name";

  author.textContent =
    "Автор: " +
    (authorFor(post)?.name ?? "Неизвестный автор");

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Читать подробнее";

  const comments = document.createElement("div");
  comments.className = "blog-comments";
  comments.hidden = true;

  let commentsLoaded = false;
  let commentsLoading = false;

  button.addEventListener("click", async () => {
    if (!comments.hidden) {
      comments.hidden = true;
      button.textContent = "Читать подробнее";
      return;
    }

    comments.hidden = false;
    button.textContent = "Скрыть комментарии";

    if (commentsLoaded || commentsLoading) return;

    commentsLoading = true;
    comments.textContent = "Загружаем комментарии…";

    try {
      const data = await requestJSON(
        `${base}/posts/${post.id}/comments`
      );

      comments.replaceChildren();

      if (!data.length) {
        comments.textContent = "Комментариев нет.";
        return;
      }

      data.forEach(item => {
        const p = document.createElement("p");
        p.className = "blog-comment";

        p.textContent =
          item.name + ": " + item.body;

        comments.append(p);
      });

      commentsLoaded = true;

    } catch (error) {
      comments.textContent =
        "Ошибка загрузки комментариев. Нажмите, чтобы повторить.";

      commentsLoaded = false;

    } finally {
      commentsLoading = false;
    }
  });

  card.append(
    title,
    body,
    author,
    button,
    comments
  );

  return card;
}

function render() {
  const q = search.value.trim().toLowerCase();
  const authorId = authorSelect.value;

  const filtered = posts
    .filter(post =>
      post.title.toLowerCase().includes(q) ||
      post.body.toLowerCase().includes(q)
    )
    .filter(post =>
      authorId === "all" ||
      post.userId === Number(authorId)
    );

  list.replaceChildren();

  filtered.slice(0, limit).forEach(post => {
    list.append(makeCard(post));
  });

  more.hidden = limit >= filtered.length;

  if (!filtered.length) {
    setState("empty");
  } else {
    setState("success");
  }
}

export async function loadBlog() {
  if (loading) return;

  loading = true;
  retry.disabled = true;

  setState("loading");

  try {
    [posts, users] = await Promise.all([
      requestJSON(base + "/posts"),
      requestJSON(base + "/users")
    ]);

    authorSelect.replaceChildren();

    const all = document.createElement("option");
    all.value = "all";
    all.textContent = "Все авторы";

    authorSelect.append(all);

    users.forEach(user => {
      const option = document.createElement("option");

      option.value = user.id;
      option.textContent = user.name;

      authorSelect.append(option);
    });

    limit = 6;

    render();

  } catch (error) {
    setState("error", error.message);

  } finally {
    loading = false;
    retry.disabled = false;
  }
}

export function initBlog() {
  retry.addEventListener("click", loadBlog);

  search.addEventListener("input", () => {
    limit = 6;
    render();
  });

  authorSelect.addEventListener("change", () => {
    limit = 6;
    render();
  });

  more.addEventListener("click", () => {
    limit += 6;
    render();
  });
}
