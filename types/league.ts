import type { HealthStatus, SleeperId } from "./common";

export type LeagueStatus = "pre_draft" | "drafting" | "in_season" | "complete";

export interface League {
  id: string;
  /** Maps to Sleeper `league_id` when synced from the API. */
  sleeperLeagueId?: SleeperId;
  name: string;
  season: number;
  totalTeams: number;
  health: HealthStatus;
  status: LeagueStatus;
}
