"use client";

import { useState } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { getUser, getUserLeagues } from "@/lib/sleeper";

export interface SleeperUser {
  user_id: string;
  username: string;
  display_name: string;
  avatar?: string;
}

export interface SleeperLeague {
  league_id: string;
  name: string;
  season: string;
  total_rosters: number;
}

export function useSleeper() {
  const {
    value: username,
    saveValue: setUsername,
  } = useLocalStorage("sleeperUsername", "");

  const [user, setUser] = useState<SleeperUser | null>(null);
  const [leagues, setLeagues] = useState<SleeperLeague[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const connected = username.trim().length > 0;

  async function connect(newUsername: string) {
    setLoading(true);
    setError("");

    try {
      const sleeperUser = (await getUser(
        newUsername.trim()
      )) as SleeperUser;

      const sleeperLeagues = (await getUserLeagues(
        sleeperUser.user_id,
        new Date().getFullYear()
      )) as SleeperLeague[];

      setUser(sleeperUser);
      setLeagues(sleeperLeagues);
      setUsername(sleeperUser.username);
    } catch {
      setUser(null);
      setLeagues([]);
      setError("Unable to connect to Sleeper.");
    } finally {
      setLoading(false);
    }
  }

  function disconnect() {
    setUser(null);
    setLeagues([]);
    setUsername("");
    setError("");
  }

  return {
    username,
    user,
    leagues,
    connected,
    loading,
    error,
    connect,
    disconnect,
  };
}