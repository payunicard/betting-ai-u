export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';
export const VALID_RISK_LEVELS = ['LOW', 'MEDIUM', 'HIGH'] as const;

export type AnalysisMode = 'DETERMINISTIC' | 'LLM_HYBRID';
export const VALID_MODES = ['DETERMINISTIC', 'LLM_HYBRID'] as const;

export interface Pick {
  market: string;
  selection: string;
  confidence: number;
  riskLevel: RiskLevel;
}

export interface TicketPick {
  matchId: string;
  market: string;
  selection: string;
}

export interface MatchAnalysis {
    id: string;
    league: string;
    homeTeam: string;
    awayTeam: string;
    primaryPick: Pick;
    secondaryPicks: Pick[];
    analysisSummary?: {
        reasonCodes?: string[];
    };
}

export interface Ticket {
    picks: TicketPick[];
    totalOdds?: number; // Optional, assumed useful
}

export interface AnalysisResponse {
    mode: AnalysisMode;
    timestamp: string;
    matches: MatchAnalysis[];
    tickets: {
        safe: TicketPick[];
        balanced: TicketPick[];
        risky: TicketPick[];
    };
}
