"use client";

import { useState } from "react";
import useSWR from "swr";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Search, Plane } from "lucide-react";

interface Driver {
  id: string;
  name: string;
  status: string;
}

interface JobData {
  id?: string;
  clientName: string;
  clientPhone: string;
  flightNumber: string;
  airline?: string;
  origin?: string;
  scheduledArrival?: string;
  gate?: string;
  terminal?: string;
  dropoffAddress: string;
  notes?: string;
  driverId?: string;
}

interface JobFormProps {
  job?: JobData;
  onSuccess?: () => void;
}

const fetcher = (url: string) => fetch(url).then((r) => r.json());

const inputClass = "h-10 rounded-xl border-neutral-200 bg-neutral-50 text-neutral-800 placeholder:text-neutral-400 focus:border-amber-400 focus:ring-amber-400/20";

export function JobForm({ job, onSuccess }: JobFormProps) {
  const isEditing = !!job?.id;

  const [clientName, setClientName] = useState(job?.clientName ?? "");
  const [clientPhone, setClientPhone] = useState(job?.clientPhone ?? "");
  const [flightNumber, setFlightNumber] = useState(job?.flightNumber ?? "");
  const [airline, setAirline] = useState(job?.airline ?? "");
  const [origin, setOrigin] = useState(job?.origin ?? "");
  const [scheduledArrival, setScheduledArrival] = useState(
    job?.scheduledArrival ?? ""
  );
  const [gate, setGate] = useState(job?.gate ?? "");
  const [terminal, setTerminal] = useState(job?.terminal ?? "");
  const [dropoffAddress, setDropoffAddress] = useState(
    job?.dropoffAddress ?? ""
  );
  const [notes, setNotes] = useState(job?.notes ?? "");
  const [driverId, setDriverId] = useState(job?.driverId ?? "");
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: drivers } = useSWR<Driver[]>("/api/drivers", fetcher);
  const availableDrivers =
    drivers?.filter((d) => d.status === "available") ?? [];

  async function handleFlightLookup() {
    if (!flightNumber.trim()) {
      toast.error("Enter a flight number first");
      return;
    }

    setIsLookingUp(true);
    try {
      const res = await fetch(
        `/api/flights?flight_iata=${encodeURIComponent(flightNumber.trim())}`
      );
      if (!res.ok) throw new Error("Flight not found");

      const data = await res.json();
      if (data.airline) setAirline(data.airline);
      if (data.origin) setOrigin(data.origin);
      if (data.scheduledArrival) setScheduledArrival(data.scheduledArrival);
      if (data.gate) setGate(data.gate);
      if (data.terminal) setTerminal(data.terminal);

      toast.success("Flight data loaded");
    } catch {
      toast.error("Could not find flight data");
    } finally {
      setIsLookingUp(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const body = {
      clientName,
      clientPhone,
      flightNumber,
      airline,
      origin,
      scheduledArrival,
      gate,
      terminal,
      dropoffAddress,
      notes,
      driverId: driverId || undefined,
    };

    try {
      const url = isEditing ? `/api/jobs/${job!.id}` : "/api/jobs";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Failed to save job");

      toast.success(isEditing ? "Job updated" : "Job created");
      onSuccess?.();
    } catch {
      toast.error("Failed to save job");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Flight Lookup */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="flightNumber" className="text-xs font-medium text-neutral-600">Flight Number</Label>
        <div className="flex gap-2">
          <Input
            id="flightNumber"
            placeholder="e.g. AA1234"
            value={flightNumber}
            onChange={(e) => setFlightNumber(e.target.value)}
            className={inputClass}
          />
          <Button
            type="button"
            onClick={handleFlightLookup}
            disabled={isLookingUp}
            className="rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 shrink-0"
          >
            <Search className="mr-1.5 size-4" />
            {isLookingUp ? "..." : "Lookup"}
          </Button>
        </div>
      </div>

      {/* Auto-filled flight info */}
      {airline && (
        <div className="grid grid-cols-2 gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
          <div className="flex items-center gap-2">
            <Plane className="size-3.5 text-amber-600" />
            <div>
              <p className="text-[10px] uppercase tracking-wider text-neutral-400">Airline</p>
              <p className="text-sm font-medium text-neutral-800">{airline}</p>
            </div>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-neutral-400">Origin</p>
            <p className="text-sm font-medium text-neutral-800">{origin || "—"}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-neutral-400">Scheduled</p>
            <p className="text-sm font-medium text-neutral-800">
              {scheduledArrival || "—"}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-neutral-400">Gate / Terminal</p>
            <p className="text-sm font-medium text-neutral-800">
              {gate || "—"} / {terminal || "—"}
            </p>
          </div>
        </div>
      )}

      {/* Client Info */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="clientName" className="text-xs font-medium text-neutral-600">Client Name</Label>
          <Input
            id="clientName"
            placeholder="Full name"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            required
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="clientPhone" className="text-xs font-medium text-neutral-600">Client Phone</Label>
          <Input
            id="clientPhone"
            placeholder="(555) 123-4567"
            value={clientPhone}
            onChange={(e) => setClientPhone(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* Dropoff */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="dropoffAddress" className="text-xs font-medium text-neutral-600">Dropoff Address</Label>
        <Input
          id="dropoffAddress"
          placeholder="Destination address"
          value={dropoffAddress}
          onChange={(e) => setDropoffAddress(e.target.value)}
          required
          className={inputClass}
        />
      </div>

      {/* Driver Assignment */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="driverId" className="text-xs font-medium text-neutral-600">Assign Driver</Label>
        <select
          id="driverId"
          value={driverId}
          onChange={(e) => setDriverId(e.target.value)}
          className="h-10 rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 text-sm text-neutral-800 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
        >
          <option value="">Unassigned</option>
          {availableDrivers.map((driver) => (
            <option key={driver.id} value={driver.id}>
              {driver.name}
            </option>
          ))}
        </select>
      </div>

      {/* Notes */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="notes" className="text-xs font-medium text-neutral-600">Notes</Label>
        <Textarea
          id="notes"
          placeholder="Special instructions, luggage count, etc."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className="rounded-xl border-neutral-200 bg-neutral-50 text-neutral-800 placeholder:text-neutral-400 focus:border-amber-400 focus:ring-amber-400/20"
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="self-end rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold shadow-md shadow-amber-500/15 hover:from-amber-400 hover:to-amber-500"
      >
        {isSubmitting
          ? "Saving..."
          : isEditing
            ? "Update Job"
            : "Create Job"}
      </Button>
    </form>
  );
}
