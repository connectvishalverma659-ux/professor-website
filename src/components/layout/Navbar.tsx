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

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (


    
    <nav className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
     {/* nav className="relative z-50 w-full border-b bg-white" */} 


      {/* Main Navbar */}
      <div className="mx-auto max-w-7xl px-6 py-4">
        
        <div className="flex items-center justify-between">

          {/* Website Title */}
          <h1 className="shrink-0 font-[var(--font-dm-serif)] whitespace-nowrap text-xl font-bold">
            CatLab - Dr. Akash Kaithal
          </h1>

          {/* Desktop Menu */}
          <div
            className={`absolute right-0 top-0 hidden h-full items-center bg-white lg:flex ${
              isOpen
                ? "visible opacity-100"
                : "invisible pointer-events-none opacity-0"
            }`}
          >

            {/* Desktop Links */}
            <div className="flex flex-1 items-center justify-end gap-5 pr-30">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(true)}
                  className="font-[var(--font-playfair)] text-sm font-medium transition-colors hover:text-blue-600"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Desktop X */}
           {/*} <button
              onClick={() => setIsOpen(false)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl transition-all duration-200 hover:bg-gray-100 hover:shadow-md"
              aria-label="Close navigation menu"
            >
              ✕
            </button>*/}

          </div>

          {/* Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative z-[60] flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl transition-all duration-200 hover:bg-gray-100 hover:shadow-md"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? "✕" : "☰"}
          </button>

        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`absolute right-0 top-full z-50 w-56 border-l border-b bg-white shadow-xl transition-all duration-300 lg:hidden ${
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
              className="px-6 py-3 font-[var(--font-playfair)] text-sm font-medium transition-colors hover:bg-gray-100 hover:text-blue-600"
            >
              {item.name}
            </Link>
          ))}

        </div>
      </div>

    </nav>
  );
}



{/*import Link from "next/link";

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

export default function Navbar() {
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex flex-wrap items-center justify-between">
          <h1 className="text-xl font-bold">
            CatLab - Dr. Akash Kaithal
          </h1>

          <div className="flex flex-wrap gap-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium hover:text-blue-600"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

*/}
