# Local Vyoma workspace

Run with Node.js 22.13 or newer (`node:sqlite` is required) and `npm run dev`.
Open `/dashboard`; create an account using the sign-up link on the login page.

## Current experience

- `/dashboard/choose`: authenticated six-card dashboard chooser, shown after registration and login. The original requested product is suggested and its workspace link preserved. `/dashboard` opens the chooser.
- `/dashboard/scraper`, `/dashboard/sentinel`, `/dashboard/predict`, `/dashboard/indic-lm`, `/dashboard/geo`: dedicated specialist dashboards with product-specific brief fields, workflow choices, saved projects, search, reopen/edit, export, and delete. These save specifications, not processing results.
- `/dashboard/home`: overview and product entry.
- `/dashboard/chat`: Vyoma AI request composer and research/writing starters.
- `/dashboard/documents`: OCR task selection, local document selection, and request drafting.
- `/dashboard/code`: repository context, coding tasks, and local source attachments.
- `/dashboard/voice`: speech task selection, local audio preview, and request drafting.
- `/dashboard/history`: search, filter, reopen, and delete saved requests.
- `/dashboard/settings`: edit name/photo, change appearance, replay onboarding, and log out.

The four existing tools remain grouped as Vyoma Workspace. Specialist dashboards are separate because collection, security evaluation, forecasting, adaptation, and geospatial studies require different context. `lib/dashboard-catalog.ts` defines their metadata and brief fields. All use the same account/session. `SavedWork.tool` covers both tool families; server queries scope history before applying the record limit, and updates cannot move a saved ID across accounts or products. Marketing product destinations now reach these dashboards. The original rail grid and labelled All dashboards link reopen the chooser. Model/collection/training/analysis services remain unconnected; no jobs, scans, forecasts, or findings are simulated.

The product rail and contextual sidebar follow the supplied dashboard references. Product symbols now use four original SVGs from `components/icons/vyoma-product-icon.tsx`, created with explicit permission and refined into rounded, softly shaded shapes from the owner's latest reference. They are not original KONTROL assets. Product rail, tool links, cards, and saved-work entries share these marks; action icons remain Lucide for readability. Editable SVG exports are in `public/images/product-icons/`. Artwork uses only the owner's supplied sky/cloud images. Keep Korinth/Figtree and the existing light/dark brand tokens. No new bitmap images were generated.

The desktop product rail is the product switcher. Do not repeat the four product links in the contextual sidebar: that sidebar contains the selected tool's task starters, scoped history, and recent work. Product switching is labelled inside the mobile menu because the desktop rail is hidden there. AI, OCR, Code, and Voice have distinct blue hover hues, adjusted for both themes. Task starters populate the real composer; no unsupported tools or empty destinations were added.

Product marks use coral, lime, lavender, and golden yellow gradients with internal highlights, rounded silhouettes, and separated details. SVG gradient IDs are unique per instance; depth is contained inside the icon, without external shadows. Product rail links have no hovered or selected background tiles or shadows; a slim side indicator identifies the active tool. Secondary section-heading link styles must exclude `.workspace-primary` and `.workspace-outline`, so primary action labels retain their intended contrast.

All four tool composers share `components/ui/prompt-box.tsx`, adapted from the owner's supplied component. It has automatic height, Enter to send, Shift+Enter for a new line, controlled attachment pills, image/file previews, paste/drop/picker support, and reduced-motion behaviour. It delegates file intake to the workspace so validation, text import, URL cleanup, and draft persistence remain consistent. There are no simulated replies or upload progress. The redundant composer header and duplicate sidebar avatar are removed; tool and starter icons use neutral, unboxed styling.

Use `color-mix(in srgb, ...)` for UI blends throughout the site. Do not reintroduce polar OKLCH interpolation: browser verification showed the previous upload-area blend resolving to a missing hue and a brown RGB result, despite blue input tokens. Base OKLCH brand tokens can remain; the problem was the interpolation. Use shared `--surface-subtle`, `--surface-hover`, `--surface-selected`, and `--surface-active-border` tokens for tinted surfaces. The upload area and selected task cards now use these tokens. A browser audit of 45 routes and 86 distinct hover styles found no warm-tinted backgrounds in either theme, and login/signup provider buttons were checked separately.

Homepage launch buttons, product arrows, catalogue entries, search results, solution chips, and footer links for AI/OCR/Code/Voice now enter the workspace. Their previous product detail routes redirect there. Other products keep separate pages. The standalone subdomain addresses remain recorded in `lib/product-destinations.ts` for later deployment, but are not the current launch destinations. Legacy `/app/*` routes redirect to the workspace; the obsolete geopolitical UI is not exposed through this entry flow.

## What works locally

Email/password registration and sign-in use server-side credential verification. Passwords use salted scrypt hashes. Seven-day sessions use random tokens, with only their hashes stored server-side, and an HttpOnly SameSite=Lax cookie (Secure in production). Sign-out invalidates the session. Login attempts are rate limited per email. Mutating API routes require a same-origin request and validate inputs. Saved requests are scoped to the authenticated account.

SQLite account, session, attempt, and saved-work data is stored in `.data/workspace.sqlite`, outside `public` and excluded by `.gitignore`. It persists across local server restarts. This is a local implementation, not a configured managed identity service. Email verification, password reset, social sign-in, and a production deployment/database plan still need integration. Never deploy this directory as a public asset or commit its contents.

The first-run tour preference is browser-local and scoped by account ID. Theme uses the existing `theme` preference. The draft Privacy and Cookies pages describe the new storage.

## Processing boundary

No AI/OCR/Code/Voice model endpoint or provider credential has been supplied. Running a request saves the draft and shows a connection message, without generating simulated model output or pretending to operate on a repository. Do not replace this with canned responses. Repository URLs are context only; no clone or access grant occurs.

Selected files remain in browser memory and must be reattached on return. File bytes are not uploaded. Small text/code files can be imported into the composer; that text and attached filenames are persisted when the user saves. Audio playback uses a browser object URL, revoked when the selection changes or the screen unmounts. File limits are five files of at most 20 MB each.

Connect each product behind authenticated server handlers before enabling real processing, then define provider credentials, access scopes, limits, file handling, and retention. Billing, credits, unsupported speech-generation features, and API-key management are intentionally absent.

## Verification

Verified signup and tool return path, credential rejection, logout, guest guards, cookie tampering, same-origin protection, safe return paths, per-account work isolation, draft persistence and updates, search, history filtering, attachment selection/removal, file-type validation, profile editing, theme persistence, onboarding, mobile menus, and legacy product redirects. Layout checks cover 320, 390, 768, 1024, and 1440 pixel widths. Run `npm run build` for production compilation and type checking.

`nThe dashboard banner and all three welcome-tour steps use the owner-supplied mosaic artwork, converted to public/images/workspace-banner-mosaic.webp. They display a static image without the Canvas effect. The existing tour steps and account-scoped completion preference are preserved.
Dashboard promotions: components/workspace/workspace-promotions.tsx provides a dismissible announcement above the toolbar and a four-product carousel below the tool cards, replacing the former single OCR feature. Each slide currently uses the supplied mosaic WebP and links to its corresponding workspace. Rotation runs every 5.5 seconds, pauses on hover/focus, offscreen, or in a hidden tab, and is disabled for reduced motion. Manual navigation pauses rotation. No product launch date or model version is invented.
Profile photos: Settings uploads JPG/PNG/WebP (maximum 5 MB and 25 megapixels) to the authenticated, same-origin /api/workspace/avatar endpoint. Sharp re-encodes and strips input metadata to a 256px square WebP. A separate avatars table stores the result per account; currentUser returns only that user's photo. The photo replaces the initial in the account rail. Removal deletes the active avatar record. Tool attachments still remain browser-local; profile photo uploads are a separate exception documented in Privacy.
Chooser visual update: compact icon-and-name tiles with a selected outline and one Continue action, centred heading/subheading, and no header account controls, footer links, category text, card descriptions, or account note. Six dashboard choices preserve the existing grouping. All nine product marks now share the original rounded gradient SVG component; specialist product headers use those marks as well. Specialist navigation action symbols remain Lucide.
Specialist visual rebuild: specialist-workspace-view.tsx now renders the original workspace-shell, workspace-rail, workspace-sidebar, workspace-topbar, workspace-feature, workspace-tool-card, workspace-work-list, search dialog, mobile menu, and account controls. The five specialists use an overview, task editor, and History, with product-specific fields retained. Original card radius, padding, typography, and minimum height are reused directly rather than approximated by parallel CSS. The separate specialist shell, explanatory side panels, and redundant dashboard-link list were removed. Product marks are centred at the same rail size as the original tools. Verified all five project save/reopen/export flows, search, collapse, mobile navigation, card-style parity, and both themes.

Vyoma Predict now uses its dedicated synthetic consumer concept-testing workflow in components/predict and lib/predict, reusing SpecialistWorkspaceView. See PREDICT.md for the implemented plan, demo/live setup, seed limitations, methodology, calibration, storage, and verification. Its studies and packaging live in .data/predict.sqlite, separate from legacy forecast briefs; no legacy records were migrated or removed. The ordinary four-tool processing boundary above is unchanged.
