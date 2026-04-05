"use client";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* Background geometric composition */}
      <div className="absolute inset-0">
        {/* Gradient base */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, #1a1a1a 0%, #0A0A0A 70%)",
          }}
        />

        {/* Subtle dot grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FAF7F2 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Floating geometric shapes */}
        <div
          className="animate-float absolute top-[15%] right-[10%] w-72 h-72 rounded-full opacity-[0.07]"
          style={{
            background:
              "radial-gradient(circle, var(--color-accent), transparent 70%)",
          }}
        />
        <div
          className="animate-float-slow absolute bottom-[20%] left-[5%] w-96 h-96 rounded-full opacity-[0.05]"
          style={{
            background:
              "radial-gradient(circle, var(--color-accent), transparent 70%)",
          }}
        />

        {/* Diagonal accent line */}
        <div
          className="absolute top-0 right-[30%] w-[1px] h-[60%] opacity-10 origin-top"
          style={{
            background:
              "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
            transform: "rotate(15deg)",
          }}
        />
        <div
          className="absolute bottom-0 left-[20%] w-[1px] h-[50%] opacity-10 origin-bottom"
          style={{
            background:
              "linear-gradient(to top, transparent, var(--color-accent), transparent)",
            transform: "rotate(-10deg)",
          }}
        />

        {/* Large accent circle outline */}
        <div
          className="animate-float-slow absolute -right-32 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border opacity-[0.06]"
          style={{ borderColor: "var(--color-accent)" }}
        />

        {/* Small decorative elements */}
        <div
          className="animate-float absolute top-[30%] left-[15%] w-3 h-3 rounded-full"
          style={{
            backgroundColor: "var(--color-accent)",
            opacity: 0.2,
          }}
        />
        <div
          className="animate-float-slow absolute bottom-[35%] right-[25%] w-2 h-2 rounded-full"
          style={{
            backgroundColor: "var(--color-accent)",
            opacity: 0.15,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Small pre-heading */}
        <p
          className="text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-8"
          style={{ color: "var(--color-accent)" }}
        >
          Premium Barbershop &bull; London
        </p>

        {/* Business name — the visual anchor */}
        <h1
          className="font-[family-name:var(--font-playfair)] font-bold leading-[0.95] mb-8"
          style={{
            fontSize: "clamp(2.75rem, 8vw, 5rem)",
            letterSpacing: "-0.04em",
            color: "#FAF7F2",
          }}
        >
          Alan&apos;s{" "}
          <span style={{ color: "var(--color-accent)" }}>Barber</span>
        </h1>

        {/* Tagline */}
        <p
          className="font-[family-name:var(--font-inter)] text-lg md:text-xl font-light max-w-xl mx-auto mb-12 leading-relaxed"
          style={{ color: "rgba(250, 247, 242, 0.6)" }}
        >
          Where tradition meets modern craft. Exceptional grooming in the heart
          of Southwark since day one.
        </p>

        {/* CTA button */}
        <a
          href="#contact"
          className="inline-block text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl"
          style={{
            backgroundColor: "var(--color-accent)",
            color: "#FAF7F2",
          }}
        >
          Book Your Visit
        </a>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span
            className="text-[0.65rem] uppercase tracking-[0.2em]"
            style={{ color: "rgba(250,247,242,0.3)" }}
          >
            Scroll
          </span>
          <div
            className="w-[1px] h-8"
            style={{
              background:
                "linear-gradient(to bottom, rgba(250,247,242,0.3), transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
