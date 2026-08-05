import { Dropdown } from "@/components/ui/Dropdown";

export function LeagueSelector() {
  return (
    <Dropdown
      label="League"
      defaultValue="All Leagues"
      options={[
        {
          label: "View All Leagues",
          value: "All Leagues",
        },
        {
          label: "Rummies",
          value: "Rummies",
        },
        {
          label: "Dynasty",
          value: "Dynasty",
        },
        {
          label: "Work League",
          value: "Work League",
        },
      ]}
    />
  );
}