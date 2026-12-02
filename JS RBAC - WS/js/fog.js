
document.addEventListener("DOMContentLoaded", function () {

    // Respect users who prefer reduced motion
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
        return;
    }

    /* =====================================
       FOG CONTAINER
    ===================================== */

    const fogContainer = document.createElement("div");
    fogContainer.className = "fog-container";
    fogContainer.setAttribute("aria-hidden", "true");

    // Create three fog layers
    for (let i = 0; i < 3; i++) {

        const fog = document.createElement("div");

        fog.className = "fog";

        fogContainer.appendChild(fog);
    }

    document.body.prepend(fogContainer);


    /* =====================================
       FLOATING RED PARTICLES
    ===================================== */

    const particleCount = 24;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("div");

        particle.className = "particle";

        // Random horizontal position
        particle.style.left = Math.random() * 100 + "%";

        // Random starting position
        particle.style.bottom = Math.random() * 100 + "%";

        // Random animation duration
        particle.style.animationDuration =
            (12 + Math.random() * 18) + "s";

        // Random animation delay
        particle.style.animationDelay =
            (Math.random() * 15) + "s";

        // Random particle size
        const size = 2 + Math.random() * 3;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        document.body.appendChild(particle);
    }

});
