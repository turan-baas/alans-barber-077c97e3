"use client";

import { useScrollReveal } from "./useScrollReveal";

export default function Contact() {
  useScrollReveal();

  return (
    <section id="contact" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left column — contact info + form */}
          <div className="scroll-reveal">
            <p
              className="text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4"
              style={{ color: "var(--color-accent)" }}
            >
              Contact
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold leading-tight mb-10"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
                color: "var(--color-text)",
              }}
            >
              Come Visit Us
            </h2>

            {/* Contact details */}
            <div className="space-y-5 mb-12">
              {/* Phone */}
              <a
                href="tel:+442074035000"
                className="flex items-center gap-4 group"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "var(--color-surface)" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <span
                  className="text-[1.05rem] group-hover:underline"
                  style={{ color: "var(--color-text)" }}
                >
                  +44 207 403 5000
                </span>
              </a>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "var(--color-surface)" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <span
                  className="text-[1.05rem] leading-relaxed"
                  style={{ color: "var(--color-text)" }}
                >
                  67 Newcomen St,
                  <br />
                  London SE1 1YT, United Kingdom
                </span>
              </div>

              {/* Google Maps button */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=67+Newcomen+St+London+SE1+1YT"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-full border transition-all duration-200 hover:shadow-md mt-2"
                style={{
                  borderColor: "var(--color-accent)",
                  color: "var(--color-accent)",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                Open in Google Maps
              </a>
            </div>

            {/* Contact form */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-5"
            >
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-5 py-3.5 rounded-xl border text-[0.95rem] transition-all duration-200"
                  style={{
                    borderColor: "#e5e2dd",
                    backgroundColor: "white",
                    color: "var(--color-text)",
                  }}
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-5 py-3.5 rounded-xl border text-[0.95rem] transition-all duration-200"
                  style={{
                    borderColor: "#e5e2dd",
                    backgroundColor: "white",
                    color: "var(--color-text)",
                  }}
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  className="w-full px-5 py-3.5 rounded-xl border text-[0.95rem] transition-all duration-200 resize-none"
                  style={{
                    borderColor: "#e5e2dd",
                    backgroundColor: "white",
                    color: "var(--color-text)",
                  }}
                />
              </div>
              <button
                type="submit"
                className="text-sm uppercase tracking-[0.15em] font-medium px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
                style={{
                  backgroundColor: "var(--color-accent)",
                  color: "#FAF7F2",
                }}
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right column — map placeholder */}
          <div className="scroll-reveal stagger-2">
            <div
              className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden border-2 flex items-center justify-center"
              style={{
                borderColor: "var(--color-accent)",
                backgroundColor: "#1a1a1a",
              }}
            >
              {/* Map pin illustration */}
              <div className="text-center">
                <div className="mb-4 flex justify-center">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <p
                  className="font-[family-name:var(--font-playfair)] text-lg font-semibold mb-1"
                  style={{ color: "#FAF7F2" }}
                >
                  Alan&apos;s Barber
                </p>
                <p
                  className="text-sm"
                  style={{ color: "rgba(250,247,242,0.5)" }}
                >
                  67 Newcomen St, London SE1 1YT
                </p>
              </div>

              {/* Subtle grid pattern */}
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(250,247,242,1) 1px, transparent 1px), linear-gradient(90deg, rgba(250,247,242,1) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Corner accents */}
              <div
                className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2"
                style={{ borderColor: "var(--color-accent)", opacity: 0.3 }}
              />
              <div
                className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2"
                style={{ borderColor: "var(--color-accent)", opacity: 0.3 }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
