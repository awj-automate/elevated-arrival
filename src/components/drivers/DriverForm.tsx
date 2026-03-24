"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface DriverFormProps {
  onSuccess?: () => void;
}

export function DriverForm({ onSuccess }: DriverFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/drivers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, vehicle }),
      });

      if (!res.ok) throw new Error("Failed to create driver");

      toast.success("Driver added");
      setName("");
      setPhone("");
      setVehicle("");
      onSuccess?.();
    } catch {
      toast.error("Failed to add driver");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="driverName" className="text-xs font-medium text-neutral-600">Name</Label>
        <Input
          id="driverName"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="h-10 rounded-xl border-neutral-200 bg-neutral-50 text-neutral-800 placeholder:text-neutral-400 focus:border-amber-400 focus:ring-amber-400/20"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="driverPhone" className="text-xs font-medium text-neutral-600">Phone</Label>
        <Input
          id="driverPhone"
          placeholder="(555) 123-4567"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="h-10 rounded-xl border-neutral-200 bg-neutral-50 text-neutral-800 placeholder:text-neutral-400 focus:border-amber-400 focus:ring-amber-400/20"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="driverVehicle" className="text-xs font-medium text-neutral-600">Vehicle</Label>
        <Input
          id="driverVehicle"
          placeholder="e.g. 2024 Cadillac Escalade - Black"
          value={vehicle}
          onChange={(e) => setVehicle(e.target.value)}
          required
          className="h-10 rounded-xl border-neutral-200 bg-neutral-50 text-neutral-800 placeholder:text-neutral-400 focus:border-amber-400 focus:ring-amber-400/20"
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="self-end rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold shadow-md shadow-amber-500/15 hover:from-amber-400 hover:to-amber-500"
      >
        {isSubmitting ? "Adding..." : "Add Driver"}
      </Button>
    </form>
  );
}
