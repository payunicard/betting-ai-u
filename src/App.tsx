import { useEffect, useState } from 'react';
import { fetchAnalysis } from './services/api';
import type { AnalysisResponse } from './types/schema';
import { MatchCard } from './components/MatchCard';
import { TicketSection } from './components/TicketSection';

const NavLink = ({ icon, label, active }: { icon: string; label: string; active?: boolean }) => {
    const colorClass = active ? "text-primary" : "text-slate-400";
    const fillClass = active ? "fill-current" : ""; // Material symbols fill variation if needed, usually font-variation-settings
    
    return (
        <button className={`flex flex-col items-center gap-1 ${colorClass}`}>
            <span className={`material-symbols-outlined ${fillClass}`}>{icon}</span>
            <span className="text-[10px] font-medium">{label}</span>
        </button>
    );
};

const BottomNav = () => {
    return (
        <div className="fixed bottom-0 w-full bg-white/90 dark:bg-[#101622]/90 backdrop-blur-lg border-t border-gray-200 dark:border-white/5 h-16 px-6 flex items-center justify-between z-50">
            <NavLink icon="home" label="Home" />
            <NavLink icon="analytics" label="Analysis" active />
            <NavLink icon="confirmation_number" label="Tickets" />
            <NavLink icon="person" label="Profile" />
        </div>
    );
};

function App() {
  const [data, setData] = useState<AnalysisResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const result = await fetchAnalysis();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
        <div className="flex h-screen items-center justify-center bg-background-light dark:bg-background-dark text-slate-500">
            <div className="flex flex-col items-center gap-4">
                <span className="material-symbols-outlined animate-spin text-4xl text-primary">progress_activity</span>
                <span className="text-sm font-medium animate-pulse">Running Deep Analysis...</span>
            </div>
        </div>
    );
  }

  if (error) {
    return (
        <div className="flex h-screen items-center justify-center bg-background-light dark:bg-background-dark text-rose-500">
             <div className="flex flex-col items-center gap-2 p-6 text-center">
                <span className="material-symbols-outlined text-4xl">error</span>
                <p className="font-bold">Analysis Failed</p>
                <p className="text-sm opacity-80">{error}</p>
                <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-slate-200 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300 text-sm font-bold">Retry</button>
            </div>
        </div>
    );
  }

  if (!data) return null;

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen font-display text-slate-900 dark:text-white overflow-x-hidden selection:bg-primary selection:text-white antialiased">
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/10 px-4 py-3 flex items-center justify-between">
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Betting Analysis</h1>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${data.mode === 'LLM_HYBRID' ? 'border-primary/30 bg-primary/10' : 'border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800'}`}>
                {data.mode === 'LLM_HYBRID' ? (
                     <>
                        <span className="material-symbols-outlined text-primary text-[16px] leading-none">smart_toy</span>
                        <span className="text-primary text-xs font-bold tracking-wide uppercase">LLM Hybrid</span>
                     </>
                ) : (
                    <>
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Deterministic</span>
                    </>
                )}
            </div>
      </header>

      <main className="flex flex-col w-full pb-20 max-w-3xl mx-auto">
        <section className="p-4 space-y-6">
            <div className="flex items-center justify-between pb-1">
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">Live Insights</h2>
                <button className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-primary flex items-center gap-1 transition-colors">
                    Filters <span className="material-symbols-outlined text-[16px]">filter_list</span>
                </button>
            </div>
            
            <div className="space-y-6">
                {data.matches.map((match, index) => (
                    <MatchCard key={`${match.id}-${index}`} match={match} />
                ))}
            </div>
        </section>

        <TicketSection tickets={data.tickets} matches={data.matches} />
      </main>

      <BottomNav />
    </div>
  );
}

export default App;
