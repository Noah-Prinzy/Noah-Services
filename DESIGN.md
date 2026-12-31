# DESIGN.md: Noah Devs

The look of the site, agreed with Noah on 2026-12-31. All values live in `app/globals.css`.

## Idea

The logo is a hexagon with a cube in it. On the home page that hexagon is a real cube whose sides are Noah's projects. The packages are folders in one drawer. The four steps of the work build the logo.

## Colour

Taken from the logo: emerald and black.

| Token | Value | Use |
|---|---|---|
| `--em` | `#00a372` | Ground of Home, Packages and Contact; the main button on dark |
| `--k` | `#0b0b0b` | Text, the main button on light, dark sections |
| white | `#ffffff` | Reading sections |
| `--mint` | `#d3f4e6` | Quiet ground |
| `--deep` | `#04392b` | Quiet dark ground |
| folders | `#8fe0c0`, `#2b312f` | The two extra folder tones |

- Text on emerald is black. White on emerald fails the contrast rule.
- Each project keeps its own two colours (`data/projects.ts`).
- One theme. No blue.

## Type

- Headings, prices and package names: Gasoek One, set large, line height 0.86 to 0.95.
- Everything else: Instrument Sans, 18px on 1.45.
- Rozha One appears only inside the sample sites.

## Shape

Buttons and fields 14px, pictures 14 to 20px, cards and folders 28px. Lines are 2px black.

## Movement

- The cube turns slowly, and stops for good once a visitor touches or drags it. It rests off the screen and with reduced motion.
- Project folders stack while scrolling; every name and its link stay visible.
- A folder's sample slides up when its tab is chosen.

## Words

- Professional and plain. No place names in the site's own text, no jargon in headings, no em dashes, middle dots or emoji.
- A project without a working address is shown with its screenshot and the word "Preview".
- Prices appear in shillings, dollars and pounds (`data/packages.ts`).
- School certificates are described, never pictured: they show a date of birth and a student number.
