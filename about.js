// Theme Toggle
const toggleBtn = document.getElementById("themeToggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️ Light Mode";
  } else {
    toggleBtn.textContent = "🌙 Dark Mode";
  }
});

// Section Hover Glow (already added feature)
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");

  sections.forEach(section => {
    section.addEventListener("mouseenter", () => {
      section.style.boxShadow = body.classList.contains("dark") 
        ? "0 6px 15px rgba(255,255,255,0.1)" 
        : "0 6px 15px rgba(0,0,0,0.15)";
    });
    section.addEventListener("mouseleave", () => {
      section.style.boxShadow = body.classList.contains("dark") 
        ? "0 3px 8px rgba(255,255,255,0.05)" 
        : "0 3px 8px rgba(0,0,0,0.08)";
    });
  });
});