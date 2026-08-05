import type { HealthStatus } from "@/types";

type HealthIndicatorProps = {
  status: HealthStatus;
  label?: string;
};

const statusStyles: Record<HealthStatus, string> = {
  green: "bg-health-green shadow-[0_0_8px_rgba(52,211,153,0.45)]",
  yellow: "bg-health-yellow shadow-[0_0_8px_rgba(251,191,36,0.45)]",
  red: "bg-health-red shadow-[0_0_8px_rgba(248,113,113,0.45)]",
};

export function HealthIndicator({ status, label }: HealthIndicatorProps) {
  return (
    <span
      className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${statusStyles[status]}`}
      aria-label={label ?? `${status} status`}
      role="img"
    />
  );
}
