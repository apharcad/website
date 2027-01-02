import { Head, Link, usePage } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { ApharcadMark, ProductMark } from "@/Components/Site/Marks";
import ServiceIcon from "@/Components/Site/ServiceIcon";
import { Status } from "@/Components/Site/Work";
import { products } from "@/data/products";
import { serviceLinks, services } from "@/data/services";
import { useMenuMotion } from "@/lib/menuMotion";
import { useReveal } from "@/lib/reveal";

export const telHref = (phone) => `tel:${phone.replace(/\s/g, "")}`;

/** WhatsApp only takes digits, so a "+" or spaces in the setting are dropped. */
export const whatsappHref = (number) => `https://wa.me/${number.replace(/\D/g, "")}`;

function Meta({ meta }) {
    if (!meta) return null;

    return (
        <Head>
            <title>{meta.title}</title>
            <meta head-key="description" name="description" content={meta.description} />
            <link head-key="canonical" rel="canonical" href={meta.url} />
            <meta head-key="og-title" property="og:title" content={meta.title} />
            <meta head-key="og-description" property="og:description" content={meta.description} />
            <meta head-key="og-url" property="og:url" content={meta.url} />
        </Head>
    );
}

function Wordmark({ inverse = false }) {
    return (
        <Link href="/" className="flex items-center gap-3" aria-label="Apharcad Technologies, home">
            <ApharcadMark inverse={inverse} className="h-10 w-auto" />
            <span className="font-display text-lg leading-none font-extrabold tracking-tight">
                Apharcad
                <span className="block pt-0.5 text-[0.8125rem] font-semibold tracking-normal">Technologies</span>
            </span>
        </Link>
    );
}

function ProductLinks({ current, onNavigate }) {
    return (
        <ul className="grid gap-1">
            {products.map((product) => (
                <li key={product.slug}>
                    <Link
                        href={`/products/${product.slug}`}
                        onClick={onNavigate}
                        aria-current={current === `/products/${product.slug}` ? "page" : undefined}
                        className="flex items-center gap-3 rounded-lg p-2.5 hover:bg-lilac aria-[current=page]:bg-lilac"
                    >
                        <ProductMark slug={product.slug} className="size-11 border border-line" />
                        <span>
                            <span className="block font-semibold">{product.name} <Status>{product.status}</Status></span>
                            <span className="block text-sm text-ink-soft">{product.summary}</span>
                        </span>
                    </Link>
                </li>
            ))}
        </ul>
    );
}

function ServiceLinks({ current, onNavigate }) {
    return (
        <ul className="grid gap-1 md:grid-cols-2">
            {serviceLinks.map(({ icon, href, title, menu }) => (
                <li key={href}>
                    <Link
                        href={href}
                        onClick={onNavigate}
                        aria-current={current === href ? "page" : undefined}
                        className="group flex h-full items-center gap-3.5 rounded-lg p-2.5 hover:bg-lilac aria-[current=page]:bg-lilac md:p-3"
                    >
                        <ServiceIcon name={icon} />
                        <span>
                            <span className="block font-semibold">{title}</span>
                            <span className="block text-sm text-ink-soft">{menu}</span>
                        </span>
                    </Link>
                </li>
            ))}
        </ul>
    );
}

/** `wide` menus line up with the end of the navigation instead of their own button. */
function Dropdown({ id, label, open, onToggle, onClose, onEnter, onLeave, width, wide = false, children }) {
    return (
        <div
            className={wide ? "" : "relative"}
            // Touch screens open menus with a tap, through the button.
            onPointerEnter={(event) => { if (event.pointerType === "mouse") onEnter(); }}
            onPointerLeave={(event) => { if (event.pointerType === "mouse") onLeave(); }}
            onBlur={(event) => {
                if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) onClose();
            }}
        >
            <button
                id={`${id}-button`}
                type="button"
                aria-expanded={open}
                aria-controls={`${id}-menu`}
                onClick={onToggle}
                className="flex items-center gap-1.5 rounded-md px-3 py-2 font-semibold transition-colors hover:bg-lilac aria-expanded:bg-lilac"
            >
                {label}
                <svg viewBox="0 0 12 8" aria-hidden="true" className={`w-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
                    <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
            <div id={`${id}-menu`} hidden={!open} inert={!open} className={`menu-panel absolute top-full right-0 mt-3.5 before:absolute before:inset-x-0 before:-top-4 before:h-4 rounded-xl border border-line bg-white p-2 shadow-[0_16px_40px_-12px_rgb(28_6_51/0.35)] ${width}`}>
                {children}
            </div>
        </div>
    );
}

const closed = { open: null, hover: false };

function Navigation({ path }) {
    // One of "services", "products" or "mobile", or null when all are closed.
    // `hover` marks a menu the mouse opened. It closes when the mouse leaves; a clicked one stays.
    const [{ open, hover }, setMenu] = useState(closed);
    const header = useRef(null);
    const timer = useRef(null);

    const close = () => {
        clearTimeout(timer.current);
        setMenu(closed);
    };
    const toggle = (menu) => {
        clearTimeout(timer.current);
        setMenu(open === menu && !hover ? closed : { open: menu, hover: false });
    };
    // The delays ignore a mouse passing over, and one that briefly slips off on its way into the menu.
    const enter = (menu) => {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setMenu((now) => (now.open === menu ? now : { open: menu, hover: true })), 100);
    };
    const leave = () => {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setMenu((now) => (now.hover ? closed : now)), 250);
    };

    useEffect(() => () => clearTimeout(timer.current), []);
    useMenuMotion(open);

    useEffect(() => {
        if (!open) return undefined;

        const onKeyDown = (event) => {
            if (event.key !== "Escape") return;
            document.getElementById(`${open}-button`)?.focus();
            close();
        };
        const onPointerDown = (event) => {
            if (!header.current?.contains(event.target)) close();
        };

        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("pointerdown", onPointerDown);

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("pointerdown", onPointerDown);
        };
    }, [open]);

    const item = "rounded-md px-3 py-2 font-semibold hover:bg-lilac aria-[current=page]:text-purple-brand aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8";

    return (
        <header ref={header} className="sticky top-0 z-40 border-b border-line bg-white">
            <div className="wrap flex h-18 items-center justify-between gap-4">
                <Wordmark />

                <nav aria-label="Main" className="relative hidden items-center gap-1 md:flex">
                    <Dropdown id="services" label="Services" wide width="w-[44rem] max-w-[calc(100vw-3rem)]" open={open === "services"} onToggle={() => toggle("services")} onClose={close} onEnter={() => enter("services")} onLeave={leave}>
                        <ServiceLinks current={path} onNavigate={close} />
                    </Dropdown>
                    <Dropdown id="products" label="Products" width="w-96" open={open === "products"} onToggle={() => toggle("products")} onClose={close} onEnter={() => enter("products")} onLeave={leave}>
                        <ProductLinks current={path} onNavigate={close} />
                    </Dropdown>
                    <Link href="/about" aria-current={path === "/about" ? "page" : undefined} className={item}>About</Link>
                    <Link href="/contact" aria-current={path === "/contact" ? "page" : undefined} className="btn btn-primary ml-3 min-h-11 py-2">
                        Contact us
                    </Link>
                </nav>

                <button
                    id="mobile-button"
                    type="button"
                    aria-expanded={open === "mobile"}
                    aria-controls="mobile-menu"
                    onClick={() => toggle("mobile")}
                    className="-mr-2 min-h-11 rounded-md px-3 font-semibold hover:bg-lilac md:hidden"
                >
                    <span key={open === "mobile" ? "close" : "menu"} className="menu-word">{open === "mobile" ? "Close" : "Menu"}</span>
                </button>
            </div>

            <nav
                id="mobile-menu"
                aria-label="Main"
                hidden={open !== "mobile"}
                inert={open !== "mobile"}
                className="menu-sheet absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-y border-line bg-white px-3 py-3 shadow-[0_24px_40px_-20px_rgb(28_6_51/0.4)] md:hidden"
            >
                <div className="grid grid-cols-2 gap-2 px-1 pt-1 pb-4">
                    <Link href="/contact" onClick={close} aria-current={path === "/contact" ? "page" : undefined} className="btn btn-primary">Contact us</Link>
                    <Link href="/about" onClick={close} aria-current={path === "/about" ? "page" : undefined} className="btn btn-quiet">About</Link>
                </div>
                <p className="border-t border-line px-3 pt-4 text-sm text-ink-soft">Services</p>
                <ServiceLinks current={path} onNavigate={close} />
                <p className="mt-2 border-t border-line px-3 pt-4 text-sm text-ink-soft">Products</p>
                <ProductLinks current={path} onNavigate={close} />
            </nav>
        </header>
    );
}

function Footer({ contact }) {
    return (
        <footer className="bg-ink text-white" style={{ "--focus": "var(--color-yellow-brand)" }}>
            <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_1fr_0.7fr_1.1fr]">
                <div className="sm:col-span-2 lg:col-span-1">
                    <Wordmark inverse />
                    <p className="mt-5 max-w-xs text-[#cbbcdb]">Websites, apps and business systems, built and looked after.</p>
                </div>
                <FooterList title="Services" links={services.map(({ title, slug }) => [title, `/services/${slug}`])} />
                <FooterList title="Products" links={products.map(({ name, slug }) => [name, `/products/${slug}`])} />
                <FooterList title="Company" links={[["About", "/about"], ["Contact", "/contact"], ["Privacy", "/privacy"]]} />
                <div>
                    <h2 className="font-semibold">Get in touch</h2>
                    <ul className="mt-3 grid text-[#cbbcdb]">
                        <li><a className="inline-block py-2.5 hover:text-white hover:underline" href={telHref(contact.phone)}>{contact.phone}</a></li>
                        <li><a className="inline-block py-2.5 hover:text-white hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a></li>
                        {contact.whatsapp && <li><a className="inline-block py-2.5 hover:text-white hover:underline" href={whatsappHref(contact.whatsapp)}>WhatsApp</a></li>}
                        <li className="py-2.5">{contact.location}</li>
                    </ul>
                </div>
            </div>
            <div className="wrap pb-10 text-sm text-[#cbbcdb]">© {new Date().getFullYear()} Apharcad Technologies</div>
        </footer>
    );
}

function FooterList({ title, links }) {
    return (
        <div>
            <h2 className="font-semibold">{title}</h2>
            <ul className="mt-3 grid text-[#cbbcdb]">
                {links.map(([label, href]) => (
                    <li key={href}>
                        <Link href={href} className="inline-block py-2.5 hover:text-white hover:underline">{label}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Layout({ children }) {
    const { props, url } = usePage();
    const path = url.split(/[?#]/)[0];

    useReveal(path);

    return (
        <div className="site flex min-h-dvh flex-col">
            <Meta meta={props.meta} />
            <a href="#main" className="btn btn-primary fixed top-2 left-2 z-50 -translate-y-20 focus:translate-y-0">Skip to content</a>
            <Navigation path={path} />
            <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
            <Footer contact={props.contact} />
        </div>
    );
}
