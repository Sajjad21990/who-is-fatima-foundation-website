"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "@/components/site/Arch";
import { SocialLinks } from "@/components/site/SocialLinks";

const links = [
  ["/about", "About"], ["/projects", "Projects"], ["/events", "Events"],
  ["/volunteer", "Volunteer"], ["/gallery", "Gallery"],
  ["/contact", "Contact"],
];

/** A floating pill that stays over the page, so full-screen slides can run underneath it. */
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path || pathname?.startsWith(`${path}/`);

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMenuOpen) {
          setIsMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className={`pointer-events-auto mx-auto max-w-[1180px] rounded-[2rem] border border-line shadow-[0_10px_30px_-18px_rgb(92_21_25/0.45)] backdrop-blur-md ${isMenuOpen ? "bg-paper" : "bg-paper/90"}`}>
        <div className="flex h-14 items-center justify-between gap-4 pl-5 pr-2 sm:h-16 sm:pl-6 sm:pr-3">
          <Link href="/" className="flex min-h-11 shrink-0 items-center gap-3" aria-label="Who is Fatima Foundation home" onClick={() => setIsMenuOpen(false)}>
            <LogoMark width={48} />
            <span className="whitespace-nowrap font-display text-[1.05rem] leading-none text-ink sm:text-xl">Who is Fatima Foundation</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
            {links.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? "page" : undefined}
                className={`relative inline-flex min-h-11 items-center text-[0.95rem] font-medium transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-[1.5px] after:origin-left after:bg-crimson after:transition-transform after:duration-300 ${
                  isActive(href)
                    ? "text-crimson after:scale-x-100"
                    : "text-ink after:scale-x-0 hover:text-crimson hover:after:scale-x-100"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <Link href="/donate" className="btn-primary hidden !min-h-11 xl:inline-flex">Donate</Link>

          <button
            ref={menuButton}
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink xl:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <nav id="mobile-navigation" aria-label="Main navigation" className="max-h-[calc(100dvh-6rem)] overflow-y-auto px-5 pb-6 xl:hidden">
            <div className="flex flex-col">
              {links.map(([href, label], index) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`fade-in flex min-h-13 items-center border-t border-line font-display text-2xl ${isActive(href) ? "text-crimson" : "text-ink"}`}
                  style={{ "--d": `${index * 40}ms` } as React.CSSProperties}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </Link>
              ))}
              <Link href="/donate" className="btn-primary mt-4 w-full" onClick={() => setIsMenuOpen(false)}>Donate</Link>
              <SocialLinks className="mt-5 justify-center" />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
