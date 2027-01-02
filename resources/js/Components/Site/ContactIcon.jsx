const drawings = {
    phone: <path d="M8.200 4.500l2.200 4.700-2.300 2a13 13 0 0 0 5 5l2-2.400 4.700 2.300v2.700a1.700 1.700 0 0 1-1.900 1.700A15.500 15.500 0 0 1 3.900 6.400 1.700 1.700 0 0 1 5.600 4.500z" />,
    whatsapp: (
        <>
            <path d="M4 20l1.200-4.200A8.300 8.300 0 1 1 8.400 19z" />
            <path d="M9.300 8.600c-.5 2.900 2.900 6.500 5.900 6l.7-1.500-2-1.200-1 .9a5 5 0 0 1-1.900-1.900l.9-1-1.100-2z" fill="currentColor" stroke="none" />
        </>
    ),
    email: (
        <>
            <rect x="3.500" y="5.500" width="17" height="13" rx="2" />
            <path d="M4.500 7.500l7.500 5.500 7.500-5.500" />
        </>
    ),
    place: (
        <>
            <path d="M12 20.500c4.200-4.500 6.300-7.800 6.300-10.500a6.300 6.300 0 1 0-12.600 0c0 2.700 2.100 6 6.300 10.500z" />
            <circle cx="12" cy="10" r="2.200" />
        </>
    ),
};

/** Line drawings for the ways to reach us. Decorative: the words sit beside them. */
export default function ContactIcon({ name, className = "size-6" }) {
    return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>{drawings[name]}</svg>;
}
