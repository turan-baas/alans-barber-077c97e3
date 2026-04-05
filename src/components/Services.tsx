"use client";

import { useScrollReveal } from "./useScrollReveal";

const services = [
  {
    title: "Classic Gentleman's Cut",
    description:
      "A timeless haircut tailored to your face shape and personal style. Includes a detailed consultation, precision cut with scissors or clippers, and a clean finish with styling.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <line x1="20" y1="4" x2="8.12" y2="15.88" />
        <line x1="14.47" y1="14.48" x2="20" y2="20" />
        <line x1="8.12" y1="8.12" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    title: "Hot Towel Shave",
    description:
      "The quintessential barbershop experience. Warm lather, a steaming towel wrap, and a meticulous straight-razor shave that leaves your skin impossibly smooth.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 20l4-16m2 16l4-16" />
        <path d="M3 8h18M3 16h18" />
      </svg>
    ),
  },
  {
    title: "Beard Sculpt & Trim",
    description:
      "Expert beard shaping and maintenance. We define your neckline, sculpt your cheekline, and trim to perfection — whether you prefer a clean stubble or a full, distinguished beard.",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2C6.48 2 2 6.48 2 12c0 2.5.9 4.8 2.4 6.5C5.6 20 8.6 21 12 21s6.4-1 7.6-2.5A9.96 9.96 0 0022 12c0-5.52-4.48-10-10-10z" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2" />
        <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2" />
      </svg>
    ),
  },
];

export default function Services() {
  useScrollReveal();

  return (
    <section
      id="services"
      className="py-28 lg:py-36"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 scroll-reveal">
          <p
            className="text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Our Services
          </p>
          <h2
            className="font-[family-name:var(--font-playfair)] font-semibold leading-tight"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              letterSpacing: "-0.02em",
              color: "var(--color-text)",
            }}
          >
            Crafted for the
            <br />
            Modern Gentleman
          </h2>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`scroll-reveal stagger-${i + 1} group p-8 lg:p-10 rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-default`}
              style={{
                borderColor: "#e5e2dd",
                backgroundColor: "white",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#e5e2dd";
              }}
            >
              <div className="mb-6">{service.icon}</div>
              <h3
                className="font-semibold text-lg mb-3"
                style={{ color: "var(--color-text)" }}
              >
                {service.title}
              </h3>
              <p
                className="text-[1rem] leading-[1.75]"
                style={{ color: "var(--color-text-muted)" }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 scroll-reveal">
          <p
            className="text-[1rem] mb-6"
            style={{ color: "var(--color-text-muted)" }}
          >
            Ready to experience the difference?
          </p>
          <a
            href="#contact"
            className="inline-block text-sm uppercase tracking-[0.15em] font-medium px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "#FAF7F2",
            }}
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
