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

/**
 * Where "Get the app" goes. Fill in apkUrl with the APK link (for example a
 * GitHub Releases asset) when it is ready. Until then, the button jumps to the
 * About section, which says the download is coming soon.
 */
export const appRelease = {
  apkUrl: "",
};

export const getAppHref = appRelease.apkUrl || "#get-the-app";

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
  title: "Turn printed math and text into Braille.",
  text: "TactileLens helps teachers scan lessons and worksheets and get accessible text and Braille (UEB for text, Nemeth for math).",
  cta: "Get the app",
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
      text: "Point your phone camera at a printed page.",
    },
    {
      icon: "check",
      title: "Braille you can trust",
      text: "Braille is shown only when it is confirmed. Anything unsure is held for review, never guessed.",
    },
    {
      icon: "offline",
      title: "Works offline too",
      text: "Guest mode scans on the phone with no internet. Signing in uses online scanning.",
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
  // Shown while appRelease.apkUrl is empty.
  comingSoon: "The Android app will be available to download here soon.",
};

