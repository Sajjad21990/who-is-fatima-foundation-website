import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeartDoodle } from "@/components/site/Doodles";

/** Closing call to donate, used at the foot of the detail pages. */
export function DonateBand({ title = "Support our cause", text, secondary }: {
  title?: string;
  text?: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="bg-paper py-16 lg:py-24">
      <div className="site-container">
        <div className="relative rounded-[2rem] bg-oxblood px-7 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <HeartDoodle className="right-8 top-8 w-10 rotate-12 text-white/50 sm:w-12" />
          <h2 className="display-2 max-w-[18ch]">{title}</h2>
          <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-white/85">
            {text ?? "Your support helps a child study. Every contribution brings us closer to our mission of educating the community."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/donate" className="btn-light">Donate now<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            {secondary && (
              <Link href={secondary.href} className="inline-flex min-h-12 items-center rounded-full border border-white/50 px-6 font-semibold transition-colors hover:bg-white hover:text-oxblood">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
