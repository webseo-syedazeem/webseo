# WebSEO Design System

This foundation is derived from the supplied homepage, services, and service-detail references. The visual language pairs high-contrast charcoal sections with clean white bands and a focused orange accent.

## Core Tokens

- **Brand:** `brand-500` (`#ff7108`) is the primary accent. Use `brand-400` and `brand-600` for gradients and interaction states.
- **Dark surfaces:** `ink-950` through `ink-800` provide the page, section, and raised-card hierarchy.
- **Light surfaces:** white, `ink-50`, and `ink-100` provide the light-section hierarchy.
- **Semantic colors:** prefer `background`, `foreground`, `surface`, `surface-raised`, `surface-muted`, `muted`, `border`, and `accent` over raw palette values.
- **Themes:** apply `.theme-dark` or `.theme-light` to a section. Descendant semantic tokens and components adapt automatically.

## Typography

All font families, sizes, weights and line heights are tokens in `app/globals.css` (`:root`). Change a token once and every page and the dashboard follow.

- **Families:** `--font-body`, `--font-heading`, `--font-code`. The fonts themselves are loaded in `app/layout.tsx` (next/font).
- **Sizes:** `--fs-2xs` (11px) · `--fs-xs` (12px) · `--fs-sm` (13px) · `--fs-md` (14px) · `--fs-base` (15px) · `--fs-lg` (16px) · `--fs-xl` (18px) · `--fs-2xl` · `--fs-3xl`, plus headings `--fs-heading-sm`, `--fs-heading`, `--fs-cta`, `--fs-hero`, `--fs-page-title`.
- **Weights:** `--fw-regular`, `--fw-medium`, `--fw-semibold`, `--fw-bold`, `--fw-heavy`.
- Never hard-code a font size in a CSS module — use a token.

- Geist is the primary sans serif; Geist Mono is reserved for technical content.
- `h1`: `2.5rem` to `4.75rem`; `h2`: `2rem` to `3.5rem`; `h3`: `1.5rem` to `2.25rem`; `h4`: `1.25rem` to `1.5rem`.
- Use `.text-display` only for major hero statements, `.text-lead` for supporting copy, and `.eyebrow` for short uppercase section labels.
- Headings use weight `700`, tight line height, zero letter spacing, and balanced wrapping. Body copy uses `1rem/1.6`.

## Layout

- **Spacing scale:** `--space-1` (0.25rem) … `--space-16` (4rem). Sections use `--section-pad-y`, headings sit `--section-gap` above content, cards use `--card-pad`, grids use `--grid-gap`.
- `Container` sizes: `sm` (`48rem`), `md` (`64rem`), `lg` (`75rem`, default), and `xl` (`87.5rem`).
- Page gutters scale from `1.25rem` to `2rem` and `3rem`.
- `.section-space` scales from `5rem` to `6rem` and `7rem` vertically.
- Breakpoints: `xs 30rem`, `sm 40rem`, `md 48rem`, `lg 64rem`, `xl 80rem`, `2xl 96rem`.

## Shape And Elevation

- Radii: `sm 0.375rem`, `md 0.5rem`, `lg 0.75rem`, `xl 1rem`. Avoid pill shapes except for status labels.
- Use `shadow-sm` on light cards, `shadow-dark` on dark cards, and `shadow-brand` only for emphasized orange actions.
- Use `--gradient-brand` for primary actions and sparingly use `--gradient-dark` or `--gradient-glow` for dark-section depth.

## Reusable Primitives

- `Container`: establishes shared width and responsive gutters.
- `Button` / `ButtonLink`: variants are `primary`, `outline`, and `subtle`; sizes are `sm`, `md`, and `lg`.
- `SectionHeading`: composes an optional eyebrow, semantic `h2`, and optional lead copy.
- `SurfaceCard`: semantic `article`, `div`, or `li` surface using current theme tokens.

Import primitives from `@/components/ui`. Use `buttonStyles()` when applying button styling to framework links.

## Page Building Blocks

Inner pages are composed from `components/sections`:

- `PageHero` — breadcrumb, eyebrow, title with orange accent, highlights, actions and slanted image/graphic.
- `Section` + `SectionHeader` — full-width light/dark/muted band with the shared heading row.
- `OfferGrid`, `FeatureGrid`, `PricingGrid`, `TechStack`, `ServiceShowcase`, `ProjectShowcase`, `IndustryCards`, `CheckList`.
- Home sections (`ProcessSection`, `IndustriesSection`, `FinalCtaSection`) accept props so other pages reuse them.

Page content lives in `config/` (services, industries, projects, navigation, pages). Forms use the global `.field`, `.input`, `.textarea`, `.select` classes; long-form content uses `.prose`.

## Global Header

- `Header` lives in `components/layout/header.tsx` and is mounted once in the root layout.
- The desktop navigation uses compact `4.625rem` proportions; mobile uses a `4.5rem` header and native disclosure controls.
- Header dropdowns and the mobile menu use semantic `details` and `summary` elements, keeping navigation keyboard accessible without client-side JavaScript.
- Replace the temporary CSS wordmark when approved brand artwork is supplied. Add phone contact details only after they are verified.

## Usage Rules

- Alternate dark and light full-width sections in the reference style; do not place whole sections inside floating cards.
- Orange communicates brand emphasis and primary actions. Do not flood large surfaces with it.
- Keep card imagery and copy specific to real supplied content. Never fabricate company metrics, testimonials, or contact data.
- Use semantic HTML, visible focus states, reduced-motion support, and sufficient contrast.
- Use `next/image` for suitable raster content and provide accurate dimensions and alternative text.
