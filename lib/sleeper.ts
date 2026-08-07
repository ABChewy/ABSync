const SLEEPER_API = "https://api.sleeper.app/v1";

export async function getUser(username: string) {
  const response = await fetch(
    `${SLEEPER_API}/user/${username}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("User not found.");
  }

  return response.json();
}

export async function getUserLeagues(
  userId: string,
  season = "2026"
) {
  const response = await fetch(
    `${SLEEPER_API}/user/${userId}/leagues/nfl/${season}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Unable to load leagues.");
  }

  return response.json();
}

export async function getLeagueRoster(
  leagueId: string
) {
  const response = await fetch(
    `${SLEEPER_API}/league/${leagueId}/rosters`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Unable to load roster.");
  }

  return response.json();
}

export async function getLeagueUsers(
  leagueId: string
) {
  const response = await fetch(
    `${SLEEPER_API}/league/${leagueId}/users`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Unable to load league users.");
  }

  return response.json();
}

export async function getLeagueMatchups(
  leagueId: string,
  week: number
) {
  const response = await fetch(
    `${SLEEPER_API}/league/${leagueId}/matchups/${week}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Unable to load matchups.");
  }

  const json = await response.json();

  // eslint-disable-next-line no-console
  console.log("RAW MATCHUPS", { leagueId, week, payload: json });

  return json;
}

export async function getPlayer(
  playerId: string
) {
  const response = await fetch(
    "https://api.sleeper.app/v1/players/nfl",
    {
      cache: "force-cache",
    }
  );

  if (!response.ok) {
    return null;
  }

  const players = await response.json();

  return players[playerId] ?? null;
}