
import {
  readJSON,
  writeJSON
} from "./storage.js";

export function initForm() {
  const form = document.querySelector("#contact-form");

  if (!form) return;

  const name = document.querySelector("#contact-name");
  const email = document.querySelector("#contact-email");
  const phone = document.querySelector("#contact-phone");

  const service = document.querySelector("#contact-service");
  const message = document.querySelector("#contact-message");
  const agree = document.querySelector("#contact-agree");

  const ids = [
    "name",
    "email",
    "phone",
    "service",
    "message",
    "agree"
  ];

  const feedback = document.querySelector("#form-status");
  const statusText = document.querySelector("#status-text");

  const draft = readJSON("contactDraft", null);

  if (draft) {
    name.value = draft.name || "";
    email.value = draft.email || "";
    phone.value = draft.phone || "";
    message.value = draft.message || "";
  }

  const counter = () => {
    document.querySelector("#message-count").textContent =
      message.value.length;
  };

  const save = () => {
    writeJSON("contactDraft", {
      name: name.value,
      email: email.value,
      phone: phone.value,
      message: message.value
    });
  };

  message.addEventListener("input", () => {
    counter();
    save();
  });

  [name, email, phone].forEach(field => {
    field.addEventListener("input", save);
  });

  counter();

  phone.addEventListener("input", () => {
    let digits = phone.value.replace(/\D/g, "");

    if (digits.startsWith("996")) {
      digits = digits.slice(3);
    }

    if (digits.startsWith("0")) {
      digits = digits.slice(1);
    }

    digits = digits.slice(0, 9);

    phone.value = digits
      ? "+996 " + digits
      : "+996";
  });

  const error = (id, text) => {
    document.querySelector(
      "#" + id + "-error"
    ).textContent = text;
  };

  form.addEventListener("submit", event => {
    event.preventDefault();

    let valid = true;

    const checks = [
      [
        name,
        name.value.trim().length >= 2,
        "Введите имя (не менее 2 символов)."
      ],
      [
        email,
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()),
        "Введите корректный email."
      ],
      [
        phone,
        /^\+996\s?\d{9}$/.test(
          phone.value.replace(/[()\s-]/g, "")
        ),
        "Введите номер Кыргызстана: +996 и 9 цифр."
      ],
      [
        service,
        Boolean(service.value),
        "Выберите услугу."
      ],
      [
        message,
        message.value.trim().length >= 10,
        "Сообщение должно содержать не менее 10 символов."
      ],
      [
        agree,
        agree.checked,
        "Необходимо согласие."
      ]
    ];

    checks.forEach(([field, ok, text], i) => {
      field.classList.toggle("invalid", !ok);
      field.classList.toggle("valid", ok);

      error(ids[i], ok ? "" : text);

      if (!ok) valid = false;
    });

    feedback.hidden = false;

    feedback.className =
      "form-status " + (valid ? "success" : "error");

    statusText.textContent = valid
      ? "Демонстрационная отправка выполнена. Данные никуда не отправлялись."
      : "Проверьте поля формы.";

    if (valid) {
      writeJSON("contactDraft", {});
      form.reset();
      counter();
    }
  });
}
