type Priority = "critical" | "high" | "medium" | "low" | "complete";

type PriorityBadgeProps = {
  priority: Priority;
};

const styles: Record<
  Priority,
  {
    label: string;
    dot: string;
    className: string;
  }
> = {
  critical: {
    label: "Critical",
    dot: "🔴",
    className: "bg-red-500/15 text-red-400 border border-red-500/25",
  },
  high: {
    label: "High",
    dot: "🟠",
    className: "bg-orange-500/15 text-orange-400 border border-orange-500/25",
  },
  medium: {
    label: "Medium",
    dot: "🟡",
    className: "bg-yellow-500/15 text-yellow-300 border border-yellow-500/25",
  },
  low: {
    label: "Low",
    dot: "🔵",
    className: "bg-blue-500/15 text-blue-400 border border-blue-500/25",
  },
  complete: {
    label: "Complete",
    dot: "🟢",
    className: "bg-green-500/15 text-green-400 border border-green-500/25",
  },
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const style = styles[priority];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${style.className}`}
    >
      <span>{style.dot}</span>
      <span>{style.label}</span>
    </span>
  );
}