export interface DashboardMatchup {
    opponentName: string;
    opponentRosterId: number;
    opponentAvatar?: string | null;
    status?: "scheduled" | "in_progress" | "final";
    kickoffTime?: number;
    projectedMyPoints?: number;
    projectedOpponentPoints?: number;
    winProbability?: number;
  
    myPoints: number;
    opponentPoints: number;
  }
  
  export interface DashboardLeagueData {
    leagueId: string;
    leagueName: string;
    season: string;
    avatar: string | null;
    teamAvatar?: string | null;
    streak?: string | null;
    losses: number;
    ties: number;
  
    standing: number;
  
    pointsFor: number;
    pointsAgainst: number;
  
    matchup: DashboardMatchup | null;
  }