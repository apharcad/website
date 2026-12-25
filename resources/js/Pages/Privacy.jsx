import { usePage } from "@inertiajs/react";
import Layout from "@/Components/Site/Layout";

export default function Privacy() {
    const { contact } = usePage().props;
    const email = <a className="link" href={`mailto:${contact.email}`}>{contact.email}</a>;

    return (
        <Layout>
            <article className="wrap py-12 md:py-20">
                <h1 className="title-xl">Privacy</h1>
                <div className="lede mt-10 grid max-w-2xl gap-10 text-ink-soft [&_h2]:mb-2 [&_h2]:text-ink">
                    <p>This page covers the Apharcad Technologies website. Teleconic, Teleconic Bulk SMS and Omni-Zed are separate services that handle their own account data.</p>
                    <section>
                        <h2 className="title-md">What we collect</h2>
                        <p>When you use the contact form we store your name, your message, the topic you chose, how you'd like us to reply and the phone number or email address you give us.</p>
                    </section>
                    <section>
                        <h2 className="title-md">How we use it</h2>
                        <p>We use these details to answer you and follow up on your enquiry.</p>
                    </section>
                    <section>
                        <h2 className="title-md">Cookies</h2>
                        <p>The site sets cookies that keep your visit working and protect the contact form from misuse. It has no advertising or analytics cookies.</p>
                    </section>
                    <section>
                        <h2 className="title-md">Your choices</h2>
                        <p>Write to {email} to see, correct or delete the details you sent us.</p>
                    </section>
                </div>
            </article>
        </Layout>
    );
}
