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

    const title = `${event.title} | Who is Fatima`;
    const description = event.description;
    const imageUrl = event.thumbnailUrl;

    return {
        title,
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
        <div className="min-h-screen bg-gray-50 py-20 px-6">
            <div className="max-w-2xl mx-auto mb-6"><Link href="/events" className="text-brand-navy underline underline-offset-4">Back to events</Link></div>

            {event.type === 'quiz' && (quizEnded || !event.isActive) ? (
                <div className="max-w-2xl mx-auto rounded-3xl bg-white p-8 text-center"><h1 className="text-2xl font-semibold text-brand-navy mb-4">{quizEnded ? "This quiz has closed" : "This quiz is not accepting submissions"}</h1><p className="text-brand-blue mb-6">{event.title}</p>{quizEnded && <Link href={`/events/${event.slug}/results`} className="text-brand-navy underline underline-offset-4">View results</Link>}</div>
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
