export const dynamic = 'force-dynamic';

import { EventCard } from '@/components/events/EventCard';
import { PageHero } from '@/components/site/PageHero';
import { getEvents } from '@/lib/events';

export const metadata = {
  title: 'Events & Quizzes',
  description: 'Participate in our interactive quizzes and enlightening webinars to learn, grow, and connect with the community.',
};

export default async function EventsPage() {
  const events = await getEvents();
  // Request-time status in this dynamic server page.
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  const current = events.filter(event => event.isActive && (event.type === 'quiz' ? !event.endDate || new Date(event.endDate).getTime() > now : new Date(event.startDate).getTime() > now));
  const previous = events.filter(event => !current.includes(event));

  return (
    <>
      <PageHero
        title="Events and quizzes"
        lead="Participate in our interactive quizzes and enlightening webinars to learn, grow, and connect with the community."
      />

      <section className="bg-paper py-16 lg:py-24">
        <div className="site-container space-y-14">
          <div>
            <h2 className="display-3 text-ink">Open quizzes and upcoming webinars</h2>
            {current.length > 0 ? (
              <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {current.map(event => <EventCard key={event.id} event={event} now={now} />)}
              </div>
            ) : (
              <p className="mt-5 rounded-3xl border border-dashed border-line bg-blush p-7 text-ink-soft">
                No quiz or webinar is open right now. Check back soon.
              </p>
            )}
          </div>

          {previous.length > 0 && (
            <div>
              <h2 className="display-3 text-ink">Previous quizzes and webinars</h2>
              <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {previous.map(event => <EventCard key={event.id} event={event} now={now} />)}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
