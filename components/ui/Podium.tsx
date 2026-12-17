'use client';

import { motion } from 'framer-motion';
import { Trophy, Medal } from 'lucide-react';

import type { PublicWinner } from '@/lib/types';

export default function Podium({ winners }: { winners: PublicWinner[] }) {
    const gold = winners.find(w => w.rank === 1);
    const silver = winners.find(w => w.rank === 2);
    const bronze = winners.find(w => w.rank === 3);

    return (
        <div className="flex items-end justify-center gap-2 md:gap-4 min-h-[250px] md:min-h-[400px] w-full max-w-4xl mx-auto p-4 md:p-8 mt-6">
            {/* Silver - 2nd Place */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col items-center w-1/3"
            >
                {silver && (
                    <div className="flex flex-col items-center w-full">
                        <div className="mb-2 md:mb-4 text-center">
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-rose rounded-full flex items-center justify-center mb-1 md:mb-2 mx-auto border-2 md:border-4 border-white">
                                <span className="font-display text-base md:text-xl text-crimson">{silver.userDetails.name.charAt(0)}</span>
                            </div>
                            <h3 className="font-semibold text-ink line-clamp-1 text-xs md:text-base">{silver.userDetails.name}</h3>
                            <p className="text-xs text-ink-soft">{silver.score}/{silver.totalPoints}</p>
                        </div>
                        <div className="w-full h-24 md:h-48 bg-rose rounded-t-3xl flex items-end justify-center pb-2 md:pb-4 relative">
                            <span className="font-display text-2xl md:text-4xl text-crimson">2</span>
                            <Medal className="absolute top-2 md:top-4 w-5 h-5 md:w-8 md:h-8 text-crimson" />
                        </div>
                    </div>
                )}
            </motion.div>

            {/* Gold - 1st Place */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center w-1/3 z-10"
            >
                {gold && (
                    <div className="flex flex-col items-center w-full">
                        <div className="mb-2 md:mb-4 text-center">
                            <div className="w-14 h-14 md:w-20 md:h-20 bg-crimson rounded-full flex items-center justify-center mb-1 md:mb-2 mx-auto border-2 md:border-4 border-white relative">
                                <Trophy className="w-5 h-5 md:w-8 md:h-8 text-flame absolute -top-3 -right-1 md:-top-4 md:-right-2 transform rotate-12" />
                                <span className="font-display text-lg md:text-2xl text-white">{gold.userDetails.name.charAt(0)}</span>
                            </div>
                            <h3 className="font-semibold text-ink text-sm md:text-lg line-clamp-1">{gold.userDetails.name}</h3>
                            <p className="text-xs md:text-sm text-ink-soft">{gold.score}/{gold.totalPoints}</p>
                        </div>
                        <div className="w-full h-32 md:h-64 bg-oxblood rounded-t-3xl flex items-end justify-center pb-2 md:pb-4 relative">
                            <span className="font-display text-3xl md:text-5xl text-white">1</span>
                        </div>
                    </div>
                )}
            </motion.div>

            {/* Bronze - 3rd Place */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col items-center w-1/3"
            >
                {bronze && (
                    <div className="flex flex-col items-center w-full">
                        <div className="mb-2 md:mb-4 text-center">
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-blush rounded-full flex items-center justify-center mb-1 md:mb-2 mx-auto border-2 md:border-4 border-white ring-1 ring-line">
                                <span className="font-display text-base md:text-xl text-crimson">{bronze.userDetails.name.charAt(0)}</span>
                            </div>
                            <h3 className="font-semibold text-ink line-clamp-1 text-xs md:text-base">{bronze.userDetails.name}</h3>
                            <p className="text-xs text-ink-soft">{bronze.score}/{bronze.totalPoints}</p>
                        </div>
                        <div className="w-full h-16 md:h-32 bg-blush ring-1 ring-inset ring-line rounded-t-3xl flex items-end justify-center pb-2 md:pb-4 relative">
                            <span className="font-display text-2xl md:text-4xl text-crimson">3</span>
                            <Medal className="absolute top-2 md:top-4 w-5 h-5 md:w-8 md:h-8 text-crimson" />
                        </div>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
