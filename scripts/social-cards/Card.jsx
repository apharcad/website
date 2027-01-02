import ContactIcon from "@/Components/Site/ContactIcon";
import { ApharcadMark, ProductMark } from "@/Components/Site/Marks";
import ServiceIcon from "@/Components/Site/ServiceIcon";
import { productPhotos, serviceTiles, slides } from "@/data/home";
import { products } from "@/data/products";
import { areas, services } from "@/data/services";

const tones = {
    ink: { back: "#1c0633", text: "#fff", soft: "#cbbcdb" },
    purple: { back: "#4a0082", text: "#fff", soft: "#e2cff2" },
    pink: { back: "#d60f58", text: "#fff", soft: "#fff" },
    yellow: { back: "#ffda44", text: "#1c0633", soft: "#4b3a1a" },
    lilac: { back: "#f4eefa", text: "#1c0633", soft: "#57496a" },
};

function Rows({ items, small }) {
    return <div className={small ? "ways small" : "ways"}>{items.map(([label, icon]) => <div key={label}>{icon}{label}</div>)}</div>;
}

/** One card per public page, named after the file it becomes. The words come from the site's own data. */
export const cards = [
    { name: "home", tone: "ink", title: slides[0].title, text: "Websites, apps and business systems", photo: slides[0].image, focus: "100%" },
    { name: "services", tone: "purple", title: "Websites, apps and the systems behind them", text: "Take one service or hand us the whole project.", art: <Rows items={services.map(({ slug, title }) => [title, <ServiceIcon key={slug} name={slug} className="way" />])} small /> },
    ...services.map(({ slug, title, headline, focus, mirror }) => ({
        name: `service-${slug}`,
        tone: areas.find((area) => area.services.includes(slug)).tone,
        label: title,
        icon: <ServiceIcon name={slug} className="mark" />,
        title: headline,
        photo: serviceTiles.find((tile) => tile.slug === slug).image,
        focus: slug === "cloud" ? "15%" : focus,
        mirror,
    })),
    ...products.map(({ slug, name, tone, status, headline, summary, points }) => ({
        name: `product-${slug}`,
        tone,
        label: name,
        status,
        icon: <ProductMark slug={slug} className="mark" />,
        title: headline,
        // Two of the summaries repeat their headline.
        text: status ? summary : points[0],
        photo: productPhotos[slug].image,
        focus: "100%",
        blend: true,
    })),
    { name: "about", tone: "lilac", title: "A technology company that builds and runs software", text: "Work for clients, and three products of our own", art: <ApharcadMark className="logo" /> },
    {
        name: "contact",
        tone: "purple",
        title: "Talk to us",
        text: "Tell us what your business needs, or ask about one of our products.",
        art: <Rows items={[["phone", "Call"], ["whatsapp", "WhatsApp"], ["email", "Email"]].map(([icon, label]) => [label, <ContactIcon key={icon} name={icon} className="way" />])} />,
    },
    { name: "privacy", tone: "lilac", title: "Privacy", text: "What this website collects when you contact us, and what we do with it.", art: <ApharcadMark className="logo" /> },
];

export function Card({ card, root }) {
    const { tone, label, status, icon, title, text, photo, focus = "50%", mirror, blend, art } = card;
    const { back, text: color, soft } = tones[tone];

    return (
        <main style={{ background: back, color, "--soft": soft }}>
            {photo && (
                <div className={blend ? "photo blend" : "photo"}>
                    <img src={`${root}/public/images/photos/${photo}.webp`} style={{ objectPosition: `${focus} 50%`, transform: mirror ? "scaleX(-1)" : undefined }} />
                </div>
            )}
            {art && <div className="art">{art}</div>}
            <header>
                {/* The pink dot would disappear on a pink card. */}
                <ApharcadMark inverse={tone === "ink" || tone === "purple"} {...(tone === "pink" && { letter: "#fff", dot: "#ffda44" })} className="brand" />
                <span>Apharcad<small>Technologies</small></span>
            </header>
            <section>
                {label && <p className="label"><span className="tile">{icon}</span>{label}{status && <b>{status}</b>}</p>}
                <h1>{title}</h1>
                {text && <p className="text">{text}</p>}
            </section>
        </main>
    );
}
