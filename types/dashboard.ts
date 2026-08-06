export interface DashboardMatchup {
    opponentName: string;
    opponentRosterId: number;
  
    myPoints: number;
    opponentPoints: number;
  }
  
  export interface DashboardLeagueData {
    leagueId: string;
    leagueName: string;
    season: string;
    avatar: string | null;
  
    totalTeams: number;
  
    teamName: string;
  
    wins: number;
    losses: number;
    ties: number;
  
    standing: number;
  
    pointsFor: number;
    pointsAgainst: number;
  
    matchup: DashboardMatchup | null;
  }