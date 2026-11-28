# Vyoma Labs

Local Next.js website for the global Vyoma product portfolio.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000. If the existing server is running, changes reload automatically.

## Public pages

- Home: /
- Products: /products
- Product details: /products/ai, /products/ocr, /products/code, /products/scraper,
  /products/sentinel, /products/voice, /products/predict, /products/indic-lm, /products/geo
- Solutions: /solutions
- Offerings: /offerings, with 18 individual capability pages under /offerings/[slug]
- Legacy /technology redirects permanently to /company
- Research: /research, with articles at /research/[slug]
- Company: /company
- Contact: /contact

## Editing

- Public pages and shared layout: app/(marketing)/
- Product copy, categories, solutions, navigation, and contact email: lib/site-content.ts
- PDF-grounded project capabilities and internal source mapping: lib/offerings.ts
- Research agenda, editorial notes, and article sections: lib/research.ts
- Shared article figures and reading controls: components/research/
- Research index and article presentation: app/research.css
- Catalogue, workflow explorer, contact form, and reusable content: components/marketing/
- Navigation, footer, and home hero: components/landing/sections/
- Public layout and responsive styling: app/marketing.css
- Brand variables and base styles: app/globals.css
- Theme controls and shared logo variants: components/theme-toggle.tsx and components/brand-logo.tsx
- Glass navigation and logo theme styling: app/theme.css
- Content direction and review notes: LANDING_PAGE_REVIEW.md

Products are presented under the Vyoma brand. TIES appears as company background.
Write for the finished offering, without development-status or waitlist language.
Do not add the unconfirmed product URLs from the internal organisation brief.
Do not use em dashes in website copy, page titles, metadata, or enquiry subjects.

The navigation theme toggle switches between light and dark mode and remembers
the choice. On a first visit, the site follows the visitor's system preference.

Use the original repository's design conventions for new elements: existing
typefaces and blue tokens, pill navigation and controls,
duotone icons, editorial rows, and thin dividers. The globe and previous
portfolio section have been removed at the owner's request. The homepage follows a product-first journey: establish concrete jobs,
show a clearly labelled illustrative OCR outcome, route by task and audience,
explain the evaluation approach, and offer custom engineering as a secondary path. The owner rejected the Sarvam-style homepage; do not restore its
mosaic banner, oversized tab panels, workflow graphics, or repeated card sections.
The footer groups
products and technology offerings with expandable groups on mobile.

The contact form prepares an email addressed to hello@vyomalabs.ai. It does not
submit to a server. Visitors review and send through their email application, or
use Copy enquiry to compose it manually.

The previous geopolitical demo and simulated authentication remain in the source
but their URLs temporarily redirect to /products, configured in next.config.ts.

## Check the production build

```bash
npm run build
```

After building, `npm start` serves the production version. Do not run it on the same
port as an active development server.

Public website geometry is locked to shared CSS tokens: 16px panels and large
hero artwork, 12px research images, and 10px buttons and form controls. Pill
radii are reserved for navigation and compact filters/chips; circular theme
controls remain circular. Keep editorial rows unboxed, use one clipped outer
frame for large panels, and avoid adding nested rounded containers or oversized
padding. Main action buttons retain a minimum 44px height.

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

## Current dashboard direction

The owner has now requested an authenticated, screenshot-led workspace. See [WORKSPACE.md](WORKSPACE.md) for its routes, local account/session implementation, storage, limitations, and verification. This supersedes earlier notes that retired all login screens or routed every product to standalone subdomains. AI, OCR, Code, and Voice now enter `/dashboard/*` through local login. Other products remain separate. No processing endpoints have been supplied; running a request saves it and shows the missing-connection state rather than simulated AI output.
