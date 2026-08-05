import { User } from "lucide-react";

type PlayerCardProps = {
  name: string;
  position: string;
  team?: string;
  injury?: string;
};

export function PlayerCard({
  name,
  position,
  team,
  injury,
}: PlayerCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:bg-white/[0.05]">
      <div className="rounded-xl bg-[#4A9EFF]/10 p-3">
        <User
          size={22}
          className="text-[#4A9EFF]"
        />
      </div>

      <div className="flex-1">
        <p className="font-semibold">
          {name}
        </p>

        <p className="text-sm text-muted">
          {team ? `${team} • ` : ""}
          {position}
        </p>
      </div>

      {injury && (
        <span className="rounded-full bg-red-500/15 px-2 py-1 text-xs font-medium text-red-400">
          {injury}
        </span>
      )}
    </div>
  );
}