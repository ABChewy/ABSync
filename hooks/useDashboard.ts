"use client";

import { useEffect, useState } from "react";

import { getLeagueDashboard } from "@/lib/sleeper-service";
import { getCurrentNFLWeek } from "@/lib/currentWeek";

import {
  getMatchup,
  getStanding,
} from "@/lib/dashboard";

import { useSleeper } from "./useSleeper";

import type {
  DashboardLeagueData,
} from "@/types/dashboard";

export function useDashboard() {
  // Development probe: confirm hook executes when dashboard renders
  // eslint-disable-next-line no-console
  console.log("useDashboard() CALLED");
  const {
    connected,
    loading: sleeperLoading,
    user,
    leagues,
  } = useSleeper();

  const [dashboardLeagues, setDashboardLeagues] =
    useState<DashboardLeagueData[]>([]);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    if (!connected || !user) {
      setDashboardLeagues([]);
      return;
    }

    async function load() {
      setLoading(true);

      try {
        const results: DashboardLeagueData[] = [];

        for (const league of leagues) {
          // eslint-disable-next-line no-console
          console.log("BEFORE getLeagueDashboard", league.league_id);
          const {
            rosters,
            users,
            matchups,
          } = await getLeagueDashboard(
            league.league_id
          );
          // eslint-disable-next-line no-console
          console.log("AFTER getLeagueDashboard", league.league_id);

            const week = getCurrentNFLWeek();
            // eslint-disable-next-line no-console
            console.groupCollapsed(`DEBUG MATCHUP - ${league.name} (${league.league_id})`);
            // eslint-disable-next-line no-console
            console.log("CURRENT WEEK", week);
            // eslint-disable-next-line no-console
            console.log("RAW MATCHUPS", {
              leagueId: league.league_id,
              leagueName: league.name,
              week,
              rosterCount: rosters?.length ?? 0,
              usersCount: users?.length ?? 0,
              matchupsCount: matchups?.length ?? 0,
              matchupsPayload: matchups,
            });

          const roster =
            rosters.find(
              (r) =>
                r.owner_id === user.user_id
            ) ?? rosters[0];

          const owner =
            users.find(
              (u) =>
                u.user_id === roster.owner_id
            );

          results.push({
            leagueId: league.league_id,

            leagueName: league.name,

            season: league.season,

            avatar: league.avatar,
            teamAvatar: owner?.avatar ?? null,
            streak: null,

            totalTeams:
              league.total_rosters,

            teamName:
              owner?.metadata?.team_name ??
              owner?.display_name ??
              "Unknown Team",

            wins:
              roster.settings.wins,

            losses:
              roster.settings.losses,

            ties:
              roster.settings.ties,

            standing:
              getStanding(
                roster,
                rosters
              ),

            pointsFor:
              (roster.settings?.fpts ?? 0) +
              ((roster.settings?.fpts_decimal ?? 0) / 100),

            pointsAgainst:
              (roster.settings?.fpts_against ?? 0) +
              ((roster.settings?.fpts_against_decimal ?? 0) / 100),

            matchup: (() => {
              const week = getCurrentNFLWeek();
              const m = getMatchup(
                roster,
                rosters,
                users,
                matchups,
                { leagueId: league.league_id, leagueName: league.name, week }
              );

              // eslint-disable-next-line no-console
              console.groupEnd();

              return m;
            })(),
          });
        }

        setDashboardLeagues(results);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [
    connected,
    leagues,
    user,
  ]);

  return {
    connected,

    loading:
      loading ||
      sleeperLoading,

    leagues:
      dashboardLeagues,
  };
}