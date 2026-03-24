import { prisma } from "./db";
import { AviationStackFlight } from "@/types";

interface AlertData {
  type: string;
  message: string;
  severity: string;
  jobId: string;
}

export async function processFlightUpdate(
  jobId: string,
  oldData: { gate?: string | null; flightStatus?: string | null; scheduledArrival?: Date | null; actualArrival?: Date | null },
  newFlight: AviationStackFlight
): Promise<AlertData[]> {
  const alerts: AlertData[] = [];
  const newStatus = newFlight.flight_status;
  const newGate = newFlight.arrival.gate;
  const newEstimated = newFlight.arrival.estimated ? new Date(newFlight.arrival.estimated) : null;
  const scheduled = oldData.scheduledArrival;

  // Gate change
  if (oldData.gate && newGate && oldData.gate !== newGate) {
    alerts.push({
      type: "gate_change",
      message: `Gate changed from ${oldData.gate} to ${newGate}`,
      severity: "warning",
      jobId,
    });
  }

  // Cancellation
  if (newStatus === "cancelled" && oldData.flightStatus !== "cancelled") {
    alerts.push({
      type: "cancellation",
      message: `Flight has been CANCELLED`,
      severity: "critical",
      jobId,
    });
  }

  // Diversion
  if (newStatus === "diverted" && oldData.flightStatus !== "diverted") {
    alerts.push({
      type: "diversion",
      message: `Flight has been DIVERTED`,
      severity: "critical",
      jobId,
    });
  }

  // Landed
  if (newStatus === "landed" && oldData.flightStatus !== "landed") {
    alerts.push({
      type: "landed",
      message: `Flight has LANDED`,
      severity: "info",
      jobId,
    });
  }

  // Delay detection
  if (scheduled && newEstimated) {
    const delayMinutes = (newEstimated.getTime() - scheduled.getTime()) / (1000 * 60);
    if (delayMinutes > 15) {
      const severity = delayMinutes > 60 ? "critical" : "warning";
      alerts.push({
        type: "delay",
        message: `Flight delayed by ${Math.round(delayMinutes)} minutes`,
        severity,
        jobId,
      });
    } else if (delayMinutes < -10) {
      alerts.push({
        type: "early_arrival",
        message: `Flight arriving ${Math.abs(Math.round(delayMinutes))} minutes early`,
        severity: "warning",
        jobId,
      });
    }
  }

  // Save alerts to database
  if (alerts.length > 0) {
    await prisma.alert.createMany({ data: alerts });
  }

  return alerts;
}
