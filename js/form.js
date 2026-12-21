<<<<<<< HEAD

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
=======
import {
    DRAFT_KEY,
    readStorage,
    writeStorage,
    removeStorage
} from "./storage.js";

export function initForm() {
    const contactForm = document.querySelector("#contact-form");
    const nameField = document.querySelector("#contact-name");
    const emailField = document.querySelector("#contact-email");
    const phoneField = document.querySelector("#contact-phone");
    const serviceField = document.querySelector("#contact-service");
    const messageField = document.querySelector("#contact-message");
    const agreeField = document.querySelector("#contact-agree");

    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const phoneError = document.querySelector("#phone-error");
    const serviceError = document.querySelector("#service-error");
    const messageError = document.querySelector("#message-error");
    const agreeError = document.querySelector("#agree-error");

    const messageCount = document.querySelector("#message-count");

    const formStatus = document.querySelector("#form-status");
    const statusSpinner = formStatus.querySelector(".spinner");
    const statusText = document.querySelector("#status-text");
    const sendBtn = document.querySelector("#send-btn");

    const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRe = /^\+996\d{9}$/;

    function showResult(input, error, message) {
        error.textContent = message;

        input.classList.toggle("invalid", message !== "");
        input.classList.toggle("valid", message === "");

        input.setAttribute(
            "aria-invalid",
            String(message !== "")
        );

        return message === "";
    }

    function validateName() {
        const value = nameField.value.trim();
        let message = "";

        if (value === "") {
            message = "Введите имя";
        } else if (value.length < 2) {
            message = "Имя должно содержать минимум 2 символа";
        } else if (value.length > 50) {
            message = "Имя не должно превышать 50 символов";
        } else if (!nameRe.test(value)) {
            message = "Допустимы только буквы, пробел и дефис";
        }

        return showResult(nameField, nameError, message);
    }

    function validateEmail() {
        const value = emailField.value.trim();
        let message = "";

        if (value === "") {
            message = "Введите email";
        } else if (!emailRe.test(value)) {
            message = "Введите корректный email";
        }

        return showResult(emailField, emailError, message);
    }

    function validatePhone() {
        const phone = phoneField.value
            .trim()
            .replace(/[\s()-]/g, "");

        let message = "";

        if (phone === "") {
            message = "Введите номер телефона";
        } else if (!phoneRe.test(phone)) {
            message =
                "Введите номер в формате +996 (700) 123-456";
        }

        return showResult(phoneField, phoneError, message);
    }

    // Маска телефона
    function formatPhone(rawValue) {
        let digits = rawValue.replace(/\D/g, "");

        if (
            rawValue.trim().startsWith("+") &&
            digits.length <= 3
        ) {
            return "+" + digits;
        }

        if (digits.startsWith("996")) {
            digits = digits.slice(3);
        }

        if (
            digits.length === 10 &&
            digits.startsWith("0")
        ) {
            digits = digits.slice(1);
        }

        digits = digits.slice(0, 9);

        if (digits.length === 0) {
            return "";
        }

        let result = `+996 (${digits.slice(0, 3)}`;

        if (digits.length > 3) {
            result += `) ${digits.slice(3, 6)}`;
        }

        if (digits.length > 6) {
            result += `-${digits.slice(6, 9)}`;
        }

        return result;
    }

    phoneField.addEventListener("input", () => {
        phoneField.value = formatPhone(phoneField.value);
    });

    function validateService() {
        const message =
            serviceField.value === ""
                ? "Выберите услугу"
                : "";

        return showResult(
            serviceField,
            serviceError,
            message
        );
    }

    function validateMessage() {
        const length = messageField.value.trim().length;
        let message = "";

        if (length === 0) {
            message = "Введите сообщение";
        } else if (length < 10) {
            message =
                "Сообщение должно содержать минимум 10 символов";
        } else if (length > 500) {
            message =
                "Сообщение не должно превышать 500 символов";
        }

        return showResult(
            messageField,
            messageError,
            message
        );
    }

    function validateAgreement() {
        const message = agreeField.checked
            ? ""
            : "Необходимо согласие на обработку данных";

        return showResult(
            agreeField,
            agreeError,
            message
        );
    }

    function updateMessageCounter() {
        messageCount.textContent = messageField.value.length;
    }

    messageField.addEventListener(
        "input",
        updateMessageCounter
    );

    // Сохранение черновика
    function saveDraft() {
        writeStorage(DRAFT_KEY, messageField.value);
    }

    messageField.value = readStorage(DRAFT_KEY) ?? "";

    updateMessageCounter();

    messageField.addEventListener("input", saveDraft);

    // Повторная проверка полей при исправлении
    function revalidateOnInput(
        field,
        validate,
        eventName = "input"
    ) {
        field.addEventListener(eventName, () => {
            if (field.classList.contains("invalid")) {
                validate();
            }
        });
    }

    revalidateOnInput(nameField, validateName);
    revalidateOnInput(emailField, validateEmail);
    revalidateOnInput(phoneField, validatePhone);
    revalidateOnInput(messageField, validateMessage);

    revalidateOnInput(
        serviceField,
        validateService,
        "change"
    );

    revalidateOnInput(
        agreeField,
        validateAgreement,
        "change"
    );

    // Очистка ошибок после успешной отправки
    function resetFormState() {
        const fields = [
            nameField,
            emailField,
            phoneField,
            serviceField,
            messageField,
            agreeField
        ];

        const errors = [
            nameError,
            emailError,
            phoneError,
            serviceError,
            messageError,
            agreeError
        ];

        fields.forEach(field => {
            field.classList.remove("valid", "invalid");
            field.removeAttribute("aria-invalid");
        });

        errors.forEach(error => {
            error.textContent = "";
        });

        updateMessageCounter();
    }

    // Имитация отправки на сервер
    function sendForm(success = true) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (success) {
                    resolve("Заявка принята!");
                } else {
                    reject(new Error("Ошибка отправки"));
                }
            }, 2000);
        });
    }

    // Проверка then, catch и finally
    function testSendForm() {
        [true, false].forEach(success => {
            sendForm(success)
                .then(message => {
                    console.log(
                        `sendForm(${success}): ${message}`
                    );
                })
                .catch(error => {
                    console.log(
                        `sendForm(${success}): ${error.message}`
                    );
                })
                .finally(() => {
                    console.log(
                        `sendForm(${success}): завершено`
                    );
                });
        });
    }

    testSendForm();

    // Состояния формы
    function setState(type, message = "") {
        formStatus.classList.remove(
            "loading",
            "success",
            "error"
        );

        formStatus.classList.add(type);
        formStatus.hidden = false;

        statusSpinner.hidden = type !== "loading";
        statusText.textContent = message;

        sendBtn.disabled = type === "loading";
    }

    // Блокировка полей
    function setFormLocked(locked) {
        Array.from(contactForm.elements).forEach(element => {
            element.disabled = locked;
        });

        contactForm.setAttribute(
            "aria-busy",
            String(locked)
        );
    }

    const FORCED_RESULT = null;
    let sending = false;

    // Отправка формы
    contactForm.addEventListener(
        "submit",
        async event => {
            event.preventDefault();

            if (sending) return;

            const checks = [
                validateName(),
                validateEmail(),
                validatePhone(),
                validateService(),
                validateMessage(),
                validateAgreement()
            ];

            if (!checks.every(Boolean)) {
                setState(
                    "error",
                    "Исправьте ошибки в форме."
                );

                contactForm.querySelector(".invalid").focus();
                return;
            }

            const data = Object.fromEntries(
                new FormData(contactForm)
            );

            console.log(
                "Данные формы (локальная обработка):",
                data
            );

            sending = true;

            setFormLocked(true);
            setState("loading", "Отправляем данные...");

            try {
                const result = await sendForm(
                    FORCED_RESULT ?? (Math.random() > 0.3)
                );

                contactForm.reset();
                resetFormState();

                removeStorage(DRAFT_KEY);

                setState(
                    "success",
                    `${result} Спасибо, ${data.name}!`
                );

            } catch (error) {
                setState(
                    "error",
                    `${error.message}. Данные сохранены, попробуйте ещё раз.`
                );

            } finally {
                sending = false;

                setFormLocked(false);

                if (document.activeElement === document.body) {
                    sendBtn.focus({
                        preventScroll: true
                    });
                }
            }
        }
    );

    // Связь карточек услуг с контактной формой
    const servicesList =
        document.querySelector("#services-list");

    servicesList.addEventListener("click", event => {
        const orderButton =
            event.target.closest(".order-btn");

        if (!orderButton || sending) return;

        serviceField.value = orderButton.dataset.service;

        const serviceMessages = {
            landing:
                "Здравствуйте! Я хочу создать сайт в формате лендинга.",

            responsive:
                "Здравствуйте! Мне нужна адаптивная вёрстка сайта.",

            interactive:
                "Здравствуйте! Я хочу добавить интерактивность на сайт.",

            webapp:
                "Здравствуйте! Я хочу создать веб-приложение."
        };

        messageField.value =
            serviceMessages[serviceField.value] || "";

        updateMessageCounter();
        saveDraft();

        if (serviceField.classList.contains("invalid")) {
            validateService();
        }

        if (messageField.classList.contains("invalid")) {
            validateMessage();
        }

        contactForm.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        nameField.focus({
            preventScroll: true
        });
    });
}
>>>>>>> 6443ede (Добавил 15 лабораторную работу)
