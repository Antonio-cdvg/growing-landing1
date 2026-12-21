<<<<<<< HEAD

import { requestJSON } from "./api.js";

const base =
  "https://jsonplaceholder.typicode.com/posts";

const headers = {
  "Content-Type": "application/json"
};

const post = {
  title: "Demo",
  body: "Text",
  userId: 1
};

export async function runHttpMethodsDemo() {
  console.log(
    "GET:",
    await requestJSON(base + "/1")
  );

  for (const method of [
    "POST",
    "PUT",
    "PATCH"
  ]) {
    const url =
      method === "POST"
        ? base
        : base + "/1";

    const body =
      method === "PATCH"
        ? { title: "New" }
        : post;

    console.log(
      method + ":",
      await requestJSON(url, {
        method,
        headers,
        body: JSON.stringify(body)
      })
    );
  }

  console.log(
    "DELETE:",
    await requestJSON(base + "/1", {
      method: "DELETE"
    })
  );
}
=======
import { requestJSON } from "./api.js";

const button = document.querySelector("#api-demo");
const output = document.querySelector("#api-demo-output");

const base = "https://jsonplaceholder.typicode.com/posts";

const headers = {
    "Content-Type": "application/json"
};

button.addEventListener("click", async () => {
    button.disabled = true;

    output.textContent =
        "Выполняем GET, POST, PUT, PATCH и DELETE...";

    const post = {
        title: "Growing Landing demo",
        body: "Проверка методов REST API",
        userId: 1
    };

    try {
        const getResult = await requestJSON(`${base}/1`);

        const postResult = await requestJSON(base, {
            method: "POST",
            headers,
            body: JSON.stringify(post)
        });

        const putResult = await requestJSON(`${base}/1`, {
            method: "PUT",
            headers,
            body: JSON.stringify(post)
        });

        const patchResult = await requestJSON(`${base}/1`, {
            method: "PATCH",
            headers,
            body: JSON.stringify({
                title: "Updated title"
            })
        });

        const deleteResult = await requestJSON(`${base}/1`, {
            method: "DELETE"
        });

        console.log("GET:", getResult);
        console.log("POST:", postResult);
        console.log("PUT:", putResult);
        console.log("PATCH:", patchResult);
        console.log("DELETE:", deleteResult);

        output.textContent =
            "Все пять HTTP-методов выполнены. Ответы смотри в Console и Network.";

    } catch (error) {
        output.textContent =
            `Ошибка API: ${error.message}`;

        console.error(error);

    } finally {
        button.disabled = false;
    }
});
>>>>>>> 6443ede (Добавил 15 лабораторную работу)
