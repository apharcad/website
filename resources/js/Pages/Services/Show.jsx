import { Link } from "@inertiajs/react";
import ContactBand from "@/Components/Site/ContactBand";
import Layout from "@/Components/Site/Layout";
import Photo from "@/Components/Site/Photo";
import Proof from "@/Components/Site/Proof";
import ServiceIcon from "@/Components/Site/ServiceIcon";
import { serviceTiles } from "@/data/home";
import { areas, serviceBySlug, services } from "@/data/services";

const heading = "title-lg text-[clamp(1.75rem,3vw,2.5rem)]";

export default function ServiceShow({ slug }) {
    const service = serviceBySlug[slug];
    const photo = serviceTiles.find((tile) => tile.slug === slug);
    const { tone } = areas.find((area) => area.services.includes(slug));

    return (
        <Layout>
            <section className={`hero-slide tone-fill tone-${tone}`} data-active="true">
                <div className="hero-photo" style={{ "--photo-x": service.focus }}>
                    <Photo name={photo.image} alt={photo.alt} eager sizes="(min-width: 64rem) 62vw, 100vw" className={`size-full object-cover ${service.mirror ? "mirror" : ""}`} />
                </div>
                <div className="hero-text wrap">
                    <div className="lg:max-w-[33rem] xl:max-w-[36rem]">
                        <p className="mb-5 flex items-center gap-3 text-lg font-semibold"><ServiceIcon name={slug} tile className="size-12" /> {service.title}</p>
                        <h1 className="title-xl text-[clamp(2.25rem,3.7vw,3.25rem)] lg:max-w-[9em]">{service.headline}</h1>
                        <p className="lede mt-5 max-w-lg text-(--on-tone-soft) lg:max-w-[23rem] xl:max-w-[25rem]">{service.text}</p>
                        <Link href={`/contact?about=${slug}`} className="btn btn-white mt-7">{service.button}</Link>
                    </div>
                </div>
            </section>

            <section className="wrap py-14 md:py-24">
                <p className="title-md max-w-4xl leading-snug font-semibold text-pretty">{service.intro}</p>
                <div className="mt-10 grid gap-x-14 gap-y-10 md:mt-14 lg:grid-cols-2">
                    {[["When to call us", service.needs, "border-yellow-brand"], ["What you end up with", service.receive, "border-pink-deep"]].map(([title, items, border]) => (
                        <div key={title}>
                            <h2 className={heading}>{title}</h2>
                            <ul data-reveal="each" className="mt-6 grid gap-4 text-lg">
                                {items.map((item) => <li key={item} className={`border-l-4 pl-4 ${border}`}>{item}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <Proof service={slug} />

            <div className="wrap divide-y divide-line py-4 md:py-10">
                <section className="grid gap-x-12 gap-y-7 py-10 md:py-14 lg:grid-cols-[1fr_2fr]">
                    <h2 className={heading}>What we do</h2>
                    <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                        {service.includes.map(([title, text]) => (
                            <div key={title}>
                                <dt className="text-lg font-semibold">{title}</dt>
                                <dd className="mt-1.5 max-w-prose text-ink-soft">{text}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
                <section className="grid gap-x-12 gap-y-6 py-10 md:py-14 lg:grid-cols-[1fr_2fr]">
                    <h2 className={heading}>What affects the price</h2>
                    <ul className="grid list-disc gap-3 pl-5 text-lg marker:text-pink-deep">
                        {service.cost.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                </section>
                <section className="grid gap-x-12 gap-y-6 py-10 md:py-14 lg:grid-cols-[1fr_2fr]">
                    <h2 className={heading}>Other services</h2>
                    <ul className="divide-y divide-line border-y border-line">
                        {services.filter((other) => other.slug !== slug).map((other) => (
                            <li key={other.slug}>
                                <Link href={`/services/${other.slug}`} className="title-md flex items-center gap-5 py-4 hover:text-purple-brand hover:underline hover:decoration-2 hover:underline-offset-4"><ServiceIcon name={other.slug} /> {other.title}</Link>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            <ContactBand topic={slug} button={service.button} title={service.closing.title} text={service.closing.text} />
        </Layout>
    );
}
