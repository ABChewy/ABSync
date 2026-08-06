type StatTileProps = {
  label: string;
  value: string | number;
  icon: string;
  valueColor?: string;
};

export function StatTile({
  label,
  value,
  icon,
  valueColor = "text-white",
}: StatTileProps) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-sm
        p-4
        transition-all
        duration-200
        hover:bg-white/10
        hover:border-[#4A9EFF]/40
      "
    >
      <div className="flex items-center justify-between">
        <span className="text-xl">{icon}</span>

        <span
          className={`text-2xl font-bold ${valueColor}`}
        >
          {value}
        </span>
      </div>

      <p className="mt-3 text-xs uppercase tracking-wider text-slate-400">
        {label}
      </p>
    </div>
  );
}