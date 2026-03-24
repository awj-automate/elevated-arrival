"use client";

import useSWR from "swr";
import { formatDistanceToNow, parseISO } from "date-fns";
import { Bell, AlertTriangle, Clock, MapPin, Plane, XCircle, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ALERT_SEVERITY_COLORS } from "@/lib/constants";
import { motion } from "framer-motion";

const fetcher = (url: string) => fetch(url).then(r => r.json());

const alertIcons: Record<string, React.ReactNode> = {
  delay: <Clock className="h-4 w-4" />,
  early_arrival: <Clock className="h-4 w-4" />,
  gate_change: <MapPin className="h-4 w-4" />,
  cancellation: <XCircle className="h-4 w-4" />,
  diversion: <AlertTriangle className="h-4 w-4" />,
  landed: <Plane className="h-4 w-4" />,
};

export default function AlertsPage() {
  const { data: alerts, mutate } = useSWR("/api/alerts", fetcher, { refreshInterval: 15000 });

  const markAllRead = async () => {
    const unreadIds = alerts?.filter((a: Record<string, unknown>) => !a.read).map((a: Record<string, string>) => a.id) ?? [];
    if (unreadIds.length === 0) return;
    await fetch("/api/alerts", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: unreadIds }),
    });
    mutate();
  };

  const unreadCount = alerts?.filter((a: Record<string, unknown>) => !a.read).length ?? 0;

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-semibold text-neutral-900">Alerts</h1>
          <p className="mt-1.5 text-sm text-neutral-500">Flight status changes and notifications</p>
        </div>
        {unreadCount > 0 && (
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button
              variant="outline"
              onClick={markAllRead}
              className="rounded-xl border-neutral-200 text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-all"
            >
              <CheckCircle2 className="mr-2 h-4 w-4" /> Mark All Read ({unreadCount})
            </Button>
          </motion.div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass overflow-hidden rounded-2xl"
      >
        <div className="flex items-center gap-2.5 border-b border-neutral-100 px-6 py-4">
          <Bell className="h-4 w-4 text-amber-600" />
          <h2 className="text-sm font-semibold text-neutral-900">Alert History</h2>
        </div>

        {!alerts ? (
          <div className="flex items-center justify-center py-16">
            <p className="text-sm text-neutral-500">Loading alerts...</p>
          </div>
        ) : alerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <p className="text-sm text-neutral-600">No alerts yet</p>
            <p className="mt-1 text-xs text-neutral-400">Alerts appear when flight statuses change</p>
          </div>
        ) : (
          <div className="divide-y divide-neutral-100">
            {alerts.map((alert: Record<string, unknown>, i: number) => (
              <motion.div
                key={alert.id as string}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className={`flex items-start gap-4 px-6 py-4 transition-all duration-200 hover:bg-neutral-50 hover:pl-8 cursor-default group ${
                  !alert.read ? "bg-amber-50/30" : ""
                }`}
              >
                <div className="mt-0.5 text-neutral-400 group-hover:scale-110 transition-transform">
                  {alertIcons[alert.type as string] || <Bell className="h-4 w-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Badge className={`rounded-md text-[11px] font-medium ${ALERT_SEVERITY_COLORS[alert.severity as string] || ""}`}>
                      {(alert.severity as string)?.toUpperCase()}
                    </Badge>
                    <Badge className="rounded-md bg-neutral-100 text-[11px] font-medium text-neutral-500 border border-neutral-200">
                      {(alert.type as string)?.replace("_", " ")}
                    </Badge>
                    {!alert.read && (
                      <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse-dot" />
                    )}
                  </div>
                  <p className="text-[13px] font-medium text-neutral-700 group-hover:text-neutral-900 transition-colors">{alert.message as string}</p>
                  {(alert.job as Record<string, string>) && (
                    <p className="mt-1 text-xs text-neutral-400">
                      {(alert.job as Record<string, string>).clientName} — {(alert.job as Record<string, string>).flightNumber}
                    </p>
                  )}
                </div>
                <div className="text-[11px] text-neutral-400 whitespace-nowrap">
                  {formatDistanceToNow(parseISO(alert.createdAt as string), { addSuffix: true })}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
