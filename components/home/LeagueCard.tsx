import Link from "next/link";
import Image from "next/image";

type Props = {
  leagueId: string;
  leagueName: string;
  season: string;
  totalTeams: number;

  avatar?: string | null;

  teamName: string;

  wins: number;
  losses: number;
  ties: number;

  standing: number;

  pointsFor: number;
  pointsAgainst: number;
};

export function LeagueCard({
  leagueId,
  leagueName,
  season,
  totalTeams,
  avatar,
  teamName,
  wins,
  losses,
  ties,
  standing,
  pointsFor,
  pointsAgainst,
}: Props) {
  return (
    <Link
      href={`/league/${leagueId}`}
      className="block rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:border-[#4A9EFF]/50 hover:bg-white/[0.05]"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-[#4A9EFF]/15">
          {avatar ? (
            <Image
              src={`https://sleepercdn.com/avatars/${avatar}`}
              alt={leagueName}
              width={56}
              height={56}
            />
          ) : (
            <span className="text-lg font-bold text-[#4A9EFF]">
              🏈
            </span>
          )}
        </div>

        <div className="flex-1">
          <h2 className="text-lg font-semibold">
            {leagueName}
          </h2>

          <p className="text-sm text-muted">
            {teamName}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-5">
        <div>
          <div className="text-xs uppercase tracking-wide text-muted">
            Record
          </div>

          <div className="mt-1 text-xl font-bold">
            {wins}-{losses}
            {ties > 0 ? `-${ties}` : ""}
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wide text-muted">
            Standing
          </div>

          <div className="mt-1 text-xl font-bold">
            {standing}/{totalTeams}
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wide text-muted">
            Points For
          </div>

          <div className="mt-1 text-lg font-semibold">
            {pointsFor.toFixed(2)}
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wide text-muted">
            Points Against
          </div>

          <div className="mt-1 text-lg font-semibold">
            {pointsAgainst.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm text-muted">
        <span>{season}</span>

        <span>{totalTeams} Teams</span>
      </div>
    </Link>
  );
}