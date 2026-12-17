import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Event } from '@/lib/types';

interface EventCardProps { event: Event; now: number; }
const dateLabel = (date: string) => new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' }).format(new Date(date));

export function EventCard({ event, now }: EventCardProps) {
    const ended = event.type === 'quiz' && !!event.endDate && now >= new Date(event.endDate).getTime();
    const webinarStarted = event.type === 'webinar' && now >= new Date(event.startDate).getTime();
    const status = event.type === 'quiz' ? (ended || !event.isActive ? 'Closed' : 'Open') : (webinarStarted ? 'Started' : 'Upcoming');
    return (
        <article className="soft-card flex flex-col overflow-hidden border border-line">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image src={event.thumbnailUrl || '/logo.png'} alt={event.title} fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1 text-xs font-semibold capitalize text-oxblood">{event.type}: {status}</span>
            </div>
            <div className="p-6 flex flex-col grow">
                <h3 className="display-3 mb-2 text-ink">{event.title}</h3>
                <p className="mb-4 line-clamp-3 text-sm text-ink-soft">{event.description}</p>
                <div className="mb-6 space-y-2 text-sm text-ink-soft">
                    {event.type === 'webinar' && event.startDate && <p className="flex items-start gap-2"><Calendar className="w-4 h-4 shrink-0 mt-0.5" /><span>{dateLabel(event.startDate)} IST</span></p>}
                    {event.type === 'webinar' && event.content.duration && <p className="flex items-center gap-2"><Clock className="w-4 h-4" />{event.content.duration}</p>}
                    {event.type === 'quiz' && event.endDate && <p className="flex items-start gap-2"><Calendar className="w-4 h-4 shrink-0 mt-0.5" /><span>{ended ? 'Closed' : 'Closes'} {dateLabel(event.endDate)} IST</span></p>}
                </div>
                {event.type === 'quiz' && !event.isActive && !ended ? <Button disabled className="mt-auto h-12 w-full rounded-full">Registration closed</Button> : <Button asChild className="mt-auto h-12 w-full rounded-full bg-crimson text-base font-semibold text-white hover:bg-oxblood">
                    <Link href={`/events/${event.slug}${ended ? '/results' : ''}`}>
                        {event.type === 'quiz' ? (ended ? 'View Results' : 'Start Quiz') : (webinarStarted ? 'View Event' : 'View & Register')}
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                </Button>}
            </div>
        </article>
    );
}
