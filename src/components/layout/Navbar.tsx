"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  // Active section detection
  useEffect(() => {
    const sections = navLinks
      .map((l) => l.href.replace("#", ""))
      .filter((id) => id !== "/");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = useCallback(
    (href: string) => {
      setIsMobileOpen(false);
      if (href.startsWith("#")) {
        const target = document.getElementById(href.slice(1));
        if (target) {
          setTimeout(() => {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 50);
        }
      }
    },
    []
  );

  const isActive = (href: string) => {
    if (href === "/") return activeSection === "home";
    return activeSection === href.replace("#", "");
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[rgba(16,16,16,0.97)] backdrop-blur-md border-b border-[var(--color-border)] py-3 shadow-2xl"
            : "bg-transparent py-5"
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-6 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo / Wordmark */}
          <Link
            href="/"
            className="flex flex-col leading-none group"
            aria-label="Atlas Club — Home"
            id="nav-logo"
          >
            <span
              className="font-serif text-2xl tracking-[0.08em] text-[var(--color-ivory)] group-hover:text-[var(--color-gold)] transition-colors duration-300"
            >
              ATLAS
            </span>
            <span
              className="font-sans text-[0.55rem] tracking-[0.4em] uppercase text-[var(--color-gold)] -mt-0.5"
            >
              CLUB
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-8" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    if (link.href.startsWith("#")) {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }
                  }}
                  className={`font-sans text-xs tracking-[0.15em] uppercase transition-colors duration-300 relative group ${
                    isActive(link.href)
                      ? "text-[var(--color-gold)]"
                      : "text-[var(--color-muted)] hover:text-[var(--color-ivory)]"
                  }`}
                  aria-current={isActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-[var(--color-gold)] transition-all duration-300 ${
                      isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              href="#contact"
              variant="outline"
              className="text-[0.65rem]"
              id="nav-enquire-btn"
              onClick={() => handleNavClick("#contact")}
            >
              Enquire Now
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-[var(--color-ivory)] p-2 hover:text-[var(--color-gold)] transition-colors"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileOpen}
            id="mobile-menu-toggle"
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        aria-hidden={!isMobileOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[rgba(16,16,16,0.98)] backdrop-blur-lg"
          onClick={() => setIsMobileOpen(false)}
        />

        {/* Menu content */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center gap-8 transition-all duration-500 ${
            isMobileOpen ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
          }`}
        >
          {/* Logo */}
          <div className="flex flex-col items-center mb-4">
            <span className="font-serif text-3xl tracking-[0.08em] text-[var(--color-ivory)]">
              ATLAS
            </span>
            <span className="font-sans text-[0.55rem] tracking-[0.4em] uppercase text-[var(--color-gold)]">
              CLUB
            </span>
          </div>

          {/* Gold line */}
          <div className="w-12 h-px bg-[var(--color-gold)] opacity-50" />

          {/* Links */}
          <nav className="flex flex-col items-center gap-6">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith("#")) {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }
                }}
                className={`font-serif text-2xl transition-colors duration-300 ${
                  isActive(link.href)
                    ? "text-[var(--color-gold)]"
                    : "text-[var(--color-ivory)] hover:text-[var(--color-gold)]"
                }`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <Button
            href="#contact"
            variant="primary"
            className="mt-4"
            id="mobile-enquire-btn"
            onClick={() => handleNavClick("#contact")}
          >
            Enquire Now
          </Button>
        </div>
      </div>
    </>
  );
}
