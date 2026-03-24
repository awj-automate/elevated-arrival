import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { JOB_STATUS_LABELS, JOB_STATUS_COLORS } from "@/lib/constants";

interface JobStatusBadgeProps {
  status: string;
}

export function JobStatusBadge({ status }: JobStatusBadgeProps) {
  return (
    <Badge
      className={cn(
        "rounded-md text-[11px] font-medium",
        JOB_STATUS_COLORS[status] ?? "bg-neutral-500/15 text-neutral-400"
      )}
    >
      {JOB_STATUS_LABELS[status] ?? status}
    </Badge>
  );
}
