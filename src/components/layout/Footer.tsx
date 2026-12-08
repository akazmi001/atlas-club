
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { navLinks } from "@/lib/data";
import GoldDivider from "@/components/ui/GoldDivider";

// Instagram brand icon
const InstagramIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="3" />
    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

// Facebook brand icon
const FacebookIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

// YouTube brand icon
const YoutubeIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon
      fill="white"
      points="9.75 15.02 15.5 12 9.75 8.98"
    />
  </svg>
);

export default function Footer() {
  const year = 2026;

  const socialLinks = [
    {
      name: "Instagram",
      url: siteConfig.social.instagram,
      icon: <InstagramIcon />,
    },
    {
      name: "Facebook",
      url: siteConfig.social.facebook,
      icon: <FacebookIcon />,
    },
    {
      name: "YouTube",
      url: siteConfig.social.youtube,
      icon: <YoutubeIcon />,
    },
  ];

  const celebrations = [
    "Weddings",
    "Receptions",
    "Engagements",
    "Birthdays & Anniversaries",
    "Corporate Events",
  ];

  return (
    <footer
      className="border-t border-[var(--color-border)] bg-[#0a0a0a]"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Brand Column */}
          <div>
            <div className="mb-6 flex flex-col">
              <span className="font-serif text-3xl tracking-[0.08em] text-[var(--color-ivory)]">
                ATLAS
              </span>
              <span className="-mt-0.5 font-sans text-[0.55rem] uppercase tracking-[0.4em] text-[var(--color-gold)]">
                CLUB
              </span>
            </div>

            <GoldDivider className="mb-6" />

            <p className="max-w-xs font-sans text-sm leading-relaxed text-[var(--color-muted)]">
              An extraordinary destination for weddings, celebrations, and
              unforgettable moments in the heart of Meerut.
            </p>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-4">
              {socialLinks.map((social) =>
                social.url ? (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-gold)]"
                    aria-label={`Atlas Club on ${social.name}`}
                  >
                    {social.icon}
                  </a>
                ) : (
                  <span
                    key={social.name}
                    className="cursor-not-allowed text-[var(--color-muted)] opacity-30"
                    aria-label={`${social.name} coming soon`}
                    title={`${social.name} coming soon`}
                  >
                    {social.icon}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 font-serif text-lg text-[var(--color-ivory)]">
              Quick Links
            </h3>

            <GoldDivider className="mb-6" />

            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm tracking-wide text-[var(--color-muted)] transition-colors hover:text-[var(--color-gold)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Celebrations */}
          <div>
            <h3 className="mb-6 font-serif text-lg text-[var(--color-ivory)]">
              Celebrations
            </h3>

            <GoldDivider className="mb-6" />

            <ul className="space-y-3">
              {celebrations.map((item) => (
                <li key={item}>
                  <Link
                    href="/#celebrations"
                    className="font-sans text-sm tracking-wide text-[var(--color-muted)] transition-colors hover:text-[var(--color-gold)]"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h3 className="mb-6 font-serif text-lg text-[var(--color-ivory)]">
              Visit Us
            </h3>

            <GoldDivider className="mb-6" />

            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-[var(--color-gold)]"
                  aria-hidden="true"
                />

                <address className="font-sans text-sm not-italic leading-relaxed text-[var(--color-muted)]">
                  Bijli Bamba Bypass,
                  <br />
                  Meerut, Uttar Pradesh
                  <br />
                  250002, India
                </address>
              </li>

              {siteConfig.contact.phone ? (
                <li className="flex items-center gap-3">
                  <Phone
                    size={16}
                    className="shrink-0 text-[var(--color-gold)]"
                    aria-hidden="true"
                  />

                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="font-sans text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-gold)]"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </li>
              ) : (
                <li className="flex items-center gap-3">
                  <Phone
                    size={16}
                    className="shrink-0 text-[var(--color-muted)] opacity-40"
                    aria-hidden="true"
                  />
                  <span className="font-sans text-sm italic text-[var(--color-muted)] opacity-40">
                    Contact number coming soon
                  </span>
                </li>
              )}

              {siteConfig.contact.email && (
                <li className="flex items-center gap-3">
                  <Mail
                    size={16}
                    className="shrink-0 text-[var(--color-gold)]"
                    aria-hidden="true"
                  />

                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="break-all font-sans text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-gold)]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}

              <li>
                <a
                  href={siteConfig.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.15em] text-[var(--color-gold)] transition-colors hover:text-[var(--color-gold-warm)]"
                  id="footer-get-directions"
                >
                  Get Directions
                  <span
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--color-border)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
          <p className="font-sans text-xs text-[var(--color-muted)] opacity-60">
            © {year} Atlas Club, Meerut. All rights reserved.
          </p>

          <p className="font-sans text-xs text-[var(--color-muted)] opacity-60">
            Bijli Bamba Bypass, Meerut, Uttar Pradesh 250002
          </p>
        </div>
      </div>
    </footer>
  );
}

