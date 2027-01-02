import { useEffect } from "react";

/**
 * Plays each `data-reveal` element's entrance once, when it scrolls into view. The styles are in app.css.
 *
 * Only elements below the screen are held back, and only by this script, so everything is
 * visible without JavaScript, on the first screen and for people who ask for less motion.
 */
export function useReveal(path) {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

        const waiting = new Set([...document.querySelectorAll("[data-reveal]")].filter((element) => element.getBoundingClientRect().top > window.innerHeight));
        const release = (element) => {
            waiting.delete(element);
            observer.unobserve(element);
            element.removeAttribute("data-wait");
        };
        const observer = new IntersectionObserver((entries) => {
            const arrived = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
            if (!arrived.length) return;

            // A jump down the page skips some. Show those without an entrance.
            const passed = [...waiting].filter((element) => !arrived.includes(element) && element.getBoundingClientRect().bottom < 0);

            passed.forEach(release);
            arrived.forEach((element) => {
                release(element);
                element.setAttribute("data-shown", "");
            });
        }, { rootMargin: "0px 0px -10% 0px" });

        waiting.forEach((element) => {
            element.setAttribute("data-wait", "");
            observer.observe(element);
        });

        return () => {
            observer.disconnect();
            waiting.forEach((element) => element.removeAttribute("data-wait"));
        };
    }, [path]);
}
