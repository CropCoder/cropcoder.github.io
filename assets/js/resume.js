// Handles mobile navigation, active section highlighting, and resource card light effects.
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const year = document.querySelector("[data-year]");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = navLinks
  .filter((link) => link.getAttribute("href").startsWith("#"))
  .map((link) => {
    const id = link.getAttribute("href").slice(1);
    const anchor = document.getElementById(id);
    return { id, anchor };
  })
  .filter((item) => item.anchor);

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const resourceCards = [...document.querySelectorAll("[data-resource-card]")];

resourceCards.forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const bounds = card.getBoundingClientRect();
    const pointerX = ((event.clientX - bounds.left) / bounds.width) * 100;
    const pointerY = ((event.clientY - bounds.top) / bounds.height) * 100;

    card.style.setProperty("--pointer-x", `${pointerX}%`);
    card.style.setProperty("--pointer-y", `${pointerY}%`);
  });

  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--pointer-x", "50%");
    card.style.setProperty("--pointer-y", "50%");
  });
});

const main = document.querySelector("main");
const orderedSections = [
  document.querySelector(".hero"),
  document.querySelector("#education"),
  document.querySelector("#publications"),
  document.querySelector("#awards"),
  document.querySelector("#about"),
  document.querySelector("#projects"),
  document.querySelector("#open-source-blog"),
  document.querySelector("#tech-stack"),
  document.querySelector("#contact"),
].filter(Boolean);

if (main && orderedSections.length) {
  main.append(...orderedSections);
}

const setActiveLink = () => {
  if (!sections.length) {
    return;
  }

  const current = sections
    .filter((section) => section.anchor.getBoundingClientRect().top <= 120)
    .pop();

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", Boolean(current && link.getAttribute("href") === `#${current.id}`));
  });
};

window.addEventListener("scroll", setActiveLink, { passive: true });
window.addEventListener("load", setActiveLink);
