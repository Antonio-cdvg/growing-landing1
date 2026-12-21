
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
