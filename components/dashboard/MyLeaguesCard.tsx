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
        <PlaceholderText>Connect a league to get started.</PlaceholderText>
      </Card>
    );
  }

  return (
    <Card title="My Leagues">
      <ul className="space-y-2">
        {leagues.map((league) => (
          <li
            key={league.id}
            className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/30 px-4 py-3 transition-colors hover:bg-card-hover"
          >
            <HealthIndicator
              status={league.health}
              label={`${league.name} health`}
            />
            <div className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-foreground">
                {league.name}
              </span>
              <span className="text-xs text-muted">
                {league.totalTeams} teams · {league.season}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
