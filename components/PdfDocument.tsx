'use client';

import dynamic from "next/dynamic";
import { Clock } from "lucide-react";

// Dynamically import PdfViewer with SSR disabled
const PdfViewer = dynamic(() => import("./PdfViewer"), {
    ssr: false,
    loading: () => (
        <div className="aspect-[1/1.4] w-full rounded-3xl bg-blush animate-pulse flex items-center justify-center">
            <div className="flex flex-col items-center gap-2">
                <Clock className="w-8 h-8 text-ink-soft animate-spin" />
                <p className="text-sm text-ink-soft font-medium">Preparing Viewer...</p>
            </div>
        </div>
    ),
});

interface PdfDocumentProps {
    url: string;
    title: string;
}

export function PdfDocument({ url, title }: PdfDocumentProps) {
    return (
        <div className="w-full">
            <PdfViewer url={url} title={title} />
        </div>
    );
}
