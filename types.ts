export enum HeatwaveLevel {
  Low = "Low",
  Moderate = "Moderate",
  Medium = "Medium",
  High = "High",
  Extreme = "Extreme"
}

export enum EmergencyCallVolume {
  Low = "Low",
  Medium = "Medium",
  High = "High",
  VeryHigh = "Very High"
}

export enum GridStatus {
  Stable = "Stable",
  Warning = "Warning",
  Critical = "Critical",
  Failure = "Failure"
}

export interface WeatherData {
  temperature_celsius: number;
  humidity_percent: number;
  heatwave_level: HeatwaveLevel;
}

export interface PowerData {
  base_load_mw: number;
  current_load_mw: number;
  overload_threshold_mw: number;
}

export interface SocialData {
  complaint_intensity: number; // 0 to 1
  emergency_calls: EmergencyCallVolume;
}

export interface LocationContext {
  state: string;
  city: string;
  zone: string;
  areas: string[];
}

// Main Input Schema
export interface GridSystemInput {
  weather: WeatherData;
  power_demand: PowerData;
  infrastructure_news: string[];
  social_stress: SocialData;
  locationContext?: LocationContext;
}

// Main Output Schema (from Gemini)
export interface RiskAnalysisResult {
  risk_percent: number;
  time_window: string;
  status: GridStatus;
  primary_cause: string;
  causal_chain: string[];
  alternate_causes: string[];
  recommended_actions: string[];
}

export interface HistoricalScenario {
  id: string;
  name: string;
  timeline: {
    label: string; // e.g., T-120h
    description: string;
    data: GridSystemInput;
    expected_output?: RiskAnalysisResult; // Pre-calculated result for deterministic replay
  }[];
}