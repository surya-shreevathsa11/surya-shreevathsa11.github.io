# Style proposal: Blueprint

Clean light base with schematic and PCB-inspired accents. Content first, decoration second.

## Palette
- Background: warm off-white #F7F8F5, with a faint 24px engineering grid (1px lines at 6% opacity)
- Ink: #101828 (text), muted #475467
- Primary accent: blueprint blue #1D4ED8; secondary accent: copper #B45309 (used sparingly, like PCB traces and pads)
- Cards: white with a 1px #D0D5DD border; hover lifts the border to blueprint blue

## Type
- Headings: a geometric sans (Space Grotesk via next/font)
- Body: Inter via next/font
- Labels, dates, tags: JetBrains Mono, small and uppercase with wide tracking, styled like schematic annotations

## Motifs
- Section headings carry a small reference designator, e.g. "J1 / ABOUT", "U2 / PROJECTS"
- Thin copper-coloured trace lines connect section headers to content; corner tick marks on the photo frame like PCB fiducials
- Project cards show a mono "status" chip (Shipped, Open source, Private, Prototype)
- No heavy animation: a subtle fade-up on scroll, disabled for prefers-reduced-motion

## Layout
- Single page with a sticky minimal nav (About, Services, Skills, Experience, Projects, FAQ, Contact)
- Hero: photo left in a fiducial-cornered frame, headline and buttons right; stacks on mobile
- Projects: two-column card grid on desktop, one column on mobile; software cards first
- Max content width 1100px; mobile-first; keyboard-navigable; contrast at least WCAG AA

## Photo
Portrait (3:4), JPEG at 750x1000 with metadata stripped, shown via next/image with descriptive alt text.
