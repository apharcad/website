import { Link } from "@inertiajs/react";
import Photo from "@/Components/Site/Photo";
import ServiceIcon from "@/Components/Site/ServiceIcon";
import { home, serviceTiles } from "@/data/home";
import { serviceBySlug } from "@/data/services";

/** Every service with a picture: two large, then three smaller. */
export default function ServiceTiles() {
    return (
        <section id="services" className="wrap py-16 md:py-28">
            <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1.2fr_1fr]">
                <h2 className="title-lg max-w-[11em]">{home.services.title}</h2>
                <div>
                    <p className="lede text-ink-soft">{home.services.text}</p>
                    <Link href="/services" className="link tap mt-2">See all our services</Link>
                </div>
            </div>
            <ul data-reveal="each" className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-12 lg:gap-y-14">
                {serviceTiles.map(({ slug, image, text, alt }, index) => (
                    <li key={slug} className={["sm:col-span-2 lg:col-span-7", "lg:col-span-5"][index] ?? "lg:col-span-4"}>
                        <Link href={`/services/${slug}`} className="group block rounded-xl">
                            <span className={`block overflow-hidden rounded-xl bg-lilac ${index < 2 ? "aspect-3/2 lg:aspect-auto lg:h-[27rem]" : "aspect-3/2"}`}>
                                <Photo name={image} alt={alt} sizes={index === 0 ? "(min-width: 64rem) 43rem, 92vw" : "(min-width: 64rem) 30rem, (min-width: 40rem) 46vw, 92vw"} className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
                            </span>
                            <span className="mt-5 flex items-start gap-4">
                                <ServiceIcon name={slug} />
                                <span>
                                    <span className="title-md block decoration-2 underline-offset-4 group-hover:underline">{serviceBySlug[slug].title}</span>
                                    <span className="mt-1.5 block max-w-md text-lg text-pretty text-ink-soft">{text}</span>
                                </span>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
