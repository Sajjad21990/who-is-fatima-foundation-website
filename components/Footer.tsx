import { Facebook, Instagram, Youtube } from "lucide-react";
import Link from "next/link";
import { DomeEdge, LogoMark } from "@/components/site/Arch";
import { Newsletter } from "@/components/Newsletter";

const explore = [
  { label: "About us", href: "/about" },
  { label: "Our projects", href: "/projects" },
  { label: "Edulight Global Academy", href: "/projects/edulight-global-academy" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
];

const takePart = [
  { label: "Donate", href: "/donate" },
  { label: "Become a volunteer", href: "/volunteer" },
  { label: "Events and quizzes", href: "/events" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  { icon: Youtube, href: "https://youtube.com/@whoisfatima_org?si=ou2yq1VMVpkgkhA8", label: "YouTube" },
  { icon: Facebook, href: "https://www.facebook.com/share/1AFBAeJawu/", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/whoisfatima_org?igsh=YW03d2Y1dDM5anZu", label: "Instagram" },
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
              <p>Malwani and Mira Road, Mumbai<br />Jogipura, Bijnore, UP</p>
              <p><a href="tel:+919920111072" className="underline underline-offset-4 hover:text-white">+91 99201 11072</a></p>
              <p><a href="mailto:admin@whoisfatima.org" className="break-all underline underline-offset-4 hover:text-white">admin@whoisfatima.org</a></p>
            </address>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:border-white hover:bg-white hover:text-oxblood"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-14 border-t border-white/15 pt-6 text-sm text-white/70">
          © {new Date().getFullYear()} Who is Fatima Foundation. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
