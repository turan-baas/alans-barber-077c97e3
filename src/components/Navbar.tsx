"use client";

import { useState, useEffect } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[var(--color-bg)]/95 backdrop-blur-[12px] shadow-[0_1px_20px_rgba(0,0,0,0.06)]"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
          <a
            href="#home"
            className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-tight"
            style={{ color: scrolled ? "var(--color-text)" : "#FAF7F2" }}
          >
            Alan&apos;s{" "}
            <span style={{ color: "var(--color-accent)" }}>Barber</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-200"
                style={{
                  color: scrolled
                    ? "var(--color-text-muted)"
                    : "rgba(250,247,242,0.8)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-accent)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = scrolled
                    ? "var(--color-text-muted)"
                    : "rgba(250,247,242,0.8)")
                }
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="text-[0.8rem] uppercase tracking-[0.15em] font-medium px-6 py-2.5 rounded-full transition-all duration-200 hover:scale-[1.03] hover:shadow-lg"
              style={{
                backgroundColor: "var(--color-accent)",
                color: "#FAF7F2",
              }}
            >
              Contact
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5 z-50"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-[1.5px] transition-all duration-300 origin-center"
              style={{
                backgroundColor: mobileOpen
                  ? "#FAF7F2"
                  : scrolled
                    ? "var(--color-text)"
                    : "#FAF7F2",
                transform: mobileOpen
                  ? "rotate(45deg) translateY(3px)"
                  : "none",
              }}
            />
            <span
              className="block w-6 h-[1.5px] transition-all duration-300"
              style={{
                backgroundColor: mobileOpen
                  ? "#FAF7F2"
                  : scrolled
                    ? "var(--color-text)"
                    : "#FAF7F2",
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-[1.5px] transition-all duration-300 origin-center"
              style={{
                backgroundColor: mobileOpen
                  ? "#FAF7F2"
                  : scrolled
                    ? "var(--color-text)"
                    : "#FAF7F2",
                transform: mobileOpen
                  ? "rotate(-45deg) translateY(-3px)"
                  : "none",
              }}
            />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[var(--color-primary)] flex flex-col items-center justify-center transition-all duration-500 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {links.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="font-[family-name:var(--font-playfair)] text-3xl font-semibold mb-8 transition-all duration-500"
            style={{
              color: "#FAF7F2",
              transform: mobileOpen ? "translateY(0)" : "translateY(20px)",
              opacity: mobileOpen ? 1 : 0,
              transitionDelay: mobileOpen ? `${i * 80}ms` : "0ms",
            }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
