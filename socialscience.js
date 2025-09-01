// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Smooth scrolling for in-page links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const sectionId = this.getAttribute('href');
        const target = document.querySelector(sectionId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            if (navMenu) {
                navMenu.classList.remove('active');
                if (hamburger) hamburger.classList.remove('active');
            }
        }
    });
});

// Dropdown functionality for Social Science books
function showSocialScienceBook() {
    const select = document.getElementById('socialscience-book-select');
    const bookContents = document.querySelectorAll('.book-content');

    if (select && bookContents) {
        bookContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === select.value) {
                content.classList.add('active');
            }
        });
    }
}

// Initialize dropdown on page load
document.addEventListener('DOMContentLoaded', () => {
    const select = document.getElementById('socialscience-book-select');
    if (select) {
        showSocialScienceBook();
        select.addEventListener('change', showSocialScienceBook);
    }
});