'use client';

import { useState, useEffect } from 'react';
import { ImageWithFallback } from '@/components/figma/ImageWithFallback';
import { VideoThumbnail } from '@/components/gallery/VideoThumbnail';
import dynamic from 'next/dynamic';
import { getImages, StorageItem, getOptimizedUrl } from '@/lib/storage';
import { Loader2, Ruler, IndianRupee, CheckCircle2, HardHat, Heart, FileText, MapPin } from 'lucide-react';
import { PdfDocument } from '@/components/PdfDocument';
import { DonateBand } from '@/components/site/DonateBand';
import { PageHero } from '@/components/site/PageHero';
import { edulight } from '@/lib/config/foundation';

const GalleryLightbox = dynamic(() => import('@/components/gallery/GalleryLightbox'), { ssr: false });

const ESTIMATE_PDF_URL =
    'https://firebasestorage.googleapis.com/v0/b/who-is-fatima-foundation.firebasestorage.app/o/general%2FEstimate.pdf?alt=media&token=c9906242-32cf-4ff0-a3d9-d8af0c879b88';

export default function EdulightGlobalAcademyPage() {
    // Gallery state
    const [galleryItems, setGalleryItems] = useState<StorageItem[]>([]);
    const [visibleCount, setVisibleCount] = useState(12);
    const [galleryLoading, setGalleryLoading] = useState(true);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    useEffect(() => {
        async function loadGallery() {
            try {
                const items = await getImages('website-gallery/edulight-global-academy');
                setGalleryItems(items);
            } catch (error) {
                console.error('Failed to load gallery:', error);
            } finally {
                setGalleryLoading(false);
            }
        }
        loadGallery();
    }, []);

    const slides = galleryItems.map((item) => {
        const isVideo = item.contentType?.startsWith('video/');
        if (isVideo) {
            return {
                type: 'video' as const,
                sources: [{ src: item.url, type: item.contentType || 'video/mp4' }],
            };
        }
        return { src: getOptimizedUrl(item.url, { width: 1200 }) };
    });

    const stats = [
        {
            icon: Ruler,
            label: 'Total Area',
            value: '13,200 sq. ft.',
            sub: 'Total construction area',
        },
        {
            icon: IndianRupee,
            label: 'Rate per sq. ft.',
            value: '₹1,121/-',
            sub: 'Lock and key estimate',
        },
        {
            icon: CheckCircle2,
            label: 'Completed',
            value: '~4,400 sq. ft.',
            sub: 'Alhamdulillah — work completed',
        },
        {
            icon: HardHat,
            label: 'Fund Required',
            value: '₹98,67,600/-',
            sub: 'By the grace of God — work in progress',
        },
    ];

    return (
        <>
            <PageHero
                eyebrow="Our project"
                title={edulight.name}
                lead="Giving children in rural areas access to structured education. Affiliated with Delhi Board, focusing on quality teaching and community values."
            >
                <p className="flex items-start gap-2 text-ink-soft"><MapPin className="mt-1 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />Dargah-e-Alia, Najaf-e-Hind, Jogipura, Bijnor, Uttar Pradesh</p>
            </PageHero>

            {/* Building progress */}
            <section aria-labelledby="progress-heading" className="bg-paper py-16 lg:py-24">
                <div className="site-container">
                    <p className="eyebrow">Construction update</p>
                    <h2 id="progress-heading" className="display-2 mt-4 text-ink">Building progress</h2>

                    <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {stats.map((stat) => (
                            <div key={stat.label} className="soft-card flex flex-col border border-line p-6">
                                <span className="icon-blob"><stat.icon className="h-6 w-6" aria-hidden="true" /></span>
                                <dt className="mt-5 text-sm font-semibold text-ink">{stat.label}</dt>
                                <dd className="mt-1 font-display text-3xl leading-tight text-crimson">{stat.value}</dd>
                                <dd className="mt-1 text-sm text-ink-soft">{stat.sub}</dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-6 grid gap-5 md:grid-cols-2">
                        <div className="rounded-3xl bg-blush p-7 sm:p-9">
                            <span className="icon-blob"><Heart className="h-6 w-6" aria-hidden="true" /></span>
                            <h3 className="display-3 mt-5 text-ink">Donors welcome</h3>
                            <p className="mt-3 leading-relaxed text-ink-soft">
                                Your generous contributions help us build a brighter future for children in rural areas.
                                We welcome donors who share our vision of accessible, quality education for every child.
                            </p>
                        </div>
                        <div className="rounded-3xl bg-blush p-7 sm:p-9">
                            <span className="icon-blob"><FileText className="h-6 w-6" aria-hidden="true" /></span>
                            <h3 className="display-3 mt-5 text-ink">Item-wise donations</h3>
                            <p className="mt-3 leading-relaxed text-ink-soft">
                                We also accept donations for item-wise materials as mentioned in the construction estimate below.
                                Every brick, bag of cement, and fixture brings us closer to completion.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Construction estimate PDF */}
            <section aria-labelledby="estimate-heading" className="bg-blush py-16 lg:py-24">
                <div className="site-container">
                    <p className="eyebrow">Detailed breakdown</p>
                    <h2 id="estimate-heading" className="display-2 mt-4 text-ink">Construction estimate</h2>
                    <p className="mt-4 max-w-[38rem] text-lg leading-relaxed text-ink-soft">
                        View the detailed construction estimate for the Edulight Global Academy building project.
                    </p>
                    <div className="mx-auto mt-10 max-w-4xl">
                        <PdfDocument url={ESTIMATE_PDF_URL} title="Edulight Global Academy — Construction Estimate" />
                    </div>
                </div>
            </section>

            {/* Gallery */}
            <section aria-labelledby="photos-heading" className="bg-paper py-16 lg:py-24">
                <div className="site-container">
                    <p className="eyebrow">Progress photos</p>
                    <h2 id="photos-heading" className="display-2 mt-4 text-ink">Project gallery</h2>

                    <div className="mt-10">
                        {galleryLoading ? (
                            <div className="flex items-center justify-center py-20" role="status">
                                <Loader2 className="h-10 w-10 animate-spin text-ink-soft" aria-hidden="true" />
                                <span className="sr-only">Loading photos</span>
                            </div>
                        ) : galleryItems.length > 0 ? (
                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {galleryItems.slice(0, visibleCount).map((item, idx) => {
                                    const isVideo = item.contentType?.startsWith('video/');
                                    return (
                                        <button
                                            type="button"
                                            aria-label={`View ${item.name}`}
                                            key={item.fullPath}
                                            className="group relative aspect-square cursor-pointer overflow-hidden rounded-3xl bg-blush transition-opacity hover:opacity-90"
                                            onClick={() => {
                                                setLightboxIndex(idx);
                                                setLightboxOpen(true);
                                            }}
                                        >
                                            {isVideo ? (
                                                <VideoThumbnail src={item.url} caption={item.name} />
                                            ) : (
                                                <ImageWithFallback
                                                    src={getOptimizedUrl(item.url, { width: 600, height: 600, quality: 80 })}
                                                    alt={item.name}
                                                    width={800}
                                                    height={800}
                                                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                    loading="lazy"
                                                />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="py-20 text-center text-ink-soft">No images found for this project yet.</p>
                        )}
                        {visibleCount < galleryItems.length && (
                            <div className="mt-8 text-center">
                                <button type="button" className="btn-quiet" onClick={() => setVisibleCount(count => count + 12)}>Load more photos and videos</button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {lightboxOpen && <GalleryLightbox close={() => setLightboxOpen(false)} index={lightboxIndex} slides={slides} />}

            <DonateBand
                title="Support this project"
                text="Your contribution helps build classrooms, provide education, and transform the lives of children in rural India."
            />
        </>
    );
}
