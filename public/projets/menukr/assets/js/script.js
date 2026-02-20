/**
 * MenuKR - Main JavaScript
 * Handles interactive elements and animations
 */

// Footer Glow Effect
document.addEventListener('DOMContentLoaded', function () {
    const footer = document.getElementById('footer');
    const footerGlow = document.getElementById('footerGlow');

    if (footer && footerGlow) {
        footer.addEventListener('mouseenter', () => {
            footerGlow.classList.add('active');
        });

        footer.addEventListener('mouseleave', () => {
            footerGlow.classList.remove('active');
        });

        footer.addEventListener('mousemove', (e) => {
            const rect = footer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            footerGlow.style.left = (x - 200) + 'px';
            footerGlow.style.top = (y - 75) + 'px';
        });
    }
});
