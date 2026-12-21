<<<<<<< HEAD

let services = [];

function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.className = "service-card";

  const icon = document.createElement("span");
  icon.className = "service-icon";
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.className = "card-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const desc = document.createElement("p");
  desc.textContent = service.description;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "order-btn";
  button.dataset.service = service.value;
  button.textContent = "Заказать";

  const arrow = document.createElement("span");
  arrow.className = "card-arrow";
  arrow.textContent = "↗";

  card.append(
    icon,
    number,
    title,
    desc,
    button,
    arrow
  );

  return card;
}

export function setServices(data) {
  services = Array.isArray(data) ? data : [];

  const container = document.querySelector(
    "#services-list"
  );

  container.hidden = false;
  container.replaceChildren();

  document.querySelector(
    "#services-status"
  ).hidden = true;

  services.forEach((service, index) => {
    container.append(
      createServiceCard(service, index)
    );
  });
}

export function initServices() {
  document.querySelector(
    "#services-list"
  ).addEventListener("click", event => {

    const button = event.target.closest(
      ".order-btn"
    );

    if (!button) return;

    const select = document.querySelector(
      "#contact-service"
    );

    select.value = button.dataset.service;

    document.querySelector(
      "#contact-form"
    ).scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
}
=======
export function initServices(skills, initialServices) {
    let services = initialServices;

    function createSkillTag(skill) {
        const tag = document.createElement("span");
        tag.classList.add("skill-tag");
        tag.textContent = skill;
        return tag;
    }

    function renderSkills(skills) {
        const container = document.querySelector("#skills-list");

        if (!container) return;

        container.replaceChildren();

        for (let i = 0; i < skills.length; i++) {
            const tag = createSkillTag(skills[i]);
            container.appendChild(tag);
        }
    }

    function createServiceCard(service, index) {
        const card = document.createElement("article");
        card.classList.add("service-card");

        const icon = document.createElement("span");
        icon.classList.add("service-icon");
        icon.textContent = service.icon;

        const number = document.createElement("span");
        number.classList.add("card-number");
        number.textContent = String(index + 1).padStart(2, "0");

        const title = document.createElement("h3");
        title.textContent = service.title;

        const description = document.createElement("p");
        description.textContent = service.description;

        const orderButton = document.createElement("button");
        orderButton.type = "button";
        orderButton.classList.add("order-btn");
        orderButton.dataset.service = service.value;
        orderButton.textContent = "Заказать";

        const arrow = document.createElement("span");
        arrow.classList.add("card-arrow");
        arrow.textContent = "↗";

        card.append(
            icon,
            number,
            title,
            description,
            orderButton,
            arrow
        );

        return card;
    }

    function renderServices(services) {
        const container = document.querySelector("#services-list");

        if (!container) return;

        container.replaceChildren();

        for (let i = 0; i < services.length; i++) {
            const card = createServiceCard(services[i], i);
            container.appendChild(card);
        }
    }

    renderSkills(skills);
    renderServices(services);

    return {
        setServices(newServices) {
            services = newServices;
            renderServices(services);
        }
    };
}
>>>>>>> 6443ede (Добавил 15 лабораторную работу)
