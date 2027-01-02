import { Head, Link } from "@inertiajs/react";
import Layout from "@/Components/Site/Layout";

const messages = {
    403: ["You can't open this page", "Your account doesn't have access to it."],
    404: ["We can't find that page", "It may have moved, or the address may be mistyped."],
    500: ["Something went wrong", "The problem is on our side. Try again in a few minutes."],
    503: ["We'll be back shortly", "The website is being updated. Try again in a few minutes."],
};

export default function ErrorPage({ status }) {
    const [title, text] = messages[status] ?? messages[500];

    return (
        <Layout>
            <Head title={title} />
            <div className="wrap py-20 md:py-32">
                <h1 className="title-xl max-w-3xl">{title}</h1>
                <p className="lede mt-6 text-ink-soft">{text}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link href="/" className="btn btn-primary">Go to the home page</Link>
                    <Link href="/services" className="link tap">Services</Link>
                    <Link href="/#products" className="link tap">Products</Link>
                    <Link href="/contact" className="link tap">Contact us</Link>
                </div>
            </div>
        </Layout>
    );
}
