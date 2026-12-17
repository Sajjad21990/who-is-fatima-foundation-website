'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdminRoute = pathname?.startsWith('/admin');

    if (isAdminRoute) {
        return <>{children}</>;
    }

    return (
        <>
            <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-3 focus:text-white">Skip to main content</a>
            <Header />
            {/* The header floats over the page. The home deck pads its own slides;
                every other page is pushed down to clear it. */}
            <main id="main-content" tabIndex={-1} className={`focus:outline-none ${pathname === '/' ? '' : 'pt-24'}`}>{children}</main>
            {/* The dome edge needs to know the colour above it. Only the home page
                is rebuilt so far (it ends on paper); other pages get a straight edge. */}
            <Footer from={pathname === '/' ? 'bg-paper' : undefined} />
        </>
    );
}
