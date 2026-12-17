(() => {
    const year = document.querySelector("[data-current-year]");
    if (year) year.textContent = new Date().getFullYear();

    const menu = document.querySelector(".site-menu");
    if (menu) {
        menu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => { menu.open = false; });
        });
        document.addEventListener("click", event => {
            if (!menu.contains(event.target)) menu.open = false;
        });
    }

    const items = document.querySelectorAll(".reveal");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
        items.forEach(item => item.classList.add("is-visible"));
    } else {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        items.forEach(item => observer.observe(item));
    }
})();
