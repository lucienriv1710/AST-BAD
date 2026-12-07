document.querySelectorAll(".header").forEach((header, index) => {
  const nav = header.querySelector(".nav");
  if (!nav) return;

  const toggle = document.createElement("button");
  toggle.className = "nav-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Ouvrir le menu");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", `site-navigation-${index}`);

  for (let i = 0; i < 3; i++) {
    const bar = document.createElement("span");
    bar.className = "nav-toggle__bar";
    toggle.append(bar);
  }

  nav.id = `site-navigation-${index}`;
  nav.setAttribute("aria-label", "Navigation principale");
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Ouvrir le menu");
      nav.classList.remove("is-open");
    }
  });

  header.insertBefore(toggle, nav);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  document.querySelectorAll(".nav.is-open").forEach((nav) => {
    nav.classList.remove("is-open");
    const toggle = nav.parentElement.querySelector(".nav-toggle");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Ouvrir le menu");
    toggle.focus();
  });
});
