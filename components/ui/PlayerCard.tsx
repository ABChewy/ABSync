import type { SleeperPlayer } from "@/types/sleeper";

type Props = {
  player: SleeperPlayer;
};

export function PlayerCard({
  player,
}: Props) {
  const position =
    player.fantasy_positions?.join("/") ??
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
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-base">
            {player.full_name}
          </h3>

          <p className="mt-1 text-sm text-muted">
            {position} • {player.team}
          </p>
        </div>

        {player.number && (
          <span className="rounded-lg border border-white/10 px-2 py-1 text-xs text-muted">
            #{player.number}
          </span>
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