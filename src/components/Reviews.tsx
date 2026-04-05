"use client";

import { useScrollReveal } from "./useScrollReveal";

const reviews = [
  {
    text: "Absolutely brilliant. Alan took the time to understand exactly what I wanted and delivered a cut that was spot on. The hot towel shave was the best I've had in London — truly relaxing.",
    name: "James Whitfield",
  },
  {
    text: "Found this gem walking through Southwark and I'm so glad I popped in. Friendly atmosphere, skilled hands, and a result that had my mates asking where I got my hair done. Will be back.",
    name: "David Chen",
  },
  {
    text: "Been coming here for months now and it's consistently excellent. No gimmicks, just proper barbering. The attention to detail on my beard trim is always perfect. Highly recommended.",
    name: "Marcus Edwards",
  },
];

function StarIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 20 20"
      fill="var(--color-accent)"
    >
      <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.28l-4.77 2.44.91-5.33L2.27 6.62l5.34-.78L10 1z" />
    </svg>
  );
}

export default function Reviews() {
  useScrollReveal();

  return (
    <section
      id="reviews"
      className="py-28 lg:py-36"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header with large rating */}
        <div className="text-center mb-20 scroll-reveal">
          <p
            className="text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Testimonials
          </p>
          <div
            className="font-[family-name:var(--font-playfair)] font-bold leading-none mb-4"
            style={{
              fontSize: "6rem",
              color: "var(--color-text)",
            }}
          >
            4
          </div>
          <div className="flex justify-center gap-1.5 mb-3">
            {[1, 2, 3, 4].map((i) => (
              <svg
                key={i}
                width="22"
                height="22"
                viewBox="0 0 20 20"
                fill="var(--color-accent)"
              >
                <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.28l-4.77 2.44.91-5.33L2.27 6.62l5.34-.78L10 1z" />
              </svg>
            ))}
            <svg
              width="22"
              height="22"
              viewBox="0 0 20 20"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="1"
            >
              <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.28l-4.77 2.44.91-5.33L2.27 6.62l5.34-.78L10 1z" />
            </svg>
          </div>
          <p
            className="text-sm"
            style={{ color: "var(--color-text-muted)" }}
          >
            Rated on Google
          </p>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`scroll-reveal stagger-${i + 1} relative bg-white rounded-2xl shadow-sm p-8`}
            >
              {/* Decorative quote mark */}
              <div
                className="absolute top-4 right-6 font-[family-name:var(--font-playfair)] select-none"
                style={{
                  fontSize: "5rem",
                  lineHeight: 1,
                  color: "var(--color-accent)",
                  opacity: 0.12,
                }}
              >
                &ldquo;
              </div>

              {/* Review text */}
              <p
                className="relative z-10 italic text-[1rem] leading-[1.8] mb-6"
                style={{ color: "var(--color-text-muted)" }}
              >
                {review.text}
              </p>

              {/* Reviewer info */}
              <div className="relative z-10">
                <div className="flex gap-0.5 mb-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <StarIcon key={s} />
                  ))}
                </div>
                <p
                  className="font-medium text-sm"
                  style={{ color: "var(--color-text)" }}
                >
                  {review.name}
                </p>
                <p
                  className="text-xs mt-0.5"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Google Review
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
