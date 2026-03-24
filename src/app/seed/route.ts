export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    // Clear existing data
    await prisma.alert.deleteMany();
    await prisma.job.deleteMany();
    await prisma.driver.deleteMany();

    // Seed drivers — 8 Nashville black car service operators
    const drivers = await Promise.all([
      prisma.driver.create({
        data: {
          name: "Marcus Johnson",
          phone: "(615) 424-0171",
          vehicle: "2024 Cadillac Escalade ESV - Black",
          status: "on_job",
        },
      }),
      prisma.driver.create({
        data: {
          name: "David Williams",
          phone: "(615) 538-0292",
          vehicle: "2024 Lincoln Navigator L - Black",
          status: "available",
        },
      }),
      prisma.driver.create({
        data: {
          name: "James Carter",
          phone: "(615) 612-0383",
          vehicle: "2024 Mercedes-Benz S 580 - Obsidian Black",
          status: "on_job",
        },
      }),
      prisma.driver.create({
        data: {
          name: "Robert Chen",
          phone: "(615) 709-0454",
          vehicle: "2024 Chevrolet Suburban Premier - Black",
          status: "off_duty",
        },
      }),
      prisma.driver.create({
        data: {
          name: "Andre Mitchell",
          phone: "(615) 331-0525",
          vehicle: "2025 BMW 740i xDrive - Black Sapphire",
          status: "available",
        },
      }),
      prisma.driver.create({
        data: {
          name: "Thomas Reeves",
          phone: "(615) 884-0616",
          vehicle: "2024 Cadillac Escalade V - Black Raven",
          status: "on_job",
        },
      }),
      prisma.driver.create({
        data: {
          name: "William Stokes",
          phone: "(615) 227-0797",
          vehicle: "2024 Lincoln Navigator Reserve - Infinite Black",
          status: "available",
        },
      }),
      prisma.driver.create({
        data: {
          name: "Carlos Hernandez",
          phone: "(615) 465-0868",
          vehicle: "2025 Mercedes-Benz GLS 580 - Obsidian Black",
          status: "off_duty",
        },
      }),
    ]);

    // Seed jobs — 12 realistic pickups spread across the next 8 hours
    const now = new Date();
    const jobs = await Promise.all([
      // Job 0 — completed earlier today
      prisma.job.create({
        data: {
          clientName: "Victoria Ashford",
          clientPhone: "(310) 871-4420",
          flightNumber: "AA1847",
          airline: "American Airlines",
          originAirport: "LAX",
          scheduledArrival: new Date(now.getTime() - 90 * 60 * 1000),
          actualArrival: new Date(now.getTime() - 85 * 60 * 1000),
          flightStatus: "landed",
          terminal: "B",
          gate: "B12",
          pickupLocation: "BNA",
          dropoffAddress: "The Hermitage Hotel, 231 6th Ave N, Nashville, TN 37219",
          status: "completed",
          driverId: drivers[4].id,
          notes: "VIP — personal assistant confirmed drop-off. 2 large bags.",
        },
      }),
      // Job 1 — picked up, en route to hotel
      prisma.job.create({
        data: {
          clientName: "Harrison Cole III",
          clientPhone: "(212) 603-9182",
          flightNumber: "DL2215",
          airline: "Delta Air Lines",
          originAirport: "JFK",
          scheduledArrival: new Date(now.getTime() - 20 * 60 * 1000),
          actualArrival: new Date(now.getTime() - 15 * 60 * 1000),
          flightStatus: "landed",
          terminal: "A",
          gate: "A7",
          pickupLocation: "BNA",
          dropoffAddress: "The Joseph, a Luxury Collection Hotel, 401 Korean Veterans Blvd, Nashville, TN 37203",
          status: "picked_up",
          driverId: drivers[0].id,
          notes: "Executive travel — Goldman Sachs corporate account. No small talk.",
        },
      }),
      // Job 2 — at airport waiting for pax
      prisma.job.create({
        data: {
          clientName: "Gabrielle Fontaine",
          clientPhone: "(404) 215-7734",
          flightNumber: "WN1482",
          airline: "Southwest Airlines",
          originAirport: "ATL",
          scheduledArrival: new Date(now.getTime() + 5 * 60 * 1000),
          flightStatus: "active",
          terminal: "C",
          gate: "C19",
          pickupLocation: "BNA",
          dropoffAddress: "Four Seasons Hotel Nashville, 100 Demonbreun St, Nashville, TN 37201",
          status: "at_airport",
          driverId: drivers[2].id,
          notes: "Grammy-nominated artist. Security detail following in separate vehicle.",
        },
      }),
      // Job 3 — driver en route to airport
      prisma.job.create({
        data: {
          clientName: "Preston Whitfield",
          clientPhone: "(305) 449-0061",
          flightNumber: "B6724",
          airline: "JetBlue Airways",
          originAirport: "MIA",
          scheduledArrival: new Date(now.getTime() + 40 * 60 * 1000),
          flightStatus: "active",
          terminal: "A",
          gate: "A14",
          pickupLocation: "BNA",
          dropoffAddress: "Thompson Nashville, 401 11th Ave S, Nashville, TN 37203",
          status: "en_route",
          driverId: drivers[5].id,
          notes: "VIP — cold Fiji water and today's Wall Street Journal in back seat.",
        },
      }),
      // Job 4 — driver assigned, departure soon
      prisma.job.create({
        data: {
          clientName: "Catherine Beaumont",
          clientPhone: "(469) 301-8847",
          flightNumber: "AA2960",
          airline: "American Airlines",
          originAirport: "DFW",
          scheduledArrival: new Date(now.getTime() + 75 * 60 * 1000),
          flightStatus: "active",
          terminal: "B",
          gate: "B8",
          pickupLocation: "BNA",
          dropoffAddress: "JW Marriott Nashville, 201 8th Ave S, Nashville, TN 37203",
          status: "driver_assigned",
          driverId: drivers[1].id,
          notes: "Traveling with infant — car seat requested and confirmed.",
        },
      }),
      // Job 5 — driver assigned
      prisma.job.create({
        data: {
          clientName: "Dominic Castellano",
          clientPhone: "(415) 728-3359",
          flightNumber: "UA1192",
          airline: "United Airlines",
          originAirport: "SFO",
          scheduledArrival: new Date(now.getTime() + 2 * 60 * 60 * 1000),
          flightStatus: "active",
          terminal: "A",
          gate: "A3",
          pickupLocation: "BNA",
          dropoffAddress: "1 Hotel Nashville, 710 Demonbreun St, Nashville, TN 37203",
          status: "driver_assigned",
          driverId: drivers[6].id,
          notes: "Tech CEO — Sequoia board meeting at 1 Hotel rooftop.",
        },
      }),
      // Job 6 — pending, no driver yet
      prisma.job.create({
        data: {
          clientName: "Margaux Delacroix",
          clientPhone: "(617) 502-6643",
          flightNumber: "DL1087",
          airline: "Delta Air Lines",
          originAirport: "BOS",
          scheduledArrival: new Date(now.getTime() + 3 * 60 * 60 * 1000),
          flightStatus: "scheduled",
          pickupLocation: "BNA",
          dropoffAddress: "Bobby Hotel, 230 4th Ave N, Nashville, TN 37219",
          status: "pending",
          notes: "Fashion Week organizer — 4 oversized garment bags. Need Escalade or Suburban.",
        },
      }),
      // Job 7 — pending
      prisma.job.create({
        data: {
          clientName: "Alexander Rothschild",
          clientPhone: "(917) 338-1102",
          flightNumber: "NK218",
          airline: "Spirit Airlines",
          originAirport: "LGA",
          scheduledArrival: new Date(now.getTime() + 3.5 * 60 * 60 * 1000),
          flightStatus: "scheduled",
          pickupLocation: "BNA",
          dropoffAddress: "Noelle Nashville, 200 4th Ave N, Nashville, TN 37219",
          status: "pending",
          notes: "Private equity partner. Do NOT mention Spirit — he's embarrassed about it.",
        },
      }),
      // Job 8 — pending
      prisma.job.create({
        data: {
          clientName: "Sloane Kensington",
          clientPhone: "(312) 884-2270",
          flightNumber: "UA447",
          airline: "United Airlines",
          originAirport: "ORD",
          scheduledArrival: new Date(now.getTime() + 4.5 * 60 * 60 * 1000),
          flightStatus: "scheduled",
          pickupLocation: "BNA",
          dropoffAddress: "Graduate Nashville, 101 20th Ave N, Nashville, TN 37203",
          status: "pending",
          notes: "Country music label executive scouting talent on Broadway tonight.",
        },
      }),
      // Job 9 — pending
      prisma.job.create({
        data: {
          clientName: "Reginald Ashworth",
          clientPhone: "(303) 661-4489",
          flightNumber: "WN3044",
          airline: "Southwest Airlines",
          originAirport: "DEN",
          scheduledArrival: new Date(now.getTime() + 5.5 * 60 * 60 * 1000),
          flightStatus: "scheduled",
          pickupLocation: "BNA",
          dropoffAddress: "W Nashville, 300 12th Ave S, Nashville, TN 37203",
          status: "pending",
          notes: "NFL agent — meeting clients at Nissan Stadium tomorrow. Needs early AM return ride.",
        },
      }),
      // Job 10 — completed earlier
      prisma.job.create({
        data: {
          clientName: "Isabelle Moreau",
          clientPhone: "(786) 330-5517",
          flightNumber: "AA985",
          airline: "American Airlines",
          originAirport: "MIA",
          scheduledArrival: new Date(now.getTime() - 3 * 60 * 60 * 1000),
          actualArrival: new Date(now.getTime() - 3 * 60 * 60 * 1000 + 8 * 60 * 1000),
          flightStatus: "landed",
          terminal: "B",
          gate: "B22",
          pickupLocation: "BNA",
          dropoffAddress: "The Hermitage Hotel, 231 6th Ave N, Nashville, TN 37219",
          status: "completed",
          driverId: drivers[1].id,
          notes: "Recurring client — Miami real estate developer. Always tips well.",
        },
      }),
      // Job 11 — pending, late evening
      prisma.job.create({
        data: {
          clientName: "Jonathan Blackwell-Crane",
          clientPhone: "(214) 997-6138",
          flightNumber: "DL1643",
          airline: "Delta Air Lines",
          originAirport: "ATL",
          scheduledArrival: new Date(now.getTime() + 7 * 60 * 60 * 1000),
          flightStatus: "scheduled",
          pickupLocation: "BNA",
          dropoffAddress: "The Joseph, a Luxury Collection Hotel, 401 Korean Veterans Blvd, Nashville, TN 37203",
          status: "pending",
          notes: "Healthcare venture capitalist. Prefers classical music in vehicle. No fragrances.",
        },
      }),
    ]);

    // Seed alerts — 15 alerts across different types and severities
    await Promise.all([
      // Alerts for Job 2 (Gabrielle Fontaine — SW from ATL, at airport)
      prisma.alert.create({
        data: {
          type: "landed",
          message: "Flight WN1482 from ATL has LANDED at BNA — Gate C19",
          severity: "info",
          jobId: jobs[2].id,
          read: false,
        },
      }),
      prisma.alert.create({
        data: {
          type: "gate_change",
          message: "Flight WN1482: Gate changed from C11 to C19",
          severity: "warning",
          jobId: jobs[2].id,
          read: true,
        },
      }),

      // Alerts for Job 3 (Preston Whitfield — JetBlue from MIA, en route)
      prisma.alert.create({
        data: {
          type: "delay",
          message: "Flight B6724 from MIA delayed 18 minutes — new ETA 12:58 PM",
          severity: "warning",
          jobId: jobs[3].id,
          read: false,
        },
      }),
      prisma.alert.create({
        data: {
          type: "gate_change",
          message: "Flight B6724: Gate changed from A9 to A14 — driver notified",
          severity: "warning",
          jobId: jobs[3].id,
          read: true,
        },
      }),

      // Alerts for Job 4 (Catherine Beaumont — AA from DFW)
      prisma.alert.create({
        data: {
          type: "early_arrival",
          message: "Flight AA2960 from DFW running 12 minutes AHEAD of schedule",
          severity: "info",
          jobId: jobs[4].id,
          read: false,
        },
      }),

      // Alerts for Job 5 (Dominic Castellano — UA from SFO)
      prisma.alert.create({
        data: {
          type: "delay",
          message: "Flight UA1192 from SFO delayed 35 minutes due to ATC ground hold at SFO",
          severity: "warning",
          jobId: jobs[5].id,
          read: false,
        },
      }),

      // Alerts for Job 6 (Margaux Delacroix — DL from BOS)
      prisma.alert.create({
        data: {
          type: "cancellation",
          message: "WARNING: Flight DL1087 from BOS showing potential cancellation risk — thunderstorms at BOS. Monitoring closely.",
          severity: "critical",
          jobId: jobs[6].id,
          read: false,
        },
      }),

      // Alerts for Job 7 (Alexander Rothschild — NK from LGA)
      prisma.alert.create({
        data: {
          type: "delay",
          message: "Flight NK218 from LGA delayed 52 minutes — mechanical issue. New departure 3:47 PM",
          severity: "critical",
          jobId: jobs[7].id,
          read: false,
        },
      }),

      // Alerts for Job 1 (Harrison Cole — DL from JFK, picked up)
      prisma.alert.create({
        data: {
          type: "landed",
          message: "Flight DL2215 from JFK has LANDED at BNA — Gate A7",
          severity: "info",
          jobId: jobs[1].id,
          read: true,
        },
      }),

      // Alerts for Job 0 (Victoria Ashford — AA from LAX, completed)
      prisma.alert.create({
        data: {
          type: "landed",
          message: "Flight AA1847 from LAX has LANDED at BNA — Gate B12",
          severity: "info",
          jobId: jobs[0].id,
          read: true,
        },
      }),
      prisma.alert.create({
        data: {
          type: "delay",
          message: "Flight AA1847 from LAX was delayed 5 minutes on approach — minor ATC sequencing",
          severity: "info",
          jobId: jobs[0].id,
          read: true,
        },
      }),

      // Alerts for Job 9 (Reginald Ashworth — WN from DEN)
      prisma.alert.create({
        data: {
          type: "early_arrival",
          message: "Flight WN3044 from DEN now expected 20 minutes EARLY — strong tailwinds",
          severity: "info",
          jobId: jobs[9].id,
          read: false,
        },
      }),

      // Alerts for Job 10 (Isabelle Moreau — AA from MIA, completed)
      prisma.alert.create({
        data: {
          type: "landed",
          message: "Flight AA985 from MIA has LANDED at BNA — Gate B22",
          severity: "info",
          jobId: jobs[10].id,
          read: true,
        },
      }),

      // Alerts for Job 8 (Sloane Kensington — UA from ORD)
      prisma.alert.create({
        data: {
          type: "gate_change",
          message: "Flight UA447 from ORD: Gate assignment updated to C5 (was TBD)",
          severity: "info",
          jobId: jobs[8].id,
          read: false,
        },
      }),

      // Alerts for Job 11 (Jonathan Blackwell-Crane — DL from ATL)
      prisma.alert.create({
        data: {
          type: "delay",
          message: "Flight DL1643 from ATL delayed 28 minutes — late incoming aircraft at ATL",
          severity: "warning",
          jobId: jobs[11].id,
          read: false,
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      seeded: {
        drivers: drivers.length,
        jobs: jobs.length,
        alerts: 15,
      },
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: "Failed to seed database" }, { status: 500 });
  }
}
