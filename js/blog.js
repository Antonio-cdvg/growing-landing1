import { requestJSON } from "./api.js";

const base = "https://jsonplaceholder.typicode.com";

const list = document.querySelector("#blog-list");
const status = document.querySelector("#blog-status");
const retry = document.querySelector("#blog-retry");
const search = document.querySelector("#blog-search");
const authorSelect = document.querySelector("#blog-author");
const moreButton = document.querySelector("#blog-more");

let posts = [];
let users = [];
let limit = 6;
let loading = false;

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
    authorSelect.replaceChildren();

    const all = document.createElement("option");
    all.value = "all";
    all.textContent = "Все авторы";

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