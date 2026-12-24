@AGENTS.md

# Physio First Rehab: demo website

Local demo for a physiotherapy clinic in Ilford, Essex (2 practitioners), to show the client the
direction before the real build. Keep it simple and visual. This is a client project.

## Stack
- Next.js (App Router), TypeScript, plain CSS (no Tailwind). No database, CMS or auth.
- Icons: lucide-react. Fonts: Sora (headings) and Manrope (body) via next/font.
- Don't add other libraries without asking.

## Hosting
- GitHub Pages at physiofirstrehab.ashars.co.uk, as a static export (`output: "export"`), so no
  server-only Next.js features. `.github/workflows/deploy.yml` deploys on every push to `main`.

## Structure
- `src/content/*.ts`: all page text, as plain objects
- `src/components/`: small reusable components
- `src/styles/`: all styling, in four files loaded in this order:
  `reset.css` (browser defaults), `general.css` (colour and spacing tokens, text, links, buttons),
  `layout.css` (sections, grids, header, footer), `components.css` (cards, lists, article text)

## Styling rules
- Pages and components use the existing semantic class names (`section`, `card`, `title-section`,
  `copy`...) and the shared components in `src/components/ui.tsx`. No inline styles, no utility classes.
- Reuse a class before adding one. A new class goes in the stylesheet that fits it, never in a page.
- Colours, radius and spacing come from the tokens in `general.css`. Never hard-code a hex value elsewhere.
- Dark sections work by swapping the colour role tokens in `layout.css`; don't write per-component
  dark overrides.
- Breakpoints: 40rem, 48rem, 64rem. Write mobile first.
- `IGNORE/` (private notes) and `/reference` (design screenshots) are git-ignored. Never commit them.

## Design
- Follow the layout, spacing and feel of the `/reference` screenshots, never their colours, logo,
  images or wording.
- The palette is the blues of the current physiofirstrehab.co.uk, for now.
- Clean and plain: no gradients or heavy effects. Rounded cards, generous whitespace, large headings.
- Mobile-first. Every page must work at 360px wide.
- Every page has a sticky header with logo, nav and a "Book now" button. The button does nothing yet.
- Pages are information only for now: no forms, carousels or other interaction.
- Show the version as `1.<commit count>` in the footer.
- Ask for confirmation before destructive or exit actions in the interface.

## Content
- Text is the client's own, kept the same as the current physiofirstrehab.co.uk with only spelling
  fixed. Don't reword it. Never copy text or images from any other site.
- Never invent facts: no made-up qualifications, prices, reviews, awards or medical claims. Use
  placeholders such as `[TODO: practitioner bio]` or `£[price]`.
- Testimonials are the real ones from the client's site. Label any placeholder one "Sample testimonial".
- Use grey labelled placeholder blocks or `/public/placeholder/*` for images. No photos of real people.

## Pages
Home `/`, Treatments `/treatments` with one shared template at `/treatments/[slug]`, Appointments
`/appointments`, Team `/team`, Testimonials `/testimonials`, Rooms `/rooms`, Contact `/contact`,
Useful Links `/useful-links`.
Treatments are listed in `src/content/treatments.ts`. (Occupational Therapy comes later.)

## Code
- Build one page or component at a time. Change only what the task needs.
- Simple code, short natural comments, no extra abstractions.
- Semantic HTML, alt text, labelled form fields, visible focus states.
- `npm run build` must pass after each step. Fuller testing happens once, right before a PR.

## Git
- Work on an `ashar/<what-it-does>` branch, never directly on `main`, and say the branch name.
- Commit freely, one commit per feature, fix or task. Subject format: `Page: what changed`.
- Never credit Claude in commits or PRs.
- Never push, open a PR or merge until told to.
- PR descriptions use a table: Area, Type, What, Before, After.

## Talking to Ashar
- Short, plain answers. Show changes and plans as one before/after table.
- For bigger tasks, say how you understand it first. Ask instead of guessing.
- After a change, give the URL to check.
- Keep a list of parked items and bring them up again.

## Parked
- Booking page (Cal.com in the final site): not built; "Book now" goes nowhere for now.
- Confirm with the client: which mobile number is right, the duplicated testimonial, and whether
  "cheque or cash only" still applies.
- No text exists yet for team profiles or for orthopaedic care, stroke rehabilitation, geriatric
  support and sports massage pages, so those are not built.
- "Send-to-developer" client feedback feature: do not build yet.
