"use client";

import { useEffect, useState } from "react";

import {
  getSleeperAccount,
  getSleeperLeagues,
} from "@/lib/sleeper-service";

import type {
  SleeperLeague,
  SleeperRoster,
  SleeperUser,
} from "@/types/sleeper";

import { useLocalStorage } from "./useLocalStorage";
import { getLeagueRoster } from "@/lib/sleeper";

export function useSleeper() {
  const {
    value: username,
    saveValue: setUsername,
  } = useLocalStorage("sleeperUsername", "");

  const [user, setUser] = useState<SleeperUser | null>(null);
  const [leagues, setLeagues] = useState<SleeperLeague[]>([]);
  const [rosters, setRosters] = useState<
    Record<string, SleeperRoster[]>
  >({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const connected = username.trim().length > 0;

  async function loadAccount(savedUsername: string) {
    const account = await getSleeperAccount(savedUsername);
    const sleeperLeagues = await getSleeperLeagues(account.user_id);

    setUser(account);
    setLeagues(sleeperLeagues);

    const rosterMap: Record<string, SleeperRoster[]> = {};

    await Promise.all(
      sleeperLeagues.map(async (league) => {
        rosterMap[league.league_id] = await getLeagueRoster(
          league.league_id
        );
      })
    );

    setRosters(rosterMap);
  }

  useEffect(() => {
    if (!username) {
      setUser(null);
      setLeagues([]);
      setRosters({});
      return;
    }

    loadAccount(username).catch(() => {
      setUser(null);
      setLeagues([]);
      setRosters({});
      setError("Unable to load Sleeper account.");
    });
  }, [username]);

  async function connect(newUsername: string) {
    setLoading(true);
    setError("");

    try {
      const account = await getSleeperAccount(
        newUsername.trim()
      );

      setUsername(account.username);

      await loadAccount(account.username);
    } catch {
      setError("Sleeper username not found.");
    } finally {
      setLoading(false);
    }
  }

  function disconnect() {
    setUsername("");
    setUser(null);
    setLeagues([]);
    setRosters({});
    setError("");
  }

  return {
    username,
    user,
    leagues,
    rosters,
    connected,
    loading,
    error,
    connect,
    disconnect,
  };
}