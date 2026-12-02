  # TactileLens Website

> **A student capstone project.** TactileLens is an Android app that turns printed math and text into Braille. This repository is the app's official one-page website.

![TactileLens app screens](public/images/screens/hero-three-phones.png)

## About TactileLens

TactileLens helps teachers prepare Braille faster. A teacher scans a printed lesson or worksheet with an Android phone, and the app returns accessible text and Braille:

- **UEB** (Unified English Braille) for text
- **Nemeth** Braille for math

We built TactileLens as our capstone project. Our goal is to make lessons more accessible for blind and low-vision students and to save teachers time when they prepare Braille.

## About the website

The website introduces the app, shows real screens from it, and is where people download it. It is a single page, kept simple and easy to read, including for people with low vision.

### What's on the page

| Section          | What it shows                                                                    |
| ---------------- | -------------------------------------------------------------------------------- |
| **Navbar**       | Logo, links to Features, How it works and About, and a **Get the app** button that scrolls to Download |
| **Hero**         | "Turn printed math and text into Braille." with three app screens                |
| **Features**     | Scan any page · Braille you can trust · Works offline too                        |
| **How it works** | The three steps of using the app, each with a real screenshot                    |
| **App preview**  | A wider look at the app's screens                                                |
| **Download**     | The APK download, install steps, safety notes and checksum                       |
| **About**        | The capstone project, next to a Braille cell showing the letter "t"              |
| **Footer**       | Logo and © 2026 TactileLens                                                      |

### How the app works

1. **Scan:** open the camera and fit the whole printed page inside the frame.
2. **Get text and Braille:** TactileLens reads the page and gives you text and Braille. Math is written in Nemeth.
3. **Save and organize:** keep your scans in History, and sort lessons and worksheets in Materials.

Braille is only shown once it is confirmed. Anything the app is unsure about is held for review instead of guessed. Guest mode scans on the phone with no internet. Signing in uses online scanning.

## Download the app

TactileLens is an **Android** app (Android 8.0 or newer, about 560 MB). Get it from the **Download** section of the website, or from [GitHub Releases](https://github.com/Aaeyron/TactileLens/releases).

### How the download works

- The **Get the app** buttons in the navbar and hero scroll to the **Download** section.
- **Download APK** links to `/download`. On Vercel, that path redirects ([`vercel.json`](vercel.json)) to the newest APK on GitHub Releases:
  `https://github.com/Aaeyron/TactileLens/releases/latest/download/TactileLens.apk`
- The page adapts to the visitor's device:
  - **Android:** the download button
  - **iPhone and iPad:** a disabled "Android only" button
  - **Desktop:** the button, plus a QR code to open the page on a phone
- The section also shows 4 install steps, notes about installing outside the Play Store, the SHA-256 checksum with a copy button, and a note that the Braille is not yet expert-reviewed.

> **Never commit an `.apk` file to this repository.** APKs are blocked by `.gitignore` and `.vercelignore`. The app is served only from GitHub Releases.

### Publishing a new version (for maintainers)

1. In the [TactileLens app repo](https://github.com/Aaeyron/TactileLens), create a GitHub Release and attach the APK named exactly **`TactileLens.apk`**.
2. Get its SHA-256 checksum:
   - Windows: `certutil -hashfile TactileLens.apk SHA256`
   - macOS/Linux: `shasum -a 256 TactileLens.apk`
3. In [`src/content/site.ts`](src/content/site.ts), update `version`, `size` and `sha256` in `download`. The checksum box stays hidden while `sha256` is empty.
4. Deploy, then open `https://<your-site>/download` on an Android phone and check that the APK starts downloading.

`/download` only works on Vercel, because the redirect lives in `vercel.json`. With `npm run dev`, that link shows a 404 page.

## Run the website locally

**You need:** [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/Aaeyron/TactileLens-Website.git
cd TactileLens-Website
npm install
npm run dev
```

Then open <http://localhost:3000> in your browser.

### Commands

| Command                  | What it does                                        |
| ------------------------ | --------------------------------------------------- |
| `npm run dev`            | Starts the site locally with live reload            |
| `npm run build`          | Builds the site for production                      |
| `npm start`              | Runs the production build                           |
| `npm run lint`           | Checks the code for mistakes                        |
| `npm run check:contrast` | Checks that all colours are readable (WCAG AA)      |
| `npm run screenshots`    | Saves page screenshots to `screenshots/` (needs `npm run dev` running and `npx playwright install chromium` once) |

Before you commit, make sure `npm run lint`, `npm run build` and `npm run check:contrast` all pass.

## Editing the website

- **Text and links:** everything you read on the page is in [`src/content/site.ts`](src/content/site.ts). Edit it there. You don't need to touch the page code.
- **Images:** the logo is in `public/images/brand/` and app screenshots are in `public/images/screens/`. Use only real app screenshots, exactly as they are.
- **Styles:** all styles are in `src/styles/globals.css`.
- **Design rules:** see [`docs/design-reference.md`](docs/design-reference.md).

### Project structure

```text
TactileLens-Website/
├── src/                           Website code
│   ├── app/
│   │   ├── layout.tsx             Font, page title, header and footer
│   │   ├── page.tsx               The one-page website (all sections)
│   │   ├── not-found.tsx          404 page
│   │   ├── favicon.ico            Browser tab icon
│   │   └── apple-icon.png         Phone home-screen icon
│   ├── components/
│   │   ├── DownloadPanel.tsx      Download button, QR code and checksum copy
│   │   ├── SiteHeader.tsx         Navbar
│   │   └── SiteFooter.tsx         Footer
│   ├── content/
│   │   └── site.ts                All text, links and image details
│   └── styles/
│       └── globals.css            All styles
├── public/images/                 Images used on the page
│   ├── brand/                     TactileLens logo
│   └── screens/                   Real app screenshots
├── docs/
│   └── design-reference.md        Design rules (colours, type, layout)
├── scripts/
│   ├── check-contrast.mjs         Colour contrast check
│   └── screenshots.mjs            Takes page screenshots for review
├── vercel.json                    /download redirect to GitHub Releases
├── README.md                      You are here
└── package.json                   Commands and dependencies
```

Next.js config files (`next.config.ts`, `tsconfig.json`, `eslint.config.mjs`) stay at the root. `AGENTS.md` and `CLAUDE.md` are notes for AI coding assistants. Next.js adds them automatically.

## Design and accessibility

- **Three colours only:** brand blue `#003797`, navy `#10213D` for text, and a light `#F4F7FC` background with white cards
- **Easy to read:** Poppins at 18px with a line height of 1.6
- **Keyboard friendly:** a "Skip to content" link and clear focus outlines
- **Screen reader friendly:** one main heading, a proper heading order, and alt text on every meaningful image
- **Gentle motion:** the only animation is a soft float on the phone images, and it turns off when the user prefers reduced motion

## Built with

[Next.js 16](https://nextjs.org) · React 19 · TypeScript · CSS · [Poppins](https://fonts.google.com/specimen/Poppins) · [Lucide icons](https://lucide.dev)

---

© 2026 TactileLens, a student capstone project.
