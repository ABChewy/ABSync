import Image from "next/image";
import Link from "next/link";

import type { DashboardMatchup } from "@/types/dashboard";
import { AppCard } from "@/components/ui/AppCard";
import { StandingBadge } from "./StandingBadge";

type PremiumLeagueCardProps = {
  leagueId: string;
  leagueName: string;
  teamName: string;

  avatar?: string | null;
  teamAvatar?: string | null;
  streak?: string | null;

  wins: number;
  losses: number;
  ties: number;

  standing: number;
  totalTeams: number;

  pointsFor: number;
  pointsAgainst: number;

  matchup: DashboardMatchup | null;
};

export function PremiumLeagueCard({
  leagueId,
  leagueName,
  teamName,
  avatar,
  wins,
  losses,
  ties,
  standing,
  totalTeams,
  pointsFor,
  pointsAgainst,
  teamAvatar,
  streak,
  matchup,
}: PremiumLeagueCardProps) {
  const safeWins = Number.isFinite(wins) ? wins : 0;
  const safeLosses = Number.isFinite(losses) ? losses : 0;
  const safeTies = Number.isFinite(ties) ? ties : 0;
  const formattedPointsFor = Number.isFinite(pointsFor) ? pointsFor.toFixed(2) : "0.00";
  const formattedPointsAgainst = Number.isFinite(pointsAgainst) ? pointsAgainst.toFixed(2) : "0.00";
  const record = `${safeWins}-${safeLosses}${safeTies > 0 ? `-${safeTies}` : ""}`;
  const matchupExists = Boolean(matchup);
  const opponentName = matchup?.opponentName ?? "Opponent";
  const opponentAvatar = matchup?.opponentAvatar ?? null;
  const opponentInitials = opponentName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((segment) => segment.charAt(0).toUpperCase())
    .join("");
  const myScoreText = matchupExists ? String(matchup?.myPoints ?? 0) : "-";
  const oppScoreText = matchupExists ? String(matchup?.opponentPoints ?? 0) : "-";
  const projectedLabel =
    matchup && Number.isFinite(matchup.projectedMyPoints ?? NaN) && Number.isFinite(matchup.projectedOpponentPoints ?? NaN)
      ? `Projected ${matchup.projectedMyPoints?.toFixed(1)} / ${matchup.projectedOpponentPoints?.toFixed(1)}`
      : null;
  const rawStatus = (matchup?.status ?? "").toString().toLowerCase();
  const statusLabel = rawStatus
    ? rawStatus.includes("progress") || rawStatus === "live"
      ? "LIVE"
      : rawStatus.includes("final") || rawStatus === "finished" || rawStatus === "complete"
      ? "FINAL"
      : "SCHEDULED"
    : "SCHEDULED";
  const kickoffLabel = matchup?.kickoffTime
    ? new Date(matchup.kickoffTime * (matchup.kickoffTime < 1e12 ? 1000 : 1)).toLocaleString([], {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "TBD";
  const computeProbability = () => {
    if (!matchup) return 50;
    if (Number.isFinite(matchup.winProbability ?? NaN)) {
      return Math.round(Math.max(0, Math.min(100, matchup.winProbability!)));
    }

    const projMy = matchup.projectedMyPoints;
    const projOp = matchup.projectedOpponentPoints;

    if (Number.isFinite(projMy ?? NaN) && Number.isFinite(projOp ?? NaN)) {
      const diff = (projMy ?? 0) - (projOp ?? 0);
      // logistic mapping of diff -> probability, k tuned for reasonable slope
      const k = 0.09;
      const p = 1 / (1 + Math.exp(-k * diff));
      return Math.round(Math.max(0, Math.min(100, p * 100)));
    }

    if (Number.isFinite(matchup.myPoints ?? NaN) && Number.isFinite(matchup.opponentPoints ?? NaN)) {
      const diff = (matchup.myPoints ?? 0) - (matchup.opponentPoints ?? 0);
      const p = 50 + diff * 3; // simple live heuristic
      return Math.round(Math.max(0, Math.min(100, p)));
    }

    return 50;
  };

  const displayProbability = computeProbability();
  const lossPct = 100 - displayProbability;
  const probabilityHue =
    displayProbability <= 50
      ? (displayProbability / 50) * 60
      : 60 + ((displayProbability - 50) / 50) * 60;
  const mainColor = `hsl(${probabilityHue}, 85%, 47%)`;
  const probabilityGlowColor = `hsla(${probabilityHue}, 85%, 55%, 0.22)`;
  const streakInfo = (() => {
    if (!streak) {
      return {
        label: "Streak: 0",
        color: "#fbbf24",
      };
    }

    const match = streak.match(/^([WL])(\d+)$/i);

    if (!match) {
      return {
        label: "Streak: 0",
        color: "#fbbf24",
      };
    }

    const type = match[1].toUpperCase();
    const count = Number(match[2]);

    if (count === 0) {
      return {
        label: "Streak: 0",
        color: "#94a3b8",
      };
    }

    const noun =
      count === 1
        ? type === "W"
          ? "Win"
          : "Loss"
        : type === "W"
        ? "Wins"
        : "Losses";

    return {
      label: `Streak: ${count} ${noun}`,
      color: type === "W" ? "#34d399" : "#f87171",
    };
  })();
  const leagueInitials = leagueName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((segment) => segment.charAt(0).toUpperCase())
    .join("");
  const teamInitials = teamName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((segment) => segment.charAt(0).toUpperCase())
    .join("");

  return (
    <Link href={`/league/${leagueId}`} className="block">
      <AppCard className="overflow-hidden p-6">

        <div className="flex items-start gap-4">

          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-[#4A9EFF]/15">

            {avatar ? (
              <Image
                src={`https://sleepercdn.com/avatars/${avatar}`}
                alt={leagueName}
                width={64}
                height={64}
              />
            ) : (
              <span className="text-3xl">🏈</span>
            )}

          </div>

          <div className="flex-1">

            <div className="flex items-start justify-between gap-4">

              <div>
                <h2 className="text-xl font-bold">
                  {leagueName}
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  {teamName}
                </p>
              </div>

              <StandingBadge
                standing={standing}
                totalTeams={totalTeams}
              />

            </div>

          </div>

        </div>

        <div className="mt-8 flex items-center justify-between gap-8">

          <div>

            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Record
            </p>

            <div className="mt-2 text-4xl font-semibold leading-tight">
              {record}
            </div>

          </div>

          {/* Streak aligned with stats: label style matches PF/PA, value right-aligned and colorized */}

          <div className="flex items-center gap-8 text-right">

            <div>
              <div className="text-xs uppercase tracking-widest text-slate-500">PF</div>
              <div className="mt-1 text-lg font-semibold">{formattedPointsFor}</div>
            </div>

            <div>
              <div className="text-xs uppercase tracking-widest text-slate-500">PA</div>
              <div className="mt-1 text-lg font-semibold">{formattedPointsAgainst}</div>
            </div>

            <div className="flex flex-col items-end">
              <div className="text-xs uppercase tracking-widest text-slate-500">Streak</div>
              <div className="mt-1 text-lg font-semibold" style={{ color: streakInfo.color }}>{streakInfo.label.replace('Streak: ', '')}</div>
            </div>

          </div>

        </div>

<section className="mt-4 rounded-[2rem] border border-white/10 bg-slate-950/70 p-4 sm:p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Weekly Matchup</p>
                {/* Projected scores row */}
                <div className="mt-1 text-sm text-slate-300">
                  <div className="text-xs uppercase tracking-widest text-slate-500">Proj. Scr</div>
                  <div className="mt-1 flex items-center justify-between text-sm font-semibold">
                    <span className={Number.isFinite(matchup?.projectedMyPoints ?? NaN) && Number.isFinite(matchup?.projectedOpponentPoints ?? NaN) ? ( ( (matchup!.projectedMyPoints ?? 0) > (matchup!.projectedOpponentPoints ?? 0) ) ? 'text-emerald-400' : ( (matchup!.projectedMyPoints ?? 0) < (matchup!.projectedOpponentPoints ?? 0) ) ? 'text-rose-400' : 'text-amber-300' ) : 'text-white'}>{Number.isFinite(matchup?.projectedMyPoints ?? NaN) ? (matchup!.projectedMyPoints!.toFixed(1)) : '0.0'}</span>
                    <span className={Number.isFinite(matchup?.projectedMyPoints ?? NaN) && Number.isFinite(matchup?.projectedOpponentPoints ?? NaN) ? ( ( (matchup!.projectedOpponentPoints ?? 0) > (matchup!.projectedMyPoints ?? 0) ) ? 'text-emerald-400' : ( (matchup!.projectedOpponentPoints ?? 0) < (matchup!.projectedMyPoints ?? 0) ) ? 'text-rose-400' : 'text-amber-300' ) : 'text-white'}>{Number.isFinite(matchup?.projectedOpponentPoints ?? NaN) ? (matchup!.projectedOpponentPoints!.toFixed(1)) : '0.0'}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-300">{matchupExists ? `Kickoff ${kickoffLabel}` : "Matchup information coming next"}</p>
                </div>
              </div>
              <div
                className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] shadow-inner shadow-black/20"
                style={{
                  background: statusLabel === "LIVE" ? "#10b981" : statusLabel === "FINAL" ? "#334155" : "rgba(15,23,42,0.7)",
                  color: statusLabel === "LIVE" ? "#071429" : "#f8fafc",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                {statusLabel}
              </div>
            </div>

            <div className="mt-3 flex justify-center">
              <div className="w-full min-w-[22rem] max-w-[30rem] rounded-[1.75rem] bg-slate-900/70 p-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-slate-900/60 text-lg font-semibold text-white shadow-inner shadow-black/20">
                    {teamAvatar ? (
                      <Image
                        src={`https://sleepercdn.com/avatars/${teamAvatar}`}
                        alt={teamName}
                        width={80}
                        height={80}
                        className="object-cover w-full h-full rounded-full"
                      />
                    ) : (
                      <span className="text-xl">{teamInitials || "T"}</span>
                    )}
                  </div>
                    <p className="mt-1 text-base font-semibold text-white">{teamName}</p>
                  </div>

                        <div className="flex flex-col items-center gap-3">
                    <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-slate-900/60 text-lg font-semibold text-white shadow-inner shadow-black/20">
                      {opponentAvatar ? (
                        <Image
                          src={`https://sleepercdn.com/avatars/${opponentAvatar}`}
                          alt={opponentName}
                          width={80}
                          height={80}
                          className="object-cover w-full h-full rounded-full"
                        />
                      ) : (
                        <span className="text-xl">{opponentInitials || "OP"}</span>
                      )}
                    </div>
                    <p className="mt-1 text-base font-semibold text-white">{opponentName}</p>
                  </div>
                </div>

                {projectedLabel ? (
                  <div className="mt-5 rounded-2xl bg-white/5 px-3 py-2 text-xs text-slate-400">{projectedLabel}</div>
                ) : null}

                <div className="mt-4">
                  <div className="relative h-2 overflow-hidden rounded-full bg-white/8">
                      {/* Filled portion: single color determined by probability */}
                      <div
                        className="absolute left-0 top-0 bottom-0 rounded-full transition-all duration-900 ease-out"
                        style={{
                          width: `${displayProbability}%`,
                          background: mainColor,
                          boxShadow: `0 6px 20px ${probabilityGlowColor}`,
                          minWidth: "2%",
                        }}
                      />

                      {/* Sheen overlay that travels across the filled area */}
                      <div className="absolute left-0 top-0 bottom-0 pointer-events-none overflow-hidden">
                        <div className="probability-sheen" style={{ width: '40%', height: '100%', transformOrigin: 'left' }} />
                      </div>

                      {/* Thin ticker marking exact probability */}
                      <div
                        className="absolute top-1/2"
                        style={{
                          left: `${displayProbability}%`,
                          transform: 'translate(-50%, -50%)',
                          transition: 'left 900ms ease',
                        }}
                      >
                        <div style={{ width: 4, height: 14, borderRadius: 8, background: 'white', boxShadow: '0 2px 8px rgba(255,255,255,0.9)', opacity: 0.95 }} />
                      </div>
                    </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                    <span>{displayProbability}%</span>
                    <span>{lossPct}%</span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-6 text-center">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Score</p>
                    <p className="mt-2 text-4xl font-semibold text-white">{myScoreText}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Opp Score</p>
                    <p className="mt-2 text-4xl font-semibold text-slate-200">{oppScoreText}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Kickoff {kickoffLabel}</p>
            <span className="inline-flex items-center justify-center rounded-2xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 transition duration-200 hover:bg-sky-400">
              View League
            </span>
          </div>

      </AppCard>
    </Link>
  );
}