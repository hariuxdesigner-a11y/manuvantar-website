import type { Service } from "./types";

export const services: Service[] = [
  // ───────────────────────────── 01 COMMUNICATE
  {
    slug: "branding-print-digital-marketing",
    group: "communicate",
    name: "Branding, Print & Digital Marketing",
    shortName: "Branding & Marketing",
    card: "Corporate identity, brand guidelines, print collateral, digital campaigns and business presentations.",
    h1: "Branding, Print & Digital Marketing Services",
    intro:
      "A clear brand helps customers, partners and employees understand who you are and what you offer. We develop corporate identities and carry them consistently across print, digital channels, campaigns and everyday business communication.",
    why: {
      heading: "Consistency across every touchpoint",
      body: "Most organisations communicate through dozens of channels: brochures, product literature, proposals, social media, advertising, exhibitions and presentations. When each is produced separately, the brand fragments. We define the identity first, document it in usable guidelines, and then apply it across the material your teams actually use.",
    },
    offerings: [
      {
        title: "Brand identity",
        items: [
          "Corporate branding and brand identity",
          "Logo design",
          "Brand guidelines and usage systems",
        ],
      },
      {
        title: "Print & product literature",
        items: [
          "Brochures, catalogues and product literature",
          "Marketing collateral and corporate communication",
          "Print design and production support",
        ],
      },
      {
        title: "Digital marketing",
        items: [
          "Digital marketing planning and execution",
          "Social media content and campaigns",
          "Digital advertising creatives",
        ],
      },
      {
        title: "Business communication",
        items: [
          "Corporate presentations",
          "Sales and proposal documents",
          "Internal communication material",
        ],
      },
    ],
    value: [
      {
        title: "Recognisable",
        text: "A defined identity makes your organisation easier to recognise and remember across markets and channels.",
      },
      {
        title: "Reusable",
        text: "Guidelines and templates let internal teams and partners produce consistent material without starting from scratch.",
      },
      {
        title: "Technically literate",
        text: "Because we also work in engineering, software and visualisation, technical products are communicated accurately, not simplified until they are wrong.",
      },
    ],
    faqs: [
      {
        q: "Do you handle both design and printing?",
        a: "We design print material and provide production support, including file preparation and coordination with printers, so that what is printed matches what was approved.",
      },
      {
        q: "Can you work with our existing brand?",
        a: "Yes. Many projects extend an existing identity into new material or campaigns. Where the brand needs refreshing, we can audit it and recommend changes before redesigning anything.",
      },
      {
        q: "Do you run digital marketing campaigns as well as create the content?",
        a: "We plan campaigns, produce social media content and advertising creatives, and can support execution across digital channels. The scope is agreed per project.",
      },
    ],
    related: ["explainer-video-production", "website-development-maintenance", "2d-3d-animation-visualisation"],
    visual: "letterforms",
    seo: {
      title: "Branding, Print & Digital Marketing Services | Manuvantar",
      description:
        "Corporate branding, brand identity design, print design, product literature, social media and digital marketing services from Manuvantar Technologies, Hyderabad.",
      primaryKeyword: "branding services",
      secondaryKeywords: [
        "corporate branding",
        "brand identity design",
        "print design services",
        "digital marketing services",
        "social media marketing",
        "marketing communication",
      ],
    },
  },
  {
    slug: "explainer-video-production",
    group: "communicate",
    name: "Explainer Videos & Audio-Video Production",
    shortName: "Explainer Videos & AV",
    card: "Corporate, product, technical and training videos, from script and motion graphics to edit and sound.",
    h1: "Explainer Video & Audio-Video Production",
    intro:
      "Some products, technologies and processes are difficult to explain in text. Video combines narration, motion graphics, animation and footage to show how something works in a few minutes, in a format people actually watch.",
    why: {
      heading: "Complex subjects, explained clearly",
      body: "Our video work focuses on explanation: what a product does, how a process runs, why a technology matters. We work from the subject matter outwards, developing a script that is technically accurate, then choosing the right mix of animation, motion graphics, live footage and sound to carry it.",
    },
    offerings: [
      {
        title: "Explainer videos",
        items: [
          "Corporate explainer videos",
          "Product explainer videos",
          "Technical explainer videos",
        ],
      },
      {
        title: "Industrial & training",
        items: [
          "Industrial process videos",
          "Training and educational videos",
          "Product demonstrations",
        ],
      },
      {
        title: "Corporate film",
        items: [
          "Corporate films",
          "Motion graphics and visual storytelling",
          "Event and presentation videos",
        ],
      },
      {
        title: "Post-production & audio",
        items: [
          "Video editing and post-production",
          "Audio production and sound design",
          "Voice-over coordination and mixing",
        ],
      },
    ],
    value: [
      {
        title: "Faster understanding",
        text: "A short, well-structured video can replace a long explanation in sales meetings, onboarding and support.",
      },
      {
        title: "Consistent message",
        text: "Every viewer receives the same accurate explanation, whether it is a customer, a trainee or an investor.",
      },
      {
        title: "Reusable assets",
        text: "Animation and footage produced for one video can be repurposed for social media, presentations, websites and exhibitions.",
      },
    ],
    faqs: [
      {
        q: "How long should an explainer video be?",
        a: "It depends on the audience and purpose. Product and corporate explainers are often between one and three minutes; training and technical videos can be longer and are frequently split into short modules.",
      },
      {
        q: "Do you write the script?",
        a: "Yes. We develop the script and storyboard with your subject-matter experts so the content is accurate before production begins.",
      },
      {
        q: "Can you combine animation with filmed footage?",
        a: "Yes. Many technical and industrial videos combine 2D or 3D animation with live footage, motion graphics and narration.",
      },
    ],
    related: ["2d-3d-animation-visualisation", "branding-print-digital-marketing", "ar-vr-development"],
    visual: "frames",
    seo: {
      title: "Explainer Video & Corporate Video Production | Manuvantar",
      description:
        "Explainer video production for corporate, product, technical, industrial and training content, including motion graphics, editing, post-production and sound design.",
      primaryKeyword: "explainer video production",
      secondaryKeywords: [
        "corporate video production",
        "product videos",
        "industrial video production",
        "technical animation videos",
        "training video production",
      ],
    },
  },

  // ───────────────────────────── 02 VISUALISE
  {
    slug: "2d-3d-animation-visualisation",
    group: "visualise",
    name: "2D & 3D Animation, VFX and Visualisation",
    shortName: "2D & 3D Animation",
    card: "Full animation production: storyboard, layout, characters, 2D/3D animation, VFX, compositing and post-production, plus product and architectural visualisation.",
    h1: "2D & 3D Animation Studio Pipeline: Storyboard to Final Delivery",
    intro:
      "We run the complete animation pipeline in-house: from the first storyboard frame, through layout, character development, animation, visual effects and compositing, to the final edit, colour and sound. The same pipeline powers product animation, industrial and engineering visualisation, and architectural walkthroughs.",
    why: {
      heading: "One pipeline, from first sketch to final frame",
      body: "Animation is a chain of specialist stages, and quality is lost at every handover between vendors. Keeping storyboard, layout, character, animation, VFX, compositing and post-production under one roof means decisions made at the start carry through to the end. Each stage has a review point, so you approve the story before anything is animated, and the motion before anything is rendered.",
    },
    pipeline: {
      heading: "The animation production pipeline",
      intro: "Every project moves through the same seven stages, with a review and approval point at each one.",
      steps: [
        { title: "Storyboard", glyph: "storyboard", text: "The script becomes a sequence of drawn panels showing every shot, then a timed animatic with scratch voice and music.", items: ["Script breakdown", "Storyboard panels", "Animatic"] },
        { title: "Layout", glyph: "layout", text: "Camera angles, framing, staging and timing are blocked out in 2D or 3D space, so every shot is planned before production.", items: ["Camera and staging", "Set and scene layout", "Shot timing"] },
        { title: "Character", glyph: "character", text: "Characters, products and props are designed, then built for animation: modelled, textured and rigged with controls.", items: ["Character design", "3D modelling and texturing", "Rigging"] },
        { title: "Animation", glyph: "animation", text: "Characters, mechanisms and cameras are brought to life, in 2D frame-by-frame or rigged, or in fully 3D keyframe animation.", items: ["2D animation", "3D character animation", "Product and mechanical animation"] },
        { title: "VFX", glyph: "vfx", text: "Effects that would be impossible or impractical to capture: particles, fluids, smoke, fire, energy, holograms and simulations.", items: ["Particles and simulations", "Fluids, smoke and fire", "Motion graphics FX"] },
        { title: "Compositing", glyph: "compositing", text: "Rendered layers, effects and live footage are combined into finished shots, with lighting, depth and colour matched.", items: ["Multi-pass compositing", "Green-screen integration", "Shot finishing"] },
        { title: "Post-production", glyph: "post", text: "The final edit, colour grade, titles, sound design, voice-over and music mix, delivered in every format you need.", items: ["Edit and colour grade", "Sound design and mix", "Mastering and delivery"] },
      ],
    },
    offerings: [
      {
        title: "Pre-production",
        items: ["Scriptwriting support", "Storyboarding and animatics", "Layout and previsualisation", "Art direction and style frames"],
      },
      {
        title: "Character & asset development",
        items: ["2D and 3D character design", "3D modelling and texturing", "Character and mechanical rigging", "Environment and prop creation"],
      },
      {
        title: "Animation & VFX",
        items: ["2D animation", "3D character animation", "3D product animation and simulations", "VFX, particles and simulations", "Compositing"],
      },
      {
        title: "Visualisation & post",
        items: ["Industrial and engineering animation", "3D walkthroughs and architectural visualisation", "Technical and process visualisation", "Editing, colour, sound and delivery"],
      },
    ],
    value: [
      {
        title: "Approve before you invest",
        text: "Storyboards, animatics and layout let you approve story, pacing and camera before costly animation and rendering begin.",
      },
      {
        title: "Consistent quality",
        text: "One team carries the visual style from character design through VFX and compositing to the final grade.",
      },
      {
        title: "Assets that keep working",
        text: "Characters, models and rigs built once can be reused in sequels, social cuts, AR/VR experiences and digital twins.",
      },
    ],
    faqs: [
      {
        q: "What are the stages of animation production?",
        a: "A typical pipeline runs storyboard and animatic, layout, character and asset development (design, modelling, texturing and rigging), animation, VFX, compositing and post-production (edit, colour, sound and delivery). We review and approve each stage with you before moving to the next.",
      },
      {
        q: "Do you do both 2D and 3D animation?",
        a: "Yes. We produce 2D animation, 3D animation and hybrid work that combines both, and we recommend a style based on the audience, message and budget.",
      },
      {
        q: "Can you design and animate original characters?",
        a: "Yes. We design characters from brief to final model sheet, then build and rig them for 2D or 3D animation so they can be reused across a series or campaign.",
      },
      {
        q: "Can you work from our CAD files?",
        a: "Yes. Where CAD or engineering data is available we use it as the basis for accurate product and industrial animation. Where it is not, we model from drawings, photographs and reference material.",
      },
      {
        q: "Do you add VFX to live-action footage?",
        a: "Yes. We composite 3D elements, effects and graphics into filmed footage, including tracking, green-screen integration and colour matching.",
      },
    ],
    related: ["explainer-video-production", "ar-vr-development", "digital-twin-solutions"],
    visual: "wireframe",
    seo: {
      title: "2D & 3D Animation, VFX & Compositing Studio | Manuvantar",
      description:
        "2D and 3D animation production: storyboard, layout, character design and rigging, animation, VFX, compositing and post-production, plus 3D visualisation.",
      primaryKeyword: "3D animation services",
      secondaryKeywords: [
        "2D animation services",
        "storyboard and animatic",
        "character animation",
        "VFX and compositing",
        "animation post-production",
        "3D product animation",
        "industrial animation",
        "3D walkthrough services",
      ],
    },
  },
  {
    slug: "ar-vr-development",
    group: "visualise",
    name: "Augmented Reality & Virtual Reality",
    shortName: "AR & VR",
    card: "AR applications, VR training environments, interactive 3D and immersive product demonstrations.",
    h1: "AR & VR Development and Immersive Experiences",
    intro:
      "Augmented and virtual reality let people interact with products, spaces and procedures rather than only watching them. A trainee can rehearse a task, a buyer can place equipment in their own facility, and a student can explore a structure in three dimensions.",
    why: {
      heading: "From watching to doing",
      body: "Immersive technology is most useful where hands-on access is expensive, risky, distant or impossible. We design AR and VR experiences around a specific learning, sales or demonstration objective, and choose the device and platform to suit who will use it and where.",
    },
    offerings: [
      {
        title: "Augmented Reality",
        items: [
          "Augmented Reality applications",
          "AR-based product visualisation",
          "Interactive product overlays and guides",
        ],
      },
      {
        title: "Virtual Reality",
        items: [
          "Virtual Reality experiences",
          "Virtual training environments",
          "VR-based learning and training",
        ],
      },
      {
        title: "Interactive 3D",
        items: [
          "Interactive 3D experiences",
          "Interactive simulations",
          "Web-based 3D product viewers",
        ],
      },
      {
        title: "Immersive demonstrations",
        items: [
          "Immersive product demonstrations",
          "Virtual product presentations",
          "Exhibition and showroom experiences",
        ],
      },
    ],
    value: [
      {
        title: "Safe practice",
        text: "Trainees can repeat procedures in a virtual environment before working with real equipment.",
      },
      {
        title: "Products anywhere",
        text: "Show large or complex products at true scale without shipping them to a customer or exhibition.",
      },
      {
        title: "Better retention",
        text: "Interactive, spatial learning gives people a more concrete understanding of how things fit and work.",
      },
    ],
    faqs: [
      {
        q: "Which devices do your AR and VR experiences run on?",
        a: "We select the platform per project. AR experiences commonly run on smartphones and tablets; VR experiences run on standalone or PC-connected headsets. Interactive 3D can also run in a web browser without special hardware.",
      },
      {
        q: "Can existing 3D models be reused in AR or VR?",
        a: "Often, yes. Models created for animation or engineering can usually be optimised for real-time use, which reduces cost and keeps visuals consistent.",
      },
      {
        q: "Is VR training a replacement for practical training?",
        a: "It is usually a complement. VR is well suited to familiarisation, procedure rehearsal and situations that are difficult to recreate, while hands-on training remains important.",
      },
    ],
    related: ["2d-3d-animation-visualisation", "digital-twin-solutions", "application-development-maintenance"],
    visual: "stereo",
    seo: {
      title: "AR & VR Development and VR Training Solutions | Manuvantar",
      description:
        "Augmented Reality and Virtual Reality development: AR applications, VR training solutions, interactive 3D experiences and immersive product demonstrations.",
      primaryKeyword: "AR VR development",
      secondaryKeywords: [
        "Augmented Reality development",
        "AR application development",
        "Virtual Reality development",
        "VR training solutions",
        "immersive technology solutions",
        "interactive 3D experiences",
      ],
    },
  },

  // ───────────────────────────── 03 ENGINEER
  {
    slug: "engineering-solutions",
    group: "engineer",
    name: "Engineering Solutions",
    shortName: "Engineering Solutions",
    card: "Engineering design support, technical documentation, engineering visualisation and simulations.",
    h1: "Engineering Solutions: Design Support, Visualisation & Documentation",
    intro:
      "Engineering teams produce valuable knowledge that is often locked in drawings, specifications and the heads of a few experts. We support engineering work directly and help make it usable by everyone else who depends on it.",
    why: {
      heading: "Engineering knowledge, made usable",
      body: "We provide engineering design support alongside the visualisation, documentation and digital tools that let designs be reviewed, manufactured, sold, installed and maintained. Scope is defined with your engineering team for each project.",
    },
    offerings: [
      {
        title: "Design support",
        items: [
          "Engineering design support",
          "Product design and development support",
          "Design review visualisation",
        ],
      },
      {
        title: "Visualisation & simulation",
        items: [
          "Engineering visualisation",
          "Engineering simulations and demonstrations",
          "Technical and industrial process visualisation",
        ],
      },
      {
        title: "Technical documentation",
        items: [
          "Technical documentation and communication",
          "Illustrated assembly and maintenance content",
          "Operating and training material",
        ],
      },
      {
        title: "Engineering-focused digital solutions",
        items: [
          "Configurators and technical tools",
          "Digital product information",
          "Integration with visualisation and training",
        ],
      },
    ],
    value: [
      {
        title: "Shared understanding",
        text: "Visual and well-structured documentation helps engineering, manufacturing, sales and service teams work from the same information.",
      },
      {
        title: "Fewer interpretation errors",
        text: "Clear illustrated procedures and visual design reviews reduce the room for misunderstanding drawings.",
      },
      {
        title: "Connected to the rest",
        text: "Engineering output can flow directly into animation, AR/VR training, digital twins and software.",
      },
    ],
    faqs: [
      {
        q: "What kind of engineering support do you provide?",
        a: "We provide design support, visualisation, simulation for demonstration, and technical documentation. The specific scope, tools and responsibilities are agreed with your engineering team at the start of each project.",
      },
      {
        q: "Can you turn engineering drawings into training or maintenance material?",
        a: "Yes. We convert drawings and CAD data into illustrated procedures, animations and interactive content for operators, technicians and customers.",
      },
    ],
    related: ["product-development-automation", "digital-twin-solutions", "2d-3d-animation-visualisation"],
    visual: "blueprint",
    seo: {
      title: "Engineering Solutions & Technical Documentation | Manuvantar",
      description:
        "Engineering design support, engineering visualisation, simulations, technical documentation and industrial process visualisation.",
      primaryKeyword: "engineering solutions",
      secondaryKeywords: [
        "engineering design support",
        "engineering visualisation",
        "technical documentation",
        "industrial engineering services",
      ],
    },
  },
  {
    slug: "product-development-automation",
    group: "engineer",
    name: "Product Development & Product Automation",
    shortName: "Product Development",
    card: "Digital and physical product development support, prototyping, simulation and workflow automation.",
    h1: "Product Development, Prototyping & Product Automation",
    intro:
      "Developing a product involves many disciplines: design, engineering, prototyping, demonstration, software and long-term support. We help organisations move products through these stages and keep improving them afterwards.",
    why: {
      heading: "Develop, demonstrate, improve",
      body: "We support digital product development and the engineering, prototyping and visualisation around physical products. Where repetitive steps slow a product or the processes around it, we automate them. After launch, we maintain and enhance what we have built.",
    },
    offerings: [
      {
        title: "Product development",
        items: [
          "Digital product development",
          "Product design and development",
          "Product engineering support",
        ],
      },
      {
        title: "Prototyping & simulation",
        items: [
          "Product prototyping and visualisation",
          "Product simulations",
          "Product demonstration systems",
        ],
      },
      {
        title: "Automation",
        items: [
          "Product automation",
          "Workflow automation",
          "Automated testing and reporting support",
        ],
      },
      {
        title: "Ongoing improvement",
        items: [
          "Digital product enhancements",
          "Ongoing product maintenance and support",
          "Feature roadmaps",
        ],
      },
    ],
    value: [
      {
        title: "Earlier feedback",
        text: "Visual prototypes and simulations let stakeholders and customers respond to a product before major investment.",
      },
      {
        title: "Less manual work",
        text: "Automating repetitive product and workflow tasks frees teams for work that needs judgement.",
      },
      {
        title: "One partner, full lifecycle",
        text: "The same team can design, visualise, build, demonstrate and support the product.",
      },
    ],
    faqs: [
      {
        q: "Do you develop physical or digital products?",
        a: "Both, in different ways. We develop digital products end to end, and we support physical product development with design support, prototyping visualisation, simulation and demonstration systems.",
      },
      {
        q: "What does product automation mean in practice?",
        a: "It means automating repetitive steps in a product or in the processes around it, such as data handling, configuration, testing support, reporting or routine workflows. We scope it around the steps that take the most manual effort.",
      },
    ],
    related: ["engineering-solutions", "application-development-maintenance", "ai-agents-intelligent-automation"],
    visual: "layers",
    seo: {
      title: "Product Development, Engineering & Automation | Manuvantar",
      description:
        "Product development services: digital product development, product engineering support, prototyping, product simulation, product automation and ongoing maintenance.",
      primaryKeyword: "product development services",
      secondaryKeywords: [
        "product engineering",
        "product automation",
        "product simulation",
        "digital product development",
      ],
    },
  },
  {
    slug: "digital-twin-solutions",
    group: "engineer",
    name: "Digital Twin Solutions",
    shortName: "Digital Twins",
    card: "Asset, component, facility, process and enterprise digital twins with connected operational visualisation.",
    h1: "Digital Twin Solutions for Assets, Facilities and Operations",
    intro:
      "A digital twin is a digital representation of a physical asset, facility, system or process, connected to information about how it is built and how it operates. It gives teams one place to see, understand and plan around something physical.",
    why: {
      heading: "Physical assets, made visible",
      body: "Information about equipment and facilities is usually scattered across drawings, manuals, spreadsheets and operational systems. A digital twin brings it together around an accurate 3D representation. We define the scope of each twin with you, from a single component to an entire facility, and connect the operational data that is available and appropriate for the purpose.",
    },
    offerings: [
      {
        title: "Asset & component twins",
        items: ["Asset digital twins", "Component digital twins", "3D digital representations"],
      },
      {
        title: "Facility twins",
        items: ["Facility digital twins", "Spatial navigation and asset location", "Facility information models"],
      },
      {
        title: "System & process twins",
        items: [
          "System and process digital twins",
          "Process flow visualisation",
          "Enterprise digital twins",
        ],
      },
      {
        title: "Operational visualisation",
        items: [
          "Connected operational visualisation",
          "Digital twin-based monitoring concepts",
          "Simulation concepts for planning and training",
        ],
      },
    ],
    value: [
      {
        title: "One source of context",
        text: "Teams see equipment, documentation and available data together, in their physical context.",
      },
      {
        title: "Plan with confidence",
        text: "Changes to layouts, processes or equipment can be explored digitally before they are made physically.",
      },
      {
        title: "Train and communicate",
        text: "The same twin supports onboarding, maintenance planning and stakeholder communication.",
      },
    ],
    faqs: [
      {
        q: "What is a digital twin?",
        a: "A digital twin is a digital representation of a physical object, facility, system or process that is linked to information about it. Twins range from a detailed 3D model with documentation to representations connected to operational data.",
      },
      {
        q: "Does a digital twin require IoT sensors?",
        a: "Not necessarily. Many useful twins start with accurate 3D geometry, asset information and documentation. Connections to live operational data can be added where the data exists and the use case justifies it, and are scoped per project.",
      },
      {
        q: "Where should we start?",
        a: "Usually with one high-value asset, line or area and a clearly defined question the twin should help answer. That keeps the first phase focused and shows whether to extend it.",
      },
    ],
    related: ["engineering-solutions", "2d-3d-animation-visualisation", "application-development-maintenance"],
    visual: "contour",
    seo: {
      title: "Digital Twin Solutions & Development | Manuvantar",
      description:
        "Digital twin solutions for assets, components, facilities and processes: 3D digital representations and connected operational visualisation.",
      primaryKeyword: "digital twin solutions",
      secondaryKeywords: [
        "digital twin development",
        "industrial digital twins",
        "asset digital twins",
        "facility digital twins",
        "digital twin technology",
      ],
    },
  },

  // ───────────────────────────── 04 BUILD & AUTOMATE
  {
    slug: "website-development-maintenance",
    group: "build",
    name: "Website Development & Maintenance",
    shortName: "Websites",
    card: "Corporate, enterprise and e-commerce websites: responsive, fast, secure and maintained over time.",
    h1: "Website Design, Development & Maintenance",
    intro:
      "Your website is often the first serious look a prospective client, partner or employee takes at your organisation. We design and develop websites that are clear, fast and easy to maintain, and we look after them once they are live.",
    why: {
      heading: "Built to be used and maintained",
      body: "A good website is structured around what visitors need to find and do. We plan information architecture and SEO-friendly structure first, design responsive layouts that work on every screen, and build on maintainable technology so content can be updated without rebuilding the site.",
    },
    offerings: [
      {
        title: "Website development",
        items: [
          "Corporate website development",
          "Business and enterprise websites",
          "Responsive website design and development",
        ],
      },
      {
        title: "Redesign & e-commerce",
        items: ["Website redesign", "E-commerce website development", "Content migration"],
      },
      {
        title: "Performance & SEO",
        items: [
          "Website performance optimisation",
          "SEO-friendly website architecture",
          "Accessibility improvements",
        ],
      },
      {
        title: "Security & maintenance",
        items: [
          "Website security and maintenance",
          "Website updates and ongoing support",
          "Hosting and deployment support",
        ],
      },
    ],
    value: [
      {
        title: "Responsive",
        text: "Layouts are designed for phones, tablets, laptops and large displays, not just shrunk to fit.",
      },
      {
        title: "Findable",
        text: "Semantic structure, metadata and internal linking support search visibility from launch.",
      },
      {
        title: "Maintainable",
        text: "Clean, documented code and editable content keep the site useful long after launch.",
      },
    ],
    faqs: [
      {
        q: "Do you offer ongoing website maintenance?",
        a: "Yes. We provide updates, security maintenance, performance monitoring and content support under an agreed maintenance arrangement.",
      },
      {
        q: "Can you redesign our existing website without losing search rankings?",
        a: "A redesign carries some SEO risk. We reduce it by mapping existing URLs, setting up redirects, preserving useful content and checking metadata and structure before launch.",
      },
      {
        q: "Will we be able to update the content ourselves?",
        a: "Yes. We structure content so that it can be managed by your team, and can connect a content management system where needed.",
      },
    ],
    related: ["application-development-maintenance", "branding-print-digital-marketing", "ai-agents-intelligent-automation"],
    visual: "grid",
    seo: {
      title: "Website Development, Design & Maintenance | Manuvantar",
      description:
        "Corporate, enterprise and e-commerce website development: responsive design, performance, SEO-friendly architecture, security and maintenance.",
      primaryKeyword: "website development company",
      secondaryKeywords: [
        "website design and development",
        "responsive website development",
        "corporate website development",
        "website maintenance services",
        "e-commerce development",
      ],
    },
  },
  {
    slug: "application-development-maintenance",
    group: "build",
    name: "Application Development & Maintenance",
    shortName: "Applications",
    card: "Custom web and business applications, integrations, UI/UX, upgrades and long-term support.",
    h1: "Custom Application Development & Maintenance",
    intro:
      "Off-the-shelf software rarely fits the way a specific organisation works. Custom applications can streamline business operations, replace spreadsheets and manual handovers, and connect systems that do not talk to each other.",
    why: {
      heading: "Software shaped around your operations",
      body: "We start with the process the application must support: who uses it, what information moves, and where time is lost. From there we design the interface, build the application, integrate it with existing systems and support it as requirements change.",
    },
    offerings: [
      {
        title: "Custom development",
        items: [
          "Custom application development",
          "Web application development",
          "Business and enterprise applications",
        ],
      },
      {
        title: "Design",
        items: ["Application UI and UX", "Workflow and data modelling", "Prototyping and user testing"],
      },
      {
        title: "Integration",
        items: [
          "Application integration",
          "API development",
          "Data migration from legacy tools",
        ],
      },
      {
        title: "Maintenance",
        items: [
          "Application maintenance and support",
          "Application upgrades and optimisation",
          "Security updates",
        ],
      },
    ],
    value: [
      {
        title: "Streamlined operations",
        text: "Replace manual steps and disconnected tools with one application designed for the job.",
      },
      {
        title: "Productive teams",
        text: "Interfaces designed around real tasks reduce training time and errors.",
      },
      {
        title: "Room to grow",
        text: "Scalable architecture and ongoing support let the application evolve with the organisation.",
      },
    ],
    faqs: [
      {
        q: "Should we build a custom application or buy existing software?",
        a: "If a product already fits your process well, buying is often better. Custom development makes sense when your process is distinctive, when several tools need to be connected, or when existing software forces costly workarounds. We can help you assess this before committing.",
      },
      {
        q: "Do you maintain applications you did not build?",
        a: "We can, after an initial technical review to understand the code, architecture and risks.",
      },
    ],
    related: ["website-development-maintenance", "ai-agents-intelligent-automation", "product-development-automation"],
    visual: "modules",
    seo: {
      title: "Custom Application & Software Development | Manuvantar",
      description:
        "Custom application development, web application development, enterprise applications, UI/UX, integration, and application maintenance and support.",
      primaryKeyword: "application development services",
      secondaryKeywords: [
        "custom software development",
        "web application development",
        "enterprise application development",
        "application maintenance",
      ],
    },
  },
  {
    slug: "ai-agents-intelligent-automation",
    group: "build",
    name: "AI Agents & Intelligent Automation",
    shortName: "AI Agents & Automation",
    card: "Business-specific AI agents, conversational AI, AI-powered workflows and process automation.",
    h1: "AI Agent Development & Intelligent Automation",
    intro:
      "AI agents are software assistants that can understand requests, retrieve information and carry out defined tasks within a business process. Used well, they take on repetitive work and make information easier to reach.",
    why: {
      heading: "Practical AI, scoped to real work",
      body: "We design AI agents and automations around specific, well-understood tasks: answering questions from approved documentation, routing requests, preparing drafts, or moving information between systems. Each solution is scoped with clear boundaries, human oversight where it matters, and integrations confirmed during the project.",
    },
    offerings: [
      {
        title: "AI agents",
        items: ["AI agent development", "Business-specific AI agents", "Conversational AI solutions"],
      },
      {
        title: "Intelligent automation",
        items: ["AI-powered workflows", "Intelligent automation", "Process automation"],
      },
      {
        title: "Operations",
        items: [
          "AI-assisted business operations",
          "Automated customer and employee interactions",
          "Information retrieval from internal knowledge",
        ],
      },
      {
        title: "Integration",
        items: ["AI integrations with existing systems", "Evaluation and monitoring", "Ongoing tuning and support"],
      },
    ],
    value: [
      {
        title: "Customer and employee support",
        text: "Answer common questions consistently, from approved information, at any hour.",
      },
      {
        title: "Information retrieval",
        text: "Help staff find answers across documents, policies and systems without searching manually.",
      },
      {
        title: "Operational workflows",
        text: "Automate repetitive steps such as classification, data entry, routing and first drafts.",
      },
    ],
    faqs: [
      {
        q: "What can an AI agent do for our business?",
        a: "Common applications include answering customer or employee questions from approved content, searching internal knowledge, triaging and routing requests, preparing first drafts, and automating repetitive data tasks. What is appropriate depends on your processes and data.",
      },
      {
        q: "How do you keep AI agents accurate and safe?",
        a: "We limit agents to defined tasks and approved sources, add human review where decisions matter, and test them against realistic scenarios before and after launch.",
      },
      {
        q: "Can AI agents connect to our existing systems?",
        a: "Often, yes, depending on what those systems allow. Integrations are assessed and confirmed during scoping rather than assumed.",
      },
    ],
    related: ["application-development-maintenance", "product-development-automation", "website-development-maintenance"],
    visual: "nodes",
    seo: {
      title: "AI Agent Development & AI Automation | Manuvantar",
      description:
        "AI agent development and intelligent automation: business-specific AI agents, conversational AI, AI-powered workflows and business process automation.",
      primaryKeyword: "AI agent development",
      secondaryKeywords: [
        "AI automation solutions",
        "intelligent automation",
        "AI-powered business solutions",
        "conversational AI",
        "business process automation",
      ],
    },
  },
  // ───────────────────────────── 05 CONSTRUCT
  {
    slug: "3d-concrete-printing",
    group: "construct",
    name: "3D Concrete Printing for Houses & Structures",
    shortName: "3D Concrete Printing",
    card: "3D concrete printed houses and structures, from concept, design and engineering through print preparation to actual printing and finishing.",
    h1: "3D Concrete Printed Houses: From Concept to Actual Printing",
    intro:
      "3D concrete printing builds walls layer by layer from a digital model, using a printable concrete mix extruded by a large-format construction printer. We take a house or structure through every stage: the first concept, print-ready design, engineering and print preparation, the actual printing, and finishing.",
    why: {
      heading: "Designed for the printer from the first sketch",
      body: "A printed building is not a conventional design that happens to be printed. Wall geometry, layer heights, openings, reinforcement and services all have to be planned around the print path. Designing for printing from day one avoids costly redesign later and makes the most of what printing does well, such as curved walls, integrated cavities and complex forms. Statutory approvals and local building codes are addressed for each project with the relevant consultants and authorities.",
    },
    pipeline: {
      heading: "From concept to actual printing",
      intro: "One digital model carries the project through all six stages, from the first sketch to the printed walls.",
      steps: [
        { title: "Concept", glyph: "concept", text: "We review the site, brief and budget, assess whether printing suits the project, and develop concept options and massing.", items: ["Site and brief review", "Feasibility for printing", "Concept options"] },
        { title: "Design", glyph: "design", text: "The architectural design is developed for printing, then shown in 3D renders and walkthroughs so you can approve it before anything is built.", items: ["Print-ready architectural design", "3D visualisation and walkthroughs", "Design approval"] },
        { title: "Engineering", glyph: "engineering", text: "Structural design is coordinated with engineers. Wall build-ups, reinforcement and services are detailed, and the model is sliced into print paths.", items: ["Structural coordination", "Wall and reinforcement detailing", "Slicing and print-path generation"] },
        { title: "Printing", glyph: "printer", text: "The printer is set up and calibrated, and walls are printed layer by layer from the digital model, on site or as prefabricated elements depending on the project.", items: ["Printer setup and calibration", "Layer-by-layer printing", "In-process quality checks"] },
        { title: "Reinforce & services", glyph: "reinforce", text: "Reinforcement, lintels and the planned cavities for electrical and plumbing are completed, and the structure is tied into foundations and roof.", items: ["Reinforcement and lintels", "Electrical and plumbing routes", "Roof and slab connections"] },
        { title: "Finish & handover", glyph: "finish", text: "Openings, finishes and fittings are completed, and the project is documented and handed over.", items: ["Doors, windows and finishes", "Documentation", "Handover"] },
      ],
    },
    offerings: [
      {
        title: "Concept & design",
        items: ["Concept design for printed houses", "Print-optimised architectural design", "3D visualisation and walkthroughs"],
      },
      {
        title: "Engineering & preparation",
        items: ["Structural coordination", "Reinforcement and services detailing", "Slicing and print-path generation", "Print simulation"],
      },
      {
        title: "Printing",
        items: ["3D concrete printing of walls and structural elements", "On-site or prefabricated printing", "Print quality monitoring"],
      },
      {
        title: "Completion",
        items: ["Integration of reinforcement and services", "Finishing works", "Documentation and handover"],
      },
    ],
    value: [
      {
        title: "Design freedom",
        text: "Curved walls, organic forms and integrated cavities that are difficult or costly with conventional formwork.",
      },
      {
        title: "Less formwork, less waste",
        text: "Material is placed only where the design needs it, which can reduce formwork and on-site waste.",
      },
      {
        title: "One digital thread",
        text: "The same model drives visualisation, engineering and the printer, so what you approve on screen is what gets printed.",
      },
    ],
    faqs: [
      {
        q: "What is 3D concrete printing?",
        a: "3D concrete printing is a construction method in which a large-format printer extrudes a specially designed concrete mix layer by layer, following print paths generated from a digital 3D model, to build walls and structural elements.",
      },
      {
        q: "How long does it take to print a house?",
        a: "It depends on the size and design of the house, the printer and the site conditions. Printing the walls can be considerably quicker than conventional wall construction, but the full project also includes design, approvals, foundations, roofing and finishing. We provide a schedule for each project.",
      },
      {
        q: "Are 3D printed houses structurally safe?",
        a: "Structural design is carried out with qualified engineers, and each project follows the building regulations and approval process that apply in its location. Requirements vary by region, so we address them project by project.",
      },
      {
        q: "Which parts of the house are printed?",
        a: "Typically the walls are printed. Foundations, floor slabs and roofs are usually built with conventional methods, and reinforcement, doors, windows and services are integrated into the printed walls.",
      },
      {
        q: "Can you print a custom design?",
        a: "Yes. Custom and curved designs are possible within the printer's build envelope and the structural design. We review your design and adapt it for printing.",
      },
    ],
    related: ["2d-3d-animation-visualisation", "engineering-solutions", "digital-twin-solutions"],
    visual: "printing",
    seo: {
      title: "3D Concrete Printed Houses | Concept to Printing | Manuvantar",
      description:
        "3D concrete printed houses and structures: concept, print-ready design, engineering and print preparation, actual printing, reinforcement and finishing.",
      primaryKeyword: "3D concrete printing",
      secondaryKeywords: [
        "3D printed houses",
        "3D printed homes India",
        "construction 3D printing",
        "3D concrete printing company",
        "additive construction",
      ],
    },
  },
];
