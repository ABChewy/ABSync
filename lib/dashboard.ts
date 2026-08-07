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
      matchups: SleeperMatchup[],
      context?: { leagueId?: string; leagueName?: string; week?: number }
    ): DashboardMatchup | null {
  
    const myMatchup = matchups.find(
      (m) => m.roster_id === roster.roster_id
    );
  
    if (!myMatchup) {
      return null;
    }
  
    const opponentMatchup = matchups.find(
      (m) =>
        m.matchup_id === myMatchup?.matchup_id &&
        m.roster_id !== roster.roster_id
    );

    // eslint-disable-next-line no-console
    console.log("MY MATCHUP", {
      leagueId: context?.leagueId,
      leagueName: context?.leagueName,
      week: context?.week,
      rosterId: roster.roster_id,
      matchupId: myMatchup?.matchup_id ?? null,
      payload: myMatchup ?? null,
    });
    // eslint-disable-next-line no-console
    console.log("OPPONENT MATCHUP", {
      leagueId: context?.leagueId,
      leagueName: context?.leagueName,
      week: context?.week,
      rosterId: opponentMatchup?.roster_id ?? null,
      matchupId: opponentMatchup?.matchup_id ?? null,
      payload: opponentMatchup ?? null,
    });

    // eslint-disable-next-line no-console
    console.log("MY MATCHUP", myMatchup);
    // eslint-disable-next-line no-console
    console.log("OPPONENT MATCHUP", opponentMatchup);
  
    if (!opponentMatchup) {
      return null;
    }
  
    const opponentRoster = rosters.find(
      (r) => r.roster_id === opponentMatchup.roster_id
    );
  
    const opponentUser = users.find(
      (u) => u.user_id === opponentRoster?.owner_id
    );
  
    const result: DashboardMatchup = {
      opponentRosterId: opponentMatchup.roster_id,
      opponentAvatar:
        opponentUser?.avatar ?? null,
  
      opponentName:
        opponentUser?.metadata?.team_name ??
        opponentUser?.display_name ??
        `Roster ${opponentMatchup.roster_id}`,
  
      status:
        myMatchup.status ?? opponentMatchup.status,
  
      kickoffTime:
        myMatchup.start_time ?? opponentMatchup.start_time,
  
      projectedMyPoints:
        myMatchup.projected_points,
  
      projectedOpponentPoints:
        opponentMatchup.projected_points,
  
      winProbability:
        myMatchup.probability ?? opponentMatchup.probability,
  
      myPoints: myMatchup.points,
  
      opponentPoints: opponentMatchup.points,
    };

    // eslint-disable-next-line no-console
    console.log("FINAL DASHBOARD MATCHUP", {
      leagueId: context?.leagueId,
      leagueName: context?.leagueName,
      week: context?.week,
      rosterId: roster.roster_id,
      matchupId: myMatchup?.matchup_id ?? opponentMatchup?.matchup_id ?? null,
      payload: result,
    });

    // summary
    // eslint-disable-next-line no-console
    console.log("SUMMARY", {
      status: result.status ? "FOUND" : "MISSING",
      projected_points: (Number.isFinite(result.projectedMyPoints ?? NaN) || Number.isFinite(result.projectedOpponentPoints ?? NaN)) ? "FOUND" : "MISSING",
      probability: Number.isFinite(result.winProbability ?? NaN) ? "FOUND" : "MISSING",
      start_time: result.kickoffTime ? "FOUND" : "MISSING",
      points: (Number.isFinite(result.myPoints ?? NaN) || Number.isFinite(result.opponentPoints ?? NaN)) ? "FOUND" : "MISSING",
    });

    return result;
  }