<?php

/*
| Public details for the Apharcad website. Contact details are used by every
| page, the contact email and the structured data in the page head.
*/

return [
    'contact' => [
        'email' => env('CONTACT_EMAIL', 'info@apharcad.com'),
        'phone' => '+233 207 729 714',
        // Digits only, with the country code. The link appears once this is set.
        'whatsapp' => env('CONTACT_WHATSAPP'),
        'location' => 'Ho, Ghana',
    ],

    'pages' => [
        'home' => [
            'title' => 'Apharcad Technologies | Websites, apps and IT services in Ghana',
            'description' => 'Apharcad Technologies designs, builds and looks after websites, apps and business systems from Ho, Ghana. Cloud, security and digital marketing too.',
        ],
        'services' => [
            'title' => 'Services | Apharcad Technologies',
            'description' => 'Web and app development, UI/UX design, cloud and DevOps, security, SEO and digital marketing for businesses in Ghana.',
        ],
        'about' => [
            'title' => 'About | Apharcad Technologies',
            'description' => 'Apharcad Technologies is a technology company in Ho, Ghana. We design, build and support systems for businesses, and run three products of our own.',
        ],
        'contact' => [
            'title' => 'Contact | Apharcad Technologies',
            'description' => 'Tell us about a project, ask for advice or find out more about one of our products.',
        ],
        'privacy' => [
            'title' => 'Privacy | Apharcad Technologies',
            'description' => 'What this website collects when you contact us, and what we do with it.',
        ],
    ],

    'services' => [
        'development' => [
            'title' => 'Web and app development | Apharcad Technologies',
            'description' => 'Websites, web apps, mobile apps and integrations for businesses in Ghana, including work on existing systems.',
        ],
        'design' => [
            'title' => 'UI/UX design | Apharcad Technologies',
            'description' => 'User research, prototypes and visual design for websites, apps and business systems.',
        ],
        'cloud' => [
            'title' => 'Cloud and DevOps | Apharcad Technologies',
            'description' => 'Cloud setup, automated releases, monitoring, maintenance and backups for the systems your business depends on.',
        ],
        'security' => [
            'title' => 'Security and risk | Apharcad Technologies',
            'description' => 'Security reviews, vulnerability testing, data protection and staff training for businesses.',
        ],
        'marketing' => [
            'title' => 'SEO and digital marketing | Apharcad Technologies',
            'description' => 'Search optimisation, social and search ads, content and reporting that help customers find your business.',
        ],
    ],

    'products' => [
        'teleconic' => [
            'title' => 'Teleconic | Run your own online business in Ghana',
            'description' => 'Run your own online business with Teleconic. Sell result checkers, vouchers, data, airtime and bulk SMS from a branded website with little capital.',
        ],
        'bulk-sms' => [
            'title' => 'Teleconic Bulk SMS | Business messaging in Ghana',
            'description' => 'Send bulk SMS in Ghana from your own sender name. Import contacts, schedule messages, preview before sending and check the delivery status of each one.',
        ],
        'omni-zed' => [
            'title' => 'Omni-Zed | Point of sale and stock control for shops',
            'description' => 'Omni-Zed is point of sale and shop management for shops and supermarkets, with a customer display, stock control and daily close. Request a demo.',
        ],
    ],

    // Topics offered by the contact form.
    'topics' => [
        'project' => 'A project, or more than one service',
        'development' => 'Web and app development',
        'design' => 'UI/UX design',
        'cloud' => 'Cloud and DevOps',
        'security' => 'Security and risk',
        'marketing' => 'SEO and digital marketing',
        'teleconic' => 'Teleconic',
        'teleconic-ecommerce' => 'Teleconic ecommerce launch',
        'bulk-sms' => 'Teleconic Bulk SMS',
        'omni-zed' => 'Omni-Zed',
        'other' => 'Something else',
    ],
];
