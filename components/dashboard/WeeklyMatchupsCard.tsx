import { Card } from "@/components/ui/Card";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { getLeagueName, getTeamName } from "@/lib/data";
import type { League, Matchup, Team } from "@/types";

type WeeklyMatchupsCardProps = {
  matchups: Matchup[];
  teams: Team[];
  leagues: League[];
};

export function WeeklyMatchupsCard({
  matchups,
  teams,
  leagues,
}: WeeklyMatchupsCardProps) {
  if (matchups.length === 0) {
    return (
      <Card title="Weekly Matchups">
        <PlaceholderText>Your weekly matchups will appear here.</PlaceholderText>
      </Card>
    );
  }

  return (
    <Card title="Weekly Matchups">
      <ul className="space-y-2">
        {matchups.map((matchup) => (
          <li
            key={matchup.id}
            className="rounded-xl border border-border/60 bg-background/30 px-4 py-3"
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted">
              {getLeagueName(matchup.leagueId, leagues)} · Week {matchup.week}
            </p>
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="font-medium text-foreground">
                {getTeamName(matchup.awayTeamId, teams)}
              </span>
              <span className="text-xs text-muted">vs</span>
              <span className="font-medium text-foreground">
                {getTeamName(matchup.homeTeamId, teams)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
