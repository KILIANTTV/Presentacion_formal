document.documentElement.classList.add("reveal-ready");

const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const progress = document.querySelector(".scroll-progress");

function applyTheme(theme) {
  if (theme === "dark") {
    root.dataset.theme = "dark";
    themeIcon.textContent = "☾";
  } else {
    root.dataset.theme = "light";
    themeIcon.textContent = "☀";
  }
  localStorage.setItem("presentation-theme", theme);
}

const savedTheme = localStorage.getItem("presentation-theme");
if (savedTheme) {
  applyTheme(savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  applyTheme("dark");
}

themeToggle.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

const revealElements = document.querySelectorAll(
  "section, .panel, .tl .it"
);
revealElements.forEach((element) => element.classList.add("reveal"));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach((element) => revealObserver.observe(element));

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("nav a[href^='#']");

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => navObserver.observe(section));

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progressValue = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.transform = `scaleX(${progressValue})`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const photo = document.querySelector(".photo");
  const hero = document.querySelector(".hero");

  hero.addEventListener("mousemove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    photo.style.transform = `translate(${x * 8}px, ${y * 6}px) rotate(${x * 1.5}deg)`;
  });

  hero.addEventListener("mouseleave", () => {
    photo.style.transform = "";
  });
}
