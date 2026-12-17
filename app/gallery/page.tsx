import { getGalleryData } from '@/lib/gallery';
import { GalleryView } from '@/components/gallery/GalleryView';
import { PageHero } from '@/components/site/PageHero';

export const metadata = {
    title: 'Gallery',
    description: 'Glimpses of our activities, events, and the smiles we strive to protect at Who is Fatima Foundation.',
};

// The next request after 60 seconds triggers a background refresh.
export const revalidate = 60;

export default async function GalleryPage() {
    const { folders, items, error } = await getGalleryData();

    return (
        <>
            <PageHero
                title="Our gallery"
                lead="Glimpses of our activities, events, and the smiles we strive to protect."
            />

            <section className="min-h-[500px] bg-paper py-14 lg:py-20">
                <div className="site-container space-y-8">
                    {error ? (
                        <div className="py-20 text-center text-ink-soft">
                            <p className="font-semibold text-ink">We couldn&apos;t load the gallery right now.</p>
                            <p className="text-sm mt-2">Please refresh the page or check back shortly.</p>
                        </div>
                    ) : items.length === 0 ? (
                        <div className="py-20 text-center text-ink-soft">
                            <p>No images or videos have been added yet.</p>
                            <p className="text-sm mt-2">Check back soon for glimpses of our work.</p>
                        </div>
                    ) : (
                        <GalleryView folders={folders} items={items} />
                    )}
                </div>
            </section>
        </>
    );
}
