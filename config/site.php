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
            'title' => 'Apharcad Technologies | Websites, apps and IT services',
            'description' => 'Apharcad Technologies designs, builds and looks after websites, apps and business systems. Cloud, security and digital marketing too.',
        ],
        'services' => [
            'title' => 'Services | Apharcad Technologies',
            'description' => 'Web and app development, UI/UX design, cloud and DevOps, security, SEO and digital marketing for your business.',
        ],
        'about' => [
            'title' => 'About | Apharcad Technologies',
            'description' => 'Apharcad Technologies is a technology company that builds and runs software. We design, build and support websites, apps and systems, and run three products of our own.',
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
            'description' => 'Websites, web apps, mobile apps and integrations for your business, including work on existing systems.',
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
            'title' => 'Teleconic | Your own business website in minutes',
            'description' => 'Create a business website in your name and colours, and sell products, data, airtime and result checkers. We build, host and maintain it for you.',
        ],
        'bulk-sms' => [
            'title' => 'Teleconic Bulk SMS | Business messaging',
            'description' => 'Send bulk SMS from your own sender name. Import contacts, schedule messages, preview before sending and check the delivery status of each one.',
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
        'teleconic-ecommerce' => 'Teleconic online shop',
        'bulk-sms' => 'Teleconic Bulk SMS',
        'omni-zed' => 'Omni-Zed',
        'other' => 'Something else',
    ],
];
