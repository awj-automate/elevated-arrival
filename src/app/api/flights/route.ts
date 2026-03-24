export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { lookupFlight } from "@/lib/aviation-stack";

export async function GET(request: NextRequest) {
  try {
    const flightIata = request.nextUrl.searchParams.get("flight_iata");
    if (!flightIata) {
      return NextResponse.json(
        { error: "Missing flight_iata query parameter" },
        { status: 400 }
      );
    }

    const flightData = await lookupFlight(flightIata);
    if (!flightData) {
      return NextResponse.json(
        { error: "Flight not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(flightData);
  } catch (error) {
    console.error("Failed to look up flight:", error);
    return NextResponse.json(
      { error: "Failed to look up flight" },
      { status: 500 }
    );
  }
}
