/** All of the site's words and facts in one place. Edit here; the pages pick it up. */

export const contact = {
  email: "cravionttech@gmail.com",
  x: "https://x.com/cravionttech",
  linkedin: "https://www.linkedin.com/company/craviont/",
  github: "https://github.com/craviont",
};

export const navLinks = [
  { name: "Process", href: "/process" },
  { name: "About", href: "/about" },
];

export type ServiceSlug = "frontend" | "backend" | "full-stack" | "odoo" | "platform" | "security";

export interface Practice {
  /** Also names the service's artwork and colours. */
  slug: ServiceSlug;
  short: string;
  title: string;
  description: string;
  /** One line for menus and lists. */
  summary: string;
  offers: { name: string; text: string }[];
  tools?: string[];
}

export const practices: Practice[] = [
  {
    slug: "frontend",
    short: "UI / UX and frontend",
    title: "UI / UX and frontend engineering",
    description: "We design and build clean, fast and user-friendly interfaces that are easy to use and easy to maintain.",
    summary: "Interfaces that are easy to use and easy to maintain.",
    offers: [
      { name: "UI / UX design", text: "Research, wireframes and finished designs for web and mobile apps." },
      { name: "Design systems", text: "A shared component library, so new screens stay consistent." },
      { name: "Frontend development", text: "Production code in React, Next.js, Vue or the framework you already use." },
      { name: "Responsive design", text: "Layouts planned for phones first, then tablets and desktops." },
      { name: "Performance optimization", text: "Faster loading and smoother interaction on real devices." },
      { name: "Accessibility and usability", text: "Improvements that help everyone complete the task." },
    ],
    tools: ["React", "Next.js", "Vue", "TypeScript"],
  },
  {
    slug: "backend",
    short: "Backend and APIs",
    title: "Backend and API development",
    description: "We build reliable backend systems and APIs that power secure, scalable digital products.",
    summary: "Reliable systems and APIs behind your business.",
    offers: [
      { name: "Backend development", text: "Services in Node.js, Django or FastAPI, structured to be extended." },
      { name: "REST and GraphQL APIs", text: "Documented endpoints your own team and your partners can build on." },
      { name: "Database design", text: "Data models and queries that stay quick as records grow." },
      { name: "Authentication and authorization", text: "Sign-in, roles and permissions, checked on every request." },
      { name: "Third-party integrations", text: "Payments, email, maps, CRMs and the other services you rely on." },
      { name: "Architecture planning", text: "A plan for scale before the code makes it expensive to change." },
    ],
    tools: ["Node.js", "Django", "FastAPI", "REST", "GraphQL"],
  },
  {
    slug: "full-stack",
    short: "Full-stack development",
    title: "Full-stack development",
    description: "From idea to production, we handle the entire development lifecycle with clean architecture and long-term reliability.",
    summary: "One team from first idea to production.",
    offers: [
      { name: "End-to-end applications", text: "Design, frontend, backend and deployment handled by one team." },
      { name: "Web applications", text: "Browser-based products for customers, partners or staff." },
      { name: "Mobile-ready web apps", text: "Apps that work as well on a phone as on a desktop." },
      { name: "SaaS development", text: "We build your SaaS platform: accounts, roles, billing and core features." },
      { name: "MVP development", text: "The smallest version worth launching, built to be extended." },
      { name: "Legacy modernization", text: "Older systems moved to a current stack." },
    ],
    tools: ["React", "Node.js", "Python", "AWS", "Google Cloud"],
  },
  {
    slug: "odoo",
    short: "Odoo",
    title: "Odoo services",
    description: "We set up, build, migrate and support Odoo, so sales, stock, accounts and your website all run in one system.",
    summary: "Setup, development, migration and support.",
    offers: [
      { name: "Implementation", text: "Odoo set up around how your business works, from first plan to go-live." },
      { name: "Functional consulting", text: "We map your processes to the right Odoo apps, settings and workflows." },
      { name: "Custom module development", text: "New modules and changes to existing ones when the standard apps don't fit." },
      { name: "Migration and upgrades", text: "Move to a newer Odoo version, or bring your data in from another system." },
      { name: "Odoo website and e-commerce", text: "Websites, catalogues and online stores linked to your stock and orders." },
      { name: "Integrations", text: "Connect Odoo to payment, shipping, marketplaces and your other software." },
      { name: "Reports and documents", text: "Custom reports, dashboards, invoices and print layouts." },
      { name: "Training and support", text: "Help for your team, fixes and improvements after go-live." },
    ],
    tools: ["Odoo", "Python", "PostgreSQL", "JavaScript"],
  },
  {
    slug: "platform",
    short: "Platform and support",
    title: "Platform, integration and support",
    description: "We help teams integrate, improve and maintain their systems so they continue working as the business grows.",
    summary: "Systems that keep working as the business grows.",
    offers: [
      { name: "System integrations", text: "Connect the tools you already run, so data is entered once." },
      { name: "Maintenance and support", text: "Fixes, updates and small improvements after launch." },
      { name: "Performance and code audits", text: "A clear list of what slows you down and what to fix first." },
      { name: "Deployment and environments", text: "Staging and production set up so releases are routine." },
      { name: "Monitoring and stability", text: "Alerts that tell you about a problem before customers do." },
      { name: "Technical consulting", text: "Code reviews and a second opinion on technical decisions." },
    ],
    tools: ["AWS", "Google Cloud", "Node.js", "Python"],
  },
  {
    slug: "security",
    short: "Cyber security",
    title: "Cyber security services",
    description: "We identify risks, harden your systems and help you ship with confidence, using practical security testing and remediation support.",
    summary: "Practical testing, and help fixing what we find.",
    offers: [
      { name: "Web app security testing", text: "Hands-on testing of your site, portal or product." },
      { name: "Mobile and iOS testing", text: "How the app stores data, signs people in and talks to your servers." },
      { name: "Vulnerability assessment", text: "Known weaknesses found and ranked by risk." },
      { name: "Penetration testing", text: "A controlled attack that shows what someone could really reach." },
      { name: "Network security", text: "A review of what is exposed and how it is protected." },
    ],
  },
];

export const steps = [
  {
    title: "Discovery",
    text: "A deep dive into your business, your users and your requirements, starting with a free call.",
    detail: "We ask about your goals, what exists today and any deadline. If you need an NDA, we sign it first.",
    result: "A shared understanding of the problem and a recommended approach",
  },
  {
    title: "Strategy",
    text: "We architect the solution and map the user journey, so scope and timeline are clear before we build.",
    detail: "You see the main screens, the technical plan and the timeline, and you can change any of it while changes are cheap.",
    result: "Agreed scope, timeline and quote",
  },
  {
    title: "Execution",
    text: "Clean, scalable code, built and reviewed with security in mind from the first commit.",
    detail: "We work in short agile cycles, so you see working software early and can steer as it grows.",
    result: "Working software you have already tried before it goes live",
  },
  {
    title: "Launch",
    text: "We deploy, then keep optimizing and supporting the product once real people are using it.",
    detail: "We set up the production environment and monitoring, then stay available for support and maintenance.",
    result: "A live system, with our team behind it",
  },
];

export const engagements = [
  { title: "Fixed-price project", text: "A clear scope with one quote. Best when you know what you want built and need a set budget." },
  { title: "Dedicated team", text: "A monthly retainer. Best when the product keeps evolving and priorities change as you learn." },
];

export const reasons = [
  { title: "Architecture that scales", text: "Built to grow with your business, from the first users to full scale." },
  { title: "Clean UI and UX", text: "Designs are implemented to the pixel, and people understand them without a manual." },
  { title: "Fast delivery, then support", text: "We work in short agile cycles, ship early, and stay with you after launch." },
];

export const principles = [
  { title: "Architecture first", text: "We design systems with clean architecture and scalability at the core." },
  { title: "Quality engineering", text: "We write code that prioritizes performance, security, and maintainability." },
  { title: "Clear communication", text: "We communicate clearly and work as a true partner, not just a vendor." },
];

export interface Client {
  name: string;
  icon: "building" | "cog";
  /** One line under the name. */
  about: string;
  /** The client's own words. Only add a quote the client has approved. */
  quote?: string;
  /** Who said it. */
  person?: string;
  /** Shown when there is no quote: what we did, in our words. */
  summary?: string;
  link?: { label: string; href: string };
}

export const clients: Client[] = [
  {
    name: "MM Contractor",
    icon: "building",
    about: "Frontend, backend, UI/UX and security",
    quote: "They delivered our frontend, backend, UI/UX, and security with outstanding quality, finishing early, under budget, and perfectly aligned with our brand. Highly recommended as a reliable web development partner.",
    person: "Founder, MM Contractor",
  },
  {
    name: "PNSB Machinery Industries",
    icon: "cog",
    about: "Website and product catalogue on Odoo",
    summary: "PNSB makes machine spares and custom components in Ahmedabad. Buyers can now browse the parts online, build an enquiry list, and send their drawings for a quotation.",
    link: { label: "Visit pnsb.in", href: "https://pnsb.in/" },
  },
];

export const faqs = [
  { question: "Is there a free consultation?", answer: "Yes. We start every engagement with a free discovery call to understand your goals and recommend the right approach." },
  { question: "How quickly can we get started?", answer: "Most projects kick off within 3-5 business days after we align on scope, timelines, and expectations." },
  { question: "What is your pricing model?", answer: "We offer both fixed-price project quotes and dedicated team monthly retainers depending on your project's needs." },
  { question: "What industries do you work with?", answer: "We partner with startups and growing businesses across SaaS, e-commerce, fintech, healthcare, and more." },
  { question: "Which technologies do you specialize in?", answer: "Our core stack includes React, Node.js, Python, Odoo, and cloud infrastructure on AWS and Google Cloud." },
  { question: "Do you offer ongoing support?", answer: "Yes. We provide flexible support and maintenance options after launch to keep your product running smoothly." },
  { question: "Can you help with UI/UX only?", answer: "Absolutely. We have a dedicated design team that can handle everything from user research to high-fidelity prototyping." },
  { question: "Do you sign NDAs?", answer: "Yes, we prioritize client confidentiality and are happy to sign standard non-disclosure agreements before project discussions." },
];
