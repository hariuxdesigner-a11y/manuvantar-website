import type { Faq } from "./types";

/** How a project with Manuvantar runs: shown on every service page. */
export const engagementSteps = [
  { n: "01", t: "Share your requirement", d: "A few lines on what you need, who it is for and any deadline. Drawings, CAD files or examples help but are not required." },
  { n: "02", t: "Get a clear proposal", d: "We come back with questions, then a written scope, approach, timeline and quote before any work begins." },
  { n: "03", t: "Review as it takes shape", d: "You see the work at agreed checkpoints, such as scripts, storyboards, designs or builds, and changes are made early." },
  { n: "04", t: "Launch and keep improving", d: "We hand over the files and documentation, and can stay on for maintenance, updates and the next phase." },
];

/** Practical questions every buyer asks, added to each service's own FAQs. */
export const commonFaqs: Faq[] = [
  {
    q: "How do we get started?",
    a: "Send a short description of your requirement through the contact form or by email. We reply with any questions, then share a written scope, timeline and quote. Nothing starts until you approve it.",
  },
  {
    q: "How is a project priced?",
    a: "Most projects are quoted as a fixed scope once we understand the requirement. Ongoing work, such as maintenance, content or support, can be arranged monthly. You always receive a written quote first.",
  },
  {
    q: "Can this be combined with your other services?",
    a: "Yes. Many projects use more than one capability, for example a 3D model reused for animation, AR training and a digital twin, so work is created once and used across several outcomes.",
  },
];
