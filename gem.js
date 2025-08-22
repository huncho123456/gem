// Simple interactivity: scroll reveal animations
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");

  const reveal = () => {
    const triggerBottom = window.innerHeight * 0.8;
    sections.forEach(section => {
      const rect = section.getBoundingClientRect().top;
      if (rect < triggerBottom) {
        section.classList.add("show");
      }
    });
  };

  window.addEventListener("scroll", reveal);
  reveal();
});
