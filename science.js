// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Smooth scrolling for in-page links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const sectionId = this.getAttribute('href');
        const target = document.querySelector(sectionId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            navMenu.classList.remove('active');
            hamburger.classList.toggle('active');
        }
    });
});

// Dropdown functionality for Science books
function showScienceBook() {
    const select = document.getElementById('science-book-select');
    const ncertScience = document.getElementById('ncert-science');

    if (select && ncertScience) {
        ncertScience.style.display = select.value === 'ncert-science' ? 'block' : 'none';
    }
}

// Initialize dropdown on page load
document.addEventListener('DOMContentLoaded', showScienceBook);