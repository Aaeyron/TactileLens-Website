import Image from "next/image";
import { ArrowDown, Check, Cloud, Info, WifiOff } from "lucide-react";
import { Checksum, DownloadAction } from "@/components/DownloadPanel";
import { about, download, features, hero, preview, steps } from "@/content/site";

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

      {/* Features: full-width alternating editorial rows with light visual frames and line details */}
      <section className="section section-features" id="features" aria-labelledby="features-title">
        <div className="container">
          <SectionHeading id="features-title" eyebrow={features.eyebrow} title={features.title} intro={features.intro} />

          <ol className="feature-rows" role="list">
            {/* 01 · Scan any page (copy left, visual right) */}
            <li className="feature-row">
              <div className="feature-row-copy">
                <p className="feature-row-num" aria-hidden="true">
                  <span>01</span>
                  <svg className="num-flourish" viewBox="0 0 48 10" fill="none">
                    <path d="M2 7C14 2 32 2 46 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </p>
                <h3>{features.items[0].title}</h3>
                <p className="feature-row-text">{features.items[0].text}</p>
                <p className="feature-row-meta">{features.items[0].points.join(" · ")}</p>
              </div>
              <div className="feature-row-visual feature-row-visual--one" aria-hidden="true">
                <div className="visual-card">
                  {/* Delicate corner frame brackets echoing the app's camera scanner */}
                  <svg className="visual-doodle visual-doodle--corners" viewBox="0 0 320 220" fill="none" preserveAspectRatio="none">
                    <path d="M14 34V18C14 15.8 15.8 14 18 14H34" stroke="#165cc4" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
                    <path d="M306 34V18C306 15.8 304.2 14 302 14H286" stroke="#165cc4" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
                    <path d="M14 186V202C14 204.2 15.8 206 18 206H34" stroke="#165cc4" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
                    <path d="M306 186V202C306 204.2 304.2 206 302 206H286" stroke="#165cc4" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <div className="visual-translate">
                    <div className="visual-translate-block">
                      <span className="visual-label">Printed math</span>
                      <span className="visual-eq">2x + 5 = 17</span>
                    </div>
                    <div className="visual-translate-rule">
                      <svg className="visual-curve-arrow" viewBox="0 0 180 28" fill="none">
                        <path d="M4 14C46 2 118 26 168 14" stroke="#003797" strokeOpacity="0.4" strokeWidth="1.75" strokeLinecap="round" strokeDasharray="4 5" />
                        <path d="M161 9L170 14L162 20" stroke="#003797" strokeOpacity="0.6" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="visual-rule-tag">UEB &amp; Nemeth</span>
                    </div>
                    <div className="visual-translate-block">
                      <span className="visual-label">Braille output</span>
                      <span className="visual-braille">⠼⠆⠭⠬⠢⠀⠨⠅⠀⠼⠂⠶</span>
                    </div>
                  </div>
                </div>
              </div>
            </li>

            {/* 02 · Braille you can trust (visual left, copy right) */}
            <li className="feature-row feature-row--reverse">
              <div className="feature-row-copy">
                <p className="feature-row-num" aria-hidden="true">
                  <span>02</span>
                  <svg className="num-flourish" viewBox="0 0 48 10" fill="none">
                    <path d="M2 7C14 2 32 2 46 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </p>
                <h3>{features.items[1].title}</h3>
                <p className="feature-row-text">{features.items[1].text}</p>
                <p className="feature-row-meta">{features.items[1].points.join(" · ")}</p>
              </div>
              <div className="feature-row-visual feature-row-visual--two" aria-hidden="true">
                <div className="visual-card">
                  <div className="visual-gate">
                    <div className="visual-gate-item visual-gate-item--confirmed">
                      <div className="visual-gate-head">
                        <span className="visual-gate-badge">
                          <Check size={15} strokeWidth={2.5} />
                          Confirmed
                        </span>
                        <span className="visual-gate-sub">Shown immediately</span>
                      </div>
                      <p className="visual-gate-braille">⠼⠆⠭⠬⠢⠀⠨⠅⠀⠼⠂⠶</p>
                      <svg className="visual-wave-underline" viewBox="0 0 180 10" fill="none">
                        <path d="M2 6C22 1 42 10 62 5C82 0 102 10 122 5C142 0 162 9 178 4" stroke="#165cc4" strokeOpacity="0.4" strokeWidth="1.75" strokeLinecap="round" />
                      </svg>
                    </div>

                    <div className="visual-gate-item visual-gate-item--held">
                      <div className="visual-gate-head">
                        <span className="visual-gate-badge visual-gate-badge--muted">Held for review</span>
                        <span className="visual-gate-sub">Never guessed</span>
                      </div>
                      <div className="visual-gate-dots">
                        <span /><span /><span /><span /><span /><span />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>

            {/* 03 · Works offline too (copy left, visual right) */}
            <li className="feature-row">
              <div className="feature-row-copy">
                <p className="feature-row-num" aria-hidden="true">
                  <span>03</span>
                  <svg className="num-flourish" viewBox="0 0 48 10" fill="none">
                    <path d="M2 7C14 2 32 2 46 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </p>
                <h3>{features.items[2].title}</h3>
                <p className="feature-row-text">{features.items[2].text}</p>
                <p className="feature-row-meta">{features.items[2].points.join(" · ")}</p>
              </div>
              <div className="feature-row-visual feature-row-visual--three" aria-hidden="true">
                <div className="visual-card">
                  {/* Curved dashed bridge arching between offline and online modes */}
                  <svg className="visual-bridge" viewBox="0 0 260 32" fill="none">
                    <path d="M24 26C86 2 174 2 236 26" stroke="#003797" strokeOpacity="0.32" strokeWidth="1.75" strokeLinecap="round" strokeDasharray="5 6" />
                    <circle cx="24" cy="26" r="3.5" fill="#003797" />
                    <circle cx="236" cy="26" r="3.5" fill="#165cc4" fillOpacity="0.5" />
                  </svg>
                  <div className="visual-modes">
                    <div className="visual-mode visual-mode--offline">
                      <span className="visual-mode-icon">
                        <WifiOff size={22} strokeWidth={2} />
                      </span>
                      <p className="visual-mode-title">Guest mode</p>
                      <p className="visual-mode-sub">Offline · On-device scan</p>
                    </div>
                    <div className="visual-mode-divider" />
                    <div className="visual-mode">
                      <span className="visual-mode-icon visual-mode-icon--light">
                        <Cloud size={22} strokeWidth={2} />
                      </span>
                      <p className="visual-mode-title">Signed in</p>
                      <p className="visual-mode-sub">Online · Google or email</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          </ol>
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
