/*
  Makes the pictures shown when someone shares a page: npm run social
  Needs Google Chrome. Set CHROME to its path if it isn't found. Look at the results before committing them.
*/
import react from "@vitejs/plugin-react";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const root = resolve(import.meta.dirname, "../..");
const output = join(root, "public/images/social");
const work = mkdtempSync(join(tmpdir(), "social-cards-"));
const chrome = [process.env.CHROME, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "C:/Program Files/Google/Chrome/Application/chrome.exe"].find((path) => path && existsSync(path));

if (!chrome) throw new Error("Google Chrome wasn't found. Set CHROME to its path.");

// Its own configuration, so a running `npm run dev` isn't disturbed.
const vite = await createServer({ root, configFile: false, cacheDir: join(work, "vite"), plugins: [react()], resolve: { alias: { "@": join(root, "resources/js") } }, server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true }, appType: "custom", logLevel: "error" });
const { cards, Card } = await vite.ssrLoadModule("/scripts/social-cards/Card.jsx");
const base = pathToFileURL(root).href;
const font = (family, file) => `@font-face{font-family:'${family}';src:url('${base}/resources/fonts/${file}.woff2');font-weight:300 900}`;
const styles = font("Red Hat Display", "red-hat-display") + font("Red Hat Text", "red-hat-text") + readFileSync(join(import.meta.dirname, "card.css"), "utf8");

// Finds the largest headline that clears the photo, trying a few line lengths.
const fit = `(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((image) => image.decode()));
    const slanted = document.querySelector('.photo:not(.blend)');
    const title = document.querySelector('h1');
    const clears = () => {
        const range = document.createRange();
        range.selectNodeContents(title);
        const roomy = [...range.getClientRects()].every((line) => line.right < (slanted ? 510 + 236 * (1 - line.bottom / 630) - 32 : document.querySelector('.blend') ? 520 : 624));
        return roomy && document.querySelector('section').getBoundingClientRect().top > 140;
    };
    for (let size = 78; size > 40; size--) {
        title.style.fontSize = size + 'px';
        for (const width of [560, 500, 440, 380]) {
            title.style.maxWidth = width + 'px';
            if (clears()) return size;
        }
    }
    throw new Error('The headline is too long for its card: ' + title.textContent);
})()`;

const browser = spawn(chrome, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${join(work, "chrome")}`, "--allow-file-access-from-files", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });

try {
    const port = await new Promise((found, failed) => {
        browser.stderr.on("data", (text) => { const match = String(text).match(/127\.0\.0\.1:(\d+)/); if (match) found(match[1]); });
        browser.on("exit", () => failed(new Error("Chrome closed before it was ready.")));
    });
    const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    const socket = new WebSocket(tabs.find((tab) => tab.type === "page").webSocketDebuggerUrl);
    await new Promise((open) => { socket.onopen = open; });

    const replies = new Map();
    let count = 0;
    let loaded = () => {};
    socket.onmessage = ({ data }) => {
        const message = JSON.parse(data);
        if (message.method === "Page.loadEventFired") loaded();
        replies.get(message.id)?.(message);
        replies.delete(message.id);
    };
    const send = (method, params = {}) => new Promise((done, failed) => {
        replies.set(++count, ({ result, error }) => {
            const problem = error?.message ?? result?.exceptionDetails?.exception?.description;
            if (problem) failed(new Error(problem));
            else done(result);
        });
        socket.send(JSON.stringify({ id: count, method, params }));
    });

    await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
    mkdirSync(output, { recursive: true });

    for (const card of cards) {
        const page = join(work, `${card.name}.html`);
        writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>${styles}</style>${renderToStaticMarkup(createElement(Card, { card, root: base }))}`);
        const ready = new Promise((done) => { loaded = done; });
        await send("Page.navigate", { url: pathToFileURL(page).href });
        await ready;
        const { result } = await send("Runtime.evaluate", { expression: fit, awaitPromise: true, returnByValue: true });
        const { data } = await send("Page.captureScreenshot", { format: "jpeg", quality: 88 });
        const image = Buffer.from(data, "base64");
        writeFileSync(join(output, `${card.name}.jpg`), image);
        console.log(`${card.name}.jpg  ${Math.round(image.length / 1024)} KB, headline ${result.value}px`);
    }
    // Lets Chrome finish writing its files, so they can be removed.
    socket.send(JSON.stringify({ id: ++count, method: "Browser.close" }));
    await new Promise((done) => { browser.once("exit", done); });
} finally {
    browser.removeAllListeners("exit");
    browser.kill();
    await vite.close();
    try {
        rmSync(work, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    } catch {
        console.warn(`Couldn't remove the temporary files in ${work}.`);
    }
}
