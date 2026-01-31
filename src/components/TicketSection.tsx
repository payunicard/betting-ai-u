import React, { useState } from 'react';
import type { TicketPick, MatchAnalysis } from '../types/schema';

interface TicketSectionProps {
    tickets: {
        safe: TicketPick[];
        balanced: TicketPick[];
        risky: TicketPick[];
    };
    matches: MatchAnalysis[];
}

type TicketType = 'safe' | 'balanced' | 'risky';

export const TicketSection: React.FC<TicketSectionProps> = ({ tickets, matches }) => {
    const [activeTab, setActiveTab] = useState<TicketType>('safe');

    const getMatchDetails = (id: string) => matches.find(m => m.id === id);

    const renderTicketList = (picks: TicketPick[]) => {
        // Safe check for null/undefined or if picks is NOT an array
        if (!picks || !Array.isArray(picks) || picks.length === 0) {
             return <div className="text-center text-slate-400 py-8 text-sm">No picks available</div>;
        }
        
        return (
            <div className="space-y-2">
                {picks.map((pick, idx) => {
                    const match = getMatchDetails(pick.matchId);
                    const matchName = match ? `${match.homeTeam} vs ${match.awayTeam}` : `Match ${pick.matchId}`;

                    return (
                        <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-[#1e2229] border border-slate-100 dark:border-white/5">
                            <div className="flex flex-col gap-0.5">
                                <span className="text-sm font-medium text-slate-900 dark:text-white">{matchName}</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">
                                    <span className="font-semibold">{pick.market}:</span> {pick.selection}
                                </span>
                            </div>
                            <span className="material-symbols-outlined text-emerald-500 text-xl">check_circle</span>
                        </div>
                    );
                })}
            </div>
        );
    };

    const getTicketDescription = (type: TicketType) => {
        switch (type) {
            case 'safe': return "Lower variance selections focused on consistency.";
            case 'balanced': return "Optimized mix of stability and value.";
            case 'risky': return "Higher volatility combination for maximum potential.";
        }
    };

    return (
        <section className="mt-4 px-4 pb-8 border-t border-gray-200 dark:border-white/5 pt-6 bg-slate-50/50 dark:bg-[#0c1018]">
            <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">receipt_long</span>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">Generated Tickets</h2>
            </div>
            
            <div className="bg-slate-200 dark:bg-[#1a202c] p-1 rounded-lg flex mb-3">
                {(['safe', 'balanced', 'risky'] as const).map(type => (
                    <button
                        key={type}
                        onClick={() => setActiveTab(type)}
                        className={`flex-1 py-2 rounded-md text-sm font-bold transition-colors capitalize ${
                            activeTab === type 
                            ? 'bg-white dark:bg-primary text-slate-900 dark:text-white shadow-sm' 
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        {type}
                    </button>
                ))}
            </div>

            <div className="mb-4 px-1 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="material-symbols-outlined text-[14px]">info</span>
                <span>{getTicketDescription(activeTab)}</span>
            </div>

            {renderTicketList(tickets[activeTab])}

            <button className="w-full mt-4 py-3 rounded-lg border border-dashed border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400 text-sm font-medium hover:bg-slate-100 dark:hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                 Generate New Ticket
            </button>
        </section>
    );
};
