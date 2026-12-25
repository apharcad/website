import { process } from "@/data/services";

export default function Process() {
    return (
        <section className="bg-lilac">
            <div className="wrap py-16 md:py-24">
                <h2 className="title-lg">How we work with you</h2>
                <ol data-reveal="lines" className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {process.map(([title, text], index) => (
                        <li key={title} className="step-line pt-5 [--line:var(--color-purple-brand)]">
                            <h3 className="text-lg font-semibold">{index + 1}. {title}</h3>
                            <p className="mt-1.5 text-ink-soft">{text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
