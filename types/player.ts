import type { SleeperId } from "./common";

export type PlayerStatus =
  | "Active"
  | "Inactive"
  | "IR"
  | "PUP"
  | "Suspended"
  | "Unknown";

export interface Player {
  id: string;
  /** Maps to Sleeper `player_id` when synced from the API. */
  sleeperPlayerId?: SleeperId;
  firstName: string;
  lastName: string;
  position: string;
  /** NFL team abbreviation; null when not on a roster. */
  nflTeam: string | null;
  status: PlayerStatus;
  /** Maps to Sleeper `injury_status` (e.g. Questionable, Out). */
  injuryStatus?: string | null;
}
