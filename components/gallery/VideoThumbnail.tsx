'use client';

import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

/** Load a paused frame only as its card approaches the viewport. */
export function VideoThumbnail({ src, caption }: { src: string; caption: string }) {
    const container = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const [ready, setReady] = useState(false);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const element = container.current;
        if (!element) return;
        const observer = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) {
                setVisible(true);
                observer.disconnect();
            }
        }, { rootMargin: '100px' });
        observer.observe(element);
        return () => observer.disconnect();
    }, [src]);

    return (
        <div ref={container} className="w-full h-full bg-brand-navy relative">
            {visible && !failed && (
                <video
                    src={src}
                    preload="metadata"
                    muted
                    playsInline
                    aria-hidden="true"
                    tabIndex={-1}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity ${ready ? 'opacity-100' : 'opacity-0'}`}
                    onLoadedMetadata={event => {
                        const video = event.currentTarget;
                        // Seek past a potentially black opening frame, without playing audio/video.
                        video.currentTime = Math.min(0.5, Number.isFinite(video.duration) ? video.duration / 2 : 0.5);
                    }}
                    onSeeked={() => setReady(true)}
                    onError={() => setFailed(true)}
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <span className="absolute bottom-4 inset-x-3 text-white text-sm line-clamp-2">{caption}</span>
            {failed && <span className="absolute top-3 inset-x-3 text-xs text-white/90">Preview unavailable · open to watch</span>}
            <div className="absolute inset-0 flex items-center justify-center group-hover:bg-black/5 transition-colors">
                <div className="w-14 h-14 rounded-full bg-white/25 flex items-center justify-center backdrop-blur-sm border border-white/50 group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 text-white fill-white" />
                </div>
            </div>
        </div>
    );
}
