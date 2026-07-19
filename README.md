# Fox Landscape & Construction — Website Rebuild

A complete redesign of [boisefoxlandscape.com](https://www.boisefoxlandscape.com/) built as a static site — plain HTML/CSS/JS, no build step. Open `index.html` in a browser to preview.

## Site map

| Page | File |
|---|---|
| Home | `index.html` |
| Contact / estimate | `contact.html` |
| Complete Yard Installation | `services/complete-yard-installation.html` |
| Paver Patios & Hardscaping | `services/paver-patios.html` |
| Sod Installation | `services/sod-installation.html` |
| Artificial Turf | `services/artificial-turf.html` |
| Sprinklers & Irrigation | `services/sprinkler-installation-repair.html` |
| Wood Trellis & Pergolas | `services/pergolas.html` |
| Landscape Lighting | `services/landscape-lighting.html` |
| Water Features | `services/water-features.html` |

Plus `sitemap.xml` and `robots.txt` for search engines.

## Before launch — checklist

1. **Replace the sample reviews.** The three review cards on the homepage (`#reviews` section) are clearly-labeled placeholders. Pull Tom's 3 best real Google reviews and paste them in (names as shown on Google, e.g. "Sarah M."). Also fix the "Read Our Google Reviews" button to link directly to his Google Business profile review page.
2. **Wire up the quote forms.** Both forms (`index.html` and `contact.html`) currently show a friendly demo alert. Create a free [Formspree](https://formspree.io) form, then on each `<form>` set `action="https://formspree.io/f/XXXX"` and `data-endpoint="https://formspree.io/f/XXXX"` (any non-empty value disables the demo alert).
3. **Swap the four stock photos for Tom's real project photos** when he has them:
   - `images/complete-yard-dusk.jpg` (Unsplash)
   - `images/lighting-night.jpg` (Unsplash)
   - `images/water-feature-garden.jpg` (Unsplash)
   - `images/crew-at-work.jpg` (Unsplash — ideally replace with a photo of Tom/his crew; a real face builds trust)
   All other photos are Tom's own work, pulled from his current Wix site at full size.
4. **Verify the "licensed & insured" line** in the footer with Tom before launch (and add his Idaho contractor registration number if he has one).
5. **Upgrade the email.** `Tom2918600@gmail.com` is used throughout because it's his current address — recommend setting up `tom@boisefoxlandscape.com` and find/replacing it (looks far more professional on bids).
6. **Google Business Profile.** The biggest lead driver for a company like this isn't the website — it's Maps. Make sure his profile is claimed, categories set (Landscaper, Landscape Designer), photos uploaded, and the website URL updated after launch.
7. **Point the domain.** Host anywhere static (Netlify/Vercel/Cloudflare Pages are free), then move the `boisefoxlandscape.com` DNS off Wix. Keep the same URLs where possible; the service page URLs here differ from Wix's, so add 301 redirects from the old Wix paths if the host supports it.

## Design system

- **Colors:** pine green `#1e3a2a`, fox orange `#e2711d`, cream `#faf6ee`, sand `#f0e8d9` (all defined as CSS variables in `css/style.css`)
- **Type:** Fraunces (display) + Inter (body) via Google Fonts
- **Logo:** inline SVG fox mark (orange). Tom's original blue fox PNG is on his Wix media if he'd rather keep blue — just change the `fill` on the SVGs and the `--fox` variable.

## Accessibility (ADA / WCAG 2.1 AA)

The site is built to **WCAG 2.1 Level AA**, the standard courts and settlements use to judge website accessibility. This matters: automated-scan "drive-by" ADA lawsuits and demand letters target small-business sites, and Tom's current Wix site is more exposed than most. What's in place:

- **Color contrast:** every text and icon color pair was measured and meets AA (4.5:1 for normal text, 3:1 for large text/graphics). The bright brand orange (`#e2711d`) is now used only on dark backgrounds and the logo; a deeper orange (`#a8480c`) carries text/links on light backgrounds, and an amber (`#f2994a`) is used for accent text on the dark green sections. Buttons use `#b8500f` so white text passes.
- **Keyboard access:** a "Skip to main content" link on every page, a high-visibility focus ring that shows on both light and dark backgrounds, and full keyboard operability.
- **Screen readers:** meaningful images have descriptive alt text; decorative icons are `aria-hidden`; every page has proper landmarks (`header`/`nav`/`main`/`footer`) and a single `<main id="main">`; every form field has an associated `<label>`.
- **Motion:** `prefers-reduced-motion` disables scroll animations for visitors who ask for it.
- **[accessibility.html](accessibility.html):** a public accessibility statement (linked in the footer) that names the WCAG 2.1 AA target and gives phone/email for reporting barriers. Having this page and a way to report issues is itself a good-faith signal if anyone ever complains.

Re-run the contrast check anytime you change a color: the checker script is in the scratchpad (`verify.js`). **Note:** accessibility is ongoing — if Tom adds content later (PDFs, embedded widgets, new photos), those need alt text / checking too. This is not legal advice; for a binding opinion he should talk to an attorney, but building to AA removes almost all the common ammunition.

## Notes

- Sample reviews are marked with HTML comments and visible "Sample Review — replace" labels so nothing fake can accidentally ship.
- Each service page has unique copy, local keywords (Boise/Meridian/Treasure Valley), FAQ schema (JSON-LD), canonical URLs, and OG tags. Homepage has LocalBusiness schema.
- Mobile gets a sticky call bar (call + estimate buttons) pinned to the bottom of the screen.
