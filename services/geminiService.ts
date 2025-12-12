import { GoogleGenAI, Type, Schema } from "@google/genai";
import { GridSystemInput, RiskAnalysisResult, GridStatus } from "../types";

// This service mimics the requested Python Backend logic
// It takes structured input, sends it to Gemini, and returns structured JSON.

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    risk_percent: { type: Type.NUMBER, description: "Probability of grid failure 0-100" },
    time_window: { type: Type.STRING, description: "Estimated time to failure window (e.g., '24-48 hours')" },
    status: { type: Type.STRING, enum: ["Stable", "Warning", "Critical"] },
    primary_cause: { type: Type.STRING, description: "Single clear sentence explaining the main driver of risk" },
    causal_chain: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Exactly 3 short steps explaining the chain of events leading to the current risk state"
    },
    alternate_causes: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "2 competing hypotheses for the observed signals"
    },
    recommended_actions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3 imperative, command-style actions to mitigate risk"
    }
  },
  required: ["risk_percent", "time_window", "status", "primary_cause", "causal_chain", "alternate_causes", "recommended_actions"]
};

export const analyzeGridRisk = async (input: GridSystemInput): Promise<RiskAnalysisResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemPrompt = `
    You are the Urban Power Grid Early-Warning System (UPGEWS).
    Your task is to analyze weak public signals to predict power grid failure probability.

    INPUT DATA:
    ${JSON.stringify(input, null, 2)}

    RULES:
    1. Analyze the correlation between weather stress, power load proximity to threshold, infrastructure news, and social stress.
    2. Convert this into a probabilistic risk score (0-100).
    3. STATUS LOGIC: <35% = Stable, 35-65% = Warning, >65% = Critical.
    4. Be realistic. If load is near threshold and temp is high, risk is high. If load is low, risk is low regardless of minor news.
    5. Avoid fear-mongering. Be precise and technical.
    6. Provide a causal chain of 3 steps explaining *why* the risk is at this level.
    7. Provide 2 alternate hypotheses (e.g., "Sensor error" or "Localized vs Systemic").
    8. Provide 3 specific preventive actions.

    Return ONLY valid JSON matching the schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: systemPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.2, // Low temperature for consistent, analytical reasoning
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as RiskAnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback/Error state if API fails
    return {
      risk_percent: 0,
      time_window: "N/A",
      status: GridStatus.Stable,
      primary_cause: "Analysis Service Unavailable",
      causal_chain: ["Check network connection", "Verify API Key", "System standby"],
      alternate_causes: ["API Outage", "Local Client Error"],
      recommended_actions: ["Retry analysis", "Check logs", "Switch to manual mode"]
    };
  }
};