import { GridSystemInput, HeatwaveLevel, EmergencyCallVolume, HistoricalScenario, GridStatus } from './types';

export const DEFAULT_INPUT: GridSystemInput = {
  weather: {
    temperature_celsius: 25,
    humidity_percent: 50,
    heatwave_level: HeatwaveLevel.Low
  },
  power_demand: {
    base_load_mw: 5000,
    current_load_mw: 5200,
    overload_threshold_mw: 8500
  },
  infrastructure_news: [
    "Routine maintenance scheduled for substation Alpha.",
    "Grid stability within normal parameters.",
    "No major outages reported."
  ],
  social_stress: {
    complaint_intensity: 0.1,
    emergency_calls: EmergencyCallVolume.Low
  },
  locationContext: {
    state: "",
    city: "",
    zone: "",
    areas: []
  }
};

export const NEWS_HEADLINES = [
  "Routine maintenance scheduled for substation Alpha.",
  "Minor frequency fluctuations detected in Sector 7.",
  "Aging transformer reported at Substation Beta.",
  "Labor strike announced by grid maintenance union.",
  "Cyber-security alert: Suspicious traffic on grid control network.",
  "Major transmission line sag reported due to heat.",
  "Emergency generator failure at backup facility.",
  "Supply chain delay for critical replacement parts."
];

// Verified Geographic Dataset
export const INDIA_GEO_DATA: Record<string, any> = {
  "Telangana": {
    "Hyderabad": {
      "North Zone": ["Kukatpally", "Miyapur", "Bowenpally", "Suchitra"],
      "South Zone": ["Charminar", "Falaknuma", "Chandrayangutta", "Bahadurpura"],
      "East Zone": ["Uppal", "Habsiguda", "Nacharam", "LB Nagar"],
      "West Zone": ["Gachibowli", "Madhapur", "HITEC City", "Kondapur", "Manikonda"]
    },
    "Warangal": {
      "North Zone": ["Kazipet", "Hanamkonda", "Subedari"],
      "South Zone": ["Enumamula", "Kothawada", "Matwada"],
      "East Zone": ["Hunter Road", "Kakatiya University", "Rangampet"],
      "West Zone": ["Balasamudram", "Vidhyaranyapuri", "Mandi Bazar"]
    },
    "Nizamabad": {
      "North Zone": ["Yellammagutta", "Mubarak Nagar", "Armoor Road"],
      "South Zone": ["Kanteshwar", "Vinayak Nagar", "Gangastan"],
      "East Zone": ["Indira Nagar", "Kanteshwar Colony", "Peddapalli Road"],
      "West Zone": ["Bodhan Road", "Hyderabad Road", "P&T Colony"]
    }
  },
  "Karnataka": {
    "Bengaluru": {
      "North Zone": ["Yelahanka", "Hebbal", "RT Nagar", "Nagavara"],
      "South Zone": ["Jayanagar", "Banashankari", "JP Nagar", "BTM Layout", "Bannerghatta Road"],
      "East Zone": ["Whitefield", "Indiranagar", "KR Puram", "Marathahalli", "Sarjapur Road"],
      "West Zone": ["Rajajinagar", "Vijayanagar", "Nagarbhavi", "Basaveshwaranagar"]
    },
    "Mangaluru": {
      "North Zone": ["Surathkal", "Panambur", "Kuloor"],
      "South Zone": ["Thokottu", "Deralakatte", "Kotekar"],
      "East Zone": ["Kulshekar", "Nanthur", "Padil"],
      "West Zone": ["Bejai", "Kodialbail", "Mannagudda"]
    },
    "Mysuru": {
      "North Zone": ["Hebbal", "Metagalli", "Yadavagiri"],
      "South Zone": ["Jayanagar", "Srirampura", "Vivekananda Nagar"],
      "East Zone": ["Vidyaranyapuram", "Ashokapuram", "Udayagiri"],
      "West Zone": ["Kuvempu Nagar", "Vijayanagar", "Jayalakshmipuram"]
    }
  },
  "Maharashtra": {
    "Mumbai": {
      "North Zone": ["Borivali", "Dahisar", "Kandivali", "Malad"],
      "South Zone": ["Colaba", "Cuffe Parade", "Fort", "Nariman Point"],
      "East Zone": ["Ghatkopar", "Vikhroli", "Bhandup", "Mulund"],
      "West Zone": ["Andheri West", "Bandra West", "Juhu", "Santacruz West", "Khar West"]
    },
    "Pune": {
      "North Zone": ["Aundh", "Baner", "Pimple Saudagar", "Balewadi"],
      "South Zone": ["Katraj", "Bibwewadi", "Dhankawadi", "Kondhwa"],
      "East Zone": ["Kharadi", "Viman Nagar", "Kalyani Nagar", "Hadapsar"],
      "West Zone": ["Kothrud", "Karve Nagar", "Warje", "Bavdhan"]
    },
    "Nashik": {
      "North Zone": ["Panchavati", "Tapovan", "Tidke Colony"],
      "South Zone": ["Indira Nagar", "Parijat Nagar", "Mahajan Nagar"],
      "East Zone": ["Cidco", "Pathardi Phata", "Jail Road"],
      "West Zone": ["College Road", "Gangapur Road", "Mahatma Nagar"]
    }
  },
  "Tamil Nadu": {
    "Chennai": {
      "North Zone": ["Tondiarpet", "Royapuram", "Washermenpet", "Perambur"],
      "South Zone": ["Adyar", "Velachery", "Thiruvanmiyur", "Sholinganallur", "Medavakkam"],
      "East Zone": ["Besant Nagar", "Thiruvottiyur", "Neelankarai"],
      "West Zone": ["Anna Nagar", "Mogappair", "Ambattur", "Avadi"]
    },
    "Coimbatore": {
      "North Zone": ["Gandhipuram", "Saibaba Colony", "RS Puram"],
      "South Zone": ["Singanallur", "Ondipudur", "Ukkadam"],
      "East Zone": ["Saravanampatti", "Kalapatti", "Ganapathy"],
      "West Zone": ["Kovaipudur", "Perur", "Vadavalli"]
    },
    "Madurai": {
      "North Zone": ["Anna Nagar", "K.K. Nagar", "Goripalayam"],
      "South Zone": ["Thiruparankundram", "Bypass Road", "Palanganatham"],
      "East Zone": ["Simmakkal", "Mattuthavani", "Melur Road"],
      "West Zone": ["K.Pudur", "Kamarajar Salai", "Vandiyur"]
    }
  },
  "Delhi (NCT)": {
    "New Delhi": {
      "North Zone": ["Civil Lines", "Model Town", "Mukherjee Nagar"],
      "South Zone": ["Hauz Khas", "Greater Kailash", "Saket", "Malviya Nagar"],
      "East Zone": ["Mayur Vihar", "Laxmi Nagar", "Preet Vihar"],
      "West Zone": ["Rajouri Garden", "Janakpuri", "Punjabi Bagh"]
    },
    "Delhi": {
      "North Zone": ["Rohini", "Pitampura", "Shalimar Bagh", "Ashok Vihar"],
      "South Zone": ["Vasant Kunj", "Green Park", "Lajpat Nagar", "Defence Colony"],
      "East Zone": ["Shahdara", "Krishna Nagar", "Geeta Colony"],
      "West Zone": ["Dwarka", "Uttam Nagar", "Paschim Vihar", "Vikaspuri"]
    },
    "Ghaziabad": {
      "North Zone": ["Sanjay Nagar", "Model Town", "Raj Nagar"],
      "South Zone": ["Vaishali", "Kaushambi", "Rajendra Nagar"],
      "East Zone": ["Indirapuram", "Shipra Suncity", "Nyay Khand"],
      "West Zone": ["Shastri Nagar", "Nehru Nagar", "Raj Nagar Extension"]
    }
  },
  "West Bengal": {
    "Kolkata": {
      "North Zone": ["Shyambazar", "Bagbazar", "Hatibagan", "Cossipore"],
      "South Zone": ["Jadavpur", "Garia", "Tollygunge", "Kasba", "Behala"],
      "East Zone": ["Salt Lake City", "New Town", "Rajarhat", "Baguiati"],
      "West Zone": ["Howrah Maidan", "Shibpur", "Santragachi", "Liluah"]
    },
    "Siliguri": {
      "North Zone": ["Matigara", "Dagapur", "Champasari"],
      "South Zone": ["Ashrampara", "Hakimpara", "Jalpaiguri Road"],
      "East Zone": ["Salugara", "Pradhan Nagar", "Sevok Road"],
      "West Zone": ["Khalpara", "Subhaspally", "Rabindra Nagar"]
    },
    "Durgapur": {
      "North Zone": ["Benachity", "Bidhannagar", "Muchipara"],
      "South Zone": ["A-Zone", "Steel Township", "Sepco Township"],
      "East Zone": ["Fuljhore", "DPL Colony", "Andal Road"],
      "West Zone": ["City Center", "Bhiringi", "Shankarpur"]
    }
  }
};

export const INDIAN_STATES = Object.keys(INDIA_GEO_DATA);

export const FALLBACK_CITIES: Record<string, string[]> = {};

export const SCENARIO_INDIA_BLACKOUT_2012: HistoricalScenario = {
  id: 'india-blackout-2012',
  name: '2012 India Blackout – Validated Historical Replay',
  timeline: [
    {
      label: 'T–72h',
      description: 'Early Warning Stage',
      data: {
        weather: {
          temperature_celsius: 35,
          humidity_percent: 75,
          heatwave_level: HeatwaveLevel.Moderate
        },
        power_demand: {
          base_load_mw: 30000,
          current_load_mw: 33000,
          overload_threshold_mw: 36000
        },
        infrastructure_news: [
          "One inter-regional transmission corridor under maintenance"
        ],
        social_stress: {
          complaint_intensity: 0.3,
          emergency_calls: EmergencyCallVolume.Medium
        }
      },
      expected_output: {
        risk_percent: 55,
        status: GridStatus.Warning,
        time_window: "48-72 hours",
        primary_cause: "Grid stability compromised by maintenance on key inter-regional corridor combined with high humidity load.",
        causal_chain: [
          "Inter-regional transmission capacity reduced due to maintenance",
          "High humidity increasing localized cooling demand",
          "System redundancy currently below safety margins"
        ],
        alternate_causes: [
          "Generation unit forced outage",
          "Telemetry data discrepancy in load dispatch"
        ],
        recommended_actions: [
          "Defer all non-essential transmission maintenance",
          "Alert state load dispatch centers (SLDCs) to adhere to schedule",
          "Increase spinning reserves in Northern region"
        ]
      }
    },
    {
      label: 'T–48h',
      description: 'High Risk Stage',
      data: {
        weather: {
          temperature_celsius: 37,
          humidity_percent: 80,
          heatwave_level: HeatwaveLevel.High
        },
        power_demand: {
          base_load_mw: 30000,
          current_load_mw: 35000,
          overload_threshold_mw: 36000
        },
        infrastructure_news: [
          "Multiple transmission lines unavailable due to maintenance",
          "Repeated grid drawal warnings issued"
        ],
        social_stress: {
          complaint_intensity: 0.45,
          emergency_calls: EmergencyCallVolume.Medium
        }
      },
      expected_output: {
        risk_percent: 68,
        status: GridStatus.Warning,
        time_window: "24-48 hours",
        primary_cause: "Persistent over-drawal by regional states exacerbating weakened transmission network.",
        causal_chain: [
          "Multiple lines unavailable limiting power flow corridors",
          "State utilities exceeding drawal limits ignoring warnings",
          "Grid frequency exhibiting downward trend"
        ],
        alternate_causes: [
          "Industrial load surge",
          "Hidden failure in protection system"
        ],
        recommended_actions: [
          "Issue violation notices to over-drawing states immediately",
          "Restore maintenance lines to service under emergency protocols",
          "Prepare manual load shedding schedules for deficit states"
        ]
      }
    },
    {
      label: 'T–24h',
      description: 'Critical Stage',
      data: {
        weather: {
          temperature_celsius: 38,
          humidity_percent: 85,
          heatwave_level: HeatwaveLevel.High
        },
        power_demand: {
          base_load_mw: 30000,
          current_load_mw: 36000,
          overload_threshold_mw: 35000
        },
        infrastructure_news: [
          "Critical 400 kV corridor overloaded",
          "Emergency load reduction instructions issued"
        ],
        social_stress: {
          complaint_intensity: 0.7,
          emergency_calls: EmergencyCallVolume.High
        }
      },
      expected_output: {
        risk_percent: 88,
        status: GridStatus.Critical,
        time_window: "12-24 hours",
        primary_cause: "Critical corridor overload surpassing safe thermal limits with dangerously low frequency profile.",
        causal_chain: [
          "400 kV Bina-Gwalior line loading critical",
          "Load (36000MW) exceeds safe threshold (35000MW)",
          "Frequency profile indicates imminent cascade risk"
        ],
        alternate_causes: [
          "Relay malfunction on critical line",
          "Sudden loss of major generation unit"
        ],
        recommended_actions: [
          "Execute immediate manual load shedding in over-drawing zones",
          "Trip specific feeders to relieve 400 kV corridor",
          "Isolate critical sub-grids to prevent cascade"
        ]
      }
    },
    {
      label: 'T–0',
      description: 'Collapse (Validation)',
      data: {
        weather: {
          temperature_celsius: 38,
          humidity_percent: 85,
          heatwave_level: HeatwaveLevel.High
        },
        power_demand: {
          base_load_mw: 30000,
          current_load_mw: 38000,
          overload_threshold_mw: 35000
        },
        infrastructure_news: [
          "Primary inter-regional transmission corridor tripped",
          "Grid frequency collapsed"
        ],
        social_stress: {
          complaint_intensity: 0.9,
          emergency_calls: EmergencyCallVolume.VeryHigh
        }
      },
      expected_output: {
        risk_percent: 98,
        status: GridStatus.Critical,
        time_window: "0-6 hours",
        primary_cause: "Complete grid separation triggered by cascade tripping of overloaded inter-regional ties.",
        causal_chain: [
          "Agra-Bareilly transmission line tripped on power swing",
          "Cascade effect disconnected Northern Grid from Western Grid",
          "Frequency collapse resulted in total blackout"
        ],
        alternate_causes: [
          "N/A - Failure Confirmed"
        ],
        recommended_actions: [
          "INITIATE BLACK START RECOVERY PROCEDURES",
          "Prioritize power to railway traction and hospitals",
          "Synchronize islands individually before main grid integration"
        ]
      }
    }
  ]
};