// script.js - Master Logic Controller

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
});

// Mobile Drawer Interaction Logic
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = document.getElementById('menu-icon'); 

    if (!menuBtn || !navLinks || !menuIcon) return;

    // SVG graphics for toggling Hamburger <-> X
    const hamburgerSVG = '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
    const closeSVG = '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>';

    function toggleMenu() {
        const isActive = navLinks.classList.toggle('active');
        menuIcon.innerHTML = isActive ? closeSVG : hamburgerSVG;
    }

    // Toggle drawer on button click
    menuBtn.addEventListener('click', toggleMenu);

    // Auto-close drawer when a navigation link is clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if(navLinks.classList.contains('active')) {
                toggleMenu();
            }
        });
    });
}