import { Link } from "@inertiajs/react";
import ContactBand from "@/Components/Site/ContactBand";
import Layout from "@/Components/Site/Layout";
import Photo from "@/Components/Site/Photo";
import Process from "@/Components/Site/Process";
import ServiceIcon from "@/Components/Site/ServiceIcon";
import { agreements, areas, serviceBySlug } from "@/data/services";

export default function Services() {
    return (
        <Layout>
            <section className="wrap grid items-center gap-x-14 gap-y-9 pt-10 pb-14 md:pt-16 md:pb-20 lg:grid-cols-[1fr_1.15fr]">
                <div>
                    <h1 className="title-xl lg:text-[clamp(3.25rem,5vw,4.5rem)]">Websites, apps and the systems behind them</h1>
                    <p className="lede mt-6 max-w-xl text-ink-soft">We design and build them, host and protect them, and help customers find them. Take one service or hand us the whole project, including a system you already have.</p>
                    <Link href="/contact?about=project" className="btn btn-primary mt-7">Discuss your project</Link>
                    <ul className="mt-5 flex flex-wrap gap-x-6">
                        {areas.map((area) => <li key={area.id}><a href={`#${area.id}`} className="link tap">{area.title}</a></li>)}
                    </ul>
                </div>
                <Photo name="company-planning" alt="Three people at a table look at a business dashboard on a monitor while one takes notes." eager sizes="(min-width: 64rem) 44rem, 92vw" className="h-auto w-full rounded-xl" />
            </section>
            {areas.map((area) => (
                <section key={area.id} id={area.id} className={`tone-fill tone-${area.tone} mb-3`}>
                    <div className="wrap grid gap-x-12 gap-y-8 py-12 md:py-20 lg:grid-cols-[1fr_1.6fr]">
                        <h2 className="title-lg">{area.title}</h2>
                        <div data-reveal="each" className="grid gap-12">
                            {area.services.map((slug) => {
                                const service = serviceBySlug[slug];

                                return (
                                    <div key={slug}>
                                        <h3 className="title-md flex items-center gap-4"><ServiceIcon name={slug} tile /> {service.title}</h3>
                                        <p className="lede mt-4 max-w-2xl text-(--on-tone-soft)">{service.text}</p>
                                        <ul className="mt-4 grid gap-x-8 gap-y-1.5 font-semibold sm:grid-cols-2">
                                            {service.includes.map(([item]) => <li key={item}>{item}</li>)}
                                        </ul>
                                        <Link href={`/services/${slug}`} className="link tap mt-3">More about {service.title}</Link>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            ))}
            <Process />
            <section className="wrap grid gap-x-12 gap-y-8 py-16 md:py-24 lg:grid-cols-[1fr_2fr]">
                <h2 className="title-lg text-[clamp(1.75rem,3vw,2.5rem)]">Ask us to put these in writing</h2>
                <dl className="grid gap-7 sm:grid-cols-3">
                    {agreements.map(([title, text]) => (
                        <div key={title}>
                            <dt className="text-lg font-semibold">{title}</dt>
                            <dd className="mt-1.5 text-ink-soft">{text}</dd>
                        </div>
                    ))}
                </dl>
            </section>
            <ContactBand topic="project" title="Describe your project" text="Tell us the problem you want solved, who will use it and when you need it." />
        </Layout>
    );
}
