import { createInertiaApp } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import { renderToString } from "react-dom/server";
import { inertiaOptions } from "./lib/inertia";

createServer((page) =>
    createInertiaApp({
        ...inertiaOptions,
        page,
        render: renderToString,
        setup: ({ App, props }) => <App {...props} />,
    }),
);
