"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { hero, logo, navLinks, site } from "@/content/site";

const observedSections = ["top", "features", "how-it-works", "download", "about"];
const navIds = new Set(navLinks.map((link) => link.href.slice(1)));

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = observedSections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length === 0) return;
        const id = visible[0].target.id;
        setActiveHref(navIds.has(id) ? `#${id}` : "");
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const desktopMedia = window.matchMedia("(min-width: 768px)");
    const onMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    desktopMedia.addEventListener("change", onMediaChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      desktopMedia.removeEventListener("change", onMediaChange);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const headerClass = scrolled || menuOpen ? "site-header site-header--scrolled" : "site-header";

  return (
    <header ref={headerRef} className={headerClass}>
      <div className="container header-inner">
        <Link href="/#top" className="brand" onClick={closeMenu}>
          {/* The visible name already labels the link, so the logo is decorative. */}
          <Image src={logo.src} width={logo.width} height={logo.height} alt="" className="brand-logo" preload />
          <span>{site.name}</span>
        </Link>

        <nav aria-label="Main" className="header-nav">
          <ul className="nav-list" role="list">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={`/${link.href}`}
                    className={isActive ? "nav-link nav-link--active" : "nav-link"}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <Link href={`/${hero.ctaHref}`} className="button button-blue header-cta" onClick={closeMenu}>
            <Download size={17} strokeWidth={2.25} aria-hidden="true" />
            <span>{hero.cta}</span>
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} strokeWidth={2} aria-hidden="true" /> : <Menu size={22} strokeWidth={2} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" aria-label="Mobile" className="mobile-nav">
          <div className="container">
            <ul className="mobile-nav-list" role="list">
              {navLinks.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={`/${link.href}`}
                      className={isActive ? "mobile-nav-link mobile-nav-link--active" : "mobile-nav-link"}
                      aria-current={isActive ? "location" : undefined}
                      onClick={closeMenu}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
