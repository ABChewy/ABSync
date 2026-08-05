const SLEEPER_API = "https://api.sleeper.app/v1";

export async function getUser(username: string) {
  const response = await fetch(
    `${SLEEPER_API}/user/${encodeURIComponent(username)}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Unable to contact Sleeper.");
  }

  const user = await response.json();

  if (!user || !user.user_id) {
    throw new Error("Sleeper username not found.");
  }

  return user;
}

export async function getUserLeagues(
  userId: string,
  season: number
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