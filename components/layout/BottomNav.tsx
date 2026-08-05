import type { ReactNode } from "react";

type NavItem = "home" | "leagues" | "players" | "tools" | "settings";

type BottomNavProps = {
  active?: NavItem;
};

const navItems: { id: NavItem; label: string; icon: ReactNode }[] = [
  {
    id: "home",
    label: "Home",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 10.5L16 3l13 7.5V24a1.5 1.5 0 01-1.5 1.5H4.5A1.5 1.5 0 013 24V10.5z"
      />
    ),
  },
  {
    id: "leagues",
    label: "Leagues",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 6h20v5H6V6zm0 8h20v5H6v-5zm0 8h20v5H6v-5zM4 6a2 2 0 012-2h2v17H6a2 2 0 01-2-2V6zm24 0v13a2 2 0 01-2 2h-2V4h2a2 2 0 012 2z"
      />
    ),
  },
  {
    id: "players",
    label: "Players",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path strokeLinecap="round" d="M4 22c0-4.418 3.582-8 8-8s8 3.582 8 8" />
      </>
    ),
  },
  {
    id: "tools",
    label: "Tools",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"
      />
    ),
  },
  {
    id: "settings",
    label: "Settings",
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"
        />
      </>
    ),
  },
];

export function BottomNav({ active = "home" }: BottomNavProps) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 backdrop-blur-md"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex h-[var(--nav-height)] max-w-lg items-stretch px-2 pb-[env(safe-area-inset-bottom)]">
        {navItems.map(({ id, label, icon }) => {
          const isActive = id === active;

          return (
            <button
              key={id}
              type="button"
              className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-xl transition-colors ${
                isActive
                  ? "text-accent"
                  : "text-muted hover:text-foreground"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={isActive ? 2 : 1.75}
                className="h-5 w-5"
                aria-hidden
              >
                {icon}
              </svg>
              <span className="text-[10px] font-medium tracking-wide">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
