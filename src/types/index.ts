// Flight status from AviationStack API
export type FlightStatus = "scheduled" | "active" | "landed" | "cancelled" | "incident" | "diverted";

// Internal job status
export type JobStatus = "pending" | "driver_assigned" | "en_route" | "at_airport" | "picked_up" | "completed" | "cancelled";

// Driver availability
export type DriverStatus = "available" | "on_job" | "off_duty";

// Alert types
export type AlertType = "delay" | "early_arrival" | "gate_change" | "cancellation" | "diversion" | "landed";
export type AlertSeverity = "info" | "warning" | "critical";

// AviationStack API response types
export interface AviationStackFlight {
  flight_date: string;
  flight_status: string;
  departure: {
    airport: string;
    timezone: string;
    iata: string;
    terminal: string | null;
    gate: string | null;
    scheduled: string;
    estimated: string | null;
    actual: string | null;
  };
  arrival: {
    airport: string;
    timezone: string;
    iata: string;
    terminal: string | null;
    gate: string | null;
    baggage: string | null;
    scheduled: string;
    estimated: string | null;
    actual: string | null;
  };
  airline: {
    name: string;
    iata: string;
  };
  flight: {
    number: string;
    iata: string;
  };
}

export interface AviationStackResponse {
  pagination: {
    limit: number;
    offset: number;
    count: number;
    total: number;
  };
  data: AviationStackFlight[];
}

// Dashboard view types
export interface FlightBoardEntry {
  jobId: string;
  flightNumber: string;
  airline: string;
  origin: string;
  scheduledArrival: string;
  estimatedArrival: string | null;
  flightStatus: FlightStatus;
  gate: string | null;
  terminal: string | null;
  clientName: string;
  driverName: string | null;
  jobStatus: JobStatus;
}
