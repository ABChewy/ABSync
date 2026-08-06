import type { SleeperPlayer } from "@/types/sleeper";

type Props = {
  player: SleeperPlayer;
  slot: string;
};

export function LineupSlot({
  player,
  slot,
}: Props) {
  const position =
    player.fantasy_positions?.[0] ??
    player.position ??
    "--";

  const statusColor = player.injury_status
    ? "text-yellow-400"
    : player.active
      ? "text-green-400"
      : "text-red-400";

  const statusText = player.injury_status
    ? player.injury_status
    : player.active
      ? "Active"
      : "Inactive";

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:bg-white/[0.05]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 rounded-lg bg-[#4A9EFF]/15 py-2 text-center text-xs font-bold text-[#4A9EFF]">
            {slot}
          </div>

          <div>
            <div className="font-semibold">
              {player.full_name}
            </div>

            <div className="mt-1 text-sm text-muted">
              {position} • {player.team}
            </div>
          </div>
        </div>

        {player.number && (
          <div className="text-sm text-muted">
            #{player.number}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs">
        <span className="text-muted">
          Age {player.age ?? "--"} • Exp {player.years_exp ?? "--"}
        </span>

        <span className={statusColor}>
          {statusText}
        </span>
      </div>
    </div>
  );
}