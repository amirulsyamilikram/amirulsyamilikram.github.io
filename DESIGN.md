# Design System: amirulsyamilikram

## Surface & Direction
- **Site name / wordmark:** `amirulsyamilikram`
- **GitHub repository:** `portofolio`
- **Surface mode:** Light Technical Editorial (*Engineering Dossier*)
- **Audience:** Hiring managers, lead engineers, and graduate-programme recruiters at MNCs in Malaysia and Singapore across aerospace, energy, O&G/EPC, reliability and asset integrity, project controls, procurement/supply chain, and R&D.
- **Primary job:** Communicate engineering rigor, structured documentation discipline, and verified industrial exposure in under 60 seconds, with detailed technical briefs one click away.

## Color Tokens (WCAG AA/AAA)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--color-bg` | `#F7F8FA` | Cool drafting-paper page canvas |
| `--color-surface` | `#FFFFFF` | Primary reading plates, header surface, ledger rows |
| `--color-surface-subtle` | `#EEF1F5` | Secondary tonal band (featured case study spotlight) |
| `--color-ink` | `#101828` | Primary typography and high-contrast headings (contrast ~16.8:1 on `#F7F8FA`) |
| `--color-ink-muted` | `#475467` | Secondary prose, captions, metadata (contrast ~7.0:1 on `#F7F8FA`) |
| `--color-accent` | `#1D4ED8` | Blueprint cobalt for primary actions, active filters, focus rings, key diagram callouts (contrast ~6.3:1 on `#FFFFFF`) |
| `--color-accent-hover` | `#1E40AF` | Hover and active button/link state |
| `--color-accent-soft` | `#EBF1FE` | Subtle highlight surface for active state or annotation plate |
| `--color-border` | `#D5DCE4` | Hairline structural rules and grid dividers |
| `--color-border-strong` | `#98A2B3` | Interactive boundaries and stronger table headers |
| `--color-thermal` | `#B45309` | Restrained thermal-path accent used strictly inside the FYP GPU schematic |

## Typography
- **Headings (`--font-heading`):** `Space Grotesk` (weights 500, 600, 700), tight negative tracking (`-0.025em`) on display headings, `text-wrap: balance`.
- **Body & UI (`--font-sans`):** `Archivo` (weights 400, 500, 600), base size `16px`, line height `1.6`, max measure `68ch`.
- **Technical Identifiers (`--font-mono`):** `IBM Plex Mono` (weights 400, 500), reserved strictly for course codes (`BMKC 4944`, `BMKU4383`), hardware part numbers (`ASUS TURBO-GTX1070-8G`), dates, and numeric specification columns with `font-variant-numeric: tabular-nums`. Never used for uppercase tracked eyebrows above headings.

## Scale & Spacing
- Display H1: `clamp(2.5rem, 5vw, 4rem)`, leading `1.06`
- Section H2: `clamp(1.75rem, 3vw, 2.5rem)`, leading `1.15`
- Subsection H3: `clamp(1.125rem, 1.5vw, 1.375rem)`, leading `1.28`
- Container max width: `76rem` (`1216px`), horizontal padding `1.25rem` mobile / `2rem` tablet / `2.5rem` desktop.
- Vertical rhythm: `py-16 md:py-24` between primary sections, separated by single hairline rules or tonal shifts rather than repeated floating card stacks.

## Page Architecture
### Homepage (8 distinct sections)
1. **Hero Cover:** Asymmetric 7/5 layout with candidate name, plain-language positioning, one factual summary paragraph, two actions (`Read case studies`, `Contact & CV`), and orthographic blower-fan thermal schematic.
2. **Target Scope & Value:** Asymmetric 4/8 editorial grid aligning background with Malaysia & Singapore MNC roles using top-ruled columns.
3. **Featured Case Study Spotlight:** Full-width `#EEF1F5` tonal band highlighting the PSM II GPU Thermal Audit (`ASUS TURBO-GTX1070-8G`) with schematic diagram and key methodology facts.
4. **Selected Engineering & Industrial Work:** Progressive-enhancement category filter (`All`, `Thermal & R&D`, `Aerospace`, `Optimization`) synced with `?focus=` query param above stepped editorial project rows linking to static case study pages.
5. **Experience & Academic Ledger:** Swiss tabular chronology with `tabular-nums` dates, roles, organizations, locations, and verified scope.
6. **Technical Capabilities Matrix:** Four-column border-divided domain matrix (no percentage bars).
7. **Leadership, Language & Credentials:** Horizontal specification ledger highlighting ROTU Cadet training, MUET Band 4, academic CGPA standing, and regional availability.
8. **Contact & CV Dossier Band:** High-contrast closing band with live GitHub links and clean conditional states for email copy, LinkedIn, and CV download.

### Dedicated Case Study Pages (`/projects/[slug]/`)
Static pages for all four verified projects with breadcrumb navigation, technical spec strip, bespoke SVG engineering diagram, *Context & Objective*, *Methodology & Execution*, *Key Outcomes & Evidence*, *Deliverables*, and Previous/Next navigation.

## Component & Accessibility Floor
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`) and skip-to-main link.
- Minimum `44x44px` tap targets on mobile menu toggle, nav links in drawer, and filter controls.
- Visible `:focus-visible` outlines (`2px solid #1D4ED8`, `2px` offset) everywhere.
- `scroll-margin-top: 5.5rem` on anchor targets beneath the sticky header.
- Explicit property transitions only (never `transition: all`) and full `prefers-reduced-motion: reduce` support.
- All decorative inline SVGs marked `aria-hidden="true"` with plain HTML captions underneath.
- Zero horizontal overflow at `375px`, `768px`, `1024px`, and `1440px`.

## Copy & Anti-Pattern Rules
- Zero em-dashes, en-dashes, or double-hyphens in prose copy. Use commas, colons, parentheses, or "to" for date ranges.
- Zero invented metrics, temperatures, cost savings, or unverified claims.
- Only reference the individual single-fanned `ASUS TURBO-GTX1070-8G` in the FYP case study.
- No uppercase tracked eyebrows, no non-sequential `01/02` numbering, no arrows appended to button labels, no percentage skill bars, no emojis as UI icons.
- Every internal link and asset URL passes through `withBase()` so both root custom domains (`/`) and GitHub Pages subpaths (`/portofolio/`) work identically.
