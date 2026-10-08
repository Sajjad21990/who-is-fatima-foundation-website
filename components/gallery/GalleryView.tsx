'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { ImageWithFallback } from '@/components/figma/ImageWithFallback';
import { VideoThumbnail } from './VideoThumbnail';
import { Button } from '@/components/ui/button';
import { cn } from '@/components/ui/utils';
import { getOptimizedUrl } from '@/lib/image';
import type { GalleryItem } from '@/lib/gallery';

const GalleryLightbox = dynamic(() => import('./GalleryLightbox'), { ssr: false });

export function GalleryView({ folders, items }: { folders: string[]; items: GalleryItem[] }) {
    const [visibleCount, setVisibleCount] = useState(12);
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const [selectedFolder, setSelectedFolder] = useState<string>('All');

    const filteredItems = useMemo(() => {
        if (selectedFolder === 'All') return items;
        return items.filter((item) => item.folder === selectedFolder);
    }, [selectedFolder, items]);

    const slides = filteredItems.map((item) =>
        item.type === 'video'
            ? {
                  type: 'video' as const,
                  sources: [{ src: item.url, type: item.contentType || 'video/mp4' }],
                  title: item.caption,
              }
            : { src: getOptimizedUrl(item.url, { width: 1600 }), title: item.caption }
    );

    return (
        <>
            {/* Filter Tabs */}
            {folders.length > 0 && (
                <div className="flex flex-wrap gap-3 justify-center">
                    <Button
                        onClick={() => { setSelectedFolder('All'); setVisibleCount(12); }}
                        variant={selectedFolder === 'All' ? 'default' : 'outline'}
                        className={cn(
                            'capitalize rounded-full px-6',
                            selectedFolder === 'All' ? 'bg-brand-navy hover:bg-brand-navy/90' : 'text-gray-600'
                        )}
                    >
                        All
                    </Button>
                    {folders.map((folder) => (
                        <Button
                            key={folder}
                            onClick={() => { setSelectedFolder(folder); setVisibleCount(12); }}
                            variant={selectedFolder === folder ? 'default' : 'outline'}
                            className={cn(
                                'capitalize rounded-full px-6',
                                selectedFolder === folder ? 'bg-brand-navy hover:bg-brand-navy/90' : 'text-gray-600'
                            )}
                        >
                            {folder.replace(/[-_]/g, ' ')}
                        </Button>
                    ))}
                </div>
            )}

            {filteredItems.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {filteredItems.slice(0, visibleCount).map((item, idx) => {
                        const openAt = () => {
                            setIndex(idx);
                            setOpen(true);
                        };
                        return (
                            <button
                                key={item.fullPath}
                                type="button"
                                onClick={openAt}
                                aria-label={`View ${item.caption}`}
                                className="aspect-square rounded-2xl overflow-hidden cursor-pointer group bg-gray-100 relative focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                            >
                                {item.type === 'video' ? (
                                    <VideoThumbnail src={item.url} caption={item.caption} />
                                ) : (
                                    <ImageWithFallback
                                        src={getOptimizedUrl(item.url, { width: 800, height: 800, quality: 80 })}
                                        alt={item.caption}
                                        width={800}
                                        height={800}
                                        sizes="(max-width: 767px) 50vw, 33vw"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            ) : (
                <div className="text-center py-20 text-gray-500">
                    <p>No images or videos in this category yet.</p>
                </div>
            )}

            {visibleCount < filteredItems.length && (
                <div className="text-center">
                    <p className="mb-4 text-sm text-gray-600">Showing {Math.min(visibleCount, filteredItems.length)} of {filteredItems.length} items</p>
                    <Button variant="outline" onClick={() => setVisibleCount(count => count + 12)}>Load more photos and videos</Button>
                </div>
            )}
            {open && <GalleryLightbox close={() => setOpen(false)} index={index} slides={slides} />}
        </>
    );
}
