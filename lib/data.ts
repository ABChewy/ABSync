import leaguesData from "@/data/leagues.json";
import matchupsData from "@/data/matchups.json";
import newsData from "@/data/news.json";
import playersData from "@/data/players.json";
import rostersData from "@/data/rosters.json";
import teamsData from "@/data/teams.json";

import type {
  League,
  Matchup,
  NewsItem,
  Player,
  Team,
} from "@/types";

export interface DashboardData {
  leagues: League[];
  teams: Team[];
  players: Player[];
  matchups: Matchup[];
  news: NewsItem[];
}

export type RosterPlayer = {
  name: string;
  position: string;
};

export type LeagueRoster = {
  leagueId: string;
  players: RosterPlayer[];
};

export function getLeagues(): League[] {
  return leaguesData as League[];
}

export function getLeague(id: string): League | undefined {
  return getLeagues().find((league) => league.id === id);
}

export function getTeams(): Team[] {
  return teamsData as Team[];
}

export function getTeam(id: string): Team | undefined {
  return getTeams().find((team) => team.id === id);
}

export function getTeamsByLeague(leagueId: string): Team[] {
  return getTeams().filter((team) => team.leagueId === leagueId);
}

export function getPlayers(): Player[] {
  return playersData as Player[];
}

export function getPlayerById(playerId: string): Player | undefined {
  return getPlayers().find((player) => player.id === playerId);
}

export function getMatchups(): Matchup[] {
  return matchupsData as Matchup[];
}

export function getMatchup(id: string): Matchup | undefined {
  return getMatchups().find((matchup) => matchup.id === id);
}

export function getMatchupsForWeek(week: number): Matchup[] {
  return getMatchups().filter((matchup) => matchup.week === week);
}

export function getNews(): NewsItem[] {
  return newsData as NewsItem[];
}

export function getNewsItem(id: string): NewsItem | undefined {
  return getNews().find((item) => item.id === id);
}

export function getRosters(): LeagueRoster[] {
  return rostersData as LeagueRoster[];
}

export function getRoster(leagueId: string): RosterPlayer[] {
  return (
    getRosters().find((roster) => roster.leagueId === leagueId)?.players ?? []
  );
}

/** Resolves a team id to its display name, falling back to the raw id. */
export function getTeamName(teamId: string, teams: Team[]): string {
  return teams.find((team) => team.id === teamId)?.name ?? teamId;
}

/** Resolves a league id to its display name, falling back to the raw id. */
export function getLeagueName(
  leagueId: string,
  leagues: League[]
): string {
  return leagues.find((league) => league.id === leagueId)?.name ?? leagueId;
}

export function getDashboardData(): DashboardData {
  return {
    leagues: getLeagues(),
    teams: getTeams(),
    players: getPlayers(),
    matchups: getMatchups(),
    news: getNews(),
  };
}