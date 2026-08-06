const NFL_SEASON_START = new Date("2026-09-10T00:00:00-05:00");

export function getCurrentNFLWeek(): number {
  const now = new Date();

  const diff =
    now.getTime() - NFL_SEASON_START.getTime();

  if (diff <= 0) {
    return 1;
  }

  const weeks = Math.floor(
    diff / (1000 * 60 * 60 * 24 * 7)
  );

  return Math.min(18, weeks + 1);
}