/** Brand marks. The Apharcad mark is redrawn from public/images/logo.jpg. */

export function ApharcadMark({ inverse = false, ...props }) {
    return (
        <svg viewBox="169 186 328 274" aria-hidden="true" {...props}>
            <path
                fill={inverse ? "#fff" : "#4a0078"}
                d="M326 190h167l-30 49h-57l-83 217h-52l84-217h-10z"
            />
            <path fill="#ffb60a" d="M276 190l25 68-74 195h-54z" />
            <path fill="#ffda28" d="M276 190h51l103 264h-55z" />
            <path
                fill="#f0055f"
                d="M247 267c-32 12-37 48-15 74 30 34 98 47 136 43 37-4 50-34 44-59-4-15-12-27-24-36 12 16 17 36 10 51-8 18-33 24-63 22-45-4-90-27-107-52-8-15 0-32 19-43z"
            />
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
    "bulk-sms": TeleconicMark,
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
