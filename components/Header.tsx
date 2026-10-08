"use client";

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/", "Home"], ["/about", "About"], ["/projects", "Projects"],
  ["/events", "Events"], ["/volunteer", "Volunteer"], ["/gallery", "Gallery"],
  ["/blog", "Blog"], ["/contact", "Contact"],
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path || (path !== "/" && pathname?.startsWith(`${path}/`));

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm" onKeyDown={(event) => {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-10">
        <div className="flex items-center justify-between gap-4 h-20">
          <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Who is Fatima Foundation home" onClick={() => setIsMenuOpen(false)}>
            <Image src="/logo.png" alt="" width={48} height={48} sizes="48px" className="h-12 w-12 object-contain" />
            <span className="text-brand-red-dark font-semibold text-lg sm:text-xl">Who is Fatima</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-4 2xl:gap-6">
            {links.map(([href, label]) => (
              <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined}
                className={`inline-flex min-h-11 items-center transition-colors ${isActive(href) ? "text-brand-red-dark font-semibold" : "text-brand-navy hover:text-brand-red-dark"}`}>
                {label}
              </Link>
            ))}
          </nav>
          <Button asChild className="hidden xl:inline-flex bg-brand-red-dark text-white hover:bg-brand-navy h-12 px-6">
            <Link href="/donate">Donate Now</Link>
          </Button>
          <button ref={menuButton} type="button"
            className="xl:hidden text-brand-navy flex h-11 w-11 shrink-0 items-center justify-center rounded-md focus-visible:ring-2 focus-visible:ring-brand-red"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen} aria-controls="mobile-navigation">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {isMenuOpen && (
          <nav id="mobile-navigation" aria-label="Main navigation" className="xl:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto py-4 border-t border-gray-200">
            <div className="flex flex-col gap-1">
              {links.map(([href, label]) => (
                <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined}
                  className={`flex min-h-11 items-center px-3 rounded-md transition-colors ${isActive(href) ? "bg-brand-cream text-brand-red-dark font-semibold" : "text-brand-navy hover:bg-brand-cream"}`}
                  onClick={() => setIsMenuOpen(false)}>{label}</Link>
              ))}
              <Button asChild className="bg-brand-red-dark text-white hover:bg-brand-navy w-full h-12 mt-3">
                <Link href="/donate" onClick={() => setIsMenuOpen(false)}>Donate Now</Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
