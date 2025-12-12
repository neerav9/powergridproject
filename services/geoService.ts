import { FALLBACK_CITIES } from '../constants';

export const fetchCitiesByState = async (state: string): Promise<string[]> => {
  try {
    const response = await fetch('https://countriesnow.space/api/v0.1/countries/state/cities', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        country: "India",
        state: state
      })
    });

    const data = await response.json();
    
    if (data.error || !data.data || data.data.length === 0) {
      return FALLBACK_CITIES[state] || [];
    }

    return data.data;
  } catch (error) {
    console.warn(`Failed to fetch cities for ${state}, using fallback if available.`);
    return FALLBACK_CITIES[state] || [];
  }
};

export const fetchAreasForCity = async (city: string): Promise<string[]> => {
  try {
    // Using Overpass API (OpenStreetMap) to find suburbs/neighbourhoods
    const query = `
      [out:json][timeout:10];
      area["name"="${city}"]->.searchArea;
      (
        node["place"~"suburb|neighbourhood|quarter"](area.searchArea);
        way["place"~"suburb|neighbourhood|quarter"](area.searchArea);
        relation["place"~"suburb|neighbourhood|quarter"](area.searchArea);
      );
      out tags 30;
    `;
    
    const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;
    const response = await fetch(url);
    const data = await response.json();

    if (!data.elements || data.elements.length === 0) {
      return [];
    }

    // Extract unique names and sort
    const names = new Set<string>();
    data.elements.forEach((el: any) => {
      if (el.tags && el.tags.name) {
        names.add(el.tags.name);
      }
    });

    return Array.from(names).sort();

  } catch (error) {
    console.warn(`Failed to fetch areas for ${city}:`, error);
    return [];
  }
};

export const generateZonesForCity = (city: string, realAreas: string[] = []): Record<string, string[]> => {
  // If we have real data, distribute it algorithmically
  if (realAreas.length > 0) {
    const zones: Record<string, string[]> = {
      "North Zone": [],
      "South Zone": [],
      "East Zone": [],
      "West Zone": [],
      "Central Zone": []
    };
    
    const zoneKeys = Object.keys(zones);
    
    // Distribute areas round-robin or chunked
    // Here we do chunked distribution as requested (approx 5-6 per zone)
    const chunkSize = Math.ceil(realAreas.length / 5);
    
    realAreas.forEach((area, index) => {
      const zoneIndex = Math.floor(index / chunkSize);
      const targetZone = zoneKeys[Math.min(zoneIndex, 4)]; // Cap at 4 (Central)
      zones[targetZone].push(area);
    });

    return zones;
  }

  // Fallback to generated names if API fails
  return {
    "North Zone": [
      `${city} Sector 1`,
      `${city} Industrial Estate`,
      `${city} North Extension`
    ],
    "South Zone": [
      `${city} Tech Park`,
      `${city} South Colony`,
      `${city} Green Valley`
    ],
    "East Zone": [
      `${city} Market Yard`,
      `${city} East Hub`,
      `${city} Bypass Road`
    ],
    "West Zone": [
      `${city} Financial District`,
      `${city} West Block`,
      `${city} University Area`
    ],
    "Central Zone": [
      `${city} Main`,
      `${city} Secretariat`,
      `${city} Central Market`
    ]
  };
};