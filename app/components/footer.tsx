"use client"
import React from "react";
import { dm_sans } from "../../lib/fonts";
import { usePathname } from "next/navigation";

// ---- Design tokens (Carol the Digital Coach brand) ----
const COLORS = {
  plum: "#711A75",
  plumDark: "#5A1560",
  paper: "#FFFFFF",
  paperMuted: "rgba(255, 255, 255, 0.68)",
  paperFaint: "rgba(255, 255, 255, 0.4)",
  line: "rgba(255, 255, 255, 0.16)",
  magenta: "#F10086",
};

const FONT = {
  display: "'Fraunces', Georgia, serif",
  body: "'Inter', -apple-system, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, monospace",
};

const journalLinks = [
  { label: "Latest articles", href: "/journal" },
  { label: "Categories", href: "/journal/categories" },
  { label: "Guides", href: "/journal/guides" },
  { label: "About Carol", href: "/about" },
];

const serviceLinks = [
  { label: "SEO audits", href: "https://carolthedigitalcoach.com/seo-audit" },
  { label: "Online audit", href: "https://carolthedigitalcoach.com/audit" },
  { label: "Lead generation", href: "https://carolthedigitalcoach.com/lead-generation" },
  { label: "Book a strategy call", href: "https://carolthedigitalcoach.com/contact" },
];

const socials = [
  { label: "X", href: "https://x.com/carolthedigitalcoach", icon: IconX },
  { label: "LinkedIn", href: "https://linkedin.com/company/carolthedigitalcoach", icon: IconLinkedIn },
  { label: "Facebook", href: "https://facebook.com/carolthedigitalcoach", icon: IconFacebook },
  { label: "Instagram", href: "https://instagram.com/carolthedigitalcoach", icon: IconInstagram },
];

export default function Footer() {
  let avoidPath = "/edit";
  const path = usePathname();

  return (
    <footer 
    className={` ${path.includes(avoidPath) ? "hidden" : `rounded-tr-4xl rounded-tl-4xl ${dm_sans.className}`}`}
    style={{ background: COLORS.plum, color: COLORS.paper}}>
      {/* CTA band */}
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "72px 32px 48px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontWeight: 600,
            fontSize: "clamp(28px, 4vw, 40px)",
            lineHeight: 1.15,
            margin: "0 0 12px",
          }}
        >
          Practical tips for growing your Kenyan SME
        </h2>
        <p
          style={{
            fontSize: 16,
            color: COLORS.paperMuted,
            margin: "0 0 32px",
            maxWidth: 480,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Two emails a month. No fluff, just what's working right now.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            // href="#subscribe"
            style={{
              background: COLORS.magenta,
              color: COLORS.paper,
              fontWeight: 600,
              fontSize: 14,
              padding: "13px 26px",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            Subscribe free
          </a>
          <a
            href="https://carolthedigitalcoach.com"
            style={{
              background: "transparent",
              color: COLORS.paper,
              fontWeight: 600,
              fontSize: 14,
              padding: "13px 26px",
              borderRadius: 8,
              textDecoration: "none",
              border: `1px solid ${COLORS.line}`,
            }}
          >
            Visit main site →
          </a>
        </div>
      </div>

      <div style={{ borderTop: `1px solid ${COLORS.line}`, maxWidth: 1120, margin: "0 auto" }} />

      {/* Link columns */}
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "56px 32px 40px",
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr",
          gap: 40,
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                border: `1.5px solid ${COLORS.paper}`,
                display: "inline-block",
              }}
            />
            <span style={{ fontWeight: 600, fontSize: 17 }}>
              Carol the Digital Coach
            </span>
          </div>
          <p style={{ color: COLORS.paperMuted, fontSize: 14, lineHeight: 1.6, maxWidth: 320, margin: 0 }}>
            Stories, frameworks, and case studies on marketing your business
            online.
          </p>
        </div>

        <FooterColumn heading="Journal" links={journalLinks} />

        <div>
          <p
            style={{
              fontSize: 11,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: COLORS.paperFaint,
              margin: "0 0 6px",
            }}
          >
            Services
          </p>
          <p style={{ color: COLORS.paperFaint, fontSize: 12, margin: "0 0 14px" }}>
            On carolthedigitalcoach.com
          </p>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} style={{ color: COLORS.paper, fontSize: 14, textDecoration: "none" }}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ borderTop: `1px solid ${COLORS.line}`, maxWidth: 1120, margin: "0 auto" }} />

      {/* Bottom bar */}
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "24px 32px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <p style={{ color: COLORS.paperFaint, fontSize: 16, margin: 0 }}>
          © {new Date().getFullYear()} Carol the Digital Coach. All rights
          reserved. Built by{" "}
          <a href="https://www.rtstudio.tech" style={{ color: COLORS.paper, textDecoration: "underline" }}>
            RtStudio
          </a>
          .
        </p>
        <div style={{ display: "flex", gap: 16 }}>
          {socials.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} aria-label={label} style={{ color: COLORS.paper }}>
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ heading, links }: { heading: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p
        style={{
          fontFamily: FONT.mono,
          fontSize: 11,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: COLORS.paperFaint,
          margin: "0 0 14px",
        }}
      >
        {heading}
      </p>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} style={{ color: COLORS.paper, fontSize: 14, textDecoration: "none" }}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---- Inline icons (no external icon dependency) ----
function IconX() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.9 2H22l-7.6 8.7L23.3 22H16.9l-5-6.5L6.1 22H3l8.1-9.3L2.7 2h6.6l4.5 6L18.9 2Zm-1.2 18h1.7L7.4 3.9H5.6L17.7 20Z" />
    </svg>
  );
}
function IconLinkedIn() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.9c0-1.4-.03-3.2-1.96-3.2-1.96 0-2.26 1.5-2.26 3.1V21h-4V9Z" />
    </svg>
  );
}
function IconFacebook() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 21v-8.2h2.75l.41-3.2h-3.16V7.6c0-.93.26-1.56 1.6-1.56h1.7V3.14C15.98 3.1 15.03 3 13.9 3c-2.35 0-3.96 1.4-3.96 4v2.6H7.18v3.2h2.76V21h3.56Z" />
    </svg>
  );
}
function IconInstagram() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 8.3a3.7 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.4Zm0 6.1a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8Zm4.7-6.25a.87.87 0 1 1-1.73 0 .87.87 0 0 1 1.73 0ZM20 7.5c-.07-1.5-.4-2.83-1.5-3.93-1.1-1.1-2.43-1.43-3.93-1.5C13 2 11 2 9.5 2.07 8 2.14 6.67 2.47 5.57 3.57 4.47 4.67 4.14 6 4.07 7.5 2 9.5 2 11.5 2.07 13 2.14 14.5 2.47 15.83 3.57 16.93c1.1 1.1 2.43 1.43 3.93 1.5 1.5.07 3.5.07 5 0 1.5-.07 2.83-.4 3.93-1.5 1.1-1.1 1.43-2.43 1.5-3.93.07-1.5.07-3.5 0-5ZM18.35 18.35c-.99.99-2.18 1.07-3.65 1.14-1.47.06-4.93.06-6.4 0-1.47-.07-2.66-.15-3.65-1.14-.99-.99-1.07-2.18-1.14-3.65-.06-1.47-.06-4.93 0-6.4.07-1.47.15-2.66 1.14-3.65C5.64 3.66 6.83 3.58 8.3 3.51c1.47-.06 4.93-.06 6.4 0 1.47.07 2.66.15 3.65 1.14.99.99 1.07 2.18 1.14 3.65.06 1.47.06 4.93 0 6.4-.07 1.47-.15 2.66-1.14 3.65Z" />
    </svg>
  );
}