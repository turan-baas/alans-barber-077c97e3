"use client";

import { useScrollReveal } from "./useScrollReveal";

export default function About() {
  useScrollReveal();

  return (
    <section id="about" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text column — 60% */}
          <div className="lg:col-span-3 scroll-reveal">
            <p
              className="text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4"
              style={{ color: "var(--color-accent)" }}
            >
              About Us
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold leading-tight mb-8"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
                color: "var(--color-text)",
              }}
            >
              A Cut Above the Rest,
              <br />
              Right Here in Southwark
            </h2>
            <div
              className="space-y-6 text-[1.125rem] leading-[1.8]"
              style={{ color: "var(--color-text-muted)" }}
            >
              <p>
                Nestled on Newcomen Street in the vibrant heart of London
                SE1, Alan&apos;s Barber is more than just a place for a
                haircut — it&apos;s a neighbourhood institution. Step through our
                doors and you&apos;ll find a space where the hum of clippers
                blends with easy conversation, and every client is treated like
                family.
              </p>
              <p>
                We believe that great barbering is a craft built on patience,
                precision, and genuine care. Whether it&apos;s a classic
                gentleman&apos;s cut, a sharp skin fade, or a traditional hot
                towel shave, we take pride in getting every detail right. Our
                chair is your sanctuary — a place to unwind, refresh, and leave
                looking your absolute best.
              </p>
              <p>
                London has no shortage of barbershops, but few match the
                personal touch you&apos;ll find here. At Alan&apos;s, we don&apos;t rush.
                We listen, we advise, and we deliver — every single time.
              </p>
            </div>
          </div>

          {/* Decorative column — 40% */}
          <div className="lg:col-span-2 scroll-reveal stagger-2">
            <div className="relative flex items-center justify-center">
              {/* Background shape */}
              <div
                className="absolute w-64 h-64 rounded-full opacity-30"
                style={{ backgroundColor: "var(--color-surface)" }}
              />
              <div
                className="absolute w-48 h-48 rounded-full opacity-20 translate-x-8 -translate-y-6"
                style={{ backgroundColor: "var(--color-accent)" }}
              />

              {/* Rating display */}
              <div className="relative text-center z-10 p-12">
                <div
                  className="font-[family-name:var(--font-playfair)] font-bold leading-none mb-3"
                  style={{
                    fontSize: "6rem",
                    color: "var(--color-text)",
                  }}
                >
                  4
                </div>
                <div className="flex justify-center gap-1 mb-3">
                  {[1, 2, 3, 4].map((i) => (
                    <svg
                      key={i}
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="var(--color-accent)"
                    >
                      <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.28l-4.77 2.44.91-5.33L2.27 6.62l5.34-.78L10 1z" />
                    </svg>
                  ))}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="1"
                  >
                    <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.28l-4.77 2.44.91-5.33L2.27 6.62l5.34-.78L10 1z" />
                  </svg>
                </div>
                <p
                  className="text-sm uppercase tracking-[0.1em]"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Google Rating
                </p>

                {/* Large decorative quote mark */}
                <div
                  className="absolute -top-4 -left-4 font-[family-name:var(--font-playfair)] opacity-[0.08] select-none"
                  style={{
                    fontSize: "12rem",
                    lineHeight: 1,
                    color: "var(--color-accent)",
                  }}
                >
                  &ldquo;
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
