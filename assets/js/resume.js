// Handles mobile navigation, active section highlighting, and resource page controls.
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

const resourcePager = document.querySelector("[data-resource-pager]");
const resourcePages = [...document.querySelectorAll("[data-resource-page]")];
const resourcePrev = document.querySelector("[data-resource-prev]");
const resourceNext = document.querySelector("[data-resource-next]");
const resourceStatus = document.querySelector("[data-resource-status]");
const resourceTitle = document.querySelector("[data-resource-title]");

if (
  resourcePager &&
  resourcePages.length > 1 &&
  resourcePrev &&
  resourceNext &&
  resourceStatus &&
  resourceTitle
) {
  let currentResourcePage = 0;

  resourcePager.classList.add("is-enhanced");

  const renderResourcePage = () => {
    resourcePages.forEach((page, index) => {
      page.hidden = index !== currentResourcePage;
    });

    resourcePrev.disabled = currentResourcePage === 0;
    resourceNext.disabled = currentResourcePage === resourcePages.length - 1;
    resourceStatus.textContent = `${currentResourcePage + 1} / ${resourcePages.length}`;
    resourceTitle.textContent = resourcePages[currentResourcePage].dataset.resourceLabel;
  };

  resourcePrev.addEventListener("click", () => {
    if (currentResourcePage > 0) {
      currentResourcePage -= 1;
      renderResourcePage();
    }
  });

  resourceNext.addEventListener("click", () => {
    if (currentResourcePage < resourcePages.length - 1) {
      currentResourcePage += 1;
      renderResourcePage();
    }
  });

  renderResourcePage();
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
