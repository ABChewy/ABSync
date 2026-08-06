import { FantasyPulse } from "./FantasyPulse";
import { PremiumLeagueCard } from "./PremiumLeagueCard";

import type { DashboardLeagueData } from "@/types/dashboard";

type PremiumDashboardProps = {
  leagues: DashboardLeagueData[];
};

export function PremiumDashboard({
  leagues,
}: PremiumDashboardProps) {
  return (
    <div className="space-y-6">

      <FantasyPulse
        connectedLeagues={leagues.length}
        projectedWins={2}
        injuryAlerts={1}
        tradeOffers={1}
      />

      <div className="space-y-4">

        {leagues.map((league) => (
          <PremiumLeagueCard
            key={league.leagueId}
            {...league}
          />
        ))}

      </div>

    </div>
  );
}