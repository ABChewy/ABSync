import type {
    SleeperLeagueUser,
    SleeperMatchup,
    SleeperRoster,
  } from "@/types/sleeper";
  
  import type {
    DashboardMatchup,
  } from "@/types/dashboard";
  
  export function getStanding(
    roster: SleeperRoster,
    rosters: SleeperRoster[]
  ) {
    const sorted = [...rosters].sort((a, b) => {
      const winsA = a.settings?.wins ?? 0;
      const winsB = b.settings?.wins ?? 0;
  
      if (winsA !== winsB) {
        return winsB - winsA;
      }
  
      const pfA =
        (a.settings?.fpts ?? 0) +
        ((a.settings?.fpts_decimal ?? 0) / 100);
  
      const pfB =
        (b.settings?.fpts ?? 0) +
        ((b.settings?.fpts_decimal ?? 0) / 100);
  
      return pfB - pfA;
    });
  
    return (
      sorted.findIndex(
        (r) => r.roster_id === roster.roster_id
      ) + 1
    );
  }
  
  export function getMatchup(
    roster: SleeperRoster,
    rosters: SleeperRoster[],
    users: SleeperLeagueUser[],
    matchups: SleeperMatchup[]
  ): DashboardMatchup | null {
  
    const myMatchup = matchups.find(
      (m) => m.roster_id === roster.roster_id
    );
  
    if (!myMatchup) {
      return null;
    }
  
    const opponentMatchup = matchups.find(
      (m) =>
        m.matchup_id === myMatchup.matchup_id &&
        m.roster_id !== roster.roster_id
    );
  
    if (!opponentMatchup) {
      return null;
    }
  
    const opponentRoster = rosters.find(
      (r) => r.roster_id === opponentMatchup.roster_id
    );
  
    const opponentUser = users.find(
      (u) => u.user_id === opponentRoster?.owner_id
    );
  
    return {
      opponentRosterId: opponentMatchup.roster_id,
  
      opponentName:
        opponentUser?.metadata?.team_name ??
        opponentUser?.display_name ??
        `Roster ${opponentMatchup.roster_id}`,
  
      myPoints: myMatchup.points,
  
      opponentPoints: opponentMatchup.points,
    };
  }