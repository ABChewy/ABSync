import { getLeagueMatchups } from "./sleeper";

export async function getMatchups(
  leagueId: string,
  week: number
) {
  return getLeagueMatchups(leagueId, week);
}