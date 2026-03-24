export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { lookupFlight } from "@/lib/aviation-stack";
import { processFlightUpdate } from "@/lib/alert-engine";

export async function GET() {
  try {
    const activeJobs = await prisma.job.findMany({
      where: {
        flightNumber: { not: null },
        status: { notIn: ["completed", "cancelled"] },
      },
    });

    if (activeJobs.length === 0) {
      return NextResponse.json({
        message: "No active flights to poll",
        jobsChecked: 0,
        flightsPolled: 0,
        updatedJobs: 0,
        alertsGenerated: 0,
      });
    }

    const uniqueFlights = [...new Set(activeJobs.map((job) => job.flightNumber!))];

    const flightDataMap = new Map<string, Awaited<ReturnType<typeof lookupFlight>>>();
    for (const flightNumber of uniqueFlights) {
      try {
        const data = await lookupFlight(flightNumber);
        if (data) {
          flightDataMap.set(flightNumber, data);
        }
      } catch (err) {
        console.error(`Failed to look up flight ${flightNumber}:`, err);
      }
    }

    let updatedJobs = 0;
    let alertsGenerated = 0;

    for (const job of activeJobs) {
      const flightData = flightDataMap.get(job.flightNumber!);
      if (!flightData) continue;

      try {
        const oldData = {
          gate: job.gate,
          flightStatus: job.flightStatus,
          scheduledArrival: job.scheduledArrival,
          actualArrival: job.actualArrival,
        };

        const alerts = await processFlightUpdate(job.id, oldData, flightData);
        alertsGenerated += alerts.length;

        await prisma.job.update({
          where: { id: job.id },
          data: {
            flightStatus: flightData.flight_status,
            actualArrival: flightData.arrival.actual
              ? new Date(flightData.arrival.actual)
              : flightData.arrival.estimated
              ? new Date(flightData.arrival.estimated)
              : undefined,
            terminal: flightData.arrival.terminal ?? undefined,
            gate: flightData.arrival.gate ?? undefined,
            baggageClaim: flightData.arrival.baggage ?? undefined,
          },
        });

        updatedJobs++;
      } catch (err) {
        console.error(`Failed to process job ${job.id}:`, err);
      }
    }

    return NextResponse.json({
      message: "Flight poll complete",
      jobsChecked: activeJobs.length,
      flightsPolled: flightDataMap.size,
      updatedJobs,
      alertsGenerated,
    });
  } catch (error) {
    console.error("Cron poll-flights failed:", error);
    return NextResponse.json(
      { error: "Failed to poll flights" },
      { status: 500 }
    );
  }
}
