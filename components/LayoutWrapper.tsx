'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingSocials } from '@/components/FloatingSocials';

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdminRoute = pathname?.startsWith('/admin');

    if (isAdminRoute) {
        return <>{children}</>;
    }

    return (
        <>
            <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-brand-navy focus:px-4 focus:py-3 focus:text-white">Skip to main content</a>
            <Header />
            <main id="main-content" tabIndex={-1} className="scroll-mt-20 focus:outline-none">{children}</main>
            <Footer />
            <FloatingSocials />
        </>
    );
}
