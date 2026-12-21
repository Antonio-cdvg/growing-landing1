<<<<<<< HEAD

=======
>>>>>>> 6443ede (Добавил 15 лабораторную работу)
import { requestJSON } from "./api.js";

const base = "https://jsonplaceholder.typicode.com";

<<<<<<< HEAD
=======
const list = document.querySelector("#blog-list");
const status = document.querySelector("#blog-status");
const retry = document.querySelector("#blog-retry");
const search = document.querySelector("#blog-search");
const authorSelect = document.querySelector("#blog-author");
const moreButton = document.querySelector("#blog-more");

>>>>>>> 6443ede (Добавил 15 лабораторную работу)
let posts = [];
let users = [];
let limit = 6;
let loading = false;

<<<<<<< HEAD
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

=======
const commentsRequests = new Map();

function showBlogState(type, message = "") {
    status.hidden = !message;
    status.textContent = message;

    retry.hidden = type !== "error";
    list.hidden = type === "loading" || type === "error";
}

function createComment(comment) {
    const item = document.createElement("article");
    item.className = "blog-comment";

    const title = document.createElement("h4");
    title.textContent = comment.name;

    const body = document.createElement("p");
    body.textContent = comment.body;

    item.append(title, body);

    return item;
}

async function loadComments(postId, container, button) {
    if (commentsRequests.has(postId)) return;

    const request = requestJSON(
        `${base}/posts/${postId}/comments`
    );

    commentsRequests.set(postId, request);

    button.disabled = true;
    container.replaceChildren();

    const loadingText = document.createElement("p");
    loadingText.textContent = "Загружаем комментарии...";

    container.appendChild(loadingText);

    try {
        const comments = await request;

        container.replaceChildren();

        if (comments.length === 0) {
            const empty = document.createElement("p");
            empty.textContent = "Комментариев пока нет.";

            container.appendChild(empty);
        } else {
            comments.forEach(comment => {
                container.appendChild(createComment(comment));
            });
        }

        container.dataset.loaded = "true";
        button.textContent = "Скрыть комментарии";
        button.dataset.open = "true";

    } catch (error) {
        container.replaceChildren();

        const errorText = document.createElement("p");
        errorText.textContent =
            `Не удалось загрузить комментарии: ${error.message}`;

        container.appendChild(errorText);

        button.textContent =
            "Повторить загрузку комментариев";

        commentsRequests.delete(postId);

    } finally {
        button.disabled = false;
    }
}

function createPostCard(post) {
    const card = document.createElement("article");
    card.className = "blog-card";

    const title = document.createElement("h3");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.textContent = post.body;

    const author = users.find(user => user.id === post.userId);

    const authorName = document.createElement("p");
    authorName.className = "blog-author";
    authorName.textContent =
        `Автор: ${author?.name ?? "Неизвестный автор"}`;

    const commentsButton = document.createElement("button");
    commentsButton.type = "button";
    commentsButton.className =
        "button button-outline blog-comments-button";

    commentsButton.textContent = "Читать комментарии";

    const comments = document.createElement("div");
    comments.className = "blog-comments";
    comments.hidden = true;

    commentsButton.addEventListener("click", async () => {
        if (!comments.hidden) {
            comments.hidden = true;
            commentsButton.textContent = "Читать комментарии";
            return;
        }

        comments.hidden = false;

        if (
            commentsRequests.has(post.id) &&
            comments.dataset.loaded === "true"
        ) {
            commentsButton.textContent = "Скрыть комментарии";
            return;
        }

        await loadComments(
            post.id,
            comments,
            commentsButton
        );

        if (comments.querySelector(".blog-comment")) {
            comments.dataset.loaded = "true";
        }
    });

    card.append(
        title,
        body,
        authorName,
        commentsButton,
        comments
    );

    return card;
}

function renderBlog() {
    const query = search.value.trim().toLowerCase();
    const authorId = authorSelect.value;

    const filtered = posts.filter(post =>
        post.title.toLowerCase().includes(query) &&
        (
            authorId === "all" ||
            post.userId === Number(authorId)
        )
    );

    list.replaceChildren();

    filtered.slice(0, limit).forEach(post => {
        list.appendChild(createPostCard(post));
    });

    moreButton.hidden = limit >= filtered.length;

    if (filtered.length === 0) {
        showBlogState(
            "empty",
            "По вашему запросу публикации не найдены."
        );
    } else {
        showBlogState("success");
    }
}

function fillAuthors() {
>>>>>>> 6443ede (Добавил 15 лабораторную работу)
    authorSelect.replaceChildren();

    const all = document.createElement("option");
    all.value = "all";
    all.textContent = "Все авторы";

<<<<<<< HEAD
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
=======
    authorSelect.appendChild(all);

    users.forEach(user => {
        const option = document.createElement("option");
        option.value = String(user.id);
        option.textContent = user.name;

        authorSelect.appendChild(option);
    });
}

export async function loadBlog() {
    if (loading) return;

    loading = true;
    retry.disabled = true;

    showBlogState(
        "loading",
        "Загружаем публикации и авторов..."
    );

    try {
        [posts, users] = await Promise.all([
            requestJSON(`${base}/posts`),
            requestJSON(`${base}/users`)
        ]);

        fillAuthors();

        limit = 6;
        renderBlog();

    } catch (error) {
        showBlogState(
            "error",
            `Не удалось загрузить Blog: ${error.message}`
        );

        console.error(error);

    } finally {
        loading = false;
        retry.disabled = false;
    }
}

search.addEventListener("input", () => {
    limit = 6;
    renderBlog();
});

authorSelect.addEventListener("change", () => {
    limit = 6;
    renderBlog();
});

moreButton.addEventListener("click", () => {
    limit += 6;
    renderBlog();
});

retry.addEventListener("click", loadBlog);
>>>>>>> 6443ede (Добавил 15 лабораторную работу)
