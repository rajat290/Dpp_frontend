# FibraTrace visual design system

**Status:** Phase 1 foundation  
**Purpose:** Establish one coherent visual language for FibraTrace's marketing website and product experience before page-by-page redesign work begins.

## Design principle

**Enterprise editorial + real manufacturing + product-led storytelling.**

FibraTrace should feel like a credible supply-chain data platform rooted in physical manufacturing. Photography establishes industry relevance, the product interface demonstrates operational capability, and the visual system connects the two.

This is an original FibraTrace direction informed by the communication strengths observed in Retraced and TrusTrace. It is not a reproduction of either company's brand or layouts.

## Brand foundations

### Brand personality

Confident, warm and human: people first, solid colour blocks, large headlines. No dashboard screenshots on marketing pages.

### Core palette (sage slate)

Source: https://coolors.co/cad2c5-84a98c-52796f-354f52-2f3e46. Tokens live in `app/design-system/tokens.css`.

| Token | Value | Usage |
|---|---|---|
| `--c-800` | `#2F3E46` | Headings, dark blocks, sidebars, footer |
| `--c-700` | `#354F52` | Primary actions, dark blocks |
| `--c-500` | `#52796F` | Blocks with white text |
| `--c-400` | `#84A98C` | Light blocks with dark text |
| `--c-200` | `#CAD2C5` | Soft blocks, text on dark |

## Photography

Real people in textile work, listed in `lib/photos.ts` (Unsplash License). Never present them as customers or staff. Testimonials go in `lib/testimonials.ts` and must be real and approved in writing.

## Components

Tailwind CSS with restyled shadcn components (`components/shadcn/`) and Aceternity-style patterns (`components/aceternity/`). Icons are Phosphor, light weight, through `components/ui/icons.tsx`.

## Typography

Fraunces (soft serif) for headings, Schibsted Grotesk for body and interface text, both loaded with `next/font`.

## Layout and spacing

- Use a 4px spacing base.
- Keep content within a consistent maximum width of approximately 1248px.
- Use responsive page gutters rather than fixed desktop-only padding.
- Give major sections generous but purposeful vertical spacing.
- Use consistent grid gaps and align section headings with their content.
- Avoid large empty areas that do not serve hierarchy, imagery or breathing room.

## Components and surfaces

- Cards should use white or clearly differentiated surfaces, subtle borders and restrained shadows.
- Use a consistent radius scale; avoid mixing many unrelated corner treatments.
- Buttons should have clear primary, secondary and text-link variants.
- Interactive controls must have visible hover, focus, disabled and active states.
- Focus indicators must remain visible and accessible.
- Keep motion short and purposeful; respect reduced-motion preferences.

## Photography and visual assets

### Approved subjects

1. Natural fibres, yarn, woven and knitted fabrics, material close-ups.
2. Realistic garment and finished-product photography.
3. Textile manufacturing, production floors, inspection and supplier operations.
4. Product labels, QR hangtags, packaging and passport experiences.
5. Genuine FibraTrace application screens and operational workflows.

### Image rules

- Prefer original FibraTrace-created imagery and real product screenshots.
- Keep photography editorial, tactile, naturally lit and industry-specific.
- Use consistent colour correction and restrained overlays.
- Choose images that explain the adjacent content, not images used only to fill space.
- Avoid generic office-meeting stock photography, unrelated lifestyle imagery, synthetic-looking AI faces and decorative 3D illustrations.
- Never present a generated or fictional customer, factory, supplier or product as a real customer deployment.
- Clearly label illustrative demo records and sample workflows.

### Product visual rules

- Prefer real application screenshots over hand-drawn approximations.
- If a concept visual is necessary, make it consistent with the actual product data model and clearly illustrative.
- Keep product, material, supplier, evidence and passport details connected across the story.

## Accessibility and responsive behaviour

- Body copy defaults to 16px; secondary copy should generally remain at least 14px.
- Maintain strong text/background contrast.
- Do not rely on colour alone for status or meaning.
- Ensure controls have comfortable touch targets on mobile.
- Reflow multi-column layouts cleanly at tablet and mobile widths.
- Preserve readable line lengths and avoid horizontal scrolling.
- Respect `prefers-reduced-motion`.

## Design-system implementation contract

- `app/design-system/tokens.css` is the shared token source.
- `app/globals.css` imports the tokens globally.
- Existing legacy CSS variables remain in place during migration.
- Phase 1 does not globally restyle existing pages; later phases adopt tokens intentionally, page by page.
- New components should use the shared tokens instead of introducing new one-off colours, spacing, radii or shadows.
- When a token changes, update this document and the CSS token source together.

## Phase 1 acceptance checklist

- [x] Move to the sage-slate identity.
- [x] Standardise display and body font families.
- [x] Define brand, neutral, semantic and surface colours.
- [x] Define readable type sizes and line heights.
- [x] Define spacing, layout, shape, elevation and motion tokens.
- [x] Define photography and product-visual rules.
- [x] Document accessibility and mobile behaviour.
- [x] Make tokens available globally without changing existing page appearance.
- [ ] Validate CI/build after implementation.
- [ ] Review the resulting production deployment before beginning Phase 2.

Headings (h1–h3) use Fraunces (soft serif, weight 500, sentence case). Body and interface text use Schibsted Grotesk.
