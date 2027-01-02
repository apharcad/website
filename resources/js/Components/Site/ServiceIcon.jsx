/** Small illustrations for the services, in the logo's colours. Decorative: the name always sits beside them. */
const purple = "#4a0082";
const pink = "#d60f58";
const yellow = "#ffc928";
const lilac = "#dcc9ee";
const ink = "#1c0633";

const drawings = {
    // A website in a browser window, with an app on a phone in front.
    development: (
        <>
            <rect x="2" y="6" width="38" height="31" rx="5" fill={purple} />
            <circle cx="8" cy="12" r="1.8" fill={yellow} />
            <circle cx="13.5" cy="12" r="1.8" fill="#fff" />
            <rect x="6" y="17" width="30" height="16" rx="2" fill="#fff" />
            <path d="M13.500 21l-4 4 4 4M21.500 21l4 4-4 4M19 20.500l-3 9" fill="none" stroke={pink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="29.500" y="18" width="16.500" height="27" rx="4.500" fill={yellow} stroke="#fff" strokeWidth="2.500" />
            <path d="M34.500 25h6.500M34.500 29.500h4" stroke={ink} strokeWidth="2.200" strokeLinecap="round" />
            <path d="M36 39.500h3.500" stroke={ink} strokeWidth="1.800" strokeLinecap="round" />
        </>
    ),
    // A page layout being drawn with a pencil.
    design: (
        <>
            <rect x="3" y="4" width="34" height="38" rx="5" fill={lilac} />
            <rect x="8" y="9" width="24" height="10" rx="2" fill={purple} />
            <rect x="8" y="23" width="10" height="14" rx="2" fill={pink} />
            <path d="M22.500 25h8M22.500 30h5" stroke={purple} strokeWidth="2.600" strokeLinecap="round" />
            <g transform="translate(24 45) rotate(38)" stroke="#fff" strokeWidth="2.500" strokeLinejoin="round" paintOrder="stroke">
                <path d="M-4-8h8v-19h-8z" fill={yellow} />
                <path d="M-4-27h8v-3a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2z" fill={pink} />
                <path d="M0 0l-4-8h8z" fill={ink} />
            </g>
        </>
    ),
    // A release going up to the cloud from the servers below.
    cloud: (
        <>
            <path d="M13 27a8.800 8.800 0 0 1-.8-17.500A12 12 0 0 1 35 9.500 8.900 8.900 0 0 1 35.500 27z" fill={purple} />
            <path d="M24 23V12M19.300 16.300L24 11.600l4.700 4.700" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="8" y="30" width="32" height="7" rx="2.200" fill={pink} />
            <rect x="8" y="39" width="32" height="7" rx="2.200" fill={yellow} />
            <circle cx="13" cy="33.500" r="1.500" fill="#fff" />
            <circle cx="13" cy="42.500" r="1.500" fill={ink} />
            <path d="M29 33.500h6" stroke="#fff" strokeWidth="1.800" strokeLinecap="round" />
            <path d="M29 42.500h6" stroke={ink} strokeWidth="1.800" strokeLinecap="round" />
        </>
    ),
    // A padlock on a shield.
    security: (
        <>
            <path d="M24 2l18 6.500V22c0 11.500-7.300 19.800-18 24C13.300 41.800 6 33.500 6 22V8.500z" fill={purple} />
            <path d="M24 2l18 6.500V22c0 11.500-7.300 19.800-18 24z" fill="#6a1cab" />
            <path d="M18.800 21v-4.200a5.200 5.200 0 0 1 10.400 0V21" fill="none" stroke="#fff" strokeWidth="3" />
            <rect x="14.500" y="20" width="19" height="14.500" rx="3" fill={yellow} />
            <circle cx="24" cy="26" r="2.200" fill={ink} />
            <path d="M24 26.500v3.700" stroke={ink} strokeWidth="2.200" strokeLinecap="round" />
        </>
    ),
    // Search, and results that grow.
    marketing: (
        <>
            <path d="M33 33l10.500 10.500" stroke={pink} strokeWidth="6.500" strokeLinecap="round" />
            <circle cx="21" cy="21" r="16.500" fill="#fff" stroke={purple} strokeWidth="5" />
            <rect x="12" y="21.500" width="4.600" height="7" rx="1.200" fill={yellow} />
            <rect x="18.700" y="17" width="4.600" height="11.500" rx="1.200" fill={pink} />
            <rect x="25.400" y="12" width="4.600" height="16.500" rx="1.200" fill={purple} />
        </>
    ),
    all: (
        <>
            <rect x="4" y="4" width="18" height="18" rx="4.500" fill={purple} />
            <rect x="26" y="4" width="18" height="18" rx="4.500" fill={pink} />
            <rect x="4" y="26" width="18" height="18" rx="4.500" fill={yellow} />
            <rect x="26" y="26" width="18" height="18" rx="4.500" fill={lilac} />
            <path d="M31 35h8M35.500 31.300l3.700 3.700-3.700 3.700" fill="none" stroke={purple} strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />
        </>
    ),
};

/** `tile` sets the icon on white, like ProductMark, for use on a coloured section. */
export default function ServiceIcon({ name, tile = false, className = tile ? "size-14" : "size-11" }) {
    const icon = <svg viewBox="0 0 48 48" aria-hidden="true" className={`service-icon shrink-0 ${tile ? "size-[68%]" : className}`}>{drawings[name]}</svg>;

    return tile ? <span className={`inline-grid shrink-0 place-items-center rounded-lg bg-white ${className}`}>{icon}</span> : icon;
}
