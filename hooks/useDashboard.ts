"use client";

import { useEffect, useState } from "react";

import { getLeagueDashboard } from "@/lib/sleeper-service";

import {
  getMatchup,
  getStanding,
} from "@/lib/dashboard";

import { useSleeper } from "./useSleeper";

import type {
  DashboardLeagueData,
} from "@/types/dashboard";

export function useDashboard() {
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
          const {
            rosters,
            users,
            matchups,
          } = await getLeagueDashboard(
            league.league_id
          );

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
              roster.settings.fpts +
              roster.settings.fpts_decimal /
                100,

            pointsAgainst:
              roster.settings.fpts_against +
              roster.settings
                .fpts_against_decimal /
                100,

            matchup: getMatchup(
              roster,
              rosters,
              users,
              matchups
            ),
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