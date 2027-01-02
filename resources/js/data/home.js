/** Slides in the home page carousel. `focus` slides the photo sideways: lower shows more of its left. */
export const slides = [
    {
        key: "company",
        title: "We build the software your business runs on",
        text: "Websites, apps and business systems, designed and built around how you work, and looked after once they're live.",
        button: "Start a project",
        label: "Services",
        tone: "ink",
        image: "company-meeting",
        focus: "100%",
        href: "/contact?about=project",
        alt: "Three people at an office table talk through a business dashboard on a monitor."
    },
    {
        key: "teleconic",
        title: "Your own business website in minutes",
        text: "Sell products, data, airtime and result checkers under your own name. We build, host and maintain it, so there's no website bill.",
        button: "Explore Teleconic",
        label: "Teleconic",
        tone: "purple",
        image: "teleconic-owner",
        focus: "100%",
        href: "/products/teleconic",
        alt: "A shop owner holds out an iPhone showing their Teleconic account, with data, airtime and result checkers to buy."
    },
    {
        key: "omni-zed",
        title: "A till your customers can follow",
        text: "Each item and the total appear on a screen facing your customer, then your Mobile Money details. Omni-Zed is in early access.",
        button: "Request a demo",
        label: "Omni-Zed",
        tone: "yellow",
        image: "omni-customer",
        focus: "100%",
        href: "/contact?about=omni-zed",
        alt: "A customer approves a payment on their phone at a supermarket till, facing a screen that lists each item, the total and a QR code."
    },
    {
        key: "bulk-sms",
        title: "Tell all your customers with one message",
        text: "Send SMS from your own sender name, now or later, and check what happened to each one. No smartphone needed to receive it.",
        button: "Explore Bulk SMS",
        label: "Bulk SMS",
        tone: "pink",
        image: "sms-owner",
        focus: "100%",
        href: "/products/bulk-sms",
        alt: "A salon owner at a MacBook showing SMS delivery reports."
    }
];

/** The services on the home page. The first two get the larger pictures. */
export const serviceTiles = [
    { slug: "development", image: "service-build", text: "Replace the notebook and the spreadsheets, or the website that's out of date.", alt: "Two developers talk through a dashboard on a laptop." },
    { slug: "design", image: "service-design", text: "Screens your customers and staff can use without being shown how.", alt: "Hands arranging paper sketches of app screens and coloured notes." },
    { slug: "cloud", image: "service-cloud", text: "Hosting, updates and backups, so customers aren't the ones telling you it's down.", alt: "An engineer connects a cable in a server cabinet." },
    { slug: "security", image: "service-security", text: "We find the shared passwords and weak points, then help you fix the worst first.", alt: "Someone confirms a sign-in on their phone beside a laptop." },
    { slug: "marketing", image: "service-marketing", text: "Search, social and online ads, with a report on what each enquiry cost you.", alt: "A shop owner photographs a wooden stool for an online post." }
];

/** Photos for the products on the home page. The first product gets the full-width panel. */
export const productPhotos = {
    teleconic: { image: "teleconic-workspace", alt: "Teleconic's vendor workspace on a MacBook and a customer's account on an iPhone." },
    "bulk-sms": { image: "sms-studio", alt: "A hand holding a phone with messages from a salon's own sender name." },
    "omni-zed": { image: "omni-studio", alt: "Two Omni-Zed tills, one showing the checkout and one showing the customer display." }
};

export const home = {
    services: { title: "What we can do for your business", text: "Bring us the job your business struggles with. We design and build the website, app or system for it, then look after it once it's live." },
    work: { title: "Products we built and run ourselves", text: "Teleconic gives you a website to sell from, Bulk SMS helps you reach your customers and Omni-Zed, now in early access, helps you run your shop." },
    contact: { title: "Tell us what you need", text: "Ask about a product, request an Omni-Zed demo or describe something you want built. A few plain sentences are enough to start." }
};
