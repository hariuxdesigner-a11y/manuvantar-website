"""Copy finished explainers into the site and add `video` entries to content/services.ts."""
import json, os, re, shutil, sys
SITE = "/home/claude/site"
DESC = {
  "branding-print-digital-marketing": "how Manuvantar builds a brand and carries it across print, digital marketing and business communication",
  "explainer-video-production": "Manuvantar's explainer, industrial, corporate and post-production video work",
  "animated-series-films": "the seven-stage studio pipeline Manuvantar uses for animated series and films, from storyboard to delivery",
  "3d-product-animation-simulation": "how Manuvantar turns CAD data into product animation and simulation in six stages",
  "ar-vr-development": "Manuvantar's augmented reality, virtual reality and interactive 3D work",
  "engineering-solutions": "Manuvantar's engineering design support, visualisation, documentation and digital tools",
  "product-development-automation": "how Manuvantar supports product development, prototyping, automation and ongoing improvement",
  "digital-twin-solutions": "what digital twins are and the asset, facility, system and operational twins Manuvantar creates",
  "website-development-maintenance": "Manuvantar's website development, redesign, performance and maintenance services",
  "application-development-maintenance": "Manuvantar's custom application development, design, integration and maintenance",
  "ai-agents-intelligent-automation": "Manuvantar's AI agents, intelligent automation, knowledge assistants and integrations",
}
TITLE = {
  "branding-print-digital-marketing": "Branding, Print & Digital Marketing explained",
  "explainer-video-production": "Explainer Videos & Audio-Video Production explained",
  "animated-series-films": "How animated series and films are made",
  "3d-product-animation-simulation": "Product Animation & Simulation: from CAD data to finished film",
  "ar-vr-development": "Augmented & Virtual Reality explained",
  "engineering-solutions": "Engineering Solutions explained",
  "product-development-automation": "Product Development & Automation explained",
  "digital-twin-solutions": "Digital Twin Solutions explained",
  "website-development-maintenance": "Website Development & Maintenance explained",
  "application-development-maintenance": "Application Development & Maintenance explained",
  "ai-agents-intelligent-automation": "AI Agents & Intelligent Automation explained",
}
def find_out(slug):
    for w in ("wA", "wB", "wC", "."):
        p = f"/home/claude/video2/{w}/out/{slug}"
        if os.path.exists(f"{p}/explainer.mp4"): return p
    return None

src = open(f"{SITE}/content/services.ts").read()
done = []
for slug in DESC:
    o = find_out(slug)
    if not o: print("missing", slug); continue
    dst = f"{SITE}/public/video/{slug}"; os.makedirs(dst, exist_ok=True)
    for f in ("explainer.mp4", "captions.vtt", "poster.jpg"): shutil.copy(f"{o}/{f}", f"{dst}/{f}")
    meta = json.load(open(f"{o}/meta.json")); sec = round(meta["seconds"])
    m, s = divmod(sec, 60)
    block = f'''    video: {{
      src: "/video/{slug}/explainer.mp4",
      poster: "/video/{slug}/poster.jpg",
      captions: "/video/{slug}/captions.vtt",
      title: {json.dumps(TITLE[slug])},
      description: {json.dumps(f"A {sec}-second explainer of {DESC[slug]}.")},
      duration: "PT{m}M{s}S",
      durationLabel: "{m}:{s:02d}",
      uploadDate: "2026-11-29",
      transcript: {json.dumps(meta["script"], ensure_ascii=False)},
    }},
'''
    key = f'    slug: "{slug}",\n'
    assert key in src, slug
    # replace an existing video block for this service, or insert a new one
    start = src.index(key) + len(key)
    if src[start:].startswith("    video: {"):
        end = src.index("    },\n", start) + len("    },\n")
        src = src[:start] + block + src[end:]
    else:
        src = src[:start] + block + src[start:]
    done.append((slug, f"{m}:{s:02d}"))
open(f"{SITE}/content/services.ts", "w").write(src)
print(done)
