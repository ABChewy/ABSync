import { ABSyncLogo } from "@/components/branding/ABSyncLogo";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 shadow-[var(--shadow-header)] backdrop-blur-md">
      <div className="mx-auto flex h-[var(--header-height)] max-w-lg items-center gap-3 px-4">
        <ABSyncLogo size={36} />
        <h1 className="text-lg font-semibold tracking-tight text-foreground">
          ABSync
        </h1>
      </div>
    </header>
  );
}
