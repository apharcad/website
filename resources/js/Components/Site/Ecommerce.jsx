import { Link } from "@inertiajs/react";
import Photo from "@/Components/Site/Photo";
import { ecommerce } from "@/data/products";

/** Teleconic ecommerce, announced ahead of its launch. */
export default function Ecommerce() {
    return (
        <section id="ecommerce" className="edge-photo bg-lilac">
            <div data-reveal="wipe" className="edge-photo-image">
                <Photo name="store-packing" alt="Two shop owners pack orders beside a MacBook showing an example online store with bags, shirts, sandals and cushions." sizes="(min-width: 64rem) 56vw, 100vw" className="size-full object-cover" />
            </div>
            <div className="wrap">
                <div className="py-12 lg:w-[38%] lg:py-28">
                    <h2 className="title-lg">{ecommerce.title}</h2>
                    <p className="lede mt-5 text-ink-soft">{ecommerce.text}</p>
                    <ul className="mt-6 divide-y divide-ink/15 border-y border-ink/15 text-lg font-semibold">
                        {ecommerce.points.map((point) => <li key={point} className="py-3">{point}</li>)}
                    </ul>
                    <Link href="/contact?about=teleconic-ecommerce" className="btn btn-primary mt-7">{ecommerce.button}</Link>
                    <p className="mt-6 text-sm text-ink-soft">The photo shows an example store.</p>
                </div>
            </div>
        </section>
    );
}
