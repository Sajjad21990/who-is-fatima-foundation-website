import type { ReactNode } from "react";

/**
 * Opening band for an inner page. It runs up behind the floating header, so the
 * page's colour starts at the top of the window. `aside` sits beside the text
 * on wide screens (a photo, a card).
 */
export function PageHero({ eyebrow, title, lead, children, aside }: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="-mt-24 bg-blush pb-14 pt-36 lg:pb-20 lg:pt-40">
      <div className={`site-container ${aside ? "grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20" : ""}`}>
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className={`display-1 max-w-[16ch] text-ink ${eyebrow ? "mt-4" : ""}`}>{title}</h1>
          {lead && <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-ink-soft sm:text-xl">{lead}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {aside}
      </div>
    </header>
  );
}
