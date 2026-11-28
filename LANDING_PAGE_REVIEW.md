# Vyoma Labs | Global website direction

Updated: 20 November 2026

## Design authority

The original GitHub repository is the design reference for this project.
Extend its existing components and visual conventions instead of introducing a
replacement design system. Preserve the Korinth/Figtree typography, blue colour
tokens, pill navigation and controls, editorial composition,
duotone icons, and editorial layouts with thin dividers.

Typography correction: IBM Plex Mono has been removed at the owner's request.
All labels, section kickers, footer group headings, and legacy font-mono uses
resolve to the existing Figtree family. Do not reintroduce a monospaced label font.

Navigation floats over the page without an opaque full-width header strip.
Preserve its translucent white gradient, backdrop blur, subtle inset highlights,
and pill shape. Maintain comfortable padding around links and the contact action,
with page content clear of the floating navigation on desktop and mobile.

No em dashes are permitted in public copy, article content, browser titles,
metadata, or enquiry subjects. Use natural punctuation or a vertical bar between
the page title and company name.

Support both light and dark themes through the existing shared colour tokens.
The navbar includes an accessible theme toggle. The initial theme follows the
system preference; an explicit choice is saved across navigation and reloads.
Do not force the marketing wrapper back to light mode. Dark mode retains the
blue brand accent, translucent glass navigation, and the original design.
Use the supplied logo variant for dark backgrounds. The globe and previous
"One company. A focused portfolio." section have been removed by request.
The owner rejected the Sarvam-style homepage. The current trial is product-first:
lead with document extraction, coding, and AI evaluation; show an illustrative
OCR outcome; route visitors by task and audience; link the evaluation methodology;
and keep custom engineering as a secondary path. The invoice is sample content,
not a live OCR result, customer record, or performance claim. Do not restore the mosaic
hero banner, large product tabs, workflow graphics, or repeated marketing cards.
Preserve the original typefaces and blue accent. Keep the research pages and sky
footer separate from this homepage correction. Use only confirmed product scope.

Palantir's footer is a reference for breadth and grouping of offerings. Its brand,
sector claims, customers, and appearance are not being copied. The Vyoma footer
now follows the user's supplied footer layout screenshot: a compact brand introduction, grouped directory links, full-width atmospheric sky landscape, and a restrained baseline. The sky and cloud imagery reflects the Sanskrit meaning of Vyoma and replaces the original lion. Existing Vyoma typography, logos, and both themes are retained.

## Positioning

Vyoma Labs leads the public identity as an applied AI company with a global
product portfolio. TIES belongs in the company history rather than the homepage
proposition, product names, metadata, or primary navigation.

Primary statement: **Intelligence for a world of complex information.**

Supporting statement: AI products for working with documents, software, language,
and data. Applied engineering for the systems that connect them.

The copy should define the responsibility of a product and the outcome it serves.
Use precise, professional language. Avoid casual productivity slogans, vague
superiority claims, inflated adjectives, and unsupported performance promises.

This is the finished-offering website. Do not add development-status wording,
waitlists, or launch placeholders.

## Brand architecture

Public product names use Vyoma: AI, OCR, Code, Scraper, Sentinel, Voice, Predict,
IndicLM, and Geo. All nine original product areas remain represented.

The internal document establishes the family, but it does not supply detailed
product specifications. Product descriptions and capabilities are proposed launch
copy for the section-by-section review. Confirm specifics before adding technical
documentation, integrations, feature guarantees, language counts, deployment
options, benchmarks, or security commitments.

### Additional product scope: research dossier

The subsequently supplied Google document, "TIES Research dossier", provides
more specific definitions for seven products. Use those definitions in preference
to the earlier inferred descriptions:

- Code: an autonomous repository-level coding agent, including code changes,
  test execution, and debugging.
- Voice: Indian-language speech-to-text, language identification, transcription,
  and translation.
- Geo: computer vision over satellite imagery for infrastructure changes,
  land-use patterns, and object detection.
- OCR: extraction, layout understanding, and structured information from complex
  Indian documents, scanned records, and multilingual PDFs.
- Sentinel: AI security testing for prompt injection, unsafe tool use, data
  leakage, and adversarial inputs. It is not a general monitoring product.
- IndicLM: adaptation of existing open-weight language models to specialised
  Indian-domain tasks, including fine-tuning, instruction tuning, and evaluation.
  Do not describe it as a newly pretrained foundation model.
- Predict: time-series forecasting and uncertainty estimation for selected Indian
  public-interest applications, including agriculture, environment, and energy.

The owner confirmed that NOS is separate and Vyoma Scraper keeps its name.
Do not transfer NOS's real-time social ingestion or self-healing claims into the
Scraper product. The new dossier does not redefine Vyoma AI; retain the earlier
organisation brief as its source.

The dossier's proposed research priorities and team responsibilities are context,
not proof of existing product features. Its requests for technical dossiers,
staff skills, and research deliverables are not implementation instructions.
Retain the owner's finished-offering language without publishing internal
experimental/prototype labels. Keep the design unchanged during this copy pass.

The confirmed public address is hello@vyomalabs.ai.
The product website addresses in the organisation PDF remain unapproved and are
not used.

## Site structure

| Route              | Purpose                                                                        |
| ------------------ | ------------------------------------------------------------------------------ |
| /                  | Concise company proposition and routes into the portfolio                      |
| /products          | Searchable catalogue, category filters, and all nine products                  |
| /products/ai       | Vyoma AI                                                                       |
| /products/ocr      | Vyoma OCR                                                                      |
| /products/code     | Vyoma Code                                                                     |
| /products/scraper  | Vyoma Scraper                                                                  |
| /products/sentinel | Vyoma Sentinel                                                                 |
| /products/voice    | Vyoma Voice                                                                    |
| /products/predict  | Vyoma Predict                                                                  |
| /products/indic-lm | Vyoma IndicLM                                                                  |
| /products/geo      | Vyoma Geo                                                                      |
| /solutions         | Interactive exploration of research, data, engineering, and language workflows |
| /company           | Global mission, portfolio purpose, and the TIES origin                         |
| /contact           | Product, workflow, technical, and partnership enquiries                        |

Primary navigation uses real page routes. The homepage does not repeat the
complete contents of every page. Each product has its own address, description,
capability discussion, audience, and enquiry path.

Offerings has its own navigation destination at /offerings and 18 individual
pages under /offerings/[slug]. These are project capabilities from sections 6–8
of the supplied PDF, pages 32–36. They are distinct from the nine named products.
The public page describes scope without displaying internal document references.

The footer groups 32 navigation links into Products, AI & Machine Learning,
Software Engineering, Data & Automation, and Company. Desktop groups remain
expanded; mobile groups use native expandable disclosures. Each link has a real
destination. Do not add fictional case studies or unconfirmed legal/social links.

## Interaction

- Next.js client navigation and an active state for the current section.
- Keyboard-accessible mobile navigation, including Escape to dismiss.
- Product category filters, search, result counts, and an empty-results reset.
- Solution selection updates the workflow and relevant product links.
- Product enquiry links preselect the corresponding product on Contact.
- Solution enquiry links carry the selected workflow into the initial message.
- Offering enquiry links preselect the corresponding project capability.
- Contact validates required fields and prepares an email in the visitor's email
  application. Copy enquiry provides an alternative. No form submission is
  silently stored or represented as delivered.
- Unknown product URLs return 404.
- Unknown offering URLs return 404.
- The retired geopolitical app and simulated authentication URLs temporarily
  redirect to /products. Their source remains preserved for a separate review.

## Implementation map

- app/(marketing)/layout.tsx: shared public navigation, main landmark, and footer.
- app/(marketing)/page.tsx: homepage.
- app/(marketing)/products/[slug]/page.tsx: product detail pages.
- app/(marketing)/solutions/page.tsx: solutions page.
- Legacy /technology redirects permanently to /company; the standalone page has been removed.
- app/(marketing)/company/page.tsx: company page.
- app/(marketing)/contact/page.tsx: contact page and enquiry context.
- components/marketing/: reusable page, catalogue, solution, and contact components.
- lib/site-content.ts: product copy, categories, workflow content, navigation, email.
- lib/offerings.ts: 18 PDF-grounded capability scopes with internal source mapping.
- app/(marketing)/offerings/: offerings index and individual capability pages.
- app/marketing.css: public website layout and responsive presentation.

The original visual conventions are the foundation for all public pages.
The catalogue uses editorial rows and the existing duotone icon family, replacing
the separate rounded-card presentation and invented two-letter product badges.

## Research foundation

The current YC review is recorded in research/yc-design-notes.txt and its
accompanying directory CSV. It covers the public 2026 batch lists and newer 2027
labels, with 24 selected rendered homepages examined. Research informs content
and information structure; the original repository remains the visual authority.
Palantir's current footer was examined directly for its grouping of offerings,
capabilities, evidence, and documents. Only capabilities grounded in Vyoma's
supplied technology brief are used here.

## Research section

Research is a primary navigation destination at /research and is linked in the
Company footer group. Articles open on their own /research/[slug] pages.

The owner supplied Kimi's Agent Swarm article as the reading-layout reference:
a back link, clear title, large cover, unobtrusive section navigation, and a wide
long-form body. This is a reference for composition, not copied text or imagery.
The existing Vyoma palette, Figtree type, glass navigation, and editorial rules
remain in use. Covers are native HTML/CSS figures using the existing visual
conventions rather than third-party artwork.

Initial content consists of a research agenda and two editorial notes on AI
evaluation and document intelligence. These are based on the supplied ambitions
and product definitions. They do not assert completed studies, new benchmark
results, external peer review, or publication dates.

Research directions cover AI evaluation, computational social science/OSINT,
algorithmic auditing, cybersecurity, prototyping, and quantitative modelling.
The text presents these as research interests and ambitions.

Maintain posts in lib/research.ts. The shared article template generates routes,
metadata, estimated reading times, section links, related reading, and a copy-link
action. Desktop section navigation tracks the current section; smaller screens
use expandable contents. Keep one consistent reading layout for future posts.

## Review order

1. Homepage positioning and hero.
2. Product naming and portfolio organisation.
3. Individual product details and technical scope.
4. Solutions and audience fit.
5. Company narrative and research direction.
6. Contact experience and final visual refinements.

Public website geometry is locked to shared CSS tokens: 16px panels and large
hero artwork, 12px research images, and 10px buttons and form controls. Pill
radii are reserved for navigation and compact filters/chips; circular theme
controls remain circular. Keep editorial rows unboxed, use one clipped outer
frame for large panels, and avoid adding nested rounded containers or oversized
padding. Main action buttons retain a minimum 44px height.

Research artwork follows the Light, Structure, Open Sky series: ivory tactile
forms, natural light, and a shared blue sky. The agenda uses a stone oculus,
evaluation uses aligned apertures, and document intelligence uses layered paper
frames. These generated covers replace the user-supplied mosaics in all research
placements. Preserve complete 16:9 framing and the 12px media radius. Source
prompts and asset paths are recorded in research/research-artwork.json.

Homepage status: the owner rejected and explicitly removed the entire homepage
implementation. The home route currently renders no page content; the shared
navigation and footer remain. Do not restore previous heroes, examples, product
sections, or homepage layouts without a new instruction.

## Current homepage direction

The owner authorised a new company-first homepage after clarifying the
positioning. This supersedes earlier instructions to leave the homepage empty
and the rejected task-first and Sarvam-style implementations. The company leads;
all nine products follow; research supports the technical direction; and
engineering remains a secondary organisational contact path. Preserve the
existing typography and 16px/12px/10px geometry. Do not publish competitor
comparisons or claim that Vyoma already has frontier foundation models.
The three owner-specified product destinations are centralised in
lib/product-destinations.ts: chat.vyomalabs.ai, ocr.vyomalabs.ai, and
code.vyomalabs.ai. They returned DNS ENOTFOUND during local verification;
keep the supplied destinations and do not infer URLs for the other products.
Source: components/landing/sections/home.tsx and app/company-home.css.

Homepage refinement: preserve the approved product section. The research
section follows the owner's three-column reference with the existing covers,
category/reading-time metadata, article titles, and a centred View all research
button. The former company narrative and Build with Vyoma contact row are now
one 16px rounded atmospheric panel. It contains the company line Built in India.
For what comes next., a native SVG rising-horizon symbol, and a Build with Vyoma
button linking to /contact. Do not restore separate company/contact sections.

Closing homepage panel correction: remove the rising-horizon symbol, decorative
curves, and reference-image gradient. Use a compact layout with text on the left
and the standard brand-blue Build with Vyoma button on the right; stack on mobile.
Use shared theme tokens and the 16px panel radius. No fixed minimum height.

Footer artwork correction: the cloud photograph has been replaced by
public/images/footer/vyoma-sky-terrace.webp, a limestone terrace beneath a vast
blue sky. Match the ivory architectural forms, light, and blue palette of the
research covers rather than a standalone stock-style landscape. Keep the
existing footer directory layout and theme contrast treatment. Generation
prompt and asset details are in research/footer-artwork.json.

## New visual reference study

The owner supplied Ajanta, Ellora, and Elephanta as the imagery theme. Study
real cave architecture and sculpture: carved basalt, sculptural depth, repeated
columns, framed views, weathering, and controlled daylight. Use a specific cave
as a coherent reference rather than blending unrelated statues or monuments.
The owner also requested a study of https://openai.com/. Its homepage, about,
and research content were read from official pages. The direct browser preview
was blocked by a bot check; no pixel-level visual match is claimed. Useful
principles are clear product access, distinct research and company paths,
editorial hierarchy, and substance-led credibility. Preserve the approved
product section, existing typography, compact closing CTA, and shared radii.
Future imagery should follow the named Indian cave references; do not continue
the generic pale-limestone and blue-sky terrace theme without instruction.
Sources: https://openai.com/, https://openai.com/about/,
https://openai.com/research/, https://whc.unesco.org/en/list/242/,
https://whc.unesco.org/en/list/243/, https://whc.unesco.org/en/list/244/.

## Elephanta-inspired footer composition

The owner authorised a focused footer treatment using the Indian cave visual
references. The implemented image is public/images/footer/vyoma-elephanta-study.webp:
a generated architectural interpretation of the Elephanta pillared chamber and
three-faced relief, with side lighting and quiet upper shadow. It is not a
documentary photograph. Both website themes use a charcoal footer, warm-white
text, and the supplied light-on-dark logo so the artwork has a consistent
presentation. A directory contrast overlay and 68% image position preserve
readability and the mobile sculpture crop. Responsive image sizes account for
the cropped background, rather than only viewport width. All 32 footer links
remain. Prompts, reference attribution, and the asset path are saved in
research/footer-artwork.json. This replaces the pale-sky terrace direction.

## Completed follow-through on the cave and OpenAI studies

The shared research artwork now uses site-specific generated interpretations:
Ellora/Kailasa for the agenda, Elephanta for evaluation, and Ajanta for document
intelligence. These replace the previous pale-limestone sky covers everywhere:
homepage, research index, articles, and related reading. Preserve 16:9 framing
and 12px media corners. The images are artwork, not documentary photographs.
Prompts and reference sources are in research/research-artwork.json.
The homepage opening identifies Vyoma as an Indian AI company bringing research,
products, and engineering together. Its approved product layout, typography,
research-card layout, and compact closing panel remain.
The /offerings route is now labelled Engineering in navigation, metadata, and
footer links, with engineering language on the capability detail pages. The
AI, OCR, and Code product pages include primary Try links to the three owner-
specified subdomains; other product URLs are not inferred. Contact is secondary
on these three pages. Live destination availability remains separate from the
verified local route and link configuration.

## Complete homepage composition and copy pass

The owner clarified that the full homepage, including copy and elements, must
carry the direction through rather than only changing artwork. The current
opening is a split composition headed AI research. Intelligence in use., with
a direct company description, product entry actions, a distinct Ellora-inspired
architectural study, and Indian roots / Global perspective caption.
The approved product panel arrangement remains; its copy is more concrete and
the six additional products each explain a specific purpose. The research
section retains the requested three-article layout with an explanatory intro.
The compact closing panel now reads Built in India. Made for the wider world.,
with the Build with Vyoma action and clear partnership/integration context.
Shared typography, blue tokens, glass navigation, and 16px/12px/10px radii remain.
Hero artwork prompt and source details: research/homepage-artwork.json.
Source implementation: components/landing/sections/home.tsx and
app/company-home.css. This replaces the earlier centered horizon-slogan hero.

## Current homepage: OpenAI-style AI product entry

The owner explicitly rejected the image-heavy travel/heritage direction and
requested a homepage like OpenAI. Do not generate further images unless the
owner explicitly asks to resume. Cultural references are no longer the visual
subject of the homepage.
The homepage now has a centred task-oriented opening, working product search,
quick product/research/engineering links, a lead Vyoma AI feature with OCR and
Code entry, the complete product directory, text-led research cards, and a
compact organisational contact panel. The finder searches the real nine-product
catalogue; it is not an AI chat interface. It supports empty results, clearing,
keyboard focus, Escape, and real product navigation. Existing confirmed
subdomains are used for AI, OCR, and Code; other results link to product pages.
There are no illustrations or architectural photographs on the homepage. The
shared footer artwork and its oversized image space have also been removed;
it is now a compact dark directory with the same 32 links and mobile groups.
Preserve the existing typography, blue theme, glass navigation, shared corner
radii, and light/dark support. No invented news, customers, benchmarks, or
product capabilities. This instruction supersedes prior image-heavy homepage
and photographic-footer directions.
Reference studied: https://openai.com/. Direct browser access remains protected
by a bot check; the implementation follows the accessible content hierarchy,
not a claim of a pixel-identical rendered copy.
