import type { AnalysisResponse } from "../types/schema";

export const MOCK_ANALYSIS_RESPONSE: AnalysisResponse = {
    mode: 'LLM_HYBRID',
    timestamp: new Date().toISOString(),
    matches: [
        {
            id: '101',
            league: 'Premier League',
            homeTeam: 'Man City',
            awayTeam: 'Liverpool',
            primaryPick: {
                market: '1X2',
                selection: 'Home Win',
                confidence: 78,
                riskLevel: 'MEDIUM'
            },
            secondaryPicks: [
                {
                    market: 'Total Goals',
                    selection: 'Over 2.5 Goals',
                    confidence: 65,
                    riskLevel: 'LOW'
                }
            ]
        },
        {
            id: '102',
            league: 'La Liga',
            homeTeam: 'Real Madrid',
            awayTeam: 'Barcelona',
            primaryPick: {
                market: 'BTTS',
                selection: 'Yes',
                confidence: 62,
                riskLevel: 'HIGH'
            },
            secondaryPicks: [
                {
                    market: 'Total Goals',
                    selection: 'Over 3.5 Goals',
                    confidence: 55,
                    riskLevel: 'HIGH'
                }
            ]
        },
        {
            id: '103',
            league: 'Serie A',
            homeTeam: 'Juventus',
            awayTeam: 'AC Milan',
            primaryPick: {
                market: 'Double Chance',
                selection: '1X',
                confidence: 88,
                riskLevel: 'LOW'
            },
            secondaryPicks: [
                {
                    market: 'Total Goals',
                    selection: 'Under 2.5 Goals',
                    confidence: 58,
                    riskLevel: 'MEDIUM'
                }
            ]
        }
    ],
    tickets: {
        safe: [
            { matchId: '103', market: 'Double Chance', selection: '1X' },
            { matchId: '101', market: '1X2', selection: 'Home Win' }
        ],
        balanced: [
            { matchId: '101', market: '1X2', selection: 'Home Win' },
            { matchId: '102', market: 'BTTS', selection: 'Yes' }
        ],
        risky: [
            { matchId: '102', market: 'BTTS', selection: 'Yes' },
            { matchId: '102', market: 'Total Goals', selection: 'Over 3.5 Goals' }
        ]
    }
};
