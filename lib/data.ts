import leagues from "@/data/leagues.json";

export function getLeagues() {
  return leagues;
}

export function getLeague(id: string) {
  return leagues.find((league) => league.id === id);
}

export function getLeagueName(id: string) {
  return getLeague(id)?.name ?? "Unknown League";
}

export function getTeamName(
  leagueId: string,
  teamId: string
) {
  const league = getLeague(leagueId);

  return (
    league?.teams?.find((team: any) => team.id === teamId)
      ?.name ?? "Unknown Team"
  );
}