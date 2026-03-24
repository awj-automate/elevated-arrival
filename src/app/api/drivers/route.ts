export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const drivers = await prisma.driver.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(drivers);
  } catch (error) {
    console.error("Failed to fetch drivers:", error);
    return NextResponse.json(
      { error: "Failed to fetch drivers" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const driver = await prisma.driver.create({
      data: {
        name: body.name,
        phone: body.phone,
        vehicle: body.vehicle,
        status: body.status,
      },
    });
    return NextResponse.json(driver, { status: 201 });
  } catch (error) {
    console.error("Failed to create driver:", error);
    return NextResponse.json(
      { error: "Failed to create driver" },
      { status: 500 }
    );
  }
}
