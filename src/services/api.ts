import type { AnalysisResponse } from "../types/schema";
import { VALID_RISK_LEVELS, VALID_MODES } from "../types/schema";
import { MOCK_ANALYSIS_RESPONSE } from "./mockData";

// In a real app, this might come from env vars
const SCAN_ENDPOINT = '/api/analysis/scan';
const DEEP_ENDPOINT = '/api/analysis/deep';

const validateResponse = (data: any) => {
    if (!data) return console.warn("[Schema] Response is empty");

    if (!VALID_MODES.includes(data.mode)) {
        console.warn(`[Schema] Unknown AnalysisMode: ${data.mode}`);
    }

    if (!data.matches || !Array.isArray(data.matches)) {
        console.warn("[Schema] 'matches' array is missing or invalid");
    } else {
        data.matches.forEach((match: any) => {
            if (!match.primaryPick) console.warn(`[Schema] Match ${match.id} missing primaryPick`);
            else {
                const p = match.primaryPick;
                if (p.confidence < 40 || p.confidence > 80) {
                    console.warn(`[Schema] Match ${match.id} confidence ${p.confidence}% outside valid range (40-80)`);
                }
                if (!VALID_RISK_LEVELS.includes(p.riskLevel)) {
                    console.warn(`[Schema] Match ${match.id} unknown RiskLevel: ${p.riskLevel}`);
                }
            }
        });
    }
};

export class ApiError extends Error {
    public status: number;

    constructor(status: number, message: string) {
        super(message);
        this.status = status;
    }
}

export const fetchAnalysis = async (): Promise<AnalysisResponse> => {
    try {
        // Step 1: Trigger Stage 1 Scan
        console.log("Initiating Stage 1 Scan...");
        const scanResponse = await fetch(SCAN_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({})
        });

        if (!scanResponse.ok) {
             console.warn(`Stage 1 Scan might have failed: ${scanResponse.status}. Attempting Stage 2...`);
        }

        // Step 2: Request Deep Analysis
        console.log("Requesting Stage 2 Deep Analysis...");
        const response = await fetch(DEEP_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({}) // Empty body or payload as required, assuming init trigger
        });

        if (!response.ok) {
            // Check if 404 (likely dev environment without proxy)
            if (response.status === 404) {
                 console.warn("API Endpoint not found. Falling back to MOCK DATA for verification.");
                 return new Promise((resolve) => {
                     setTimeout(() => resolve(MOCK_ANALYSIS_RESPONSE), 800); // Simulate network delay
                 });
            }

            // Log detailed error from backend if available
            try {
                const errorBody = await response.text();
                console.error('API Error Details:', { status: response.status, body: errorBody });
            } catch (e) {
                console.error('API Error (No Body):', response.status);
            }

            throw new ApiError(response.status, `Analysis failed: ${response.statusText}`);
        }

        const data = await response.json();
        
        // Development-only schema validation
        if (import.meta.env.DEV) {
            validateResponse(data);
        }

        return data as AnalysisResponse;
    } catch (error) {
        // Fallback for network errors (e.g. server down) to allow UI review
        console.warn("Network error or API missing. Falling back to MOCK DATA.");
        return new Promise((resolve) => {
             setTimeout(() => resolve(MOCK_ANALYSIS_RESPONSE), 800);
        });
    }
};
