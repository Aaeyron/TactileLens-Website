import Image from "next/image";
import { ArrowDown, Camera, Info, ShieldCheck, WifiOff } from "lucide-react";
import { Checksum, DownloadAction } from "@/components/DownloadPanel";
import { about, download, features, hero, preview, steps } from "@/content/site";

const featureIcons = { scan: Camera, check: ShieldCheck, offline: WifiOff };

type SectionHeadingProps = { id: string; eyebrow: string; title: string; intro?: string; align?: "center" | "start" };

function SectionHeading({ id, eyebrow, title, intro, align = "center" }: SectionHeadingProps) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

/** Braille letter "t" (dots 2, 3, 4 and 5), drawn as a decorative cell. */
// Grid order, row by row: dot 1, dot 4, dot 2, dot 5, dot 3, dot 6.
const brailleT = [false, true, true, true, true, false];

export default function HomePage() {
  return (
    <>
      {/* Hero: freestyle blue-to-white transition so the phones stand out on light */}
      <section className="hero" id="top" aria-labelledby="hero-title">
        {/* Desktop layered S-curve backdrop (blue left, white/light right) */}
        <svg
          className="hero-backdrop-desktop"
          viewBox="0 0 1440 760"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#165cc4" />
              <stop offset="100%" stopColor="#003797" />
            </linearGradient>
            <pattern id="heroDotsWhite" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="#ffffff" fillOpacity="0.11" />
            </pattern>
          </defs>
          {/* Soft layered secondary sweep */}
          <path
            d="M 0 0 L 845 0 C 805 210, 880 470, 765 760 L 0 760 Z"
            fill="#165cc4"
            fillOpacity="0.12"
          />
          {/* Main brand blue S-curve */}
          <path
            d="M 0 0 L 805 0 C 755 220, 835 480, 725 760 L 0 760 Z"
            fill="url(#heroBlueGrad)"
          />
          <path
            d="M 0 0 L 805 0 C 755 220, 835 480, 725 760 L 0 760 Z"
            fill="url(#heroDotsWhite)"
          />
        </svg>

        <div className="hero-inner">
          <div className="hero-copy-wrap">
            <div className="hero-copy">
              <p className="hero-eyebrow">{hero.badge}</p>
              <h1 id="hero-title">{hero.title}</h1>
              <p className="hero-lead">{hero.text}</p>
              <div className="hero-actions">
                <a href={hero.ctaHref} className="button button-white">
                  {hero.cta}
                </a>
                <a href={hero.secondaryCtaHref} className="hero-link">
                  <span>{hero.secondaryCta}</span>
                  <ArrowDown size={17} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
              <ul className="hero-highlights" role="list">
                {hero.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Mobile/tablet freestyle wave transition into the white phone stage */}
            <svg
              className="hero-wave-mobile"
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 0 56 C 320 128, 660 8, 1040 72 C 1220 102, 1360 88, 1440 62 L 1440 120 L 0 120 Z"
                fill="#ffffff"
                fillOpacity="0.28"
              />
              <path
                d="M 0 78 C 360 132, 700 22, 1080 86 C 1250 114, 1370 96, 1440 76 L 1440 120 L 0 120 Z"
                fill="#ffffff"
              />
            </svg>
          </div>

          <div className="hero-stage">
            <div className="hero-visual">
              <Image
                src={hero.image.src}
                width={hero.image.width}
                height={hero.image.height}
                alt={hero.image.alt}
                className="hero-image float"
                sizes="(min-width: 1100px) 620px, (min-width: 960px) 48vw, 92vw"
                preload
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features: one white panel, split into three by thin lines */}
      <section className="section section-features" id="features" aria-labelledby="features-title">
        <div className="container">
          <SectionHeading id="features-title" eyebrow={features.eyebrow} title={features.title} intro={features.intro} />
          <ul className="feature-panel" role="list">
            {features.items.map((item) => {
              const Icon = featureIcons[item.icon];
              return (
                <li key={item.title} className="feature">
                  <span className="feature-icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={2} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* How it works: three columns, each with its phone and a numbered step */}
      <section className="section section-white" id="how-it-works" aria-labelledby="steps-title">
        <div className="container">
          <SectionHeading id="steps-title" eyebrow={steps.eyebrow} title={steps.title} intro={steps.intro} />
          <ol className="steps" role="list">
            {steps.items.map((step, index) => (
              <li key={step.title} className="step">
                <div className="step-media">
                  <Image
                    src={step.image.src}
                    width={step.image.width}
                    height={step.image.height}
                    alt={step.image.alt}
                    className="step-image"
                    sizes="(min-width: 900px) 220px, 55vw"
                  />
                </div>
                <div className="step-marker" aria-hidden="true">
                  <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>
                  <span className="visually-hidden">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* App preview: wide image on the light background */}
      <section className="section" aria-labelledby="preview-title">
        <div className="container">
          <SectionHeading id="preview-title" eyebrow={preview.eyebrow} title={preview.title} intro={preview.intro} />
        </div>
        <figure className="preview-figure">
          <div className="preview-frame">
            <Image
              src={preview.image.src}
              width={preview.image.width}
              height={preview.image.height}
              alt={preview.image.alt}
              className="preview-image"
              sizes="(min-width: 1280px) 1280px, 100vw"
            />
          </div>
          <figcaption className="container">{preview.caption}</figcaption>
        </figure>
      </section>

      {/* Download: the APK button on the left, install steps and notes on the right */}
      <section className="section section-white" id="download" aria-labelledby="download-title">
        <div className="container">
          <SectionHeading id="download-title" eyebrow={download.eyebrow} title={download.title} intro={download.intro} />
          <div className="download">
            <div className="download-card">
              <DownloadAction />
            </div>
            <div className="download-info">
              <h3>{download.stepsTitle}</h3>
              <ol className="install-steps" role="list">
                {download.steps.map((text, index) => (
                  <li key={text}>
                    <span className="install-number" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span>
                      <span className="visually-hidden">Step {index + 1}: </span>
                      {text}
                    </span>
                  </li>
                ))}
              </ol>

              <h3>{download.notesTitle}</h3>
              <ul className="download-notes" role="list">
                {download.notes.map((text) => (
                  <li key={text}>
                    <Info size={20} aria-hidden="true" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
              {download.sha256 && <Checksum value={download.sha256} />}
            </div>
          </div>
        </div>
      </section>

      {/* About, next to a Braille cell */}
      <section className="section" id="about" aria-labelledby="about-title">
        <div className="container about">
          <div className="braille-cell" aria-hidden="true">
            {brailleT.map((raised, i) => (
              <span key={i} className={raised ? "dot dot--raised" : "dot"} />
            ))}
          </div>
          <div className="about-text">
            <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} align="start" />
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
