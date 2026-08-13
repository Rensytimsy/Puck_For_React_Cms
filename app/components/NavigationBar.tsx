"use client";

import React, { useEffect, useState } from "react";


const C = {
  magenta: "#F10086",
  plum: "#711A75",
  ink: "#180A0A",
  paper: "#FFFFFF",
  muted: "#6B5A63",
  line: "#EDE1E6",
} as const;

const links = [
  { label: "Blogs", href: "#blogs" },
  { label: "Articles", href: "#articles" },
  { label: "Videos", href: "#videos" },
];

const IconMenu = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
    <path
      d="M4 7H20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="origin-center transition-transform duration-200"
      style={open ? { transform: "translateY(5px) rotate(45deg)" } : undefined}
    />
    <path
      d="M4 12H20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="transition-opacity duration-150"
      style={open ? { opacity: 0 } : undefined}
    />
    <path
      d="M4 17H20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="origin-center transition-transform duration-200"
      style={open ? { transform: "translateY(-5px) rotate(-45deg)" } : undefined}
    />
  </svg>
);

export default function NavBar() {
  const [open, setOpen] = useState(false);

  // close on Escape, lock scroll while open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const goToCoach = () => window.open("https://carolthedigitalcoach.com", "_blank", "noopener,noreferrer");

  return (
    <nav
      className="sticky top-0 z-[100] w-full px-6 py-4 md:px-12 bg-[#711A75]"
    >
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4">
        {/* Logo */}
        <a href="/" className="flex shrink-0 items-center gap-2">
          <img
            src="/assets/cd-logo-remake-2.png"
            alt="Carol the Digital Coach"
            className="absolute max-h-35 w-auto"
          />
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 text-sm font-medium text-white md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white font-bold transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <button
          onClick={goToCoach}
          className="hidden shrink-0 rounded-lg border border-white  px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10 md:inline-flex"
        >
          Digital Coach
        </button>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex items-center justify-center rounded-lg p-2 text-white transition-colors hover:bg-white/10 md:hidden"
        >
          <IconMenu open={open} />
        </button>
      </div>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        className="absolute bg-[#F10086] left-0 right-0 top-18 h-screen transition-[max-height,opacity] duration-300 ease-out md:hidden"
        style={{ maxHeight: open ? 320 : 0, opacity: open ? 1 : 0 }}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 pb-4 pt-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              goToCoach();
            }}
            className="mt-2 rounded-lg border border-white/40 px-4 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Digital Coach
          </button>
        </div>
      </div>
    </nav>
  );
}