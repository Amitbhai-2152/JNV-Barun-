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

// Dropdown functionality for English books
function showEnglishBook() {
    const select = document.getElementById('english-book-select');
    const firstFlight = document.getElementById('first-flight');
    const footprints = document.getElementById('footprints');

    if (select.value === 'first-flight') {
        firstFlight.style.display = 'block';
        footprints.style.display = 'none';
    } else {
        firstFlight.style.display = 'none';
        footprints.style.display = 'block';
    }
}

// Initialize dropdown on page load
document.addEventListener('DOMContentLoaded', showEnglishBook);