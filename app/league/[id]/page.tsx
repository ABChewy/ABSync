import Link from "next/link";
import { notFound } from "next/navigation";

import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { SectionCard } from "@/components/ui/SectionCard";
import { getLeague } from "@/lib/data";

type Props = {
  params: {
    id: string;
  };
};

export default function LeaguePage({ params }: Props) {
  const league = getLeague(params.id);

  if (!league) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-lg px-5 pb-[calc(var(--nav-height)+2rem)] pt-[calc(var(--header-height)+1.75rem)]">
        <section className="mb-8">
          <p className="text-sm text-muted">League</p>

          <h1 className="mt-1 text-3xl font-bold">
            {league.name}
          </h1>

          <p className="mt-2 text-sm text-muted">
            {league.totalTeams} Teams • {league.season}
          </p>
        </section>

        <SectionCard title="League">
          <div className="space-y-3">

            <Link
              href={`/league/${league.id}/roster`}
              className="block rounded-xl border border-white/10 p-4 transition-colors hover:bg-white/5"
            >
              <h3 className="font-medium">
                Roster
              </h3>

              <p className="mt-1 text-sm text-muted">
                View your starting lineup and bench.
              </p>
            </Link>

          </div>
        </SectionCard>
      </main>

      <BottomNav active="leagues" />
    </div>
  );
}