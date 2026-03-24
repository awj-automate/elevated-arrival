"use client";

import { useState } from "react";
import useSWR from "swr";
import { format, parseISO } from "date-fns";
import { Plane, ChevronDown, MapPin, Clock, User, Navigation } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  FLIGHT_STATUS_LABELS,
  FLIGHT_STATUS_COLORS,
  JOB_STATUS_LABELS,
  JOB_STATUS_COLORS,
} from "@/lib/constants";
import type { FlightBoardEntry } from "@/types";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function FlightBoard() {
  const { data, isLoading } = useSWR<FlightBoardEntry[]>(
    "/api/flights/track",
    fetcher,
    { refreshInterval: 30000 }
  );
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="glass flex h-72 items-center justify-center rounded-2xl">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-200 border-t-amber-500" />
          <p className="text-sm text-neutral-500">Loading flights...</p>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="glass flex h-72 flex-col items-center justify-center gap-3 rounded-2xl">
        <motion.div
          className="rounded-2xl bg-neutral-50 p-4"
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        >
          <Plane className="h-8 w-8 text-neutral-400" />
        </motion.div>
        <div className="text-center">
          <p className="text-sm font-medium text-neutral-600">No active flights</p>
          <p className="mt-1 text-xs text-neutral-400">Create a job to start tracking flights</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4">
        <h2 className="text-sm font-semibold text-neutral-900">Flight Board</h2>
        <motion.span
          className="text-xs text-neutral-400"
          key={data.length}
          initial={{ scale: 1.3, color: "#d97706" }}
          animate={{ scale: 1, color: "#a3a3a3" }}
          transition={{ duration: 0.5 }}
        >
          {data.length} active
        </motion.span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-100">
              {["Flight", "Origin", "Airline", "Scheduled", "ETA", "Status", "Gate", "Client", "Driver", "Job", ""].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-neutral-400 whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((entry, i) => {
              const isExpanded = expandedRow === entry.jobId;
              return (
                <motion.tr
                  key={entry.jobId}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  onClick={() => setExpandedRow(isExpanded ? null : entry.jobId)}
                  className={cn(
                    "border-b border-neutral-100 cursor-pointer transition-all duration-200",
                    isExpanded
                      ? "bg-amber-50/40"
                      : "hover:bg-neutral-50"
                  )}
                >
                  <td className="px-4 py-3 font-mono text-sm font-semibold text-neutral-900 whitespace-nowrap">
                    {entry.flightNumber}
                  </td>
                  <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">{entry.origin}</td>
                  <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">{entry.airline}</td>
                  <td className="px-4 py-3 tabular-nums text-neutral-600 whitespace-nowrap">
                    {formatTime(entry.scheduledArrival)}
                  </td>
                  <td className="px-4 py-3 tabular-nums text-neutral-600 whitespace-nowrap">
                    {entry.estimatedArrival ? formatTime(entry.estimatedArrival) : "—"}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Badge className={cn("rounded-md text-[11px] font-medium", FLIGHT_STATUS_COLORS[entry.flightStatus] ?? "bg-neutral-100 text-neutral-500")}>
                      {FLIGHT_STATUS_LABELS[entry.flightStatus] ?? entry.flightStatus}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">
                    {entry.gate ? `${entry.terminal ? `T${entry.terminal}/` : ""}${entry.gate}` : "—"}
                  </td>
                  <td className="px-4 py-3 font-medium text-neutral-800 whitespace-nowrap">{entry.clientName}</td>
                  <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">
                    {entry.driverName ?? <span className="text-neutral-400">Unassigned</span>}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Badge className={cn("rounded-md text-[11px] font-medium", JOB_STATUS_COLORS[entry.jobStatus] ?? "bg-neutral-100 text-neutral-500")}>
                      {JOB_STATUS_LABELS[entry.jobStatus] ?? entry.jobStatus}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown className="size-4 text-neutral-400" />
                    </motion.div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>

        {/* Expanded detail panel */}
        <AnimatePresence>
          {expandedRow && data.find(e => e.jobId === expandedRow) && (
            <motion.div
              key={expandedRow}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden border-t border-amber-200 bg-amber-50/30"
            >
              {(() => {
                const entry = data.find(e => e.jobId === expandedRow)!;
                return (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-sky-50 p-2"><Plane className="size-4 text-sky-600" /></div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-neutral-400">Flight</p>
                        <p className="text-sm font-semibold text-neutral-900">{entry.flightNumber}</p>
                        <p className="text-xs text-neutral-500">{entry.airline} from {entry.origin}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-amber-50 p-2"><Clock className="size-4 text-amber-600" /></div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-neutral-400">Timing</p>
                        <p className="text-sm font-semibold text-neutral-900">{formatTime(entry.scheduledArrival)}</p>
                        <p className="text-xs text-neutral-500">ETA: {entry.estimatedArrival ? formatTime(entry.estimatedArrival) : "On time"}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-violet-50 p-2"><MapPin className="size-4 text-violet-600" /></div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-neutral-400">Gate</p>
                        <p className="text-sm font-semibold text-neutral-900">{entry.gate || "TBD"}</p>
                        <p className="text-xs text-neutral-500">Terminal {entry.terminal || "—"}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-emerald-50 p-2">{entry.driverName ? <User className="size-4 text-emerald-600" /> : <Navigation className="size-4 text-neutral-400" />}</div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-neutral-400">Driver</p>
                        <p className="text-sm font-semibold text-neutral-900">{entry.driverName || "Unassigned"}</p>
                        <p className="text-xs text-neutral-500">Client: {entry.clientName}</p>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function formatTime(iso: string): string {
  try {
    return format(parseISO(iso), "h:mm a");
  } catch {
    return iso;
  }
}
