# Manuvantar Technologies: Website Strategy

Phase 1 output: audit, information architecture, the service ↔ industry model, SEO plan and content gaps.

## 1. Audit of the current site (manuvantar.com, reviewed 28 Nov 2026)

**Structure:** a WordPress site with four pages (Home, Services, About at `/about-2/`, Contact).

**Useful information kept:**
- Company email `info@manuvantar.com` and location `Hyderabad – 500072, India`.
- The existing service list (branding and identity, 2D/3D animation, graphic design, AR/VR, print media, digital marketing, video production, audio engineering, post-production, IT consulting, network and server management, software development). All of it is covered by the new structure.

**Issues addressed:**
- Positioning reads as a creative agency ("creative design", "you name it, and we can do it"). The new site positions Manuvantar as a technology company.
- All services sit on one page, so there are no keyword-specific landing pages.
- There is no industry content, so nothing connects services to sectors.
- Generic claims ("powerhouse", "global leader", "over a decade of experience") are unverified. **None of them are used on the new site.** If the decade of experience can be verified, it can be added to About.
- The `/about-2/` URL now redirects (308) to `/about`.

**Not carried over (please confirm):** *IT Consulting & Strategy* and *Network & Server Management* appear on the current site but not in the new brief. They are left out. They could be added under Software, AI & Automation if they are still offered.

## 2. Services at the centre: five capability groups

The twelve services are grouped by what they help a client do, so they read as a connected offer rather than ten unrelated cards. The groups appear in the main navigation (mega menu), on the homepage ("What We Do"), on `/services`, in the footer and in breadcrumbs.

| # | Group | Name | Services |
|---|---|---|---|
| 01 | **Communicate** | Brand & Communication | Branding, Print & Digital Marketing · Explainer Videos & AV Production |
| 02 | **Visualise** | Animation & Immersive | 2D & 3D Animation and Visualisation · AR & VR |
| 03 | **Engineer** | Engineering & Product | Engineering Solutions · Product Development & Automation · Digital Twins |
| 04 | **Build & Automate** | Software, AI & Automation | Website Development · Application Development · AI Agents & Intelligent Automation |
| 05 | **Construct** | 3D Construction Printing | 3D Concrete Printing for Houses & Structures (concept → design → engineering → printing → reinforcement & services → finishing) |

## 3. Services connected to industries

All connections live in one file (`content/connections.ts`). Each connection pairs one service with one industry and gives a specific use-case title and description. That single file drives:

- **Service pages:** an "Applied across industries" section listing only the connected industries, each with its use case, linking to the industry page.
- **Industry pages:** a "Relevant services and use cases" section, grouped by capability group. Each item has an anchor (e.g. `/industries/pharmaceuticals#3d-product-animation-simulation`).
- **Homepage:** "Where services meet industries" (six featured connections) and an interactive industry selector showing which services apply.
- **Capability map:** a full service × industry table on `/services` and `/industries`, where every dot links to the matching use case.

Services are listed only where there is a real use case (65 of 100 possible pairings). This follows the brief's rule not to imply every service suits every industry. It also produces natural, descriptive internal links between service and industry pages, which is the SEO benefit you asked for.

| Industry | Brand | Video | 2D/3D | AR/VR | Eng | Product | Twins | Web | Apps | AI |
|---|---|---|---|---|---|---|---|---|---|---|
| Information Technology | ● | ● |  |  |  | ● |  | ● | ● | ● |
| Engineering & Manufacturing | ● | ● | ● | ● | ● | ● | ● |  | ● | ● |
| Pharmaceuticals | ● | ● | ● |  |  |  |  | ● | ● | ● |
| Real Estate & Infrastructure | ● |  | ● | ● |  |  | ● | ● | ● | ● |
| Medical Technology & Healthcare |  | ● | ● | ● | ● | ● |  | ● |  |  |
| Hospitals & Healthcare Institutions | ● | ● |  | ● |  |  | ● | ● | ● | ● |
| Education & E-learning | ● | ● | ● | ● |  |  |  | ● | ● | ● |
| Research & Development Laboratories |  | ● | ● |  | ● | ● | ● |  | ● |  |
| Aviation & Aerospace |  | ● | ● | ● | ● |  | ● |  |  |  |
| Other Industrial & Commercial Sectors | ● |  |  |  | ● | ● | ● | ● |  | ● |

Featured on the homepage: 3D simulation → Engineering & Manufacturing · Mechanism-of-action animation → Pharma · 3D walkthroughs → Real Estate · AR/VR → Education · Digital twins → industrial operations · AI enquiry assistants → Hospitals.

## 4. Sitemap

```
/                                   Home
/about                              About Us (overview, approach, why Manuvantar)
/services                           Services hub (4 groups + capability map)
  /services/branding-print-digital-marketing
  /services/explainer-video-production
  /services/animated-series-films       (cartoons and animated shows for TV/OTT/big screen)
  /services/3d-product-animation-simulation   (product animation and simulation; old URL redirects here)
  /services/ar-vr-development
  /services/engineering-solutions
  /services/product-development-automation
  /services/digital-twin-solutions
  /services/website-development-maintenance
  /services/application-development-maintenance
  /services/ai-agents-intelligent-automation
  /services/3d-concrete-printing        (new vertical, Nov 2026)
/industries                         Industries hub (+ capability map)
  /industries/information-technology
  /industries/engineering-manufacturing
  /industries/pharmaceuticals
  /industries/real-estate-infrastructure
  /industries/medical-technology-healthcare
  /industries/hospitals-healthcare-institutions
  /industries/education-elearning
  /industries/research-development-laboratories
  /industries/aviation-aerospace
  /industries/media-entertainment       (new)
  /industries/industrial-commercial
/work, /work/[slug]                 Portfolio (renders only approved projects)
/insights, /insights/[slug]         Articles
/contact                            Enquiry form (pre-fills service/industry from ?service= / ?industry=)
/privacy
```

## 5. SEO plan

Every page has a unique title (≤ 65 characters), a meta description, one H1, a logical H2/H3 hierarchy, a canonical URL, Open Graph and Twitter metadata, and breadcrumbs. Structured data:

- Organization + WebSite (site-wide)
- Service (service pages, with industries as audience)
- WebPage with service mentions (industry pages)
- FAQPage (service and industry pages)
- BreadcrumbList (all inner pages)
- Article (insights)
- ItemList (services hub)

LocalBusiness schema is **not** used, because a full street address and opening hours are not published. It can be added once those are confirmed. `sitemap.xml` and `robots.txt` are generated automatically. Search Console verification and GA4 are switched on through environment variables.

**Primary keyword per page**

| Page | URL | Primary keyword |
|---|---|---|
| Branding, Print & Digital Marketing | /services/branding-print-digital-marketing | branding services |
| Explainer Videos & Audio-Video Production | /services/explainer-video-production | explainer video production |
| 2D & 3D Animated Series, Cartoons & Films | /services/animated-series-films | 2D 3D animation studio |
| Product Animation, Simulation & 3D Visualisation | /services/3d-product-animation-simulation | 3D product animation |
| Augmented Reality & Virtual Reality | /services/ar-vr-development | AR VR development |
| Engineering Solutions | /services/engineering-solutions | engineering solutions |
| Product Development & Product Automation | /services/product-development-automation | product development services |
| Digital Twin Solutions | /services/digital-twin-solutions | digital twin solutions |
| Website Development & Maintenance | /services/website-development-maintenance | website development company |
| Application Development & Maintenance | /services/application-development-maintenance | application development services |
| AI Agents & Intelligent Automation | /services/ai-agents-intelligent-automation | AI agent development |
| Information Technology | /industries/information-technology | technology solutions for IT companies |
| Engineering & Manufacturing | /industries/engineering-manufacturing | industrial animation and simulation for manufacturing |
| Pharmaceuticals | /industries/pharmaceuticals | pharmaceutical animation |
| Real Estate & Infrastructure | /industries/real-estate-infrastructure | 3D architectural visualisation |
| Medical Technology & Healthcare | /industries/medical-technology-healthcare | medical device animation |
| Hospitals & Healthcare Institutions | /industries/hospitals-healthcare-institutions | digital solutions for hospitals |
| Education & E-learning | /industries/education-elearning | educational animation |
| Research & Development Laboratories | /industries/research-development-laboratories | scientific visualisation services |
| Aviation & Aerospace | /industries/aviation-aerospace | aerospace technical visualisation |
| Other Industrial & Commercial Sectors | /industries/industrial-commercial | integrated technology solutions |
Secondary keywords for each page are in `content/services.ts` and `content/industries.ts` (`seo.secondaryKeywords`) and are written into the page metadata.

## 6. Content and asset gaps (needed from Manuvantar)

1. **Logo:** the Manuvantar mark from manuvantar.com has been redrawn as vector (`components/Logo.tsx`, `app/icon.svg`) in the brand navy #003B89. If original vector artwork exists, swap it in for an exact match.
2. **Approved projects:** none are published. Add real, client-approved projects to `content/work.ts` (cover image, optional preview video, challenge, approach, verified outcome).
3. **Imagery:** service and industry pages use original generated line drawings, not stock photography and not presented as client work. Replace any of them with real project renders or footage by passing `src`/`video` to `<Plate>`.
4. **Verified facts for About:** year founded, team size, leadership, certifications and partnerships. None are invented; add only what can be verified.
5. **Scope confirmation:** engineering services, digital twin data connections and AI integrations are described conservatively. Please confirm the exact scope you offer.
6. **Social profiles:** add verified URLs to `content/site.ts` (used in the footer and in schema).
7. **Phone number / street address:** optional; enables LocalBusiness schema.
8. **Privacy policy:** the draft at `/privacy` needs legal review.
9. **IT consulting / network and server management:** confirm whether these should be added.

## 7. Update (29 Nov 2026)

- **2D & 3D Animation** now covers the full production pipeline (storyboard, layout, character, animation, VFX, compositing and post-production), shown as an animated, scroll-driven pipeline infographic on the service page.
- **New vertical: 3D Concrete Printing** (`/services/3d-concrete-printing`), group 05 "Construct". Six-stage pipeline from concept to actual printing. Connected to Real Estate & Infrastructure and Other Industrial & Commercial Sectors. **Please confirm:** printer type and build size, on-site or prefabricated capability, completed projects, and any certifications or approvals before adding specifics. None are claimed on the site.

## 8. Update (29 Nov 2026): animation split into two services

- **Animated Series & Films** (`/services/animated-series-films`): 2D and 3D cartoons and animated shows for TV, OTT and the big screen, with the seven-stage pipeline (storyboard, layout, character, animation, VFX, compositing, post-production). Connected to the new **Media & Entertainment** industry and to Education ("Educational cartoon series").
- **Product Animation & Simulation** (`/services/3d-product-animation-simulation`): product animation, simulations, industrial and engineering animation, technical visualisation and walkthroughs, with a six-stage pipeline from CAD data to delivery. It keeps all the existing industry connections. The old URL `/services/2d-3d-animation-visualisation` redirects here (308).
- New industry: **Media & Entertainment** (`/industries/media-entertainment`), covering broadcasters, OTT platforms, studios and production houses.
