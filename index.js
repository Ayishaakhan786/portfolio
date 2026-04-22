// Simple fade-in animation on scroll

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      section.style.opacity = 1;
      section.style.transform = "translateY(0)";
    }
  });
});

// initial styles
sections.forEach(section => {
  section.style.opacity = 0;
  section.style.transform = "translateY(50px)";
  section.style.transition = "0.6s";
});