// Spark_Dev01 Portfolio
// External JavaScript file for GitHub Pages.

document.addEventListener("DOMContentLoaded", () => {
  // Smooth navigation for internal section links.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });
});
