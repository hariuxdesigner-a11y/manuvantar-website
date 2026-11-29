import type { Connection } from "./types";

/**
 * The service ↔ industry map.
 * Every pairing here is a genuine use case. A service appears on an industry page,
 * and an industry on a service page, ONLY when a connection exists below.
 * `featured` connections are shown on the homepage.
 */
export const connections: Connection[] = [
  // ── Branding, Print & Digital Marketing
  { service: "branding-print-digital-marketing", industry: "information-technology", title: "Positioning technical products", text: "Brand identity, product literature and campaigns that explain what a software product does and who it is for." },
  { service: "branding-print-digital-marketing", industry: "engineering-manufacturing", title: "Catalogues and exhibition material", text: "Product catalogues, technical brochures and trade-show material that present engineered products accurately." },
  { service: "branding-print-digital-marketing", industry: "pharmaceuticals", title: "Product and corporate literature", text: "Corporate identity, product literature and communication material prepared for your medical and regulatory review." },
  { service: "branding-print-digital-marketing", industry: "real-estate-infrastructure", title: "Project branding and launch campaigns", text: "Project identities, brochures, hoardings and digital campaigns from pre-launch through sales." },
  { service: "branding-print-digital-marketing", industry: "hospitals-healthcare-institutions", title: "Patient-facing communication", text: "Signage, service brochures and digital content that help patients and families understand and navigate services." },
  { service: "branding-print-digital-marketing", industry: "education-elearning", title: "Institution and programme marketing", text: "Brand identity, prospectuses and admissions campaigns for institutions and courses." },
  { service: "branding-print-digital-marketing", industry: "industrial-commercial", title: "A coherent brand", text: "Identity systems and marketing material that reflect the real capability of the business." },

  // ── Explainer Videos & AV
  { service: "explainer-video-production", industry: "information-technology", title: "Software explainer videos", text: "Short videos that show the problem a product solves and how users work with it, for websites, sales and onboarding." },
  { service: "explainer-video-production", industry: "engineering-manufacturing", title: "Industrial process videos", text: "Videos combining footage and animation to explain manufacturing processes, plant capability and equipment operation." },
  { service: "explainer-video-production", industry: "pharmaceuticals", title: "Process and GMP training videos", text: "Consistent training videos for manufacturing, quality and handling procedures, structured into short modules." },
  { service: "explainer-video-production", industry: "medical-technology-healthcare", title: "Product and procedure explainers", text: "Videos that explain device use and procedure steps to clinicians, distributors and sales teams." },
  { service: "explainer-video-production", industry: "hospitals-healthcare-institutions", title: "Patient information and staff onboarding", text: "Videos that prepare patients for procedures and help new staff learn systems and protocols." },
  { service: "explainer-video-production", industry: "education-elearning", title: "E-learning video modules", text: "Lecture support, explainer and course videos designed for online and blended learning." },
  { service: "explainer-video-production", industry: "research-development-laboratories", title: "Research explainers", text: "Videos that communicate research aims and findings to funders, partners and the public." },
  { service: "explainer-video-production", industry: "aviation-aerospace", title: "Training and familiarisation videos", text: "Structured video content that supports technical and procedural training programmes." },

  // ── 2D & 3D Animation
  { service: "3d-product-animation-simulation", industry: "engineering-manufacturing", title: "3D simulations of machines and processes", text: "Accurate 3D simulations that show how machinery operates, how assemblies fit and how production processes flow, for sales, training and design review.", featured: true, visual: "wireframe" },
  { service: "3d-product-animation-simulation", industry: "pharmaceuticals", title: "Mechanism-of-action animation", text: "3D animation that shows how a drug works at molecular and cellular level, developed with your scientific team." },
  { service: "3d-product-animation-simulation", industry: "real-estate-infrastructure", title: "3D walkthroughs before construction", text: "Architectural walkthroughs and renders that let buyers, investors and authorities see a project before it is built." },
  { service: "3d-product-animation-simulation", industry: "medical-technology-healthcare", title: "Medical device visualisation", text: "3D animation of device mechanisms, placement and procedure steps that cannot be filmed." },
  { service: "3d-product-animation-simulation", industry: "education-elearning", title: "Educational animation", text: "2D and 3D animations that make abstract scientific and technical concepts visible." },
  { service: "3d-product-animation-simulation", industry: "research-development-laboratories", title: "Scientific visualisation", text: "Visualisation of apparatus, experiments and processes for publications, proposals and presentations." },
  { service: "3d-product-animation-simulation", industry: "aviation-aerospace", title: "Component and system animation", text: "3D animation of assemblies, systems and maintenance sequences based on your technical data." },

  // ── AR & VR
  { service: "ar-vr-development", industry: "engineering-manufacturing", title: "VR operator and maintenance training", text: "Virtual environments where operators rehearse procedures on equipment before working on the real line." },
  { service: "ar-vr-development", industry: "real-estate-infrastructure", title: "VR property tours", text: "Immersive tours of unbuilt or remote properties for sales offices, exhibitions and investor presentations." },
  { service: "ar-vr-development", industry: "medical-technology-healthcare", title: "Immersive device training", text: "AR and VR experiences that familiarise users with device handling and procedure steps." },
  { service: "ar-vr-development", industry: "hospitals-healthcare-institutions", title: "Staff training environments", text: "VR scenarios for familiarisation with equipment, layouts and procedures before practical sessions." },
  { service: "ar-vr-development", industry: "education-elearning", title: "AR and VR for learning and training", text: "Interactive 3D, AR and VR experiences that let students explore structures and practise tasks instead of only reading about them.", featured: true, visual: "stereo" },
  { service: "ar-vr-development", industry: "aviation-aerospace", title: "VR familiarisation", text: "Virtual environments for familiarisation with cockpits, cabins, components and procedures when physical access is limited." },

  // ── Engineering Solutions
  { service: "engineering-solutions", industry: "engineering-manufacturing", title: "Design support and documentation", text: "Engineering design support, illustrated technical documentation and visual design reviews for products and equipment." },
  { service: "engineering-solutions", industry: "medical-technology-healthcare", title: "Technical communication for devices", text: "Illustrated technical documentation and engineering visualisation to support device development and use." },
  { service: "engineering-solutions", industry: "research-development-laboratories", title: "Apparatus and test-rig support", text: "Design support and visualisation for experimental apparatus, rigs and prototypes." },
  { service: "engineering-solutions", industry: "aviation-aerospace", title: "Engineering communication", text: "Visual technical documentation and engineering visualisation for components, assemblies and procedures." },
  { service: "engineering-solutions", industry: "industrial-commercial", title: "Engineering support for products", text: "Design support, documentation and visualisation for industrial products and installations." },

  // ── Product Development & Automation
  { service: "product-development-automation", industry: "information-technology", title: "Digital product development", text: "Designing, building and enhancing digital products, with automation of repetitive product workflows." },
  { service: "product-development-automation", industry: "engineering-manufacturing", title: "Prototyping and product automation", text: "Prototype visualisation, product simulations and automation of repetitive configuration, testing and reporting steps." },
  { service: "product-development-automation", industry: "medical-technology-healthcare", title: "Product demonstration systems", text: "Simulation and demonstration systems that support product development and sales of medical devices." },
  { service: "product-development-automation", industry: "research-development-laboratories", title: "From research to prototype", text: "Support turning research concepts into demonstrable prototypes and digital tools." },
  { service: "product-development-automation", industry: "industrial-commercial", title: "Workflow automation", text: "Automation of repetitive product and operational workflows." },

  // ── Digital Twins
  { service: "digital-twin-solutions", industry: "engineering-manufacturing", title: "Digital twins for industrial operations", text: "Digital representations of assets, lines and facilities that bring geometry, documentation and available operational data together for planning, maintenance and training.", featured: true, visual: "contour" },
  { service: "digital-twin-solutions", industry: "real-estate-infrastructure", title: "Facility and infrastructure twins", text: "3D facility models connected to asset and space information for operations and handover." },
  { service: "digital-twin-solutions", industry: "hospitals-healthcare-institutions", title: "Hospital facility twins", text: "Facility digital twins that help teams locate assets, plan space and understand building systems." },
  { service: "digital-twin-solutions", industry: "research-development-laboratories", title: "Lab and process twins", text: "Digital representations of laboratory facilities and experimental processes for planning and training." },
  { service: "digital-twin-solutions", industry: "aviation-aerospace", title: "Component and asset twins", text: "Digital twins of components and assets that connect 3D geometry with technical and maintenance information." },
  { service: "digital-twin-solutions", industry: "industrial-commercial", title: "Asset digital twins", text: "Digital twins of key equipment and sites, scoped to a specific operational question." },

  // ── Websites
  { service: "website-development-maintenance", industry: "information-technology", title: "Product and company websites", text: "Fast, structured websites that explain technical products and support lead generation." },
  { service: "website-development-maintenance", industry: "pharmaceuticals", title: "Corporate and product websites", text: "Structured corporate and product websites with content governed for review." },
  { service: "website-development-maintenance", industry: "real-estate-infrastructure", title: "Project websites", text: "Project microsites with plans, renders, walkthroughs and enquiry handling." },
  { service: "website-development-maintenance", industry: "medical-technology-healthcare", title: "Product information websites", text: "Websites that present devices, documentation and support information clearly." },
  { service: "website-development-maintenance", industry: "hospitals-healthcare-institutions", title: "Hospital websites", text: "Accessible websites for departments, doctors, services, timings and patient information." },
  { service: "website-development-maintenance", industry: "education-elearning", title: "Institution websites", text: "Websites for programmes, admissions and student information." },
  { service: "website-development-maintenance", industry: "industrial-commercial", title: "Business websites", text: "Responsive business and e-commerce websites with ongoing maintenance." },

  // ── Applications
  { service: "application-development-maintenance", industry: "information-technology", title: "Development capacity", text: "Custom applications, modules, integrations and maintenance alongside in-house teams." },
  { service: "application-development-maintenance", industry: "engineering-manufacturing", title: "Operational applications", text: "Applications for production tracking, quality records, maintenance logs and internal workflows." },
  { service: "application-development-maintenance", industry: "pharmaceuticals", title: "Business applications", text: "Internal applications for field teams, training records and operational workflows, scoped to your compliance requirements." },
  { service: "application-development-maintenance", industry: "real-estate-infrastructure", title: "Sales and project applications", text: "Applications for inventory, enquiry tracking and project information." },
  { service: "application-development-maintenance", industry: "hospitals-healthcare-institutions", title: "Digital platforms", text: "Applications for appointments information, internal requests and staff workflows, integrated where existing systems allow." },
  { service: "application-development-maintenance", industry: "education-elearning", title: "Learning applications", text: "Web and mobile learning applications and student portals." },
  { service: "application-development-maintenance", industry: "research-development-laboratories", title: "Lab workflow software", text: "Custom tools for sample tracking, equipment booking and results workflows." },

  // ── AI Agents
  { service: "ai-agents-intelligent-automation", industry: "information-technology", title: "Support and operations agents", text: "AI agents that answer product questions from documentation and automate internal operational steps." },
  { service: "ai-agents-intelligent-automation", industry: "engineering-manufacturing", title: "Technical knowledge assistants", text: "AI assistants that help staff find answers in manuals, procedures and specifications." },
  { service: "ai-agents-intelligent-automation", industry: "pharmaceuticals", title: "Internal information retrieval", text: "AI assistants that search approved internal documentation, with human review for sensitive outputs." },
  { service: "ai-agents-intelligent-automation", industry: "real-estate-infrastructure", title: "Enquiry handling", text: "Conversational AI that answers project enquiries and routes qualified leads to sales teams." },
  { service: "ai-agents-intelligent-automation", industry: "hospitals-healthcare-institutions", title: "Patient enquiry assistants", text: "AI assistants for non-clinical enquiries such as departments, timings and directions, with hand-off to staff.", featured: true, visual: "nodes" },
  { service: "ai-agents-intelligent-automation", industry: "education-elearning", title: "Learner and admissions support", text: "Conversational assistants for course information, admissions questions and learner support." },
  { service: "ai-agents-intelligent-automation", industry: "industrial-commercial", title: "Business process automation", text: "AI-powered workflows that reduce repetitive data entry, routing and reporting." },

  // ── 3D Concrete Printing
  { service: "3d-concrete-printing", industry: "real-estate-infrastructure", title: "3D printed homes", text: "Houses and residential structures taken from concept and print-ready design through engineering to actual printing, from a single digital model.", featured: true, visual: "printing" },
  { service: "3d-concrete-printing", industry: "industrial-commercial", title: "Printed site structures", text: "Utility buildings, site offices, boundary walls and other structures where the design suits printing." },

  // ── Animated Series & Films
  { service: "animated-series-films", industry: "media-entertainment", title: "Animated series, cartoons and films", text: "2D and 3D shows for TV, OTT and the big screen, produced through the full pipeline from storyboard to final delivery.", featured: true, visual: "turnaround" },
  { service: "animated-series-films", industry: "education-elearning", title: "Educational cartoon series", text: "Animated characters and episodes that teach children through story, for channels, platforms and learning programmes." },

  // ── Media & Entertainment (other services)
  { service: "explainer-video-production", industry: "media-entertainment", title: "Promos, trailers and post-production", text: "Show promos, trailers, title sequences, editing, sound design and final mixes." },
  { service: "branding-print-digital-marketing", industry: "media-entertainment", title: "Show branding and key art", text: "Logos, key art, posters and social campaigns for shows and films." },
];
