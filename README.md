# IDENTEE — Warm Luxury Redesign

Drop these files into your existing project at the matching paths (same
filenames as before — `Navbar.jsx`, `Footer.jsx`, `Hero.jsx`, etc.). Same
page structure and sections, restyled per your brief.

## What changed

- **tailwind.config.js / src/index.css** — new warm-luxury tokens using your
  exact hex values (`#F8F5EE`, `#EFE6D7`, `#C89A52`, `#222222`, `#2E2620`,
  etc.), mapped onto the _same_ class names your components already use
  (`bg-paper`, `text-ink`, `bg-bone`, `text-clay`...). No pure black anywhere.
- **Navbar** — transparent over the hero, glassmorphism + gold hairline
  border on scroll, slightly larger logo plate, gold underline on nav hover.
- **Hero** — cinematic overlay (`rgba(20,20,20,.45)`), oversized headline
  with the gold swoosh, floating badge chips (Made in India / Premium
  Cotton / Single Piece Orders / Pan India), video slot ready for your
  footage (see below).
- **WhyChoose** — 28px luxury cards, gradient gold icon circles, lift + gold
  glow on hover.
- **Collections** — dropped stock-count copy, replaced with an "Explore →"
  reveal on hover.
- **About** — warm espresso background (not black), stats swapped from fake
  numbers to Premium Fabric / Made in Coimbatore / Pan India / Custom Orders.
- **Customize** — renamed to your exact copy ("Create Something That's
  Yours."), 4 steps (Choose T-shirt → Choose Color → Upload Design → Preview
  Before Print), video slot on the right for a product-demo loop.
- **Testimonials / Footer** — recolored to espresso brown (`#2E2620`), gold
  hover states, footer stays luxury-dark instead of pure black.
- **Instagram grid** — gold-tinted hover overlay with icon + Follow chip.
- **Newsletter** — "Join the Identee Community" heading, gold accent line,
  warm cream container.
- Added the small pieces that were referenced but not in the files you sent
  (`Button.jsx`, `InstagramIcon.jsx`, `useScrolled.js`, and `data/*.js`) so
  the package is self-contained. If you already have real versions of these,
  keep yours — only the _tokens_ need to match for the new palette to apply.

## Still needs from you

Two spots are wired for video but currently fall back to a still image —
set the src and they'll autoplay/loop automatically:

- `src/sections/Hero.jsx` → `HERO_VIDEO_SRC`
- `src/sections/Customize.jsx` → `CUSTOMISER_VIDEO_SRC`

Also swap the `picsum.photos` placeholders in `src/data/*.js` and the About/
Hero/Customize sections for real campaign photography when ready — every
image is warm-toned (not desaturated) so it'll sit correctly against the
new palette without extra editing.

`src/assets/identee-logo.png` isn't included — keep your existing gold+black
logo file at that path.
