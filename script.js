const header = document.querySelector(".site-header");
const heroBg = document.querySelector(".hero-bg");
const revealItems = document.querySelectorAll(".reveal");

const updateHeader = () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 24);
};

const updateParallax = () => {
  if (!heroBg) return;
  const offset = Math.min(window.scrollY * 0.18, 120);
  heroBg.style.setProperty("--parallax", `${offset}px`);
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
);

revealItems.forEach((item) => observer.observe(item));

window.addEventListener("scroll", () => {
  updateHeader();
  updateParallax();
});

updateHeader();
updateParallax();
