"use client";

import useSWR from "swr";
import { formatDistanceToNow, parseISO } from "date-fns";
import {
  AlertTriangle,
  Clock,
  PlaneLanding,
  ArrowRightLeft,
  XCircle,
  Info,
  Bell,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ALERT_SEVERITY_COLORS } from "@/lib/constants";
import type { AlertType, AlertSeverity } from "@/types";

interface Alert {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  message: string;
  createdAt: string;
}

const fetcher = (url: string) => fetch(url).then((r) => r.json());

const alertIcons: Record<AlertType, React.ElementType> = {
  delay: Clock,
  early_arrival: PlaneLanding,
  gate_change: ArrowRightLeft,
  cancellation: XCircle,
  diversion: AlertTriangle,
  landed: PlaneLanding,
};

export function AlertsFeed() {
  const { data, isLoading } = useSWR<Alert[]>("/api/alerts", fetcher, {
    refreshInterval: 15000,
  });

  if (isLoading) {
    return (
      <div className="glass flex h-48 items-center justify-center rounded-2xl">
        <p className="text-sm text-neutral-500">Loading alerts...</p>
      </div>
    );
  }

  const alerts = data?.slice(0, 10) ?? [];

  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <Bell className="h-4 w-4 text-amber-600" />
          <h2 className="text-sm font-semibold text-neutral-900">Recent Alerts</h2>
        </div>
        {alerts.length > 0 && (
          <motion.span
            className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-700 border border-amber-200"
            key={alerts.length}
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {alerts.length}
          </motion.span>
        )}
      </div>

      {alerts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <p className="text-sm text-neutral-500">No recent alerts</p>
          <p className="mt-1 text-xs text-neutral-400">All quiet</p>
        </div>
      ) : (
        <div className="divide-y divide-neutral-100">
          {alerts.map((alert, i) => {
            const Icon = alertIcons[alert.type] ?? Info;
            const severityColors =
              ALERT_SEVERITY_COLORS[alert.severity] ??
              "bg-neutral-50 text-neutral-500 border-neutral-200";

            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex items-start gap-3 px-6 py-4 transition-all duration-200 hover:bg-neutral-50 hover:pl-8 cursor-default group"
              >
                <motion.div
                  className={cn("mt-0.5 rounded-lg p-1.5", severityColors.split(" ")[0])}
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Icon className={cn("size-3.5", severityColors.split(" ")[1])} />
                </motion.div>
                <div className="flex flex-1 flex-col gap-0.5 min-w-0">
                  <p className="text-[13px] font-medium leading-snug text-neutral-700 group-hover:text-neutral-900 transition-colors">
                    {alert.message}
                  </p>
                  <p className="text-[11px] text-neutral-400">
                    {formatRelativeTime(alert.createdAt)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function formatRelativeTime(iso: string): string {
  try {
    return formatDistanceToNow(parseISO(iso), { addSuffix: true });
  } catch {
    return iso;
  }
}
