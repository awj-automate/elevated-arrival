import { AviationStackResponse, AviationStackFlight } from "@/types";

const API_KEY = process.env.AVIATIONSTACK_API_KEY;
const BASE_URL = "https://api.aviationstack.com/v1";

export async function lookupFlight(flightIata: string): Promise<AviationStackFlight | null> {
  if (!API_KEY || API_KEY === "your_key_here") {
    // Return mock data when no API key is configured
    return getMockFlight(flightIata);
  }

  try {
    const url = `${BASE_URL}/flights?access_key=${API_KEY}&flight_iata=${flightIata}`;
    const res = await fetch(url, { next: { revalidate: 120 } });
    const data: AviationStackResponse = await res.json();

    if (data.data && data.data.length > 0) {
      return data.data[0];
    }
    return null;
  } catch (error) {
    console.error("AviationStack API error:", error);
    return null;
  }
}

export async function lookupFlights(flightIatas: string[]): Promise<Map<string, AviationStackFlight>> {
  const results = new Map<string, AviationStackFlight>();

  // AviationStack free tier doesn't support batch — call individually
  for (const iata of flightIatas) {
    const flight = await lookupFlight(iata);
    if (flight) {
      results.set(iata.toUpperCase(), flight);
    }
  }

  return results;
}

// Mock data for development / demo when no API key is set
function getMockFlight(flightIata: string): AviationStackFlight {
  const now = new Date();
  const arrival = new Date(now.getTime() + Math.random() * 4 * 60 * 60 * 1000);
  const statuses = ["scheduled", "active", "landed"];
  const airlines = [
    { name: "American Airlines", iata: "AA" },
    { name: "Delta Air Lines", iata: "DL" },
    { name: "United Airlines", iata: "UA" },
    { name: "Southwest Airlines", iata: "WN" },
  ];
  const origins = ["LAX", "JFK", "ORD", "ATL", "MIA", "DFW", "SFO", "SEA"];

  const airlineCode = flightIata.substring(0, 2).toUpperCase();
  const airline = airlines.find(a => a.iata === airlineCode) || airlines[Math.floor(Math.random() * airlines.length)];
  const origin = origins[Math.floor(Math.random() * origins.length)];

  return {
    flight_date: now.toISOString().split("T")[0],
    flight_status: statuses[Math.floor(Math.random() * statuses.length)],
    departure: {
      airport: `${origin} International`,
      timezone: "America/Los_Angeles",
      iata: origin,
      terminal: String(Math.floor(Math.random() * 4) + 1),
      gate: `${String.fromCharCode(65 + Math.floor(Math.random() * 4))}${Math.floor(Math.random() * 30) + 1}`,
      scheduled: new Date(arrival.getTime() - 4 * 60 * 60 * 1000).toISOString(),
      estimated: null,
      actual: null,
    },
    arrival: {
      airport: "Nashville International",
      timezone: "America/Chicago",
      iata: "BNA",
      terminal: Math.random() > 0.5 ? "A" : "B",
      gate: `${String.fromCharCode(65 + Math.floor(Math.random() * 2))}${Math.floor(Math.random() * 20) + 1}`,
      baggage: String(Math.floor(Math.random() * 8) + 1),
      scheduled: arrival.toISOString(),
      estimated: new Date(arrival.getTime() + (Math.random() - 0.3) * 30 * 60 * 1000).toISOString(),
      actual: null,
    },
    airline: { name: airline.name, iata: airline.iata },
    flight: { number: flightIata.substring(2), iata: flightIata.toUpperCase() },
  };
}
