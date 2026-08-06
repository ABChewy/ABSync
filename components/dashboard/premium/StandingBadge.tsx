type StandingBadgeProps = {
    standing: number;
    totalTeams: number;
  };
  
  export function StandingBadge({
    standing,
    totalTeams,
  }: StandingBadgeProps) {
    const styles = (() => {
      switch (standing) {
        case 1:
          return "bg-amber-400/20 text-amber-300 border-amber-400/30";
        case 2:
          return "bg-slate-300/20 text-slate-200 border-slate-300/30";
        case 3:
          return "bg-orange-500/20 text-orange-300 border-orange-500/30";
        default:
          return "bg-[#4A9EFF]/15 text-[#84C2FF] border-[#4A9EFF]/20";
      }
    })();
  
    return (
      <div
        className={`rounded-full border px-3 py-1 text-xs font-semibold ${styles}`}
      >
        #{standing} / {totalTeams}
      </div>
    );
  }