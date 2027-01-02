/** Three areas of work. Each owns one of the logo's colours on the site. */
export const areas = [
    {
        id: "build",
        tone: "purple",
        title: "Design and build",
        summary: "Websites, apps and internal systems",
        services: ["development", "design"],
    },
    {
        id: "run",
        tone: "pink",
        title: "Run and protect",
        summary: "Hosting, monitoring and security",
        services: ["cloud", "security"],
    },
    {
        id: "grow",
        tone: "yellow",
        title: "Get found",
        summary: "Search, social and online ads",
        services: ["marketing"],
    },
];

/** `focus` slides the page's photo sideways, as on the home page. `mirror` flips it, so its subject clears the slanted edge. */
export const services = [
    {
        slug: "development",
        title: "Web and app development",
        menu: "Websites, systems and mobile apps",
        headline: "Websites and apps built for your business",
        text: "Websites, internal tools and customer-facing apps, from a first version to an existing system that needs work.",
        intro: "Some businesses need a website that brings in enquiries. Others need to replace the notebook and spreadsheets that run the office. We build both, and we take on systems that someone else started.",
        focus: "100%",
        button: "Discuss your project",
        closing: { title: "Tell us what you want built", text: "Describe the job it has to do and who will use it. If there's a system already, tell us what's wrong with it." },
        needs: [
            "You need a website, or yours is out of date",
            "Staff copy the same information between spreadsheets",
            "Customers should be able to order, book or pay online",
            "Your current system is slow, unfinished or unsupported",
        ],
        receive: [
            "A working site or system at your own web address",
            "Sign-ins for the staff who need them",
            "A walkthrough for the people who'll use it",
        ],
        cost: [
            "How many different screens and types of user there are",
            "Payments, SMS or other systems it has to connect to",
            "Whether you have text, photos and records ready to move in",
        ],
        includes: [
            ["Websites", "Company sites, online shops and landing pages that work well on phones and slower connections."],
            ["Web apps and internal systems", "Orders, records, approvals and reports in one place, with access for each member of staff."],
            ["Mobile apps", "Apps for your customers or for your team in the field."],
            ["Integrations", "Connect payments, SMS, accounting and other services your business already uses."],
        ],
    },
    {
        slug: "design",
        title: "UI/UX design",
        menu: "Research, prototypes and screens",
        headline: "Screens people can use without training",
        text: "Interfaces for websites, apps and business systems. We start with the task, test a prototype and then refine how it looks.",
        intro: "Good design lets people finish what they came to do. We work out the steps with you, put a clickable prototype in front of real users and fix the confusing parts before development starts.",
        focus: "50%",
        button: "Talk about your design",
        closing: { title: "Show us where people get stuck", text: "Send the screen or the idea, and tell us what people should be able to do with it." },
        needs: [
            "People give up before they finish an order or form",
            "Staff keep asking how to use your system",
            "You have an idea and want to see it before paying to build it",
            "Your website and materials don't look like one company",
        ],
        receive: [
            "A clickable prototype you can try on a phone",
            "Final screens for every step, including errors and empty pages",
            "Colours, type and components a developer can build from",
        ],
        cost: [
            "How many tasks the design has to cover",
            "How many rounds of testing with real users you want",
            "Whether you already have a logo and brand colours",
        ],
        includes: [
            ["User research", "Conversations and observation that show how people do the job today."],
            ["Wireframes and prototypes", "A clickable version you can try, test and change early."],
            ["Visual design", "Colour, type and components that carry your brand across every screen."],
            ["Accessibility", "Readable text, clear contrast and layouts that work on different devices."],
        ],
    },
    {
        slug: "cloud",
        title: "Cloud and DevOps",
        menu: "Hosting, releases and backups",
        headline: "Keep your systems up and up to date",
        text: "Hosting, automated releases, monitoring and backups, so an update or a busy day doesn't take your system down.",
        intro: "Launching is only the start. We set up the servers, make releases routine and watch for problems, so your team can work without worrying about what's underneath.",
        focus: "60%",
        button: "Ask about hosting and support",
        closing: { title: "Tell us what you're running", text: "Say where it's hosted now, how often it goes down and what you'd like someone else to look after." },
        needs: [
            "Your site goes down and customers tell you first",
            "Updates are done by hand and often break something",
            "You aren't sure your backups would work",
            "Hosting costs keep rising and nobody knows why",
        ],
        receive: [
            "Hosting set up, with access in your hands",
            "A written release and recovery procedure",
            "Alerts that reach a person when something stops",
        ],
        cost: [
            "How many systems there are and how they're hosted today",
            "How much downtime you can accept during a move",
            "Whether you want ongoing care or a one-time setup",
        ],
        includes: [
            ["Cloud setup and migration", "Choose suitable hosting and move your system across with a tested plan."],
            ["Automated releases", "Test and publish each change the same way, with a way back if something goes wrong."],
            ["Monitoring and maintenance", "Alerts, updates and performance checks for the systems you depend on."],
            ["Backups and recovery", "Regular backups, and practice at restoring them."],
        ],
    },
    {
        slug: "security",
        title: "Security and risk",
        menu: "Reviews, testing and staff training",
        headline: "Find the weak points before someone else does",
        text: "A review of your systems and how your team uses them, with the fixes ranked by risk.",
        intro: "Many security problems start with something ordinary: a shared password, an old plugin or an account nobody closed. We look at your systems and your habits, then help you fix what matters most first.",
        focus: "60%",
        button: "Ask for a security review",
        closing: { title: "Tell us what worries you", text: "Say what you'd like checked, or what has happened. Leave passwords and customer details out of your message." },
        needs: [
            "You hold customer or payment information",
            "Several people share the same login",
            "A partner or client has asked about your security",
            "Something suspicious has already happened",
        ],
        receive: [
            "A ranked list of problems in plain language",
            "What to fix first, and how",
            "A second check once the fixes are in",
        ],
        cost: [
            "How many systems, sites and staff accounts to review",
            "Whether you want testing, training or both",
            "Who will make the fixes: your team, your supplier or us",
        ],
        includes: [
            ["Security review", "A check of your systems, accounts and settings, with findings in plain language."],
            ["Vulnerability testing", "Controlled testing of websites and apps you own, agreed with you in advance."],
            ["Access and data protection", "The right access for each person, and safer storage for sensitive information."],
            ["Training and response plans", "Help staff spot common tricks and know what to do if something goes wrong."],
        ],
    },
    {
        slug: "marketing",
        title: "SEO and digital marketing",
        menu: "Search, social media and online ads",
        headline: "Help customers find you online",
        text: "Search, social media and online ads, with reports that show which work brings in customers.",
        intro: "A good website still needs visitors. We improve how you appear in search, run campaigns where your customers spend time and report on the enquiries that follow.",
        focus: "50%",
        mirror: true,
        button: "Ask about marketing",
        closing: { title: "Tell us who you want to reach", text: "Say what you sell, where your customers are and what you've tried so far." },
        needs: [
            "Your business is hard to find on Google",
            "You pay for ads but can't tell what they bring in",
            "Your social pages have gone quiet",
            "You're launching a product or opening a branch",
        ],
        receive: [
            "Pages and business listings that say what you sell and where",
            "Campaigns with a budget agreed in advance",
            "A regular report on enquiries and what they cost",
        ],
        cost: [
            "How many competitors want the same customers",
            "Your advertising budget, which is separate from our fee",
            "How much writing, photography or video is needed",
        ],
        includes: [
            ["Search optimisation", "Fix technical problems, improve your pages and help nearby customers find you."],
            ["Search and social ads", "Campaigns with a clear goal, audience and budget."],
            ["Content", "Pages, posts and email that answer what your customers ask."],
            ["Reporting", "Regular figures on visits, enquiries and spending, with what to do next."],
        ],
    },
];

export const serviceBySlug = Object.fromEntries(services.map((service) => [service.slug, service]));

/** Every service, then the page that covers them all, with the icon and short line used in lists. */
export const serviceLinks = [
    ...services.map(({ slug, title, menu }) => ({ icon: slug, href: `/services/${slug}`, title, menu })),
    { icon: "all", href: "/services", title: "All services", menu: "What each one covers and how we work" },
];

/** Worth settling before work starts. */
export const agreements = [
    ["Ownership", "Who owns the code, the design, the domain name and the hosting account."],
    ["Price", "What's included, when payments are due and how extra requests are charged."],
    ["Aftercare", "Who fixes a fault after launch, for how long and how quickly."],
];

export const process = [
    ["Talk", "You explain the problem, who it affects and any deadline or budget."],
    ["Plan", "We agree what's included, what it costs and how we'll know it works."],
    ["Build and review", "You see work in progress and give feedback while changes are still easy."],
    ["Launch and support", "We put it live, show your team how to use it and agree how it will be looked after."],
];
