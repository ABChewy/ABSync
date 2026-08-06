import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { SleeperAccountCard } from "@/components/settings/SleeperAccountCard";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-lg px-5 pb-[calc(var(--nav-height)+env(safe-area-inset-bottom)+2rem)] pt-[calc(var(--header-height)+1.75rem)]">

        <section className="mb-8">
          <p className="text-sm text-muted">
            Settings
          </p>

          <h1 className="mt-1 text-3xl font-bold">
            Account
          </h1>

          <p className="mt-2 text-sm text-muted">
            Connect your Sleeper account to automatically sync your fantasy leagues.
          </p>
        </section>

        <SleeperAccountCard />

      </main>

      <BottomNav active="settings" />
    </div>
  );
}