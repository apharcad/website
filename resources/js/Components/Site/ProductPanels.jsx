import { Link } from "@inertiajs/react";
import { ProductMark } from "@/Components/Site/Marks";
import Photo from "@/Components/Site/Photo";
import { Status } from "@/Components/Site/Work";
import { home, productPhotos } from "@/data/home";
import { products } from "@/data/products";

function Panel({ product, wide }) {
    const { slug, name, tone, status, tabText, points } = product;
    const { image, alt } = productPhotos[slug];

    return (
        <article data-reveal="rise" className={`product-panel tone-fill tone-${tone} ${wide ? "product-panel-wide lg:col-span-2" : ""}`}>
            <div className="product-photo">
                <Photo name={image} alt={alt} sizes={wide ? "(min-width: 64rem) 50rem, 100vw" : "(min-width: 64rem) 37rem, 100vw"} className="size-full object-cover" />
            </div>
            <div className="product-text">
                <h3 className="flex flex-wrap items-center gap-3 text-lg font-semibold"><ProductMark slug={slug} /> {name} <Status>{status}</Status></h3>
                <p className={`mt-5 text-balance ${wide ? "title-lg" : "title-lg text-[clamp(1.75rem,3vw,2.5rem)]"}`}>{product.headline}</p>
                <p className="lede mt-3 text-(--on-tone-soft)">{tabText}</p>
                {wide && <ul className="mt-6 divide-y divide-current/25 border-y border-current/25 text-lg">{points.map((point) => <li key={point} className="py-2.5">{point}</li>)}</ul>}
                <Link href={`/products/${slug}`} className="btn btn-white mt-7">Explore {name}</Link>
            </div>
        </article>
    );
}

/** The three products Apharcad runs, each in its own colour. */
export default function ProductPanels() {
    return (
        <section id="products" className="wrap py-16 md:py-28">
            <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-[1.2fr_1fr]">
                <h2 className="title-lg">{home.work.title}</h2>
                <p className="lede text-ink-soft">{home.work.text}</p>
            </div>
            <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-2">
                {products.map((product, index) => <Panel key={product.slug} product={product} wide={index === 0} />)}
            </div>
        </section>
    );
}
