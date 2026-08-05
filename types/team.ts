import type { SleeperId } from "./common";

export interface Team {
  id: string;
  /** Maps to Sleeper `roster_id` when synced from the API. */
  sleeperRosterId?: SleeperId;
  /** Maps to Sleeper `owner_id`. */
  sleeperOwnerId?: SleeperId;
  leagueId: string;
  name: string;
  ownerName: string;
  wins: number;
  losses: number;
  ties: number;
  pointsFor: number;
}
