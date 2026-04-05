"use client";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--color-primary)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <p
              className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-tight mb-4"
              style={{ color: "#FAF7F2" }}
            >
              Alan&apos;s{" "}
              <span style={{ color: "var(--color-accent)" }}>Barber</span>
            </p>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: "rgba(250,247,242,0.5)" }}
            >
              Premium barbering in the heart of Southwark, London. Where
              tradition meets modern craft.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p
              className="text-[0.75rem] uppercase tracking-[0.15em] font-medium mb-5"
              style={{ color: "var(--color-accent)" }}
            >
              Quick Links
            </p>
            <div className="space-y-3">
              {["Home", "About", "Services", "Reviews", "Contact"].map(
                (label) => (
                  <a
                    key={label}
                    href={`#${label.toLowerCase()}`}
                    className="block text-sm transition-colors duration-200 hover:underline"
                    style={{ color: "rgba(250,247,242,0.6)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--color-accent)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "rgba(250,247,242,0.6)")
                    }
                  >
                    {label}
                  </a>
                )
              )}
            </div>
          </div>

          {/* Contact info */}
          <div>
            <p
              className="text-[0.75rem] uppercase tracking-[0.15em] font-medium mb-5"
              style={{ color: "var(--color-accent)" }}
            >
              Get in Touch
            </p>
            <div className="space-y-3">
              <a
                href="tel:+442074035000"
                className="block text-sm transition-colors duration-200 hover:underline"
                style={{ color: "rgba(250,247,242,0.6)" }}
              >
                +44 207 403 5000
              </a>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(250,247,242,0.6)" }}
              >
                67 Newcomen St,
                <br />
                London SE1 1YT
                <br />
                United Kingdom
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="mt-14 pt-8 border-t"
          style={{ borderColor: "rgba(250,247,242,0.08)" }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p
              className="text-xs"
              style={{ color: "rgba(250,247,242,0.35)" }}
            >
              &copy; 2026 Alan&apos;s Barber. All rights reserved.
            </p>
            <p
              className="text-xs"
              style={{ color: "rgba(250,247,242,0.35)" }}
            >
              Crafted with care in London
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
