"""Per-service explainer configuration: on-screen text, section art and voiceover script.
Captions use the written text; the TTS gets a pronunciation-friendly version (see speakable())."""
import json, re

CONTENT = json.load(open("/home/claude/video2/content.json"))
BY_SLUG = {s["slug"]: s for s in CONTENT["services"]}

V = {
  "branding-print-digital-marketing": dict(
    title="Branding, Print & Digital Marketing", subtitle="One brand, every touchpoint",
    headline="One brand, every touchpoint.",
    arts=["letterforms", "layers", "nodes", "frames"],
    shorts=["Identity", "Print", "Digital", "Communication"],
    vo=dict(
      intro="Manuvantar Technologies. Branding, print and digital marketing.",
      what="A clear brand helps customers, partners and employees understand who you are. We define your identity, then carry it consistently across every channel.",
      overview="Our work covers four areas.",
      secs=["Brand identity: logos, brand guidelines and the systems that keep everything consistent.",
            "Print and product literature: brochures, catalogues and collateral, with production support.",
            "Digital marketing: social media content, campaigns and advertising creatives.",
            "Business communication: presentations, proposals and the material your teams use every day."],
      benefits="Recognisable. Reusable. And technically accurate.",
      industries="We work with technology, pharma, real estate, healthcare and education teams.",
      end="Branding and marketing, by Manuvantar Technologies. Let's discuss your project.")),
  "explainer-video-production": dict(
    title="Explainer Videos & Audio-Video", subtitle="Complex subjects, explained clearly",
    headline="Complex subjects, explained clearly.",
    arts=["frames", "blueprint", "stereo", "waveform"],
    shorts=["Explainers", "Industrial", "Corporate", "Post & audio"],
    vo=dict(
      intro="Manuvantar Technologies. Explainer videos and audio-video production.",
      what="Some products and processes are hard to explain in words. A short video shows how they work, in a format people actually watch.",
      overview="We produce four kinds of work.",
      secs=["Explainer videos for corporate, product and technical subjects.",
            "Industrial process, training and educational videos.",
            "Corporate films, motion graphics and visual storytelling.",
            "Editing, post-production, audio and sound design."],
      benefits="Faster understanding. A consistent message. And assets you can reuse.",
      industries="Our videos are used across technology, manufacturing, pharma, healthcare, education and media.",
      end="Explainer videos, by Manuvantar Technologies. Let's discuss your project.")),
  "animated-series-films": dict(
    title="Animated Series & Films", subtitle="For TV, OTT and the big screen",
    headline="A full studio pipeline, in-house.",
    arts=["frames", "stereo", "turnaround", "bounce", "burst", "layers3", "waveform"],
    shorts=["Storyboard", "Layout", "Character", "Animation", "VFX", "Compositing", "Post"],
    vo=dict(
      intro="Manuvantar Technologies. 2D and 3D animated series, cartoons and films.",
      what="We produce cartoons and animated shows for television, streaming platforms and cinema, with the complete studio pipeline in-house.",
      overview="Every episode moves through seven stages.",
      secs=["Storyboard: the script becomes drawn panels, then a timed animatic.",
            "Layout: camera, staging and timing, planned shot by shot.",
            "Character: designed, modelled, textured and rigged for animation.",
            "Animation: performance, timing and lip sync bring the characters to life.",
            "Visual effects: particles, water, smoke, fire and magic.",
            "Compositing: every layer combined into the finished shot.",
            "Post-production: edit, colour, sound, and delivery to each platform."],
      benefits="Consistent across episodes. Approved before you invest. Finished for every screen.",
      industries="We create for broadcasters, streaming platforms, studios and educational content.",
      end="Animated series and films, by Manuvantar Technologies. Let's discuss your project.")),
  "3d-product-animation-simulation": dict(
    title="Product Animation & Simulation", subtitle="From CAD data to finished film",
    headline="See inside it while it works.",
    arts=["blueprint", "wireframe", "sphere", "gear", "layers3", "frames"],
    shorts=["Brief", "Modelling", "Materials", "Simulation", "Render", "Delivery"],
    vo=dict(
      intro="Manuvantar Technologies. Product animation and simulation.",
      what="3D animation shows what cannot be filmed: the inside of a machine, a product not yet built, or a building before construction.",
      overview="From your CAD data to the finished film, in six stages.",
      secs=["Brief and data: we agree the message, and collect CAD files and drawings.",
            "3D modelling: accurate models, cutaways and exploded views.",
            "Materials and lighting: realistic finishes that show the product at its best.",
            "Animation and simulation: mechanisms, assembly sequences and process flows.",
            "Rendering and compositing, with callouts and graphics.",
            "Delivery: films, stills and loops, with models ready to reuse in AR, VR and digital twins."],
      benefits="Demonstrate products. Explain processes. Train and present.",
      industries="Used in engineering, pharma, real estate, medical technology, research and aerospace.",
      end="Product animation, by Manuvantar Technologies. Let's discuss your project.")),
  "ar-vr-development": dict(
    title="Augmented & Virtual Reality", subtitle="From watching to doing",
    headline="From watching to doing.",
    arts=["grid", "stereo", "wireframe", "layers"],
    shorts=["AR", "VR", "Interactive 3D", "Demonstrations"],
    vo=dict(
      intro="Manuvantar Technologies. Augmented and virtual reality.",
      what="AR and VR let people interact with products, spaces and procedures, instead of only watching them.",
      overview="We build four kinds of experience.",
      secs=["Augmented reality: product visualisation and interactive guides on phones and tablets.",
            "Virtual reality: training environments and immersive experiences.",
            "Interactive 3D: simulations and web-based product viewers.",
            "Immersive demonstrations for sales, showrooms and exhibitions."],
      benefits="Safe practice. Products anywhere. And better retention.",
      industries="Applied in manufacturing, real estate, healthcare, education and aviation.",
      end="AR and VR, by Manuvantar Technologies. Let's discuss your project.")),
  "engineering-solutions": dict(
    title="Engineering Solutions", subtitle="Engineering knowledge, made usable",
    headline="Engineering knowledge, made usable.",
    arts=["blueprint", "wireframe", "layers", "modules"],
    shorts=["Design support", "Visualisation", "Documentation", "Digital tools"],
    vo=dict(
      intro="Manuvantar Technologies. Engineering solutions.",
      what="Engineering knowledge is often locked in drawings and specifications. We support engineering work, and make it usable by everyone who depends on it.",
      overview="Our engineering work covers four areas.",
      secs=["Engineering design support, and design review visualisation.",
            "Engineering visualisation, simulations and demonstrations.",
            "Technical documentation: illustrated assembly, maintenance and training content.",
            "Engineering-focused digital tools, such as configurators and product information."],
      benefits="Shared understanding. Fewer interpretation errors. Outputs connected to everything else.",
      industries="We support engineering and manufacturing, medical technology, research labs and aerospace.",
      end="Engineering solutions, by Manuvantar Technologies. Let's discuss your project.")),
  "product-development-automation": dict(
    title="Product Development & Automation", subtitle="Develop, demonstrate, improve",
    headline="Develop, demonstrate, improve.",
    arts=["layers", "wireframe", "modules", "nodes"],
    shorts=["Development", "Prototyping", "Automation", "Improvement"],
    vo=dict(
      intro="Manuvantar Technologies. Product development and automation.",
      what="Developing a product means design, engineering, prototyping, software and long-term support. We help you through each stage, and keep improving afterwards.",
      overview="We help in four ways.",
      secs=["Digital product development, and product engineering support.",
            "Prototyping, visualisation, simulations and demonstration systems.",
            "Automation of repetitive product and workflow steps.",
            "Ongoing enhancements, maintenance and support."],
      benefits="Earlier feedback. Less manual work. One partner for the full lifecycle.",
      industries="For technology companies, manufacturers, medical technology and research teams.",
      end="Product development, by Manuvantar Technologies. Let's discuss your project.")),
  "digital-twin-solutions": dict(
    title="Digital Twin Solutions", subtitle="Physical assets, made visible",
    headline="Physical assets, made visible.",
    arts=["wireframe", "architecture", "modules", "contour"],
    shorts=["Assets", "Facilities", "Systems", "Operations"],
    vo=dict(
      intro="Manuvantar Technologies. Digital twin solutions.",
      what="A digital twin is a digital representation of a physical asset, facility or process, connected to information about how it is built and how it operates.",
      overview="We create four kinds of twin.",
      secs=["Asset and component twins, with accurate 3D representations.",
            "Facility twins for buildings and sites.",
            "System and process twins that show how everything works together.",
            "Connected operational visualisation, scoped to the data you have."],
      benefits="One source of context. Plan with confidence. Train and communicate.",
      industries="Applied in manufacturing, infrastructure, hospitals, research and aerospace.",
      end="Digital twins, by Manuvantar Technologies. Let's discuss your project.")),
  "website-development-maintenance": dict(
    title="Website Development & Maintenance", subtitle="Built to be used, and maintained",
    headline="Built to be used, and maintained.",
    arts=["grid", "layers", "nodes", "modules"],
    shorts=["Development", "Redesign", "Performance", "Maintenance"],
    vo=dict(
      intro="Manuvantar Technologies. Website development and maintenance.",
      what="Your website is often the first serious look people take at your organisation. We design, build and look after websites that are clear, fast and easy to maintain.",
      overview="Our website work covers four areas.",
      secs=["Corporate, business and enterprise websites, designed for every screen.",
            "Website redesigns, e-commerce, and content migration.",
            "Performance, accessibility and search-friendly structure.",
            "Security, updates and ongoing support."],
      benefits="Responsive. Findable. Maintainable.",
      industries="For technology, healthcare, education, real estate and businesses of every kind.",
      end="Websites, by Manuvantar Technologies. Let's discuss your project.")),
  "application-development-maintenance": dict(
    title="Application Development & Maintenance", subtitle="Software shaped around your operations",
    headline="Software shaped around your operations.",
    arts=["modules", "grid", "nodes", "layers"],
    shorts=["Development", "Design", "Integration", "Maintenance"],
    vo=dict(
      intro="Manuvantar Technologies. Application development and maintenance.",
      what="Off-the-shelf software rarely fits the way your organisation works. Custom applications replace manual steps, and connect systems that don't talk to each other.",
      overview="Our application work covers four areas.",
      secs=["Custom web, business and enterprise applications.",
            "Interface and experience design, shaped around real tasks.",
            "Integration with your existing systems, and data migration.",
            "Maintenance, upgrades and security updates."],
      benefits="Streamlined operations. Productive teams. Room to grow.",
      industries="For technology, manufacturing, healthcare, education and research.",
      end="Applications, by Manuvantar Technologies. Let's discuss your project.")),
  "ai-agents-intelligent-automation": dict(
    title="AI Agents & Intelligent Automation", subtitle="Practical AI, scoped to real work",
    headline="Practical AI, scoped to real work.",
    arts=["nodes", "modules", "contour", "grid"],
    shorts=["AI agents", "Automation", "Knowledge", "Integration"],
    vo=dict(
      intro="Manuvantar Technologies. AI agents and intelligent automation.",
      what="AI agents understand requests, find information and carry out defined tasks within a business process, with clear boundaries and human oversight.",
      overview="Our AI work covers four areas.",
      secs=["Business-specific AI agents, and conversational assistants.",
            "AI-powered workflows, and process automation.",
            "Answers from your own knowledge, for customers and employees.",
            "Integration with existing systems, with ongoing monitoring and tuning."],
      benefits="Consistent support. Faster information. Less repetitive work.",
      industries="Used in technology, manufacturing, healthcare, education and more.",
      end="AI agents, by Manuvantar Technologies. Let's discuss your project.")),
}

SPEAK = [(r"\b2D and 3D\b", "2-D and 3-D"), (r"\b3D\b", "3-D"), (r"\b2D\b", "2-D"), (r"\bAI-powered\b", "A-I powered"),
         (r"\bAI\b", "A-I"), (r"\bAR\b", "A-R"), (r"\bVR\b", "V-R"), (r"\bCAD\b", "cad"), (r"\be-commerce\b", "e-commerce")]
def speakable(text):
    for a, b in SPEAK: text = re.sub(a, b, text)
    return text

def config(slug):
    s, v = BY_SLUG[slug], V[slug]
    pipe = s.get("pipeline")
    if pipe:
        sections = [dict(title=st["title"], items=st.get("items", [])[:3], glyph=st["glyph"], art=v["arts"][i], short=v["shorts"][i])
                    for i, st in enumerate(pipe["steps"])]
        stepWord, ovLabel, ovTitle = "Stage", "The process", f"{len(sections)} stages. One pipeline."
    else:
        sections = [dict(title=o["title"], items=o["items"][:3], glyph=None, art=v["arts"][i], short=v["shorts"][i])
                    for i, o in enumerate(s["offerings"])]
        stepWord, ovLabel, ovTitle = "Area", "What we deliver", "Four areas. One partner."
    words = {4: "Four", 6: "Six", 7: "Seven"}
    if pipe: ovTitle = f"{words.get(len(sections), len(sections))} stages. One pipeline."
    return dict(
        slug=slug, title=v["title"], subtitle=v["subtitle"], headline=v["headline"], card=s["card"],
        label=s["shortName"], group=f'{s["group"]["index"]} / {s["group"]["name"]}', visual=s["visual"],
        overviewLabel=ovLabel, overviewTitle=ovTitle, stepWord=stepWord, sections=sections,
        benefitsTitle="Why it matters.", benefits=s["value"], industries=s["industries"],
    )

def script(slug):
    vo = V[slug]["vo"]
    lines = [("intro", vo["intro"]), ("what", vo["what"]), ("overview", vo["overview"])]
    lines += [(f"sec{i}", t) for i, t in enumerate(vo["secs"])]
    lines += [("benefits", vo["benefits"]), ("industries", vo["industries"]), ("end", vo["end"])]
    return lines

if __name__ == "__main__":
    for slug in V:
        c = config(slug); assert len(c["sections"]) == len(V[slug]["vo"]["secs"]) == len(V[slug]["arts"]), slug
        print(slug, len(c["sections"]), sum(len(t.split()) for _, t in script(slug)), "words")
