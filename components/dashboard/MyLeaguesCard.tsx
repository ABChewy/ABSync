import { Card } from "@/components/ui/Card";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { HealthIndicator } from "@/components/ui/HealthIndicator";
import type { League } from "@/types";

type MyLeaguesCardProps = {
  leagues: League[];
};

export function MyLeaguesCard({ leagues }: MyLeaguesCardProps) {
  if (leagues.length === 0) {
    return (
      <Card title="My Leagues">
        <PlaceholderText>
          Connect a league to get started.
        </PlaceholderText>
      </Card>
    );
  }

  return (
    <Card title="My Leagues">
      <div className="space-y-4">
        {leagues.map((league) => (
          <div
            key={league.id}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-200 hover:border-[#4A9EFF]/40 hover:bg-white/[0.05]"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xl">🏆</span>

                <div>
                  <h3 className="font-semibold">
                    {league.name}
                  </h3>

                  <p className="text-xs text-muted">
                    {league.totalTeams} Teams • {league.season}
                  </p>
                </div>
              </div>

              <HealthIndicator
                status={league.health}
                label={`${league.name} health`}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">

              <div>
                <p className="text-muted">Record</p>
                <p className="font-semibold">7-3</p>
              </div>

              <div>
                <p className="text-muted">Standing</p>
                <p className="font-semibold">2nd</p>
              </div>

              <div>
                <p className="text-muted">Points For</p>
                <p className="font-semibold">1,482.6</p>
              </div>

              <div>
                <p className="text-muted">Trend</p>
                <p className="font-semibold text-green-400">
                  ▲ Won 3
                </p>
              </div>

            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}