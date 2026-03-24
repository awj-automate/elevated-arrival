"use client";

import { StatsBar } from "@/components/dashboard/StatsBar";
import { FlightBoard } from "@/components/dashboard/FlightBoard";
import { AlertsFeed } from "@/components/dashboard/AlertsFeed";
import { motion } from "framer-motion";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-end justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-semibold text-neutral-900">
            Flight Operations
          </h1>
          <p className="mt-1.5 text-sm text-neutral-500">
            Real-time tracking across all active pickups
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-700 border border-emerald-200 cursor-default hover:bg-emerald-100 transition-colors">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-dot" />
          Live
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <StatsBar />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <FlightBoard />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <AlertsFeed />
      </motion.div>
    </div>
  );
}
