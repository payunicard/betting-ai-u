import React from 'react';
import type { MatchAnalysis, RiskLevel } from '../types/schema';

interface MatchCardProps {
    match: MatchAnalysis;
}

const getRiskStyles = (level: RiskLevel) => {
    switch (level) {
        case 'LOW':
            return "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400";
        case 'MEDIUM':
            return "bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-400";
        case 'HIGH':
            return "bg-rose-500/10 border-rose-500/20 text-rose-700 dark:text-rose-400";
        default:
            return "bg-gray-500/10 border-gray-500/20 text-gray-700 dark:text-gray-400";
    }
};

export const MatchCard: React.FC<MatchCardProps> = ({ match }) => {
    const { primaryPick, secondaryPicks } = match;
    
    // Scale 40 -> 0%, 80 -> 100%
    const clampedConf = Math.max(40, Math.min(80, primaryPick.confidence));
    const barWidth = ((clampedConf - 40) / 40) * 100;

    return (
        <article className="relative flex flex-col bg-white dark:bg-card-dark rounded-xl shadow-sm border border-gray-200 dark:border-card-border overflow-hidden group">
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-slate-400 text-[18px]">sports_soccer</span>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{match.league}</span>
                </div>
            </div>
            
            <div className="p-5 flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
                        {match.homeTeam} <span className="text-slate-400 font-normal text-lg px-1">vs</span> {match.awayTeam}
                    </h3>
                </div>

                <div className="flex flex-col relative rounded-lg overflow-hidden bg-slate-900 dark:bg-primary/10 border border-slate-900 dark:border-primary/20 p-5 shadow-lg">
                    <span className="text-[10px] font-extrabold text-slate-400 dark:text-blue-300/80 uppercase tracking-widest mb-1.5">
                        Primary Pick • {primaryPick.market}
                    </span>
                    <p className="text-white dark:text-blue-50 text-4xl font-black tracking-tighter">
                        {primaryPick.selection}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-6 items-end">
                    <div className="flex flex-col gap-2 w-full">
                        <div className="flex justify-between items-end">
                            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Confidence</span>
                            <span className="text-sm font-bold text-slate-800 dark:text-white font-mono">{primaryPick.confidence}%</span>
                        </div>
                        <div className="relative w-full">
                            <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-700/50 rounded-full overflow-hidden">
                                 <div 
                                    className={`h-full bg-primary transition-all duration-500 rounded-r-full`} 
                                    style={{ width: `${barWidth}%` }}
                                 />
                            </div>
                            <div className="flex justify-between text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-wider">
                                <span>40%</span>
                                <span>60%</span>
                                <span>80%</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2 items-end pb-4">
                        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Risk Profile</span>
                        <span className={`inline-flex items-center px-2.5 py-1 rounded ${getRiskStyles(primaryPick.riskLevel)} text-xs font-bold uppercase tracking-wide`}>
                            {primaryPick.riskLevel}
                        </span>
                    </div>
                </div>

                {match.analysisSummary?.reasonCodes && match.analysisSummary.reasonCodes.length > 0 && (
                     <details className="group/reasons border-t border-gray-100 dark:border-white/5 pt-2">
                        <summary className="flex items-center gap-2 cursor-pointer select-none text-slate-400 hover:text-slate-500 dark:hover:text-slate-300 transition-colors py-2 text-xs font-medium">
                            <span className="material-symbols-outlined text-[16px]">info</span>
                            <span>Why this pick?</span>
                            <span className="material-symbols-outlined text-[14px] chevron transition-transform duration-200">expand_more</span>
                        </summary>
                        <div className="pl-2 pb-2">
                            <ul className="list-disc pl-4 space-y-1 marker:text-slate-400">
                                {match.analysisSummary.reasonCodes.map((code, idx) => (
                                    <li key={idx} className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                                        {code}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </details>
                )}

                {secondaryPicks && secondaryPicks.length > 0 && (
                    <details className="group/details border-t border-gray-100 dark:border-white/5">
                        <summary className="flex items-center justify-between pt-4 pb-2 cursor-pointer select-none focus:outline-none">
                            <div className="flex items-center gap-3">
                                <div className="size-8 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-400">
                                    <span className="material-symbols-outlined text-[18px]">lightbulb</span>
                                </div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Secondary Pick{secondaryPicks.length > 1 ? 's' : ''}</span>
                            </div>
                            <span className="material-symbols-outlined text-slate-400 text-sm chevron transition-transform duration-200">expand_more</span>
                        </summary>
                        <div className="pt-2 pb-4 pl-11">
                            {secondaryPicks.map((pick, idx) => (
                                <div key={idx} className="mb-2 last:mb-0 p-3 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                                    <div className="flex justify-between items-start">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">{pick.market}</span>
                                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{pick.selection}</p>
                                        </div>
                                        <div className="flex flex-col items-end gap-1">
                                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${getRiskStyles(pick.riskLevel)}`}>
                                                {pick.riskLevel}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="mt-1 flex items-center gap-2">
                                         <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                                            Confidence: {pick.confidence}%
                                         </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </details>
                )}
            </div>
        </article>
    );
};
