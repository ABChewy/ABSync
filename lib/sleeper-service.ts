import {
    getLeagueMatchups,
    getLeagueRoster,
    getLeagueUsers,
    getUser,
    getUserLeagues,
  } from "./sleeper";
  
  import { getCurrentNFLWeek } from "./currentWeek";
  
  import type {
    SleeperLeague,
    SleeperLeagueUser,
    SleeperMatchup,
    SleeperRoster,
    SleeperUser,
  } from "@/types/sleeper";
  
  export async function getSleeperAccount(
    username: string
  ): Promise<SleeperUser> {
    const user = await getUser(username);
  
    return {
      user_id: user.user_id,
      username: user.username,
      display_name: user.display_name,
      avatar: user.avatar,
    };
  }
  
  export async function getSleeperLeagues(
    userId: string,
    season = "2026"
  ): Promise<SleeperLeague[]> {
    return getUserLeagues(userId, season);
  }
  
  export async function getLeagueDashboard(
    leagueId: string
  ): Promise<{
    rosters: SleeperRoster[];
    users: SleeperLeagueUser[];
    matchups: SleeperMatchup[];
  }> {
    const week = getCurrentNFLWeek();
  
    const [rosters, users, matchups] =
      await Promise.all([
        getLeagueRoster(leagueId),
        getLeagueUsers(leagueId),
        getLeagueMatchups(leagueId, week),
      ]);
  
    return {
      rosters,
      users,
      matchups,
    };
  }