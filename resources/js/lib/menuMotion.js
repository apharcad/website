import { useLayoutEffect, useRef } from "react";

const ORDER = ["services", "products"];
// Clipping this far outside a panel leaves its shadow alone.
const SHADOW = -48;
const TIMING = { duration: 280, easing: "cubic-bezier(0.2, 0.75, 0.25, 1)" };

const clip = ({ right, bottom, left }) => `inset(${SHADOW}px ${right}px ${bottom}px ${left}px round 0.75rem)`;
const whole = clip({ right: SHADOW, bottom: SHADOW, left: SHADOW });

/** How much of `panel` to cut away so that only the area `other` covers is left. */
function shapeOf(other, panel) {
    const [a, b] = [other.getBoundingClientRect(), panel.getBoundingClientRect()];

    return clip({
        left: Math.max(SHADOW, a.left - b.left),
        right: Math.max(SHADOW, b.right - a.right),
        bottom: Math.max(SHADOW, b.height - a.height),
    });
}

/**
 * Switching between two open menus reshapes one panel into the other, and the items follow
 * the direction of the move. Plain opening and closing is done in app.css (`.menu-panel`).
 */
export function useMenuMotion(open) {
    const previous = useRef(null);
    const running = useRef([]);

    useLayoutEffect(() => {
        const from = previous.current;
        previous.current = open;
        running.current.forEach((animation) => animation.cancel());
        running.current = [];

        const next = document.getElementById(`${open}-menu`);
        if (!next) return;

        const step = from ? ORDER.indexOf(open) - ORDER.indexOf(from) : 0;
        next.style.setProperty("--item-from", step ? `${step * 1.5}rem 0` : "0 -0.5rem");

        const last = document.getElementById(`${from}-menu`);
        if (!step || !last?.offsetWidth || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // Holds both panels in place, in full, instead of the drop and fade used for plain opening and closing.
        const still = { opacity: 1, translate: "0 0", scale: 1 };
        const held = [next, last].map((panel) => panel.animate([still, still], TIMING));
        const [grow, shrink] = [shapeOf(last, next), shapeOf(next, last)];
        // The new panel's edge stays hidden until the old one has shrunk to it, so they read as one shape.
        const edgeless = { borderColor: "transparent", boxShadow: "0 0 0 0 transparent" };

        running.current = [
            ...held,
            next.animate([{ clipPath: grow }, { clipPath: whole }], TIMING),
            next.animate([edgeless, { ...edgeless, offset: 0.35 }, {}], { duration: TIMING.duration }),
            last.animate([{ clipPath: whole }, { clipPath: shrink }], TIMING),
            last.firstElementChild.animate([{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: `${step * -1.5}rem 0`, offset: 0.5 }, { opacity: 0 }], TIMING),
        ];
    }, [open]);
}
