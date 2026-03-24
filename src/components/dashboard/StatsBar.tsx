"use client";

import { useEffect, useRef, useState } from "react";
import useSWR from "swr";
import { parseISO, differenceInHours } from "date-fns";
import { Plane, Clock, Users, Bell } from "lucide-react";
import { motion } from "framer-motion";
import type { FlightBoardEntry } from "@/types";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

interface AlertItem {
  id: string;
  createdAt: string;
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);
  const prevRef = useRef(0);

  useEffect(() => {
    const from = prevRef.current;
    const to = value;
    prevRef.current = value;
    if (from === to) { setDisplay(to); return; }

    let start: number | null = null;
    const duration = 600;

    function step(ts: number) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [value]);

  return <>{display}</>;
}

export function StatsBar() {
  const { data: flights } = useSWR<FlightBoardEntry[]>(
    "/api/flights/track",
    fetcher,
    { refreshInterval: 30000 }
  );

  const { data: alerts } = useSWR<AlertItem[]>("/api/alerts", fetcher, {
    refreshInterval: 15000,
  });

  const activeFlights = flights?.length ?? 0;

  const arrivingSoon =
    flights?.filter((f) => {
      const eta = f.estimatedArrival ?? f.scheduledArrival;
      try {
        return (
          differenceInHours(parseISO(eta), new Date()) <= 2 &&
          differenceInHours(parseISO(eta), new Date()) >= 0
        );
      } catch {
        return false;
      }
    }).length ?? 0;

  const driversOnDuty =
    flights?.filter((f) => f.driverName !== null).length ?? 0;

  const alertsToday =
    alerts?.filter((a) => {
      try {
        const created = parseISO(a.createdAt);
        const now = new Date();
        return (
          created.getFullYear() === now.getFullYear() &&
          created.getMonth() === now.getMonth() &&
          created.getDate() === now.getDate()
        );
      } catch {
        return false;
      }
    }).length ?? 0;

  const stats = [
    { label: "Active Flights", value: activeFlights, icon: Plane, accent: "from-sky-400 to-blue-500", iconBg: "bg-sky-50", iconColor: "text-sky-600", hoverBorder: "hover:border-sky-200" },
    { label: "Arriving Soon", value: arrivingSoon, icon: Clock, accent: "from-amber-400 to-orange-500", iconBg: "bg-amber-50", iconColor: "text-amber-600", hoverBorder: "hover:border-amber-200" },
    { label: "Drivers On Duty", value: driversOnDuty, icon: Users, accent: "from-emerald-400 to-green-500", iconBg: "bg-emerald-50", iconColor: "text-emerald-600", hoverBorder: "hover:border-emerald-200" },
    { label: "Alerts Today", value: alertsToday, icon: Bell, accent: "from-rose-400 to-red-500", iconBg: "bg-rose-50", iconColor: "text-rose-600", hoverBorder: "hover:border-rose-200" },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className={`glass group relative overflow-hidden rounded-2xl p-5 cursor-default ${stat.hoverBorder} transition-all duration-300`}
            whileHover={{ y: -3, boxShadow: "0 12px 30px rgba(0,0,0,0.08)" }}
          >
            <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${stat.accent} opacity-50 group-hover:opacity-100 transition-opacity`} />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-400">
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900">
                  <AnimatedNumber value={stat.value} />
                </p>
              </div>
              <motion.div
                className={`rounded-xl ${stat.iconBg} p-3`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Icon className={`size-5 ${stat.iconColor}`} />
              </motion.div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
