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
        <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-lg transition-shadow">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image src={event.thumbnailUrl || '/logo.png'} alt={event.title} fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-brand-navy text-white">{event.type} · {status}</span>
            </div>
            <div className="p-6 flex flex-col grow">
                <h3 className="text-xl font-semibold text-brand-navy mb-2">{event.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3 text-sm">{event.description}</p>
                <div className="space-y-2 text-sm text-gray-600 mb-6">
                    {event.type === 'webinar' && event.startDate && <p className="flex items-start gap-2"><Calendar className="w-4 h-4 shrink-0 mt-0.5" /><span>{dateLabel(event.startDate)} IST</span></p>}
                    {event.type === 'webinar' && event.content.duration && <p className="flex items-center gap-2"><Clock className="w-4 h-4" />{event.content.duration}</p>}
                    {event.type === 'quiz' && event.endDate && <p className="flex items-start gap-2"><Calendar className="w-4 h-4 shrink-0 mt-0.5" /><span>{ended ? 'Closed' : 'Closes'} {dateLabel(event.endDate)} IST</span></p>}
                </div>
                {event.type === 'quiz' && !event.isActive && !ended ? <Button disabled className="w-full mt-auto">Registration closed</Button> : <Button asChild className="w-full mt-auto bg-brand-navy hover:bg-brand-navy/90 text-white">
                    <Link href={`/events/${event.slug}${ended ? '/results' : ''}`}>
                        {event.type === 'quiz' ? (ended ? 'View Results' : 'Start Quiz') : (webinarStarted ? 'View Event' : 'View & Register')}
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                </Button>}
            </div>
        </article>
    );
}
