# Design System: Amirul Syamil Ikram

## Surface & Direction
- **Site owner:** Amirul Syamil Ikram Bin Adnan
- **GitHub repository:** `amirulsyamilikram.github.io` (live at `https://amirulsyamilikram.github.io/`)
- **Surface mode:** Clean Light Minimal Engineering Portfolio
- **Reference feel:** Airy, calm, readable portfolios inspired by clean Southeast Asian engineering and product portfolios. Real photographs lead; typography and spacing stay understated and human without flashy glows, fake stats, or AI-style clutter.
- **Audience:** Hiring managers, lead engineers, and graduate-programme recruiters at multinational engineering, aerospace, energy, and oil & gas companies in Malaysia and Singapore.

## Color Tokens (WCAG AA/AAA)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--color-paper` | `#FAFAFA` | Calm light canvas background |
| `--color-surface` | `#FFFFFF` | Cards, header, crisp document rows |
| `--color-surface-subtle` | `#F4F4F5` | Gentle alternating band & figure framing |
| `--color-ink` | `#111827` | Primary headings and strong contrast text |
| `--color-ink-muted` | `#4B5563` | Readable body copy, captions, dates |
| `--color-accent` | `#1D4ED8` | Restrained engineering cobalt for actions, active filters, focus rings |
| `--color-accent-hover` | `#1E40AF` | Hover and active link/button state |
| `--color-accent-soft` | `#EFF6FF` | Subtle tint for active filter tabs and callout notes |
| `--color-line` | `#E4E4E7` | Crisp hairline borders and section dividers |
| `--color-line-strong` | `#A1A1AA` | Stronger interactive borders |

## Typography
- **Headings (`--font-heading`):** `Plus Jakarta Sans` (weights 500, 600, 700), clean modern geometric-humanist sans, tight `-0.025em` tracking on H1/H2.
- **Body & UI (`--font-sans`):** `Inter` (weights 400, 500, 600), comfortable `16px` base, `1.65` leading, `66ch` max measure.
- **Technical Identifiers (`--font-mono`):** `IBM Plex Mono` (weights 400, 500), reserved strictly for part numbers (`ASUS TURBO-GTX1070-8G`), course codes (`BMKC 4944`, `BMKK 4913`), credential IDs, and aligned dates/numeric columns.

## Layout & Rhythm
- Container max width: `66rem` (`1056px`), horizontal padding `1.25rem` mobile / `2rem` tablet & desktop.
- Vertical rhythm: `py-14 md:py-20` between sections, separated by single hairline rules or gentle `#FAFAFA` / `#FFFFFF` / `#F4F4F5` tonal shifts.
- Images: real cropped photographs inside `rounded-xl` hairline-bordered `<figure>` frames with plain-English `<figcaption>` labels below every photo.

## Page Sections (Homepage)
1. **Home / Hero:** Name, short positioning line, one-paragraph intro, `View Projects` + `Download CV (PDF)` + `Open-Source Blueprints` actions, cropped workshop portrait with caption, and 4-item quick facts bar.
2. **About:** Plain-language background paragraphs and 3 focus pillars.
3. **Engineering Projects:** Category filter tabs (`All`, `Design & Open-Source`, `Thermal & Analysis`, `Industrial`) above 2-column photo-led project cards linking to full case study pages and PDF blueprints.
4. **Open-Source & PDF Blueprints:** Dedicated document library listing all 5 technical PDF blueprints and the 1-page CV PDF with license/type labels and direct open/download buttons.
5. **Experience & Military Leadership:** Chronological industrial timeline with inline real cropped, labeled photographs (PCA Group, SAM Singapore, SAM Penang), plus the PALAPES DARAT Second Lieutenant commissioning showcase.
6. **Education & Certifications:** UTeM & Politeknik Seberang Perai qualifications plus verified CSSC Lean Six Sigma White Belt (with certificate preview) and TRIZ Level 1.
7. **Skills:** Five clean groups (Mechanical & Manufacturing, Quality & Improvement, Software & Technology, Leadership, Languages).
8. **Contact:** Calm closing band with location, `amirulsyamilikram@gmail.com` (`Send email` + `Copy email`), `LinkedIn`, `GitHub`, and `Download CV (PDF)`.

## Content & Integrity Rules
- Zero em-dashes, en-dashes, or double-hyphens in prose copy or generated PDFs.
- Zero invented metrics, wind-tunnel outputs, part weights, cost savings, or unverified certificates.
- FYP Thermal Audit references strictly the individual single-fanned `ASUS TURBO-GTX1070-8G`.
- Never expose private reference phone numbers, IC numbers, confidential employer drawings, or token files.
- Wrap every internal link, image `src`, and PDF `href` in `withBase()` from `src/utils/paths.ts`.
