@AGENTS.md

# Physio First Rehab: demo website

Local demo for a physiotherapy clinic in Ilford, Essex (2 practitioners), to show the client the
direction before the real build. Keep it simple and visual. This is a client project.

## Stack
- Next.js (App Router), TypeScript, Tailwind CSS. No database, CMS or auth.
- Icons: lucide-react. Fonts: Sora (headings) and Manrope (body) via next/font.
- Don't add other libraries without asking.

## Structure
- `src/content/*.ts`: all page text, as plain objects
- `src/components/`: small reusable components
- `src/app/globals.css`: theme colours. Never hard-code hex values in components.
- `IGNORE/` (private notes) and `/reference` (design screenshots) are git-ignored. Never commit them.

## Design
- Follow the layout, spacing and feel of the `/reference` screenshots, never their colours, logo,
  images or wording.
- The palette is the blues of the current physiofirstrehab.co.uk, for now.
- Clean and plain: no gradients or heavy effects. `rounded-2xl` cards, generous whitespace, large headings.
- Mobile-first. Every page must work at 360px wide.
- Every page has a sticky header with logo, nav and a "Book now" button. The button does nothing yet.
- Pages are information only for now: no forms, carousels or other interaction.
- Show the version as `1.<commit count>` in the footer.
- Ask for confirmation before destructive or exit actions in the interface.

## Content
- Text comes from the client's current site, physiofirstrehab.co.uk, tidied up. Never copy text or
  images from any other site.
- Never invent facts: no made-up qualifications, prices, reviews, awards or medical claims. Use
  placeholders such as `[TODO: practitioner bio]` or `£[price]`.
- Testimonials are the real ones from the client's site. Label any placeholder one "Sample testimonial".
- Use grey labelled placeholder blocks or `/public/placeholder/*` for images. No photos of real people.

## Pages
Home `/`, Treatments `/treatments` with one shared template at `/treatments/[slug]`, Appointments & fees
`/appointments`, Team `/team`, Testimonials `/testimonials`, Rooms `/rooms`, Contact `/contact`.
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
- Confirm with the client: mobile number, team names and bios, text for treatments marked `[TODO]`.
- "Send-to-developer" client feedback feature: do not build yet.
