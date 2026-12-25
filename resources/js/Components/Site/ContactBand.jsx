import { Link, usePage } from "@inertiajs/react";
import { telHref, whatsappHref } from "@/Components/Site/Layout";
import SmartLink from "@/Components/Site/SmartLink";

/** The last step on a page. `action` replaces the message button when there's something better to do than write to us. */
export default function ContactBand({ title, text, topic, button = "Send us a message", action }) {
    const { contact } = usePage().props;
    const message = `/contact?about=${topic}`;
    const main = action ?? { label: button, href: message };

    return (
        <section className="tone-purple tone-fill">
            <div className="wrap grid items-end gap-x-12 gap-y-8 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr]">
                <div>
                    <h2 className="title-lg">{title}</h2>
                    <p className="lede mt-4 max-w-xl text-(--on-tone-soft)">{text}</p>
                </div>
                <div className="lg:justify-self-end">
                    <SmartLink href={main.href} className="btn btn-white w-full">{main.label}</SmartLink>
                    <div className="mt-3 flex flex-wrap gap-3">
                        <a href={telHref(contact.phone)} className="btn btn-quiet grow whitespace-nowrap">Call {contact.phone}</a>
                        {contact.whatsapp && <a href={whatsappHref(contact.whatsapp)} className="btn btn-quiet grow">WhatsApp</a>}
                    </div>
                    {main.href !== message && <Link href={message} className="link tap mt-1">Ask us a question first</Link>}
                </div>
            </div>
        </section>
    );
}
