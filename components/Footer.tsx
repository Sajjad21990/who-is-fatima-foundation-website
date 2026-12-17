import Link from "next/link";
import { DomeEdge, LogoMark } from "@/components/site/Arch";
import { Newsletter } from "@/components/Newsletter";
import { SocialLinks } from "@/components/site/SocialLinks";

const explore = [
  { label: "About us", href: "/about" },
  { label: "Our projects", href: "/projects" },
  { label: "Edulight Global Academy", href: "/projects/edulight-global-academy" },
  { label: "Gallery", href: "/gallery" },
];

const takePart = [
  { label: "Donate", href: "/donate" },
  { label: "Become a volunteer", href: "/volunteer" },
  { label: "Events and quizzes", href: "/events" },
  { label: "Contact", href: "/contact" },
];

const linkClass = "inline-flex min-h-9 items-center text-white/80 transition-colors hover:text-white";

/**
 * `from` is the background colour of the section directly above. Pass it to open
 * the footer with the dome edge; leave it out for a straight edge.
 */
export function Footer({ from }: { from?: string }) {
  return (
    <footer className="bg-oxblood text-white">
      {from && <DomeEdge from={from} />}
      <div className={`site-container pb-10 ${from ? "pt-12 lg:pt-16" : "pt-16 lg:pt-24"}`}>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-10">
          <div>
            <LogoMark width={88} light />
            <p className="display-2 mt-6 max-w-[14ch]">Deen ke sath, duniya bhi.</p>
            <p className="mt-5 max-w-sm text-white/80">
              Uplifting the community through education and skill development.
            </p>
            <div className="mt-8"><Newsletter /></div>
          </div>

          <nav aria-label="Explore">
            <h2 className="font-semibold">Explore</h2>
            <ul className="mt-4">
              {explore.map((link) => (
                <li key={link.label}><Link href={link.href} className={linkClass}>{link.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Take part">
            <h2 className="font-semibold">Take part</h2>
            <ul className="mt-4">
              {takePart.map((link) => (
                <li key={link.label}><Link href={link.href} className={linkClass}>{link.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-semibold">Reach us</h2>
            <address className="mt-4 space-y-2 not-italic text-white/80">
              <p>Malwani and Mira Road, Mumbai<br />Jogipura, Bijnor, UP</p>
              <p><a href="tel:+919920111072" className="underline underline-offset-4 hover:text-white">+91 99201 11072</a></p>
              <p><a href="mailto:admin@whoisfatima.org" className="break-all underline underline-offset-4 hover:text-white">admin@whoisfatima.org</a></p>
            </address>
            <SocialLinks tone="light" className="mt-6" />
          </div>
        </div>

        <p className="mt-14 border-t border-white/15 pt-6 text-sm text-white/70">
          © {new Date().getFullYear()} Who is Fatima Foundation. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
