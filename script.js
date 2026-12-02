document.addEventListener("DOMContentLoaded", () => {
  // Menu burger mobile
  const burgerBtn = document.querySelector(".burger-menu");
  const nav = document.querySelector("nav");

  if (burgerBtn && nav) {
    burgerBtn.addEventListener("click", () => {
      nav.classList.toggle("active-menu");
    });
  }

  // Apparition fluide des éléments de la page Histoire au défilement
  const itemsToReveal = document.querySelectorAll(
    ".timeline-item, .architecture-item"
  );

  if (itemsToReveal.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    itemsToReveal.forEach((item) => {
      item.classList.add("reveal-item");
      observer.observe(item);
    });
  }
});