import type { IndustrySlug, ServiceSlug } from "./types";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: "Articles" | "Technology updates" | "Industry insights";
  date: string; // ISO
  readingMinutes: number;
  services: ServiceSlug[];
  industries: IndustrySlug[];
  body: Block[];
};

// CMS-ready: replace this array with a fetch from your CMS of choice; the shape is the contract.
export const articles: Article[] = [
  {
    slug: "what-is-a-digital-twin",
    title: "What is a digital twin? A practical starting point for industrial teams",
    description:
      "A plain explanation of digital twins: what they are, the main types, and how to choose a first use case that is worth the effort.",
    category: "Technology updates",
    date: "2026-11-20",
    readingMinutes: 6,
    services: ["digital-twin-solutions", "engineering-solutions", "3d-product-animation-simulation"],
    industries: ["engineering-manufacturing", "real-estate-infrastructure", "hospitals-healthcare-institutions"],
    body: [
      { type: "p", text: "The term digital twin is used for many different things, from a detailed 3D model to a live, data-connected representation of an entire plant. That breadth makes the idea sound bigger and vaguer than it needs to be. At its core, a digital twin is a digital representation of a physical thing, linked to information about that thing." },
      { type: "h2", text: "The main types of digital twin" },
      { type: "ul", items: [
        "Component twins represent an individual part, such as a pump, bearing or valve.",
        "Asset twins represent a complete piece of equipment made of many components.",
        "System or process twins represent how several assets work together, such as a production line.",
        "Facility twins represent a building or site, including spaces and building systems.",
        "Enterprise twins connect several facilities or processes for an organisation-wide view.",
      ] },
      { type: "h2", text: "What makes it a twin, not just a model" },
      { type: "p", text: "A 3D model shows what something looks like. A twin connects that geometry to information: specifications, documentation, maintenance history and, where available, operational data. The value comes from having that information in one place, in its physical context." },
      { type: "p", text: "Live sensor connections are one option, not a requirement. Many organisations get useful results from a well-structured twin built on accurate geometry and existing documentation, and add data connections later where they are justified." },
      { type: "h2", text: "Choosing a first use case" },
      { type: "p", text: "The most common mistake is starting too broadly. A better approach is to pick one asset, line or area where information is hard to find or where decisions are expensive, and define the question the twin should help answer." },
      { type: "ul", items: [
        "Which asset or area causes the most planning or maintenance effort?",
        "Who needs to understand it, and what do they struggle with today?",
        "What drawings, models, documents and data already exist?",
        "What would a useful first version need to show?",
      ] },
      { type: "h2", text: "Where visualisation fits" },
      { type: "p", text: "A twin is only useful if people can understand it. The same 3D work that powers a twin can also produce training animations, AR guides and VR walkthroughs, so investment in accurate models tends to pay back across several uses." },
    ],
  },
  {
    slug: "3d-product-animation-vs-live-action-video",
    title: "3D product animation or live-action video: how to choose",
    description:
      "When should you film a product and when should you animate it? A practical comparison for marketing, sales and training teams.",
    category: "Articles",
    date: "2026-11-12",
    readingMinutes: 5,
    services: ["3d-product-animation-simulation", "explainer-video-production"],
    industries: ["engineering-manufacturing", "medical-technology-healthcare", "aviation-aerospace"],
    body: [
      { type: "p", text: "Both 3D animation and filmed video can explain a product well. The right choice depends less on budget than on what the viewer needs to see." },
      { type: "h2", text: "When 3D animation is the better choice" },
      { type: "ul", items: [
        "The product does not exist yet, or exists only as a prototype.",
        "The important part is hidden inside a housing, a body or a structure.",
        "The product is very large, very small or installed somewhere impractical to film.",
        "You need to show assembly, disassembly or a process step by step.",
        "You want visuals that can be updated as the product changes, without reshooting.",
      ] },
      { type: "h2", text: "When live-action video is the better choice" },
      { type: "ul", items: [
        "Trust depends on seeing the real product, people and facility.",
        "The value is in how people use the product in a real environment.",
        "Testimonials, interviews or site footage are central to the story.",
      ] },
      { type: "h2", text: "Combining both" },
      { type: "p", text: "Many of the most effective technical videos use both: filmed footage to establish the real product and context, and animation to reveal what cannot be seen. A short sequence can cut from a machine on the shop floor to a 3D cutaway of its mechanism and back." },
      { type: "h2", text: "Reuse is part of the decision" },
      { type: "p", text: "A 3D model created for animation can also produce stills for brochures, interactive viewers for websites, and AR or VR experiences. If you expect to need several of these, investing in an accurate 3D model early is usually efficient." },
    ],
  },
  {
    slug: "ai-agents-for-business-where-they-fit",
    title: "AI agents for business: where they fit, and where they don't",
    description:
      "A grounded look at the business tasks AI agents handle well today, the ones that need caution, and how to scope a first project.",
    category: "Industry insights",
    date: "2026-11-04",
    readingMinutes: 6,
    services: ["ai-agents-intelligent-automation", "application-development-maintenance"],
    industries: ["information-technology", "hospitals-healthcare-institutions", "education-elearning"],
    body: [
      { type: "p", text: "An AI agent is software that can interpret a request, use information or tools available to it, and complete a defined task. The useful question is not whether AI agents are capable in general, but which specific tasks in your organisation they can handle reliably." },
      { type: "h2", text: "Tasks that tend to suit AI agents" },
      { type: "ul", items: [
        "Answering common questions from approved documentation and policies.",
        "Searching across internal knowledge to help staff find information.",
        "Classifying and routing incoming requests to the right team.",
        "Preparing first drafts of routine documents for human review.",
        "Moving and reformatting information between systems.",
      ] },
      { type: "h2", text: "Tasks that need caution" },
      { type: "p", text: "Decisions with significant consequences for people, money, safety or compliance should keep a qualified person in the loop. Agents can prepare information and recommendations, but responsibility for the decision should remain clear." },
      { type: "h2", text: "Scoping a first project" },
      { type: "ul", items: [
        "Choose one process with high volume and clear rules.",
        "Define which sources the agent may use and which actions it may take.",
        "Decide where human review is required.",
        "Test against real examples, including difficult ones, before launch.",
        "Measure against how the process works today.",
      ] },
      { type: "p", text: "Starting narrowly makes it easier to see what works, build trust with the teams involved, and decide where to extend next." },
    ],
  },
];
