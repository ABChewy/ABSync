export type MatchupStatus = "scheduled" | "in_progress" | "final";

export interface Matchup {
  id: string;
  leagueId: string;
  week: number;
  homeTeamId: string;
  awayTeamId: string;
  homePoints: number | null;
  awayPoints: number | null;
  status: MatchupStatus;
}
