# Design System: Amirul Syamil Ikram

## Surface and Direction
- **Site owner:** Amirul Syamil Ikram Bin Adnan
- **GitHub repository:** `amirulsyamilikram.github.io` (live at `https://amirulsyamilikram.github.io/`)
- **Surface mode:** Clean Light Minimal Engineering Portfolio
- **Tone:** Natural, direct, human written engineering prose. Short well spaced paragraphs, clear headings, scannable bullet points, and genuine photographs and technical drawings.
- **Writing style:** Zero semicolons, zero em dashes, zero en dashes, zero double hyphens, and avoid unnecessary hyphens in prose. Use `"to"` for ranges and commas or periods instead.

## Color Tokens (WCAG AA/AAA)
| Token | Value | Role |
| :--- | :--- | :--- |
| `--color-paper` | `#FAFAFA` | Calm light canvas background |
| `--color-surface` | `#FFFFFF` | Cards, header, crisp document rows |
| `--color-surface-subtle` | `#F4F4F5` | Gentle alternating band and figure framing |
| `--color-ink` | `#111827` | Primary headings and strong contrast text |
| `--color-ink-muted` | `#4B5563` | Readable body copy, captions, dates |
| `--color-accent` | `#1D4ED8` | Restrained cobalt accent for actions, active filters, focus rings |
| `--color-accent-hover` | `#1E40AF` | Hover and active link/button state |
| `--color-accent-soft` | `#EFF6FF` | Subtle tint for active filter tabs and callout notes |
| `--color-line` | `#E4E4E7` | Crisp hairline borders and section dividers |
| `--color-line-strong` | `#A1A1AA` | Stronger interactive borders |

## Typography
- **Headings (`--font-heading`):** `Plus Jakarta Sans` (weights 500, 600, 700), clean modern tracking (`-0.025em`).
- **Body and UI (`--font-sans`):** `Inter` (weights 400, 500, 600), comfortable `16px` base, `1.65` leading, `64ch` max measure.
- **Technical Identifiers (`--font-mono`):** `IBM Plex Mono` (weights 400, 500), reserved strictly for part numbers, course codes, credential IDs, and aligned dates.

## Image Integrity Rules
- Never crop away the main subject, turbine blade tip, head, PCB edge, IR temperature marker, or CAD drawing label.
- Preserve native aspect ratios with `object-contain` for engineering drawings, plots, IR thermograms, and hardware documentation photos.
- Every image includes a short, plain English `<figcaption>` below it.

## Portfolio Content Rules
- **6 projects total:** LearnGen Wind Turbine, Single Fan GPU Thermal Audit, Laptop Cooling Pad CAD Design, Polymer SLS Printer (self directed research study), PCA Group R&D Internship, and SAM Aerospace Manufacturing.
- **4 formal technical reports (`public/docs/`):** Formatted to match Amirul's UTeM PSM II Progress Report (Times New Roman, pure white academic cover page, booktabs three line tables with captions above, uncropped native ratio figures with captions below, centered page numbers starting on Chapter 1).
- **1 public ATS résumé (`public/cv/Amirul-Syamil-Ikram-CV.pdf`):** Strictly one A4 page, pure black text, single column, zero military section or rank, zero laptop cooling pad, zero relevant coursework, zero `Expected` label beside graduation date, zero semicolons or hyphens.
- **Wrap every internal link, image `src`, and PDF `href`** in `withBase()` from `src/utils/paths.ts`.
