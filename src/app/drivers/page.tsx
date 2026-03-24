"use client";

import { useState } from "react";
import useSWR from "swr";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DriverCard } from "@/components/drivers/DriverCard";
import { DriverForm } from "@/components/drivers/DriverForm";
import { motion } from "framer-motion";

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function DriversPage() {
  const { data: drivers, mutate } = useSWR("/api/drivers", fetcher);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-semibold text-neutral-900">Drivers</h1>
          <p className="mt-1.5 text-sm text-neutral-500">Manage your driver roster and availability</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={
            <Button className="rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold shadow-md shadow-amber-500/15 hover:from-amber-400 hover:to-amber-500 hover:shadow-lg hover:shadow-amber-500/20 hover:-translate-y-0.5 transition-all active:translate-y-0" />
          }>
            <Plus className="mr-2 h-4 w-4" /> Add Driver
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] bg-white rounded-2xl border border-neutral-200 shadow-xl">
            <DialogHeader>
              <DialogTitle className="font-heading text-lg text-neutral-900">Add New Driver</DialogTitle>
            </DialogHeader>
            <DriverForm onSuccess={() => { setDialogOpen(false); mutate(); }} />
          </DialogContent>
        </Dialog>
      </motion.div>

      {!drivers ? (
        <div className="glass flex items-center justify-center rounded-2xl py-16">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-200 border-t-amber-500" />
            <p className="text-sm text-neutral-500">Loading drivers...</p>
          </div>
        </div>
      ) : drivers.length === 0 ? (
        <div className="glass flex flex-col items-center justify-center rounded-2xl py-16">
          <p className="text-sm text-neutral-600">No drivers yet</p>
          <p className="mt-1 text-xs text-neutral-400">Add your first driver to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {drivers.map((driver: any, i: number) => (
            <motion.div
              key={driver.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
            >
              <DriverCard driver={driver} onStatusChange={() => mutate()} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
