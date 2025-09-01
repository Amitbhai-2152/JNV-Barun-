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

// Dropdown functionality for Maths books (extensible for future books)
function showMathsBook() {
    const select = document.getElementById('maths-book-select');
    const ncertMaths = document.getElementById('ncert-maths');

    if (select && ncertMaths) {
        ncertMaths.style.display = select.value === 'ncert-maths' ? 'block' : 'none';
    }
}

// Initialize dropdown on page load
document.addEventListener('DOMContentLoaded', showMathsBook);