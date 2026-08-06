import Link from "next/link";
import { notFound } from "next/navigation";

import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { SectionCard } from "@/components/ui/SectionCard";

import { getLeague } from "@/lib/data";
import {
  getLeagueRoster,
  getLeagueUsers,
} from "@/lib/sleeper";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function LeaguePage({
  params,
}: Props) {
  const { id } = await params;

  const league = getLeague(id);

  if (!league) {
    notFound();
  }

  const [rosters, users] = await Promise.all([
    getLeagueRoster(id),
    getLeagueUsers(id),
  ]);

  const myRoster =
    rosters.find(
      (roster) => roster.owner_id === league.user_id
    ) ?? rosters[0];

  const myUser =
    users.find(
      (user) => user.user_id === myRoster.owner_id
    ) ?? null;

  const teamName =
    myUser?.metadata?.team_name ||
    myUser?.display_name ||
    "Unknown Team";

  const wins = myRoster.settings?.wins ?? 0;
  const losses = myRoster.settings?.losses ?? 0;
  const ties = myRoster.settings?.ties ?? 0;

  const pointsFor =
    (myRoster.settings?.fpts ?? 0) +
    ((myRoster.settings?.fpts_decimal ?? 0) / 100);

  const pointsAgainst =
    (myRoster.settings?.fpts_against ?? 0) +
    ((myRoster.settings?.fpts_against_decimal ?? 0) / 100);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-lg px-5 pb-[calc(var(--nav-height)+2rem)] pt-[calc(var(--header-height)+1.75rem)]">

        <section className="mb-8">
          <p className="text-sm text-muted">
            League
          </p>

          <h1 className="mt-1 text-3xl font-bold">
            {league.name}
          </h1>

          <p className="mt-2 text-sm text-muted">
            {teamName}
          </p>
        </section>

        <SectionCard title="League Overview">

          <div className="grid grid-cols-2 gap-4">

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-xs uppercase tracking-wide text-muted">
                Record
              </div>

              <div className="mt-2 text-2xl font-bold">
                {wins}-{losses}
                {ties > 0 ? `-${ties}` : ""}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-xs uppercase tracking-wide text-muted">
                Points For
              </div>

              <div className="mt-2 text-2xl font-bold">
                {pointsFor.toFixed(2)}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-xs uppercase tracking-wide text-muted">
                Points Against
              </div>

              <div className="mt-2 text-2xl font-bold">
                {pointsAgainst.toFixed(2)}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-xs uppercase tracking-wide text-muted">
                Roster Size
              </div>

              <div className="mt-2 text-2xl font-bold">
                {myRoster.players.length}
              </div>
            </div>

          </div>

          <div className="mt-6 space-y-3">

            <Link
              href={`/league/${league.id}/roster`}
              className="block rounded-xl border border-white/10 p-4 transition-colors hover:bg-white/5"
            >
              <h3 className="font-medium">
                Roster
              </h3>

              <p className="mt-1 text-sm text-muted">
                View your starters and bench.
              </p>
            </Link>

          </div>

        </SectionCard>

      </main>

      <BottomNav active="leagues" />
    </div>
  );
}