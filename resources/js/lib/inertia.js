import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";

/** Settings the browser and the server renderer must share. */
export const inertiaOptions = {
    // Public pages send a complete title from the server.
    title: (title) => (title.includes("|") ? title : `${title} | Apharcad Technologies`),
    resolve: (name) => resolvePageComponent(`../Pages/${name}.jsx`, import.meta.glob("../Pages/**/*.jsx")),
};
