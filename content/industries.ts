import type { Industry } from "./types";

export const industries: Industry[] = [
  {
    slug: "information-technology",
    name: "Information Technology",
    shortName: "IT",
    card: "Software products, applications, AI agents and the communication that helps technical products sell.",
    h1: "Technology Solutions for IT and Software Companies",
    intro:
      "IT companies build products that are powerful but often abstract. We help them develop and extend software, automate operations with AI, and explain what their products do to buyers who are not engineers.",
    challenges: [
      { title: "Abstract products", text: "Software, platforms and infrastructure are hard to show. Buyers need to understand value without reading documentation." },
      { title: "Capacity for delivery", text: "Product teams often need additional capacity for applications, integrations and maintenance without diverting core engineers." },
      { title: "Operational overhead", text: "Support queues, internal requests and repetitive workflows grow with the customer base." },
    ],
    cta: { heading: "Building or scaling a software product?", text: "Let's discuss development capacity, automation or how to explain your product clearly." },
    faqs: [
      { q: "Can you work alongside our in-house development team?", a: "Yes. We can take on defined modules, applications, integrations or maintenance work and align with your team's tools and processes." },
      { q: "How do you explain technical software products to non-technical buyers?", a: "Through explainer videos, motion graphics and product visualisation that focus on the problem solved and the workflow, rather than the underlying technology." },
    ],
    visual: "modules",
    seo: {
      title: "Solutions for IT & Software Companies | Manuvantar",
      description: "Application development, AI agents, automation, websites and product explainer videos for IT and software companies.",
      primaryKeyword: "technology solutions for IT companies",
      secondaryKeywords: ["software product explainer video", "AI agents for SaaS", "application development partner"],
    },
  },
  {
    slug: "engineering-manufacturing",
    name: "Engineering & Manufacturing",
    shortName: "Engineering & Manufacturing",
    card: "Engineering visualisation, 3D product simulations, industrial animation, automation and digital twins.",
    h1: "Engineering Visualisation, Simulation & Digital Twins for Manufacturing",
    intro:
      "Engineering and manufacturing organisations deal with complex products, equipment and processes that many people need to understand: sales teams, customers, operators, maintenance staff and management. We help make that complexity visible and manageable.",
    challenges: [
      { title: "Complex products to sell", text: "Machines and components are difficult to demonstrate at exhibitions, in sales meetings or before they are built." },
      { title: "Training on equipment", text: "Operators and technicians need to learn procedures on expensive or hazardous equipment that cannot always be taken offline." },
      { title: "Scattered asset information", text: "Drawings, manuals and operational data sit in different places, making planning and maintenance slower." },
      { title: "Manual processes", text: "Documentation, reporting and workflow steps still depend heavily on manual effort." },
    ],
    cta: { heading: "Have a product, line or facility to explain or digitise?", text: "Tell us about the asset or process and what you need people to understand." },
    faqs: [
      { q: "Can you create 3D simulations of our machinery from CAD data?", a: "Yes. Where CAD data is available we use it to build accurate models for animation, simulation, AR/VR or digital twins." },
      { q: "Where do digital twins fit in manufacturing?", a: "Common starting points are a single critical asset, a production line or a facility area, where bringing geometry, documentation and available operational data together helps with planning, maintenance and training." },
    ],
    visual: "wireframe",
    seo: {
      title: "Industrial Animation & Digital Twins for Manufacturing",
      description: "Engineering visualisation, 3D product simulations, industrial animation, VR training, automation and digital twins for engineering and manufacturing companies.",
      primaryKeyword: "industrial animation and simulation for manufacturing",
      secondaryKeywords: ["engineering visualisation", "manufacturing digital twin", "3D machine animation", "VR operator training"],
    },
  },
  {
    slug: "pharmaceuticals",
    name: "Pharmaceuticals",
    shortName: "Pharma",
    card: "Mechanism-of-action and process visualisation, training content, product communication and digital tools.",
    h1: "Pharmaceutical Visualisation, Training Content & Digital Solutions",
    intro:
      "Pharmaceutical companies must communicate science precisely to very different audiences: healthcare professionals, regulators, partners, manufacturing staff and the public. We create visual, video and digital material that explains products and processes clearly.",
    challenges: [
      { title: "Invisible science", text: "Mechanisms of action and formulation processes happen at a scale that cannot be photographed." },
      { title: "Process and GMP training", text: "Manufacturing and quality procedures need consistent, repeatable training material for many staff." },
      { title: "Many audiences", text: "The same product must be explained differently to clinicians, distributors, internal teams and investors." },
    ],
    cta: { heading: "Need to explain a product or process precisely?", text: "Share the subject and audience, and we'll suggest the right format." },
    faqs: [
      { q: "Do you create mechanism-of-action animations?", a: "Yes. We produce 2D and 3D animations that explain mechanisms of action and biological processes, developed with your medical or scientific team and based on references you provide or approve." },
      { q: "Who reviews the scientific accuracy?", a: "Scientific and regulatory review stays with your organisation. We build review stages into the production schedule so your experts can approve scripts, storyboards and animation." },
    ],
    visual: "molecule",
    seo: {
      title: "Pharmaceutical Animation & Training Videos | Manuvantar",
      description: "Mechanism-of-action animation, pharmaceutical process visualisation, training videos, branding and digital applications for pharmaceutical companies.",
      primaryKeyword: "pharmaceutical animation",
      secondaryKeywords: ["mechanism of action animation", "pharma training videos", "pharmaceutical process visualisation"],
    },
  },
  {
    slug: "real-estate-infrastructure",
    name: "Real Estate & Infrastructure",
    shortName: "Real Estate & Infrastructure",
    card: "3D architectural visualisation, walkthroughs, virtual tours, marketing and facility digital twins.",
    h1: "3D Architectural Visualisation & Walkthroughs for Real Estate and Infrastructure",
    intro:
      "Real estate and infrastructure projects are sold, approved and funded long before they are built. We help developers and project teams show what a project will be: its spaces, its setting and how people will use it.",
    challenges: [
      { title: "Selling before building", text: "Buyers and investors must commit to spaces that only exist as drawings." },
      { title: "Communicating to stakeholders", text: "Approvals and public consultation require clear visual explanation of scale, layout and impact." },
      { title: "Marketing across channels", text: "Projects need consistent branding, websites, brochures and campaigns from launch to handover." },
    ],
    cta: { heading: "Launching a project or planning a facility?", text: "Tell us what stage it is at and who you need to convince." },
    faqs: [
      { q: "What do you need to produce a 3D walkthrough?", a: "Architectural drawings or CAD/BIM files, material and finish references, and any landscaping or site information. We can work with partial information early and refine as the design develops." },
      { q: "Can the same 3D model be used for VR and marketing?", a: "Yes. One model can produce renders, walkthrough videos, VR tours and interactive web experiences." },
    ],
    visual: "architecture",
    seo: {
      title: "3D Architectural Visualisation & Walkthroughs | Manuvantar",
      description: "3D architectural and real estate visualisation, 3D walkthroughs, VR property tours, branding, websites and facility digital twins for real estate and infrastructure.",
      primaryKeyword: "3D architectural visualisation",
      secondaryKeywords: ["3D walkthrough real estate", "virtual property tour", "real estate marketing", "infrastructure visualisation"],
    },
  },
  {
    slug: "medical-technology-healthcare",
    name: "Medical Technology & Healthcare",
    shortName: "MedTech",
    card: "Medical device visualisation, 3D simulation, explainer videos, applications and immersive learning.",
    h1: "Medical Device Visualisation, 3D Simulation & Training for MedTech",
    intro:
      "Medical devices are often complex, internal or used in sterile settings where demonstration is difficult. We help medical technology companies show how their products work, train users and support product development.",
    challenges: [
      { title: "Hard-to-show devices", text: "Implants, internal mechanisms and procedures cannot easily be filmed or demonstrated in a meeting." },
      { title: "User training at scale", text: "Clinicians and technicians across many sites need consistent product and procedure training." },
      { title: "Technical documentation", text: "Products need clear, accurate instructions and technical communication for multiple audiences." },
    ],
    cta: { heading: "Need to demonstrate or train on a medical device?", text: "Tell us about the device and its users." },
    faqs: [
      { q: "Can you visualise how a device works inside the body?", a: "Yes. 3D animation can show device placement, internal mechanisms and procedure steps, based on reference material and review by your clinical and regulatory teams." },
      { q: "Do you provide VR or AR training for medical devices?", a: "Yes. Immersive training can help users become familiar with device handling and procedure steps before practical sessions." },
    ],
    visual: "stereo",
    seo: {
      title: "Medical Device Animation & AR/VR Training | Manuvantar",
      description: "Medical device visualisation, 3D simulations, explainer videos, AR/VR training, applications and technical documentation for medical technology companies.",
      primaryKeyword: "medical device animation",
      secondaryKeywords: ["medical 3D animation", "medtech explainer video", "medical VR training", "medical device visualisation"],
    },
  },
  {
    slug: "hospitals-healthcare-institutions",
    name: "Hospitals & Healthcare Institutions",
    shortName: "Hospitals",
    card: "Digital platforms, patient communication, staff training, AI assistants and facility digital twins.",
    h1: "Digital Platforms, Training & Communication for Hospitals",
    intro:
      "Hospitals and healthcare institutions serve patients, families, staff and partners, often through stretched teams and fragmented systems. We help them communicate clearly, train staff consistently and run day-to-day operations with better digital tools.",
    challenges: [
      { title: "Patient communication", text: "Patients and families need clear information about services, procedures and how to navigate the institution." },
      { title: "Staff training", text: "Clinical and non-clinical staff need consistent onboarding and procedure training across shifts and sites." },
      { title: "Administrative load", text: "Routine enquiries, scheduling questions and internal requests take time away from care." },
    ],
    cta: { heading: "Improving communication or operations in your institution?", text: "Tell us where the pressure points are." },
    faqs: [
      { q: "Can AI assistants answer patient enquiries?", a: "AI assistants can handle general, non-clinical questions such as departments, timings, directions and visiting information from approved content. Clinical advice should remain with qualified staff, and we design hand-offs accordingly." },
      { q: "What kind of training content do you create for hospitals?", a: "Onboarding videos, procedure and equipment familiarisation, VR-based training environments and short refresher modules." },
    ],
    visual: "nodes",
    seo: {
      title: "Digital Solutions for Hospitals | Manuvantar",
      description: "Hospital websites, patient communication, staff training videos, VR training, applications, AI assistants and facility digital twins for healthcare institutions.",
      primaryKeyword: "digital solutions for hospitals",
      secondaryKeywords: ["hospital website development", "hospital staff training videos", "AI assistant for hospitals", "hospital facility digital twin"],
    },
  },
  {
    slug: "education-elearning",
    name: "Education & E-learning",
    shortName: "Education",
    card: "Educational animation, explainer videos, interactive and AR/VR learning, and learning applications.",
    h1: "Educational Animation, Interactive Learning & AR/VR for Education",
    intro:
      "Learning improves when students can see and interact with what they are studying. We work with schools, universities, training providers and e-learning companies to produce visual and interactive learning material and the platforms that deliver it.",
    challenges: [
      { title: "Abstract concepts", text: "Scientific, technical and spatial topics are hard to teach with text and static images alone." },
      { title: "Engagement online", text: "Self-paced and remote learners need material that holds attention and checks understanding." },
      { title: "Practical training", text: "Vocational and technical training needs safe ways to practise before working on real equipment." },
    ],
    cta: { heading: "Developing a course or learning platform?", text: "Tell us about the subject, learners and how they'll access the material." },
    faqs: [
      { q: "Can AR and VR be used in classrooms without expensive hardware?", a: "Yes. Many AR experiences run on ordinary smartphones and tablets, and interactive 3D can run in a browser. VR headsets are useful for specific training scenarios." },
      { q: "Do you build learning platforms as well as content?", a: "Yes. We develop web and mobile learning applications and can integrate content with existing learning systems where they support it." },
    ],
    visual: "frames",
    seo: {
      title: "Educational Animation & AR/VR Learning | Manuvantar",
      description: "Educational animations, explainer videos, interactive learning, AR/VR training and e-learning applications for schools, universities and training providers.",
      primaryKeyword: "educational animation",
      secondaryKeywords: ["e-learning video production", "AR VR in education", "interactive learning content", "e-learning app development"],
    },
  },
  {
    slug: "research-development-laboratories",
    name: "Research & Development Laboratories",
    shortName: "R&D Labs",
    card: "Scientific and technical visualisation, process animation, demonstrations and research software.",
    h1: "Scientific Visualisation & Digital Solutions for R&D Laboratories",
    intro:
      "Research organisations need to explain their work to funders, partners, peers and the public, and to run complex experimental processes reliably. We support both: visual communication of research, and digital tools for the lab.",
    challenges: [
      { title: "Explaining research", text: "Funding bodies, partners and non-specialists need to understand what the research does and why it matters." },
      { title: "Complex procedures", text: "Experimental and equipment procedures must be documented and taught consistently." },
      { title: "Data and workflow tools", text: "Labs often rely on spreadsheets and manual steps for tracking samples, equipment and results." },
    ],
    cta: { heading: "Need to communicate research or streamline lab work?", text: "Tell us about the research area and audience." },
    faqs: [
      { q: "Can you visualise research that is still in development?", a: "Yes. We work from your data, papers and scientists' input to visualise concepts, apparatus and processes, with your team reviewing accuracy." },
      { q: "Do you build software for laboratories?", a: "We develop custom web applications for tracking, scheduling and workflow, scoped to the lab's processes and existing systems." },
    ],
    visual: "contour",
    seo: {
      title: "Scientific Visualisation & Lab Software | Manuvantar",
      description: "Scientific and technical visualisation, research process animation, product demonstrations, explainer videos and custom software for R&D laboratories.",
      primaryKeyword: "scientific visualisation services",
      secondaryKeywords: ["research animation", "laboratory software development", "scientific explainer video"],
    },
  },
  {
    slug: "aviation-aerospace",
    name: "Aviation & Aerospace",
    shortName: "Aviation & Aerospace",
    card: "Technical visualisation, component simulations, training videos, VR familiarisation and digital twins.",
    h1: "Technical Visualisation, Training & Digital Twins for Aviation and Aerospace",
    intro:
      "Aviation and aerospace systems are complex, tightly documented and costly to take out of service. We help organisations explain components and systems, support training and bring technical information into usable visual form.",
    challenges: [
      { title: "Complex systems", text: "Assemblies and systems are difficult to explain from drawings and manuals alone." },
      { title: "Limited access for training", text: "Aircraft and components are rarely available for extended hands-on familiarisation." },
      { title: "Precise documentation", text: "Technical communication must be accurate and consistent across many users." },
    ],
    cta: { heading: "Working on aviation or aerospace systems?", text: "Tell us about the system, component or training need." },
    faqs: [
      { q: "Can you create component animations for maintenance training?", a: "Yes. We produce 3D animations and interactive content showing assembly, disassembly and system operation, based on technical data you provide and review." },
      { q: "Do you provide certified training programmes?", a: "No. We create visual and immersive training content that supports your organisation's training programmes; certification and approval remain with you and the relevant authorities." },
    ],
    visual: "blueprint",
    seo: {
      title: "Aerospace Visualisation & VR Training | Manuvantar",
      description: "Technical visualisation, 3D component simulations, training videos, VR familiarisation, engineering communication and digital twins for aviation and aerospace.",
      primaryKeyword: "aerospace technical visualisation",
      secondaryKeywords: ["aviation training videos", "aircraft component animation", "aerospace VR training", "aviation digital twin"],
    },
  },
  {
    slug: "media-entertainment",
    name: "Media & Entertainment",
    shortName: "Media & Entertainment",
    card: "2D and 3D animated series, cartoons and films for TV channels, OTT platforms, studios and production houses.",
    h1: "2D & 3D Animation Production for TV, OTT and Film",
    intro:
      "Broadcasters, streaming platforms, studios and production houses need animation partners who can deliver on schedule, keep characters consistent across episodes and finish to platform specifications. We produce 2D and 3D animated content through a complete in-house studio pipeline.",
    challenges: [
      { title: "Episodic schedules", text: "Series production needs reliable capacity to deliver episode after episode without the quality dropping." },
      { title: "Consistency at scale", text: "Characters, sets and style must stay the same across many episodes, artists and seasons." },
      { title: "Platform delivery", text: "Each broadcaster, OTT platform and cinema release has its own technical delivery requirements." },
    ],
    cta: { heading: "Developing an animated series or film?", text: "Tell us about the format, the episode count and the schedule." },
    faqs: [
      { q: "Do you produce complete animated episodes?", a: "Yes. We run the full pipeline from storyboard and layout through character development, animation, VFX and compositing to the final edit, sound and delivery." },
      { q: "Can you work on our existing IP and characters?", a: "Yes. We work from your scripts, character designs and style guides, and build production-ready assets that stay on-model across episodes." },
    ],
    visual: "turnaround",
    seo: {
      title: "Animation Production for TV, OTT & Film Studios | Manuvantar",
      description: "2D and 3D animated series, cartoons and films for broadcasters, OTT platforms, studios and production houses, from storyboard to final delivery.",
      primaryKeyword: "animation production company",
      secondaryKeywords: ["animated series for OTT", "cartoon series production", "2D 3D animation for TV", "animation outsourcing studio"],
    },
  },
  {
    slug: "industrial-commercial",
    name: "Other Industrial & Commercial Sectors",
    shortName: "Other Industries",
    card: "Tailored digital, technology, communication and automation solutions for other sectors.",
    h1: "Technology, Communication & Automation for Industrial and Commercial Businesses",
    intro:
      "Many organisations sit outside the sectors listed here but face the same needs: to communicate clearly, show complex products, digitise operations and reduce manual work. We tailor our capabilities to each organisation's requirements.",
    challenges: [
      { title: "Fragmented suppliers", text: "Branding, video, software and automation are often bought from different vendors who do not coordinate." },
      { title: "Manual operations", text: "Routine processes still depend on spreadsheets, email and repeated data entry." },
      { title: "Digital presence", text: "Websites and marketing material lag behind the actual capability of the business." },
    ],
    cta: { heading: "Not sure which capability fits?", text: "Describe the problem and we'll tell you honestly what would help." },
    faqs: [
      { q: "Do you work with industries not listed on this website?", a: "Yes. The industries listed are where we see common needs, but our services apply to many other industrial and commercial organisations." },
    ],
    visual: "layers",
    seo: {
      title: "Industrial & Commercial Technology Solutions | Manuvantar",
      description: "Branding, websites, applications, AI automation, industrial visualisation and digital twins tailored to industrial and commercial businesses.",
      primaryKeyword: "integrated technology solutions",
      secondaryKeywords: ["business process automation", "industrial marketing", "technology solutions company"],
    },
  },
];
