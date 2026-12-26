/** The Apharcad mark: a small a with a c cut out of it, and a dot in the middle. `inverse` is for purple and dark backgrounds. */
export function ApharcadMark({ inverse = false, letter = inverse ? "#ffda44" : "#4a0082", dot = "#f7186a", ...props }) {
    return (
        <svg viewBox="-46 -46 92 92" aria-hidden="true" {...props}>
            <path
                fill={letter}
                fillRule="evenodd"
                d="M46 46H0A46 46 0 1 1 46 0ZM24.428-19.086A31 31 0 1 0 24.428 19.086L13.002 10.158A16.5 16.5 0 1 1 13.002-10.158Z"
            />
            <circle r="16.6" fill={dot} />
        </svg>
    );
}

export function TeleconicMark(props) {
    return (
        <svg viewBox="0 0 457 480" aria-hidden="true" {...props}>
            <rect x="127" y="150" width="329" height="311" rx="60" fill="#002A7B" />
            <g fill="#fff">
                <rect x="281.7" y="347.5" width="107.9" height="45.5" rx="20" />
                <rect x="281.7" y="261.2" width="107.9" height="45.5" rx="20" />
                <rect x="193" y="304.3" width="107.9" height="45.5" rx="20" />
                <rect x="193" y="218" width="107.9" height="45.5" rx="20" />
            </g>
            <g fill="#1ec0ff">
                <rect x="281.7" y="304.3" width="107.9" height="45.5" rx="20" />
                <rect x="193" y="347.5" width="107.9" height="45.5" rx="20" />
                <rect x="193" y="261.2" width="107.9" height="45.5" rx="20" />
                <path d="M7.9 479l92.5-91s-4.5-142 .5-191.500C106 147 147 123 170 123h234.400V47c0-29-30-47-44.400-47H40.400C8.800 4.800 1.400 34.500.4 49c-1 14.500 0 397.500 0 397.500v30c0 4.400 5 3.500 7.500 2.500z" />
            </g>
        </svg>
    );
}

/** Same shapes as the Bulk SMS app's own logo: three messages, the last one a speech bubble. */
export function BulkSmsMark(props) {
    return (
        <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
            <path fill="#4a0078" d="M44 3H84a12 12 0 0 1 0 24H44a12 12 0 0 1 0-24z" />
            <path fill="#f0055f" d="M16 33H72a12 12 0 0 1 0 24H16a12 12 0 0 1 0-24z" />
            <path fill="#ffb60a" d="M32 63H60a12 12 0 0 1 0 24H45L19 98.5l5.5-14.1A12 12 0 0 1 32 63z" />
        </svg>
    );
}

export function OmniZedMark(props) {
    return (
        <svg viewBox="0 0 128 128" aria-hidden="true" {...props}>
            <rect width="128" height="128" rx="28" fill="#2867de" />
            <g fill="none" stroke="#fff" strokeWidth="9">
                <circle cx="64" cy="64" r="41" />
                <path
                    d="M48 45h33L47 83h34"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
        </svg>
    );
}

const marks = {
    teleconic: TeleconicMark,
    "bulk-sms": BulkSmsMark,
    "omni-zed": OmniZedMark,
};

/** A product's own mark on a white tile, so it stays legible on any colour. */
export function ProductMark({ slug, className = "size-12" }) {
    const Mark = marks[slug];

    return (
        <span
            className={`inline-grid shrink-0 place-items-center rounded-lg bg-white ${className}`}
        >
            <Mark className="size-[68%]" />
        </span>
    );
}
