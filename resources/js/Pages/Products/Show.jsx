import { Link } from "@inertiajs/react";
import ContactBand from "@/Components/Site/ContactBand";
import Ecommerce from "@/Components/Site/Ecommerce";
import Layout from "@/Components/Site/Layout";
import { ProductMark } from "@/Components/Site/Marks";
import Photo from "@/Components/Site/Photo";
import SmartLink from "@/Components/Site/SmartLink";
import { Screen, Status } from "@/Components/Site/Work";
import { customerDisplay, productBySlug, products, smsUses } from "@/data/products";

const media = {
    teleconic: {
        hero: ["teleconic-workspace", "Teleconic's vendor workspace on a MacBook, beside an iPhone showing a customer's account."],
        focus: "100%",
        close: true,
        story: ["teleconic-owner", "A shop owner holds out an iPhone showing their Teleconic account."],
        screen: "See how your business is doing",
        report: {
            name: "teleconic-editor",
            title: "Change it and see it straight away",
            text: "Pick your logo and colours with a preview beside you, in phone or computer size. Customers keep seeing the old version until you publish.",
        },
    },
    "bulk-sms": {
        hero: ["sms-studio", "A hand holding a phone that shows messages from a salon's own sender name."],
        focus: "75%",
        story: ["sms-owner", "A salon owner at a MacBook showing SMS delivery reports."],
        screen: "Know what was delivered",
    },
    "omni-zed": {
        hero: ["omni-studio", "Two Omni-Zed terminals: one shows the cashier's checkout, the other is turned to show the customer display."],
        focus: "100%",
        story: ["omni-cashier", "A cashier scans an item beside a till running Omni-Zed's checkout."],
        screen: "The shop's figures in one place",
        report: {
            name: "omni-zed-report",
            title: "See what sells and what it earns",
            text: "The analytics report shows a branch's best sellers, sales by category, recorded expenses and estimated gross profit.",
        },
    },
};

function CustomerDisplay() {
    return (
        <section className="bg-ink text-white" style={{ "--focus": "var(--color-yellow-brand)" }}>
            <div className="wrap grid items-center gap-x-14 gap-y-9 py-16 md:py-24 lg:grid-cols-[1fr_1.35fr]">
                <div>
                    <h2 className="title-lg">{customerDisplay.title}</h2>
                    <p className="lede mt-5 text-[#cbbcdb]">{customerDisplay.text}</p>
                    <ol data-reveal="each" className="mt-8 grid gap-5">
                        {customerDisplay.steps.map(({ title, text }, index) => (
                            <li key={title} className="grid grid-cols-[2.25rem_1fr] gap-4">
                                <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-yellow-brand font-display font-extrabold text-ink">{index + 1}</span>
                                <div>
                                    <h3 className="text-lg font-semibold">{title}</h3>
                                    <p className="mt-0.5 text-[#cbbcdb]">{text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
                <Photo name="omni-customer" alt="A customer approves a payment on their phone at a supermarket till, facing a screen that lists each item, the total and a QR code." sizes="(min-width: 64rem) 46rem, 92vw" className="h-auto w-full rounded-xl" />
            </div>
        </section>
    );
}

function SmsUses() {
    return (
        <section className="bg-lilac">
            <div className="wrap py-16 md:py-24">
                <h2 className="title-lg">{smsUses.title}</h2>
                <ul data-reveal="each" className="mt-10 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
                    {smsUses.items.map(({ who, message }) => (
                        <li key={who}>
                            <h3 className="title-md">{who}</h3>
                            <p className="mt-4 rounded-2xl rounded-tl-sm bg-white p-5 leading-relaxed">{message}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

const extras = { teleconic: Ecommerce, "bulk-sms": SmsUses, "omni-zed": CustomerDisplay };

export default function ProductShow({ slug }) {
    const product = productBySlug[slug];
    const { hero, focus, close, story, screen, report } = media[slug];
    const Extra = extras[slug];
    const others = products.filter((other) => other.slug !== slug);

    return (
        <Layout>
            <section className={`hero-slide tone-fill tone-${product.tone}`} data-active="true">
                <div className={`hero-photo ${close ? "hero-photo-close" : ""}`} style={{ "--photo-x": focus }}>
                    <Photo name={hero[0]} alt={hero[1]} eager sizes="(min-width: 64rem) 62vw, 100vw" className="size-full object-cover" />
                </div>
                <div className="hero-text wrap">
                    <div className="lg:max-w-[33rem] xl:max-w-[36rem]">
                        <p className="mb-5 flex flex-wrap items-center gap-3 text-lg font-semibold">
                            <ProductMark slug={slug} />
                            {product.name}
                            {product.status && <span className="rounded-md bg-white px-2 py-0.5 text-sm text-ink">{product.status}</span>}
                        </p>
                        <h1 className="title-xl hero-title lg:max-w-[8em]">{product.headline}</h1>
                        <p className="lede mt-5 max-w-lg text-(--on-tone-soft) lg:max-w-[23rem] xl:max-w-[25rem]">{product.intro}</p>
                        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <SmartLink href={product.primary.href} className="btn btn-white">{product.primary.label}</SmartLink>
                            {product.secondary && <SmartLink href={product.secondary.href} className="link tap">{product.secondary.label}</SmartLink>}
                        </div>
                    </div>
                </div>
            </section>

            <section aria-label={`Why choose ${product.name}`} data-reveal="each" className="wrap grid gap-x-12 gap-y-10 py-16 sm:grid-cols-2 md:py-24 lg:gap-y-14">
                {product.benefits.map(({ title, text }) => (
                    <div key={title}>
                        <h2 className="title-md">{title}</h2>
                        <p className="lede mt-2 max-w-xl text-ink-soft">{text}</p>
                    </div>
                ))}
            </section>

            <section data-reveal="each" className="wrap grid items-center gap-x-14 gap-y-9 pb-16 md:pb-24 lg:grid-cols-[1.35fr_1fr]">
                <Photo name={story[0]} alt={story[1]} sizes="(min-width: 64rem) 46rem, 92vw" className="h-auto w-full rounded-xl" />
                <div>
                    <h2 className="title-lg">{product.story.title}</h2>
                    {product.story.paragraphs.map((paragraph) => <p key={paragraph} className="lede mt-5 text-ink-soft">{paragraph}</p>)}
                </div>
            </section>

            <Extra />

            <section className="wrap pt-16 md:pt-24">
                <h2 className="title-lg">{screen}</h2>
                <div data-reveal="rise"><Screen name={slug} className="mt-8 md:mt-10" imageClassName="border border-line" /></div>
            </section>

            <div className="wrap divide-y divide-line py-6 md:py-12">
                {product.groups.map((group) => (
                    <section key={group.title} className="grid gap-x-12 gap-y-7 py-10 md:py-14 lg:grid-cols-[1fr_2fr]">
                        <h2 className="title-lg text-[clamp(1.75rem,3vw,2.5rem)]">{group.title}</h2>
                        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                            {group.items.map(({ title, text }) => (
                                <div key={title}>
                                    <dt className="text-lg font-semibold">{title}</dt>
                                    <dd className="mt-1.5 max-w-prose text-ink-soft">{text}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                ))}
            </div>

            {report && (
                <section className="wrap pb-16 md:pb-24">
                    <h2 className="title-lg">{report.title}</h2>
                    <p className="lede mt-5 max-w-2xl text-ink-soft">{report.text}</p>
                    <div data-reveal="rise"><Screen name={report.name} className="mt-8 md:mt-10" imageClassName="border border-line" /></div>
                </section>
            )}

            <section className={`tone-fill tone-${product.tone}`}>
                <div className="wrap py-16 md:py-24">
                    <h2 className="title-lg">Getting started</h2>
                    <ol data-reveal="lines" className={`mt-10 grid gap-8 sm:grid-cols-2 ${product.steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                        {product.steps.map(({ title, text }, index) => (
                            <li key={title} className="step-line pt-5">
                                <h3 className="text-lg font-semibold">{index + 1}. {title}</h3>
                                <p className="mt-1.5 text-(--on-tone-soft)">{text}</p>
                            </li>
                        ))}
                    </ol>
                    <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <SmartLink href={product.primary.href} className="btn btn-white">{product.primary.label}</SmartLink>
                        {product.docs && <SmartLink href={product.docs.href} className="link tap">{product.docs.label}</SmartLink>}
                    </div>
                </div>
            </section>

            <section className="wrap grid gap-x-12 gap-y-8 py-16 md:py-24 lg:grid-cols-[1fr_2fr]">
                <h2 className="title-lg">Questions</h2>
                <div className="divide-y divide-line border-y border-line">
                    {product.questions.map(({ question, answer }) => (
                        <details key={question} className="faq group">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                                {question}
                                <svg viewBox="0 0 16 16" aria-hidden="true" className="w-4 shrink-0 transition-transform group-open:rotate-45">
                                    <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            </summary>
                            <p className="max-w-prose pb-6 text-ink-soft">{answer}</p>
                        </details>
                    ))}
                </div>
            </section>

            <section aria-label="Other products" className="grid gap-3 pb-3 md:grid-cols-2">
                {others.map((other, index) => (
                    <Link key={other.slug} href={`/products/${other.slug}`} className={`tone-fill tone-${other.tone} group block px-[clamp(1.25rem,4vw,3rem)] py-10 focus-visible:-outline-offset-8 ${index === 0 ? "md:pl-[max(clamp(1.25rem,4vw,3rem),calc((100vw-80rem)/2+3rem))]" : ""}`}>
                        <span className="flex items-center gap-4">
                            <ProductMark slug={other.slug} />
                            <span>
                                <span className="title-md block group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{other.name} <Status>{other.status}</Status></span>
                                <span className="text-(--on-tone-soft)">{other.summary}</span>
                            </span>
                        </span>
                    </Link>
                ))}
            </section>

            <ContactBand topic={slug} action={product.primary} title={product.closing.title} text={product.closing.text} />
        </Layout>
    );
}
