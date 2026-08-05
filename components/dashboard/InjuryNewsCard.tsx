import { Card } from "@/components/ui/Card";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { getPlayerById } from "@/lib/data";
import type { NewsItem } from "@/types";

type InjuryNewsCardProps = {
  news: NewsItem[];
};

const categoryLabels: Record<NewsItem["category"], string> = {
  injury: "Injury",
  transaction: "Transaction",
  general: "News",
};

export function InjuryNewsCard({ news }: InjuryNewsCardProps) {
  if (news.length === 0) {
    return (
      <Card title="Injury & News">
        <PlaceholderText>Injury reports and league news will show up here.</PlaceholderText>
      </Card>
    );
  }

  return (
    <Card title="Injury & News">
      <ul className="space-y-2">
        {news.map((item) => {
          const player = item.playerId
            ? getPlayerById(item.playerId)
            : undefined;

          return (
            <li
              key={item.id}
              className="rounded-xl border border-border/60 bg-background/30 px-4 py-3"
            >
              <div className="mb-1 flex items-center gap-2">
                <span className="rounded-md bg-accent-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">
                  {categoryLabels[item.category]}
                </span>
                {player && (
                  <span className="text-xs text-muted">
                    {player.firstName} {player.lastName}
                  </span>
                )}
              </div>
              <p className="text-sm font-medium text-foreground">{item.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {item.summary}
              </p>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
