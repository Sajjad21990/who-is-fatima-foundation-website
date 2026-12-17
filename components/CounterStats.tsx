'use client'

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, Laptop, School, Users } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { Sparks, Wave } from "@/components/site/Doodles";
import { illustrations } from "@/lib/config/illustrations";
import { impact } from "@/lib/config/impact";

// Centre-level figures, as published on the projects page. The headline totals
// sit in the row under the hero, so these do not repeat them.
const results = [
  { icon: Users, end: impact.haideryStudents, label: "Students served", note: "Haidery Shia Jama Masjid, Mira Road" },
  { icon: BookOpenCheck, end: impact.jogipuraCourseCompletions, label: "Course completions", note: "Computer courses in Jogipura" },
  { icon: School, end: 72, label: "Children enrolled", note: "Edulight Global Academy" },
  { icon: Laptop, end: 50, label: "Course completions", note: "Baqariya Shia Jama Masjid, Malwani" },
];

export function CounterStats() {
  return (
    <section aria-labelledby="impact-heading" className="bg-blush">
      <Wave from="bg-paper" fill="fill-blush" />
      <div className="site-container pb-10 pt-10 lg:pb-14 lg:pt-12">
        <div className="relative w-fit">
          <p className="eyebrow">Our impact</p>
          <h2 id="impact-heading" className="display-2 mt-4 text-ink">Center by center</h2>
          <Sparks className="-right-14 -top-2 w-11 rotate-45 text-flame" />
        </div>

        <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((result) => (
            <div key={result.note} className="soft-card flex flex-col items-center p-7 text-center">
              <span className="icon-blob"><result.icon className="h-6 w-6" aria-hidden="true" /></span>
              <dd className="mt-4 font-display text-4xl leading-none text-crimson sm:text-5xl">
                <Counter end={result.end} />
              </dd>
              <dt className="mt-2 font-semibold text-ink">{result.label}</dt>
              <dd className="mt-1 text-sm text-ink-soft">{result.note}</dd>
            </div>
          ))}
        </dl>

        {/* Donate banner: a colour panel with a soft edge laid over a photo. */}
        <div className="relative mt-14 overflow-hidden rounded-[2rem] bg-oxblood lg:mt-20">
          <ImageWithFallback
            src={illustrations.school.src}
            alt=""
            fill
            sizes="(max-width: 1023px) 100vw, 800px"
            className="object-cover opacity-25 lg:left-auto lg:w-[62%] lg:opacity-100"
          />
          <div className="relative bg-oxblood/0 lg:w-[62%] lg:[clip-path:url(#wf-panel-cut)] lg:bg-oxblood">
            <div className="px-7 py-12 text-white sm:px-12 lg:py-16 lg:pr-28">
              <h2 className="display-2">Support our cause</h2>
              <p className="mt-4 max-w-[30rem] text-lg leading-relaxed text-white/85">
                Your support helps a child study. Every contribution brings us closer to our
                mission of educating the community.
              </p>
              <Link href="/donate" className="btn-light mt-8">Donate now<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        <p className="mt-3 text-sm text-ink-soft">The banner image is an AI-generated illustration.</p>
      </div>
      <Wave from="bg-paper" fill="fill-blush" flip />
    </section>
  );
}

/** Counts up once, the first time the number scrolls into view. */
function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Start at the final value so the number is right before hydration and without JS.
  const [count, setCount] = useState(end);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      // While the number is still off-screen, reset it so the count-up starts from zero.
      if (!entry.isIntersecting) {
        setCount(0);
        return;
      }
      if (entry.intersectionRatio < 0.5) return;
      observer.disconnect();
      const duration = 1600;
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(end * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: [0, 0.5] });

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end]);

  return (
    <span ref={ref}>
      <span className="sr-only">{end}{suffix}</span>
      <span aria-hidden="true" className="tabular-nums">{count}{suffix}</span>
    </span>
  );
}
