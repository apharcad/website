import { Link } from "@inertiajs/react";
import ContactBand from "@/Components/Site/ContactBand";
import Layout from "@/Components/Site/Layout";
import { ProductMark } from "@/Components/Site/Marks";
import Photo from "@/Components/Site/Photo";
import ServiceIcon from "@/Components/Site/ServiceIcon";
import { Status } from "@/Components/Site/Work";
import { products } from "@/data/products";
import { areas, serviceBySlug } from "@/data/services";

/** The logo's three strokes as windows. `x` keeps the face in view. */
const strokes = [
    { image: "service-build", x: "22%", alt: "Someone points at a laptop during a project meeting." },
    { image: "omni-cashier", x: "82%", alt: "A cashier scans an item at a shop till." },
    { image: "service-cloud", x: "18%", alt: "An engineer works at a server cabinet." },
];

const promises = [
    ["You know the price first", "We agree what's included and what it costs before we start building."],
    ["You see it early", "You look at work in progress and give feedback while changes are still easy."],
    ["You aren't left alone at launch", "We show your team how to use it and agree how it will be looked after."],
    ["You hear what isn't ready", "Omni-Zed is in early access and Teleconic ecommerce hasn't opened, so that's what we call them."],
];

export default function About() {
    return (
        <Layout>
            <section className="overflow-hidden bg-lilac">
                <div className="wrap grid items-center gap-x-10 gap-y-10 py-12 md:py-16 lg:grid-cols-[1fr_1.05fr]">
                    <div>
                        <h1 className="title-xl lg:text-[clamp(3.5rem,5.4vw,4.75rem)]">A technology company in Ho, Ghana</h1>
                        <p className="lede mt-6 max-w-xl text-ink-soft">
                            We design, build and look after websites, apps and business systems for companies across Ghana. We also run three software products of our own, for shop counters, salons and people who sell from their phones.
                        </p>
                    </div>
                    <figure>
                        <div className="logo-strokes">
                            {strokes.map(({ image, x, alt }) => (
                                <div key={image}>
                                    <Photo name={image} alt={alt} eager sizes="(min-width: 64rem) 40rem, 60vw" className="size-full object-cover" style={{ objectPosition: `${x} 50%` }} />
                                </div>
                            ))}
                        </div>
                        <figcaption className="mt-4 text-sm text-ink-soft">Illustrative photos of the work and the people it's for. They don't show our staff.</figcaption>
                    </figure>
                </div>
            </section>

            <section className="wrap py-16 md:py-28">
                <div className="grid items-end gap-x-12 gap-y-4 lg:grid-cols-[1.2fr_1fr]">
                    <h2 className="title-lg">What we do for clients</h2>
                    <div>
                        <p className="lede text-ink-soft">Bring us one problem or a whole project. The same company can design it, build it and keep it running.</p>
                        <Link href="/services" className="link tap mt-1">See all our services</Link>
                    </div>
                </div>
                <div data-reveal="each" className="mt-8 grid gap-5 md:mt-12 lg:grid-cols-3">
                    {areas.map((area) => (
                        <div key={area.id} className={`tone-fill tone-${area.tone} rounded-xl p-6 sm:p-8`}>
                            <h3 className="title-lg text-[clamp(1.75rem,2.6vw,2.25rem)]">{area.title}</h3>
                            <ul className="mt-6 grid gap-2 md:max-lg:grid-cols-2">
                                {area.services.map((slug) => (
                                    <li key={slug}>
                                        <Link href={`/services/${slug}`} className="group flex items-center gap-4 rounded-lg py-3">
                                            <ServiceIcon name={slug} tile />
                                            <span>
                                                <span className="block text-lg font-semibold decoration-2 underline-offset-4 group-hover:underline">{serviceBySlug[slug].title}</span>
                                                <span className="block text-(--on-tone-soft)">{serviceBySlug[slug].menu}</span>
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section className="wrap pb-16 md:pb-28">
                <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-[1.2fr_1fr]">
                    <h2 className="title-lg">We run software too, so we plan past launch day</h2>
                    <p className="lede text-ink-soft">Our own products need backups, updates, payments that arrive and answers when something breaks. We plan for the same things in the systems we build for you.</p>
                </div>
                <ul data-reveal="each" className="mt-8 grid border-t border-line md:mt-12 lg:grid-cols-3 lg:gap-x-10">
                    {products.map(({ slug, name, status, summary }) => (
                        <li key={slug} className="border-b border-line">
                            <Link href={`/products/${slug}`} className="group flex h-full items-center gap-4 py-5">
                                <ProductMark slug={slug} className="size-14 border border-line" />
                                <span>
                                    <span className="block text-lg font-semibold decoration-2 underline-offset-4 group-hover:underline">{name} <Status>{status}</Status></span>
                                    <span className="block text-ink-soft">{summary}</span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="edge-photo bg-yellow-brand">
                <div data-reveal="wipe" className="edge-photo-image">
                    <Photo name="service-design" alt="Hands sketching app screens on paper cards." sizes="(min-width: 64rem) 60vw, 100vw" className="size-full object-cover" />
                </div>
                <div className="wrap py-14 md:py-24">
                    <div className="lg:w-[42%]">
                        <h2 className="title-lg">What you can hold us to</h2>
                        <dl data-reveal="each" className="mt-8 grid gap-7">
                            {promises.map(([title, text]) => (
                                <div key={title}>
                                    <dt className="title-md">{title}</dt>
                                    <dd className="mt-1.5 max-w-prose text-lg text-pretty lg:max-w-[23rem]">{text}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>
            <ContactBand title="Work with us" topic="project" button="Discuss your project" text="Tell us what you want to build, fix or improve. We're in Ho and work with businesses across Ghana." />
        </Layout>
    );
}
