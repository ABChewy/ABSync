import { AppCard } from "@/components/ui/AppCard";
import { StatTile } from "./StatTile";

type FantasyPulseProps = {
  connectedLeagues: number;
  projectedWins: number;
  injuryAlerts: number;
  tradeOffers: number;
};

export function FantasyPulse({
  connectedLeagues,
  projectedWins,
  injuryAlerts,
  tradeOffers,
}: FantasyPulseProps) {
  const greeting = (() => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  })();

  const updated = new Date().toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <AppCard className="relative overflow-hidden p-6">

      <div className="absolute inset-0 bg-gradient-to-br from-[#4A9EFF]/20 via-transparent to-transparent" />

      <div className="relative">

        <p className="text-sm text-slate-400">
          {greeting} 👋
        </p>

        <h1 className="mt-2 text-4xl font-bold">
          Fantasy Pulse
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Updated {updated}
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4">

          <StatTile
            icon="🏆"
            label="Leagues"
            value={connectedLeagues}
          />

          <StatTile
            icon="📈"
            label="Projected Wins"
            value={projectedWins}
            valueColor="text-green-400"
          />

          <StatTile
            icon="🚑"
            label="Injuries"
            value={injuryAlerts}
            valueColor="text-yellow-400"
          />

          <StatTile
            icon="🤝"
            label="Trades"
            value={tradeOffers}
            valueColor="text-blue-400"
          />

        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-black/20 p-5">

          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Today's Focus
          </p>

          <p className="mt-4 text-base leading-7 text-slate-200">
            You're projected to win
            <span className="font-semibold text-white">
              {" "}2 of your 3{" "}
            </span>
            matchups this week.

            Keep an eye on injury reports before kickoff,
            and don't forget waivers process tonight.
          </p>

        </div>

      </div>

    </AppCard>
  );
}