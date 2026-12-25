import { Link, useForm, usePage } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import ContactIcon from "@/Components/Site/ContactIcon";
import Layout, { telHref, whatsappHref } from "@/Components/Site/Layout";
import { hintFor, nextSteps, replies } from "@/data/contact";
import { serviceBySlug } from "@/data/services";

const topicGroups = [
    ["Services", (topic) => topic === "project" || topic in serviceBySlug],
    ["Products", (topic) => topic !== "project" && topic !== "other" && !(topic in serviceBySlug)],
];

function Field({ name, label, form, hint, as: Control = "input", children, ...props }) {
    const error = form.errors[name];

    return (
        <div>
            <label htmlFor={name} className="mb-2 block font-semibold">
                {label}
            </label>
            {hint && <p id={`${name}-hint`} className="-mt-1 mb-2.5 text-ink-soft">{hint}</p>}
            <Control
                id={name}
                name={name}
                className="field"
                required
                value={form.data[name]}
                onChange={(event) => { form.setData(name, event.target.value); if (error) form.clearErrors(name); }}
                aria-invalid={error ? true : undefined}
                aria-describedby={[hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined}
                {...props}
            >
                {children}
            </Control>
            {error && <p id={`${name}-error`} className="mt-1.5 font-semibold text-[#b00f3f]">{error}</p>}
        </div>
    );
}

export default function Contact({ topics, topic }) {
    const { contact } = usePage().props;
    const form = useForm({ name: "", email: "", phone: "", reply_by: "call", topic, message: "", website: "" });
    // What was sent, for the confirmation. Null while the form is showing.
    const [sent, setSent] = useState(null);
    const [problem, setProblem] = useState("");
    const confirmation = useRef(null);

    useEffect(() => {
        if (sent) confirmation.current?.focus();
    }, [sent]);

    const submit = (event) => {
        event.preventDefault();
        setProblem("");

        form.post("/contact", {
            preserveScroll: true,
            onSuccess: () => { setSent(form.data); form.reset("message"); },
            onError: ({ limit, ...errors }) => {
                if (limit) setProblem(limit);
                // In the order they appear on the page.
                document.getElementById(["name", "topic", "phone", "email", "message"].find((name) => errors[name]))?.focus();
            },
            // Returning false keeps the form on screen instead of an error page.
            onHttpException: (response) => {
                // The session ran out while the page was open. Loading any page renews it, so trying again works.
                if (response.status === 419) fetch("/contact").catch(() => {});
                setProblem(
                    response.status === 429
                        ? `Your message wasn't sent, because we've had too many attempts from your connection. Try again in a minute, or call ${contact.phone}.`
                        : `Your message wasn't sent. Try again, or call ${contact.phone}.`,
                );
                return false;
            },
            onNetworkError: () => {
                setProblem("Your message wasn't sent. Check your connection and try again.");
                return false;
            },
        });
    };

    const ways = [
        ["phone", "Call", contact.phone, telHref(contact.phone)],
        contact.whatsapp && ["whatsapp", "WhatsApp", "Start a chat", whatsappHref(contact.whatsapp)],
        ["email", "Email", contact.email, `mailto:${contact.email}`],
    ].filter(Boolean);
    const choices = replies.filter(({ value }) => value !== "whatsapp" || contact.whatsapp);
    const { field } = replies.find(({ value }) => value === form.data.reply_by);
    const answer = sent && {
        call: `We'll call you on ${sent.phone}.`,
        whatsapp: `We'll message you on WhatsApp at ${sent.phone}.`,
        email: `We'll write to you at ${sent.email}.`,
    }[sent.reply_by];

    return (
        <Layout>
            <section className="contact-top relative">
                <div aria-hidden="true" className="contact-side bg-purple-brand" />
                <div className="wrap relative grid gap-x-16 gap-y-14 pb-14 md:pb-20 lg:grid-cols-[1fr_1.35fr] lg:py-16">
                    <div className="tone-purple pt-10 text-white lg:pt-6">
                        <h1 className="title-xl">Talk to us</h1>
                        <p className="lede mt-4 max-w-md text-(--on-tone-soft) lg:mt-6 lg:max-w-[22rem]">Tell us what your business needs, or ask about one of our products. Call, chat or use the form.</p>
                        <ul className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-2 lg:mt-10 lg:grid-cols-1 lg:gap-3">
                            {ways.map(([icon, label, text, href]) => (
                                <li key={icon}>
                                    <a href={href} className="group flex flex-col items-center gap-2 rounded-lg p-2 text-center max-sm:bg-white/10 max-sm:py-3 sm:-ml-2 sm:inline-flex sm:flex-row sm:gap-4 sm:pr-4 sm:text-left">
                                        <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-white text-purple-brand transition-colors group-hover:bg-yellow-brand group-hover:text-ink"><ContactIcon name={icon} /></span>
                                        <span>
                                            <span className="block text-sm sm:text-(--on-tone-soft) max-sm:font-semibold">{label}</span>
                                            <span className="block text-lg leading-tight font-semibold decoration-2 underline-offset-4 group-hover:underline max-sm:sr-only">{text}</span>
                                        </span>
                                    </a>
                                </li>
                            ))}
                            <li className="hidden items-center gap-4 py-2 pr-4 sm:flex">
                                <span className="grid size-12 shrink-0 place-items-center rounded-lg border-2 border-white/40"><ContactIcon name="place" /></span>
                                <span>
                                    <span className="block text-sm text-(--on-tone-soft)">Location</span>
                                    <span className="block text-lg leading-tight font-semibold">{contact.location}</span>
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="lg:pt-6">
                        {sent ? (
                            <div ref={confirmation} tabIndex={-1} role="status" className="arrive rounded-xl bg-lilac p-6 focus:outline-none sm:p-10">
                                <h2 className="title-lg">Message received</h2>
                                <p className="lede mt-4">Thank you, {sent.name}. {answer}</p>
                                <p className="mt-6 text-ink-soft">You wrote about {(topics[sent.topic] ?? "").replace(/^(A|Something) /, (word) => word.toLowerCase())}:</p>
                                <blockquote className="mt-2 max-h-60 overflow-y-auto border-l-4 border-yellow-brand pl-4 break-words whitespace-pre-line">{sent.message}</blockquote>
                                <button type="button" className="btn btn-quiet mt-8" onClick={() => setSent(null)}>Send another message</button>
                            </div>
                        ) : (
                            <form onSubmit={submit} noValidate className="grid gap-6">
                                <h2 className="title-md">Send a message</h2>
                                <div className="grid gap-6 sm:grid-cols-2">
                                    <Field form={form} name="name" label="Your name" autoComplete="name" maxLength={120} />
                                    <Field form={form} name="topic" label="What is it about?" as="select">
                                        <option value="" disabled>Choose one</option>
                                        {topicGroups.map(([group, belongs]) => (
                                            <optgroup key={group} label={group}>
                                                {Object.entries(topics).filter(([value]) => belongs(value)).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                                            </optgroup>
                                        ))}
                                        <option value="other">{topics.other}</option>
                                    </Field>
                                </div>
                                <Field form={form} name="message" label="Your message" hint={hintFor(form.data.topic)} as="textarea" rows={5} maxLength={5000} />
                                <fieldset>
                                    <legend className="mb-2.5 font-semibold">How should we reply?</legend>
                                    <div className={`grid gap-2 ${choices.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                                        {choices.map(({ value, label }) => (
                                            <label key={value} className="reply-choice">
                                                <input type="radio" name="reply_by" value={value} checked={form.data.reply_by === value} onChange={() => { form.setData("reply_by", value); form.clearErrors("phone", "email"); }} className="sr-only" />
                                                <ContactIcon name={value === "call" ? "phone" : value} className="size-5" />
                                                {label}
                                            </label>
                                        ))}
                                    </div>
                                </fieldset>
                                {field === "phone" ? (
                                    <Field key="phone" form={form} name="phone" label={form.data.reply_by === "whatsapp" ? "Your WhatsApp number" : "Your phone number"} type="tel" autoComplete="tel" maxLength={40} />
                                ) : (
                                    <Field key="email" form={form} name="email" label="Your email address" type="email" autoComplete="email" maxLength={190} />
                                )}
                                <div className="hidden" aria-hidden="true">
                                    <label htmlFor="website">Leave this empty</label>
                                    <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.data.website} onChange={(event) => form.setData("website", event.target.value)} />
                                </div>
                                {problem && <p role="alert" className="font-semibold text-[#b00f3f]">{problem}</p>}
                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                                    <button type="submit" disabled={form.processing} className="btn btn-primary disabled:opacity-70 max-sm:w-full">{form.processing ? "Sending…" : "Send message"}</button>
                                    <Link href="/privacy" className="link tap text-sm">How we use your details</Link>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            <section className="bg-lilac">
                <div className="wrap py-14 md:py-20">
                    <h2 className="title-lg text-[clamp(1.75rem,3vw,2.5rem)]">What happens next</h2>
                    <ol data-reveal="lines" className="mt-8 grid gap-8 md:grid-cols-3">
                        {nextSteps.map(([title, text], index) => (
                            <li key={title} className="step-line pt-5 [--line:var(--color-purple-brand)]">
                                <h3 className="text-lg font-semibold">{index + 1}. {title}</h3>
                                <p className="mt-1.5 text-ink-soft">{text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        </Layout>
    );
}
