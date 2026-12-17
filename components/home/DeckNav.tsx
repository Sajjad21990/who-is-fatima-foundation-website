"use client";

import { useEffect, useState } from "react";

/**
 * Dot navigation for the home page deck. It also drives the slides: each one
 * gets the `on` class (which plays its entrance, see globals.css) the first
 * time it crosses the middle of the screen.
 */
export function DeckNav({ slides }: { slides: { id: string; label: string }[] }) {
  const [active, setActive] = useState(slides[0]?.id);

  useEffect(() => {
    const nodes = slides
      .map((slide) => document.getElementById(slide.id))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("on");
          setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [slides]);

  return (
    <nav
      aria-label="Sections of this page"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 rounded-full border border-line bg-paper/80 px-2 py-3 shadow-sm backdrop-blur-md lg:block"
    >
      <ul className="flex flex-col items-center gap-1">
        {slides.map((slide) => {
          const isActive = slide.id === active;
          return (
            <li key={slide.id}>
              <a
                href={`#${slide.id}`}
                aria-current={isActive ? "true" : undefined}
                className="group relative flex h-5 w-5 items-center justify-center rounded-full"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive ? "h-3 w-3 bg-crimson" : "h-2 w-2 bg-ink/25 group-hover:bg-ink/60"
                  }`}
                />
                <span className="sr-only">{slide.label}</span>
                {/* Label shown beside the dot on hover and keyboard focus. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-8 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {slide.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
