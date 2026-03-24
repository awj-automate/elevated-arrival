"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Phone, Car, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { DRIVER_STATUS_LABELS, DRIVER_STATUS_COLORS } from "@/lib/constants";
import type { DriverStatus } from "@/types";

interface Driver {
  id: string;
  name: string;
  phone: string;
  vehicle: string;
  status: DriverStatus;
}

interface DriverCardProps {
  driver: Driver;
  onStatusChange?: () => void;
}

const statusOptions: DriverStatus[] = ["available", "on_job", "off_duty"];

export function DriverCard({ driver, onStatusChange }: DriverCardProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [showActions, setShowActions] = useState(false);

  async function handleStatusChange(newStatus: DriverStatus) {
    if (newStatus === driver.status) return;
    setIsUpdating(true);

    try {
      const res = await fetch(`/api/drivers/${driver.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error("Failed to update status");

      toast.success(`${driver.name} set to ${DRIVER_STATUS_LABELS[newStatus]}`);
      onStatusChange?.();
    } catch {
      toast.error("Failed to update driver status");
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <motion.div
      className="glass group rounded-2xl p-5 cursor-default"
      whileHover={{ y: -3, boxShadow: "0 12px 30px rgba(0,0,0,0.08)" }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      onHoverStart={() => setShowActions(true)}
      onHoverEnd={() => setShowActions(false)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold transition-colors",
            driver.status === "available" ? "bg-emerald-50 text-emerald-700" :
            driver.status === "on_job" ? "bg-blue-50 text-blue-700" :
            "bg-neutral-100 text-neutral-500"
          )}>
            {driver.name.split(" ").map(n => n[0]).join("")}
          </div>
          <div>
            <h3 className="text-[15px] font-semibold text-neutral-900">{driver.name}</h3>
            <Badge
              className={cn(
                "mt-0.5 rounded-md text-[10px] font-medium",
                DRIVER_STATUS_COLORS[driver.status] ?? "bg-neutral-100 text-neutral-500"
              )}
            >
              {DRIVER_STATUS_LABELS[driver.status] ?? driver.status}
            </Badge>
          </div>
        </div>
        <motion.div
          animate={{ opacity: showActions ? 1 : 0 }}
          className="text-neutral-400"
        >
          <MoreHorizontal className="size-4" />
        </motion.div>
      </div>

      <div className="flex flex-col gap-2.5 mb-5">
        <div className="flex items-center gap-2.5 text-[13px] text-neutral-500 group-hover:text-neutral-600 transition-colors">
          <Phone className="size-3.5 text-neutral-400" />
          <span>{driver.phone}</span>
        </div>
        <div className="flex items-center gap-2.5 text-[13px] text-neutral-500 group-hover:text-neutral-600 transition-colors">
          <Car className="size-3.5 text-neutral-400" />
          <span>{driver.vehicle}</span>
        </div>
      </div>

      <div className="flex gap-2">
        {statusOptions.map((status) => (
          <motion.div key={status} className="flex-1" whileTap={{ scale: 0.95 }}>
            <Button
              size="sm"
              disabled={isUpdating || driver.status === status}
              onClick={() => handleStatusChange(status)}
              className={cn(
                "w-full rounded-lg text-[11px] font-medium transition-all",
                driver.status === status
                  ? "bg-neutral-900 text-white border border-neutral-900 shadow-sm"
                  : "bg-white text-neutral-500 border border-neutral-200 hover:bg-neutral-50 hover:text-neutral-700 hover:border-neutral-300"
              )}
            >
              {DRIVER_STATUS_LABELS[status]}
            </Button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
