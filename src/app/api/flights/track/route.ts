export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const trackedFlights = await prisma.job.findMany({
      where: {
        flightNumber: { not: null },
        status: { notIn: ["completed", "cancelled"] },
      },
      include: { driver: true },
      orderBy: { scheduledArrival: "asc" },
    });
    return NextResponse.json(trackedFlights);
  } catch (error) {
    console.error("Failed to fetch tracked flights:", error);
    return NextResponse.json(
      { error: "Failed to fetch tracked flights" },
      { status: 500 }
    );
  }
}
