/**
 * All website text and images live here.
 *
 * Product facts (confirmed by the app team):
 * - Text is written in UEB braille and math in Nemeth.
 * - Braille is shown only when it is confirmed. Anything unsure is held for
 *   review, never guessed.
 * - Guest mode is offline: it scans on the phone with no internet.
 *   Signing in (Google or email) uses online scanning.
 *
 * Images are real app screenshots, already in phone frames. Use them as they
 * are: don't redraw them or add other mockups.
 */

export const site = {
  name: "TactileLens",
  // TODO: Production URL, for example "https://tactilelens.vercel.app".
  url: "",
  title: "TactileLens: Turn printed math and text into Braille",
  description:
    "TactileLens is an Android app that helps teachers scan lessons and worksheets and get accessible text and Braille (UEB for text, Nemeth for math).",
  year: 2026,
};

export const logo = {
  src: "/images/brand/tactilelens-mark.png",
  width: 790,
  height: 846,
};

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About", href: "#about" },
];

export const hero = {
  badge: "Android app · UEB & Nemeth Braille",
  title: "Turn printed math and text into Braille.",
  text: "TactileLens helps teachers scan lessons and worksheets and get accessible text and Braille (UEB for text, Nemeth for math).",
  cta: "Get the app",
  ctaHref: "#download",
  secondaryCta: "How it works",
  secondaryCtaHref: "#how-it-works",
  highlights: [
    "UEB text & Nemeth math",
    "Offline Guest mode",
    "Android 8.0 or newer",
  ],
  image: {
    src: "/images/screens/hero-three-phones.png",
    width: 2400,
    height: 1350,
    alt: "Three TactileLens app screens: the History list of scans with Braille, the Home screen with Quick Scan, and the camera Scan Material screen.",
  },
};

export const features = {
  eyebrow: "Features",
  title: "What TactileLens does",
  intro: "Three things that make Braille easier to prepare.",
  items: [
    {
      icon: "scan",
      title: "Scan any page",
      text: "Point your Android camera at a printed lesson or worksheet to get accessible text and Braille.",
      points: ["UEB Braille for English text", "Nemeth Braille for math"],
    },
    {
      icon: "check",
      title: "Braille you can trust",
      text: "Braille is shown only when it is confirmed. Anything the app is unsure about is never guessed.",
      points: ["Confirmed before display", "Uncertain lines held for review"],
    },
    {
      icon: "offline",
      title: "Works offline too",
      text: "Prepare lessons anywhere, even in classrooms without reliable Wi-Fi or mobile data.",
      points: ["Guest mode scans on the phone", "Sign in to use online scanning"],
    },
  ],
} as const;

export const steps = {
  eyebrow: "How it works",
  title: "From printed page to Braille",
  intro: "Three simple steps on your Android phone.",
  items: [
    {
      title: "Scan",
      text: "Open the camera and fit the whole page inside the frame.",
      image: {
        src: "/images/screens/step-1-scan.png",
        width: 1052,
        height: 2028,
        alt: "The Scan Material screen. A frame on the camera view says Ready to scan, with Upload, capture and Flash buttons below.",
      },
    },
    {
      title: "Get text and Braille",
      text: "TactileLens reads the page and gives you text and Braille. Math is written in Nemeth.",
      image: {
        src: "/images/screens/step-2-history-braille.png",
        width: 1052,
        height: 2028,
        alt: "The History screen. Two scans, marked Math and Nemeth, each show a line of Braille.",
      },
    },
    {
      title: "Save and organize",
      text: "Keep your scans in History, and sort lessons and worksheets in Materials.",
      image: {
        src: "/images/screens/step-3-materials.png",
        width: 1052,
        height: 2028,
        alt: "The Materials screen, with folders and a list of recent materials.",
      },
    },
  ],
};

export const preview = {
  eyebrow: "App preview",
  title: "A look inside the app",
  intro: "Real screens from the TactileLens app.",
  caption: "The Materials, History, Home and Scan screens of TactileLens.",
  image: {
    src: "/images/screens/app-preview-stack.png",
    width: 2400,
    height: 1500,
    alt: "Four TactileLens app screens in a row: Materials, History, Home and Scan Material.",
  },
};

export const about = {
  eyebrow: "About",
  title: "About TactileLens",
  paragraphs: [
    "TactileLens is a student capstone project.",
    "We want to make lessons more accessible for blind and low-vision students, and save teachers time when they prepare Braille.",
  ],
};


/**
 * The Android download.
 *
 * The APK is never stored in this project. "/download" is a redirect (see
 * vercel.json) to the newest APK on GitHub Releases, so a new release is
 * picked up without changing the site.
 *
 * For each new release, update `version`, `size` and `sha256` below.
 * Get the SHA-256 with:
 *   Windows:      certutil -hashfile TactileLens.apk SHA256
 *   macOS/Linux:  shasum -a 256 TactileLens.apk
 * While `sha256` is empty, the checksum box is hidden.
 */
export const download = {
  eyebrow: "Download",
  title: "Get TactileLens for Android",
  intro: "Free to download. Install it on your Android phone in a few minutes.",

  href: "/download",
  releasesUrl: "https://github.com/Aaeyron/TactileLens/releases",
  version: "1.0.0",
  size: "about 560 MB",
  minAndroid: "Android 8.0 or newer",
  sha256: "",

  buttonLabel: "Download APK",
  releasesLabel: "All versions and release notes",
  desktopNote: "Open this page on your Android phone to install.",
  iosButton: "Android only",
  iosNote: "TactileLens is not available for iPhone or iPad yet.",

  stepsTitle: "How to install",
  steps: [
    "Tap Download APK and wait for the download to finish.",
    "Open the file from your notifications or the Files app.",
    "If Android asks, allow “Install unknown apps” for that app.",
    "Tap Install, then Open.",
  ],

  notesTitle: "Good to know",
  notes: [
    "Android only. There is no iPhone or iPad version.",
    "The app is not on the Play Store yet, so Android asks before installing it. This is normal for apps downloaded from a website.",
    "The Braille has not yet been reviewed by a certified Braille expert. Please check it before sharing with students.",
  ],
  checksumLabel: "SHA-256 checksum",
  checksumHelp: "Compare this with the checksum of the file you downloaded to make sure it is genuine.",
};
