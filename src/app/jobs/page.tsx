"use client";

import { useState } from "react";
import useSWR from "swr";
import { format, parseISO } from "date-fns";
import { Plus, Search, ChevronRight, MapPin, Phone, StickyNote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { JobStatusBadge } from "@/components/jobs/JobStatusBadge";
import { JobForm } from "@/components/jobs/JobForm";
import { motion, AnimatePresence } from "framer-motion";

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function JobsPage() {
  const { data: jobs, mutate } = useSWR("/api/jobs", fetcher, { refreshInterval: 30000 });
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);

  const filtered = jobs?.filter((job: Record<string, string>) =>
    job.clientName?.toLowerCase().includes(search.toLowerCase()) ||
    job.flightNumber?.toLowerCase().includes(search.toLowerCase()) ||
    job.dropoffAddress?.toLowerCase().includes(search.toLowerCase())
  ) ?? [];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="font-heading text-3xl font-semibold text-neutral-900">Jobs</h1>
          <p className="mt-1.5 text-sm text-neutral-500">Manage client pickups and assignments</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={
            <Button className="rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold shadow-md shadow-amber-500/15 hover:from-amber-400 hover:to-amber-500 hover:shadow-lg hover:shadow-amber-500/20 hover:-translate-y-0.5 transition-all active:translate-y-0" />
          }>
            <Plus className="mr-2 h-4 w-4" /> New Job
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] bg-white rounded-2xl border border-neutral-200 shadow-xl">
            <DialogHeader>
              <DialogTitle className="font-heading text-lg text-neutral-900">Create New Job</DialogTitle>
            </DialogHeader>
            <JobForm onSuccess={() => { setDialogOpen(false); mutate(); }} />
          </DialogContent>
        </Dialog>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass overflow-hidden rounded-2xl"
      >
        <div className="border-b border-neutral-100 px-6 py-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <Input
              placeholder="Search by client, flight, or address..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-10 h-10 rounded-xl border-neutral-200 bg-neutral-50 text-neutral-800 placeholder:text-neutral-400 focus:border-amber-400 focus:ring-amber-400/20"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-100">
                {["Client", "Flight", "Arrival", "Dropoff", "Driver", "Status", ""].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-neutral-400 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-neutral-500 py-16">
                    {jobs ? "No jobs found" : "Loading..."}
                  </td>
                </tr>
              ) : (
                filtered.map((job: Record<string, unknown>, i: number) => {
                  const isExpanded = expandedJob === (job.id as string);
                  return (
                    <motion.tr
                      key={job.id as string}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      onClick={() => setExpandedJob(isExpanded ? null : job.id as string)}
                      className={`border-b border-neutral-100 cursor-pointer transition-all duration-200 ${isExpanded ? "bg-amber-50/40" : "hover:bg-neutral-50"}`}
                    >
                      <td className="px-4 py-3 font-medium text-neutral-800 whitespace-nowrap">{job.clientName as string}</td>
                      <td className="px-4 py-3 font-mono text-neutral-600 whitespace-nowrap">{(job.flightNumber as string) || "—"}</td>
                      <td className="px-4 py-3 tabular-nums text-neutral-600 whitespace-nowrap">
                        {job.scheduledArrival ? format(parseISO(job.scheduledArrival as string), "MMM d, h:mm a") : "—"}
                      </td>
                      <td className="px-4 py-3 text-neutral-600 whitespace-nowrap max-w-[250px] truncate">{job.dropoffAddress as string}</td>
                      <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">
                        {(job.driver as Record<string, string>)?.name || <span className="text-neutral-400">Unassigned</span>}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <JobStatusBadge status={job.status as string} />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <motion.div animate={{ rotate: isExpanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
                          <ChevronRight className="size-4 text-neutral-400" />
                        </motion.div>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>

          <AnimatePresence>
            {expandedJob && filtered.find((j: Record<string, unknown>) => j.id === expandedJob) && (() => {
              const job = filtered.find((j: Record<string, unknown>) => j.id === expandedJob)!;
              return (
                <motion.div
                  key={expandedJob}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden border-t border-amber-200 bg-amber-50/30"
                >
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-5 p-6">
                    <div className="flex items-start gap-2.5">
                      <div className="rounded-lg bg-blue-50 p-2"><Phone className="size-3.5 text-blue-600" /></div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-neutral-400">Phone</p>
                        <p className="text-sm font-medium text-neutral-800">{(job.clientPhone as string) || "—"}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <div className="rounded-lg bg-violet-50 p-2"><MapPin className="size-3.5 text-violet-600" /></div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-neutral-400">Full Address</p>
                        <p className="text-sm font-medium text-neutral-800">{job.dropoffAddress as string}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <div className="rounded-lg bg-amber-50 p-2"><StickyNote className="size-3.5 text-amber-600" /></div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-neutral-400">Notes</p>
                        <p className="text-sm font-medium text-neutral-800">{(job.notes as string) || "No notes"}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-neutral-400">Pickup</p>
                      <p className="text-sm font-medium text-neutral-800">{(job.pickupLocation as string) || "BNA"}</p>
                      <p className="text-xs text-neutral-500 mt-0.5">Nashville Intl</p>
                    </div>
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
