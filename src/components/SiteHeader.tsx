import Image from "next/image";
import { getAppHref, hero, logo, navLinks, site } from "@/content/site";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          {/* The visible name already labels the link, so the logo is decorative. */}
          <Image src={logo.src} width={logo.width} height={logo.height} alt="" className="brand-logo" preload />
          <span>{site.name}</span>
        </a>
        <nav aria-label="Main" className="header-nav">
          <ul className="nav-list" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={getAppHref} className="button button-blue header-cta">
          {hero.cta}
        </a>
      </div>
    </header>
  );
}
