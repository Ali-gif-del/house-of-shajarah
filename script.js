
/* HOUSE OF SHAJARAH — WEBSITE INTERACTIONS */

document.addEventListener("DOMContentLoaded", () => {

    // Smooth reveal animations
    const revealItems = document.querySelectorAll(
        ".hero-content, .hero-image, .intro, .collection-card, .bespoke"
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealItems.forEach(item => {
        item.classList.add("reveal");
        observer.observe(item);
    });

});
