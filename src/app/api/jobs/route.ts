export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const jobs = await prisma.job.findMany({
      include: { driver: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(jobs);
  } catch (error) {
    console.error("Failed to fetch jobs:", error);
    return NextResponse.json(
      { error: "Failed to fetch jobs" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const job = await prisma.job.create({
      data: {
        clientName: body.clientName,
        clientPhone: body.clientPhone,
        flightNumber: body.flightNumber,
        airline: body.airline,
        originAirport: body.originAirport,
        scheduledArrival: body.scheduledArrival
          ? new Date(body.scheduledArrival)
          : null,
        actualArrival: body.actualArrival
          ? new Date(body.actualArrival)
          : null,
        terminal: body.terminal,
        gate: body.gate,
        baggageClaim: body.baggageClaim,
        flightStatus: body.flightStatus,
        pickupLocation: body.pickupLocation,
        dropoffAddress: body.dropoffAddress,
        status: body.status,
        notes: body.notes,
        driverId: body.driverId,
      },
      include: { driver: true },
    });
    return NextResponse.json(job, { status: 201 });
  } catch (error) {
    console.error("Failed to create job:", error);
    return NextResponse.json(
      { error: "Failed to create job" },
      { status: 500 }
    );
  }
}
