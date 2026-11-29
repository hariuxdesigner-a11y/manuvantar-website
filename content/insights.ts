import type { IndustrySlug, ServiceSlug } from "./types";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  /** Shorter title for search results (≤ 60 characters). Defaults to the title. */
  seoTitle?: string;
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
    slug: "how-an-animated-series-is-made",
    seoTitle: "How an Animated Series Is Made: 7 Stages | Manuvantar",
    title: "How an animated series is made: seven stages from storyboard to delivery",
    description:
      "The 2D and 3D animation pipeline explained: storyboard, layout, character, animation, VFX, compositing and post-production, and why reviews matter.",
    category: "Articles",
    date: "2026-11-29",
    readingMinutes: 7,
    services: ["animated-series-films", "explainer-video-production"],
    industries: ["media-entertainment", "education-elearning"],
    body: [
      { type: "p", text: "A finished episode of an animated show can look effortless, but it is the result of a production pipeline in which every stage builds on the one before. Understanding that pipeline helps producers, broadcasters and brand owners plan budgets, schedules and review points, and avoid the most expensive kind of change: one made late." },
      { type: "h2", text: "1. Storyboard and animatic" },
      { type: "p", text: "The script is broken down into shots and drawn as a sequence of panels. The panels are then timed against scratch dialogue and music to create an animatic, a rough moving version of the episode. This is the cheapest point to change the story, the pacing or the jokes, so it deserves the most attention." },
      { type: "h2", text: "2. Layout" },
      { type: "p", text: "Layout turns the storyboard into precise shots: camera angles, lens choices, character positions and backgrounds are placed in 2D or 3D space. In 3D productions this is often called previsualisation. When layout is right, animators know exactly what the camera sees." },
      { type: "h2", text: "3. Character and asset development" },
      { type: "p", text: "Characters, props and sets are designed and then built for production. In 3D that means modelling, texturing and rigging, adding the controls animators use to move a character. In 2D it means character builds, turnarounds and expression sheets. In a series these assets are reused in every episode, so the effort invested here pays back many times over." },
      { type: "h2", text: "4. Animation" },
      { type: "p", text: "Animators bring the characters to life: performance, timing, weight and lip sync. Work usually moves from blocking (key poses) to refined, polished motion, with reviews in between so that direction is given before the detailed work is done." },
      { type: "h2", text: "5. VFX" },
      { type: "p", text: "Effects such as water, smoke, fire, magic, dust and destruction are created with particle systems and simulations, or drawn by hand in 2D. Effects add energy and believability, and they are planned from the layout stage so they fit the shot." },
      { type: "h2", text: "6. Compositing" },
      { type: "p", text: "Rendered characters, backgrounds and effects arrive as separate layers. Compositing combines them into the final image, balancing light, colour, depth and focus so that every element feels as if it belongs in the same world." },
      { type: "h2", text: "7. Post-production and delivery" },
      { type: "p", text: "The episode is edited to time, colour graded, and finished with titles, sound effects, music and the final voice mix. Masters are then delivered in the formats, resolutions and audio configurations each broadcaster or streaming platform requires." },
      { type: "h2", text: "Why review points matter" },
      { type: "ul", items: [
        "Approve the animatic before layout begins: story changes are cheapest here.",
        "Approve character designs and rigs before animation: they are reused in every episode.",
        "Review blocking before polish: direction is easier to change on key poses.",
        "Lock the edit before the final sound mix and delivery.",
      ] },
      { type: "p", text: "A well-run pipeline is what keeps a series consistent from the first episode to the last, and on schedule." },
    ],
  },
  {
    slug: "3d-concrete-printed-houses-concept-to-construction",
    seoTitle: "3D Concrete Printed Houses: Concept to Construction",
    title: "3D concrete printed houses: how a printed home goes from concept to construction",
    description:
      "What 3D concrete printing is, which parts of a house are printed, and the stages a printed home goes through from first concept to finished building.",
    category: "Technology updates",
    date: "2026-11-28",
    readingMinutes: 6,
    services: ["3d-concrete-printing", "engineering-solutions", "3d-product-animation-simulation"],
    industries: ["real-estate-infrastructure", "industrial-commercial"],
    body: [
      { type: "p", text: "3D concrete printing is a construction method in which a large-format printer extrudes a specially designed concrete mix, layer by layer, following a path generated from a digital 3D model. Instead of building formwork and pouring concrete into it, the printer places material only where the design needs it." },
      { type: "h2", text: "What gets printed" },
      { type: "p", text: "In most printed houses the walls are printed, either directly on site or as prefabricated elements that are assembled later. Foundations, floor slabs and roofs are usually built with conventional methods. Reinforcement, lintels, doors, windows and the routes for electrical and plumbing services are integrated into the printed walls as the work progresses." },
      { type: "h2", text: "From concept to actual printing" },
      { type: "ul", items: [
        "Concept: review the site, brief and budget, and assess whether printing suits the project.",
        "Design: develop the architecture for printing, with wall thicknesses, openings and curves planned around the print path, and visualise it in 3D before approval.",
        "Engineering: coordinate the structural design with engineers, detail reinforcement and services, and slice the model into printable layers.",
        "Printing: set up and calibrate the printer, then print the walls layer by layer with ongoing quality checks.",
        "Reinforce and services: complete reinforcement, lintels and service routes, and connect the walls to foundations and roof.",
        "Finish and handover: install doors and windows, apply finishes, document and hand over.",
      ] },
      { type: "h2", text: "Why design for printing from the start" },
      { type: "p", text: "A printed building is not simply a conventional design that happens to be printed. Layer height, bead width, wall build-ups, the size of the printer's build area and the position of openings all affect what can be printed and how. Planning for these from the first sketch avoids costly redesign later, and makes it possible to use the strengths of printing, such as curved walls and integrated cavities." },
      { type: "h2", text: "Approvals and building codes" },
      { type: "p", text: "Requirements for printed buildings vary by country and region, and they are still evolving in many places. Each project should be designed with qualified structural engineers and taken through the approval process that applies in its location." },
      { type: "h2", text: "Where visualisation helps" },
      { type: "p", text: "Because the whole process runs from a digital model, the same model can produce renders and walkthroughs for buyers and approval authorities, simulations of the print sequence, and the print paths themselves. What is approved on screen is what gets printed." },
    ],
  },
  {
    slug: "what-is-a-digital-twin",
    seoTitle: "What Is a Digital Twin? A Practical Guide | Manuvantar",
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
