# TactileLens website design reference

## Direction

One simple page that anyone can understand quickly, including teachers and
people with low vision. Short sentences, plenty of white space, large text,
no clutter.

## Colours (only these three)

1. Brand blue `#003797`: buttons, links, icons and the hero. The hero may fade
   from `#165CC4` into it.
2. Dark navy `#10213D`: all body text and headings.
3. Light background `#F4F7FC`, with white `#FFFFFF` for cards.

No other accent colours. White text only on the blue hero and blue buttons.

## Type and layout

- Poppins: headings 600, body 400. Body text 18px, line height 1.6.
- Content width about 1100px, centred, with generous spacing between sections.
- Only slightly rounded corners: 8px on cards, panels and buttons, 6px on
  small tiles. Nothing fully round. Soft, light shadows only.
- Each section starts with a centred small blue label, the heading, and one
  short sentence. Content sits in light panels with thin borders.
- Hero: centred text, then the three phones, large, reaching into the next
  section. A faint white dot grid echoes the app's headers.
- Features: one white panel split into three by thin lines.
- How it works: three columns. Each phone rises from a light tile, then a
  numbered step with a thin line leading to the next.
- About sits next to a large Braille cell showing the letter "t".
- Wide images are cropped with CSS (`object-fit: cover`) to hide their empty
  edges; the image files are never changed.
- The footer has no links: only the logo and "© 2026 TactileLens".
- Mobile first: the phones stack under the text on small screens.

## Sections (keep it to these)

1. Navbar: logo and "TactileLens", links to Features, How it works and About,
   and one blue "Get the app" button.
2. Hero on the blue gradient, with the three-phone image.
3. Features: one white panel split into three (icon, title, one line).
4. How it works: three numbered steps in columns, each with a straight (not
   tilted) phone screenshot (the `*_framed.png` files).
5. App preview: the slanted stack image, full width, with a short caption.
6. Download: the "Download APK" button (brand blue, white text, 12px corners,
   download icon) linking to `/download`, version and size below it, 4 install
   steps, trust notes and the SHA-256 with a copy button. iPhone/iPad get a
   disabled "Android only" button. Desktop gets a QR code (inline SVG). The
   navbar and hero "Get the app" buttons scroll here. Never commit an APK.
7. About: two or three sentences about the capstone project.
8. Footer: logo and "© 2026 TactileLens" (no links).

## Images

Images live in `public/images/`: the logo in `brand/` and real app screenshots,
already in phone frames, in `screens/`.
Use them exactly as given: don't redraw them, put them in another mockup or
create fake app screens. Every image needs alt text. The site icons are
`src/app/favicon.ico` and `src/app/apple-icon.png`.

## Accessibility

WCAG AA contrast (`npm run check:contrast`), visible focus outlines, one H1,
proper heading order and a "Skip to content" link. The only motion is a gentle
float on the phone images, and it turns off for `prefers-reduced-motion`.
