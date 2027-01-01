export function Status({ children }) {
    if (!children) return null;

    return <span className="inline-block rounded-md border border-current/25 bg-white px-2 py-0.5 align-middle font-sans text-sm font-semibold tracking-normal whitespace-nowrap text-ink">{children}</span>;
}

/** App screens, in two sizes, shown inside BrowserFrame. The files show sample businesses, never a real customer's. */
export const screens = {
    teleconic: {
        file: "teleconic-overview",
        address: "teleconic.com",
        width: 1800,
        height: 1125,
        alt: "Teleconic's overview for a vendor: completed sales, purchases and balances, a chart of sales by month, delivery outcomes, the latest purchases and top customers.",
        caption: "A vendor's overview, with sample data.",
    },
    "teleconic-editor": {
        file: "teleconic-editor",
        address: "teleconic.com",
        width: 1800,
        height: 1125,
        alt: "Teleconic's website editor: logo, colour and appearance settings beside a live preview of a sample data store.",
        caption: "The website editor, with a sample store.",
    },
    "bulk-sms": {
        file: "bulk-sms",
        address: "sms.teleconic.com",
        width: 2000,
        height: 1365,
        alt: "Teleconic Bulk SMS's dashboard for a sample salon: messages sent, delivery rate, units used and SMS balance, a chart of daily messages by status, recent campaigns and a scheduled one.",
        caption: "The dashboard, with sample data.",
    },
    "omni-zed": {
        file: "omni-zed",
        address: "Omni-Zed",
        width: 2000,
        height: 1375,
        alt: "Omni-Zed's dashboard for a sample shop: net sales, receipts and stock figures, sales by day and category, staff sales and items that need attention.",
        caption: "The dashboard, with sample shop data.",
    },
    "omni-zed-report": {
        file: "omni-zed-report",
        address: "Omni-Zed",
        width: 2000,
        height: 1129,
        alt: "Omni-Zed's analytics report for a sample shop: units sold, net sales, refunds, expenses and estimated gross profit, with charts of best-selling products and sales by category.",
        caption: "The analytics report, with sample shop data.",
    },
    checkout: {
        file: "omni-zed-checkout-small",
        single: true,
        width: 640,
        height: 1230,
        alt: "Omni-Zed's payment panel: a total of GHS 97.50, a choice of cash, MoMo or card, the change due and a blue Complete sale button.",
        caption: "Omni-Zed's payment panel with a sample sale.",
    },
};

/** A drawn macOS browser window, so screenshots never carry someone's own browser. */
function BrowserFrame({ address, className = "", children }) {
    return (
        <div className={`overflow-hidden rounded-lg bg-[#e9e6ed] shadow-[0_24px_48px_-20px_rgb(28_6_51/0.55)] sm:rounded-xl ${className}`}>
            <div aria-hidden="true" className="grid h-7 grid-cols-[1fr_auto_1fr] items-center gap-3 px-3 sm:h-11 sm:px-4">
                <span className="flex gap-1.5 sm:gap-2">
                    {["#ff5f57", "#febc2e", "#28c840"].map((colour) => <span key={colour} className="size-2 rounded-full sm:size-3" style={{ background: colour }} />)}
                </span>
                <span className="w-36 truncate rounded-md bg-white px-3 py-0.5 text-center text-[0.625rem] text-ink-soft sm:w-80 sm:py-1 sm:text-sm">{address}</span>
            </div>
            {children}
        </div>
    );
}

export function Screen({ name, className = "", captionClassName = "text-ink-soft", imageClassName = "", sizes = "(min-width: 80rem) 74rem, 92vw" }) {
    const { file, single, address, width, height, alt, caption } = screens[name];
    const src = `/images/work/${file}.webp`;
    const image = (
        <img
            src={src}
            srcSet={single ? undefined : `/images/work/${file}-1000.webp 1000w, ${src} ${width}w`}
            sizes={single ? undefined : sizes}
            width={width}
            height={height}
            alt={alt}
            loading="lazy"
            decoding="async"
            className={`h-auto w-full ${single ? `rounded-lg ${imageClassName}` : ""}`}
        />
    );

    return (
        <figure className={className}>
            {single ? image : <a href={src} className="block rounded-lg sm:rounded-xl"><BrowserFrame address={address} className={imageClassName}>{image}</BrowserFrame></a>}
            <figcaption className={`${single ? "mt-3" : "mt-5"} text-sm ${captionClassName}`}>
                {caption} {!single && <a href={src} className="link inline-block">View full size</a>}
            </figcaption>
        </figure>
    );
}
