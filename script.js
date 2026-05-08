// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal animation
const revealElements = document.querySelectorAll(
    '.exp-card, .project-card, .skill-block, .about-grid, .contact-inner'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

revealElements.forEach(el => observer.observe(el));

// Smooth scroll for nav links (small enhancement)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
