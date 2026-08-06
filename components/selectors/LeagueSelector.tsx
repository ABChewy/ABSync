"use client";

import { useMemo } from "react";

import { Dropdown } from "@/components/ui/Dropdown";
import { useSleeper } from "@/hooks/useSleeper";

export function LeagueSelector() {
  const { leagues } = useSleeper();

  const options = useMemo(() => {
    const items = [
      {
        label: "View All Leagues",
        value: "all",
      },
    ];

    for (const league of leagues) {
      items.push({
        label: league.name,
        value: league.league_id,
      });
    }

    return items;
  }, [leagues]);

  return (
    <Dropdown
      label="League"
      defaultValue="all"
      options={options}
    />
  );
}