
/* ==========================================
   ABOUT SECTION — SCROLL REVEAL
========================================== */

// Activate the animation styles first.
document.documentElement.classList.add("js-enabled");

function initializeAboutAnimations() {

    const aboutElements = document.querySelectorAll(
        "#about [data-reveal], #skills [data-reveal],  #services [data-reveal], #projects [data-reveal], #contact [data-reveal], #footer [data-reveal]"
    );

    // Show everything if there is nothing to animate
    // or if the browser does not support IntersectionObserver.
    if (
        aboutElements.length === 0 ||
        !("IntersectionObserver" in window)
    ) {
        aboutElements.forEach((element) => {
            element.classList.add("is-visible");
        });
        return;
    }

    const aboutObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold:0.207 ,
            rootMargin: "0px 0px -5% 0px"
        }
    );

    // Watch each About element.
    aboutElements.forEach((element) => {
        aboutObserver.observe(element);
    });
}

// Make sure the HTML is ready before selecting elements.
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeAboutAnimations
    );

} else {

    initializeAboutAnimations();

}



// =====================================
// BACK TO TOP BUTTON
// =====================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 350) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});