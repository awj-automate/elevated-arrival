export const NASHVILLE_TIMEZONE = "America/Chicago";

export const JOB_STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  driver_assigned: "Driver Assigned",
  en_route: "En Route",
  at_airport: "At Airport",
  picked_up: "Picked Up",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const JOB_STATUS_COLORS: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 border border-amber-200",
  driver_assigned: "bg-blue-50 text-blue-700 border border-blue-200",
  en_route: "bg-indigo-50 text-indigo-700 border border-indigo-200",
  at_airport: "bg-violet-50 text-violet-700 border border-violet-200",
  picked_up: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  completed: "bg-neutral-50 text-neutral-600 border border-neutral-200",
  cancelled: "bg-red-50 text-red-700 border border-red-200",
};

export const FLIGHT_STATUS_LABELS: Record<string, string> = {
  scheduled: "Scheduled",
  active: "In Air",
  landed: "Landed",
  cancelled: "Cancelled",
  incident: "Incident",
  diverted: "Diverted",
};

export const FLIGHT_STATUS_COLORS: Record<string, string> = {
  scheduled: "bg-neutral-100 text-neutral-600 border border-neutral-200",
  active: "bg-sky-50 text-sky-700 border border-sky-200",
  landed: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  cancelled: "bg-red-50 text-red-700 border border-red-200",
  incident: "bg-red-50 text-red-700 border border-red-200",
  diverted: "bg-orange-50 text-orange-700 border border-orange-200",
};

export const DRIVER_STATUS_LABELS: Record<string, string> = {
  available: "Available",
  on_job: "On Job",
  off_duty: "Off Duty",
};

export const DRIVER_STATUS_COLORS: Record<string, string> = {
  available: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  on_job: "bg-blue-50 text-blue-700 border border-blue-200",
  off_duty: "bg-neutral-100 text-neutral-600 border border-neutral-200",
};

export const ALERT_SEVERITY_COLORS: Record<string, string> = {
  info: "bg-sky-50 text-sky-700 border-sky-200",
  warning: "bg-amber-50 text-amber-700 border-amber-200",
  critical: "bg-red-50 text-red-700 border-red-200",
};
