import "../css/app.css";

import { createInertiaApp, router } from "@inertiajs/react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { inertiaOptions } from "./lib/inertia";

createInertiaApp({
    ...inertiaOptions,
    resolve: (name, page) => {
        // Only account pages arrive with the route list. Going back to one after reloading
        // a public page would restore it without that list, so load it in full instead.
        if (/^(Auth\/|Profile\/|Dashboard)/.test(name) && typeof window.route !== "function") {
            window.location.replace(page.url);

            return new Promise(() => {});
        }

        return inertiaOptions.resolve(name);
    },
    setup({ el, App, props }) {
        if (el.hasAttribute("data-server-rendered")) {
            hydrateRoot(el, <App {...props} />);
        } else {
            createRoot(el).render(<App {...props} />);
        }
    },
    progress: {
        color: "#f7186a",
    },
});

/*
  A page change in the browser leaves keyboard and screen reader users where
  the old link was. Move them to the new page's heading instead.
*/
let currentPath = window.location.pathname;

router.on("navigate", () => {
    const { pathname, hash } = window.location;

    if (pathname === currentPath) return;
    currentPath = pathname;

    requestAnimationFrame(() => {
        const section = hash && document.getElementById(hash.slice(1));
        const heading = section ? section.querySelector("h2") : document.querySelector("main h1");

        heading?.setAttribute("tabindex", "-1");
        heading?.focus({ preventScroll: true });
    });
});
