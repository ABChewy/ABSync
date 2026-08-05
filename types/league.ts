import type { HealthStatus, SleeperId } from "./common";

export type LeagueStatus =
  | "pre_draft"
  | "drafting"
  | "in_season"
  | "complete";

export interface League {
  id: string;

  /** Maps to Sleeper `league_id` when synced from the API. */
  sleeperLeagueId?: SleeperId;

  name: string;

  season: number;

  totalTeams: number;

  health: HealthStatus;

  status: LeagueStatus;

  /** Current record */
  wins: number;
  losses: number;
  ties: number;

  /** Current standing */
  rank: number;

  /** Season totals */
  pointsFor: number;
  pointsAgainst: number;

  /** Current streak (e.g. W3, L2) */
  streak: string;
}