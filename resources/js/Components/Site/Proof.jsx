import { Link } from "@inertiajs/react";
import { Screen } from "@/Components/Site/Work";

const heading = "title-lg text-[clamp(1.75rem,3.4vw,2.75rem)]";

function ProductLink({ href, children }) {
    return <Link href={href} className="link tap mt-4">{children}</Link>;
}

function Development() {
    return (
        <div className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-[1fr_1.5fr]">
            <div>
                <h2 className={heading}>One we built: Teleconic</h2>
                <p className="lede mt-4 text-ink-soft">Each business gets a website in its own name. Behind it, one system keeps the catalogue, wallets, orders and payouts, and an API lets other software place orders.</p>
                <p className="lede mt-4 text-ink-soft">An online shop, a booking system or a staff portal needs many of the same parts.</p>
                <ProductLink href="/products/teleconic">See Teleconic</ProductLink>
            </div>
            <Screen name="teleconic" sizes="(min-width: 64rem) 44rem, 92vw" />
        </div>
    );
}

function Design() {
    return (
        <div className="grid items-center gap-x-16 gap-y-9 md:grid-cols-[20rem_1fr] lg:grid-cols-[24rem_1fr]">
            <Screen name="checkout" className="mx-auto w-full max-w-88" imageClassName="border border-line" />
            <div>
                <h2 className={heading}>One we designed: a checkout for a busy till</h2>
                <dl className="mt-8 grid gap-7">
                    {[
                        ["The total comes first", "It's the largest figure in the summary, so the cashier can read it out at a glance."],
                        ["Payment is one tap", "Cash, MoMo and card are all visible, so there's no list to open while someone waits."],
                        ["The change is worked out", "Type in the cash received and the change shows just above the button."],
                        ["Only one button is blue", "Completing the sale is the main action. Printing and clearing stay quieter."],
                    ].map(([title, text]) => (
                        <div key={title}>
                            <dt className="text-lg font-semibold">{title}</dt>
                            <dd className="mt-1 max-w-prose text-ink-soft">{text}</dd>
                        </div>
                    ))}
                </dl>
                <ProductLink href="/products/omni-zed">See Omni-Zed</ProductLink>
            </div>
        </div>
    );
}

function Cloud() {
    return (
        <>
            <h2 className={`${heading} max-w-3xl`}>How we release Teleconic Bulk SMS</h2>
            <p className="lede mt-4 max-w-2xl text-ink-soft">People schedule messages at all hours, so an update mustn't lose one. This is the procedure we wrote for it.</p>
            <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    ["Back up", "Copy the database and record which version is running."],
                    ["Pause", "Hold new sending briefly and let messages in progress finish."],
                    ["Update and check", "Install the new version, then confirm it's healthy before reopening."],
                    ["Or go back", "If a step fails, restore the previous version and check that instead."],
                ].map(([title, text], index) => (
                    <li key={title} className="rounded-lg bg-white p-6">
                        <h3 className="title-md">{index + 1}. {title}</h3>
                        <p className="mt-2 text-ink-soft">{text}</p>
                    </li>
                ))}
            </ol>
            <ProductLink href="/products/bulk-sms">See Teleconic Bulk SMS</ProductLink>
        </>
    );
}

function Security() {
    return (
        <div className="grid gap-x-14 gap-y-9 lg:grid-cols-[1fr_1.6fr]">
            <div>
                <h2 className={heading}>What we do in our own products</h2>
                <p className="lede mt-4 text-ink-soft">Our products hold wallets, sales and customer lists. These are some of the protections we built into them.</p>
            </div>
            <table className="w-full text-left">
                <thead className="text-sm text-ink-soft">
                    <tr><th scope="col" className="pb-3 font-normal">The risk</th><th scope="col" className="pb-3 pl-5 font-normal">What we built</th></tr>
                </thead>
                <tbody className="divide-y divide-ink/15 border-y border-ink/15 align-top">
                    {[
                        ["A stolen password", "Two-step sign-in", "Teleconic Bulk SMS"],
                        ["A leaked API key", "Keys limited to the actions they need", "Teleconic Bulk SMS"],
                        ["Money sent to the wrong account", "Withdrawals only to a confirmed payout account", "Teleconic"],
                        ["Staff seeing or changing too much", "Permissions for each person at each branch", "Omni-Zed"],
                    ].map(([risk, answer, product]) => (
                        <tr key={risk}>
                            <th scope="row" className="w-2/5 py-4 font-semibold">{risk}</th>
                            <td className="py-4 pl-5">{answer}<span className="block text-sm text-ink-soft">{product}</span></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function Marketing() {
    return (
        <div className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-[1fr_1.4fr]">
            <div>
                <h2 className={heading}>A report you can act on</h2>
                <p className="lede mt-4 text-ink-soft">Clicks and likes don't tell you much. We report what each enquiry cost and suggest where next month's money should go.</p>
            </div>
            <figure>
                <div className="rounded-xl bg-white p-5 sm:p-8">
                    <table className="w-full text-right tabular-nums">
                        <thead className="text-sm text-ink-soft">
                            <tr>
                                <th scope="col" className="pb-3 text-left align-bottom font-normal">Source</th>
                                <th scope="col" className="pb-3 pl-3 align-bottom font-normal">Spent (GHS)</th>
                                <th scope="col" className="pb-3 pl-3 align-bottom font-normal">Enquiries</th>
                                <th scope="col" className="pb-3 pl-3 align-bottom font-normal">Cost each (GHS)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-line border-y border-line">
                            {[["Search ads", 600, 24], ["Social ads", 600, 10]].map(([source, spent, enquiries]) => (
                                <tr key={source}>
                                    <th scope="row" className="py-4 text-left font-semibold">{source}</th>
                                    <td>{spent}</td>
                                    <td>{enquiries}</td>
                                    <td className="font-display text-xl font-extrabold">{spent / enquiries}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p className="mt-5"><strong>Next month:</strong> move part of the social budget to search, then compare again.</p>
                </div>
                <figcaption className="mt-3 text-sm text-ink-soft">An example with made-up figures.</figcaption>
            </figure>
        </div>
    );
}

const proofs = { development: Development, design: Design, cloud: Cloud, security: Security, marketing: Marketing };

/** Something to look at on each service page, from our own work where we have it. */
export default function Proof({ service }) {
    const Body = proofs[service];

    return (
        <section className="bg-lilac">
            <div data-reveal="rise" className="wrap py-14 md:py-24"><Body /></div>
        </section>
    );
}
