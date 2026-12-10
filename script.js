const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
const header = document.querySelector(".header");

function closeMenu(restoreFocus = false) {
  if (!menuToggle || !navigation) return;
  navigation.classList.remove("active");
  menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  document.body.classList.remove("menu-open");
  if (restoreFocus) menuToggle.focus();
}

function toggleMenu() {
  if (!menuToggle || !navigation) return;
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  navigation.classList.toggle("active", isOpen);
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  document.body.classList.toggle("menu-open", isOpen);
}

menuToggle?.addEventListener("click", toggleMenu);
navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => closeMenu());
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") {
    closeMenu(true);
  }
});
document.addEventListener("click", (event) => {
  if (
    menuToggle?.getAttribute("aria-expanded") === "true" &&
    header &&
    !header.contains(event.target)
  ) {
    closeMenu();
  }
});
window.matchMedia("(min-width: 781px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

const revealElements = document.querySelectorAll(
  ".service-card, .project-card, .about-point, .skill-category, .experience-item, .stat"
);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("active"));
}

const counters = document.querySelectorAll(".counter[data-target]");
const statsSection = document.querySelector(".stats-section");
let countersStarted = false;

function startCounters() {
  if (countersStarted) return;
  countersStarted = true;

  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);
    if (!Number.isFinite(target) || target < 0) return;
    if (reducedMotion) {
      counter.textContent = String(target);
      return;
    }

    const duration = 1000;
    const startedAt = performance.now();
    const update = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      counter.textContent = String(Math.floor(progress * target));
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = String(target);
      }
    };
    requestAnimationFrame(update);
  });
}

if (statsSection && "IntersectionObserver" in window) {
  const statsObserver = new IntersectionObserver(
    (entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        startCounters();
        observer.disconnect();
      }
    },
    { threshold: 0.2 }
  );
  statsObserver.observe(statsSection);
} else {
  startCounters();
}

const sections = [...document.querySelectorAll("main section[id]")];
const navigationItems = [...document.querySelectorAll(".navigation a[href^='#']")];
let scrollScheduled = false;

function updateActiveNavigation() {
  const marker = window.scrollY + 150;
  let currentSection = sections[0]?.id ?? "";
  sections.forEach((section) => {
    if (section.offsetTop <= marker) currentSection = section.id;
  });
  navigationItems.forEach((link) => {
    const isCurrent = link.hash === `#${currentSection}`;
    link.classList.toggle("active", isCurrent);
    if (isCurrent) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", () => {
  if (scrollScheduled) return;
  scrollScheduled = true;
  requestAnimationFrame(() => {
    updateActiveNavigation();
    backToTop.classList.toggle("show", window.scrollY > 500);
    scrollScheduled = false;
  });
}, { passive: true });
window.addEventListener("load", updateActiveNavigation, { once: true });

const backToTop = document.createElement("button");
backToTop.type = "button";
backToTop.className = "back-to-top";
backToTop.textContent = "↑";
backToTop.setAttribute("aria-label", "Back to top");
backToTop.setAttribute("title", "Back to top");
document.body.append(backToTop);
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
});

const currentYear = document.querySelector("[data-current-year]");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

document.querySelectorAll('a[target="_blank"]').forEach((link) => {
  link.rel = "noopener noreferrer";
});
