'use client';

import { useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDistance } from 'date-fns';
import type { StoredSubmission } from '@/app/actions/admin';

type SortKey = 'name' | 'email' | 'score' | 'timestamp';
type SortConfig = { key: SortKey; direction: 'asc' | 'desc' };
function SortIcon({ columnKey, sortConfig }: { columnKey: SortKey; sortConfig: SortConfig | null }) {
    if (sortConfig?.key !== columnKey) return <span className="ml-2 text-gray-300" aria-hidden="true">↕</span>;
    return <span className="ml-2 text-brand-red" aria-hidden="true">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>;
}

import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

export default function SubmissionsTable({
    submissions,
    hasMore,
    nextId
}: {
    submissions: StoredSubmission[],
    hasMore: boolean,
    nextId: string | null
}) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

    const handleNextPage = () => {
        const params = new URLSearchParams(searchParams.toString());
        if (nextId) {
            params.set('after', nextId);
            router.push(`${pathname}?${params.toString()}`);
        }
    };

    const handlePrevPage = () => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete('after');
        router.push(`${pathname}?${params.toString()}`);
    };

    const handleSort = (key: SortKey) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedSubmissions = [...submissions].sort((a, b) => {
        if (!sortConfig) return 0;

        const getValue = (submission: StoredSubmission) => {
            switch (sortConfig.key) {
                case 'name': return submission.userDetails?.name ?? '';
                case 'email': return submission.userDetails?.email ?? '';
                case 'score': return submission.score ?? 0;
                case 'timestamp': return submission.timestamp ?? '';
            }
        };
        const aValue = getValue(a);
        const bValue = getValue(b);
        const result = typeof aValue === 'number' && typeof bValue === 'number'
            ? aValue - bValue : String(aValue).localeCompare(String(bValue));
        return sortConfig.direction === 'asc' ? result : -result;
    });

    return (
        <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <Table>
                    <TableHeader className="bg-gray-50/50">
                        <TableRow>
                            <TableHead className="font-bold text-brand-navy cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('name')}>
                                User Name <SortIcon columnKey="name" sortConfig={sortConfig} />
                            </TableHead>
                            <TableHead className="font-bold text-brand-navy cursor-pointer hover:bg-gray-100 transition-colors hidden md:table-cell" onClick={() => handleSort('email')}>
                                Contact <SortIcon columnKey="email" sortConfig={sortConfig} />
                            </TableHead>
                            <TableHead className="font-bold text-brand-navy cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('score')}>
                                Score <SortIcon columnKey="score" sortConfig={sortConfig} />
                            </TableHead>
                            <TableHead className="font-bold text-brand-navy cursor-pointer hover:bg-gray-100 transition-colors hidden md:table-cell" onClick={() => handleSort('timestamp')}>
                                Submitted <SortIcon columnKey="timestamp" sortConfig={sortConfig} />
                            </TableHead>
                            <TableHead className="text-right font-bold text-brand-navy">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sortedSubmissions.map((sub) => (
                            <TableRow key={sub.id} className="hover:bg-gray-50/50 transition-colors">
                                <TableCell className="font-medium">
                                    {sub.userDetails?.name || 'Anonymous'}
                                </TableCell>
                                <TableCell className="hidden md:table-cell">
                                    <div className="text-sm text-brand-navy font-medium">{sub.userDetails?.email}</div>
                                    <div className="text-xs text-gray-400">{sub.userDetails?.phone}</div>
                                </TableCell>
                                <TableCell>
                                    {sub.score !== undefined ? (
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${(sub.score / (sub.totalPoints || 1)) >= 0.8 ? 'bg-green-50 text-green-700 border border-green-100' :
                                            (sub.score / (sub.totalPoints || 1)) >= 0.5 ? 'bg-yellow-50 text-yellow-700 border border-yellow-100' :
                                                'bg-red-50 text-brand-red border border-red-100'
                                            }`}>
                                            {sub.score} / {sub.totalPoints}
                                        </span>
                                    ) : (
                                        <span className="text-gray-400 italic text-xs">Processing</span>
                                    )}
                                </TableCell>
                                <TableCell title={sub.timestamp} className="text-sm text-gray-500 hidden md:table-cell">
                                    {sub.timestamp ? formatDistance(new Date(sub.timestamp), new Date(), { addSuffix: true }) : '-'}
                                </TableCell>
                                <TableCell className="text-right">
                                    <Link href={`/admin/submissions/${sub.id}`}>
                                        <Button size="sm" variant="ghost" className="text-brand-navy hover:bg-white border border-transparent hover:border-gray-200 shadow-sm gap-2 rounded-xl">
                                            View Details <ArrowRight className="w-4 h-4" />
                                        </Button>
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))}
                        {submissions.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} className="h-32 text-center text-gray-500">
                                    No submissions found for this event.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-end gap-2">
                {searchParams.get('after') && (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handlePrevPage}
                        className="rounded-xl border-gray-200 text-brand-navy gap-1"
                    >
                        <ChevronLeft className="w-4 h-4" /> Back to Top
                    </Button>
                )}
                {hasMore && (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleNextPage}
                        className="rounded-xl border-gray-200 text-brand-navy gap-1"
                    >
                        Load More <ChevronRight className="w-4 h-4" />
                    </Button>
                )}
            </div>
        </div>
    );
}
