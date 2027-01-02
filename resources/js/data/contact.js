import { serviceBySlug } from "@/data/services";

/** Ways to get an answer. Each asks for the one detail it needs. */
export const replies = [
    { value: "call", label: "Call me", field: "phone" },
    { value: "whatsapp", label: "WhatsApp", field: "phone" },
    { value: "email", label: "Email me", field: "email" },
];

const productHints = {
    project: "What should it do, who will use it and when do you need it?",
    teleconic: "Ask about creating a website, what you can sell or your existing account.",
    "teleconic-ecommerce": "Tell us your business name and what you sell, and we'll take you through the online shop.",
    "bulk-sms": "Ask about sender names, units or sending from your own software.",
    "omni-zed": "Tell us about your shop, how many branches you have and what slows you down.",
};

/** What's useful to know, shown above the message box once a topic is chosen. */
export const hintFor = (topic) => serviceBySlug[topic]?.closing.text ?? productHints[topic] ?? "A few plain sentences are enough.";

export const nextSteps = [
    ["We read it", "Your message goes to our team, with the way you'd like to be answered."],
    ["We get in touch", "We ask about the problem, who it affects and any deadline or budget."],
    ["You decide", "For a project, we agree what's included and what it costs before any work starts."],
];
