import { getEventBySlug } from '@/lib/events';
import type { Winner } from '@/app/actions/admin';
import type { PublicWinner } from '@/lib/types';
import { getEventWinners } from '@/app/actions/admin';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Podium from '@/components/ui/Podium';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LeaderboardTable from '@/components/events/LeaderboardTable';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const event = await getEventBySlug(slug);
    return { title: event ? `${event.title} Results` : 'Results' };
}

export default async function EventResultsPage({
    params
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params;
    const event = await getEventBySlug(slug);
    const winnersData = await getEventWinners(slug);

    if (!event) {
        notFound();
    }

    if (!winnersData) {
        return (
            <div className="mx-auto max-w-4xl px-6 py-12 text-center">
                <Link href="/events" className="mb-8 inline-flex items-center text-sm text-ink-soft hover:text-crimson">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Events
                </Link>
                <Card className="soft-card mx-auto max-w-md border border-line">
                    <CardHeader>
                        <CardTitle className="text-2xl text-ink">Results Not Yet Available</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-ink-soft mb-6">
                            The winners for <strong>{event.title}</strong> have not been announced yet.
                            Please check back later!
                        </p>
                        <div className="flex justify-center gap-4">
                            <Link href="/events">
                                <Button variant="outline" className="rounded-full border-ink text-ink hover:bg-ink hover:text-white">Browse Other Events</Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    const { lockedBy } = winnersData;
    const winners: PublicWinner[] = (winnersData.winners as Winner[]).map(winner => ({
        rank: winner.rank,
        submissionId: winner.submissionId,
        score: winner.score,
        totalPoints: winner.totalPoints,
        userDetails: { name: typeof winner.userDetails.name === 'string' ? winner.userDetails.name : 'Participant' },
    }));
    const isLuckyDraw = lockedBy === 'lucky-draw-script';
    const top3 = winners.filter((w) => w.rank <= 3);
    const others = winners.filter((w) => w.rank > 3).sort((a, b) => a.rank - b.rank);

    return (
        <div className="mx-auto max-w-5xl px-6 py-12">
            <Link href="/events" className="mb-8 inline-flex items-center text-sm text-ink-soft hover:text-crimson">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to Events
            </Link>

            <div className="text-center mb-12">
                <h1 className="display-2 text-ink mb-4">{event.title} Results</h1>
                <p className="text-ink-soft">Congratulations to all our participants!</p>
            </div>

            {/* Podium for Top 3 */}
            <div className="mb-16">
                <h2 className="display-3 text-center text-ink mb-8">
                    {isLuckyDraw ? '🎲 Lucky Draw Winners' : '🏆 Top Winners'}
                </h2>
                <Podium winners={top3} />
            </div>

            {/* Leaderboard Table for the Rest */}
            {others.length > 0 && (
                <LeaderboardTable winners={others} />
            )}
        </div>
    );
}
