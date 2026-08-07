export interface SleeperUser {
    user_id: string;
    username: string;
    display_name: string;
    avatar: string | null;
  }
  
  export interface SleeperLeague {
    league_id: string;
    name: string;
    season: string;
    total_rosters: number;
    avatar: string | null;
  }
  
  export interface SleeperLeagueUser {
    user_id: string;
    display_name: string;
    avatar?: string | null;
  
    metadata?: {
      team_name?: string;
    };
  }
  
  export interface SleeperRoster {
    roster_id: number;
    owner_id: string;
  
    settings: {
      wins: number;
      losses: number;
      ties: number;
  
      fpts: number;
      fpts_decimal: number;
  
      fpts_against: number;
      fpts_against_decimal: number;
    };
  }
  
  export interface SleeperMatchup {
    roster_id: number;
    matchup_id: number;
    points: number;
    status?: "scheduled" | "in_progress" | "final";
    start_time?: number;
    projected_points?: number;
    probability?: number;
  
    players: string[];
    starters: string[];
  
    custom_points?: number | null;
  }