"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
{ name: "Home", href: "/" },
{ name: "About", href: "/about" },
{ name: "Research", href: "/research" },
{ name: "Publications", href: "/publications" },
{ name: "Teaching", href: "/teaching" },
{ name: "Team", href: "/team" },
{ name: "Open Positions", href: "/positions" },
{ name: "News", href: "/news" },
{ name: "Gallery", href: "/gallery" },
{ name: "Contact", href: "/contact" },
];

// Desktop navigation links
const desktopLinks = [
"Home",
"About",
"Research",
"Publications",
"Team",
"Teaching",
];

// Dropdown navigation links
const moreLinks = [
"News",
"Open Positions",
"Gallery",
"Contact",
];

export default function Navbar() {
const [isOpen, setIsOpen] = useState(false);
const [isMoreOpen, setIsMoreOpen] = useState(false);

return (
<nav className="sticky top-0 z-50 w-full bg-[#1A2E4A] border-b border-white/30 shadow-[0_4px_12px_rgba(0,0,0,0.25)]">

  {/* Main Navbar */}
  <div className="mx-auto max-w-7xl px-6 py-4">

    <div className="flex items-center justify-between">

      {/* Website Title */}
      <h1 className="shrink-0 font-[var(--font-dm-serif)] whitespace-nowrap text-xl text-[#F7F8F9] font-bold">
        CatLab - Dr. Akash Kaithal
      </h1>

      {/* ================= DESKTOP NAVIGATION ================= */}

      <div className="hidden lg:flex items-center gap-5">

        {/* Fixed Desktop Links */}
        {navItems
          .filter((item) => desktopLinks.includes(item.name))
          .map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-[var(--font-playfair)] text-sm font-medium text-[#F7F8F9] transition-colors hover:text-gray-300"
            >
              {item.name}
            </Link>
          ))}

        {/* More Dropdown */}
        <div className="relative">

          <button
            onClick={() => setIsMoreOpen(!isMoreOpen)}
            className="flex items-center gap-2 font-[var(--font-playfair)] text-sm font-medium text-[#F7F8F9] transition-colors hover:text-gray-300"
            aria-expanded={isMoreOpen}
            aria-label="More navigation links"
          >
            More

            <span
              className={`text-xs transition-transform duration-200 ${
                isMoreOpen ? "rotate-180" : ""
              }`}
            >
              ▼
            </span>
          </button>

          {/* Dropdown Menu */}
          <div
            className={`absolute right-0 top-full mt-4 w-48 rounded-lg border border-white/20 bg-[#1A2E4A] shadow-[0_8px_20px_rgba(0,0,0,0.3)] transition-all duration-200 ${
              isMoreOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0 pointer-events-none"
            }`}
          >

            <div className="flex flex-col py-2">

              {navItems
                .filter((item) => moreLinks.includes(item.name))
                .map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMoreOpen(false)}
                    className="px-5 py-3 font-[var(--font-playfair)] text-sm font-medium text-[#F7F8F9] transition-colors hover:bg-white/20 hover:text-white"
                  >
                    {item.name}
                  </Link>
                ))}

            </div>

          </div>

        </div>

      </div>

      {/* ================= MOBILE MENU BUTTON ================= */}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-[#F7F8F9] relative z-[60] flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl transition-all duration-200 hover:bg-white/20 hover:shadow-md lg:hidden"
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
      >
        {isOpen ? "✕" : "☰"}
      </button>

    </div>
  </div>

  {/* ================= MOBILE DROPDOWN ================= */}

  <div
    className={`absolute right-0 top-full z-50 w-56 border-l border-b border-white/20 bg-[#1A2E4A] shadow-xl transition-all duration-300 lg:hidden ${
      isOpen
        ? "visible translate-y-0 opacity-100"
        : "invisible -translate-y-2 opacity-0 pointer-events-none"
    }`}
  >

    <div className="flex flex-col py-3">

      {navItems.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          onClick={() => setIsOpen(false)}
          className="px-6 py-3 font-[var(--font-playfair)] text-sm font-medium text-[#F7F8F9] transition-colors hover:bg-white/20 hover:text-white"
        >
          {item.name}
        </Link>
      ))}

    </div>

  </div>

</nav>

);
}