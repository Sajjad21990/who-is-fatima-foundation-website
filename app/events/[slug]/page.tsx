export const dynamic = 'force-dynamic';

import { QuizRunner } from '@/components/events/QuizRunner';
import { WebinarRegister } from '@/components/events/WebinarRegister';
import { getEventBySlug } from '@/lib/events';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const event = await getEventBySlug(slug);

    if (!event) {
        return {
            title: 'Event Not Found',
        };
    }

    const title = `${event.title} | Who is Fatima Foundation`;
    const description = event.description;
    const imageUrl = event.thumbnailUrl;

    return {
        // The root layout appends the foundation's name to the tab title.
        title: event.title,
        description,
        openGraph: {
            title,
            description,
            type: 'website',
            images: imageUrl ? [{ url: imageUrl }] : [],
            siteName: 'Who is Fatima Foundation',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: imageUrl ? [imageUrl] : [],
        },
    };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const event = await getEventBySlug(slug);

    if (!event) {
        notFound();
    }

    // Request-time status in this dynamic server page.
    // eslint-disable-next-line react-hooks/purity
    const quizEnded = event.type === 'quiz' && !!event.endDate && Date.now() >= new Date(event.endDate).getTime();

    return (
        <div className="-mt-24 min-h-screen bg-blush px-6 pb-20 pt-36">
            <div className="max-w-2xl mx-auto mb-6"><Link href="/events" className="link-line text-sm text-ink">Back to events</Link></div>

            {event.type === 'quiz' && (quizEnded || !event.isActive) ? (
                <div className="soft-card max-w-2xl mx-auto border border-line p-8 text-center sm:p-12"><h1 className="display-2 text-ink mb-4">{quizEnded ? "This quiz has closed" : "This quiz is not accepting submissions"}</h1><p className="text-ink-soft mb-6">{event.title}</p>{quizEnded && <Link href={`/events/${event.slug}/results`} className="btn-primary">View results</Link>}</div>
            ) : event.type === 'quiz' ? (
                <QuizRunner event={event} questions={event.content.questions || []} />
            ) : event.type === 'webinar' ? (
                <WebinarRegister event={event} />
            ) : (
                <div className="text-center">Unknown Event Type</div>
            )}
        </div>
    );
}
