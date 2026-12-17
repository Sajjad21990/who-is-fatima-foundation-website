import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ShapedPhoto } from "@/components/site/Arch";
import { Sparks, Squiggle } from "@/components/site/Doodles";
import { illustrations } from "@/lib/config/illustrations";

export function About() {
  return (
    <section id="about" className="bg-paper py-20 lg:py-28">
      <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <figure className="relative mx-auto w-full max-w-[30rem]">
          <ShapedPhoto
            shape="blob-2"
            src={illustrations.haidery.src}
            alt={illustrations.haidery.alt}
            sizes="(max-width: 1023px) 92vw, 480px"
            settle
            className="relative aspect-[5/4]"
          />
          <Sparks className="-left-3 -top-4 w-12 -rotate-12 text-flame sm:-left-6 sm:w-14" />
          <Squiggle className="-bottom-2 right-6 w-16 text-crimson sm:w-20" />
          <figcaption className="mt-4 text-center text-sm text-ink-soft">AI-generated illustration</figcaption>
        </figure>

        <div>
          <p className="eyebrow">About Who is Fatima Foundation</p>
          <h2 className="display-2 mt-4 text-ink">Uplifting our community</h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
            Founded with the vision of uplifting our community, Who is Fatima Foundation is
            currently running Sakina Education &amp; Research Centers in Malad (Baqariya Shia
            Jama Masjid), Mira Road (Haidery Shia Jama Masjid), and Jogipura, UP
            (Dargah-e-Alia). We are also running Edulight Global School in Jogipura.
          </p>
          <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
            Our dream is to establish education centers in every Shia Jama Masjid in Mumbai,
            ensuring quality education is accessible to all.
          </p>
          <Link href="/about" className="link-line mt-8 inline-flex items-center gap-2">
            Read more<ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
